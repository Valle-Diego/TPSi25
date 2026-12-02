import { caricaDatiGenerali } from "./servizi/datiService.js";
import { caricaPerdite } from "./servizi/perditeService.js";
import { caricaCaporetto } from "./servizi/caporettoService.js";
import { creaGraficoPaesi } from "./componenti/grafici.js";
import { creaCronologia } from "./componenti/cronologia.js";
import { formattaNumero, mostraErrore } from "./componenti/formattazione.js";

let datiGenerali;
let datiPerdite;
let datiCaporetto;

function inserisciTesto(id, valore) {
  document.getElementById(id).textContent = formattaNumero(valore);
}

function mostraDate(dati) {
  const date = dati.prima_guerra_mondiale.date;
  const elementi = [
    ["INIZIO DELLA GUERRA", date.inizio_guerra, "Inizio del conflitto"],
    ["ITALIA IN GUERRA", date.ingresso_italia, "Ingresso a fianco dell'Intesa"],
    ["FINE DEL CONFLITTO", date.fine_guerra, "Armistizio"]
  ];
  document.getElementById("dateFacts").innerHTML = elementi.map(elemento =>
    `<article class="fact-card"><span>${elemento[0]}</span><strong>${elemento[1]}</strong><small>${elemento[2]}</small></article>`
  ).join("");
}

function mostraContesto(dati) {
  const alleanze = dati.alleanze;
  document.getElementById("intesaList").textContent = alleanze.triplice_intesa.join(", ") + ".";
  document.getElementById("centralList").textContent = alleanze.potenze_centrali.join(", ") + ".";
  const battaglie = dati.battaglie_principali;
  document.getElementById("battleList").innerHTML = battaglie.map(battaglia =>
    `<article class="battle-item"><span>${battaglia.anno}</span><strong>${battaglia.nome}</strong><small>${battaglia.luogo} · ${battaglia.risultato}</small></article>`
  ).join("");
}

function mostraStatistiche(dati) {
  const statistiche = dati.prima_guerra_mondiale.statistiche_generali;
  inserisciTesto("mobilitati", statistiche.soldati_mobilitati);
  inserisciTesto("morti", statistiche.soldati_morti);
  inserisciTesto("feriti", statistiche.soldati_feriti);
  inserisciTesto("prigionieri", statistiche.prigionieri_e_dispersi);

  const paesi = dati.prima_guerra_mondiale.paesi;
  aggiornaTabella(paesi);
  creaGraficoPaesi(paesi, document.getElementById("metricSelect").value);

  document.getElementById("metricSelect").addEventListener("change", evento => {
    creaGraficoPaesi(paesi, evento.target.value);
  });
  document.getElementById("allianceFilter").addEventListener("change", evento => {
    aggiornaTabella(paesi, evento.target.value);
  });
}

function aggiornaTabella(paesi, filtro = "tutti") {
  const filtrati = filtro === "tutti" ? paesi : paesi.filter(paese => paese.alleanza === filtro);
  document.getElementById("countryTable").innerHTML = filtrati.map(paese => `
    <tr>
      <td>${paese.nome}</td><td>${paese.alleanza}</td>
      <td>${formattaNumero(paese.soldati_mobilitati)}</td>
      <td>${formattaNumero(paese.morti)}</td>
      <td>${formattaNumero(paese.feriti)}</td>
      <td>${formattaNumero(paese.prigionieri_dispersi)}</td>
    </tr>`).join("");
}

function mostraCaporetto(dati) {
  const battaglia = dati.battaglia_caporetto;
  const eserciti = battaglia.eserciti;
  document.getElementById("caporettoFacts").innerHTML = `
    <article><span>INIZIO</span><strong>${battaglia.periodo.inizio}</strong></article>
    <article><span>COMPLETAMENTO DELLA RITIRATA</span><strong>${battaglia.periodo.fine_della_ritirata}</strong></article>
    <article><span>COMANDANTE ITALIANO</span><strong>${eserciti.italia.comandante_supremo}</strong></article>
    <article><span>COMANDANTE 14ª ARMATA</span><strong>${eserciti.austro_tedeschi.comandante_14_armata}</strong></article>`;
  creaCronologia(battaglia.cronologia_movimenti);

  const perdite = battaglia.perdite_italiane;
  const materiali = battaglia.perdite_materiali;
  inserisciTesto("capMorti", perdite.morti);
  inserisciTesto("capFeriti", perdite.feriti);
  inserisciTesto("capPrigionieri", perdite.prigionieri);
  inserisciTesto("artiglieria", materiali.pezzi_artiglieria);
  inserisciTesto("fucili", materiali.fucili);
  inserisciTesto("mitragliatrici", materiali.mitragliatrici);

  document.getElementById("consequenceList").innerHTML = battaglia.conseguenze.map(voce =>
    `<li>${voce}</li>`
  ).join("");
}

function inizializzaMenu() {
  const sidebar = document.getElementById("sidebar");
  document.getElementById("menuToggle").addEventListener("click", () => sidebar.classList.toggle("open"));
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach(voce => voce.classList.remove("active"));
      link.classList.add("active");
      sidebar.classList.remove("open");
    });
  });
}

async function avviaApplicazione() {
  try {
    // I tre servizi sono indipendenti e caricano i rispettivi JSON tramite XMLHttpRequest.
    const risultati = await Promise.all([
      caricaDatiGenerali(),
      caricaPerdite(),
      caricaCaporetto()
    ]);

    [datiGenerali, datiPerdite, datiCaporetto] = risultati;

    mostraDate(datiGenerali);
    mostraContesto(datiPerdite);
    mostraStatistiche(datiGenerali);
    mostraCaporetto(datiCaporetto);
    inizializzaMenu();
  } catch (errore) {
    console.error(errore);
    mostraErrore("Non è stato possibile caricare i dati. Avvia il progetto tramite un server locale.");
  }
}

avviaApplicazione();
