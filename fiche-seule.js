/* fiche-seule.js — cours de fiches-ses/ et fiches-informatique/ : une seule fiche à la fois.
   - Adresse sans ancre (ses-economie.html) : la liste des fiches du cours, sans leurs textes.
   - Adresse avec ancre (ses-economie.html#f4) : cette fiche seule (ou le quiz, le lexique, le calculateur…).
   Les liens vers une fiche s'ouvrent dans un nouvel onglet. À l'impression, la liste donne le cours entier. */
(function () {
  "use strict";
  var main = document.querySelector("main"), sommaire = document.querySelector("nav.toc"), hero = document.querySelector(".hero");
  if (!main) return;
  var blocs = Array.prototype.filter.call(main.children, function (b) { return b.id && b.matches("article.fiche, aside.memo, section"); });
  if (!blocs.length) return;

  var st = document.createElement("style");
  st.textContent =
    "@media screen{body.fs-liste .fs-bloc{display:none}body.fs-liste nav.toc{display:none}}" +
    "@media print{.fs-sommaire{display:none}}" +
    "body.fs-une main>:not(.fs-vue){display:none}" +
    "body.fs-une .hero{padding:16px 0 18px}body.fs-une .hero h1{font-size:1.3rem}body.fs-une .hero .kicker{margin-top:10px}" +
    "body.fs-une .hero .lead,body.fs-une .hero .chips{display:none}" +
    "main.wrap{padding-top:22px}body.fs-une main>.fs-vue{margin-top:0!important;scroll-margin-top:400px}" +
    ".fs-sommaire{display:grid;gap:10px;margin:0 0 26px}" +
    ".fs-sommaire a{display:flex;align-items:center;gap:14px;padding:12px 16px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);text-decoration:none;font-weight:600}" +
    ".fs-sommaire a:hover,.fs-sommaire a:focus-visible{border-color:var(--accent);color:var(--accent-text)}" +
    ".fs-sommaire .fs-n{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--accent);color:#fff;font-weight:700}" +
    ".fs-sommaire .fs-n.fs-plus{background:var(--soft2);color:var(--accent-text)}" +
    "nav.toc a[aria-current]{border-color:var(--accent);color:var(--accent-text);font-weight:700}";
  document.head.appendChild(st);

  function titre(b) { var h = b.querySelector("h2, h3"); return h ? h.textContent.replace(/\s+/g, " ").trim() : b.id; }
  var liste = document.createElement("nav");
  liste.className = "fs-sommaire";
  liste.setAttribute("aria-label", "Fiches de ce cours");
  blocs.forEach(function (b) {
    b.classList.add("fs-bloc");
    var a = document.createElement("a"), n = document.createElement("span"), num = b.querySelector(".num");
    a.href = "#" + b.id;
    n.className = "fs-n" + (num ? "" : " fs-plus");
    n.setAttribute("aria-hidden", "true");
    n.textContent = num ? num.textContent : b.id === "quiz-sec" ? "?" : "+";
    var t = document.createElement("span"); t.textContent = titre(b);
    a.append(n, t); liste.appendChild(a);
  });
  main.insertBefore(liste, blocs[0]);

  document.querySelectorAll('main a[href^="#"], nav.toc a[href^="#"]').forEach(function (a) { a.target = "_blank"; a.rel = "noopener"; });

  var retour = hero && hero.querySelector("a[href]"), origine = retour && { href: retour.getAttribute("href"), texte: retour.textContent };
  var titrePage = document.title, cours = titrePage.split(/\s+[—–]\s+/)[0];

  function montrer() {
    var id = decodeURIComponent(location.hash.replace(/^#/, "")), cible = id ? document.getElementById(id) : null;
    var bloc = cible && cible.closest(".fs-bloc");
    blocs.forEach(function (b) { b.classList.toggle("fs-vue", b === bloc); });
    document.body.classList.toggle("fs-une", !!bloc);
    document.body.classList.toggle("fs-liste", !bloc);
    document.title = bloc ? titre(bloc) + " · " + cours : titrePage;
    if (retour) {
      retour.setAttribute("href", bloc ? location.pathname : origine.href);
      retour.textContent = bloc ? "← Toutes les fiches de ce cours" : origine.texte;
    }
    if (sommaire) sommaire.querySelectorAll("a").forEach(function (a) {
      if (bloc && a.getAttribute("href") === "#" + bloc.id) { a.setAttribute("aria-current", "page"); a.parentNode.scrollLeft = a.offsetLeft - 40; }
      else a.removeAttribute("aria-current");
    });
    if (cible && cible !== bloc) cible.scrollIntoView(); else window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", montrer);
  montrer();
})();
