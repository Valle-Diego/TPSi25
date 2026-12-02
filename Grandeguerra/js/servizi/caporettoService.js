import { caricaJSON } from "./httpService.js";

export function caricaCaporetto() {
  return caricaJSON("./dati/cronologia_caporetto.json");
}
