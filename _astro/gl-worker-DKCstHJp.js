(function(){function e(e){return e<=0?0:e>=1?1:e}let{min:t,max:n,cbrt:r,sqrt:i,acos:a,cos:o}=Math,s=(e,s,c,l)=>{let u=1/n(l,i(e)),d=e*u,f=d*u,p=l*u,m=c*f,h=p*p+m,g=-p*(p*p+1.5*m)-s*d*f,_=g*g-h*h*h,v;if(!h||_>1e-12*g*g){let e=-r(g<0?g-i(_):g+i(_));v=e+h/e||0}else{let e=i(h);v=2*e*o(a(n(-1,t(1,-g/(h*e))))/3)}return t(1,d/(v+p))},c=(e,t,n,r)=>((t*e+n)*e+r)*e;function l(t,n,r,i){if(!(0<=t&&t<=1&&0<=r&&r<=1))throw Error(`bezier x values must be in [0, 1] range`);if(t===n&&r===i)return e;let a=(3*t-3*r+1)/2,o=r-2*t,l=t,u=3*n-3*i+1,d=3*(i-2*n),f=3*n;return function(t){return t>0&&t<1?c(s(t,a,o,l),u,d,f):e(t)}}function u(e,t,n,r,i){let a=i??/* @__PURE__ */ new Float32Array(16);i&&a.fill(0);let o=e*Math.PI/180,s=1/Math.tan(o/2),c=1/(n-r);return a[0]=s/t,a[5]=s,a[10]=(n+r)*c,a[11]=-1,a[14]=2*n*r*c,a}function d(e,t,n,r){let i=/* @__PURE__ */ new Float32Array(16),a=e*Math.PI/180,o=1/Math.tan(a/2),s=1/(n-r);return i[0]=o/t,i[5]=o,i[10]=r*s,i[11]=-1,i[14]=n*r*s,i}function f(e,t,n=[0,1,0],r){let i=r??/* @__PURE__ */ new Float32Array(16);i.fill(0);let a=e[0]-t[0],o=e[1]-t[1],s=e[2]-t[2],c=Math.sqrt(a*a+o*o+s*s);a/=c,o/=c,s/=c;let l=n[1]*s-n[2]*o,u=n[2]*a-n[0]*s,d=n[0]*o-n[1]*a,f=Math.sqrt(l*l+u*u+d*d);l/=f,u/=f,d/=f;let p=o*d-s*u,m=s*l-a*d,h=a*u-o*l;return i[0]=l,i[1]=p,i[2]=a,i[4]=u,i[5]=m,i[6]=o,i[8]=d,i[9]=h,i[10]=s,i[12]=-(l*e[0]+u*e[1]+d*e[2]),i[13]=-(p*e[0]+m*e[1]+h*e[2]),i[14]=-(a*e[0]+o*e[1]+s*e[2]),i[15]=1,i}function p(e,t,n){let[r,i,a]=e,[o,s,c]=t,l=Math.cos(o),u=Math.sin(o),d=Math.cos(s),f=Math.sin(s),p=Math.cos(c),m=Math.sin(c),h=n??/* @__PURE__ */ new Float32Array(16);return h[0]=d*p,h[1]=l*m+u*f*p,h[2]=u*m-l*f*p,h[3]=0,h[4]=-d*m,h[5]=l*p-u*f*m,h[6]=u*p+l*f*m,h[7]=0,h[8]=f,h[9]=-u*d,h[10]=l*d,h[11]=0,h[12]=r,h[13]=i,h[14]=a,h[15]=1,h}function m(e,t,n){let r=n??/* @__PURE__ */ new Float32Array(16);for(let n=0;n<4;n++)for(let i=0;i<4;i++)r[i*4+n]=e[n]*t[i*4]+e[4+n]*t[i*4+1]+e[8+n]*t[i*4+2]+e[12+n]*t[i*4+3];return r}function h(e,t,n,r){let[i,a,o]=e,s=t[3]*i+t[7]*a+t[11]*o+t[15],c=(t[0]*i+t[4]*a+t[8]*o+t[12])/s,l=(t[1]*i+t[5]*a+t[9]*o+t[13])/s;return[n/2*(c+1),r/2*(-l+1)]}function g(e,t){return[e[0]-t[0],e[1]-t[1],e[2]-t[2]]}function _(e){return[e[0],e[1],e[2]]}let v=/* @__PURE__ */ new Float32Array(16),ee=/* @__PURE__ */ new Float32Array(16),te=/* @__PURE__ */ new Float32Array(16);function ne(e,t=te){return u(e.fov,e.aspect,e.near,e.far,v),f(e.position,e.target,void 0,ee),m(v,ee,t)}let re=l(.645,.045,.355,1);function y(e,t){let n=(t-(e-performance.now()))/t;return re(Math.max(0,Math.min(n,1)))}function b(e,t,n,r=[0,0,0],i=[0,0,0]){let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,n,e.DYNAMIC_DRAW);let o=e.createVertexArray();e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,a);let s=e.getAttribLocation(t,`a_position`);e.enableVertexAttribArray(s),e.vertexAttribPointer(s,3,e.FLOAT,!1,0,0),e.bindVertexArray(null);let c=e.createBuffer(),l=e.createBuffer(),u=n.byteLength;e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,u,e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,u,e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null);let d=e.createVertexArray();e.bindVertexArray(d),e.bindBuffer(e.ARRAY_BUFFER,c),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0),e.bindVertexArray(null);let f=n;return{vao:o,lerpVao:d,vbo:a,vertexCount:n.length/3,position:_(r),rotation:_(i),opacity:1,getModelMatrix(e){return p(this.position,this.rotation,e)},setAnimationSource(t,n){e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferSubData(e.ARRAY_BUFFER,0,t),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferSubData(e.ARRAY_BUFFER,0,n),e.bindBuffer(e.ARRAY_BUFFER,null)},setCpuVertices(e){f=e},updateVertices(t){f=t,e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferSubData(e.ARRAY_BUFFER,0,t),e.bindBuffer(e.ARRAY_BUFFER,null)},getVertices(){return f},dispose(){e.deleteBuffer(a),e.deleteBuffer(c),e.deleteBuffer(l),e.deleteVertexArray(o),e.deleteVertexArray(d)}}}let x=[34/255,34/255,34/255];function ie(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`Shader compilation failed: ${t}`)}return r}function ae(e,t,n){let r=ie(e,e.VERTEX_SHADER,t),i=ie(e,e.FRAGMENT_SHADER,n),a=e.createProgram();if(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),!e.getProgramParameter(a,e.LINK_STATUS)){let t=e.getProgramInfoLog(a);throw e.deleteProgram(a),Error(`Program linking failed: ${t}`)}return a}function oe(e,t){return{modelViewMatrix:e.getUniformLocation(t,`u_modelViewMatrix`),projectionMatrix:e.getUniformLocation(t,`u_projectionMatrix`),pointSize:e.getUniformLocation(t,`u_pointSize`),scale:e.getUniformLocation(t,`u_scale`),fogColor:e.getUniformLocation(t,`u_fogColor`),fogDensity:e.getUniformLocation(t,`u_fogDensity`),opacity:e.getUniformLocation(t,`u_opacity`)}}function se(e){let t=ie(e,e.VERTEX_SHADER,`#version 300 es
layout(location = 0) in vec3 a_src0;
layout(location = 1) in vec3 a_delta;
uniform float u_progress;
out vec3 v_result;
void main() {
v_result = a_src0 + a_delta * u_progress;
gl_Position = vec4(0.0);
}`),n=ie(e,e.FRAGMENT_SHADER,`#version 300 es
void main() {}`),r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,n),e.transformFeedbackVaryings(r,[`v_result`],e.SEPARATE_ATTRIBS),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS)){let t=e.getProgramInfoLog(r);throw e.deleteProgram(r),Error(`TF lerp program linking failed: ${t}`)}return r}function ce(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`low-power`});if(!t)throw Error(`[WebGL2] Failed to acquire WebGL2 rendering context.`);let n=t,r=ae(n,`#version 300 es
in vec3 a_position;
uniform mat4 u_modelViewMatrix;
uniform mat4 u_projectionMatrix;
uniform float u_pointSize;
uniform float u_scale;
out float v_fogDepth;
void main() {
vec4 mvPosition = u_modelViewMatrix * vec4(a_position, 1.0);
gl_Position = u_projectionMatrix * mvPosition;
float depth = -mvPosition.z;
if (depth < 1.0) {
gl_PointSize = 0.0;
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
v_fogDepth = 0.0;
return;
}
gl_PointSize = min(u_pointSize * (u_scale / depth), 48.0);
v_fogDepth = depth;
}`,`#version 300 es
precision highp float;
uniform vec3 u_fogColor;
uniform float u_fogDensity;
uniform float u_opacity;
in float v_fogDepth;
out vec4 outColor;
void main() {
vec2 d = gl_PointCoord - vec2(0.5);
float distSq = dot(d, d);
if (distSq > 0.25) discard;
float dist = sqrt(distSq);
float alpha = 1.0 - smoothstep(0.45, 0.5, dist);
float fogAmount = u_fogDensity * v_fogDepth;
float fogFactor = exp(-fogAmount * fogAmount);
fogFactor = clamp(fogFactor, 0.0, 1.0);
vec3 color = mix(u_fogColor, vec3(1.0), fogFactor);
outColor = vec4(color, alpha * u_opacity);
}`),i=oe(n,r),a=se(n),o=n.getUniformLocation(a,`u_progress`),s=n.createTransformFeedback();n.useProgram(r),n.enable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),n.clearColor(x[0],x[1],x[2],1),n.uniform3fv(i.fogColor,x),n.uniform1f(i.fogDensity,.01),n.uniform1f(i.pointSize,1),n.uniform1f(i.scale,Math.max(e.height,1)*.5);let c={position:[0,0,200],target:[0,0,0],fov:45,aspect:Math.max(e.width,1)/Math.max(e.height,1),near:1,far:1e3},l=[];function d(e,t,i){let a=b(n,r,e,t,i);return l.push(a),a}let p=u(c.fov,c.aspect,c.near,c.far);n.uniformMatrix4fv(i.projectionMatrix,!1,p);let h=/* @__PURE__ */ new Float32Array(16),g=/* @__PURE__ */ new Float32Array(16),_=/* @__PURE__ */ new Float32Array(16);function v(){n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),f(c.position,c.target,void 0,h);for(let e of l)m(h,e.getModelMatrix(g),_),n.uniformMatrix4fv(i.modelViewMatrix,!1,_),n.uniform1f(i.opacity,e.opacity),n.bindVertexArray(e.vao),n.drawArrays(n.POINTS,0,e.vertexCount);n.bindVertexArray(null)}function ee(t,r,a=1){let o=Math.max(1,t),s=Math.max(1,r);e.width=Math.max(1,Math.round(o*a)),e.height=Math.max(1,Math.round(s*a)),`style`in e&&(e.style.width=`${o}px`,e.style.height=`${s}px`),n.viewport(0,0,e.width,e.height),c.aspect=o/s,p=u(c.fov,c.aspect,c.near,c.far),n.uniformMatrix4fv(i.projectionMatrix,!1,p),n.uniform1f(i.scale,e.height*.5)}function te(e,t){let i=e;n.useProgram(a),n.uniform1f(o,t),n.bindTransformFeedback(n.TRANSFORM_FEEDBACK,s),n.bindBufferBase(n.TRANSFORM_FEEDBACK_BUFFER,0,i.vbo),n.enable(n.RASTERIZER_DISCARD),n.beginTransformFeedback(n.POINTS),n.bindVertexArray(i.lerpVao),n.drawArrays(n.POINTS,0,i.vertexCount),n.endTransformFeedback(),n.disable(n.RASTERIZER_DISCARD),n.bindTransformFeedback(n.TRANSFORM_FEEDBACK,null),n.bindVertexArray(null),n.useProgram(r)}function ne(){for(let e of l)e.dispose();n.deleteProgram(r),n.deleteProgram(a),n.deleteTransformFeedback(s)}return{gl:n,program:r,uniforms:i,camera:c,createPointCloud:d,render:v,resize:ee,lerpPoints:te,dispose:ne}}let le=[1e4,1500,700],ue=[110,30,20],de=[30,20,15],S={mobile:[[[50,-120,0],[-60,0,-35],[40,40,-60]],[[80,-80,-20],[35,0,-25],[20,30,-35]],[[150,-100,-70],[130,0,-90],[110,30,-110]],[[30,0,-50],[30,0,-50],[30,0,-50]],[[-30,0,-55],[0,0,-35],[20,0,-15]],[[-20,0,-20],[-20,0,-10],[-20,0,0]],[[150,-100,-70],[130,0,-90],[110,30,-110]]],default:[[[50,-100,0],[-60,0,-35],[40,40,-60]],[[80,-100,0],[50,0,-20],[30,30,-30]],[[150,-100,-70],[130,0,-90],[110,30,-110]],[[50,0,-50],[50,0,-50],[50,0,-50]],[[30,0,-55],[90,0,-35],[50,0,-15]],[[0,0,-55],[0,0,-35],[0,0,-15]],[[150,-100,-70],[130,0,-90],[110,30,-110]]]};function fe(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function pe(e,t,n,r,i){let a=n()*2*Math.PI,o=n()*2-1,s=n(),c=Math.sqrt(Math.max(0,1-o*o)),l=(i??Math.cbrt(s))*r,u=l*c;e[t]=u*Math.cos(a),e[t+1]=u*Math.sin(a),e[t+2]=l*o}function me(e,t,n,r,i){let a=n()*Math.PI*2,o=r*Math.sqrt(n()),s=i*n();e[t]=o*Math.cos(a),e[t+1]=o*Math.sin(a),e[t+2]=s}function C(e,t,n){let r=[],i=[];for(let a=0;a<3;a+=1){let o=le[a],s=[],c=new Float32Array(n?o*3:0);for(let n=0;n<t;n+=1){if(n===5){s.push(s[4]);continue}let t=new Float32Array(o*3);for(let r=0;r<o;r+=1){let i=r*3;n<3||n===6?pe(t,i,e,ue[a]):n===3?(pe(t,i,e,40),pe(c,i,e,40,3)):me(t,i,e,de[a],6)}s.push(t)}i.push(c),r.push(s)}return{data:r,spreadOut:i}}function he(e=42,t=!1){let{data:n,spreadOut:r}=C(fe(e),t?1:S.default.length,!t);return{mobile:{positions:t?S.mobile.slice(0,1):S.mobile,data:n,spreadOut:r},default:{positions:t?S.default.slice(0,1):S.default,data:n,spreadOut:r}}}var ge=`struct Params {
progress : f32,
count    : u32,
}
@group(0) @binding(0) var<storage, read>       src0   : array<f32>;
@group(0) @binding(1) var<storage, read>       delta  : array<f32>;
@group(0) @binding(2) var<storage, read_write> output : array<f32>;
@group(0) @binding(3) var<uniform>             params : Params;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
let i = id.x;
if (i >= params.count) { return; }
output[i] = src0[i] + delta[i] * params.progress;
}`;function _e(e,t,n,r=[0,0,0],i=[0,0,0]){let a=n.byteLength,o=e.createBuffer({label:`point-cloud-positions`,size:a,usage:136});e.queue.writeBuffer(o,0,n);let s=e.createBuffer({label:`point-cloud-src0`,size:a,usage:136}),c=e.createBuffer({label:`point-cloud-delta`,size:a,usage:136}),l=e.createBuffer({label:`point-cloud-lerp-params`,size:16,usage:72}),u=n;return{positionBuf:o,computeBindGroup:e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:s}},{binding:1,resource:{buffer:c}},{binding:2,resource:{buffer:o}},{binding:3,resource:{buffer:l}}]}),paramsBuf:l,vertexCount:n.length/3,position:_(r),rotation:_(i),opacity:1,setAnimationSource(t,n){e.queue.writeBuffer(s,0,t),e.queue.writeBuffer(c,0,n)},setCpuVertices(e){u=e},getVertices(){return u},dispose(){o.destroy(),s.destroy(),c.destroy(),l.destroy()}}}var ve=`struct FrameUniforms {
projectionMatrix : mat4x4<f32>,
fogColor         : vec3<f32>,
fogDensity       : f32,
pointSize        : f32,
viewportWidth    : f32,
viewportHeight   : f32,
_pad             : f32,
}
struct DrawUniforms {
modelViewMatrix : mat4x4<f32>,
opacity         : f32,
scale           : f32,
_pad            : vec2<f32>,
}
@group(0) @binding(0) var<uniform> frame : FrameUniforms;
@group(1) @binding(0) var<uniform> draw  : DrawUniforms;
@group(1) @binding(1) var<storage, read> positions : array<f32>;
var<private> quadPos : array<vec2<f32>, 4> = array<vec2<f32>, 4>(
vec2<f32>(-1.0, -1.0),
vec2<f32>( 1.0, -1.0),
vec2<f32>(-1.0,  1.0),
vec2<f32>( 1.0,  1.0),
);
var<private> quadUV : array<vec2<f32>, 4> = array<vec2<f32>, 4>(
vec2<f32>(0.0, 0.0),
vec2<f32>(1.0, 0.0),
vec2<f32>(0.0, 1.0),
vec2<f32>(1.0, 1.0),
);
struct VertOut {
@builtin(position) position : vec4<f32>,
@location(0)       uv       : vec2<f32>,
@location(1)       fogDepth : f32,
}
@vertex
fn vs_main(
@builtin(vertex_index)   vi : u32,
@builtin(instance_index) ii : u32,
) -> VertOut {
let base     = ii * 3u;
let worldPos = vec4<f32>(
positions[base],
positions[base + 1u],
positions[base + 2u],
1.0,
);
let mvPos  = draw.modelViewMatrix * worldPos;
let clip   = frame.projectionMatrix * mvPos;
let depth = -mvPos.z;
if (depth < 1.0) {
var culled : VertOut;
culled.position = vec4<f32>(0.0, 0.0, 2.0, 1.0);
culled.uv       = vec2<f32>(0.0);
culled.fogDepth = 0.0;
return culled;
}
let pxSize = min(frame.pointSize * (draw.scale / depth), 48.0);
let offset = quadPos[vi] * pxSize;
let ndcX   = offset.x / frame.viewportWidth;
let ndcY   = offset.y / frame.viewportHeight;
var out : VertOut;
out.position = vec4<f32>(
clip.x + ndcX * clip.w,
clip.y + ndcY * clip.w,
clip.z,
clip.w,
);
out.uv       = quadUV[vi];
out.fogDepth = depth;
return out;
}
@fragment
fn fs_main(in : VertOut) -> @location(0) vec4<f32> {
let d = in.uv - vec2<f32>(0.5);
let distSq = dot(d, d);
if (distSq > 0.25) { discard; }
let dist = sqrt(distSq);
let alpha = 1.0 - smoothstep(0.45, 0.5, dist);
let fogAmount = frame.fogDensity * in.fogDepth;
let fogFactor = clamp(exp(-fogAmount * fogAmount), 0.0, 1.0);
let color     = mix(frame.fogColor, vec3<f32>(1.0), fogFactor);
return vec4<f32>(color, alpha * draw.opacity);
}`;let w=[34/255,34/255,34/255];async function T(e,t,n,r=1,i){if(!(`gpu`in navigator))throw Error(`[WebGPU] navigator.gpu is not available.`);let a=await navigator.gpu.requestAdapter({powerPreference:`low-power`});if(!a)throw Error(`[WebGPU] No suitable adapter found.`);let o=await a.requestDevice(),s=!1,c=!1,l,u=null;o.lost.then(e=>{s=!0,l!==void 0&&(clearTimeout(l),l=void 0);try{u?.unconfigure()}catch{}!c&&e.reason!==`destroyed`&&i?.(e)});let h=o.limits?.maxTextureDimension2D??8192;function g(e,t){return Math.min(h,Math.max(1,Math.round(e*t)))}let _=e.getContext(`webgpu`);if(!_)throw c=!0,o.destroy(),Error(`[WebGPU] Failed to acquire WebGPU canvas context.`);let v=_;u=v;let ee=navigator.gpu.getPreferredCanvasFormat(),te=Math.max(1,t??e.width),ne=Math.max(1,n??e.height);e.width=g(te,r),e.height=g(ne,r),v.configure({device:o,format:ee,alphaMode:`opaque`});let re=e.width,y=e.height,b=o.createTexture({size:[re,y],format:`depth24plus`,usage:16}),x=b.createView(),ie=o.createShaderModule({code:ge}),ae=o.createBindGroupLayout({entries:[{binding:0,visibility:4,buffer:{type:`read-only-storage`}},{binding:1,visibility:4,buffer:{type:`read-only-storage`}},{binding:2,visibility:4,buffer:{type:`storage`}},{binding:3,visibility:4,buffer:{type:`uniform`}}]}),oe={layout:o.createPipelineLayout({bindGroupLayouts:[ae]}),compute:{module:ie,entryPoint:`main`}},se=o.createShaderModule({code:ve}),ce=o.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:`uniform`}}]}),le=o.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:`uniform`}},{binding:1,visibility:1,buffer:{type:`read-only-storage`}}]}),ue={layout:o.createPipelineLayout({bindGroupLayouts:[ce,le]}),vertex:{module:se,entryPoint:`vs_main`},fragment:{module:se,entryPoint:`fs_main`,targets:[{format:ee,blend:{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}}}]},depthStencil:{format:`depth24plus`,depthWriteEnabled:!0,depthCompare:`less`},primitive:{topology:`triangle-strip`}},[de,S]=await Promise.all([typeof o.createComputePipelineAsync==`function`?o.createComputePipelineAsync(oe):Promise.resolve(o.createComputePipeline(oe)),typeof o.createRenderPipelineAsync==`function`?o.createRenderPipelineAsync(ue):Promise.resolve(o.createRenderPipeline(ue))]),fe=o.createBuffer({size:96,usage:72}),pe=o.createBindGroup({layout:ce,entries:[{binding:0,resource:{buffer:fe}}]}),me=/* @__PURE__ */ new ArrayBuffer(96),C=new Float32Array(me),he=/* @__PURE__ */ new ArrayBuffer(80),T=new Float32Array(he),E=/* @__PURE__ */ new ArrayBuffer(16),ye=new Float32Array(E),D=new Uint32Array(E),O=/* @__PURE__ */ new Float32Array(16),be=/* @__PURE__ */ new Float32Array(16),k=/* @__PURE__ */ new Float32Array(16),A={position:[0,0,200],target:[0,0,0],fov:45,aspect:te/ne,near:1,far:1e3},xe=d(A.fov,A.aspect,A.near,A.far),j=e.width,M=e.height,N=e.height*.5,P=[],F=[],I=[],L=[];function R(e,t){if(I[e])return;let n=o.createBuffer({size:80,usage:72});I[e]=n,L[e]=o.createBindGroup({layout:le,entries:[{binding:0,resource:{buffer:n}},{binding:1,resource:{buffer:t.positionBuf}}]})}function z(){C.set(xe,0),C[16]=w[0],C[17]=w[1],C[18]=w[2],C[19]=.01,C[20]=1,C[21]=j,C[22]=M,o.queue.writeBuffer(fe,0,me)}z();function B(e,t,n){T.set(n,0),T[16]=t.opacity,T[17]=N,o.queue.writeBuffer(I[e],0,he)}let V=e.width,H=e.height,U=!1;function Se(e,t){(e!==re||t!==y)&&(re=e,y=t,b.destroy(),b=o.createTexture({size:[re,y],format:`depth24plus`,usage:16}),x=b.createView(),l===void 0&&!U&&(j=e,M=t,N=t*.5,z()))}function Ce(e,t){if(s||c)return;let n=e,r=n.vertexCount*3;ye[0]=t,D[1]=r,o.queue.writeBuffer(n.paramsBuf,0,E),F.push(n)}function W(){if(s||c)return;U&&(U=!1,e.width!==V&&(e.width=V),e.height!==H&&(e.height=H));let t;try{t=v.getCurrentTexture()}catch{return}if(t.width===0||t.height===0)return;Se(t.width,t.height),f(A.position,A.target,void 0,O);let n=o.createCommandEncoder();if(F.length>0){let e=n.beginComputePass();e.setPipeline(de);for(let t of F)e.setBindGroup(0,t.computeBindGroup),e.dispatchWorkgroups(Math.ceil(t.vertexCount*3/64));e.end(),F.length=0}let r=n.beginRenderPass({colorAttachments:[{view:t.createView(),clearValue:{r:w[0],g:w[1],b:w[2],a:1},loadOp:`clear`,storeOp:`store`}],depthStencilAttachment:{view:x,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}});r.setPipeline(S),r.setBindGroup(0,pe);for(let e=0;e<P.length;e++){let t=P[e];R(e,t),p(t.position,t.rotation,be),m(O,be,k),B(e,t,k),r.setBindGroup(1,L[e]),r.draw(4,t.vertexCount)}r.end(),o.queue.submit([n.finish()])}function we(t,n,r=1){if(s||c)return;let i=Math.max(1,t),a=Math.max(1,n),o=g(i,r),u=g(a,r);(o!==j||u!==M||o!==V||u!==H)&&(j=o,M=u,N=u*.5,A.aspect=i/a,xe=d(A.fov,A.aspect,A.near,A.far),z(),V=o,H=u,U=!1,l!==void 0&&(clearTimeout(l),l=void 0),(e.width!==o||e.height!==u)&&(l=setTimeout(()=>{l=void 0,!s&&!c&&(U=!0)},150)))}function G(e,t,n){let r=_e(o,ae,e,t,n);return P.push(r),r}function K(){if(!c){c=!0,s=!0,l!==void 0&&(clearTimeout(l),l=void 0),U=!1,F.length=0;for(let e of P)e.dispose();for(let e of I)e?.destroy();fe.destroy(),b.destroy();try{v.unconfigure()}catch{}o.destroy()}}return{camera:A,createPointCloud:G,render:W,resize:we,lerpPoints:Ce,dispose:K}}let E=[0,0,200],ye=[0,0,50],D=[0,0,100],O=[D,D,D,D,[0,0,90],[100,0,0],D],be=2e3,k=1500,A=[Math.PI/4,3*Math.PI/4,0],xe=[{x:0,y:0,opacity:0},{x:0,y:0,opacity:0},{x:0,y:0,opacity:0}],j,M,N,P,F=0,I=0,L=1,R=0,z=!1,B=!1,V=!1,H=!1,U=!1,Se=0,Ce,W,we=0,G=0,K=[!0,!0,!0],Te=0,Ee=0,De=!1,Oe=!1,q=[void 0,void 0,void 0],J=[null,null,null],Y=null,X=null,ke=!1,Z=!0,Ae=/* @__PURE__ */ new Float32Array(16);function Q(e){postMessage(e)}function je(){if(Y?.isAnimating)return!0;for(let e=0;e<3;e++)if(J[e]?.isAnimating)return!0;return!1}function Me(){if(!N)return;let e=F<768;e===z&&P||(z=e,P=z?N.mobile:N.default)}function Ne(e){if(j&&P)for(let t=0;t<3;t++){let n=e?.[t],r=n?.position??P.positions[G][t],i=n?.rotation??(G>=4?[0,0,0]:A),a=n?.vertices??(K[t]?P.data[t][G]:P.spreadOut[t]),o=j.createPointCloud(a,r,i);o.opacity=n?.opacity??(K[t]?1:.1),q[t]=o}}function Pe(e){let t=j.camera,n=performance.now(),r=n+be;return{position0:[...t.position],moveDistance:g(e,t.position),start:n,end:r,isAnimating:!0}}function Fe(e){let t=J[e];if(t?.isAnimating){let e=y(t.end,k),n=new Float32Array(t.vertices0.length);for(let r=0;r<n.length;r++)n[r]=t.vertices0[r]+t.vertices1[r]*e;return n}return q[e].getVertices()}function Ie(e,t){if(!P||!q[e])return null;let n=q[e],r=K[e],i=r?P.data[e][G]:P.spreadOut[e],a=Fe(e),o=performance.now(),s=o+k,c=_(n.position),l=P.positions[G][e],u=a,d=new Float32Array(a.length),f=n.opacity,p=r?1:.1,m=_(n.rotation),h=t||A;for(let e=0;e<a.length;e++)d[e]=i[e]-a[e];return n.setAnimationSource(u,d),{position0:c,position1:g(l,c),vertices0:u,vertices1:d,targetVertices:i,opacity0:f,opacity1:p,rotation0:m,rotation1:h,start:o,end:s,isAnimating:!0}}function Le(e){if(!j)return;let t=j.camera;if(G===0&&De){let n=Ee-Te;V||Math.abs(n)<5e-4?Te=Ee:Te+=n*(1-Math.exp(-e*.018));let r=E[2]-ye[2];t.position[2]=E[2]-Te*r,t.target[0]=0,t.target[1]=0,t.target[2]=0}else if(Y?.isAnimating){let{position0:e,moveDistance:n,end:r}=Y,i=y(r,be);t.position[0]=e[0]+n[0]*i,t.position[1]=e[1]+n[1]*i,t.position[2]=e[2]+n[2]*i,t.target[0]=0,t.target[1]=0,t.target[2]=0,i>=1&&(Y.isAnimating=!1)}let n=17999999999999997e-21*e;for(let e=0;e<3;e++){let t=q[e];if(!t)continue;V||(t.rotation[2]+=n);let r=J[e];if(r?.isAnimating){let{position0:e,position1:n,targetVertices:i,opacity0:a,opacity1:o,rotation0:s,rotation1:c,end:l}=r,u=y(l,k);j.lerpPoints(t,u),t.position[0]=e[0]+n[0]*u,t.position[1]=e[1]+n[1]*u,t.position[2]=e[2]+n[2]*u,t.opacity=a+(o-a)*u,t.rotation[0]=s[0]+(c[0]-s[0])*u,t.rotation[1]=s[1]+(c[1]-s[1])*u,u>=1&&(r.isAnimating=!1,t.setCpuVertices(i))}}}function Re(){if(!j)return;if(G!==1){if(Z=!1,ke)return;ke=!0,X=xe,Q({type:`POPUP_POSITIONS`,positions:xe});return}let e=je();if(!Z&&!e)return;let t=!1,n=!0,r=[];for(let e=0;e<3;e++){let i=q[e],a=J[e]?.isAnimating??!1;if(i&&!a){t||=(ne(j.camera,Ae),!0);let e=h(i.position,Ae,F,I);r.push({x:Math.round(e[0]),y:Math.round(e[1]),opacity:1}),n=!1}else r.push({x:0,y:0,opacity:0})}Z=e,n&&ke||X&&r.every((e,t)=>e.x===X[t].x&&e.y===X[t].y&&e.opacity===X[t].opacity)||(ke=n,X=r,Q({type:`POPUP_POSITIONS`,positions:r}))}function ze(e){if(!j||B||H||U){R=0;return}let t=we?Math.min(e-we,100):16.6667;we=e,Le(t),j.render(),Re(),R=V&&!je()?0:requestAnimationFrame(ze)}function $(){!j||B||H||U||R||(we=0,R=requestAnimationFrame(ze))}function Be(){R&&=(cancelAnimationFrame(R),0)}function Ve(){if(H||U||!M)return;U=!0,Be(),W&&=(clearTimeout(W),void 0);let e=j?_(j.camera.position):void 0,t=q.map((e,t)=>e?{position:_(e.position),rotation:_(e.rotation),opacity:e.opacity,vertices:new Float32Array(Fe(t))}:null);if(j?.dispose(),j=void 0,q=[void 0,void 0,void 0],J=[null,null,null],Se+=1,Se>3){U=!1,Q({type:`CONTEXT_LOST`});return}let n=M,r=100*Se;Ce=setTimeout(()=>{Ce=void 0,(async()=>{if(!H)try{let r=await T(n,F,I,L,Ve);if(H){r.dispose();return}j=r,j.resize(F,I,L),Ne(t),e?j.camera.position=e:G>0&&(j.camera.position=_(O[G])),U=!1,Z=!0,W=setTimeout(()=>{Se=0},5e3),$()}catch{U=!1,H||Q({type:`CONTEXT_LOST`})}})()},r)}self.onmessage=e=>{let t=e.data;switch(t.type){case`INIT`:(async()=>{M=t.canvas,F=t.width,I=t.height,L=t.dpr,V=!!t.deterministic;let e;try{if(t.forceWebGL)N=he(t.seed,!!t.introOnly),e=ce(t.canvas);else{let n=T(t.canvas,F,I,L,Ve);N=he(t.seed,!!t.introOnly);try{e=await n}catch{e=ce(t.canvas)}}}catch(e){H||Q({type:`INIT_FAILED`,reason:e instanceof Error?e.message:String(e)});return}H?e.dispose():(j=e,j.resize(F,I,L),Me(),Ne(),Z=!0,G>0?j.camera.position=_(O[G]):!t.introOnly&&!V&&(B?Oe=!0:Y=Pe(O[0])),Q({type:`READY`}),B?requestAnimationFrame(()=>{!j||H||U||(j.render(),Re())}):$())})();break;case`RESIZE`:F=t.width,I=t.height,L=t.dpr,Me(),Z=!0,j&&!U&&(j.resize(F,I,L),V&&$());break;case`SET_STAGE`:if(G===t.stage)return;if(Oe=!1,G=t.stage,Z=!0,j&&!U){Y=Pe(O[G]);let e=G>=4?[0,0,0]:void 0;for(let t=0;t<3;t++)J[t]=Ie(t,e);V&&$()}break;case`TOGGLE_POINTS`:if(K[t.index]===t.isActive)return;if(K[t.index]=t.isActive,Z=!0,j&&!U){let e=G>=4?[0,0,0]:void 0;J[t.index]=Ie(t.index,e),V&&$()}break;case`SET_INTRO_SCROLL_PROGRESS`:Ee=t.progress,(!De||V)&&(Te=t.progress),De=!0,V&&$();break;case`SET_PAUSED`:B=t.paused,B?Be():(Oe&&G===0&&j&&!U&&(Oe=!1,Y=Pe(O[0])),$());break;case`DESTROY`:H=!0,Ce&&=(clearTimeout(Ce),void 0),W&&=(clearTimeout(W),void 0),Be(),j?.dispose(),j=void 0,self.close()}}})();