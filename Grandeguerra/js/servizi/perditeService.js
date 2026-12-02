import { caricaJSON } from "./httpService.js";

export function caricaPerdite() {
  return caricaJSON("./dati/morti1GM.json");
}
