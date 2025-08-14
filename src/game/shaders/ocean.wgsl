struct Uniforms {
    viewMatrix: mat4x4<f32>,
    projectionMatrix: mat4x4<f32>,
    time: f32,
    boatPosition: vec3<f32>,
}

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

struct VertexInput {
    @location(0) position: vec3<f32>,
    @location(1) uv: vec2<f32>,
}

struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) worldPosition: vec3<f32>,
    @location(1) uv: vec2<f32>,
    @location(2) normal: vec3<f32>,
}

// Simple noise function for wave generation
fn noise(p: vec2<f32>) -> f32 {
    let i = floor(p);
    let f = fract(p);
    let u = f * f * (3.0 - 2.0 * f);
    
    return mix(
        mix(dot(vec2<f32>(-1.0, -1.0), f - vec2<f32>(0.0, 0.0)), 
            dot(vec2<f32>(1.0, -1.0), f - vec2<f32>(1.0, 0.0)), u.x),
        mix(dot(vec2<f32>(-1.0, 1.0), f - vec2<f32>(0.0, 1.0)), 
            dot(vec2<f32>(1.0, 1.0), f - vec2<f32>(1.0, 1.0)), u.x), u.y);
}

fn getWaveHeight(worldPos: vec2<f32>) -> f32 {
    let time = uniforms.time;
    var height = 0.0;
    
    // Multiple octaves of waves
    height += 0.5 * sin(worldPos.x * 0.1 + time * 2.0) * cos(worldPos.y * 0.1 + time * 1.5);
    height += 0.3 * sin(worldPos.x * 0.2 + time * 3.0) * cos(worldPos.y * 0.15 + time * 2.0);
    height += 0.2 * sin(worldPos.x * 0.3 + time * 4.0) * cos(worldPos.y * 0.25 + time * 2.5);
    height += 0.1 * noise(worldPos * 0.5 + vec2<f32>(time * 0.5, time * 0.3));
    
    return height;
}

fn getWaveNormal(worldPos: vec2<f32>) -> vec3<f32> {
    let epsilon = 0.1;
    let heightL = getWaveHeight(worldPos - vec2<f32>(epsilon, 0.0));
    let heightR = getWaveHeight(worldPos + vec2<f32>(epsilon, 0.0));
    let heightD = getWaveHeight(worldPos - vec2<f32>(0.0, epsilon));
    let heightU = getWaveHeight(worldPos + vec2<f32>(0.0, epsilon));
    
    let normal = normalize(vec3<f32>(heightL - heightR, 2.0 * epsilon, heightD - heightU));
    return normal;
}

@vertex
fn vs_main(input: VertexInput) -> VertexOutput {
    var output: VertexOutput;
    
    // Calculate world position relative to boat
    let worldPos = input.position + vec3<f32>(uniforms.boatPosition.x, 0.0, uniforms.boatPosition.z);
    
    // Apply wave displacement
    let waveHeight = getWaveHeight(worldPos.xz);
    let finalWorldPos = vec3<f32>(worldPos.x, waveHeight, worldPos.z);
    
    // Calculate normal for lighting
    output.normal = getWaveNormal(worldPos.xz);
    
    // Transform to clip space
    let viewPos = uniforms.viewMatrix * vec4<f32>(finalWorldPos, 1.0);
    output.position = uniforms.projectionMatrix * viewPos;
    
    output.worldPosition = finalWorldPos;
    output.uv = input.uv;
    
    return output;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4<f32> {
    let lightDir = normalize(vec3<f32>(0.5, 1.0, 0.3));
    let normal = normalize(input.normal);
    
    // Basic lighting
    let diffuse = max(dot(normal, lightDir), 0.0);
    let ambient = 0.3;
    let lighting = ambient + diffuse * 0.7;
    
    // Ocean color with depth effect
    let deepColor = vec3<f32>(0.0, 0.1, 0.3);
    let shallowColor = vec3<f32>(0.0, 0.4, 0.7);
    let finalColor = mix(deepColor, shallowColor, lighting);
    
    // Add some foam effect based on wave height
    let foam = smoothstep(0.3, 0.5, abs(input.worldPosition.y));
    let foamColor = vec3<f32>(0.9, 0.9, 0.9);
    
    return vec4<f32>(mix(finalColor, foamColor, foam * 0.3), 0.9);
}