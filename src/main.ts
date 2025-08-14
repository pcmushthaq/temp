import { mat4, vec3, vec2 } from 'gl-matrix'
import { createKeyState } from './input'
import { createBoatMesh, createOceanGridMesh, Mesh } from './geometry'
// Import shaders as raw strings
// @ts-ignore: Vite raw import
import oceanWGSL from './shaders/ocean.wgsl?raw'
// @ts-ignore: Vite raw import
import boatWGSL from './shaders/boat.wgsl?raw'

const canvas = document.getElementById('gfx') as HTMLCanvasElement
const statusEl = document.getElementById('status') as HTMLDivElement

const tilesPerSide = 64
const tileSize = 8
const oceanSpan = tilesPerSide * tileSize
const halfSpan = oceanSpan * 0.5

const keyState = createKeyState()

function assert(cond: any, msg: string) {
	if (!cond) throw new Error(msg)
}

async function initWebGPU() {
	assert(!!navigator.gpu, 'WebGPU not supported. Use Chrome/Edge with chrome://flags/#enable-unsafe-webgpu or a recent stable that supports it.')
	const adapter = await navigator.gpu.requestAdapter()
	assert(adapter, 'Failed to get GPU adapter')
	const device = await adapter.requestDevice()
	const context = canvas.getContext('webgpu') as GPUCanvasContext
	assert(context, 'Failed to get WebGPU canvas context')

	const devicePixelRatio = window.devicePixelRatio || 1
	function resize() {
		const width = Math.floor(window.innerWidth * devicePixelRatio)
		const height = Math.floor(window.innerHeight * devicePixelRatio)
		canvas.width = width
		canvas.height = height
		context.configure({
			device,
			format: navigator.gpu.getPreferredCanvasFormat(),
			alphaMode: 'opaque',
		})
		depthTexture = device.createTexture({
			size: { width, height },
			format: 'depth24plus',
			usage: GPUTextureUsage.RENDER_ATTACHMENT,
		})
		depthView = depthTexture.createView()
		projection = mat4.perspective(mat4.create(), Math.PI / 3, width / height, 0.1, 5000)
	}

	let depthTexture = device.createTexture({ size: { width: 1, height: 1 }, format: 'depth24plus', usage: GPUTextureUsage.RENDER_ATTACHMENT })
	let depthView = depthTexture.createView()
	let projection = mat4.perspective(mat4.create(), Math.PI / 3, window.innerWidth / window.innerHeight, 0.1, 5000)
	resize()
	window.addEventListener('resize', resize)

	// Build meshes
	const oceanMesh = createOceanGridMesh({ tilesPerSide, tileSize })
	const oceanVB = device.createBuffer({
		size: oceanMesh.vertexBuffer.byteLength,
		usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
	})
	device.queue.writeBuffer(oceanVB, 0, oceanMesh.vertexBuffer)
	const oceanIB = device.createBuffer({ size: oceanMesh.indexBuffer.byteLength, usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST })
	device.queue.writeBuffer(oceanIB, 0, oceanMesh.indexBuffer)

	const boatMesh = createBoatMesh()
	const boatVB = device.createBuffer({ size: boatMesh.vertexBuffer.byteLength, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST })
	device.queue.writeBuffer(boatVB, 0, boatMesh.vertexBuffer)
	const boatIB = device.createBuffer({ size: boatMesh.indexBuffer.byteLength, usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST })
	device.queue.writeBuffer(boatIB, 0, boatMesh.indexBuffer)

	// Uniform buffers
	const globalUniformBufferSize = 64 + 16 + 16 // mat4 + time/pad + boatPos/pad + oceanOrigin/pad (actually 64 + 16 + 16 = 96; allocate 128 for alignment)
	const globalUBO = device.createBuffer({ size: 128, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
	const boatUBO = device.createBuffer({ size: 64, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })

	// Bind group layouts and pipelines
	const globalBindGroupLayout = device.createBindGroupLayout({
		entries: [
			{ binding: 0, visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, buffer: { type: 'uniform' } },
		],
	})
	const boatBindGroupLayout = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: GPUShaderStage.VERTEX, buffer: { type: 'uniform' } }] })

	const oceanPipeline = device.createRenderPipeline({
		layout: device.createPipelineLayout({ bindGroupLayouts: [globalBindGroupLayout] }),
		vertex: {
			module: device.createShaderModule({ code: oceanWGSL }),
			entryPoint: 'vs',
			buffers: [
				{
					arrayStride: oceanMesh.vertexStride * 4,
					attributes: [
						{ shaderLocation: 0, offset: oceanMesh.attributes.posXZ.offset, format: oceanMesh.attributes.posXZ.format },
						{ shaderLocation: 1, offset: oceanMesh.attributes.uv.offset, format: oceanMesh.attributes.uv.format },
					],
				},
			],
		},
		fragment: {
			module: device.createShaderModule({ code: oceanWGSL }),
			entryPoint: 'fs',
			targets: [{ format: navigator.gpu.getPreferredCanvasFormat() }],
		},
		primitive: { topology: 'triangle-list', cullMode: 'back' },
		depthStencil: { depthWriteEnabled: true, depthCompare: 'less', format: 'depth24plus' },
	})

	const boatPipeline = device.createRenderPipeline({
		layout: device.createPipelineLayout({ bindGroupLayouts: [globalBindGroupLayout, boatBindGroupLayout] }),
		vertex: {
			module: device.createShaderModule({ code: boatWGSL }),
			entryPoint: 'vs',
			buffers: [
				{
					arrayStride: boatMesh.vertexStride * 4,
					attributes: [
						{ shaderLocation: 0, offset: boatMesh.attributes.position.offset, format: boatMesh.attributes.position.format },
						{ shaderLocation: 1, offset: boatMesh.attributes.normal.offset, format: boatMesh.attributes.normal.format },
					],
				},
			],
		},
		fragment: {
			module: device.createShaderModule({ code: boatWGSL }),
			entryPoint: 'fs',
			targets: [{ format: navigator.gpu.getPreferredCanvasFormat() }],
		},
		primitive: { topology: 'triangle-list', cullMode: 'back' },
		depthStencil: { depthWriteEnabled: true, depthCompare: 'less', format: 'depth24plus' },
	})

	const globalBindGroup = device.createBindGroup({ layout: globalBindGroupLayout, entries: [{ binding: 0, resource: { buffer: globalUBO } }] })
	const boatBindGroup = device.createBindGroup({ layout: boatBindGroupLayout, entries: [{ binding: 0, resource: { buffer: boatUBO } }] })

	// Simulation state
	const boatPos = vec3.fromValues(0, 0, 0)
	let boatYaw = 0
	let boatSpeed = 0
	const maxSpeed = 30
	const acceleration = 20
	const turnRate = 1.5
	const waterDrag = 0.6
	const boostFactor = 2.0

	const view = mat4.create()
	const viewProj = mat4.create()
	const cameraOffsetLocal = vec3.fromValues(0, 6, -12)

	let lastTime = performance.now() / 1000

	function update(dt: number, t: number) {
		// Controls
		const targetAccel = (keyState.forward ? 1 : 0) - (keyState.backward ? 1 : 0)
		const boost = keyState.boost ? boostFactor : 1
		const brake = keyState.brake ? 3.0 : 1.0
		boatSpeed += targetAccel * acceleration * boost * dt
		boatSpeed -= Math.sign(boatSpeed) * waterDrag * brake * dt * (1 + Math.abs(boatSpeed) * 0.05)
		boatSpeed = Math.max(-maxSpeed * 0.3, Math.min(maxSpeed * boost, boatSpeed))

		const turning = (keyState.right ? 1 : 0) - (keyState.left ? 1 : 0)
		boatYaw += turning * turnRate * (1 + 0.2 * Math.abs(boatSpeed) / maxSpeed) * dt

		const forwardDir = vec3.fromValues(Math.sin(boatYaw), 0, Math.cos(boatYaw))
		vec3.scaleAndAdd(boatPos, boatPos, forwardDir, boatSpeed * dt)

		// Ocean origin snapping to tiles to simulate infinity
		const originX = Math.floor(boatPos[0] / tileSize) * tileSize - halfSpan
		const originZ = Math.floor(boatPos[2] / tileSize) * tileSize - halfSpan

		// Sample waves for boat height and normal
		const wave = sampleWaves(boatPos[0], boatPos[2], t)
		boatPos[1] = wave.height

		const boatModel = computeBoatModelMatrix(boatPos, boatYaw, wave.normal)

		// Camera: chase from behind and above the boat
		const camOffsetWorld = vec3.transformMat3(vec3.create(), cameraOffsetLocal, yawRotationMatrix(boatYaw))
		const camPos = vec3.add(vec3.create(), boatPos, camOffsetWorld)
		const target = vec3.add(vec3.create(), boatPos, vec3.scale(vec3.create(), forwardDir, 10))
		mat4.lookAt(view, camPos, target, wave.normal)
		mat4.multiply(viewProj, projection, view)

		// Write global uniforms
		const globalData = new Float32Array(32)
		globalData.set(viewProj as unknown as Float32Array, 0)
		globalData[16] = t
		// pad 17-19
		globalData[20] = boatPos[0]
		globalData[21] = boatPos[1]
		globalData[22] = boatPos[2]
		// pad 23
		globalData[24] = originX
		globalData[25] = originZ
		device.queue.writeBuffer(globalUBO, 0, globalData.buffer)
		// Write boat model
		device.queue.writeBuffer(boatUBO, 0, (boatModel as unknown as Float32Array).buffer)

		// Render
		const encoder = device.createCommandEncoder()
		const colorView = context.getCurrentTexture().createView()
		const pass = encoder.beginRenderPass({
			colorAttachments: [
				{ view: colorView, clearValue: { r: 0.04, g: 0.08, b: 0.12, a: 1 }, loadOp: 'clear', storeOp: 'store' },
			],
			depthStencilAttachment: { view: depthView, depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'store' },
		})

		// Ocean
		pass.setPipeline(oceanPipeline)
		pass.setBindGroup(0, globalBindGroup)
		pass.setVertexBuffer(0, oceanVB)
		pass.setIndexBuffer(oceanIB, 'uint32')
		pass.drawIndexed(oceanMesh.indexBuffer.length)

		// Boat
		pass.setPipeline(boatPipeline)
		pass.setBindGroup(0, globalBindGroup)
		pass.setBindGroup(1, boatBindGroup)
		pass.setVertexBuffer(0, boatVB)
		pass.setIndexBuffer(boatIB, 'uint32')
		pass.drawIndexed(boatMesh.indexBuffer.length)

		pass.end()
		device.queue.submit([encoder.finish()])

		statusEl.textContent = `Speed: ${boatSpeed.toFixed(1)} u/s`
	}

	function frame() {
		const now = performance.now() / 1000
		const dt = Math.min(0.05, now - lastTime)
		lastTime = now
		update(dt, now)
		requestAnimationFrame(frame)
	}
	requestAnimationFrame(frame)
}

// Math helpers
function yawRotationMatrix(yaw: number) {
	const c = Math.cos(yaw), s = Math.sin(yaw)
	// 3x3 matrix embedded in 4x4 space usage
	return new Float32Array([
		c, 0, -s,
		0, 1, 0,
		s, 0, c,
	])
}

function computeBoatModelMatrix(position: vec3, yaw: number, waterNormal: vec3) {
	// Build orientation aligning up to waterNormal and forward to yaw projected onto water plane
	const up = vec3.normalize(vec3.create(), waterNormal)
	const forwardFlat = vec3.fromValues(Math.sin(yaw), 0, Math.cos(yaw))
	const forward = vec3.normalize(
		vec3.create(),
		vec3.sub(vec3.create(), forwardFlat, vec3.scale(vec3.create(), up, vec3.dot(forwardFlat, up)))
	)
	const right = vec3.normalize(vec3.create(), vec3.cross(vec3.create(), forward, up))
	// Column-major mat4 from basis (right, up, -forward)
	const model = mat4.fromValues(
		right[0], right[1], right[2], 0,
		up[0], up[1], up[2], 0,
		-forward[0], -forward[1], -forward[2], 0,
		position[0], position[1], position[2], 1,
	)
	return model
}

// Wave sampling matching shader constants
function sampleWaves(x: number, z: number, t: number) {
	const dirs: vec2[] = [
		vec2.normalize(vec2.create(), vec2.fromValues(1.0, 0.2)),
		vec2.normalize(vec2.create(), vec2.fromValues(-0.3, 1.0)),
		vec2.normalize(vec2.create(), vec2.fromValues(0.6, -1.0)),
		vec2.normalize(vec2.create(), vec2.fromValues(-1.0, -0.4)),
	]
	const params = [
		{ a: 0.25, lambda: 12.0, speed: 1.2, steep: 0.9 },
		{ a: 0.18, lambda: 7.0, speed: 1.6, steep: 0.8 },
		{ a: 0.12, lambda: 4.0, speed: 2.3, steep: 0.7 },
		{ a: 0.06, lambda: 2.0, speed: 3.1, steep: 0.6 },
	]
	let dx = 0, dy = 0, dz = 0
	let nx = 0, ny = 1, nz = 0
	for (let i = 0; i < 4; i++) {
		const d = dirs[i]
		const p = params[i]
		const k = (2 * Math.PI) / p.lambda
		const w = Math.sqrt(9.8 * k)
		const q = (p.steep * 0.5) * p.a * k
		const phase = k * (d[0] * x + d[1] * z) - (w + p.speed) * t
		const cosP = Math.cos(phase)
		const sinP = Math.sin(phase)
		dx += q * d[0] * cosP
		dy += p.a * sinP
		dz += q * d[1] * cosP
		nx -= d[0] * k * p.a * Math.cos(phase)
		nz -= d[1] * k * p.a * Math.cos(phase)
		ny -= q * Math.sin(phase)
	}
	const n = vec3.normalize(vec3.create(), vec3.fromValues(nx, ny, nz))
	return { height: dy, normal: n }
}

initWebGPU().catch(err => {
	console.error(err)
	statusEl.textContent = String(err)
})