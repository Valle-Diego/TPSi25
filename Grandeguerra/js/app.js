(() => {
  'use strict';
  const root = new URL('../', document.currentScript.src);
  const dataUrl = name => new URL(`dati/${name}`, root).href;
  const xhrJSON = url => new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('GET', url, true);
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) {
        try { resolve(JSON.parse(request.responseText)); } catch (error) { reject(new Error(`JSON non valido: ${url}`)); }
      } else reject(new Error(`Richiesta fallita (${request.status}): ${url}`));
    };
    request.onerror = () => reject(new Error(`Errore di rete: ${url}`));
    request.send();
  });
  const fmt = n => new Intl.NumberFormat('it-IT').format(n);
  const $ = id => document.getElementById(id);
  const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  function showGeneral(data, losses) {
    const event = data.evento;
    $('overview').innerHTML = `<p>Il conflitto iniziò il <strong>${escapeHTML(event.inizio)}</strong> e terminò l’${escapeHTML(event.fine)}. Coinvolse gran parte del mondo e trasformò profondamente società e confini.</p><p>La scintilla fu l’assassinio dell’arciduca Francesco Ferdinando. La guerra di trincea, le nuove armi e la mobilitazione di massa causarono perdite senza precedenti.</p><div class="facts"><span class="fact">Durata: ${escapeHTML(event.durata)}</span><span class="fact">Teatri: ${escapeHTML(event.luogo)}</span><span class="fact">Pace: 28 giugno 1919</span></div>`;
    const stats = losses.prima_guerra_mondiale.statistiche_generali;
    const items = [['soldati_mobilitati','Soldati mobilitati'],['soldati_morti','Militari morti'],['soldati_feriti','Militari feriti'],['morti_civili_stimati','Morti civili stimati']];
    $('global-stats').innerHTML = items.map(([key,label]) => `<div class="stat"><strong>${fmt(stats[key])}</strong><span>${label}</span></div>`).join('');
  }
  function showCountries(data, alliance='Tutti') {
    const countries = data.prima_guerra_mondiale.paesi.filter(c => alliance === 'Tutti' || c.alleanza === alliance);
    const max = Math.max(...countries.map(c => c.soldati_mobilitati));
    $('country-chart').innerHTML = countries.map(c => `<div class="country-row"><span>${escapeHTML(c.nome)}</span><div class="bar-pair" title="Mobilitati ${fmt(c.soldati_mobilitati)}; morti ${fmt(c.morti)}"><div class="bar-mobilitati" style="width:${100*c.soldati_mobilitati/max}%"></div><div class="bar-morti" style="width:${100*c.morti/max}%"></div></div><span class="country-values">${fmt(c.soldati_mobilitati)} / ${fmt(c.morti)}</span></div>`).join('') + '<div class="legend"><i></i>mobilitati <i></i>morti · valori assoluti</div>';
  }
  function showCaporetto(data) {
    const battle = data.battaglia_caporetto, events = battle.cronologia_movimenti;
    $('cap-intro').textContent = `La dodicesima battaglia dell’Isonzo iniziò il ${battle.periodo.inizio}. L’offensiva austro-tedesca sfondò le linee italiane e impose una ritirata fino al Piave, completata il ${battle.periodo.fine_della_ritirata}.`;
    const maps = [['caporetto1.jpg','Cartina del fronte di Caporetto'],['caporetto.jpg','La ritirata italiana'],['movimenti-fronte.jpeg','Movimenti sul fronte']];
    $('maps').innerHTML = maps.map(([file,caption]) => `<figure><img src="${new URL(`immagini/${file}`,root).href}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('');
    $('evento').innerHTML = events.map((e,i) => `<option value="${i}">${escapeHTML(e.data)} · ${escapeHTML(e.luogo)}</option>`).join('');
    const renderEvent = () => { const e=events[Number($('evento').value)||0]; $('event-detail').innerHTML=`<div class="event-date">${escapeHTML(e.data)}</div><div><h4>${escapeHTML(e.luogo)}</h4><p><strong>${escapeHTML(e.movimento)}</strong></p><p>${escapeHTML(e.azione)}</p><p>${escapeHTML(e.risultato)}</p></div>`; };
    $('evento').addEventListener('change',renderEvent); renderEvent();
    const l=battle.perdite_italiane,m=battle.perdite_materiali;
    $('losses').innerHTML=[[fmt(l.morti),'morti'],[fmt(l.feriti),'feriti'],[fmt(l.prigionieri),'prigionieri'],[fmt(m.pezzi_artiglieria),'pezzi d’artiglieria persi'],[fmt(m.fucili),'fucili persi'],[fmt(m.mitragliatrici),'mitragliatrici perse']].map(([n,label])=>`<div class="loss"><strong>${n}</strong><span>${label}</span></div>`).join('');
  }
  Promise.all([xhrJSON(dataUrl('dati1GM.json')),xhrJSON(dataUrl('morti1GM.json')),xhrJSON(dataUrl('cronologia_caporetto.json'))])
    .then(([general,losses,caporetto])=>{showGeneral(general,losses);showCountries(losses);showCaporetto(caporetto);$('alleanza').addEventListener('change',e=>showCountries(losses,e.target.value));})
    .catch(error=>{document.querySelectorAll('.loading').forEach(el=>el.textContent='Non è stato possibile caricare i dati. Apri questa pagina da GitHub Pages o da un server web statico e controlla che la cartella dati sia presente.');console.error(error);});
})();
