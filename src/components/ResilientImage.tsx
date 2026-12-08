import React, { useEffect, useState } from 'react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  maxRetries?: number;
}

/** Image element that silently retries transient mobile network drops cleanly. */
export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  maxRetries = 3,
  onError,
  ...rest
}) => {
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setAttempt(0);
  }, [src]);

  const resolvedSrc =
    attempt > 0 && src
      ? `${src}${src.includes('?') ? '&' : '?'}r=${attempt}`
      : src;

  const handleError: React.ReactEventHandler<HTMLImageElement> = (e) => {
    if (attempt < maxRetries && src) {
      const delay = 650 * Math.pow(2, attempt);
      window.setTimeout(() => {
        setAttempt((prev) => (prev < maxRetries ? prev + 1 : prev));
      }, delay);
      return;
    }
    onError?.(e);
  };

  return <img src={resolvedSrc} onError={handleError} {...rest} />;
};
