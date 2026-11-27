import { useEffect, useRef } from 'react';

export default function PixelatedImage({ src, alt, grobheit = 10, width = 400 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const img = new Image();
    // Needed if loading images from external URLs (like Unsplash)
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      // Calculate height proportionally based on desired width
      const aspectRatio = img.height / img.width;
      const height = Math.round(width * aspectRatio);

      canvas.width = width;
      canvas.height = height;

      // Ensure grobheit is at least 1 (1 = original sharp image)
      const pixelSize = Math.max(1, Number(grobheit));

      if (pixelSize === 1) {
        ctx.drawImage(img, 0, 0, width, height);
        return;
      }

      // 1. Calculate the tiny dimensions
      const tinyWidth = Math.max(1, Math.floor(width / pixelSize));
      const tinyHeight = Math.max(1, Math.floor(height / pixelSize));

      // 2. Turn off smoothing so pixels stay sharp and blocky
      ctx.imageSmoothingEnabled = false;

      // 3. Draw image tiny in the top-left corner
      ctx.drawImage(img, 0, 0, tinyWidth, tinyHeight);

      // 4. Stretch the tiny image back over the entire canvas
      ctx.drawImage(
        canvas,
        0, 0, tinyWidth, tinyHeight,
        0, 0, width, height
      );
    };
  }, [src, grobheit, width]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={alt}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      }}
    />
  );
}
