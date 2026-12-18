import { fragment } from "./glass-shader";

const vertex = `#version 300 es
void main(){
    gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
}`;

function createGlass(canvas: HTMLCanvasElement) {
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
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt((1920 * 1080) / (width * height)));
      const w = Math.round(width * ratio);
      const h = Math.round(height * ratio);
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(resolution, w, h);
      gl.uniform1f(copyEnd, copyHeight / height);
      gl.uniform2f(scrollRange, Math.min(stickyTravel, travel) / height, travel / height);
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

export function mountGlass(area: HTMLElement, copy: Element, fallback: () => void) {
  const element = document.createElement("canvas");
  const scene = createGlass(element);
  if (!scene) return;
  const { draw, theme: setTheme, resize: resizeScene, dispose } = scene;
  area.firstElementChild!.append(element);
  const titleExit = 0.46;
  let rendered: number | undefined;
  let travel = 1;
  let start = 0;

  function scroll() {
    const value = Math.min(1, Math.max(0, (scrollY - start) / travel));
    if (rendered === value) return;
    rendered = value;
    draw(value);
  }

  function refresh() {
    setTheme();
    rendered = undefined;
    scroll();
  }

  function resize() {
    const copyHeight = copy.getBoundingClientRect().height;
    const bounds = area.getBoundingClientRect();
    const stickyTravel = bounds.height - element.clientHeight;
    const top = bounds.top + scrollY;
    const distance = Math.max(1, top + stickyTravel);
    // u nizkych displeju zacne odjezd kamery az po odrolovani casti textu
    const overflow = top + copyHeight - titleExit * distance;
    start = Math.min(distance - 1, Math.max(0, overflow / (1 - titleExit)));
    travel = distance - start;
    resizeScene(copyHeight, stickyTravel, travel);
    refresh();
  }

  const layout = new ResizeObserver(resize);
  const theme = new MutationObserver(refresh);
  theme.observe(document.documentElement, { attributeFilter: ["class"] });
  layout.observe(area);
  layout.observe(copy);
  element.addEventListener("webglcontextlost", fallback);
  window.addEventListener("scroll", scroll, { passive: true });
  return () => {
    layout.disconnect();
    theme.disconnect();
    element.removeEventListener("webglcontextlost", fallback);
    window.removeEventListener("scroll", scroll);
    dispose();
    element.remove();
  };
}
