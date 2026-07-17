import { useEffect, useRef, RefObject } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";

const totalFrames = 151;
let globalImagesCache: HTMLImageElement[] = [];
let isPreloadComplete = false;

interface ScrollAnimationBackgroundProps {
  containerRef?: RefObject<HTMLDivElement | null>;
  opacity?: number;
}

export default function ScrollAnimationBackground({ 
  containerRef, 
  opacity = 0.4 
}: ScrollAnimationBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const { scrollYProgress } = useScroll(containerRef ? { container: containerRef } : {});

  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    // Helper to draw image covering the viewport (aspect fill)
    const drawImageProp = (
      ctx: CanvasRenderingContext2D,
      img: HTMLImageElement,
      x: number,
      y: number,
      w: number,
      h: number,
      offsetX = 0.5,
      offsetY = 0.5
    ) => {
      const iw = img.width;
      const ih = img.height;
      const r = Math.min(w / iw, h / ih);
      let nw = iw * r;
      let nh = ih * r;
      let cx, cy, cw, ch, ar = 1;

      if (nw < w) ar = w / nw;
      if (Math.abs(ar - 1) < 1e-14 && nh < h) ar = h / nh;
      nw *= ar;
      nh *= ar;

      cw = iw / (nw / w);
      ch = ih / (nh / h);

      cx = (iw - cw) * offsetX;
      cy = (ih - ch) * offsetY;

      if (cx < 0) cx = 0;
      if (cy < 0) cy = 0;
      if (cw > iw) cw = iw;
      if (ch > ih) ch = ih;

      ctx.drawImage(img, cx, cy, cw, ch, x, y, w, h);
    };

    const drawFrame = (frameIndex: number) => {
      const img = imagesRef.current[frameIndex];
      if (!img || !img.complete) return;
      if (frameIndex === lastDrawnFrameRef.current) return;

      context.clearRect(0, 0, canvas.width, canvas.height);
      const dpr = window.devicePixelRatio || 1;
      drawImageProp(
        context,
        img,
        0,
        0,
        canvas.width / dpr,
        canvas.height / dpr
      );
      lastDrawnFrameRef.current = frameIndex;
    };

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      context.scale(dpr, dpr);
      
      // Force redraw
      lastDrawnFrameRef.current = -1;
      drawFrame(Math.round(currentFrameRef.current));
    };

    // Load or reuse cache
    if (isPreloadComplete && globalImagesCache.length === totalFrames) {
      imagesRef.current = globalImagesCache;
      resizeCanvas();
      drawFrame(0);
    } else {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 0; i < totalFrames; i++) {
        const img = new Image();
        const frameNum = String(i).padStart(3, "0");
        img.src = `/Bg run video/frame_${frameNum}_delay-0.066s.png`;
        img.onload = () => {
          loadedCount++;
          if (loadedCount === totalFrames) {
            globalImagesCache = loadedImages;
            isPreloadComplete = true;
            imagesRef.current = loadedImages;
            resizeCanvas();
            drawFrame(0);
          }
        };
        img.onerror = () => {
          loadedCount++;
          console.warn(`Failed to preload background frame ${i}`);
        };
        loadedImages.push(img);
      }
    }

    window.addEventListener("resize", resizeCanvas);

    // Smooth Lerping animation loop
    let animationFrameId: number;
    const update = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.08; // Adjust lerp constant for speed
        drawFrame(Math.round(currentFrameRef.current));
      } else if (Math.round(currentFrameRef.current) !== lastDrawnFrameRef.current) {
        currentFrameRef.current = targetFrameRef.current;
        drawFrame(Math.round(currentFrameRef.current));
      }
      animationFrameId = requestAnimationFrame(update);
    };
    update();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Sync motion scroll state with the target frame
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    targetFrameRef.current = Math.min(totalFrames - 1, Math.floor(latest * totalFrames));
  });

  return (
    <div 
      style={{ opacity }} 
      className="fixed inset-0 w-full h-full pointer-events-none z-0 mix-blend-screen"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
