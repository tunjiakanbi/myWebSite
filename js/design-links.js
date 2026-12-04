/*
 * Links that open a different page depending on the visitor's screen size.
 *
 * Used for SentinelSOC's "View Design" button, which opens the Figma prototype that matches the
 * screen it is viewed on. In the HTML, href and aria-label are the desktop versions (so the link
 * works even if this script does not run), and the phone and tablet versions are data attributes:
 *
 *   <a href="DESKTOP-URL" aria-label="..."
 *      data-href-phone="PHONE-URL"   data-label-phone="..."
 *      data-href-tablet="TABLET-URL" data-label-tablet="...">
 *
 * Breakpoints match the SentinelSOC app itself, so the prototype matches what "Live Demo" shows:
 * phone below 600px, tablet 600px to 1099px, desktop 1100px and wider.
 * The link updates when the window is resized or a tablet is rotated.
 *
 * Kept separate from app.js on purpose: it does not need GSAP, so it works if GSAP fails to load.
 */
(function () {
  "use strict";

  var links = Array.prototype.slice.call(document.querySelectorAll("a[data-href-phone], a[data-href-tablet]"));
  if (!links.length || !window.matchMedia) return;

  var phone = window.matchMedia("(max-width: 599px)");
  var tablet = window.matchMedia("(min-width: 600px) and (max-width: 1099px)");

  // remember the desktop versions written in the HTML
  links.forEach(function (link) {
    link.setAttribute("data-href-desktop", link.getAttribute("href"));
    if (link.hasAttribute("aria-label")) link.setAttribute("data-label-desktop", link.getAttribute("aria-label"));
  });

  function update() {
    var size = phone.matches ? "phone" : tablet.matches ? "tablet" : "desktop";
    links.forEach(function (link) {
      var href = link.getAttribute("data-href-" + size) || link.getAttribute("data-href-desktop");
      var label = link.getAttribute("data-label-" + size) || link.getAttribute("data-label-desktop");
      link.setAttribute("href", href);
      if (label) link.setAttribute("aria-label", label);
    });
  }

  update();
  [phone, tablet].forEach(function (query) {
    if (query.addEventListener) query.addEventListener("change", update);
    else if (query.addListener) query.addListener(update); // older Safari
  });
})();
