import Image from "next/image";

/**
 * Company mark for the nav menus and drawer.
 *
 * The company's real logo, served from this origin (`/disco/<id>.png`, copied by
 * `scripts/fetch-disco-logos.mjs`) rather than hotlinked from bill.pitc.com.pk. Hotlinking reported
 * every visitor who opened the menu to a third-party server, contradicting what this site tells
 * users about its own network behaviour, and broke whenever PITC moved its asset paths.
 *
 * Rendered through next/image. An earlier version used a raw <img> on the reasoning that these are
 * "tiny local PNGs the optimizer adds nothing to" — that was wrong: the sources are 128x128 (~10 KB
 * each) and every consumer renders them between 20px and 30px, so the browser downloaded roughly
 * ten times the bytes it could use. Lighthouse measured ~96 KiB of waste on the home page alone.
 */
export function DiscoNavLogo({ id, acronym }: { id: string; acronym: string }) {
  return (
    <Image
      src={`/disco/${id}.png`}
      alt=""
      aria-hidden="true"
      width={28}
      height={28}
      className="site-header__disco-logo-img"
      loading="lazy"
      data-acronym={acronym}
    />
  );
}
