import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { createProgram, getGL, QUAD_VS, visibleLoop } from '../lib/gl';
import { prefersReducedMotion } from '../lib/motion';

/**
 * Procedural WebGL clouds (fractal value noise, no images). `setProgress(p)`
 * drives coverage: p = 0 is a full ivory-white bank, p = 1 leaves a few
 * clouds along the top. Without WebGL a CSS gradient stands in.
 */
const FS = `
precision highp float;
varying vec2 vUv;
uniform float t;
uniform float p;
uniform vec2 res;
float hash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 x){
  vec2 i = floor(x), f = fract(x);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 x){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 6; i++){ v += a * noise(x); x = r * x * 2.02 + 3.1; a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = vUv;
  float aspect = res.x / res.y;
  vec2 q = vec2(uv.x * aspect, uv.y) * 2.2;
  // clouds billow upward as the page scrolls
  q += vec2(t * 0.012, -p * 1.4 - t * 0.006);
  float warp = fbm(q * 0.7 + t * 0.01);
  float n = fbm(q + warp * 0.9);
  // coverage: full bank at p=0, clears from the bottom up as p -> 1
  float clear = smoothstep(0.0, 0.8, p);
  // bottom clears first; a soft bank stays along the top, as in the reference
  float edge = mix(-0.4, 0.58, clear) + (1.0 - uv.y) * 0.6 * clear - uv.y * uv.y * 0.07 * clear;
  float d = smoothstep(edge, edge + 0.16, n);
  // puffy volume: denser cores are brighter, thin edges pick up a cool shadow
  float core = smoothstep(edge + 0.25, edge + 1.05, n);
  float shade = fbm(q * 2.4 + vec2(0.0, 0.5));
  vec3 lit = vec3(0.992, 0.988, 0.972);
  vec3 dark = vec3(0.84, 0.865, 0.90);
  vec3 col = mix(dark, lit, clamp(core * 0.75 + shade * 0.45 + uv.y * 0.15, 0.0, 1.0));
  // full bank matches the ivory page above it
  col = mix(col, vec3(0.957, 0.945, 0.91), (1.0 - clear) * 0.35 * uv.y);
  gl_FragColor = vec4(col * d, d);
}
`;

export type CloudsHandle = { setProgress: (p: number) => void };

const Clouds = forwardRef<CloudsHandle, { className?: string }>(function Clouds({ className = '' }, ref) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const progress = useRef(0);
  const fallback = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => ({
    setProgress: (p: number) => {
      progress.current = p;
      if (fallback.current) fallback.current.style.opacity = String(1 - Math.min(1, p * 1.25));
    },
  }));

  useEffect(() => {
    const cv = canvas.current;
    if (!cv || prefersReducedMotion()) return;
    const gl = getGL(cv);
    if (!gl) return;
    let stop = () => {};
    try {
      const prog = createProgram(gl, QUAD_VS, FS);
      const uT = gl.getUniformLocation(prog, 't');
      const uP = gl.getUniformLocation(prog, 'p');
      const uR = gl.getUniformLocation(prog, 'res');
      gl.clearColor(0, 0, 0, 0);
      const resize = () => {
        const r = cv.getBoundingClientRect();
        const scale = 0.75; // clouds are soft: render below native resolution
        cv.width = Math.max(1, Math.round(r.width * scale));
        cv.height = Math.max(1, Math.round(r.height * scale));
        gl.viewport(0, 0, cv.width, cv.height);
        gl.uniform2f(uR, cv.width, cv.height);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(cv);
      const stopLoop = visibleLoop(cv, (time) => {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uT, time);
        gl.uniform1f(uP, progress.current);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      });
      cv.classList.add('is-gl');
      stop = () => {
        stopLoop();
        ro.disconnect();
      };
    } catch {
      /* CSS fallback stays */
    }
    return () => stop();
  }, []);

  return (
    <div className={`clouds ${className}`} aria-hidden="true">
      <div ref={fallback} className="clouds__fallback" />
      <canvas ref={canvas} className="clouds__gl" />
    </div>
  );
});

export default Clouds;
