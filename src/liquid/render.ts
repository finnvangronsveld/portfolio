// Tekent het wezen in één WebGL2-quad. Kent geen gedrag: krijgt elke frame een Frame van de regisseur.
import frag from './shaders/liquid.frag?raw';

export const NP = 24;
export const NPHOTO = 6;

export interface PhotoQuad {
  cx: number; cy: number; hw: number; hh: number; r: number; rot: number;
  uv: [number, number, number, number];
}

export interface Frame {
  parts: Float32Array;                       // NP * 3
  rect: [number, number, number, number];
  rectRR: [number, number];
  flood: [number, number, number];
  ripple: [number, number, number, number];
  photos: PhotoQuad[];
  body: [number, number, number];
  mat: [number, number, number, number];     // tint, dekking, breking, metaal
  bounds: { x0: number; y0: number; x1: number; y1: number } | null; // null = volledig scherm
}

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

export class Renderer {
  ok = false;
  scale = 1;
  width = 0;
  height = 0;
  private gl!: WebGL2RenderingContext;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private ink: [number, number, number] = [0.1, 0.1, 0.1];
  private photoRect = new Float32Array(NPHOTO * 4);
  private photoRR = new Float32Array(NPHOTO * 2);
  private photoUV = new Float32Array(NPHOTO * 4);

  constructor(private canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!gl) return;
    this.gl = gl;
    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error('[liquid] shader', gl.getShaderInfoLog(sh));
        return;
      }
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('[liquid] link', gl.getProgramInfoLog(prog));
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    for (const name of ['uRes', 'uScale', 'uP', 'uRect', 'uRectRR', 'uFlood', 'uRipple', 'uPhotoN', 'uPhotoRect', 'uPhotoRR', 'uPhotoUV', 'uAtlas', 'uInk', 'uBody', 'uMat']) {
      this.u[name] = gl.getUniformLocation(prog, name);
    }
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 128, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(this.u.uAtlas, 0);
    gl.clearColor(0, 0, 0, 0);
    this.ok = true;
    this.resize();
  }

  resize() {
    if (!this.ok) return;
    const coarse = matchMedia('(pointer: coarse)').matches;
    this.scale = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.5);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * this.scale);
    this.canvas.height = Math.round(this.height * this.scale);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  setInk(rgb: [number, number, number]) { this.ink = rgb; }

  setAtlas(source: TexImageSource) {
    if (!this.ok) return;
    const gl = this.gl;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  }

  draw(f: Frame) {
    if (!this.ok) return;
    const gl = this.gl, u = this.u, s = this.scale;
    gl.disable(gl.SCISSOR_TEST);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (f.bounds) {
      const b = f.bounds;
      const x0 = Math.max(0, Math.floor(b.x0 * s)), x1 = Math.min(this.canvas.width, Math.ceil(b.x1 * s));
      const y0 = Math.max(0, Math.floor(b.y0 * s)), y1 = Math.min(this.canvas.height, Math.ceil(b.y1 * s));
      if (x1 <= x0 || y1 <= y0) return;
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(x0, this.canvas.height - y1, x1 - x0, y1 - y0);
    }
    gl.uniform2f(u.uRes, this.width, this.height);
    gl.uniform1f(u.uScale, s);
    gl.uniform3fv(u.uP, f.parts);
    gl.uniform4fv(u.uRect, f.rect);
    gl.uniform2fv(u.uRectRR, f.rectRR);
    gl.uniform3fv(u.uFlood, f.flood);
    gl.uniform4fv(u.uRipple, f.ripple);
    const n = Math.min(f.photos.length, NPHOTO);
    for (let i = 0; i < n; i++) {
      const p = f.photos[i];
      this.photoRect.set([p.cx, p.cy, p.hw, p.hh], i * 4);
      this.photoRR.set([p.r, p.rot], i * 2);
      this.photoUV.set(p.uv, i * 4);
    }
    gl.uniform1i(u.uPhotoN, n);
    gl.uniform4fv(u.uPhotoRect, this.photoRect);
    gl.uniform2fv(u.uPhotoRR, this.photoRR);
    gl.uniform4fv(u.uPhotoUV, this.photoUV);
    gl.uniform3fv(u.uInk, this.ink);
    gl.uniform3fv(u.uBody, f.body);
    gl.uniform4fv(u.uMat, f.mat);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
