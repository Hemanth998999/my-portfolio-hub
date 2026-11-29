import { useEffect, useRef } from "react";

const MemoryGridCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rootStyles = getComputedStyle(document.documentElement);
    const blue = rootStyles.getPropertyValue("--cell-blue").trim();
    const violet = rootStyles.getPropertyValue("--cell-violet").trim();
    const amber = rootStyles.getPropertyValue("--cell-amber").trim();
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let startedAt = performance.now();

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.max(1, Math.round(width * pixelRatio));
      canvas.height = Math.max(1, Math.round(height * pixelRatio));
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw(performance.now());
    };

    const draw = (now: number) => {
      context.clearRect(0, 0, width, height);
      const elapsed = reducedMotion.matches ? 0 : (now - startedAt) / 1000;
      const cell = 38;
      const columns = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const wave = Math.sin(column * 0.38 + row * 0.26 - elapsed * 1.2);
          const secondaryWave = Math.sin(column * 0.19 - row * 0.36 + elapsed * 0.7);
          const energy = Math.max(0, (wave + secondaryWave - 0.52) / 1.48);
          if (energy < 0.035) continue;

          const palette = (column + row) % 3 === 0 ? blue : (column + row) % 3 === 1 ? violet : amber;
          context.fillStyle = `hsla(${palette} / ${energy * 0.34})`;
          context.fillRect(column * cell + 2, row * cell + 2, 2, 2);
        }
      }

      const line = context.createLinearGradient(0, 0, width, 0);
      line.addColorStop(0, `hsla(${blue} / 0)`);
      line.addColorStop(0.25, `hsla(${blue} / 0.52)`);
      line.addColorStop(0.58, `hsla(${violet} / 0.42)`);
      line.addColorStop(0.82, `hsla(${amber} / 0.34)`);
      line.addColorStop(1, `hsla(${amber} / 0)`);
      context.beginPath();
      for (let x = 0; x <= width; x += 8) {
        const y = height * 0.73 + Math.sin(x * 0.007 - elapsed * 0.85) * 15 + Math.sin(x * 0.014 + elapsed * 0.42) * 5;
        if (x === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = line;
      context.lineWidth = 1;
      context.stroke();

      if (visible && !reducedMotion.matches) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (visible && !reducedMotion.matches && frame === 0) {
        startedAt = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
    const stop = () => {
      if (frame !== 0) cancelAnimationFrame(frame);
      frame = 0;
    };
    const visibilityObserver = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(([entry]) => {
          visible = entry?.isIntersecting ?? false;
          if (visible) start();
          else stop();
        }, { threshold: 0.01 });

    resize();
    visibilityObserver?.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    const onMotionChange = () => {
      stop();
      draw(performance.now());
      start();
    };
    reducedMotion.addEventListener("change", onMotionChange);
    start();

    return () => {
      stop();
      visibilityObserver?.disconnect();
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
};

export default MemoryGridCanvas;