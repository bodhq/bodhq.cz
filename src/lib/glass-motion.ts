function ease(from: number, to: number, value: number) {
  const x = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return x ** 3 * (10 + x * (6 * x - 15));
}

// prevod kamery z glass-shader na samostatne roviny pro kompozitor
function camera(offset: number) {
  const t = .073 + .24 * offset + .42 * offset ** 2;
  const phase = t * 2 * Math.PI;
  const open = ease(.03, .52, t);
  const tilt = 1 - ease(.485, .647, t);
  const slide = .5 - .5 * Math.cos(phase - .85);
  const zoom = .717 * Math.exp(1.63 * (1 - ease(0, .489, t)));
  const intro = ease(0, .52, offset);
  const blend = (from: number, to: number) => from + (to - from) * intro;
  return {
    offset,
    x: blend(.082, (.073 + .087 * Math.sin(phase + .431)) * (1 - open)),
    y: blend(-.04, (.071 + .058 * Math.sin(phase - .85)) * (1 - open)),
    yaw: blend(.682, (.89 * (1 - open) - .175 * Math.sin(phase) * open) * tilt),
    pitch: blend(.135, (-.39 * (1 - open) - .12 * Math.sin(phase + .24) * open) * tilt),
    roll: blend(-.265, -.68 * (1 - open) + .13 * Math.sin(phase - .3) * tilt),
    size: blend(4.08, zoom + .058 * (1 - ease(.41, .656, t))),
    gap: blend(.029, (.027 + .011 * slide) * tilt),
    twist: .026 * Math.sin(phase) * open * tilt,
  };
}

function lightAt(surface: string | null, t: number) {
  // sirsi prechod udrzi mezisnimky i pri rychlem tahu
  const fill = Math.max(0, Math.min(1, (t - .63) / .33));
  switch (surface) {
    case "mark":
      return fill * fill * (3 - 2 * fill);
    case "reflection":
      return ease(.16, .5, t) * (1 - ease(.57, .81, t));
    default:
      return 1 - ease(.68, .94, t);
  }
}

function measureCamera(area: HTMLElement, copy: Element) {
  const { width, height } = area.firstElementChild!.getBoundingClientRect();
  const copyHeight = copy.getBoundingClientRect().height;
  const bounds = area.getBoundingClientRect();
  const top = bounds.top + scrollY;
  const distance = top + bounds.height - height;
  const start = Math.min(distance - 1, Math.max(0, (top + copyHeight - .46 * distance) / .54));
  const travel = distance - start;
  area.style.setProperty("--head", `${top - start}px`);
  const wide = Math.max(.78 * width, .8 * height);
  const narrow = Math.min(1.08 * width, 1.24 * height);
  const peak = .345 + .061 * ease(.55, 1.35, width / height);

  function frame(offset: number) {
    const span = wide + (narrow - wide) * ease(.25, .72, offset);
    const pinned = Math.max(0, start + travel * offset - top);
    const follow = pinned * (1 - ease(0, .31, offset)) * (1 - ease(.42, .54, copyHeight / height));
    const intro = peak * span + copyHeight - .436 * height - follow;
    const dy = intro * (1 - ease(.125, .57, offset));
    return { span, dy };
  }
  return { start, travel, narrow, frame };
}

export function mountArtwork(area: HTMLElement, copy: Element) {
  area.dataset.artwork = "";
  const stage = area.firstElementChild!;
  const native =
    CSS.supports("animation-timeline: view()") && CSS.supports("animation-range: contain");
  const layers = Array.from(stage.children);
  const animations = layers.map(layer => layer.getAnimations()[0]);
  const active = animations.filter(Boolean);
  const poses = Array.from({ length: 49 }, (_, i) => camera(i / 48));
  let start = 0;
  let travel = 1;
  let last = -1;

  function scroll() {
    const position = Math.min(1, Math.max(0, (scrollY - start) / travel));
    if (last === position) return;
    last = position;
    for (const animation of active) animation.currentTime = position * 1000;
  }

  function resize() {
    const layout = measureCamera(area, copy);
    start = layout.start;
    travel = layout.travel;
    const { narrow } = layout;
    const motion = poses.map(({ offset, size, x, y, yaw, roll, pitch, gap, twist }) => {
      const { span, dy } = layout.frame(offset);
      const view = `translateY(${dy}px) scale(${size * span / narrow}) perspective(${narrow / .23}px) ` +
        `rotateZ(${-roll}rad) rotateY(${yaw}rad) rotateX(${-pitch}rad) `;
      return { offset, view, gap, twist, x, y };
    });

    layers.forEach((layer, i) => {
      const effect = animations[i]?.effect;
      if (!(effect instanceof KeyframeEffect)) return;
      const surface = layer.getAttribute("data-light");
      const depth = surface ? 3.5 : i - 3.5;
      effect.setKeyframes(motion.map(({ offset, view, gap, twist, x, y }) => {
        const transform = view + `translate3d(${-x * narrow}px,${-y * narrow}px,${depth * gap * narrow}px) ` +
          `rotateZ(${-twist * depth / 7}rad)`;
        const opacity = lightAt(surface, offset);
        return { offset, transform, opacity };
      }));
    });
    if (!native) scroll();
  }

  // pri pohybu listy safari nemenime klicove snimky v kazdem kroku
  let timer = 0;
  let width = area.clientWidth;
  function scheduleResize() {
    window.clearTimeout(timer);
    if (area.clientWidth !== width) {
      width = area.clientWidth;
      resize();
    } else {
      timer = window.setTimeout(resize, 180);
    }
  }
  resize();
  const layout = new ResizeObserver(scheduleResize);
  layout.observe(copy);
  layout.observe(area);
  if (!native) window.addEventListener("scroll", scroll, { passive: true });
  return () => {
    window.removeEventListener("scroll", scroll);
    window.clearTimeout(timer);
    layout.disconnect();
    delete area.dataset.artwork;
    area.style.removeProperty("--head");
  };
}
