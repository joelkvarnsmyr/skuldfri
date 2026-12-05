/*
  Små förbättringar ovanpå de vanliga markdown-sidorna.
  Sidan fungerar lika bra utan JavaScript, det här gör den bara lättare att använda på mobilen.
*/
(function () {
  "use strict";
  var artikel = document.querySelector(".innehall");
  if (!artikel) return;

  // Breda tabeller får scrolla i sidled i stället för att spräcka sidan på mobilen.
  artikel.querySelectorAll("table").forEach(function (tabell) {
    var omslag = document.createElement("div");
    omslag.className = "tabellomslag";
    omslag.tabIndex = 0;
    tabell.parentNode.insertBefore(omslag, tabell);
    omslag.appendChild(tabell);
  });

  if (!document.body.classList.contains("verktygssida")) return;

  // Verktygslådan: varje verktyg (rubrik nivå 3) blir ett kort som kan fällas ut.
  var rubriker = Array.prototype.slice.call(artikel.querySelectorAll("h3"));
  var kort = [];

  rubriker.forEach(function (h3) {
    var detaljer = document.createElement("details");
    detaljer.className = "verktyg";
    var sammanfattning = document.createElement("summary");
    var innehall = document.createElement("div");
    innehall.className = "verktyg-innehall";

    // Samla allt som hör till verktyget, fram till nästa rubrik eller avdelare.
    var nod = h3.nextSibling;
    while (nod && !(nod.nodeType === 1 && /^(H1|H2|H3|HR)$/.test(nod.tagName))) {
      var nasta = nod.nextSibling;
      innehall.appendChild(nod);
      nod = nasta;
    }

    // En kort ingress från första meningen under "Vad det är".
    var forsta = innehall.querySelector("p");
    var ingress = "";
    if (forsta) {
      var text = forsta.textContent.replace(/^\s*Vad det är:\s*/, "").replace(/[✅🟡]/g, "").trim();
      var slut = text.search(/[.!?](\s|$)/);
      ingress = slut > 0 ? text.slice(0, slut + 1) : text;
      if (ingress.length > 160) ingress = ingress.slice(0, 157).replace(/\s+\S*$/, "") + " …";
    }

    h3.parentNode.insertBefore(detaljer, h3);
    sammanfattning.appendChild(h3);
    if (ingress) {
      var p = document.createElement("span");
      p.className = "verktyg-ingress";
      p.textContent = ingress;
      sammanfattning.appendChild(p);
    }
    detaljer.appendChild(sammanfattning);
    detaljer.appendChild(innehall);
    kort.push(detaljer);
  });

  if (!kort.length) return;

  // Sök och fäll ut alla, placerat före första verktygsgruppen.
  var verktygsrad = document.createElement("div");
  verktygsrad.className = "verktygsrad";
  verktygsrad.innerHTML =
    '<label for="sok-verktyg">Sök bland verktygen</label>' +
    '<input id="sok-verktyg" type="search" placeholder="T.ex. god man eller post" autocomplete="off">' +
    '<div class="verktygsrad-knappar"><button type="button" data-alla="1">Fäll ut alla</button><button type="button" data-alla="0">Fäll ihop alla</button></div>' +
    '<p class="sok-resultat" aria-live="polite"></p>';
  var forstaGrupp = kort[0].previousElementSibling;
  while (forstaGrupp && forstaGrupp.tagName !== "H2") forstaGrupp = forstaGrupp.previousElementSibling;
  (forstaGrupp || kort[0]).parentNode.insertBefore(verktygsrad, forstaGrupp || kort[0]);

  var falt = verktygsrad.querySelector("input");
  var resultat = verktygsrad.querySelector(".sok-resultat");
  var gruppRubriker = Array.prototype.slice.call(artikel.querySelectorAll("h2"));

  function filtrera() {
    var ord = falt.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    var antal = 0;
    kort.forEach(function (k) {
      var text = k.textContent.toLowerCase();
      var traff = ord.every(function (o) { return text.indexOf(o) !== -1; });
      k.hidden = !traff;
      if (traff) antal++;
      if (ord.length) k.open = traff;
    });
    // Dölj grupprubriker utan träffar.
    gruppRubriker.forEach(function (h2) {
      var syns = false, harKort = false, n = h2.nextElementSibling;
      while (n && n.tagName !== "H2") {
        if (n.classList && n.classList.contains("verktyg")) { harKort = true; if (!n.hidden) syns = true; }
        n = n.nextElementSibling;
      }
      if (harKort) h2.hidden = ord.length > 0 && !syns;
    });
    resultat.textContent = ord.length
      ? (antal ? antal + (antal === 1 ? " verktyg passar" : " verktyg passar") : "Inget verktyg passar sökningen. Saknas något? Säg till längst ner på sidan.")
      : "";
  }
  falt.addEventListener("input", filtrera);

  verktygsrad.querySelectorAll("button").forEach(function (knapp) {
    knapp.addEventListener("click", function () {
      var oppna = knapp.getAttribute("data-alla") === "1";
      kort.forEach(function (k) { if (!k.hidden) k.open = oppna; });
    });
  });

  // Länkar som pekar på ett verktyg (till exempel från snabbguiden) fäller ut rätt kort.
  function oppnaMal() {
    if (!location.hash) return;
    var mal;
    try { mal = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return; }
    if (!mal) return;
    var d = mal.closest("details");
    if (d) {
      d.hidden = false;
      d.open = true;
      mal.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", oppnaMal);
  oppnaMal();
})();
