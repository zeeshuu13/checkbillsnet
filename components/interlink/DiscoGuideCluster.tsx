import Link from "next/link";
import type { Disco } from "@/lib/data/discos";
import { billCheckLandingPath } from "@/lib/seo/billCheck";

/**
 * Hub-to-cluster links for a DISCO landing page.
 *
 * Each DISCO has three guide sub-pages — how to read the bill, how to find the reference
 * number, and the load-shedding schedule — but the landing page linked to none of them.
 * Their only inbound links came from the home page and /sitemap, which left the deepest,
 * most specific pages in the cluster with the least internal link equity and no path from
 * the page a visitor actually lands on after searching "<DISCO> bill".
 *
 * The anchors name the task rather than repeating the DISCO acronym three times, so the
 * link text stays descriptive instead of reading as keyword repetition.
 */
export function DiscoGuideCluster({ disco }: { disco: Disco }) {
  const base = billCheckLandingPath(disco.id);

  const guides = [
    {
      href: `${base}/how-to-find-reference-number`,
      title: "Find your reference number",
      blurb: `Where the 10–14 digit number sits on a printed ${disco.acronym} bill, and how it differs from the consumer ID.`,
    },
    {
      href: `${base}/how-to-read`,
      title: "Read your bill line by line",
      blurb: "What each field means — units, tariff slab, FPA, taxes, arrears and the two payable amounts.",
    },
    {
      href: `${base}/load-shedding`,
      title: "Load shedding schedule",
      blurb: `How ${disco.acronym} publishes outage timings by feeder, and how to report an unplanned cut.`,
    },
    {
      href: `/discos/${disco.id}`,
      title: `Everything else for ${disco.acronym}`,
      blurb: "Complaints, offices, new connections, and every other resource, on one page.",
    },
  ];

  return (
    <section className="disco-cluster" aria-labelledby="disco-cluster-title">
      <h2 id="disco-cluster-title" className="disco-cluster__title">
        {disco.acronym} bill guides
      </h2>
      <p className="disco-cluster__lead">
        Three short explainers for the questions that come up once the bill is open.
      </p>
      <div className="disco-cluster__grid">
        {guides.map((g) => (
          <Link key={g.href} href={g.href} className="disco-cluster__card">
            <span className="disco-cluster__card-title">{g.title}</span>
            <span className="disco-cluster__card-blurb">{g.blurb}</span>
            <span className="disco-cluster__card-cue" aria-hidden="true">
              Read →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
