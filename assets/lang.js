/* Seen landing: remember an explicit language choice and, on the English root only,
   send first-time Arabic-language visitors to /ar/. Search crawlers are never redirected. */
(function () {
  var KEY = "seen-lang";
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  var links = document.querySelectorAll("[data-lang-choice]");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () { store(this.getAttribute("data-lang-choice")); });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

  if (document.documentElement.lang !== "en") return;
  var ua = navigator.userAgent || "";
  if (/bot|crawl|spider|slurp|bingpreview|facebookexternalhit|twitterbot|embedly|whatsapp|telegrambot|applebot/i.test(ua)) return;

  var pref = read();
  var goAr = false;
  if (pref === "ar") goAr = true;
  else if (!pref) {
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    if (/^ar\b/i.test(langs[0] || "")) goAr = true;
  }
  if (goAr) {
    var here = location.pathname.replace(/index\.html$/, "");
    if (!/\/$/.test(here)) here += "/";
    location.replace(here + "ar/" + location.search + location.hash);
  }
})();
