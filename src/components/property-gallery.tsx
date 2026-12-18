"use client";

import { useState } from "react";
import { SiteImage } from "@/components/site-image";

export function PropertyGallery({
  images,
  position,
}: {
  images: { src: string; alt: string; roomLabel?: string }[];
  position?: string;
}) {
  const [i, setI] = useState(0);
  const n = images.length;
  const go = (d: number) => setI((c) => (c + d + n) % n);
  if (n === 0) return null;
  const caption = images[i].roomLabel;
  return (
    <div
      className="pg"
      tabIndex={0}
      role="group"
      aria-label="Photo gallery"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        else if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="pg-main">
        <SiteImage
          style={{ objectPosition: position }}
          key={images[i].src}
          src={images[i].src}
          alt={images[i].alt}
          sizes="(max-width: 1180px) 100vw, 1100px"
          priority={i === 0}
        />
        {(n > 1 || caption) && (
          <span className="pg-cap" aria-live="polite">
            {caption}
            {n > 1 && (
              <b>
                {i + 1} / {n}
              </b>
            )}
          </span>
        )}
        {n > 1 && (
          <>
            <button className="pg-arrow prev" aria-label="Previous photo" onClick={() => go(-1)}>
              ‹
            </button>
            <button className="pg-arrow next" aria-label="Next photo" onClick={() => go(1)}>
              ›
            </button>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="pg-thumbs">
          {images.map((im, k) => (
            <button
              key={im.src}
              className={k === i ? "on" : ""}
              aria-label={`Show photo ${k + 1}${im.roomLabel ? `, ${im.roomLabel}` : ""}`}
              aria-current={k === i}
              onClick={() => setI(k)}
            >
              <SiteImage src={im.src} alt="" sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
