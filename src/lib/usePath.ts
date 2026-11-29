"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// The static 404 HTML is the same for every URL, so the real path is read in the browser.
// The server snapshot is "/" so hydration never mismatches.
export function usePath() {
  return useSyncExternalStore(subscribe, () => window.location.pathname || "/", () => "/");
}
