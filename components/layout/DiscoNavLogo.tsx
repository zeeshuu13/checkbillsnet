/**
 * Company mark for the nav menus and drawer.
 *
 * The company's real logo, served from this origin (`/disco/<id>.png`, copied by
 * `scripts/fetch-disco-logos.mjs`) rather than hotlinked from bill.pitc.com.pk. Hotlinking reported
 * every visitor who opened the menu to a third-party server, contradicting what this site tells
 * users about its own network behaviour, and broke whenever PITC moved its asset paths.
 *
 * No longer a client component: with a local, guaranteed-present asset there is no load failure to
 * recover from, so the `useState` fallback it used to carry is gone.
 */
export function DiscoNavLogo({ id, acronym }: { id: string; acronym: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny inline SVG; the optimizer adds nothing
    <img
      src={`/disco/${id}.png`}
      alt=""
      aria-hidden="true"
      width={28}
      height={28}
      className="site-header__disco-logo-img"
      loading="lazy"
      decoding="async"
      data-acronym={acronym}
    />
  );
}
