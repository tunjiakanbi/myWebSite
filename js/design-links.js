/*
 * Links that open a different page depending on the visitor's screen size.
 *
 * Used for the "View Design" buttons of dsgnkrft Studio, SentinelSOC and AuditPulse, which open the Figma
 * prototype that matches the screen they are viewed on. In the HTML, href and aria-label are the
 * desktop versions (so the link works even if this script does not run), and the phone and tablet
 * versions are data attributes:
 *
 *   <a href="DESKTOP-URL" aria-label="..."
 *      data-href-phone="PHONE-URL"   data-label-phone="..."
 *      data-href-tablet="TABLET-URL" data-label-tablet="..."
 *      data-phone-max="767" data-tablet-max="1023">
 *
 * Each link's breakpoints should match its own app, so the prototype matches what "Live Demo"
 * shows. data-phone-max is the widest phone width and data-tablet-max the widest tablet width,
 * in px; wider than that is desktop. Without them: phone up to 599px, tablet up to 1099px
 * (SentinelSOC's breakpoints). The link updates when the window is resized or a tablet is rotated.
 *
 * Kept separate from app.js on purpose: it does not need GSAP, so it works if GSAP fails to load.
 */
(function () {
  "use strict";

  var links = Array.prototype.slice.call(document.querySelectorAll("a[data-href-phone], a[data-href-tablet]"));
  if (!links.length || !window.matchMedia) return;

  function listen(query, fn) {
    if (query.addEventListener) query.addEventListener("change", fn);
    else if (query.addListener) query.addListener(fn); // older Safari
  }

  links.forEach(function (link) {
    var phoneMax = parseInt(link.getAttribute("data-phone-max"), 10) || 599;
    var tabletMax = parseInt(link.getAttribute("data-tablet-max"), 10) || 1099;
    var phone = window.matchMedia("(max-width: " + phoneMax + "px)");
    var tablet = window.matchMedia("(min-width: " + (phoneMax + 1) + "px) and (max-width: " + tabletMax + "px)");

    // remember the desktop versions written in the HTML
    var desktopHref = link.getAttribute("href");
    var desktopLabel = link.getAttribute("aria-label");

    function update() {
      var size = phone.matches ? "phone" : tablet.matches ? "tablet" : null;
      var href = (size && link.getAttribute("data-href-" + size)) || desktopHref;
      var label = (size && link.getAttribute("data-label-" + size)) || desktopLabel;
      link.setAttribute("href", href);
      if (label) link.setAttribute("aria-label", label);
    }

    update();
    listen(phone, update);
    listen(tablet, update);
  });
})();
