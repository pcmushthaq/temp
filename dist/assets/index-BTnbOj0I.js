(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();var F=1e-6,z=typeof Float32Array<"u"?Float32Array:Array;function A(){var e=new z(16);return z!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0),e[0]=1,e[5]=1,e[10]=1,e[15]=1,e}function Pe(e,t,n,a,r,o,s,i,l,g,c,h,d,f,v,b){var u=new z(16);return u[0]=e,u[1]=t,u[2]=n,u[3]=a,u[4]=r,u[5]=o,u[6]=s,u[7]=i,u[8]=l,u[9]=g,u[10]=c,u[11]=h,u[12]=d,u[13]=f,u[14]=v,u[15]=b,u}function xe(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function Be(e,t,n){var a=t[0],r=t[1],o=t[2],s=t[3],i=t[4],l=t[5],g=t[6],c=t[7],h=t[8],d=t[9],f=t[10],v=t[11],b=t[12],u=t[13],P=t[14],x=t[15],m=n[0],w=n[1],y=n[2],p=n[3];return e[0]=m*a+w*i+y*h+p*b,e[1]=m*r+w*l+y*d+p*u,e[2]=m*o+w*g+y*f+p*P,e[3]=m*s+w*c+y*v+p*x,m=n[4],w=n[5],y=n[6],p=n[7],e[4]=m*a+w*i+y*h+p*b,e[5]=m*r+w*l+y*d+p*u,e[6]=m*o+w*g+y*f+p*P,e[7]=m*s+w*c+y*v+p*x,m=n[8],w=n[9],y=n[10],p=n[11],e[8]=m*a+w*i+y*h+p*b,e[9]=m*r+w*l+y*d+p*u,e[10]=m*o+w*g+y*f+p*P,e[11]=m*s+w*c+y*v+p*x,m=n[12],w=n[13],y=n[14],p=n[15],e[12]=m*a+w*i+y*h+p*b,e[13]=m*r+w*l+y*d+p*u,e[14]=m*o+w*g+y*f+p*P,e[15]=m*s+w*c+y*v+p*x,e}function Se(e,t,n,a,r){var o=1/Math.tan(t/2);if(e[0]=o/n,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=o,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,r!=null&&r!==1/0){var s=1/(a-r);e[10]=(r+a)*s,e[14]=2*r*a*s}else e[10]=-1,e[14]=-2*a;return e}var $=Se;function Me(e,t,n,a){var r,o,s,i,l,g,c,h,d,f,v=t[0],b=t[1],u=t[2],P=a[0],x=a[1],m=a[2],w=n[0],y=n[1],p=n[2];return Math.abs(v-w)<F&&Math.abs(b-y)<F&&Math.abs(u-p)<F?xe(e):(c=v-w,h=b-y,d=u-p,f=1/Math.sqrt(c*c+h*h+d*d),c*=f,h*=f,d*=f,r=x*d-m*h,o=m*c-P*d,s=P*h-x*c,f=Math.sqrt(r*r+o*o+s*s),f?(f=1/f,r*=f,o*=f,s*=f):(r=0,o=0,s=0),i=h*s-d*o,l=d*r-c*s,g=c*o-h*r,f=Math.sqrt(i*i+l*l+g*g),f?(f=1/f,i*=f,l*=f,g*=f):(i=0,l=0,g=0),e[0]=r,e[1]=i,e[2]=c,e[3]=0,e[4]=o,e[5]=l,e[6]=h,e[7]=0,e[8]=s,e[9]=g,e[10]=d,e[11]=0,e[12]=-(r*v+o*b+s*u),e[13]=-(i*v+l*b+g*u),e[14]=-(c*v+h*b+d*u),e[15]=1,e)}function M(){var e=new z(3);return z!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e}function V(e,t,n){var a=new z(3);return a[0]=e,a[1]=t,a[2]=n,a}function Q(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e[2]=t[2]+n[2],e}function Le(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e[2]=t[2]-n[2],e}function ne(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e}function ze(e,t,n,a){return e[0]=t[0]+n[0]*a,e[1]=t[1]+n[1]*a,e[2]=t[2]+n[2]*a,e}function q(e,t){var n=t[0],a=t[1],r=t[2],o=n*n+a*a+r*r;return o>0&&(o=1/Math.sqrt(o)),e[0]=t[0]*o,e[1]=t[1]*o,e[2]=t[2]*o,e}function Ue(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function Ge(e,t,n){var a=t[0],r=t[1],o=t[2],s=n[0],i=n[1],l=n[2];return e[0]=r*l-o*i,e[1]=o*s-a*l,e[2]=a*i-r*s,e}function We(e,t,n){var a=t[0],r=t[1],o=t[2];return e[0]=a*n[0]+r*n[3]+o*n[6],e[1]=a*n[1]+r*n[4]+o*n[7],e[2]=a*n[2]+r*n[5]+o*n[8],e}var Oe=Le;(function(){var e=M();return function(t,n,a,r,o,s){var i,l;for(n||(n=3),a||(a=0),r?l=Math.min(r*n+a,t.length):l=t.length,i=a;i<l;i+=n)e[0]=t[i],e[1]=t[i+1],e[2]=t[i+2],o(e,e,s),t[i]=e[0],t[i+1]=e[1],t[i+2]=e[2];return t}})();function H(){var e=new z(2);return z!=Float32Array&&(e[0]=0,e[1]=0),e}function E(e,t){var n=new z(2);return n[0]=e,n[1]=t,n}function D(e,t){var n=t[0],a=t[1],r=n*n+a*a;return r>0&&(r=1/Math.sqrt(r)),e[0]=t[0]*r,e[1]=t[1]*r,e}(function(){var e=H();return function(t,n,a,r,o,s){var i,l;for(n||(n=2),a||(a=0),r?l=Math.min(r*n+a,t.length):l=t.length,i=a;i<l;i+=n)e[0]=t[i],e[1]=t[i+1],o(e,e,s),t[i]=e[0],t[i+1]=e[1];return t}})();function ke(){const e={forward:!1,backward:!1,left:!1,right:!1,boost:!1,brake:!1},t=a=>{switch(a.code){case"KeyW":e.forward=!0;break;case"KeyS":e.backward=!0;break;case"KeyA":e.left=!0;break;case"KeyD":e.right=!0;break;case"ShiftLeft":case"ShiftRight":e.boost=!0;break;case"Space":e.brake=!0;break}},n=a=>{switch(a.code){case"KeyW":e.forward=!1;break;case"KeyS":e.backward=!1;break;case"KeyA":e.left=!1;break;case"KeyD":e.right=!1;break;case"ShiftLeft":case"ShiftRight":e.boost=!1;break;case"Space":e.brake=!1;break}};return window.addEventListener("keydown",t),window.addEventListener("keyup",n),e}function He(e){const{tilesPerSide:t,tileSize:n}=e,a=t+1,r=a*a,o=4,s=new Float32Array(r*o);let i=0;for(let d=0;d<a;d++)for(let f=0;f<a;f++){const v=f*n,b=d*n;s[i++]=v,s[i++]=b,s[i++]=f/t,s[i++]=d/t}const g=t*t*6,c=new Uint32Array(g);let h=0;for(let d=0;d<t;d++)for(let f=0;f<t;f++){const v=d*a+f,b=v+1,u=v+a,P=u+1;c[h++]=v,c[h++]=u,c[h++]=b,c[h++]=b,c[h++]=u,c[h++]=P}return{vertexBuffer:s,indexBuffer:c,vertexStride:o,attributes:{posXZ:{offset:0,format:"float32x2",size:2},uv:{offset:2*4,format:"float32x2",size:2}}}}function Ve(){const r=[],o=[],s=[];function i(c,h){const d=r.length/3;for(const f of c)r.push(f[0],f[1],f[2]),o.push(h[0],h[1],h[2]);s.push(d,d+1,d+2),s.push(d,d+2,d+3)}i([[.6,-.3,-1.8],[.6,-.3,1.8],[.6,.3,1.8],[.6,.3,-1.8]],[1,0,0]),i([[-.6,-.3,1.8],[-.6,-.3,-1.8],[-.6,.3,-1.8],[-.6,.3,1.8]],[-1,0,0]),i([[-.6,.3,-1.8],[.6,.3,-1.8],[.6,.3,1.8],[-.6,.3,1.8]],[0,1,0]),i([[-.6,-.3,1.8],[.6,-.3,1.8],[.6,-.3,-1.8],[-.6,-.3,-1.8]],[0,-1,0]),i([[-.6,-.3,1.8],[.6,-.3,1.8],[.6,.3,1.8],[-.6,.3,1.8]],[0,0,1]),i([[.6,-.3,-1.8],[-.6,-.3,-1.8],[-.6,.3,-1.8],[.6,.3,-1.8]],[0,0,-1]);for(let c=0;c<r.length;c+=3){const h=r[c+2],f=1-.35*Math.max(0,(h+1.8)/(2*1.8));r[c+0]*=f}const l=new Float32Array(r.length/3*6);let g=0;for(let c=0;c<r.length/3;c++)l[g++]=r[c*3+0],l[g++]=r[c*3+1],l[g++]=r[c*3+2],l[g++]=o[c*3+0],l[g++]=o[c*3+1],l[g++]=o[c*3+2];return{vertexBuffer:l,indexBuffer:new Uint32Array(s),vertexStride:6,attributes:{position:{offset:0,format:"float32x3",size:3},normal:{offset:3*4,format:"float32x3",size:3}}}}const J=`struct GlobalUniforms {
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
}`,ee=`struct GlobalUniforms {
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
}`,I=document.getElementById("gfx"),re=document.getElementById("status"),ae=64,O=8,Ae=ae*O,te=Ae*.5,W=ke();function N(e,t){if(!e)throw new Error(t)}async function Ee(){N(!!navigator.gpu,"WebGPU not supported. Use Chrome/Edge with chrome://flags/#enable-unsafe-webgpu or a recent stable that supports it.");const e=await navigator.gpu.requestAdapter();N(e,"Failed to get GPU adapter");const t=await e.requestDevice(),n=I.getContext("webgpu");N(n,"Failed to get WebGPU canvas context");const a=window.devicePixelRatio||1;function r(){const B=Math.floor(window.innerWidth*a),U=Math.floor(window.innerHeight*a);I.width=B,I.height=U,n.configure({device:t,format:navigator.gpu.getPreferredCanvasFormat(),alphaMode:"opaque"}),o=t.createTexture({size:{width:B,height:U},format:"depth24plus",usage:GPUTextureUsage.RENDER_ATTACHMENT}),s=o.createView(),i=$(A(),Math.PI/3,B/U,.1,5e3)}let o=t.createTexture({size:{width:1,height:1},format:"depth24plus",usage:GPUTextureUsage.RENDER_ATTACHMENT}),s=o.createView(),i=$(A(),Math.PI/3,window.innerWidth/window.innerHeight,.1,5e3);r(),window.addEventListener("resize",r);const l=He({tilesPerSide:ae,tileSize:O}),g=t.createBuffer({size:l.vertexBuffer.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(g,0,l.vertexBuffer);const c=t.createBuffer({size:l.indexBuffer.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(c,0,l.indexBuffer);const h=Ve(),d=t.createBuffer({size:h.vertexBuffer.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(d,0,h.vertexBuffer);const f=t.createBuffer({size:h.indexBuffer.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(f,0,h.indexBuffer);const v=t.createBuffer({size:128,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),b=t.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),u=t.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),P=t.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}}]}),x=t.createRenderPipeline({layout:t.createPipelineLayout({bindGroupLayouts:[u]}),vertex:{module:t.createShaderModule({code:J}),entryPoint:"vs",buffers:[{arrayStride:l.vertexStride*4,attributes:[{shaderLocation:0,offset:l.attributes.posXZ.offset,format:l.attributes.posXZ.format},{shaderLocation:1,offset:l.attributes.uv.offset,format:l.attributes.uv.format}]}]},fragment:{module:t.createShaderModule({code:J}),entryPoint:"fs",targets:[{format:navigator.gpu.getPreferredCanvasFormat()}]},primitive:{topology:"triangle-list",cullMode:"back"},depthStencil:{depthWriteEnabled:!0,depthCompare:"less",format:"depth24plus"}}),m=t.createRenderPipeline({layout:t.createPipelineLayout({bindGroupLayouts:[u,P]}),vertex:{module:t.createShaderModule({code:ee}),entryPoint:"vs",buffers:[{arrayStride:h.vertexStride*4,attributes:[{shaderLocation:0,offset:h.attributes.position.offset,format:h.attributes.position.format},{shaderLocation:1,offset:h.attributes.normal.offset,format:h.attributes.normal.format}]}]},fragment:{module:t.createShaderModule({code:ee}),entryPoint:"fs",targets:[{format:navigator.gpu.getPreferredCanvasFormat()}]},primitive:{topology:"triangle-list",cullMode:"back"},depthStencil:{depthWriteEnabled:!0,depthCompare:"less",format:"depth24plus"}}),w=t.createBindGroup({layout:u,entries:[{binding:0,resource:{buffer:v}}]}),y=t.createBindGroup({layout:P,entries:[{binding:0,resource:{buffer:b}}]}),p=V(0,0,0);let k=0,L=0;const T=30,oe=20,ie=1.5,se=.6,fe=2,R=A(),X=A(),le=V(0,6,-12);let Z=performance.now()/1e3;function ce(B,U){const he=(W.forward?1:0)-(W.backward?1:0),K=W.boost?fe:1,de=W.brake?3:1;L+=he*oe*K*B,L-=Math.sign(L)*se*de*B*(1+Math.abs(L)*.05),L=Math.max(-T*.3,Math.min(T*K,L));const ue=(W.right?1:0)-(W.left?1:0);k+=ue*ie*(1+.2*Math.abs(L)/T)*B;const Y=V(Math.sin(k),0,Math.cos(k));ze(p,p,Y,L*B);const pe=Math.floor(p[0]/O)*O-te,ge=Math.floor(p[2]/O)*O-te,C=Te(p[0],p[2],U);p[1]=C.height;const ve=qe(p,k,C.normal),me=We(M(),le,De(k)),we=Q(M(),p,me),be=Q(M(),p,ne(M(),Y,10));Me(R,we,be,C.normal),Be(X,i,R);const G=new Float32Array(32);G.set(X,0),G[16]=U,G[20]=p[0],G[21]=p[1],G[22]=p[2],G[24]=pe,G[25]=ge,t.queue.writeBuffer(v,0,G.buffer),t.queue.writeBuffer(b,0,ve.buffer);const j=t.createCommandEncoder(),ye=n.getCurrentTexture().createView(),S=j.beginRenderPass({colorAttachments:[{view:ye,clearValue:{r:.04,g:.08,b:.12,a:1},loadOp:"clear",storeOp:"store"}],depthStencilAttachment:{view:s,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});S.setPipeline(x),S.setBindGroup(0,w),S.setVertexBuffer(0,g),S.setIndexBuffer(c,"uint32"),S.drawIndexed(l.indexBuffer.length),S.setPipeline(m),S.setBindGroup(0,w),S.setBindGroup(1,y),S.setVertexBuffer(0,d),S.setIndexBuffer(f,"uint32"),S.drawIndexed(h.indexBuffer.length),S.end(),t.queue.submit([j.finish()]),re.textContent=`Speed: ${L.toFixed(1)} u/s`}function _(){const B=performance.now()/1e3,U=Math.min(.05,B-Z);Z=B,ce(U,B),requestAnimationFrame(_)}requestAnimationFrame(_)}function De(e){const t=Math.cos(e),n=Math.sin(e);return new Float32Array([t,0,-n,0,1,0,n,0,t])}function qe(e,t,n){const a=q(M(),n),r=V(Math.sin(t),0,Math.cos(t)),o=q(M(),Oe(M(),r,ne(M(),a,Ue(r,a)))),s=q(M(),Ge(M(),o,a));return Pe(s[0],s[1],s[2],0,a[0],a[1],a[2],0,-o[0],-o[1],-o[2],0,e[0],e[1],e[2],1)}function Te(e,t,n){const a=[D(H(),E(1,.2)),D(H(),E(-.3,1)),D(H(),E(.6,-1)),D(H(),E(-1,-.4))],r=[{a:.25,lambda:12,speed:1.2,steep:.9},{a:.18,lambda:7,speed:1.6,steep:.8},{a:.12,lambda:4,speed:2.3,steep:.7},{a:.06,lambda:2,speed:3.1,steep:.6}];let o=0,s=0,i=0,l=0,g=1,c=0;for(let d=0;d<4;d++){const f=a[d],v=r[d],b=2*Math.PI/v.lambda,u=Math.sqrt(9.8*b),P=v.steep*.5*v.a*b,x=b*(f[0]*e+f[1]*t)-(u+v.speed)*n,m=Math.cos(x),w=Math.sin(x);o+=P*f[0]*m,s+=v.a*w,i+=P*f[1]*m,l-=f[0]*b*v.a*Math.cos(x),c-=f[1]*b*v.a*Math.cos(x),g-=P*Math.sin(x)}const h=q(M(),V(l,g,c));return{height:s,normal:h}}Ee().catch(e=>{console.error(e),re.textContent=String(e)});
