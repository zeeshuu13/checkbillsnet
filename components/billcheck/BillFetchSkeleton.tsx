/**
 * Streaming placeholder for the bill-result route.
 *
 * That route is `force-dynamic` with `maxDuration = 100` because it performs the PITC
 * triple-fetch (session → POST → redirect) against a server in Pakistan. Without a
 * `loading.tsx` boundary the browser held the previous page — or a blank document — for
 * the whole round trip with no signal that anything was happening, which reads as a
 * broken link on a slow mobile connection.
 *
 * The shape deliberately mirrors `BillReadyPanel` so the real panel replaces it in place
 * rather than shifting layout when the fetch resolves (CLS).
 */
export function BillFetchSkeleton() {
  return (
    <article className="bill-ready bill-skeleton" aria-busy="true" aria-live="polite">
      <p className="visually-hidden">Fetching your bill from the official PITC portal…</p>

      <div className="bill-ready__card">
        <div className="bill-ready__head">
          <span className="sk sk--logo" aria-hidden />
          <div className="bill-ready__head-text" style={{ flex: 1 }}>
            <span className="sk sk--line" style={{ width: "6.5rem", height: ".7rem" }} aria-hidden />
            <span className="sk sk--line" style={{ width: "min(100%, 19rem)", height: "1.5rem", marginTop: ".55rem" }} aria-hidden />
            <span className="sk sk--line" style={{ width: "min(100%, 26rem)", height: ".8rem", marginTop: ".6rem" }} aria-hidden />
          </div>
        </div>

        <div className="bill-skeleton__ref">
          <span className="sk sk--line" style={{ width: "7rem", height: ".7rem" }} aria-hidden />
          <span className="sk sk--line" style={{ width: "11rem", height: "1.1rem", marginTop: ".4rem" }} aria-hidden />
        </div>

        <span className="sk sk--cta" aria-hidden />

        <p className="bill-skeleton__status">
          <span className="bill-skeleton__spinner" aria-hidden />
          Opening a fresh session on the official PITC portal — this can take a few seconds.
        </p>
      </div>
    </article>
  );
}
