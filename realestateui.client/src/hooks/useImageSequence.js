import { useCallback, useEffect, useRef, useState } from 'react';

function getNearestFrame(frames, requestedIndex) {
  if (frames[requestedIndex]) return frames[requestedIndex];

  for (let distance = 1; distance < frames.length; distance += 1) {
    if (frames[requestedIndex - distance]) return frames[requestedIndex - distance];
    if (frames[requestedIndex + distance]) return frames[requestedIndex + distance];
  }

  return null;
}

export function drawImageCover(context, image, width, height) {
  if (!image?.naturalWidth || !image?.naturalHeight) return;

  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = width / height;
  let drawWidth = width;
  let drawHeight = height;
  let offsetX = 0;
  let offsetY = 0;

  if (imageRatio > canvasRatio) {
    drawWidth = height * imageRatio;
    offsetX = (width - drawWidth) / 2;
  } else {
    drawHeight = width / imageRatio;
    offsetY = (height - drawHeight) / 2;
  }

  context.clearRect(0, 0, width, height);
  context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}

export default function useImageSequence({
  totalFrames = 120,
  basePath = '/seq',
  filePrefix = 'tower_',
  extension = 'webp',
  enabled = true,
}) {
  const framesRef = useRef([]);
  const [progress, setProgress] = useState(enabled ? 0 : 100);
  const [isReady, setIsReady] = useState(!enabled);
  const [hasSequence, setHasSequence] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setProgress(100);
      setIsReady(true);
      return undefined;
    }

    let cancelled = false;
    let completed = 0;
    const frames = new Array(totalFrames);

    const markComplete = () => {
      completed += 1;
      if (cancelled) return;

      setProgress(Math.round((completed / totalFrames) * 100));
      if (completed === totalFrames) {
        framesRef.current = frames;
        setHasSequence(frames.some(Boolean));
        setIsReady(true);
      }
    };

    for (let index = 0; index < totalFrames; index += 1) {
      const image = new Image();
      const frameNumber = String(index + 1).padStart(4, '0');
      image.decoding = 'async';
      image.onload = () => {
        frames[index] = image;
        markComplete();
      };
      image.onerror = markComplete;
      image.src = `${basePath}/${filePrefix}${frameNumber}.${extension}`;
    }

    return () => {
      cancelled = true;
      frames.forEach((image) => {
        if (image) {
          image.onload = null;
          image.onerror = null;
        }
      });
    };
  }, [basePath, enabled, extension, filePrefix, totalFrames]);

  const drawFrame = useCallback((context, index, width, height) => {
    const frame = getNearestFrame(framesRef.current, index);
    if (!frame) return false;
    drawImageCover(context, frame, width, height);
    return true;
  }, []);

  return { progress, isReady, hasSequence, drawFrame };
}
