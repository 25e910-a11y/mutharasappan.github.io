/*
  Visitor analytics for the site. One file, loaded by every page.

  To switch on, fill in the two codes below and commit:
    GOATCOUNTER_CODE: the short name you picked at goatcounter.com
                      (for https://mutharasappan.goatcounter.com it is "mutharasappan")
    CLARITY_ID:       the project ID from clarity.microsoft.com
                      (Settings > Overview > Project ID)

  Leave a code empty and that tool stays off. Nothing is loaded and nothing is counted.

  To stop counting your own visits on a browser, open the site once with
  #toggle-goatcounter at the end of the address.
*/
(function () {
  var GOATCOUNTER_CODE = "mutharasappan";
  var CLARITY_ID = "zo5167rasj";

  var on = false;

  if (GOATCOUNTER_CODE) {
    var gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
    document.head.appendChild(gc);
    on = true;
  }

  if (CLARITY_ID) {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_ID);
    on = true;
  }

  // Tell visitors, only when something is actually running.
  if (on) {
    var add = function () {
      var footer = document.querySelector("footer");
      if (!footer) return;
      var p = document.createElement("p");
      p.className = "analytics-note";
      p.textContent = "This site uses GoatCounter to count visits and Microsoft Clarity to see how pages are used, including clicks and scrolling.";
      footer.appendChild(p);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add);
    else add();
  }
})();
