struct GlobalUniforms {
	viewProj : mat4x4<f32>,
	time : f32,
	_pad0 : vec3<f32>,
	boatPos : vec3<f32>,
	_pad1 : f32,
	oceanOrigin : vec2<f32>,
	_pad2 : vec2<f32>,
}
@group(0) @binding(0) var<uniform> globals : GlobalUniforms;

struct VSIn {
	@location(0) posXZ : vec2<f32>,
	@location(1) uv : vec2<f32>,
}

struct VSOut {
	@builtin(position) pos : vec4<f32>,
	@location(0) worldPos : vec3<f32>,
	@location(1) normal : vec3<f32>,
	@location(2) uv : vec2<f32>,
}

fn waveDir(i : i32) -> vec2<f32> {
	// Predefined unit directions
	if (i == 0) { return normalize(vec2<f32>(1.0, 0.2)); }
	if (i == 1) { return normalize(vec2<f32>(-0.3, 1.0)); }
	if (i == 2) { return normalize(vec2<f32>(0.6, -1.0)); }
	return normalize(vec2<f32>(-1.0, -0.4));
}

fn waveParams(i : i32) -> vec4<f32> {
	// x: amplitude, y: wavelength, z: speed, w: steepness
	if (i == 0) { return vec4<f32>(0.25, 12.0, 1.2, 0.9); }
	if (i == 1) { return vec4<f32>(0.18, 7.0, 1.6, 0.8); }
	if (i == 2) { return vec4<f32>(0.12, 4.0, 2.3, 0.7); }
	return vec4<f32>(0.06, 2.0, 3.1, 0.6);
}

fn gerstner(posXZ : vec2<f32>, t : f32) -> vec3<f32> {
	var displacement = vec3<f32>(0.0);
	for (var i : i32 = 0; i < 4; i = i + 1) {
		let p = waveParams(i);
		let d = waveDir(i);
		let k = 2.0 * 3.14159265 / p.y;
		let w = sqrt(9.8 * k);
		let a = p.x;
		let steep = p.w * 0.5;
		let q = steep * a * k;
		let phase = k * dot(d, posXZ) - (w + p.z) * t;
		let cosP = cos(phase);
		let sinP = sin(phase);
		displacement.x += q * d.x * cosP;
		displacement.y += a * sinP;
		displacement.z += q * d.y * cosP;
	}
	return displacement;
}

fn gerstnerNormal(posXZ : vec2<f32>, t : f32) -> vec3<f32> {
	var n = vec3<f32>(0.0, 1.0, 0.0);
	for (var i : i32 = 0; i < 4; i = i + 1) {
		let p = waveParams(i);
		let d = waveDir(i);
		let k = 2.0 * 3.14159265 / p.y;
		let w = sqrt(9.8 * k);
		let a = p.x;
		let steep = p.w * 0.5;
		let q = steep * a * k;
		let phase = k * dot(d, posXZ) - (w + p.z) * t;
		let cosP = cos(phase);
		let sinP = sin(phase);
		n.x -= d.x * k * a * cosP;
		n.z -= d.y * k * a * cosP;
		n.y -= q * sinP;
	}
	return normalize(n);
}

@vertex
fn vs(input : VSIn) -> VSOut {
	var out : VSOut;
	let worldXZ = globals.oceanOrigin + input.posXZ;
	let d = gerstner(worldXZ, globals.time);
	out.worldPos = vec3<f32>(worldXZ.x + d.x, d.y, worldXZ.y + d.z);
	out.normal = gerstnerNormal(worldXZ, globals.time);
	out.uv = input.uv;
	out.pos = globals.viewProj * vec4<f32>(out.worldPos, 1.0);
	return out;
}

@fragment
fn fs(input : VSOut) -> @location(0) vec4<f32> {
	let lightDir = normalize(vec3<f32>(0.4, 0.8, 0.2));
	let N = normalize(input.normal);
	let diff = max(dot(N, lightDir), 0.0);
	let viewDir = normalize(globals.boatPos - input.worldPos);
	let H = normalize(lightDir + viewDir);
	let spec = pow(max(dot(N, H), 0.0), 64.0) * 0.35;
	let deepColor = vec3<f32>(0.0, 0.2, 0.35);
	let shallowColor = vec3<f32>(0.0, 0.35, 0.5);
	let fresnel = pow(1.0 - max(dot(N, -viewDir), 0.0), 5.0);
	var color = mix(deepColor, shallowColor, clamp(N.y * 0.8 + 0.2, 0.0, 1.0));
	color = color * (0.3 + 0.7 * diff) + spec + fresnel * 0.05;
	return vec4<f32>(color, 1.0);
}