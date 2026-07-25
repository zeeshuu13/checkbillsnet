"use client";

import { useEffect, useState } from "react";
import {
  IconAlert,
  IconBell,
  IconBellOff,
  IconCheckCircle,
} from "@/components/icons/SvgIcon";
import {
  checkSiteUpdate,
  getPermissionState,
  maybeRemindAboutBills,
  readPrefs,
  requestPermission,
  writePrefs,
  type NotifyPrefs,
  type PermissionState,
} from "@/lib/notifications";
import { getReferenceHistory } from "@/lib/referenceHistory";

/**
 * Notification opt-in.
 *
 * Renders nothing until mounted so the server and first client paint agree — permission state is
 * only knowable in the browser, and rendering a guess causes a hydration mismatch.
 */
export function NotifyOptIn({
  buildId,
  updateNote,
  compact = false,
}: {
  buildId: string;
  updateNote: string;
  compact?: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  const [permission, setPermission] = useState<PermissionState>("unsupported");
  const [prefs, setPrefs] = useState<NotifyPrefs>({ billReminders: true, siteUpdates: true });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setMounted(true);
    setPermission(getPermissionState());
    setPrefs(readPrefs());
  }, []);

  /* Once permission is granted, both channels get a chance to fire on this visit. */
  useEffect(() => {
    if (permission !== "granted") return;
    void checkSiteUpdate(buildId, updateNote);
    void maybeRemindAboutBills(getReferenceHistory().length, Date.now());
  }, [permission, buildId, updateNote]);

  if (!mounted || permission === "unsupported") return null;

  const enable = async () => {
    setBusy(true);
    const next = await requestPermission();
    setPermission(next);
    if (next === "granted") writePrefs(prefs);
    setBusy(false);
  };

  const toggle = (key: keyof NotifyPrefs) => {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    writePrefs(next);
  };

  if (permission === "denied") {
    return (
      <div className={`notify${compact ? " notify--compact" : ""}`}>
        <p className="notify__head">
          <IconBellOff size={17} aria-hidden /> Notifications blocked
        </p>
        <p className="notify__text">
          Your browser is refusing notifications for this site. If you want them, re-enable them
          from the padlock icon in the address bar — the page cannot ask again on its own.
        </p>
      </div>
    );
  }

  if (permission === "granted") {
    return (
      <div className={`notify notify--on${compact ? " notify--compact" : ""}`}>
        <p className="notify__head">
          <IconCheckCircle size={17} aria-hidden /> Notifications on
        </p>
        <ul className="notify__opts">
          <li>
            <label className="notify__opt">
              <input
                type="checkbox"
                checked={prefs.billReminders}
                onChange={() => toggle("billReminders")}
              />
              <span>
                <strong>Billing reminders</strong>
                <em>Around a month after your last lookup, when a new bill is likely up.</em>
              </span>
            </label>
          </li>
          <li>
            <label className="notify__opt">
              <input
                type="checkbox"
                checked={prefs.siteUpdates}
                onChange={() => toggle("siteUpdates")}
              />
              <span>
                <strong>Site changes</strong>
                <em>When a tool, tariff page or guide here is added or reworked.</em>
              </span>
            </label>
          </li>
        </ul>
        <p className="notify__note">
          <IconAlert size={14} aria-hidden />
          These fire while your browser is running. We do not hold your reference numbers on a
          server, so nothing can be pushed to a closed device.
        </p>
      </div>
    );
  }

  return (
    <div className={`notify${compact ? " notify--compact" : ""}`}>
      <p className="notify__head">
        <IconBell size={17} aria-hidden /> Get a nudge when the next bill is due
      </p>
      <p className="notify__text">
        One reminder a month, roughly when your next bill should be available, plus a note when
        something here changes. No email, no account — the reminder is set on this device.
      </p>
      <button type="button" className="notify__btn" onClick={enable} disabled={busy}>
        {busy ? "Waiting for your browser…" : "Turn on notifications"}
      </button>
    </div>
  );
}
