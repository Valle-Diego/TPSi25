import { formattaNumero } from "./formattazione.js";

let graficoPaesi = null;

export function creaGraficoPaesi(paesi, metrica) {
  const canvas = document.getElementById("countryChart");
  if (!canvas || typeof Chart === "undefined") return;

  if (graficoPaesi) graficoPaesi.destroy();

  const etichette = paesi.map(paese => paese.nome);
  const valori = paesi.map(paese => paese[metrica] ?? 0);

  graficoPaesi = new Chart(canvas, {
    type: "bar",
    data: {
      labels: etichette,
      datasets: [{
        label: "Numero di soldati",
        data: valori,
        backgroundColor: paesi.map(paese =>
          paese.alleanza === "Intesa" ? "#607d63" : "#a64e39"
        ),
        borderWidth: 0,
        borderRadius: 3,
        maxBarThickness: 34
      }]
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: contesto => " " + formattaNumero(contesto.raw)
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          grid: { color: "#ebe7dd" },
          ticks: { callback: valore => new Intl.NumberFormat("it-IT", { notation: "compact" }).format(valore) }
        },
        y: { grid: { display: false }, ticks: { color: "#42483f", font: { size: 10 } } }
      }
    }
  });
}
