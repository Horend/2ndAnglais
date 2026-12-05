/* The English Crypt — shared helpers (preferences, decorative SVG).
   Only light preferences (theme, French help) are stored in this browser. No network calls. */
(function () {
  "use strict";
  var PK = "crypt.prefs.v1";
  var prefs = { theme: "night", fr: true };
  try { var p = JSON.parse(localStorage.getItem(PK) || "null"); if (p) { prefs.theme = p.theme === "day" ? "day" : "night"; prefs.fr = p.fr !== false; } } catch (e) { /* storage unavailable */ }

  function apply() {
    var h = document.documentElement;
    h.setAttribute("data-mode", prefs.theme);
    h.classList.toggle("nofr", !prefs.fr);
  }
  function save() { try { localStorage.setItem(PK, JSON.stringify(prefs)); } catch (e) { /* ignore */ } }
  apply();

  var BAT = '<symbol id="bat" viewBox="0 0 100 50"><path d="M50 11 L53 4 L55 12 C64 8 82 6 98 14 C92 17 91 22 89 28 C85 24 81 25 77 31 C73 26 67 27 63 34 C59 30 57 31 55 38 L50 47 L45 38 C43 31 41 30 37 34 C33 27 27 26 23 31 C19 25 15 24 11 28 C9 22 8 17 2 14 C18 6 36 8 45 12 L47 4 Z"/></symbol>';

  window.Crypt = {
    prefs: prefs,
    toggleTheme: function () { prefs.theme = prefs.theme === "night" ? "day" : "night"; apply(); save(); return prefs.theme; },
    toggleFr: function () { prefs.fr = !prefs.fr; apply(); save(); return prefs.fr; },
    /* decorative hero background: moon, castle, bats. aria-hidden. */
    heroDecor: function () {
      return '<div class="decor" aria-hidden="true">' +
        '<svg width="0" height="0" style="position:absolute"><defs>' + BAT + '</defs></svg>' +
        '<div class="moon"></div>' +
        '<svg class="bat b1" viewBox="0 0 100 50"><use href="#bat"/></svg>' +
        '<svg class="bat b2" viewBox="0 0 100 50"><use href="#bat"/></svg>' +
        '<svg class="bat b3" viewBox="0 0 100 50"><use href="#bat"/></svg>' +
        '<svg class="castle" viewBox="0 0 600 140" preserveAspectRatio="xMaxYMax slice"><path d="M0 140V112h30V90l8-14 8 14v22h24V70h10V52l10-18 10 18v18h10v42h30V96h14V80l8-12 8 12v16h14v16h26V84h12V64l10-16 10 16v20h12v28h40V100h16V86l10-14 10 14v14h20v12h30V60l12-26 12 26v52h28V92h24v20h40V76h10V56l12-22 12 22v20h12v36h50V104h20V90l9-12 9 12v14h22v36z"/></svg>' +
        '</div>';
    }
  };
})();
