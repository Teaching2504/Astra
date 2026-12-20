const MIN_SHOW = 700;
const MAX_WAIT = 4000;

export default function hidePreloader() {
  const el = document.getElementById("preloader");
  if (!el) return;

  const started = performance.now();
  const loaded = new Promise((resolve) => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", resolve, { once: true });
  });
  const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT));

  Promise.race([Promise.all([loaded, fonts]), timeout]).then(() => {
    const wait = Math.max(0, MIN_SHOW - (performance.now() - started));
    setTimeout(() => {
      el.classList.add("done");
      el.addEventListener("transitionend", () => el.remove(), { once: true });
      setTimeout(() => el.remove(), 1000);
    }, wait);
  });
}
