(function(){function e(e,t,n,r){let i=/* @__PURE__ */ new Float32Array(16),a=e*Math.PI/180,o=1/Math.tan(a/2),s=1/(n-r);return i[0]=o/t,i[5]=o,i[10]=(n+r)*s,i[11]=-1,i[14]=2*n*r*s,i}function t(e,t,n,r){let i=/* @__PURE__ */ new Float32Array(16),a=e*Math.PI/180,o=1/Math.tan(a/2),s=1/(n-r);return i[0]=o/t,i[5]=o,i[10]=r*s,i[11]=-1,i[14]=n*r*s,i}function n(e,t,n=[0,1,0],r){let i=r??/* @__PURE__ */ new Float32Array(16);i.fill(0);let a=e[0]-t[0],o=e[1]-t[1],s=e[2]-t[2],c=Math.sqrt(a*a+o*o+s*s);a/=c,o/=c,s/=c;let l=n[1]*s-n[2]*o,u=n[2]*a-n[0]*s,d=n[0]*o-n[1]*a,f=Math.sqrt(l*l+u*u+d*d);l/=f,u/=f,d/=f;let p=o*d-s*u,m=s*l-a*d,h=a*u-o*l;return i[0]=l,i[1]=p,i[2]=a,i[4]=u,i[5]=m,i[6]=o,i[8]=d,i[9]=h,i[10]=s,i[12]=-(l*e[0]+u*e[1]+d*e[2]),i[13]=-(p*e[0]+m*e[1]+h*e[2]),i[14]=-(a*e[0]+o*e[1]+s*e[2]),i[15]=1,i}function r(e,t,n){let[r,i,a]=e,[o,s,c]=t,l=Math.cos(o),u=Math.sin(o),d=Math.cos(s),f=Math.sin(s),p=Math.cos(c),m=Math.sin(c),h=n??/* @__PURE__ */ new Float32Array(16);return h[0]=d*p,h[1]=l*m+u*f*p,h[2]=u*m-l*f*p,h[3]=0,h[4]=-d*m,h[5]=l*p-u*f*m,h[6]=u*p+l*f*m,h[7]=0,h[8]=f,h[9]=-u*d,h[10]=l*d,h[11]=0,h[12]=r,h[13]=i,h[14]=a,h[15]=1,h}function i(e,t,n){let r=n??/* @__PURE__ */ new Float32Array(16);for(let n=0;n<4;n++)for(let i=0;i<4;i++)r[i*4+n]=e[n]*t[i*4]+e[4+n]*t[i*4+1]+e[8+n]*t[i*4+2]+e[12+n]*t[i*4+3];return r}function a(e,t,n,r){let[i,a,o]=e,s=t[3]*i+t[7]*a+t[11]*o+t[15],c=(t[0]*i+t[4]*a+t[8]*o+t[12])/s,l=(t[1]*i+t[5]*a+t[9]*o+t[13])/s;return[n/2*(c+1),r/2*(-l+1)]}function o(e,t){return[e[0]-t[0],e[1]-t[1],e[2]-t[2]]}function s(e,t){return[e[0]+t[0],e[1]+t[1],e[2]+t[2]]}function c(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function l(e){return[e[0],e[1],e[2]]}function u(e,t,n,i=[0,0,0],a=[0,0,0]){let o=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,n,e.DYNAMIC_DRAW);let s=e.createVertexArray();e.bindVertexArray(s),e.bindBuffer(e.ARRAY_BUFFER,o);let c=e.getAttribLocation(t,`a_position`);e.enableVertexAttribArray(c),e.vertexAttribPointer(c,3,e.FLOAT,!1,0,0),e.bindVertexArray(null);let u=e.createBuffer(),d=e.createBuffer(),f=n.byteLength;e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,f,e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,f,e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null);let p=e.createVertexArray();e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,u),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,d),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0),e.bindVertexArray(null);let m=new Float32Array(n);return{vao:s,lerpVao:p,vbo:o,vertexCount:n.length/3,position:l(i),rotation:l(a),opacity:1,getModelMatrix(){return r(this.position,this.rotation)},setAnimationSource(t,n){e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferSubData(e.ARRAY_BUFFER,0,t),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferSubData(e.ARRAY_BUFFER,0,n),e.bindBuffer(e.ARRAY_BUFFER,null)},setCpuVertices(e){m=e},updateVertices(t){m=t,e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferSubData(e.ARRAY_BUFFER,0,t),e.bindBuffer(e.ARRAY_BUFFER,null)},getVertices(){return m},dispose(){e.deleteBuffer(o),e.deleteBuffer(u),e.deleteBuffer(d),e.deleteVertexArray(s),e.deleteVertexArray(p)}}}let d=[34/255,34/255,34/255];function f(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`Shader compilation failed: ${t}`)}return r}function p(e,t,n){let r=f(e,e.VERTEX_SHADER,t),i=f(e,e.FRAGMENT_SHADER,n),a=e.createProgram();if(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),!e.getProgramParameter(a,e.LINK_STATUS)){let t=e.getProgramInfoLog(a);throw e.deleteProgram(a),Error(`Program linking failed: ${t}`)}return a}function m(e,t){return{modelViewMatrix:e.getUniformLocation(t,`u_modelViewMatrix`),projectionMatrix:e.getUniformLocation(t,`u_projectionMatrix`),pointSize:e.getUniformLocation(t,`u_pointSize`),scale:e.getUniformLocation(t,`u_scale`),fogColor:e.getUniformLocation(t,`u_fogColor`),fogDensity:e.getUniformLocation(t,`u_fogDensity`),opacity:e.getUniformLocation(t,`u_opacity`)}}function h(e){let t=f(e,e.VERTEX_SHADER,`#version 300 es

layout(location = 0) in vec3 a_src0;
layout(location = 1) in vec3 a_delta;

uniform float u_progress;

out vec3 v_result;

void main() {
    v_result = a_src0 + a_delta * u_progress;
    // gl_Position is unused — rasterisation is disabled during the TF pass.
    gl_Position = vec4(0.0);
}
`),n=f(e,e.FRAGMENT_SHADER,`#version 300 es
void main() {}`),r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,n),e.transformFeedbackVaryings(r,[`v_result`],e.SEPARATE_ATTRIBS),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS)){let t=e.getProgramInfoLog(r);throw e.deleteProgram(r),Error(`TF lerp program linking failed: ${t}`)}return r}function g(t){let r=t.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`low-power`});if(!r)throw Error(`[WebGL2] Failed to acquire WebGL2 rendering context.`);let a=r,o=p(a,`#version 300 es

in vec3 a_position;

uniform mat4 u_modelViewMatrix;
uniform mat4 u_projectionMatrix;
uniform float u_pointSize;
uniform float u_scale;

out float v_fogDepth;

void main() {
    vec4 mvPosition = u_modelViewMatrix * vec4(a_position, 1.0);
    gl_Position = u_projectionMatrix * mvPosition;

    // Point size with distance attenuation.
    // Matches Three.js PointsMaterial: size * (scale / -mvPosition.z)
    // where scale = canvasHeight(physical px, i.e. CSS px * DPR) * 0.5
    float depth = max(-mvPosition.z, 0.001);
    gl_PointSize = u_pointSize * (u_scale / depth);

    // Pass view-space depth for fog calculation.
    v_fogDepth = depth;
}
`,`#version 300 es
precision highp float;

uniform vec3 u_fogColor;
uniform float u_fogDensity;
uniform float u_opacity;

in float v_fogDepth;
out vec4 outColor;

void main() {
    // Render a circle using gl_PointCoord.
    // gl_PointCoord ranges from (0,0) at top-left to (1,1) at bottom-right.
    float dist = length(gl_PointCoord - vec2(0.5));

    // Discard fragments outside the circle (alphaTest: 0.1 equivalent).
    if (dist > 0.5) discard;

    // Smooth antialiased edge.
    float alpha = 1.0 - smoothstep(0.45, 0.5, dist);

    // Exponential fog: matches Three.js FogExp2 formula.
    // fogFactor = exp(-(density * distance)^2)
    float fogAmount = u_fogDensity * v_fogDepth;
    float fogFactor = exp(-fogAmount * fogAmount);
    fogFactor = clamp(fogFactor, 0.0, 1.0);

    // Mix white point color with fog color.
    vec3 color = mix(u_fogColor, vec3(1.0), fogFactor);

    outColor = vec4(color, alpha * u_opacity);
}
`),s=m(a,o),c=h(a),l=a.getUniformLocation(c,`u_progress`),f=a.createTransformFeedback();a.useProgram(o),a.enable(a.DEPTH_TEST),a.enable(a.BLEND),a.blendFunc(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA),a.clearColor(d[0],d[1],d[2],1),a.uniform3fv(s.fogColor,d),a.uniform1f(s.fogDensity,.01),a.uniform1f(s.pointSize,1),a.uniform1f(s.scale,Math.max(t.height,1)*.5);let g={position:[0,0,200],target:[0,0,0],fov:45,aspect:Math.max(t.width,1)/Math.max(t.height,1),near:1,far:1e3},_=[];function v(e,t,n){let r=u(a,o,e,t,n);return _.push(r),r}let y=e(g.fov,g.aspect,g.near,g.far);a.uniformMatrix4fv(s.projectionMatrix,!1,y);let b=/* @__PURE__ */ new Float32Array(16),x=/* @__PURE__ */ new Float32Array(16);function S(){a.clear(a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT),n(g.position,g.target,void 0,b);for(let e of _)i(b,e.getModelMatrix(),x),a.uniformMatrix4fv(s.modelViewMatrix,!1,x),a.uniform1f(s.opacity,e.opacity),a.bindVertexArray(e.vao),a.drawArrays(a.POINTS,0,e.vertexCount);a.bindVertexArray(null)}function C(n,r,i=1){let o=Math.max(1,n),c=Math.max(1,r);t.width=Math.max(1,Math.round(o*i)),t.height=Math.max(1,Math.round(c*i)),`style`in t&&(t.style.width=`${o}px`,t.style.height=`${c}px`),a.viewport(0,0,t.width,t.height),g.aspect=o/c,y=e(g.fov,g.aspect,g.near,g.far),a.uniformMatrix4fv(s.projectionMatrix,!1,y),a.uniform1f(s.scale,t.height*.5)}function ee(e,t){let n=e;a.useProgram(c),a.uniform1f(l,t),a.bindTransformFeedback(a.TRANSFORM_FEEDBACK,f),a.bindBufferBase(a.TRANSFORM_FEEDBACK_BUFFER,0,n.vbo),a.enable(a.RASTERIZER_DISCARD),a.beginTransformFeedback(a.POINTS),a.bindVertexArray(n.lerpVao),a.drawArrays(a.POINTS,0,n.vertexCount),a.endTransformFeedback(),a.disable(a.RASTERIZER_DISCARD),a.bindTransformFeedback(a.TRANSFORM_FEEDBACK,null),a.bindVertexArray(null),a.useProgram(o)}function w(){for(let e of _)e.dispose();a.deleteProgram(o),a.deleteProgram(c),a.deleteTransformFeedback(f)}return{gl:a,program:o,uniforms:s,camera:g,createPointCloud:v,render:S,resize:C,lerpPoints:ee,dispose:w}}let _=[1e4,1500,700],v=[110,30,20],y=[30,20,15],b={mobile:[[[50,-120,0],[-60,0,-35],[40,40,-60]],[[80,-80,-20],[35,0,-25],[20,30,-35]],[[150,-100,-70],[130,0,-90],[110,30,-110]],[[30,0,-50],[30,0,-50],[30,0,-50]],[[-30,0,-55],[0,0,-35],[20,0,-15]],[[-20,0,-20],[-20,0,-10],[-20,0,0]],[[150,-100,-70],[130,0,-90],[110,30,-110]]],default:[[[50,-100,0],[-60,0,-35],[40,40,-60]],[[80,-100,0],[50,0,-20],[30,30,-30]],[[150,-100,-70],[130,0,-90],[110,30,-110]],[[50,0,-50],[50,0,-50],[50,0,-50]],[[30,0,-55],[90,0,-35],[50,0,-15]],[[0,0,-55],[0,0,-35],[0,0,-15]],[[150,-100,-70],[130,0,-90],[110,30,-110]]]};function x(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function S(e,t,n,r){return[e*Math.sin(t)*Math.cos(n)*r,e*Math.sin(t)*Math.sin(n)*r,e*Math.cos(t)*r]}function C(e,t,n){let r=e()*2*Math.PI,i=e()*2-1,a=e();return S(n??Math.cbrt(a),Math.acos(i),r,t)}function ee(e,t,n){let r=e()*Math.PI*2,i=t*Math.sqrt(e()),a=n*e();return[i*Math.cos(r),i*Math.sin(r),a]}function w(e,t){let n=[],r=[];for(let i=0;i<3;i+=1){let a=_[i],o=[],s=new Float32Array(a*3);for(let n=0;n<t;n+=1){if(n===5){o.push(o[4]);continue}let t=new Float32Array(a*3);for(let r=0;r<a;r+=1){let a=r*3,o;if(n<3||n===6)o=C(e,v[i]);else if(n===3){o=C(e,40);let t=C(e,40,3);s[a]=t[0],s[a+1]=t[1],s[a+2]=t[2]}else o=ee(e,y[i],6);t[a]=o[0],t[a+1]=o[1],t[a+2]=o[2]}o.push(t)}r.push(s),n.push(o)}return{data:n,spreadOut:r}}function te(e=42){let{data:t,spreadOut:n}=w(x(e),b.default.length);return{mobile:{positions:b.mobile,data:t,spreadOut:n},default:{positions:b.default,data:t,spreadOut:n}}}function ne(e){return e<=0?0:e>=1?1:e}let{min:re,max:ie,cbrt:ae,sqrt:T,acos:oe,cos:se}=Math,E=(e,t,n,r)=>{let i=1/ie(r,T(e)),a=e*i,o=a*i,s=r*i,c=n*o,l=s*s+c,u=-s*(s*s+1.5*c)-t*a*o,d=u*u-l*l*l,f;if(!l||d>1e-12*u*u){let e=-ae(u<0?u-T(d):u+T(d));f=e+l/e||0}else{let e=T(l);f=2*e*se(oe(ie(-1,re(1,-u/(l*e))))/3)}return re(1,a/(f+s))},ce=(e,t,n,r)=>((t*e+n)*e+r)*e;function D(e,t,n,r){if(!(0<=e&&e<=1&&0<=n&&n<=1))throw Error(`bezier x values must be in [0, 1] range`);if(e===t&&n===r)return ne;let i=(3*e-3*n+1)/2,a=n-2*e,o=e,s=3*t-3*r+1,c=3*(r-2*t),l=3*t;return function(e){return e>0&&e<1?ce(E(e,i,a,o),s,c,l):ne(e)}}let O=/* @__PURE__ */ new Float32Array(16),le=/* @__PURE__ */ new Float32Array(16);function ue(t,r,o,s){let c=e(r.fov,r.aspect,r.near,r.far);return n(r.position,r.target,void 0,O),i(c,O,le),a(t,le,o,s)}let de=D(.645,.045,.355,1);function k(e,t){let n=(t-(e-performance.now()))/t;return de(Math.max(0,Math.min(n,1)))}var fe=`// WebGPU compute shader: GPU-side vertex lerp.
// Replaces WebGL2 Transform Feedback.
// One invocation per float in the position buffer.
// Dispatch with ceil(count / 64) workgroups.

struct Params {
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
}
`;function pe(e,t,n,r=[0,0,0],i=[0,0,0]){let a=n.byteLength,o=e.createBuffer({label:`point-cloud-positions`,size:a,usage:136});e.queue.writeBuffer(o,0,n);let s=e.createBuffer({label:`point-cloud-src0`,size:a,usage:136}),c=e.createBuffer({label:`point-cloud-delta`,size:a,usage:136}),u=e.createBuffer({label:`point-cloud-lerp-params`,size:16,usage:72}),d=new Float32Array(n);return{positionBuf:o,computeBindGroup:e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:s}},{binding:1,resource:{buffer:c}},{binding:2,resource:{buffer:o}},{binding:3,resource:{buffer:u}}]}),paramsBuf:u,vertexCount:n.length/3,position:l(r),rotation:l(i),opacity:1,setAnimationSource(t,n){e.queue.writeBuffer(s,0,t),e.queue.writeBuffer(c,0,n)},setCpuVertices(e){d=e},getVertices(){return d},dispose(){o.destroy(),s.destroy(),c.destroy(),u.destroy()}}}var me=`// WebGPU render shaders: instanced quad rendering with SDF circle.
// WebGPU has no gl.POINTS or gl_PointCoord, so each point is drawn as
// a 6-vertex quad (2 triangles). The vertex shader reads world position
// from a storage buffer via instance_index.

// ── Uniforms ────────────────────────────────────────────────────────────────
// Shared across all draw calls in a frame (fog, projection).
struct FrameUniforms {
    projectionMatrix : mat4x4<f32>,
    fogColor         : vec3<f32>,
    fogDensity       : f32,
    pointSize        : f32,
    viewportWidth    : f32,
    viewportHeight   : f32,
    _pad             : f32,
}

// Per-draw-call (one per point cloud).
struct DrawUniforms {
    modelViewMatrix : mat4x4<f32>,
    opacity         : f32,
    scale           : f32,
    _pad            : vec2<f32>,
}

@group(0) @binding(0) var<uniform> frame : FrameUniforms;
@group(1) @binding(0) var<uniform> draw  : DrawUniforms;
@group(1) @binding(1) var<storage, read> positions : array<f32>;

// ── Quad geometry ────────────────────────────────────────────────────────────
// 4 vertices forming a triangle-strip quad in [-1, 1] local space.
var<private> quadPos : array<vec2<f32>, 4> = array<vec2<f32>, 4>(
    vec2<f32>(-1.0, -1.0),
    vec2<f32>( 1.0, -1.0),
    vec2<f32>(-1.0,  1.0),
    vec2<f32>( 1.0,  1.0),
);

// UVs in [0, 1]² — used for the SDF distance from centre.
var<private> quadUV : array<vec2<f32>, 4> = array<vec2<f32>, 4>(
    vec2<f32>(0.0, 0.0),
    vec2<f32>(1.0, 0.0),
    vec2<f32>(0.0, 1.0),
    vec2<f32>(1.0, 1.0),
);

// ── Vertex output ────────────────────────────────────────────────────────────
struct VertOut {
    @builtin(position) position : vec4<f32>,
    @location(0)       uv       : vec2<f32>,
    @location(1)       fogDepth : f32,
}

// ── Vertex shader ────────────────────────────────────────────────────────────
@vertex
fn vs_main(
    @builtin(vertex_index)   vi : u32,
    @builtin(instance_index) ii : u32,
) -> VertOut {
    // Read world position for this instance from the storage buffer.
    let base     = ii * 3u;
    let worldPos = vec4<f32>(positions[base], positions[base + 1u], positions[base + 2u], 1.0);

    // Transform to view space, then to clip space.
    let mvPos  = draw.modelViewMatrix * worldPos;
    let clip   = frame.projectionMatrix * mvPos;

    // Perspective-correct point size in pixels.
    // Matches: gl_PointSize = u_pointSize * (u_scale / -mvPosition.z)
    let depth  = max(-mvPos.z, 0.001);
    let pxSize = frame.pointSize * (draw.scale / depth);

    // Expand the quad vertex in NDC space (multiply by clip.w for perspective).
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

// ── Fragment shader ──────────────────────────────────────────────────────────
@fragment
fn fs_main(in : VertOut) -> @location(0) vec4<f32> {
    // SDF circle — matches WebGL2 fragment shader exactly.
    let dist = length(in.uv - vec2<f32>(0.5));
    if (dist > 0.5) { discard; }

    // Smooth antialiased edge.
    let alpha = 1.0 - smoothstep(0.45, 0.5, dist);

    // Exponential fog matching Three.js FogExp2: exp(-(density * depth)²)
    let fogAmount = frame.fogDensity * in.fogDepth;
    let fogFactor = clamp(exp(-fogAmount * fogAmount), 0.0, 1.0);
    let color     = mix(frame.fogColor, vec3<f32>(1.0), fogFactor);

    return vec4<f32>(color, alpha * draw.opacity);
}
`;let A=[34/255,34/255,34/255];async function j(e,a,o,s=1,c){if(!(`gpu`in navigator))throw Error(`[WebGPU] navigator.gpu is not available.`);let l=await navigator.gpu.requestAdapter({powerPreference:`low-power`});if(!l)throw Error(`[WebGPU] No suitable adapter found.`);let u=await l.requestDevice(),d=!1,f=!1;u.lost.then(e=>{d=!0,!f&&e.reason!==`destroyed`&&c?.(e)});let p=u.limits?.maxTextureDimension2D??8192;function m(e,t){return Math.min(p,Math.max(1,Math.round(e*t)))}let h=e.getContext(`webgpu`);if(!h)throw f=!0,u.destroy(),Error(`[WebGPU] Failed to acquire WebGPU canvas context.`);let g=h,_=navigator.gpu.getPreferredCanvasFormat(),v=Math.max(1,a??e.width),y=Math.max(1,o??e.height);e.width=m(v,s),e.height=m(y,s),g.configure({device:u,format:_,alphaMode:`opaque`});let b=e.width,x=e.height,S=u.createTexture({size:[b,x],format:`depth24plus`,usage:16}),C=S.createView(),ee=u.createShaderModule({code:fe}),w=u.createBindGroupLayout({entries:[{binding:0,visibility:4,buffer:{type:`read-only-storage`}},{binding:1,visibility:4,buffer:{type:`read-only-storage`}},{binding:2,visibility:4,buffer:{type:`storage`}},{binding:3,visibility:4,buffer:{type:`uniform`}}]}),te=u.createComputePipeline({layout:u.createPipelineLayout({bindGroupLayouts:[w]}),compute:{module:ee,entryPoint:`main`}}),ne=u.createShaderModule({code:me}),re=u.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:`uniform`}}]}),ie=u.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:`uniform`}},{binding:1,visibility:1,buffer:{type:`read-only-storage`}}]}),ae=u.createRenderPipeline({layout:u.createPipelineLayout({bindGroupLayouts:[re,ie]}),vertex:{module:ne,entryPoint:`vs_main`},fragment:{module:ne,entryPoint:`fs_main`,targets:[{format:_,blend:{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}}}]},depthStencil:{format:`depth24plus`,depthWriteEnabled:!0,depthCompare:`less`},primitive:{topology:`triangle-strip`}}),T=u.createBuffer({size:96,usage:72}),oe=u.createBindGroup({layout:re,entries:[{binding:0,resource:{buffer:T}}]}),se=/* @__PURE__ */ new ArrayBuffer(96),E=new Float32Array(se),ce=/* @__PURE__ */ new ArrayBuffer(80),D=new Float32Array(ce),O=/* @__PURE__ */ new ArrayBuffer(16),le=new Float32Array(O),ue=new Uint32Array(O),de=/* @__PURE__ */ new Float32Array(16),k=/* @__PURE__ */ new Float32Array(16),j=/* @__PURE__ */ new Float32Array(16),M={position:[0,0,200],target:[0,0,0],fov:45,aspect:v/y,near:1,far:1e3},he=t(M.fov,M.aspect,M.near,M.far),N=e.width,P=e.height,F=e.height*.5,I=[],L=[],R=[],z=[];function B(e,t){if(R[e])return;let n=u.createBuffer({size:80,usage:72});R[e]=n,z[e]=u.createBindGroup({layout:ie,entries:[{binding:0,resource:{buffer:n}},{binding:1,resource:{buffer:t.positionBuf}}]})}function V(){E.set(he,0),E[16]=A[0],E[17]=A[1],E[18]=A[2],E[19]=.01,E[20]=1,E[21]=N,E[22]=P,u.queue.writeBuffer(T,0,se)}V();function H(e,t,n){D.set(n,0),D[16]=t.opacity,D[17]=F,u.queue.writeBuffer(R[e],0,ce)}function U(e,t){(e!==b||t!==x)&&(b=e,x=t,N=e,P=t,F=t*.5,S.destroy(),S=u.createTexture({size:[b,x],format:`depth24plus`,usage:16}),C=S.createView(),V())}function W(e,t){if(d||f)return;let n=e,r=n.vertexCount*3;le[0]=t,ue[1]=r,u.queue.writeBuffer(n.paramsBuf,0,O),L.push(n)}function G(){if(d||f)return;let e;try{e=g.getCurrentTexture()}catch{return}if(e.width===0||e.height===0)return;U(e.width,e.height),n(M.position,M.target,void 0,de);let t=u.createCommandEncoder();if(L.length>0){let e=t.beginComputePass();e.setPipeline(te);for(let t of L)e.setBindGroup(0,t.computeBindGroup),e.dispatchWorkgroups(Math.ceil(t.vertexCount*3/64));e.end(),L.length=0}let a=t.beginRenderPass({colorAttachments:[{view:e.createView(),clearValue:{r:A[0],g:A[1],b:A[2],a:1},loadOp:`clear`,storeOp:`store`}],depthStencilAttachment:{view:C,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`}});a.setPipeline(ae),a.setBindGroup(0,oe);for(let e=0;e<I.length;e++){let t=I[e];B(e,t),r(t.position,t.rotation,k),i(de,k,j),H(e,t,j),a.setBindGroup(1,z[e]),a.draw(4,t.vertexCount)}a.end(),u.queue.submit([t.finish()])}function ge(n,r,i=1){if(d||f)return;let a=Math.max(1,n),o=Math.max(1,r),s=m(a,i),c=m(o,i);(s!==N||c!==P)&&(e.width=s,e.height=c,N=s,P=c,F=c*.5,M.aspect=a/o,he=t(M.fov,M.aspect,M.near,M.far),V())}function K(e,t,n){let r=pe(u,w,e,t,n);return I.push(r),r}function q(){if(!f){f=!0,d=!0,L.length=0;for(let e of I)e.dispose();for(let e of R)e?.destroy();T.destroy(),S.destroy(),u.destroy()}}return{camera:M,createPointCloud:K,render:G,resize:ge,lerpPoints:W,dispose:q}}let M=[0,0,200],he=[0,0,50],N=[0,0,100],P=[N,N,N,N,[0,0,90],[100,0,0],N],F=2e3,I=1500,L=[Math.PI/4,3*Math.PI/4,0],R,z,B,V,H=0,U=0,W=1,G=0,ge=!1,K=!1,q=!1,J=!1,_e=0,Y,ve=0,X=0,ye=[!0,!0,!0],be=0,Z=[void 0,void 0,void 0],Q=[null,null,null],xe=null,$=null;function Se(e){postMessage(e)}function Ce(){if(!B)return;let e=H<768;e===ge&&V||(ge=e,V=ge?B.mobile:B.default)}function we(e){if(R&&V)for(let t=0;t<3;t++){let n=e?.[t],r=n?.position??V.positions[X][t],i=n?.rotation??(X>=4?[0,0,0]:L),a=n?.vertices??(ye[t]?V.data[t][X]:V.spreadOut[t]),o=R.createPointCloud(a,r,i);o.opacity=n?.opacity??(ye[t]?1:.1),Z[t]=o}}function Te(e){let t=R.camera,n=performance.now(),r=n+F;return{position0:[...t.position],moveDistance:o(e,t.position),start:n,end:r,isAnimating:!0}}function Ee(e){let t=Q[e];if(t?.isAnimating){let e=k(t.end,I),n=new Float32Array(t.vertices0.length);for(let r=0;r<n.length;r++)n[r]=t.vertices0[r]+t.vertices1[r]*e;return n}return Z[e].getVertices()}function De(e,t){if(!V||!Z[e])return null;let n=Z[e],r=ye[e],i=r?V.data[e][X]:V.spreadOut[e],a=Ee(e),s=performance.now(),c=s+I,u=l(n.position),d=V.positions[X][e],f=new Float32Array(a),p=new Float32Array(a.length),m=n.opacity,h=r?1:.1,g=l(n.rotation),_=t||L;for(let e=0;e<a.length;e++)p[e]=i[e]-a[e];return n.setAnimationSource(f,p),{position0:u,position1:o(d,u),vertices0:f,vertices1:p,opacity0:m,opacity1:h,rotation0:g,rotation1:_,start:s,end:c,isAnimating:!0}}function Oe(e){if(!R)return;if(X===0&&be>0){let e=M[2]-he[2];R.camera.position[2]=M[2]-be*e,R.camera.target=[0,0,0]}else if(xe?.isAnimating){let{position0:e,moveDistance:t,end:n}=xe,r=k(n,F),i=c(t,r);R.camera.position[0]=e[0]+i[0],R.camera.position[1]=e[1]+i[1],R.camera.position[2]=e[2]+i[2],R.camera.target=[0,0,0],r>=1&&(xe.isAnimating=!1)}let t=17999999999999997e-21*e;for(let e=0;e<3;e++){let n=Z[e];if(!n)continue;n.rotation[2]+=t;let r=Q[e];if(r?.isAnimating){let{position0:e,position1:t,vertices0:i,vertices1:a,opacity0:l,opacity1:u,rotation0:d,rotation1:f,end:p}=r,m=k(p,I),h=c(t,m);R.lerpPoints(n,m),n.position[0]=e[0]+h[0],n.position[1]=e[1]+h[1],n.position[2]=e[2]+h[2],n.opacity=l+(u-l)*m;let g=s(d,c(o(f,d),m));if(n.rotation[0]=g[0],n.rotation[1]=g[1],m>=1){r.isAnimating=!1;let e=new Float32Array(i.length);for(let t=0;t<e.length;t++)e[t]=i[t]+a[t];n.setCpuVertices(e)}}}}function ke(){if(!R)return;let e=[];for(let t=0;t<3;t++){let n=Z[t],r=Q[t]?.isAnimating??!1;if(n&&X===1&&!r){let t=ue(n.position,R.camera,H,U);e.push({x:Math.round(t[0]),y:Math.round(t[1]),opacity:1})}else e.push({x:0,y:0,opacity:0})}$&&e.every((e,t)=>e.x===$[t].x&&e.y===$[t].y&&e.opacity===$[t].opacity)||($=e,Se({type:`POPUP_POSITIONS`,positions:e}))}function Ae(e){if(!R||K||q||J){G=0;return}let t=ve?Math.min(e-ve,100):16.6667;ve=e,Oe(t),R.render(),ke(),G=requestAnimationFrame(Ae)}function je(){!R||K||q||J||G||(ve=0,G=requestAnimationFrame(Ae))}function Me(){G&&=(cancelAnimationFrame(G),0)}function Ne(){if(q||J||!z)return;J=!0,Me(),Y&&=(clearTimeout(Y),void 0);let e=R?l(R.camera.position):void 0,t=Z.map((e,t)=>e?{position:l(e.position),rotation:l(e.rotation),opacity:e.opacity,vertices:new Float32Array(Ee(t))}:null);if(R?.dispose(),R=void 0,Z=[void 0,void 0,void 0],Q=[null,null,null],_e+=1,_e>3){J=!1,Se({type:`CONTEXT_LOST`});return}let n=z,r=100*_e;setTimeout(()=>{(async()=>{if(!q)try{let r=await j(n,H,U,W,Ne);if(q){r.dispose();return}R=r,R.resize(H,U,W),we(t),e?R.camera.position=e:X>0&&(R.camera.position=l(P[X])),J=!1,Y=setTimeout(()=>{_e=0},5e3),je()}catch{J=!1,q||Se({type:`CONTEXT_LOST`})}})()},r)}self.onmessage=e=>{let t=e.data;switch(t.type){case`INIT`:(async()=>{z=t.canvas,H=t.width,U=t.height,W=t.dpr;let e;if(t.forceWebGL)e=g(t.canvas),e.resize(H,U,W);else try{e=await j(t.canvas,H,U,W,Ne)}catch{e=g(t.canvas),e.resize(H,U,W)}q?e.dispose():(R=e,R.resize(H,U,W),B=te(t.seed),Ce(),we(),X>0&&(R.camera.position=l(P[X])),Se({type:`READY`}),K?requestAnimationFrame(()=>{!R||q||J||(R.render(),ke())}):je())})();break;case`RESIZE`:H=t.width,U=t.height,W=t.dpr,Ce(),R&&!J&&R.resize(H,U,W);break;case`SET_STAGE`:if(X=t.stage,R&&!J){xe=Te(P[X]);let e=X>=4?[0,0,0]:void 0;for(let t=0;t<3;t++)Q[t]=De(t,e)}break;case`TOGGLE_POINTS`:if(ye[t.index]=t.isActive,R&&!J){let e=X>=4?[0,0,0]:void 0;Q[t.index]=De(t.index,e)}break;case`SET_INTRO_SCROLL_PROGRESS`:be=t.progress;break;case`SET_PAUSED`:K=t.paused,K?Me():je();break;case`DESTROY`:q=!0,Y&&=(clearTimeout(Y),void 0),Me(),R?.dispose(),R=void 0,self.close()}}})();