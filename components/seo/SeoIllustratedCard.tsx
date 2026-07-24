import type { ReactNode } from "react";
import Image from "next/image";

export function SeoIllustratedCard({
  title,
  icon,
  imageSrc,
  imageAlt,
  imageRight = false,
  children,
}: {
  title: string;
  icon?: ReactNode;
  imageSrc: string;
  imageAlt: string;
  imageRight?: boolean;
  children: ReactNode;
}) {
  const media = (
    <div className="seo-tool-card-split__media">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, min(420px, 45vw)"
        className="seo-tool-card-split__img"
      />
    </div>
  );
  const body = (
    <div className="seo-tool-card-split__body">
      <div className="seo-tool-page__card-header">
        {icon ? <div className="seo-tool-page__card-icon">{icon}</div> : null}
        <h2 className="seo-tool-page__h2">{title}</h2>
      </div>
      {children}
    </div>
  );
  return (
    <article
      className={`seo-tool-card-split${imageRight ? " seo-tool-card-split--reverse" : ""}`}
    >
      {media}
      {body}
    </article>
  );
}
