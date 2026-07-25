import type { Disco } from "@/lib/data/discos";
import { IconCalendar } from "@/components/icons/SvgIcon";
import { SEO_TOOL_SECTION_IMAGES } from "@/lib/content/seoToolImages";
import { SeoIllustratedCard } from "./SeoIllustratedCard";

/**
 * Visible SEO copy: month + company queries (Jan–Dec) without keyword stuffing.
 */
export function DiscoMonthlyBillSeoSection({ disco }: { disco: Disco }) {
  const a = disco.acronym.toLowerCase();

  return (
    <SeoIllustratedCard
      title={`${disco.acronym} bill check by month (January–December)`}
      icon={<IconCalendar size={20} />}
      imageSrc={SEO_TOOL_SECTION_IMAGES.monthly}
      imageAlt={`Calendar and billing months for ${disco.acronym} electricity bills`}
      imageRight
    >
      <p className="seo-tool-page__p">
        Many consumers search for a <strong>specific month</strong>—for example an{" "}
        <strong>{a} March bill</strong>, <strong>{a} April bill check</strong>, or an{" "}
        <strong>{a} October bill</strong>—before paying or filing expenses. Your printed statement
        shows the <strong>billing month</strong> (whether that is February, June, September, or
        December); the duplicate you open here matches that same cycle from the official portal when
        you enter your <strong>reference number</strong>.
      </p>
      <p className="seo-tool-page__p">
        You do not need to type “March” or “Oct” into our form: the PITC system returns the{" "}
        <strong>current bill</strong> tied to your meter. That covers common queries like{" "}
        <strong>{a} jan bill</strong>, <strong>{a} sep bill</strong>,{" "}
        <strong>{a} nov bill check</strong>, or <strong>{a} december bill</strong>—one reference
        number is enough for <strong>{a} bill check</strong> any time of year.
      </p>
      <p className="seo-tool-page__p">
        If an older cycle is missing online, keep your last physical copy and confirm the{" "}
        <strong>issue date</strong> and <strong>billing month</strong> line; for account-specific
        history or corrections, contact {disco.acronym} through the channels printed on your bill.
      </p>
    </SeoIllustratedCard>
  );
}
