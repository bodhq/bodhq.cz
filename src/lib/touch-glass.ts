import { camera, lightAt, measureCamera } from "./glass-motion";

// velikost platna zavisi na vyrezu, ani pri nejvetsim priblizeni neroste
const pixelBudget = 800_000;

export function mountTouchGlass(area: HTMLElement, copy: Element) {
  const stage = area.firstElementChild!;
  const mark = stage.querySelector<HTMLElement>('[data-light="mark"]')!;
  area.dataset.touch = "";
  let stop: (() => void) | undefined;

  function start() {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) {
      mark.style.opacity = "1";
      return;
    }
    const ctx = context;
    area.dataset.visible = "";
    stage.prepend(canvas);
    let layout: ReturnType<typeof measureCamera>;
    let surfaceHeight = 0;
    let resizeTimer = 0;
    let pending = 0;
    let last = -1;
    const layers = [new Image(), new Image()];

    function draw() {
      pending = 0;
      const { width, height, start, travel } = layout;
      const t = Math.max(0, Math.min(1, (scrollY - start) / travel));
      if (last === t || !width || !height || !surfaceHeight) return;
      last = t;
      const { span, dy } = layout.frame(t);
      const { size, x, y, roll, yaw, pitch, gap, twist } = camera(t);
      const side = span * size;
      const ready = layers.every(image => image.complete && image.naturalWidth);
      const failed = layers.some(image => image.complete && !image.naturalWidth);
      const fill = failed ? 1 : lightAt("mark", t);
      mark.style.opacity = String(fill);
      mark.style.transform = fill && ready
        ? `translateY(${dy}px) rotate(${-roll}rad) scale(${side / (.717 * layout.narrow)})`
        : `translateY(${dy}px)`;
      ctx.resetTransform();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const alpha = lightAt(null, t);
      if (!ready || !alpha) return;
      ctx.scale(canvas.width / width, canvas.height / surfaceHeight);
      ctx.translate(width / 2, height / 2 + dy);
      ctx.rotate(-roll);
      ctx.globalAlpha = alpha;
      // hloubku skla vykreslime ze dvou textur primo do jednoho snimku
      for (const depth of [-3.5, -1.75, 0, 1.75, 3.5]) {
        ctx.save();
        ctx.translate(side * depth * gap * Math.sin(yaw), side * depth * gap * Math.sin(pitch));
        ctx.transform(Math.cos(yaw), 0, -Math.sin(yaw) * Math.sin(pitch), Math.cos(pitch), 0, 0);
        ctx.rotate(-twist * depth / 7);
        ctx.drawImage(layers[depth === 3.5 ? 1 : 0], (-.6 - x) * side, (-.4 - y) * side, 1.2 * side, .8 * side);
        ctx.restore();
      }
    }

    function request() {
      if (!pending) pending = requestAnimationFrame(draw);
    }
    function refresh() {
      last = -1;
      request();
    }
    function resize() {
      layout = measureCamera(area, copy);
      const { width, height } = layout;
      surfaceHeight = canvas.getBoundingClientRect().height;
      if (!width || !height || !surfaceHeight) return;
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(pixelBudget / (width * surfaceHeight)));
      const pixelsX = Math.floor(width * ratio);
      const pixelsY = Math.floor(surfaceHeight * ratio);
      // i zapis stejneho rozmeru smaze obsah platna
      if (canvas.width !== pixelsX) canvas.width = pixelsX;
      if (canvas.height !== pixelsY) canvas.height = pixelsY;
      cancelAnimationFrame(pending);
      last = -1;
      draw();
    }
    function scheduleResize() {
      window.clearTimeout(resizeTimer);
      if (canvas.clientWidth !== Math.round(layout.width)) {
        resize();
        return;
      }
      // pri pohybu listy zachovame pamet platna az do ustaleni vysky
      resizeTimer = window.setTimeout(resize, 180);
    }
    function theme() {
      const mode = document.documentElement.classList.contains("dark") ? "dark" : "light";
      layers.forEach((image, index) => {
        image.onload = image.onerror = refresh;
        image.src = `/brand/glass/${mode}${index * 4}.webp`;
      });
    }
    const sizes = new ResizeObserver(scheduleResize);
    sizes.observe(copy);
    sizes.observe(stage);
    sizes.observe(canvas);
    const colors = new MutationObserver(theme);
    colors.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    theme();
    resize();
    window.addEventListener("scroll", request, { passive: true });
    return () => {
      window.removeEventListener("scroll", request);
      sizes.disconnect();
      window.clearTimeout(resizeTimer);
      colors.disconnect();
      cancelAnimationFrame(pending);
      for (const image of layers) {
        image.onload = image.onerror = null;
        image.removeAttribute("src");
      }
      canvas.width = canvas.height = 0;
      canvas.remove();
      delete area.dataset.visible;
      mark.style.removeProperty("opacity");
      mark.style.removeProperty("transform");
    };
  }

  const visibility = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      stop ??= start();
    } else {
      stop?.();
      stop = undefined;
    }
  }, { rootMargin: "160px 0px" });
  visibility.observe(area);

  // nadpis a hodiny jsou videt i po odchodu skla z obrazovky
  const scenes = area.closest("main")?.querySelectorAll("[data-scroll-scene]");
  const arrivals = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.toggleAttribute("data-away", !entry.isIntersecting);
  }, { rootMargin: "160px 0px" });
  scenes?.forEach(scene => arrivals.observe(scene));
  return () => {
    visibility.disconnect();
    arrivals.disconnect();
    scenes?.forEach(scene => scene.removeAttribute("data-away"));
    stop?.();
    mark.style.removeProperty("opacity");
    delete area.dataset.touch;
    area.style.removeProperty("--head");
  };
}
