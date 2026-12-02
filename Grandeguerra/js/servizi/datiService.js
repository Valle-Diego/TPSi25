import { caricaJSON } from "./httpService.js";

export function caricaDatiGenerali() {
  return caricaJSON("./dati/dati1GM.json");
}
