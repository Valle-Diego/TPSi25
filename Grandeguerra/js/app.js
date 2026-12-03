var datiGenerali = null;
var datiPerdite = null;

function caricaJSON(nomeFile, funzione, idErrore) {
  var richiesta = new XMLHttpRequest();
  richiesta.open("GET", "./dati/" + nomeFile, true);

  richiesta.onload = function () {
    if (richiesta.status == 200) {
      try {
        var dati = JSON.parse(richiesta.responseText);
        funzione(dati);
      } catch (errore) {
        document.getElementById(idErrore).textContent = "Il file " + nomeFile + " non contiene dati validi.";
      }
    } else {
      document.getElementById(idErrore).textContent = "Non è stato possibile caricare " + nomeFile + ".";
    }
  };

  richiesta.onerror = function () {
    document.getElementById(idErrore).textContent = "Errore di collegamento durante il caricamento dei dati.";
  };

  richiesta.send();
}

function mostraIntroduzione() {
  if (datiGenerali == null || datiPerdite == null) {
    return;
  }

  var evento = datiGenerali.evento;
  var testo = "<p>Il conflitto iniziò il <strong>" + evento.inizio + "</strong> e terminò l'" + evento.fine + ". ";
  testo += "Coinvolse gran parte del mondo e trasformò profondamente società e confini.</p>";
  testo += "<p>La scintilla fu l'assassinio dell'arciduca Francesco Ferdinando. La guerra di trincea, le nuove armi e la mobilitazione di massa causarono perdite senza precedenti.</p>";
  testo += "<div class=\"facts\">";
  testo += "<span class=\"fact\">Durata: " + evento.durata + "</span>";
  testo += "<span class=\"fact\">Teatri: " + evento.luogo + "</span>";
  testo += "<span class=\"fact\">Pace: 28 giugno 1919</span></div>";
  document.getElementById("overview").innerHTML = testo;

  var statistiche = datiPerdite.prima_guerra_mondiale.statistiche_generali;
  var etichette = ["Soldati mobilitati", "Militari morti", "Militari feriti", "Morti civili stimati"];
  var valori = [statistiche.soldati_mobilitati, statistiche.soldati_morti, statistiche.soldati_feriti, statistiche.morti_civili_stimati];
  var htmlStatistiche = "";

  for (var i = 0; i < etichette.length; i++) {
    htmlStatistiche += "<div class=\"stat\"><strong>" + valori[i].toLocaleString("it-IT") + "</strong>";
    htmlStatistiche += "<span>" + etichette[i] + "</span></div>";
  }

  document.getElementById("global-stats").innerHTML = htmlStatistiche;
}

function mostraPaesi() {
  var paesi = datiPerdite.prima_guerra_mondiale.paesi;
  var alleanza = document.getElementById("alleanza").value;
  var massimo = 0;
  var i;

  for (i = 0; i < paesi.length; i++) {
    if (alleanza == "Tutti" || paesi[i].alleanza == alleanza) {
      if (paesi[i].soldati_mobilitati > massimo) {
        massimo = paesi[i].soldati_mobilitati;
      }
    }
  }

  var html = "";
  for (i = 0; i < paesi.length; i++) {
    var paese = paesi[i];
    if (alleanza == "Tutti" || paese.alleanza == alleanza) {
      var larghezzaMobilitati = 100 * paese.soldati_mobilitati / massimo;
      var larghezzaMorti = 100 * paese.morti / massimo;
      html += "<div class=\"country-row\"><span>" + paese.nome + "</span>";
      html += "<div class=\"bar-pair\" title=\"Mobilitati " + paese.soldati_mobilitati.toLocaleString("it-IT") + "; morti " + paese.morti.toLocaleString("it-IT") + "\">";
      html += "<div class=\"bar-mobilitati\" style=\"width:" + larghezzaMobilitati + "%\"></div>";
      html += "<div class=\"bar-morti\" style=\"width:" + larghezzaMorti + "%\"></div></div>";
      html += "<span class=\"country-values\">" + paese.soldati_mobilitati.toLocaleString("it-IT") + " / " + paese.morti.toLocaleString("it-IT") + "</span></div>";
    }
  }

  html += "<div class=\"legend\"><i></i>mobilitati <i></i>morti · valori assoluti</div>";
  document.getElementById("country-chart").innerHTML = html;
}

function mostraEvento() {
  var eventi = datiCaporetto.battaglia_caporetto.cronologia_movimenti;
  var numero = Number(document.getElementById("evento").value);
  var evento = eventi[numero];
  var html = "<div class=\"event-date\">" + evento.data + "</div><div>";
  html += "<h4>" + evento.luogo + "</h4>";
  html += "<p><strong>" + evento.movimento + "</strong></p>";
  html += "<p>" + evento.azione + "</p><p>" + evento.risultato + "</p></div>";
  document.getElementById("event-detail").innerHTML = html;
}

function mostraCaporetto(dati) {
  datiCaporetto = dati;
  var battaglia = dati.battaglia_caporetto;
  var cronologia = battaglia.cronologia_movimenti;

  document.getElementById("cap-intro").textContent = "La dodicesima battaglia dell'Isonzo iniziò il " + battaglia.periodo.inizio + ". L'offensiva austro-tedesca sfondò le linee italiane e impose una ritirata fino al Piave, completata il " + battaglia.periodo.fine_della_ritirata + ".";

  var nomiImmagini = ["caporetto1.jpg", "caporetto.jpg", "movimenti-fronte.jpeg"];
  var descrizioni = ["Cartina del fronte di Caporetto", "La ritirata italiana", "Movimenti sul fronte"];
  var htmlImmagini = "";

  for (var i = 0; i < nomiImmagini.length; i++) {
    htmlImmagini += "<figure><img src=\"./immagini/" + nomiImmagini[i] + "\" alt=\"" + descrizioni[i] + "\" loading=\"lazy\">";
    htmlImmagini += "<figcaption>" + descrizioni[i] + "</figcaption></figure>";
  }
  document.getElementById("maps").innerHTML = htmlImmagini;

  var menuEventi = document.getElementById("evento");
  var htmlEventi = "";
  for (i = 0; i < cronologia.length; i++) {
    htmlEventi += "<option value=\"" + i + "\">" + cronologia[i].data + " · " + cronologia[i].luogo + "</option>";
  }
  menuEventi.innerHTML = htmlEventi;
  menuEventi.onchange = mostraEvento;
  mostraEvento();

  var morti = battaglia.perdite_italiane;
  var materiali = battaglia.perdite_materiali;
  var valoriPerdite = [morti.morti, morti.feriti, morti.prigionieri, materiali.pezzi_artiglieria, materiali.fucili, materiali.mitragliatrici];
  var etichettePerdite = ["morti", "feriti", "prigionieri", "pezzi d'artiglieria persi", "fucili persi", "mitragliatrici perse"];
  var htmlPerdite = "";

  for (i = 0; i < valoriPerdite.length; i++) {
    htmlPerdite += "<div class=\"loss\"><strong>" + valoriPerdite[i].toLocaleString("it-IT") + "</strong>";
    htmlPerdite += "<span>" + etichettePerdite[i] + "</span></div>";
  }
  document.getElementById("losses").innerHTML = htmlPerdite;
}

var datiCaporetto = null;

caricaJSON("dati1GM.json", function (dati) {
  datiGenerali = dati;
  mostraIntroduzione();
}, "overview");

caricaJSON("morti1GM.json", function (dati) {
  datiPerdite = dati;
  mostraIntroduzione();
  mostraPaesi();
}, "global-stats");

caricaJSON("cronologia_caporetto.json", mostraCaporetto, "cap-intro");

document.getElementById("alleanza").onchange = function () {
  if (datiPerdite != null) {
    mostraPaesi();
  }
};
