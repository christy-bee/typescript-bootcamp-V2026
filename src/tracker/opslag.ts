import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { Taak } from "./model.js";

const pad = "data/taken.json";

function isTaak(x: unknown): x is Taak {
 return typeof x === "object" && x !== null &&
  "id" in x && typeof x.id === "number" &&
  Number.isSafeInteger(x.id) && x.id > 0 &&
  "titel" in x && typeof x.titel === "string" &&
  x.titel.trim().length > 0 &&
  "klaar" in x && typeof x.klaar === "boolean" &&
  "prioriteit" in x && (x.prioriteit === "laag" ||
  x.prioriteit === "normaal" || x.prioriteit === "hoog");
}

export function laadTaken(): Taak[] {
 if (!existsSync(pad)) return [];
 const data: unknown = JSON.parse(readFileSync(pad, "utf8"));
 if (!Array.isArray(data) || !data.every(isTaak)) {
  throw new Error("Ongeldig takenbestand");
 }
 if (new Set(data.map(t => t.id)).size !== data.length) {
  throw new Error("Dubbele ID's in takenbestand");
 }
 return data;
}

export function bewaarTaken(taken: Taak[]): void {
 mkdirSync("data", { recursive: true });
 writeFileSync(pad, JSON.stringify(taken, null, 2), "utf8");
}