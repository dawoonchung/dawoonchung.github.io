(function(){function e(e){return e<=0?0:e>=1?1:e}let{min:t,max:n,cbrt:r,sqrt:i,acos:a,cos:o}=Math,s=(e,s,c,l)=>{let u=1/n(l,i(e)),d=e*u,f=d*u,p=l*u,m=c*f,h=p*p+m,g=-p*(p*p+1.5*m)-s*d*f,_=g*g-h*h*h,v;if(!h||_>1e-12*g*g){let e=-r(g<0?g-i(_):g+i(_));v=e+h/e||0}else{let e=i(h);v=2*e*o(a(n(-1,t(1,-g/(h*e))))/3)}return t(1,d/(v+p))},c=(e,t,n,r)=>((t*e+n)*e+r)*e;function l(t,n,r,i){if(!(0<=t&&t<=1&&0<=r&&r<=1))throw Error(`bezier x values must be in [0, 1] range`);if(t===n&&r===i)return e;let a=(3*t-3*r+1)/2,o=r-2*t,l=t,u=3*n-3*i+1,d=3*(i-2*n),f=3*n;return function(t){return t>0&&t<1?c(s(t,a,o,l),u,d,f):e(t)}}function u(e,t,n,r,i){let a=i??/* @__PURE__ */ new Float32Array(16);i&&a.fill(0);let o=e*Math.PI/180,s=1/Math.tan(o/2),c=1/(n-r);return a[0]=s/t,a[5]=s,a[10]=(n+r)*c,a[11]=-1,a[14]=2*n*r*c,a}function d(e,t,n,r){let i=/* @__PURE__ */ new Float32Array(16),a=e*Math.PI/180,o=1/Math.tan(a/2),s=1/(n-r);return i[0]=o/t,i[5]=o,i[10]=r*s,i[11]=-1,i[14]=n*r*s,i}function f(e,t,n=[0,1,0],r){let i=r??/* @__PURE__ */ new Float32Array(16);i.fill(0);let a=e[0]-t[0],o=e[1]-t[1],s=e[2]-t[2],c=Math.sqrt(a*a+o*o+s*s);a/=c,o/=c,s/=c;let l=n[1]*s-n[2]*o,u=n[2]*a-n[0]*s,d=n[0]*o-n[1]*a,f=Math.sqrt(l*l+u*u+d*d);l/=f,u/=f,d/=f;let p=o*d-s*u,m=s*l-a*d,h=a*u-o*l;return i[0]=l,i[1]=p,i[2]=a,i[4]=u,i[5]=m,i[6]=o,i[8]=d,i[9]=h,i[10]=s,i[12]=-(l*e[0]+u*e[1]+d*e[2]),i[13]=-(p*e[0]+m*e[1]+h*e[2]),i[14]=-(a*e[0]+o*e[1]+s*e[2]),i[15]=1,i}function p(e,t,n){let[r,i,a]=e,[o,s,c]=t,l=Math.cos(o),u=Math.sin(o),d=Math.cos(s),f=Math.sin(s),p=Math.cos(c),m=Math.sin(c),h=n??/* @__PURE__ */ new Float32Array(16);return h[0]=d*p,h[1]=l*m+u*f*p,h[2]=u*m-l*f*p,h[3]=0,h[4]=-d*m,h[5]=l*p-u*f*m,h[6]=u*p+l*f*m,h[7]=0,h[8]=f,h[9]=-u*d,h[10]=l*d,h[11]=0,h[12]=r,h[13]=i,h[14]=a,h[15]=1,h}function m(e,t,n){let r=n??/* @__PURE__ */ new Float32Array(16);for(let n=0;n<4;n++)for(let i=0;i<4;i++)r[i*4+n]=e[n]*t[i*4]+e[4+n]*t[i*4+1]+e[8+n]*t[i*4+2]+e[12+n]*t[i*4+3];return r}function h(e,t,n,r){let[i,a,o]=e,s=t[3]*i+t[7]*a+t[11]*o+t[15],c=(t[0]*i+t[4]*a+t[8]*o+t[12])/s,l=(t[1]*i+t[5]*a+t[9]*o+t[13])/s;return[n/2*(c+1),r/2*(-l+1)]}function g(e,t){return[e[0]-t[0],e[1]-t[1],e[2]-t[2]]}function _(e){return[e[0],e[1],e[2]]}let v=/* @__PURE__ */ new Float32Array(16),ee=/* @__PURE__ */ new Float32Array(16),te=/* @__PURE__ */ new Float32Array(16);function ne(e,t=te){return u(e.fov,e.aspect,e.near,e.far,v),f(e.position,e.target,void 0,ee),m(v,ee,t)}let y=l(.645,.045,.355,1);function b(e,t){let n=(t-(e-performance.now()))/t;return y(Math.max(0,Math.min(n,1)))}function x(e,t,n,r=[0,0,0],i=[0,0,0]){let a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,n,e.DYNAMIC_DRAW);let o=e.createVertexArray();e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,a);let s=e.getAttribLocation(t,`a_position`);e.enableVertexAttribArray(s),e.vertexAttribPointer(s,3,e.FLOAT,!1,0,0),e.bindVertexArray(null);let c=e.createBuffer(),l=e.createBuffer(),u=n.byteLength;e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,u,e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,u,e.DYNAMIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null);let d=e.createVertexArray();e.bindVertexArray(d),e.bindBuffer(e.ARRAY_BUFFER,c),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,3,e.FLOAT,!1,0,0),e.bindVertexArray(null);let f=new Float32Array(n);return{vao:o,lerpVao:d,vbo:a,vertexCount:n.length/3,position:_(r),rotation:_(i),opacity:1,getModelMatrix(e){return p(this.position,this.rotation,e)},setAnimationSource(t,n){e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferSubData(e.ARRAY_BUFFER,0,t),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferSubData(e.ARRAY_BUFFER,0,n),e.bindBuffer(e.ARRAY_BUFFER,null)},setCpuVertices(e){f=e},updateVertices(t){f=t,e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferSubData(e.ARRAY_BUFFER,0,t),e.bindBuffer(e.ARRAY_BUFFER,null)},getVertices(){return f},dispose(){e.deleteBuffer(a),e.deleteBuffer(c),e.deleteBuffer(l),e.deleteVertexArray(o),e.deleteVertexArray(d)}}}let S=[34/255,34/255,34/255];function re(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`Shader compilation failed: ${t}`)}return r}function ie(e,t,n){let r=re(e,e.VERTEX_SHADER,t),i=re(e,e.FRAGMENT_SHADER,n),a=e.createProgram();if(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),!e.getProgramParameter(a,e.LINK_STATUS)){let t=e.getProgramInfoLog(a);throw e.deleteProgram(a),Error(`Program linking failed: ${t}`)}return a}function ae(e,t){return{modelViewMatrix:e.getUniformLocation(t,`u_modelViewMatrix`),projectionMatrix:e.getUniformLocation(t,`u_projectionMatrix`),pointSize:e.getUniformLocation(t,`u_pointSize`),scale:e.getUniformLocation(t,`u_scale`),fogColor:e.getUniformLocation(t,`u_fogColor`),fogDensity:e.getUniformLocation(t,`u_fogDensity`),opacity:e.getUniformLocation(t,`u_opacity`)}}function oe(e){let t=re(e,e.VERTEX_SHADER,`#version 300 es

layout(location = 0) in vec3 a_src0;
layout(location = 1) in vec3 a_delta;

uniform float u_progress;

out vec3 v_result;

void main() {
    v_result = a_src0 + a_delta * u_progress;
    // gl_Position is unused — rasterisation is disabled during the TF pass.
    gl_Position = vec4(0.0);
}
`),n=re(e,e.FRAGMENT_SHADER,`#version 300 es
void main() {}`),r=e.createProgram();if(e.attachShader(r,t),e.attachShader(r,n),e.transformFeedbackVaryings(r,[`v_result`],e.SEPARATE_ATTRIBS),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),!e.getProgramParameter(r,e.LINK_STATUS)){let t=e.getProgramInfoLog(r);throw e.deleteProgram(r),Error(`TF lerp program linking failed: ${t}`)}return r}function se(e){let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`low-power`});if(!t)throw Error(`[WebGL2] Failed to acquire WebGL2 rendering context.`);let n=t,r=ie(n,`#version 300 es

in vec3 a_position;

uniform mat4 u_modelViewMatrix;
uniform mat4 u_projectionMatrix;
uniform float u_pointSize;
uniform float u_scale;

out float v_fogDepth;

void main() {
    vec4 mvPosition = u_modelViewMatrix * vec4(a_position, 1.0);
    gl_Position = u_projectionMatrix * mvPosition;

    // Perspective-attenuated point size: size * (scale / -mvPosition.z),
    // where scale = canvasHeight (physical px, i.e. CSS px * DPR) * 0.5.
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
    // Render a circle using gl_PointCoord; skip sqrt() on discarded corner fragments.
    // gl_PointCoord ranges from (0,0) at top-left to (1,1) at bottom-right.
    vec2 d = gl_PointCoord - vec2(0.5);
    float distSq = dot(d, d);

    // Discard fragments outside the unit circle (radius 0.5).
    if (distSq > 0.25) discard;
    float dist = sqrt(distSq);

    // Smooth antialiased edge.
    float alpha = 1.0 - smoothstep(0.45, 0.5, dist);

    // Exponential-squared distance fog: exp(-(density * depth)^2).
    float fogAmount = u_fogDensity * v_fogDepth;
    float fogFactor = exp(-fogAmount * fogAmount);
    fogFactor = clamp(fogFactor, 0.0, 1.0);

    // Mix white point color with fog color.
    vec3 color = mix(u_fogColor, vec3(1.0), fogFactor);

    outColor = vec4(color, alpha * u_opacity);
}
`),i=ae(n,r),a=oe(n),o=n.getUniformLocation(a,`u_progress`),s=n.createTransformFeedback();n.useProgram(r),n.enable(n.DEPTH_TEST),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),n.clearColor(S[0],S[1],S[2],1),n.uniform3fv(i.fogColor,S),n.uniform1f(i.fogDensity,.01),n.uniform1f(i.pointSize,1),n.uniform1f(i.scale,Math.max(e.height,1)*.5);let c={position:[0,0,200],target:[0,0,0],fov:45,aspect:Math.max(e.width,1)/Math.max(e.height,1),near:1,far:1e3},l=[];function d(e,t,i){let a=x(n,r,e,t,i);return l.push(a),a}let p=u(c.fov,c.aspect,c.near,c.far);n.uniformMatrix4fv(i.projectionMatrix,!1,p);let h=/* @__PURE__ */ new Float32Array(16),g=/* @__PURE__ */ new Float32Array(16),_=/* @__PURE__ */ new Float32Array(16);function v(){n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),f(c.position,c.target,void 0,h);for(let e of l)m(h,e.getModelMatrix(g),_),n.uniformMatrix4fv(i.modelViewMatrix,!1,_),n.uniform1f(i.opacity,e.opacity),n.bindVertexArray(e.vao),n.drawArrays(n.POINTS,0,e.vertexCount);n.bindVertexArray(null)}function ee(t,r,a=1){let o=Math.max(1,t),s=Math.max(1,r);e.width=Math.max(1,Math.round(o*a)),e.height=Math.max(1,Math.round(s*a)),`style`in e&&(e.style.width=`${o}px`,e.style.height=`${s}px`),n.viewport(0,0,e.width,e.height),c.aspect=o/s,p=u(c.fov,c.aspect,c.near,c.far),n.uniformMatrix4fv(i.projectionMatrix,!1,p),n.uniform1f(i.scale,e.height*.5)}function te(e,t){let i=e;n.useProgram(a),n.uniform1f(o,t),n.bindTransformFeedback(n.TRANSFORM_FEEDBACK,s),n.bindBufferBase(n.TRANSFORM_FEEDBACK_BUFFER,0,i.vbo),n.enable(n.RASTERIZER_DISCARD),n.beginTransformFeedback(n.POINTS),n.bindVertexArray(i.lerpVao),n.drawArrays(n.POINTS,0,i.vertexCount),n.endTransformFeedback(),n.disable(n.RASTERIZER_DISCARD),n.bindTransformFeedback(n.TRANSFORM_FEEDBACK,null),n.bindVertexArray(null),n.useProgram(r)}function ne(){for(let e of l)e.dispose();n.deleteProgram(r),n.deleteProgram(a),n.deleteTransformFeedback(s)}return{gl:n,program:r,uniforms:i,camera:c,createPointCloud:d,render:v,resize:ee,lerpPoints:te,dispose:ne}}let ce=[1e4,1500,700],le=[110,30,20],ue=[30,20,15],C={mobile:[[[50,-120,0],[-60,0,-35],[40,40,-60]],[[80,-80,-20],[35,0,-25],[20,30,-35]],[[150,-100,-70],[130,0,-90],[110,30,-110]],[[30,0,-50],[30,0,-50],[30,0,-50]],[[-30,0,-55],[0,0,-35],[20,0,-15]],[[-20,0,-20],[-20,0,-10],[-20,0,0]],[[150,-100,-70],[130,0,-90],[110,30,-110]]],default:[[[50,-100,0],[-60,0,-35],[40,40,-60]],[[80,-100,0],[50,0,-20],[30,30,-30]],[[150,-100,-70],[130,0,-90],[110,30,-110]],[[50,0,-50],[50,0,-50],[50,0,-50]],[[30,0,-55],[90,0,-35],[50,0,-15]],[[0,0,-55],[0,0,-35],[0,0,-15]],[[150,-100,-70],[130,0,-90],[110,30,-110]]]};function de(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function fe(e,t,n,r,i){let a=n()*2*Math.PI,o=n()*2-1,s=n(),c=Math.sqrt(Math.max(0,1-o*o)),l=(i??Math.cbrt(s))*r,u=l*c;e[t]=u*Math.cos(a),e[t+1]=u*Math.sin(a),e[t+2]=l*o}function pe(e,t,n,r,i){let a=n()*Math.PI*2,o=r*Math.sqrt(n()),s=i*n();e[t]=o*Math.cos(a),e[t+1]=o*Math.sin(a),e[t+2]=s}function w(e,t,n){let r=[],i=[];for(let a=0;a<3;a+=1){let o=ce[a],s=[],c=new Float32Array(n?o*3:0);for(let n=0;n<t;n+=1){if(n===5){s.push(s[4]);continue}let t=new Float32Array(o*3);for(let r=0;r<o;r+=1){let i=r*3;n<3||n===6?fe(t,i,e,le[a]):n===3?(fe(t,i,e,40),fe(c,i,e,40,3)):pe(t,i,e,ue[a],6)}s.push(t)}i.push(c),r.push(s)}return{data:r,spreadOut:i}}function me(e=42,t=!1){let{data:n,spreadOut:r}=w(de(e),t?1:C.default.length,!t);return{mobile:{positions:t?C.mobile.slice(0,1):C.mobile,data:n,spreadOut:r},default:{positions:t?C.default.slice(0,1):C.default,data:n,spreadOut:r}}}var he=`// WebGPU compute shader: GPU-side vertex lerp.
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
`;function ge(e,t,n,r=[0,0,0],i=[0,0,0]){let a=n.byteLength,o=e.createBuffer({label:`point-cloud-positions`,size:a,usage:136});e.queue.writeBuffer(o,0,n);let s=e.createBuffer({label:`point-cloud-src0`,size:a,usage:136}),c=e.createBuffer({label:`point-cloud-delta`,size:a,usage:136}),l=e.createBuffer({label:`point-cloud-lerp-params`,size:16,usage:72}),u=new Float32Array(n);return{positionBuf:o,computeBindGroup:e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:s}},{binding:1,resource:{buffer:c}},{binding:2,resource:{buffer:o}},{binding:3,resource:{buffer:l}}]}),paramsBuf:l,vertexCount:n.length/3,position:_(r),rotation:_(i),opacity:1,setAnimationSource(t,n){e.queue.writeBuffer(s,0,t),e.queue.writeBuffer(c,0,n)},setCpuVertices(e){u=e},getVertices(){return u},dispose(){o.destroy(),s.destroy(),c.destroy(),l.destroy()}}}var _e=`// WebGPU render shaders: instanced quad rendering with SDF circle.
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
    // SDF circle — skip sqrt() on the 21.5% discarded quad corner fragments.
    let d = in.uv - vec2<f32>(0.5);
    let distSq = dot(d, d);
    if (distSq > 0.25) { discard; }
    let dist = sqrt(distSq);

    // Smooth antialiased edge.
    let alpha = 1.0 - smoothstep(0.45, 0.5, dist);

    // Exponential-squared distance fog: exp(-(density * depth)²)
    let fogAmount = frame.fogDensity * in.fogDepth;
    let fogFactor = clamp(exp(-fogAmount * fogAmount), 0.0, 1.0);
    let color     = mix(frame.fogColor, vec3<f32>(1.0), fogFactor);

    return vec4<f32>(color, alpha * draw.opacity);
}
`;let T=[34/255,34/255,34/255];async function E(e,t,n,r=1,i){if(!(`gpu`in navigator))throw Error(`[WebGPU] navigator.gpu is not available.`);let a=await navigator.gpu.requestAdapter({powerPreference:`low-power`});if(!a)throw Error(`[WebGPU] No suitable adapter found.`);let o=await a.requestDevice(),s=!1,c=!1,l,u=null;o.lost.then(e=>{s=!0,l!==void 0&&(clearTimeout(l),l=void 0);try{u?.unconfigure()}catch{}!c&&e.reason!==`destroyed`&&i?.(e)});let h=o.limits?.maxTextureDimension2D??8192;function g(e,t){return Math.min(h,Math.max(1,Math.round(e*t)))}let _=e.getContext(`webgpu`);if(!_)throw c=!0,o.destroy(),Error(`[WebGPU] Failed to acquire WebGPU canvas context.`);let v=_;u=v;let ee=navigator.gpu.getPreferredCanvasFormat(),te=Math.max(1,t??e.width),ne=Math.max(1,n??e.height);e.width=g(te,r),e.height=g(ne,r),v.configure({device:o,format:ee,alphaMode:`opaque`});let y=e.width,b=e.height,x=o.createTexture({size:[y,b],format:`depth24plus`,usage:16}),S=x.createView(),re=o.createShaderModule({code:he}),ie=o.createBindGroupLayout({entries:[{binding:0,visibility:4,buffer:{type:`read-only-storage`}},{binding:1,visibility:4,buffer:{type:`read-only-storage`}},{binding:2,visibility:4,buffer:{type:`storage`}},{binding:3,visibility:4,buffer:{type:`uniform`}}]}),ae={layout:o.createPipelineLayout({bindGroupLayouts:[ie]}),compute:{module:re,entryPoint:`main`}},oe=o.createShaderModule({code:_e}),se=o.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:`uniform`}}]}),ce=o.createBindGroupLayout({entries:[{binding:0,visibility:3,buffer:{type:`uniform`}},{binding:1,visibility:1,buffer:{type:`read-only-storage`}}]}),le={layout:o.createPipelineLayout({bindGroupLayouts:[se,ce]}),vertex:{module:oe,entryPoint:`vs_main`},fragment:{module:oe,entryPoint:`fs_main`,targets:[{format:ee,blend:{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}}}]},depthStencil:{format:`depth24plus`,depthWriteEnabled:!0,depthCompare:`less`},primitive:{topology:`triangle-strip`}},[ue,C]=await Promise.all([typeof o.createComputePipelineAsync==`function`?o.createComputePipelineAsync(ae):Promise.resolve(o.createComputePipeline(ae)),typeof o.createRenderPipelineAsync==`function`?o.createRenderPipelineAsync(le):Promise.resolve(o.createRenderPipeline(le))]),de=o.createBuffer({size:96,usage:72}),fe=o.createBindGroup({layout:se,entries:[{binding:0,resource:{buffer:de}}]}),pe=/* @__PURE__ */ new ArrayBuffer(96),w=new Float32Array(pe),me=/* @__PURE__ */ new ArrayBuffer(80),E=new Float32Array(me),D=/* @__PURE__ */ new ArrayBuffer(16),ve=new Float32Array(D),O=new Uint32Array(D),k=/* @__PURE__ */ new Float32Array(16),ye=/* @__PURE__ */ new Float32Array(16),A=/* @__PURE__ */ new Float32Array(16),j={position:[0,0,200],target:[0,0,0],fov:45,aspect:te/ne,near:1,far:1e3},be=d(j.fov,j.aspect,j.near,j.far),M=e.width,N=e.height,P=e.height*.5,F=[],I=[],L=[],R=[];function z(e,t){if(L[e])return;let n=o.createBuffer({size:80,usage:72});L[e]=n,R[e]=o.createBindGroup({layout:ce,entries:[{binding:0,resource:{buffer:n}},{binding:1,resource:{buffer:t.positionBuf}}]})}function B(){w.set(be,0),w[16]=T[0],w[17]=T[1],w[18]=T[2],w[19]=.01,w[20]=1,w[21]=M,w[22]=N,o.queue.writeBuffer(de,0,pe)}B();function V(e,t,n){E.set(n,0),E[16]=t.opacity,E[17]=P,o.queue.writeBuffer(L[e],0,me)}let H=e.width,U=e.height,W=!1;function xe(e,t){(e!==y||t!==b)&&(y=e,b=t,x.destroy(),x=o.createTexture({size:[y,b],format:`depth24plus`,usage:16}),S=x.createView(),l===void 0&&!W&&(M=e,N=t,P=t*.5,B()))}function Se(e,t){if(s||c)return;let n=e,r=n.vertexCount*3;ve[0]=t,O[1]=r,o.queue.writeBuffer(n.paramsBuf,0,D),I.push(n)}function G(){if(s||c)return;W&&(W=!1,e.width!==H&&(e.width=H),e.height!==U&&(e.height=U));let t;try{t=v.getCurrentTexture()}catch{return}if(t.width===0||t.height===0)return;xe(t.width,t.height),f(j.position,j.target,void 0,k);let n=o.createCommandEncoder();if(I.length>0){let e=n.beginComputePass();e.setPipeline(ue);for(let t of I)e.setBindGroup(0,t.computeBindGroup),e.dispatchWorkgroups(Math.ceil(t.vertexCount*3/64));e.end(),I.length=0}let r=n.beginRenderPass({colorAttachments:[{view:t.createView(),clearValue:{r:T[0],g:T[1],b:T[2],a:1},loadOp:`clear`,storeOp:`store`}],depthStencilAttachment:{view:S,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}});r.setPipeline(C),r.setBindGroup(0,fe);for(let e=0;e<F.length;e++){let t=F[e];z(e,t),p(t.position,t.rotation,ye),m(k,ye,A),V(e,t,A),r.setBindGroup(1,R[e]),r.draw(4,t.vertexCount)}r.end(),o.queue.submit([n.finish()])}function Ce(t,n,r=1){if(s||c)return;let i=Math.max(1,t),a=Math.max(1,n),o=g(i,r),u=g(a,r);(o!==M||u!==N||o!==H||u!==U)&&(M=o,N=u,P=u*.5,j.aspect=i/a,be=d(j.fov,j.aspect,j.near,j.far),B(),H=o,U=u,W=!1,l!==void 0&&(clearTimeout(l),l=void 0),(e.width!==o||e.height!==u)&&(l=setTimeout(()=>{l=void 0,!s&&!c&&(W=!0)},150)))}function K(e,t,n){let r=ge(o,ie,e,t,n);return F.push(r),r}function q(){if(!c){c=!0,s=!0,l!==void 0&&(clearTimeout(l),l=void 0),W=!1,I.length=0;for(let e of F)e.dispose();for(let e of L)e?.destroy();de.destroy(),x.destroy();try{v.unconfigure()}catch{}o.destroy()}}return{camera:j,createPointCloud:K,render:G,resize:Ce,lerpPoints:Se,dispose:q}}let D=[0,0,200],ve=[0,0,50],O=[0,0,100],k=[O,O,O,O,[0,0,90],[100,0,0],O],ye=2e3,A=1500,j=[Math.PI/4,3*Math.PI/4,0],be=[{x:0,y:0,opacity:0},{x:0,y:0,opacity:0},{x:0,y:0,opacity:0}],M,N,P,F,I=0,L=0,R=1,z=0,B=!1,V=!1,H=!1,U=!1,W=!1,xe=0,Se,G,Ce=0,K=0,q=[!0,!0,!0],we=0,J=[void 0,void 0,void 0],Y=[null,null,null],X=null,Z=null,Te=!1,Ee=/* @__PURE__ */ new Float32Array(16);function Q(e){postMessage(e)}function De(){if(X?.isAnimating)return!0;for(let e=0;e<3;e++)if(Y[e]?.isAnimating)return!0;return!1}function Oe(){if(!P)return;let e=I<768;e===B&&F||(B=e,F=B?P.mobile:P.default)}function ke(e){if(M&&F)for(let t=0;t<3;t++){let n=e?.[t],r=n?.position??F.positions[K][t],i=n?.rotation??(K>=4?[0,0,0]:j),a=n?.vertices??(q[t]?F.data[t][K]:F.spreadOut[t]),o=M.createPointCloud(a,r,i);o.opacity=n?.opacity??(q[t]?1:.1),J[t]=o}}function Ae(e){let t=M.camera,n=performance.now(),r=n+ye;return{position0:[...t.position],moveDistance:g(e,t.position),start:n,end:r,isAnimating:!0}}function je(e){let t=Y[e];if(t?.isAnimating){let e=b(t.end,A),n=new Float32Array(t.vertices0.length);for(let r=0;r<n.length;r++)n[r]=t.vertices0[r]+t.vertices1[r]*e;return n}return J[e].getVertices()}function Me(e,t){if(!F||!J[e])return null;let n=J[e],r=q[e],i=r?F.data[e][K]:F.spreadOut[e],a=je(e),o=performance.now(),s=o+A,c=_(n.position),l=F.positions[K][e],u=new Float32Array(a),d=new Float32Array(a.length),f=n.opacity,p=r?1:.1,m=_(n.rotation),h=t||j;for(let e=0;e<a.length;e++)d[e]=i[e]-a[e];return n.setAnimationSource(u,d),{position0:c,position1:g(l,c),vertices0:u,vertices1:d,targetVertices:i,opacity0:f,opacity1:p,rotation0:m,rotation1:h,start:o,end:s,isAnimating:!0}}function Ne(e){if(!M)return;let t=M.camera;if(K===0&&we>0){let e=D[2]-ve[2];t.position[2]=D[2]-we*e,t.target[0]=0,t.target[1]=0,t.target[2]=0}else if(X?.isAnimating){let{position0:e,moveDistance:n,end:r}=X,i=b(r,ye);t.position[0]=e[0]+n[0]*i,t.position[1]=e[1]+n[1]*i,t.position[2]=e[2]+n[2]*i,t.target[0]=0,t.target[1]=0,t.target[2]=0,i>=1&&(X.isAnimating=!1)}let n=17999999999999997e-21*e;for(let e=0;e<3;e++){let t=J[e];if(!t)continue;H||(t.rotation[2]+=n);let r=Y[e];if(r?.isAnimating){let{position0:e,position1:n,targetVertices:i,opacity0:a,opacity1:o,rotation0:s,rotation1:c,end:l}=r,u=b(l,A);M.lerpPoints(t,u),t.position[0]=e[0]+n[0]*u,t.position[1]=e[1]+n[1]*u,t.position[2]=e[2]+n[2]*u,t.opacity=a+(o-a)*u,t.rotation[0]=s[0]+(c[0]-s[0])*u,t.rotation[1]=s[1]+(c[1]-s[1])*u,u>=1&&(r.isAnimating=!1,t.setCpuVertices(i))}}}function Pe(){if(!M)return;if(K!==1){if(Te)return;Te=!0,Z=be,Q({type:`POPUP_POSITIONS`,positions:be});return}let e=!1,t=!0,n=[];for(let r=0;r<3;r++){let i=J[r],a=Y[r]?.isAnimating??!1;if(i&&!a){e||=(ne(M.camera,Ee),!0);let r=h(i.position,Ee,I,L);n.push({x:Math.round(r[0]),y:Math.round(r[1]),opacity:1}),t=!1}else n.push({x:0,y:0,opacity:0})}t&&Te||Z&&n.every((e,t)=>e.x===Z[t].x&&e.y===Z[t].y&&e.opacity===Z[t].opacity)||(Te=t,Z=n,Q({type:`POPUP_POSITIONS`,positions:n}))}function Fe(e){if(!M||V||U||W){z=0;return}let t=Ce?Math.min(e-Ce,100):16.6667;Ce=e,Ne(t),M.render(),Pe(),z=H&&!De()?0:requestAnimationFrame(Fe)}function $(){!M||V||U||W||z||(Ce=0,z=requestAnimationFrame(Fe))}function Ie(){z&&=(cancelAnimationFrame(z),0)}function Le(){if(U||W||!N)return;W=!0,Ie(),G&&=(clearTimeout(G),void 0);let e=M?_(M.camera.position):void 0,t=J.map((e,t)=>e?{position:_(e.position),rotation:_(e.rotation),opacity:e.opacity,vertices:new Float32Array(je(t))}:null);if(M?.dispose(),M=void 0,J=[void 0,void 0,void 0],Y=[null,null,null],xe+=1,xe>3){W=!1,Q({type:`CONTEXT_LOST`});return}let n=N,r=100*xe;Se=setTimeout(()=>{Se=void 0,(async()=>{if(!U)try{let r=await E(n,I,L,R,Le);if(U){r.dispose();return}M=r,M.resize(I,L,R),ke(t),e?M.camera.position=e:K>0&&(M.camera.position=_(k[K])),W=!1,G=setTimeout(()=>{xe=0},5e3),$()}catch{W=!1,U||Q({type:`CONTEXT_LOST`})}})()},r)}self.onmessage=e=>{let t=e.data;switch(t.type){case`INIT`:(async()=>{N=t.canvas,I=t.width,L=t.height,R=t.dpr,H=!!t.deterministic;let e;try{if(t.forceWebGL)P=me(t.seed,!!t.introOnly),e=se(t.canvas);else{let n=E(t.canvas,I,L,R,Le);P=me(t.seed,!!t.introOnly);try{e=await n}catch{e=se(t.canvas)}}}catch(e){U||Q({type:`INIT_FAILED`,reason:e instanceof Error?e.message:String(e)});return}U?e.dispose():(M=e,M.resize(I,L,R),Oe(),ke(),K>0?M.camera.position=_(k[K]):!t.introOnly&&!H&&(X=Ae(k[0])),Q({type:`READY`}),V?requestAnimationFrame(()=>{!M||U||W||(M.render(),Pe())}):$())})();break;case`RESIZE`:I=t.width,L=t.height,R=t.dpr,Oe(),M&&!W&&(M.resize(I,L,R),H&&$());break;case`SET_STAGE`:if(K===t.stage)return;if(K=t.stage,M&&!W){X=Ae(k[K]);let e=K>=4?[0,0,0]:void 0;for(let t=0;t<3;t++)Y[t]=Me(t,e);H&&$()}break;case`TOGGLE_POINTS`:if(q[t.index]===t.isActive)return;if(q[t.index]=t.isActive,M&&!W){let e=K>=4?[0,0,0]:void 0;Y[t.index]=Me(t.index,e),H&&$()}break;case`SET_INTRO_SCROLL_PROGRESS`:we=t.progress,H&&$();break;case`SET_PAUSED`:V=t.paused,V?Ie():$();break;case`DESTROY`:U=!0,Se&&=(clearTimeout(Se),void 0),G&&=(clearTimeout(G),void 0),Ie(),M?.dispose(),M=void 0,self.close()}}})();