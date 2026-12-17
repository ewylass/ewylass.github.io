/* Light/dark mode.
   Loaded (without defer) in the <head> of every page, so the saved theme is
   applied before anything is drawn and there is no flash of the wrong colours.
   The sun/moon button is added by this script: it would be useless without it.
   It goes into the page's .site-header if there is one, and otherwise sits in
   the top right-hand corner of the page (as on the blog). */
(function () {
  var KEY = "theme";
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function isDark() { return root.getAttribute("data-theme") === "dark"; }
  function apply(theme) {
    if (theme === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
  }

  apply(saved());   /* light unless the visitor has chosen dark */

  var SUN =
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/>' +
    '<path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6' +
    'M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  var MOON =
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';

  function refresh(btn) {
    var dark = isDark();
    btn.innerHTML = dark ? SUN : MOON;
    var label = dark ? "Switch to light mode" : "Switch to dark mode";
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";
    refresh(btn);
    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      refresh(btn);
    });
    var slot = document.querySelector(".site-header");
    if (slot) {
      slot.appendChild(btn);
    } else {
      btn.classList.add("floating");
      document.body.appendChild(btn);
    }
  });
})();
