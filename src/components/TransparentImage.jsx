import React, { useEffect, useRef, useState } from 'react';

/**
 * TransparentImage component loads an image, renders it to an offscreen canvas,
 * and dynamically removes white/light backgrounds (chroma-keying white pixels to transparent)
 * to allow images to blend seamlessly into our premium dark theme.
 */
export default function TransparentImage({ src, alt, className, style, tolerance = 35 }) {
  const [processedSrc, setProcessedSrc] = useState(src);

  useEffect(() => {
    if (!src) return;

    // Create an image object
    const img = new Image();
    img.crossOrigin = 'anonymous'; // Set CORS policy to prevent canvas staining
    img.src = src;

    img.onload = () => {
      // Create offscreen canvas
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setProcessedSrc(src);
        return;
      }

      // Draw original image onto canvas
      ctx.drawImage(img, 0, 0);

      try {
        // Retrieve image pixel buffer
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;

        // Threshold definition (RGB values above this are considered background)
        const threshold = 255 - tolerance;

        // Iterate through pixel array (r, g, b, a)
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];

          // If the pixel is close to white (high RGB) and is not already transparent
          if (r > threshold && g > threshold && b > threshold && a > 0) {
            // Compute average intensity to smooth transition edges
            const avg = (r + g + b) / 3;
            const diff = avg - threshold;
            const range = 255 - threshold;
            
            // Generate linear transparency blend factor
            const factor = Math.max(0, 1 - (diff / range));
            
            // Set new alpha channel
            data[i + 3] = Math.min(data[i + 3], Math.round(a * factor));
          }
        }

        // Put the modified pixels back onto canvas
        ctx.putImageData(imgData, 0, 0);
        
        // Output new source image as data URL
        setProcessedSrc(canvas.toDataURL('image/png'));
      } catch (error) {
        console.warn('Canvas pixel processing fell back to original image:', error);
        setProcessedSrc(src);
      }
    };

    img.onerror = () => {
      setProcessedSrc(src);
    };
  }, [src, tolerance]);

  return (
    <img 
      src={processedSrc} 
      alt={alt} 
      className={className} 
      style={style} 
      loading="lazy" 
    />
  );
}
