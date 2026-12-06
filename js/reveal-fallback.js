/*
 * Reveal-the-page safety net (all pages)
 * --------------------------------------
 * Every page starts hidden (CSS: body { visibility: hidden }) and app.js reveals it with GSAP as soon
 * as the scripts at the end of the page run. If GSAP or app.js fails to load or throws, the page
 * would stay blank. All the page's scripts have run by DOMContentLoaded, so a second after that,
 * reveal the page anyway if it is still hidden. (This used to wait for every image to finish
 * loading, which on a slow connection could leave the page blank for a long time.)
 */
(function () {
  "use strict";
  function reveal() {
    if (window.getComputedStyle(document.body).visibility === "hidden") {
      document.body.style.visibility = "visible";
    }
  }
  function soon() {
    window.setTimeout(reveal, 1000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", soon);
  else soon();
})();
