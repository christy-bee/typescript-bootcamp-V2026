import type { Taak, NieuweTaak } from "./model.js";

export function voegToe(taken: Taak[], nieuw: NieuweTaak): Taak[] {
 if (!nieuw.titel.trim()) throw new Error("Titel is verplicht");
 const id = taken.reduce((max, t) => Math.max(max, t.id), 0) + 1;
 return [...taken, { ...nieuw, titel: nieuw.titel.trim(),
  id, klaar: false }];
}

export function wijzigStatus(taken: Taak[], id: number,
 klaar: boolean): Taak[] {
 if (!taken.some(t => t.id === id)) {
  throw new Error("Taak niet gevonden");
 }
 return taken.map(t => t.id === id ? { ...t, klaar } : t);
}

export function verwijder(taken: Taak[], id: number): Taak[] {
 if (!taken.some(t => t.id === id)) {
  throw new Error("Taak niet gevonden");
 }
 return taken.filter(t => t.id !== id);
}