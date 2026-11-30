"use client";
import { useEffect } from "react";

export default function RegisterSW() {
  useEffect(() => {
    if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") return;
    // Wait until the page has finished loading, so the offline downloads never compete with it.
    const start = () => setTimeout(() => navigator.serviceWorker.register("/sw.js").catch(() => {}), 2000);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);
  return null;
}