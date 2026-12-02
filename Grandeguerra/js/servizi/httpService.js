// Servizio comune per caricare file JSON usando XMLHttpRequest.
export function caricaJSON(percorso) {
  return new Promise((resolve, reject) => {
    const richiesta = new XMLHttpRequest();
    richiesta.open("GET", percorso, true);
    richiesta.responseType = "text";

    richiesta.onload = function () {
      if (richiesta.status >= 200 && richiesta.status < 300) {
        try {
          resolve(JSON.parse(richiesta.responseText));
        } catch (errore) {
          reject(new Error("Il file " + percorso + " non contiene JSON valido."));
        }
      } else {
        reject(new Error("Errore HTTP " + richiesta.status + " nel caricamento di " + percorso));
      }
    };

    richiesta.onerror = function () {
      reject(new Error("Impossibile raggiungere " + percorso));
    };

    richiesta.send();
  });
}
