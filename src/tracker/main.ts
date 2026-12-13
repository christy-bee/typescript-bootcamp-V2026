import type { Taak } from "./model.js";
import { voegToe, wijzigStatus, verwijder } from "./service.js";
import { TaakStatistiek } from "./statistiek.js";   // nieuw

let taken: Taak[] = [];
taken = voegToe(taken, { titel: "Git", prioriteit: "hoog" });
taken = voegToe(taken, { titel: "CSS", prioriteit: "laag" });
taken = wijzigStatus(taken, 1, true);
console.table(taken);
console.log(new TaakStatistiek().telOpen(taken));
taken = verwijder(taken, 2);
console.table(taken);

try {
 voegToe(taken, { titel: " ", prioriteit: "laag" });
} catch (fout: unknown) {
 console.log(fout instanceof Error ? fout.message : "Fout");
}