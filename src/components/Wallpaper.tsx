import React, { useEffect, useRef } from 'react';
import { createScene, DRAWINGS_PER_SECOND, Scene, STILL_SECONDS } from './wallpaperScene';

/**
 * Animated backdrop for a full-height page. Fills its nearest positioned parent
 * and sits behind the content; it is decorative and never takes clicks.
 * People who prefer reduced motion get one still drawing.
 */
const Wallpaper: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const art = new Image();
    let scene: Scene | null = null;
    let request = 0;
    let startedAt = 0;
    let lastDrawing = -1;
    let disposed = false;

    const tick = (now: number) => {
      startedAt = startedAt || now;
      const drawing = Math.floor(((now - startedAt) / 1000) * DRAWINGS_PER_SECOND);
      if (drawing !== lastDrawing) {
        lastDrawing = drawing;
        scene?.draw(drawing / DRAWINGS_PER_SECOND);
      }
      request = requestAnimationFrame(tick);
    };

    const play = () => {
      cancelAnimationFrame(request);
      if (!scene) return;
      if (reducedMotion.matches) {
        scene.draw(STILL_SECONDS);
      } else {
        lastDrawing = -1;
        request = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (disposed || !art.naturalWidth || !width || !height) return;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      scene = createScene(ctx, art, width, height, pixelRatio);
      play();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    art.onload = resize;
    art.src = `${process.env.PUBLIC_URL}/landscape.png`;
    // Canvas text does not trigger a web font download or redraw by itself.
    document.fonts?.load("italic 900 100px Archivo").then(resize, () => undefined);
    reducedMotion.addEventListener?.('change', play);

    return () => {
      disposed = true;
      cancelAnimationFrame(request);
      observer.disconnect();
      art.onload = null;
      reducedMotion.removeEventListener?.('change', play);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full select-none"
    />
  );
};

export default Wallpaper;
