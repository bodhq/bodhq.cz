import { fragment } from "./glass-shader";

const vertex = `#version 300 es
void main(){
    gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
}`;

export function createGlass(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  const program = gl?.createProgram();
  if (!gl || !program) return;

  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (process.env.NODE_ENV === "development") {
      console.warn(gl.getProgramInfoLog(program));
      for (const shader of gl.getAttachedShaders(program) ?? []) {
        console.warn(gl.getShaderInfoLog(shader));
      }
    }
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const resolution = gl.getUniformLocation(program, "res");
  const progress = gl.getUniformLocation(program, "progress");
  const copyEnd = gl.getUniformLocation(program, "copyEnd");
  const scrollRange = gl.getUniformLocation(program, "scrollRange");
  const dark = gl.getUniformLocation(program, "dark");
  const background = gl.getUniformLocation(program, "canvas");

  return {
    resize(copyHeight: number, stickyTravel: number, travel: number) {
      const { clientWidth: width, clientHeight: height } = canvas;
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(1_600_000 / (width * height)));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(copyEnd, copyHeight / height);
      gl.uniform2f(scrollRange, Math.min(stickyTravel, travel) / height, travel / height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
    },
    theme() {
      const rgb = getComputedStyle(document.body).backgroundColor.match(/\d+/g);
      if (rgb) gl.uniform3f(background, +rgb[0] / 255, +rgb[1] / 255, +rgb[2] / 255);
      gl.uniform1i(dark, Number(document.documentElement.classList.contains("dark")));
    },
    draw(value: number) {
      gl.uniform1f(progress, value);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}
