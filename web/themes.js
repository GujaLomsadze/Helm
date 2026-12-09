"use strict";
// Theme pick from ⚙ Settings: "phosphor" (dark), "light" (Helm Day) or "auto" (follows the OS).
// Loaded in <head> before the body so the page paints in its theme with no dark flash.
(function () {
  const KEY = "hlm.theme", dark = matchMedia("(prefers-color-scheme: dark)");
  let mem = "phosphor"; // used when storage is unavailable (private window)
  const pick = () => { try { return localStorage.getItem(KEY) || mem; } catch { return mem; } };
  function apply() {
    const p = pick(), t = p === "auto" ? (dark.matches ? "phosphor" : "light") : p === "light" ? "light" : "phosphor";
    if (document.documentElement.dataset.theme === t) return;
    document.documentElement.dataset.theme = t;
    dispatchEvent(new Event("helm-theme"));
  }
  apply();
  dark.addEventListener("change", apply);
  addEventListener("storage", (e) => { if (e.key === KEY) apply(); }); // other open Helm tabs follow
  window.HelmTheme = {
    pick,
    set(p) { mem = p; try { localStorage.setItem(KEY, p); } catch { /* keep in memory */ } apply(); },
  };
})();
