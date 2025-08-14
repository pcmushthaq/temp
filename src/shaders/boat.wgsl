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

struct BoatUniforms {
	model : mat4x4<f32>,
}
@group(1) @binding(0) var<uniform> boat : BoatUniforms;

struct VSIn {
	@location(0) position : vec3<f32>,
	@location(1) normal : vec3<f32>,
}

struct VSOut {
	@builtin(position) pos : vec4<f32>,
	@location(0) worldPos : vec3<f32>,
	@location(1) normal : vec3<f32>,
}

@vertex
fn vs(input : VSIn) -> VSOut {
	var out : VSOut;
	let world = boat.model * vec4<f32>(input.position, 1.0);
	out.worldPos = world.xyz;
	let n = (boat.model * vec4<f32>(input.normal, 0.0)).xyz;
	out.normal = normalize(n);
	out.pos = globals.viewProj * vec4<f32>(out.worldPos, 1.0);
	return out;
}

@fragment
fn fs(input : VSOut) -> @location(0) vec4<f32> {
	let lightDir = normalize(vec3<f32>(0.4, 0.8, 0.2));
	let N = normalize(input.normal);
	let V = normalize(globals.boatPos - input.worldPos);
	let diff = max(dot(N, lightDir), 0.0);
	let H = normalize(lightDir + V);
	let spec = pow(max(dot(N, H), 0.0), 64.0) * 0.35;
	let baseColor = vec3<f32>(0.8, 0.1, 0.05);
	let color = baseColor * (0.2 + 0.8 * diff) + spec;
	return vec4<f32>(color, 1.0);
}