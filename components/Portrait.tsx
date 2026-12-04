"use client";

import { useState } from "react";

/** Portrait with a WebP source, a JPG fallback, and a monogram if the image cannot load. */
export default function Portrait({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="portrait-fallback" role="img" aria-label={alt}>
        <span>ن</span>
      </div>
    );
  }
  const webp = src.replace(/\.(jpe?g|png)$/i, ".webp");
  return (
    <picture>
      {webp !== src && <source srcSet={webp} type="image/webp" />}
      <img src={src} alt={alt} width={488} height={592} fetchPriority="high" onError={() => setFailed(true)} />
    </picture>
  );
}
