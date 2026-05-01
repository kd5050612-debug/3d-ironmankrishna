import React, { useRef, useEffect, useState } from 'react';
import { useMotionValueEvent, MotionValue } from 'framer-motion';

interface Props {
  progress: MotionValue<number>;
  folder: string;
  totalFrames: number;
}

const ImageSequence = ({ progress, folder, totalFrames }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      // Format number to be 3 digits, e.g., 001, 010, 100
      const frameNum = i.toString().padStart(3, '0');
      img.src = `/${folder}/ezgif-frame-${frameNum}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, [folder, totalFrames]);

  useEffect(() => {
    if (!loaded || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw first frame
    const firstImg = images[0];
    canvas.width = firstImg.width;
    canvas.height = firstImg.height;
    ctx.drawImage(firstImg, 0, 0);
  }, [loaded]);

  useMotionValueEvent(progress, "change", (latest) => {
    if (!loaded || !canvasRef.current || images.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Calculate frame index based on progress (0 to 1)
    const frameIndex = Math.min(
      totalFrames - 1,
      Math.max(0, Math.floor(latest * totalFrames))
    );

    const img = images[frameIndex];
    if (img) {
      // Clear and draw
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
  });

  return (
    <div className="relative h-full w-full bg-iron-black flex justify-center items-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover opacity-80 mix-blend-screen"
        style={{ minHeight: '100vh' }}
      />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center text-iron-blue font-orbitron animate-pulse">
          Loading Systems...
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-iron-black via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-iron-black/50 via-transparent to-transparent" />
    </div>
  );
};

export default ImageSequence;
