var N=Object.defineProperty;var H=(t,e,r)=>e in t?N(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r;var o=(t,e,r)=>H(t,typeof e!="symbol"?e+"":e,r);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function r(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=r(i);fetch(i.href,s)}})();class _{constructor(e){o(this,"canvas");o(this,"adapter");o(this,"device");o(this,"context");o(this,"format");o(this,"depthTexture");o(this,"commandEncoder");o(this,"renderPassEncoder");this.canvas=e}async initialize(){const e=await navigator.gpu.requestAdapter();if(!e)throw new Error("Failed to get WebGPU adapter");if(this.adapter=e,this.device=await this.adapter.requestDevice(),this.context=this.canvas.getContext("webgpu"),!this.context)throw new Error("Failed to get WebGPU context");this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:this.device,format:this.format,alphaMode:"premultiplied"}),this.createDepthTexture()}createDepthTexture(){this.depthTexture&&this.depthTexture.destroy(),this.depthTexture=this.device.createTexture({size:{width:this.canvas.width,height:this.canvas.height,depthOrArrayLayers:1},format:"depth24plus",usage:GPUTextureUsage.RENDER_ATTACHMENT})}beginFrame(){(this.depthTexture.width!==this.canvas.width||this.depthTexture.height!==this.canvas.height)&&this.createDepthTexture(),this.commandEncoder=this.device.createCommandEncoder();const e={colorAttachments:[{view:this.context.getCurrentTexture().createView(),clearValue:{r:0,g:.2,b:.4,a:1},loadOp:"clear",storeOp:"store"}],depthStencilAttachment:{view:this.depthTexture.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}};this.renderPassEncoder=this.commandEncoder.beginRenderPass(e)}endFrame(){this.renderPassEncoder.end(),this.device.queue.submit([this.commandEncoder.finish()])}getRenderPassEncoder(){return this.renderPassEncoder}getDevice(){return this.device}getFormat(){return this.format}createShaderModule(e){return this.device.createShaderModule({code:e})}createBuffer(e){return this.device.createBuffer(e)}createBindGroup(e){return this.device.createBindGroup(e)}createBindGroupLayout(e){return this.device.createBindGroupLayout(e)}createRenderPipeline(e){return this.device.createRenderPipeline(e)}writeBuffer(e,r){this.device.queue.writeBuffer(e,0,r)}}var F=1e-6,S=typeof Float32Array<"u"?Float32Array:Array;function V(){var t=new S(16);return S!=Float32Array&&(t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0),t[0]=1,t[5]=1,t[10]=1,t[15]=1,t}function q(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=1,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[10]=1,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}function j(t,e){if(t===e){var r=e[1],n=e[2],i=e[3],s=e[6],a=e[7],c=e[11];t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=r,t[6]=e[9],t[7]=e[13],t[8]=n,t[9]=s,t[11]=e[14],t[12]=i,t[13]=a,t[14]=c}else t[0]=e[0],t[1]=e[4],t[2]=e[8],t[3]=e[12],t[4]=e[1],t[5]=e[5],t[6]=e[9],t[7]=e[13],t[8]=e[2],t[9]=e[6],t[10]=e[10],t[11]=e[14],t[12]=e[3],t[13]=e[7],t[14]=e[11],t[15]=e[15];return t}function X(t,e){var r=e[0],n=e[1],i=e[2],s=e[3],a=e[4],c=e[5],h=e[6],d=e[7],l=e[8],u=e[9],p=e[10],f=e[11],m=e[12],g=e[13],w=e[14],x=e[15],y=r*c-n*a,P=r*h-i*a,B=r*d-s*a,b=n*h-i*c,M=n*d-s*c,E=i*d-s*h,G=l*g-u*m,L=l*w-p*m,R=l*x-f*m,C=u*w-p*g,U=u*x-f*g,A=p*x-f*w,v=y*A-P*U+B*C+b*R-M*L+E*G;return v?(v=1/v,t[0]=(c*A-h*U+d*C)*v,t[1]=(i*U-n*A-s*C)*v,t[2]=(g*E-w*M+x*b)*v,t[3]=(p*M-u*E-f*b)*v,t[4]=(h*R-a*A-d*L)*v,t[5]=(r*A-i*R+s*L)*v,t[6]=(w*B-m*E-x*P)*v,t[7]=(l*E-p*B+f*P)*v,t[8]=(a*U-c*R+d*G)*v,t[9]=(n*R-r*U-s*G)*v,t[10]=(m*M-g*B+x*y)*v,t[11]=(u*B-l*M-f*y)*v,t[12]=(c*L-a*C-h*G)*v,t[13]=(r*C-n*L+i*G)*v,t[14]=(g*P-m*b-w*y)*v,t[15]=(l*b-u*P+p*y)*v,t):null}function K(t,e,r){var n=r[0],i=r[1],s=r[2],a,c,h,d,l,u,p,f,m,g,w,x;return e===t?(t[12]=e[0]*n+e[4]*i+e[8]*s+e[12],t[13]=e[1]*n+e[5]*i+e[9]*s+e[13],t[14]=e[2]*n+e[6]*i+e[10]*s+e[14],t[15]=e[3]*n+e[7]*i+e[11]*s+e[15]):(a=e[0],c=e[1],h=e[2],d=e[3],l=e[4],u=e[5],p=e[6],f=e[7],m=e[8],g=e[9],w=e[10],x=e[11],t[0]=a,t[1]=c,t[2]=h,t[3]=d,t[4]=l,t[5]=u,t[6]=p,t[7]=f,t[8]=m,t[9]=g,t[10]=w,t[11]=x,t[12]=a*n+l*i+m*s+e[12],t[13]=c*n+u*i+g*s+e[13],t[14]=h*n+p*i+w*s+e[14],t[15]=d*n+f*i+x*s+e[15]),t}function Y(t,e,r){var n=Math.sin(r),i=Math.cos(r),s=e[0],a=e[1],c=e[2],h=e[3],d=e[8],l=e[9],u=e[10],p=e[11];return e!==t&&(t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15]),t[0]=s*i-d*n,t[1]=a*i-l*n,t[2]=c*i-u*n,t[3]=h*i-p*n,t[8]=s*n+d*i,t[9]=a*n+l*i,t[10]=c*n+u*i,t[11]=h*n+p*i,t}function Z(t,e,r,n,i){var s=1/Math.tan(e/2);if(t[0]=s/r,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=s,t[6]=0,t[7]=0,t[8]=0,t[9]=0,t[11]=-1,t[12]=0,t[13]=0,t[15]=0,i!=null&&i!==1/0){var a=1/(n-i);t[10]=(i+n)*a,t[14]=2*i*n*a}else t[10]=-1,t[14]=-2*n;return t}var $=Z;function J(t,e,r,n){var i,s,a,c,h,d,l,u,p,f,m=e[0],g=e[1],w=e[2],x=n[0],y=n[1],P=n[2],B=r[0],b=r[1],M=r[2];return Math.abs(m-B)<F&&Math.abs(g-b)<F&&Math.abs(w-M)<F?q(t):(l=m-B,u=g-b,p=w-M,f=1/Math.sqrt(l*l+u*u+p*p),l*=f,u*=f,p*=f,i=y*p-P*u,s=P*l-x*p,a=x*u-y*l,f=Math.sqrt(i*i+s*s+a*a),f?(f=1/f,i*=f,s*=f,a*=f):(i=0,s=0,a=0),c=u*a-p*s,h=p*i-l*a,d=l*s-u*i,f=Math.sqrt(c*c+h*h+d*d),f?(f=1/f,c*=f,h*=f,d*=f):(c=0,h=0,d=0),t[0]=i,t[1]=c,t[2]=l,t[3]=0,t[4]=s,t[5]=h,t[6]=u,t[7]=0,t[8]=a,t[9]=d,t[10]=p,t[11]=0,t[12]=-(i*m+s*g+a*w),t[13]=-(c*m+h*g+d*w),t[14]=-(l*m+u*g+p*w),t[15]=1,t)}function z(){var t=new S(3);return S!=Float32Array&&(t[0]=0,t[1]=0,t[2]=0),t}function k(t){var e=new S(3);return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function Q(t){var e=t[0],r=t[1],n=t[2];return Math.sqrt(e*e+r*r+n*n)}function I(t,e,r){var n=new S(3);return n[0]=t,n[1]=e,n[2]=r,n}function ee(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t}function D(t,e,r,n){return t[0]=e,t[1]=r,t[2]=n,t}function O(t,e,r){return t[0]=e[0]+r[0],t[1]=e[1]+r[1],t[2]=e[2]+r[2],t}function T(t,e,r){return t[0]=e[0]*r,t[1]=e[1]*r,t[2]=e[2]*r,t}function te(t,e){var r=e[0],n=e[1],i=e[2],s=r*r+n*n+i*i;return s>0&&(s=1/Math.sqrt(s)),t[0]=e[0]*s,t[1]=e[1]*s,t[2]=e[2]*s,t}function W(t,e,r,n){var i=e[0],s=e[1],a=e[2];return t[0]=i+n*(r[0]-i),t[1]=s+n*(r[1]-s),t[2]=a+n*(r[2]-a),t}(function(){var t=z();return function(e,r,n,i,s,a){var c,h;for(r||(r=3),n||(n=0),i?h=Math.min(i*r+n,e.length):h=e.length,c=n;c<h;c+=r)t[0]=e[c],t[1]=e[c+1],t[2]=e[c+2],s(t,t,a),e[c]=t[0],e[c+1]=t[1],e[c+2]=t[2];return e}})();const re=`struct Uniforms {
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
}`;class ie{constructor(e){o(this,"renderer");o(this,"pipeline");o(this,"vertexBuffer");o(this,"indexBuffer");o(this,"uniformBuffer");o(this,"bindGroup");o(this,"indexCount",0);o(this,"time",0);o(this,"gridSize",200);o(this,"tileSize",100);o(this,"renderDistance",500);this.renderer=e}async initialize(){await this.createShaders(),this.createGeometry(),this.createUniforms()}async createShaders(){const e=this.renderer.createShaderModule(re),r=this.renderer.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]});this.pipeline=this.renderer.createRenderPipeline({layout:this.renderer.getDevice().createPipelineLayout({bindGroupLayouts:[r]}),vertex:{module:e,entryPoint:"vs_main",buffers:[{arrayStride:5*4,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:3*4,format:"float32x2"}]}]},fragment:{module:e,entryPoint:"fs_main",targets:[{format:this.renderer.getFormat(),blend:{color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}}}]},primitive:{topology:"triangle-list"},depthStencil:{depthWriteEnabled:!0,depthCompare:"less",format:"depth24plus"}})}createGeometry(){const e=[],r=[],n=this.gridSize/2,i=this.tileSize/this.gridSize;for(let s=0;s<=this.gridSize;s++)for(let a=0;a<=this.gridSize;a++){const c=(a-n)*i,h=(s-n)*i;e.push(c,0,h),e.push(a/this.gridSize,s/this.gridSize)}for(let s=0;s<this.gridSize;s++)for(let a=0;a<this.gridSize;a++){const c=s*(this.gridSize+1)+a,h=c+1,d=(s+1)*(this.gridSize+1)+a,l=d+1;r.push(c,d,h),r.push(h,d,l)}this.indexCount=r.length,this.vertexBuffer=this.renderer.createBuffer({size:e.length*4,usage:GPUBufferUsage.VERTEX,mappedAtCreation:!0}),new Float32Array(this.vertexBuffer.getMappedRange()).set(e),this.vertexBuffer.unmap(),this.indexBuffer=this.renderer.createBuffer({size:r.length*4,usage:GPUBufferUsage.INDEX,mappedAtCreation:!0}),new Uint32Array(this.indexBuffer.getMappedRange()).set(r),this.indexBuffer.unmap()}createUniforms(){this.uniformBuffer=this.renderer.createBuffer({size:148,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bindGroup=this.renderer.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.uniformBuffer}}]})}update(e,r){this.time+=e}render(e,r,n=z()){const i=new ArrayBuffer(148),s=new Float32Array(i);s.set(e,0),s.set(r,16),s[32]=this.time,s[33]=n[0],s[34]=n[1],s[35]=n[2],this.renderer.writeBuffer(this.uniformBuffer,i);const a=this.renderer.getRenderPassEncoder();a.setPipeline(this.pipeline),a.setBindGroup(0,this.bindGroup),a.setVertexBuffer(0,this.vertexBuffer),a.setIndexBuffer(this.indexBuffer,"uint32"),a.drawIndexed(this.indexCount)}}const ne=`struct Uniforms {
    modelMatrix: mat4x4<f32>,
    viewMatrix: mat4x4<f32>,
    projectionMatrix: mat4x4<f32>,
    normalMatrix: mat4x4<f32>,
}

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

struct VertexInput {
    @location(0) position: vec3<f32>,
    @location(1) normal: vec3<f32>,
    @location(2) color: vec3<f32>,
}

struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) worldPosition: vec3<f32>,
    @location(1) normal: vec3<f32>,
    @location(2) color: vec3<f32>,
}

@vertex
fn vs_main(input: VertexInput) -> VertexOutput {
    var output: VertexOutput;
    
    // Transform position to world space
    let worldPos = uniforms.modelMatrix * vec4<f32>(input.position, 1.0);
    output.worldPosition = worldPos.xyz;
    
    // Transform to clip space
    let viewPos = uniforms.viewMatrix * worldPos;
    output.position = uniforms.projectionMatrix * viewPos;
    
    // Transform normal to world space
    output.normal = normalize((uniforms.normalMatrix * vec4<f32>(input.normal, 0.0)).xyz);
    
    output.color = input.color;
    
    return output;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4<f32> {
    let lightDir = normalize(vec3<f32>(0.5, 1.0, 0.3));
    let normal = normalize(input.normal);
    
    // Basic lighting calculation
    let diffuse = max(dot(normal, lightDir), 0.0);
    let ambient = 0.3;
    let lighting = ambient + diffuse * 0.7;
    
    let finalColor = input.color * lighting;
    
    return vec4<f32>(finalColor, 1.0);
}`;class se{constructor(e){o(this,"renderer");o(this,"pipeline");o(this,"vertexBuffer");o(this,"indexBuffer");o(this,"uniformBuffer");o(this,"bindGroup");o(this,"indexCount",0);o(this,"position",I(0,0,0));o(this,"rotation",0);o(this,"velocity",z());o(this,"angularVelocity",0);o(this,"maxSpeed",15);o(this,"acceleration",8);o(this,"deceleration",4);o(this,"turnSpeed",2);o(this,"drag",.95);o(this,"angularDrag",.9);this.renderer=e}async initialize(){await this.createShaders(),this.createGeometry(),this.createUniforms()}async createShaders(){const e=this.renderer.createShaderModule(ne),r=this.renderer.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]});this.pipeline=this.renderer.createRenderPipeline({layout:this.renderer.getDevice().createPipelineLayout({bindGroupLayouts:[r]}),vertex:{module:e,entryPoint:"vs_main",buffers:[{arrayStride:9*4,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:3*4,format:"float32x3"},{shaderLocation:2,offset:6*4,format:"float32x3"}]}]},fragment:{module:e,entryPoint:"fs_main",targets:[{format:this.renderer.getFormat()}]},primitive:{topology:"triangle-list",cullMode:"back"},depthStencil:{depthWriteEnabled:!0,depthCompare:"less",format:"depth24plus"}})}createGeometry(){const e=[],r=[],n=[[0,.2,2,0,1,0,.8,.6,.4],[-.5,0,1.5,0,1,0,.8,.6,.4],[.5,0,1.5,0,1,0,.8,.6,.4],[-.8,0,0,0,1,0,.6,.4,.2],[.8,0,0,0,1,0,.6,.4,.2],[-.6,0,-1.5,0,1,0,.8,.6,.4],[.6,0,-1.5,0,1,0,.8,.6,.4],[0,.1,-2,0,1,0,.8,.6,.4],[-.4,.3,1.2,0,1,0,.9,.8,.6],[.4,.3,1.2,0,1,0,.9,.8,.6],[-.6,.3,0,0,1,0,.9,.8,.6],[.6,.3,0,0,1,0,.9,.8,.6],[-.4,.3,-1.2,0,1,0,.9,.8,.6],[.4,.3,-1.2,0,1,0,.9,.8,.6],[0,.3,0,0,1,0,.4,.2,.1],[0,2.5,0,0,1,0,.4,.2,.1],[.1,2.3,.5,0,0,1,1,1,1],[.1,1,.5,0,0,1,1,1,1],[.1,2.3,-.5,0,0,1,1,1,1],[.1,1,-.5,0,0,1,1,1,1]];for(const s of n)e.push(...s);const i=[0,1,2,1,3,4,1,4,2,3,5,6,3,6,4,5,7,6,2,4,3,2,3,1,4,6,5,4,5,3,6,7,5,8,10,9,9,10,11,10,12,11,11,12,13,14,15,14,16,17,18,17,19,18];r.push(...i),this.indexCount=r.length,this.vertexBuffer=this.renderer.createBuffer({size:e.length*4,usage:GPUBufferUsage.VERTEX,mappedAtCreation:!0}),new Float32Array(this.vertexBuffer.getMappedRange()).set(e),this.vertexBuffer.unmap(),this.indexBuffer=this.renderer.createBuffer({size:r.length*4,usage:GPUBufferUsage.INDEX,mappedAtCreation:!0}),new Uint32Array(this.indexBuffer.getMappedRange()).set(r),this.indexBuffer.unmap()}createUniforms(){this.uniformBuffer=this.renderer.createBuffer({size:256,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.bindGroup=this.renderer.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.uniformBuffer}}]})}update(e,r){let n=0,i=0;r.forward&&(n+=1),r.backward&&(n-=1),r.left&&(i-=1),r.right&&(i+=1),this.angularVelocity+=i*this.turnSpeed*e,this.angularVelocity*=this.angularDrag,this.rotation+=this.angularVelocity*e;const s=I(Math.sin(this.rotation),0,Math.cos(this.rotation));if(n!==0){const h=z();T(h,s,n*this.acceleration*e),O(this.velocity,this.velocity,h)}T(this.velocity,this.velocity,this.drag),Q(this.velocity)>this.maxSpeed&&(te(this.velocity,this.velocity),T(this.velocity,this.velocity,this.maxSpeed));const c=z();T(c,this.velocity,e),O(this.position,this.position,c),this.position[1]=.5}render(e,r){const n=V();K(n,n,this.position),Y(n,n,this.rotation);const i=V();X(i,n),j(i,i);const s=new ArrayBuffer(16*4*4),a=new Float32Array(s);a.set(n,0),a.set(e,16),a.set(r,32),a.set(i,48),this.renderer.writeBuffer(this.uniformBuffer,s);const c=this.renderer.getRenderPassEncoder();c.setPipeline(this.pipeline),c.setBindGroup(0,this.bindGroup),c.setVertexBuffer(0,this.vertexBuffer),c.setIndexBuffer(this.indexBuffer,"uint32"),c.drawIndexed(this.indexCount)}getPosition(){return k(this.position)}getRotation(){return this.rotation}}class ae{constructor(){o(this,"position",z());o(this,"target",z());o(this,"up",I(0,1,0));o(this,"distance",8);o(this,"height",4);o(this,"fov",Math.PI/4);o(this,"nearPlane",.1);o(this,"farPlane",1e3);o(this,"followSpeed",5);o(this,"currentBoatPosition",z());o(this,"currentBoatRotation",0);D(this.position,0,this.height,-this.distance),D(this.target,0,0,0)}update(e,r){W(this.currentBoatPosition,this.currentBoatPosition,e,.1),this.currentBoatRotation=this.lerpAngle(this.currentBoatRotation,r,.1);const n=Math.sin(this.currentBoatRotation+Math.PI)*this.distance,i=Math.cos(this.currentBoatRotation+Math.PI)*this.distance,s=I(this.currentBoatPosition[0]+n,this.currentBoatPosition[1]+this.height,this.currentBoatPosition[2]+i);W(this.position,this.position,s,.1),ee(this.target,this.currentBoatPosition),this.target[1]+=1}lerpAngle(e,r,n){let i=r-e;for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return e+i*n}getViewMatrix(){const e=V();return J(e,this.position,this.target,this.up),e}getProjectionMatrix(e){const r=V();return $(r,this.fov,e,this.nearPlane,this.farPlane),r}getPosition(){return k(this.position)}}class oe{constructor(){o(this,"keys",new Set);this.setupEventListeners()}setupEventListeners(){document.addEventListener("keydown",e=>{this.keys.add(e.code.toLowerCase())}),document.addEventListener("keyup",e=>{this.keys.delete(e.code.toLowerCase())}),document.addEventListener("keydown",e=>{["KeyW","KeyA","KeyS","KeyD"].includes(e.code)&&e.preventDefault()})}getInput(){return{forward:this.keys.has("keyw"),backward:this.keys.has("keys"),left:this.keys.has("keya"),right:this.keys.has("keyd")}}isKeyPressed(e){return this.keys.has(e.toLowerCase())}}class ce{constructor(e){o(this,"canvas");o(this,"renderer");o(this,"ocean");o(this,"boat");o(this,"camera");o(this,"inputManager");o(this,"lastTime",0);o(this,"isRunning",!1);o(this,"gameLoop",()=>{if(!this.isRunning)return;const e=performance.now(),r=(e-this.lastTime)/1e3;this.lastTime=e,this.update(r),this.render(),requestAnimationFrame(this.gameLoop)});this.canvas=e}async initialize(){this.resizeCanvas(),window.addEventListener("resize",()=>this.resizeCanvas()),this.renderer=new _(this.canvas),await this.renderer.initialize(),this.ocean=new ie(this.renderer),await this.ocean.initialize(),this.boat=new se(this.renderer),await this.boat.initialize(),this.camera=new ae,this.inputManager=new oe}start(){this.isRunning=!0,this.lastTime=performance.now(),this.gameLoop()}stop(){this.isRunning=!1}resizeCanvas(){const e=window.devicePixelRatio||1,r=Math.floor(window.innerWidth*e),n=Math.floor(window.innerHeight*e);this.canvas.width=r,this.canvas.height=n,this.canvas.style.width=window.innerWidth+"px",this.canvas.style.height=window.innerHeight+"px"}update(e){const r=this.inputManager.getInput();this.boat.update(e,r),this.camera.update(this.boat.getPosition(),this.boat.getRotation()),this.ocean.update(e,this.boat.getPosition())}render(){const e=this.camera.getViewMatrix(),r=this.camera.getProjectionMatrix(this.canvas.width/this.canvas.height);this.renderer.beginFrame(),this.ocean.render(e,r),this.boat.render(e,r),this.renderer.endFrame()}}async function he(){try{const t=document.getElementById("gameCanvas"),e=document.getElementById("error");if(!t)throw new Error("Canvas element not found");if(!navigator.gpu)throw new Error("WebGPU is not supported in this browser");const r=new ce(t);await r.initialize(),r.start()}catch(t){console.error("Failed to initialize game:",t);const e=document.getElementById("error");e.style.display="block",e.innerHTML=`
            <h3>Error Starting Game</h3>
            <p>${t instanceof Error?t.message:"Unknown error"}</p>
            <p>Please make sure you're using a WebGPU-compatible browser.</p>
        `}}he();
