type Scene = {
  /** Arma la escena para el tamaño actual. */
  build: (width: number, height: number) => void;
  /** `elapsed` cuenta desde que se vio por primera vez; `now` es 0 si se pidió menos movimiento. */
  draw: (ctx: CanvasRenderingContext2D, elapsed: number, now: number) => void;
  /** Cuánto del canvas tiene que verse para que empiece. */
  threshold?: number;
};

/** Dibuja solo mientras el canvas está en pantalla y se rearma si cambia de tamaño. */
export function animateCanvas(canvas: HTMLCanvasElement, { build, draw, threshold = 0 }: Scene) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let frame = 0;
  let firstSeen = 0;
  let visible = false;

  const render = (now: number) => {
    ctx.clearRect(0, 0, width, height);
    if (still) draw(ctx, 1e6, 0);
    else if (firstSeen) draw(ctx, now - firstSeen, now);
  };
  const loop = (now: number) => {
    render(now);
    frame = requestAnimationFrame(loop);
  };
  const setup = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    build(width, height);
    render(performance.now());
  };

  const resize = new ResizeObserver(setup);
  resize.observe(canvas);
  let active = true;
  document.fonts.ready.then(() => active && setup());

  const view = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !firstSeen && entry.intersectionRatio >= threshold) firstSeen = performance.now();
      if (still || entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      if (visible) frame = requestAnimationFrame(loop);
      else cancelAnimationFrame(frame);
    },
    { threshold: [0, threshold] },
  );
  view.observe(canvas);

  return () => {
    active = false;
    cancelAnimationFrame(frame);
    resize.disconnect();
    view.disconnect();
  };
}
