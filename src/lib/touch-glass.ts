import { mountArtwork } from "./glass-motion";

export function mountTouchGlass(area: HTMLElement, copy: Element) {
  area.dataset.touch = "";
  let stop: (() => void) | undefined;

  // pri rychlem navratu pripravime vrstvy pred vstupem do zaberu
  const visibility = new IntersectionObserver(entries => {
    if (entries[entries.length - 1].isIntersecting) {
      stop ??= mountArtwork(area, copy);
    } else {
      stop?.();
      stop = undefined;
    }
  }, { rootMargin: "480px 0px" });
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
    delete area.dataset.touch;
    area.style.removeProperty("--head");
  };
}
