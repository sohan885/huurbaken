import { useEffect, useRef, type CSSProperties } from 'react';
import { createProgram, getGL, QUAD_VS, visibleLoop } from '../lib/gl';
import { prefersReducedMotion } from '../lib/motion';

/**
 * A cut-out plant photograph that moves in a light breeze, rendered with a
 * small WebGL shader: the image is sampled with a sine-based displacement that
 * grows with distance from its anchored edge (where the branch is "attached"),
 * so stems stay put and leaves sway. Falls back to a plain <img> without
 * WebGL or when reduced motion is requested.
 */
const FS = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D tex;
uniform float t;
uniform vec2 anchor;   // 0..1 point that stays still
uniform float amp;
void main(){
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  float d = clamp(distance(uv, anchor) * 1.25, 0.0, 1.0);
  float w = d * d;
  vec2 off = vec2(
    sin(t * 1.15 + uv.y * 7.0 + uv.x * 2.0) * 0.6 + sin(t * 2.3 + uv.y * 17.0) * 0.25,
    cos(t * 0.9 + uv.x * 6.0) * 0.35 + sin(t * 1.9 + uv.x * 13.0) * 0.15
  ) * amp * w;
  vec4 c = texture2D(tex, uv + off);
  // soften the cutout edge slightly
  gl_FragColor = c;
}
`;

type Props = {
  src: string;
  width: number;
  height: number;
  className?: string;
  /** anchored edge, e.g. [0, 0] = top-left, [0.5, 0] = top centre, [1, 1] = bottom-right */
  anchor?: [number, number];
  amp?: number;
  style?: CSSProperties;
};

export default function WindImage({ src, width, height, className = '', anchor = [0.5, 0], amp = 0.012, style }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv || prefersReducedMotion()) return;
    const gl = getGL(cv);
    if (!gl) return;
    let stop = () => {};
    let disposed = false;
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    img.onload = () => {
      if (disposed) return;
      try {
        const prog = createProgram(gl, QUAD_VS, FS);
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        const uT = gl.getUniformLocation(prog, 't');
        const uA = gl.getUniformLocation(prog, 'anchor');
        const uAmp = gl.getUniformLocation(prog, 'amp');
        gl.uniform2f(uA, anchor[0], anchor[1]);
        gl.uniform1f(uAmp, amp);
        gl.clearColor(0, 0, 0, 0);
        const resize = () => {
          const r = el.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          cv.width = Math.max(1, Math.round(r.width * dpr));
          cv.height = Math.max(1, Math.round(r.height * dpr));
          gl.viewport(0, 0, cv.width, cv.height);
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(el);
        const seed = Math.random() * 10;
        const stopLoop = visibleLoop(el, (time) => {
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.uniform1f(uT, time + seed);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        });
        el.classList.add('is-gl');
        stop = () => {
          stopLoop();
          ro.disconnect();
        };
      } catch {
        /* keep the plain image */
      }
    };
    return () => {
      disposed = true;
      stop();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, anchor[0], anchor[1], amp]);

  return (
    <div ref={wrap} className={`wind ${className}`} style={{ aspectRatio: `${width} / ${height}`, ...style }} aria-hidden="true">
      <img src={src} width={width} height={height} alt="" loading="lazy" decoding="async" draggable={false} />
      <canvas ref={canvas} />
    </div>
  );
}
