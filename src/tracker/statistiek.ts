import type { Taak } from "./model.js";

export class TaakStatistiek {
 telOpen(taken: Taak[]): number {
  return taken.filter(t => !t.klaar).length;
 }
}