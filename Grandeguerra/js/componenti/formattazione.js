export function formattaNumero(numero) {
  if (typeof numero !== "number") return numero ?? "Dato non disponibile";
  return new Intl.NumberFormat("it-IT").format(numero);
}

export function mostraErrore(messaggio) {
  const toast = document.getElementById("toast");
  toast.textContent = messaggio;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 4500);
}
