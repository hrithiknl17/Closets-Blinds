"use client";

import { useState, useEffect } from 'react';

export const useImagePreloader = (basePath: string, totalFrames: number, prefix: string = '', padding: number = 4, extension: string = 'jpg') => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadedImages, setLoadedImages] = useState<HTMLImageElement[]>([]);

  useEffect(() => {
    let images: HTMLImageElement[] = [];
    let isMounted = true;

    const preloadImages = async () => {
      const promises = [];
      for (let i = 1; i <= totalFrames; i++) {
        const promise = new Promise<HTMLImageElement>((resolve) => {
          const img = new Image();
          const frameNumber = i.toString().padStart(padding, '0');
          img.src = `${basePath}${prefix}${frameNumber}.${extension}`;
          img.onload = () => {
            resolve(img);
          };
          img.onerror = () => {
            console.error(`Failed to load image: ${img.src}`);
            resolve(img);
          };
          images[i - 1] = img;
        });
        promises.push(promise);
      }

      await Promise.all(promises);
      if (isMounted) {
        setLoadedImages(images);
        setIsLoading(false);
      }
    };

    preloadImages();

    return () => {
      isMounted = false;
      images = [];
    };
  }, [basePath, totalFrames, extension]);

  return { isLoading, loadedImages };
};
