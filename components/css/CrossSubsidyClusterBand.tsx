import Link from "next/link";
import { CROSS_SUBSIDY_CLUSTER_LINKS } from "@/lib/content/crossSubsidyContent";

type Props = {
  /** Path of the current page so it's omitted from the band (and link weight goes to the others). */
  currentPath: string;
  /** Optional override heading. */
  title?: string;
};

/**
 * Renders the 4 sibling links of the current CSS page as a horizontal cluster
 * band — gives every page outbound semantic links to every other page in
 * the cluster (Koray-style cluster page strategy).
 */
export function CrossSubsidyClusterBand({ currentPath, title }: Props) {
  const items = CROSS_SUBSIDY_CLUSTER_LINKS.filter((l) => l.href !== currentPath);
  return (
    <aside className="css-cluster-band" aria-labelledby="css-cluster-band-title">
      <h2 id="css-cluster-band-title" className="css-cluster-band__title">
        {title ?? "Explore the Cross Subsidy Program"}
      </h2>
      <ul className="css-cluster-band__grid">
        {items.map((l) => (
          <li key={l.href} className="css-cluster-band__item">
            <Link href={l.href} className="css-cluster-band__link">
              <span className="css-cluster-band__label">{l.label}</span>
              <span className="css-cluster-band__hint">{l.hint}</span>
              <span className="css-cluster-band__arrow" aria-hidden>
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
