"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * A step-by-step bill infographic that opens full-size in a lightbox on click/tap — these
 * images are dense with small print, so a fixed 700px inline width isn't always readable.
 */
export function ZoomableInfographic({
  src,
  alt,
  width,
  height,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="disco-howtoread__zoom-trigger"
        onClick={() => setOpen(true)}
        aria-label={`Open larger view: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={className}
          sizes="(max-width: 700px) 100vw, 700px"
        />
        <span className="disco-howtoread__zoom-hint" aria-hidden="true">
          Tap to zoom
        </span>
      </button>

      {open ? (
        <div
          className="disco-howtoread__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            className="disco-howtoread__lightbox-close"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            &times;
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element -- full-res view, next/image sizing doesn't apply in a scrollable lightbox */}
          <img
            src={src}
            alt={alt}
            className="disco-howtoread__lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  );
}
