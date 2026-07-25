import Link from "next/link";
import type { EncCompany } from "@/lib/data/encServices";

type Flow = "new-connection" | "change-application" | "track-application";

const HUB: Record<Flow, { href: string; label: string }> = {
  "new-connection": { href: "/new-connection", label: "new-connection process" },
  "change-application": { href: "/change-application", label: "change-application process" },
  "track-application": { href: "/track-application", label: "application-tracking process" },
};

/**
 * The block that makes a per-DISCO ENC page worth its own URL.
 *
 * The application *process* is set nationally, so restating it on all 11 companies' pages would
 * be the same document eleven times with one acronym swapped — the pattern Google's
 * scaled-content-abuse policy targets. Instead the shared process lives once on the hub page and
 * each company page leads with the facts that genuinely differ: whether the national ENC portal
 * even serves this DISCO, which portal to use if not, the helpline that answers for this
 * territory, and the real service-area geography that drives survey cost and timeline.
 */
export function EncDiscoSpecifics({ company, flow }: { company: EncCompany; flow: Flow }) {
  const supported =
    flow === "new-connection" ? company.supportsEncNewConn
      : flow === "change-application" ? company.supportsEncChange
      : company.supportsEncTrack;

  const hub = HUB[flow];

  return (
    <section className="enc-specifics" aria-labelledby={`enc-specifics-${flow}`}>
      <p className="enc-specifics__eyebrow">Specific to {company.acronym}</p>
      <h2 id={`enc-specifics-${flow}`} className="enc-specifics__title">
        What differs for {company.acronym} consumers
      </h2>

      <dl className="enc-specifics__list">
        <div className="enc-specifics__row">
          <dt>National ENC portal</dt>
          <dd>
            {supported ? (
              <>
                Serves {company.acronym}. You can complete this on{" "}
                <span className="enc-specifics__mono">enc.com.pk</span> without visiting an office.
              </>
            ) : (
              <>
                <strong>Does not serve {company.acronym} for this step.</strong>{" "}
                {company.portalNote ??
                  `${company.acronym} runs its own portal for this flow, so the national ENC forms will not find your application.`}
              </>
            )}
          </dd>
        </div>

        {company.alternatePortal ? (
          <div className="enc-specifics__row">
            <dt>Portal to use</dt>
            <dd>
              <a href={company.alternatePortal} target="_blank" rel="noopener noreferrer">
                {company.alternatePortal.replace(/^https?:\/\//, "")}
              </a>
            </dd>
          </div>
        ) : null}

        {company.helpline ? (
          <div className="enc-specifics__row">
            <dt>{company.acronym} helpline</dt>
            <dd>
              <a href={`tel:${company.helpline.replace(/\s/g, "")}`}>{company.helpline}</a>
            </dd>
          </div>
        ) : null}

        <div className="enc-specifics__row">
          <dt>Service area</dt>
          <dd>{company.regions.join(", ")}</dd>
        </div>

        <div className="enc-specifics__row">
          <dt>What that means locally</dt>
          <dd>{company.regionalNote}</dd>
        </div>
      </dl>

      <p className="enc-specifics__hub">
        The documents, fees and stage-by-stage flow are set nationally and are the same for every
        DISCO — they are written up once on the{" "}
        <Link href={hub.href}>{hub.label}</Link> page rather than repeated here.
      </p>
    </section>
  );
}
