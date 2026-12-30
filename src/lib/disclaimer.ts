import { disclaimer } from "@/content/disclaimer";

/**
 * Shared state for the first-visit disclaimer, so other components (the hero's
 * entrance) can wait for it to close instead of playing behind it.
 */

const CLOSED_EVENT = "vidhisetu:disclaimer-closed";

export function isDisclaimerAccepted() {
  try {
    return localStorage.getItem(disclaimer.storageKey) === "1";
  } catch {
    return false;
  }
}

/** Fired by the gate once the dialog has closed and scrolling is unlocked. */
export function announceDisclaimerClosed() {
  window.dispatchEvent(new Event(CLOSED_EVENT));
}

/** Calls `callback` once, when the dialog closes. Returns an unsubscribe. */
export function onDisclaimerClosed(callback: () => void) {
  window.addEventListener(CLOSED_EVENT, callback, { once: true });
  return () => window.removeEventListener(CLOSED_EVENT, callback);
}
