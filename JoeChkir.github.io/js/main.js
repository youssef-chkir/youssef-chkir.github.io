(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var FR = window.I18N_FR || {};
  var MONTHS_FR = { "Jan.": "Janv.", "Feb.": "Fév.", "Mar.": "Mars", "Apr.": "Avr.", "May": "Mai", "Jun.": "Juin", "Jul.": "Juil.", "Aug.": "Août", "Sep.": "Sept.", "Oct.": "Oct.", "Nov.": "Nov.", "Dec.": "Déc." };
  var CV = { en: "assets/cv/Youssef_Chkir_CV_EN.pdf", fr: "assets/cv/Youssef_Chkir_CV_FR.pdf" };
  var CV_NAME = { en: "Youssef_Chkir_CV_EN.pdf", fr: "Youssef_Chkir_CV_FR.pdf" };

  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // Keep the English originals so we can switch back without reloading.
  var nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach(function (n) { n.dataset.en = n.innerHTML; });
  var altNodes = document.querySelectorAll("[data-i18n-alt]");
  altNodes.forEach(function (n) { n.dataset.en = n.getAttribute("alt"); });
  var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
  ariaNodes.forEach(function (n) { n.dataset.en = n.getAttribute("aria-label"); });
  var timeNodes = document.querySelectorAll("time:not([datetime])");
  timeNodes.forEach(function (n) { n.dataset.en = n.textContent; });
  var tagNode = document.querySelector('[data-i18n="feat_tag"]');

  function frMonths(s) {
    return s.replace(/Jan\.|Feb\.|Mar\.|Apr\.|May|Jun\.|Jul\.|Aug\.|Sep\.|Oct\.|Nov\.|Dec\./g, function (m) { return MONTHS_FR[m]; });
  }

  function setLang(lang) {
    var fr = lang === "fr";
    document.documentElement.lang = fr ? "fr" : "en";

    nodes.forEach(function (n) {
      var key = n.getAttribute("data-i18n");
      n.innerHTML = fr && FR[key] ? FR[key] : n.dataset.en;
    });
    altNodes.forEach(function (n) {
      var v = FR[n.getAttribute("data-i18n-alt")];
      n.setAttribute("alt", fr && v ? v : n.dataset.en);
    });
    ariaNodes.forEach(function (n) {
      var v = FR[n.getAttribute("data-i18n-aria")];
      n.setAttribute("aria-label", fr && v ? v : n.dataset.en);
    });
    timeNodes.forEach(function (n) {
      if (n.hasAttribute("data-i18n") && fr && FR[n.getAttribute("data-i18n")]) return; // already translated
      n.textContent = fr ? frMonths(n.dataset.en) : n.dataset.en;
    });
    if (tagNode && fr) { /* feat_tag is fully translated in the dictionary */ }

    // Certification dates, formatted with Intl for the active language.
    var fmt = new Intl.DateTimeFormat(fr ? "fr-FR" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
    document.querySelectorAll("time[datetime]").forEach(function (t) {
      t.textContent = fmt.format(new Date(t.getAttribute("datetime") + "T12:00:00"));
    });

    // Primary "Download CV" button follows the language.
    var btn = document.querySelector("[data-cv]");
    if (btn) { btn.setAttribute("href", CV[fr ? "fr" : "en"]); btn.setAttribute("download", CV_NAME[fr ? "fr" : "en"]); }

    document.title = fr ? "Youssef Chkir | Ingénieur Cybersécurité" : "Youssef Chkir | Cybersecurity Engineer";
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    safeSet("lang", lang);
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });

  var saved = safeGet("lang");
  var initial = saved || ((navigator.language || "en").toLowerCase().indexOf("fr") === 0 ? "fr" : "en");
  setLang(initial);

  // Mobile menu
  var menuBtn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  menuBtn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  // Reveal on scroll (skipped when reduced motion is requested)
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
