export function mostraEvento(eventi, indice) {
  const evento = eventi[indice];
  if (!evento) return;

  document.getElementById("eventDate").textContent = evento.data;
  document.getElementById("eventPlace").textContent = evento.luogo;
  document.getElementById("eventMovement").textContent = evento.movimento;
  document.getElementById("eventAction").textContent = evento.azione;
  document.getElementById("eventResult").textContent = evento.risultato;

  document.querySelectorAll(".timeline-button").forEach((pulsante, i) => {
    pulsante.classList.toggle("active", i === indice);
    pulsante.setAttribute("aria-pressed", i === indice ? "true" : "false");
  });

  document.getElementById("eventSelect").value = String(indice);
}

export function creaCronologia(eventi) {
  const lista = document.getElementById("timelineList");
  const select = document.getElementById("eventSelect");
  lista.innerHTML = "";
  select.innerHTML = "";

  eventi.forEach((evento, indice) => {
    const pulsante = document.createElement("button");
    pulsante.className = "timeline-button";
    pulsante.type = "button";
    pulsante.innerHTML = `<span class="timeline-number">${String(indice + 1).padStart(2, "0")}</span><span><strong>${evento.data}</strong><small>${evento.luogo}</small></span>`;
    pulsante.addEventListener("click", () => mostraEvento(eventi, indice));
    lista.appendChild(pulsante);

    const opzione = document.createElement("option");
    opzione.value = String(indice);
    opzione.textContent = evento.data + " — " + evento.luogo;
    select.appendChild(opzione);
  });

  select.addEventListener("change", () => mostraEvento(eventi, Number(select.value)));
  mostraEvento(eventi, 0);
}
