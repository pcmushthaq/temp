export type Mesh = {
	vertexBuffer: Float32Array
	indexBuffer: Uint32Array
	vertexStride: number
	attributes: { [name: string]: { offset: number, format: GPUVertexFormat, size: number } }
}

export function createOceanGridMesh(options: { tilesPerSide: number, tileSize: number }): Mesh {
	const { tilesPerSide, tileSize } = options
	const vertsPerSide = tilesPerSide + 1
	const numVertices = vertsPerSide * vertsPerSide
	// Attributes: posXZ (2), uv (2)
	const vertexStride = 4
	const vertexBuffer = new Float32Array(numVertices * vertexStride)

	let v = 0
	for (let j = 0; j < vertsPerSide; j++) {
		for (let i = 0; i < vertsPerSide; i++) {
			const x = i * tileSize
			const z = j * tileSize
			vertexBuffer[v++] = x
			vertexBuffer[v++] = z
			vertexBuffer[v++] = i / tilesPerSide
			vertexBuffer[v++] = j / tilesPerSide
		}
	}

	const numQuads = tilesPerSide * tilesPerSide
	const numIndices = numQuads * 6
	const indexBuffer = new Uint32Array(numIndices)
	let idx = 0
	for (let j = 0; j < tilesPerSide; j++) {
		for (let i = 0; i < tilesPerSide; i++) {
			const i0 = j * vertsPerSide + i
			const i1 = i0 + 1
			const i2 = i0 + vertsPerSide
			const i3 = i2 + 1
			indexBuffer[idx++] = i0
			indexBuffer[idx++] = i2
			indexBuffer[idx++] = i1
			indexBuffer[idx++] = i1
			indexBuffer[idx++] = i2
			indexBuffer[idx++] = i3
		}
	}

	return {
		vertexBuffer,
		indexBuffer,
		vertexStride,
		attributes: {
			posXZ: { offset: 0, format: 'float32x2', size: 2 },
			uv: { offset: 2 * 4, format: 'float32x2', size: 2 },
		},
	}
}

export function createBoatMesh(): Mesh {
	// Simple elongated box-like hull
	const halfWidth = 0.6
	const halfHeight = 0.3
	const halfLength = 1.8
	// 12 triangles per box, but we will define faces with duplicated vertices for flat shading
	// Attributes: position (3), normal (3)
	const vertexStride = 6
	const positions: number[] = []
	const normals: number[] = []
	const indices: number[] = []

	function pushFace(verts: [number,number,number][], normal: [number,number,number]) {
		const baseIndex = positions.length / 3
		for (const v of verts) {
			positions.push(v[0], v[1], v[2])
			normals.push(normal[0], normal[1], normal[2])
		}
		indices.push(baseIndex, baseIndex + 1, baseIndex + 2)
		indices.push(baseIndex, baseIndex + 2, baseIndex + 3)
	}

	// Define 6 box faces
	// +X
	pushFace([
		[ halfWidth, -halfHeight, -halfLength],
		[ halfWidth, -halfHeight,  halfLength],
		[ halfWidth,  halfHeight,  halfLength],
		[ halfWidth,  halfHeight, -halfLength],
	], [1,0,0])
	// -X
	pushFace([
		[-halfWidth, -halfHeight,  halfLength],
		[-halfWidth, -halfHeight, -halfLength],
		[-halfWidth,  halfHeight, -halfLength],
		[-halfWidth,  halfHeight,  halfLength],
	], [-1,0,0])
	// +Y (deck)
	pushFace([
		[-halfWidth, halfHeight, -halfLength],
		[ halfWidth, halfHeight, -halfLength],
		[ halfWidth, halfHeight,  halfLength],
		[-halfWidth, halfHeight,  halfLength],
	], [0,1,0])
	// -Y (bottom)
	pushFace([
		[-halfWidth, -halfHeight,  halfLength],
		[ halfWidth, -halfHeight,  halfLength],
		[ halfWidth, -halfHeight, -halfLength],
		[-halfWidth, -halfHeight, -halfLength],
	], [0,-1,0])
	// +Z (bow)
	pushFace([
		[-halfWidth, -halfHeight, halfLength],
		[ halfWidth, -halfHeight, halfLength],
		[ halfWidth,  halfHeight, halfLength],
		[-halfWidth,  halfHeight, halfLength],
	], [0,0,1])
	// -Z (stern)
	pushFace([
		[ halfWidth, -halfHeight, -halfLength],
		[-halfWidth, -halfHeight, -halfLength],
		[-halfWidth,  halfHeight, -halfLength],
		[ halfWidth,  halfHeight, -halfLength],
	], [0,0,-1])

	// Slightly taper the bow to suggest a boat shape
	for (let i = 0; i < positions.length; i += 3) {
		const z = positions[i + 2]
		const taperT = Math.max(0, (z + halfLength) / (2 * halfLength))
		const taper = 1 - 0.35 * taperT
		positions[i + 0] *= taper
	}

	const vertexBuffer = new Float32Array((positions.length / 3) * vertexStride)
	let w = 0
	for (let i = 0; i < positions.length / 3; i++) {
		vertexBuffer[w++] = positions[i * 3 + 0]
		vertexBuffer[w++] = positions[i * 3 + 1]
		vertexBuffer[w++] = positions[i * 3 + 2]
		vertexBuffer[w++] = normals[i * 3 + 0]
		vertexBuffer[w++] = normals[i * 3 + 1]
		vertexBuffer[w++] = normals[i * 3 + 2]
	}

	return {
		vertexBuffer,
		indexBuffer: new Uint32Array(indices),
		vertexStride,
		attributes: {
			position: { offset: 0, format: 'float32x3', size: 3 },
			normal: { offset: 3 * 4, format: 'float32x3', size: 3 },
		},
	}
}