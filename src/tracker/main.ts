import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import type { Taak, Prioriteit } from "./model.js";
import { voegToe, wijzigStatus, verwijder } from "./service.js";
import { laadTaken, bewaarTaken } from "./opslag.js";

function leesId(tekst: string): number {
 const id = Number(tekst);
 if (!tekst.trim() || !Number.isSafeInteger(id) || id <= 0) {
  throw new Error("Gebruik een positief geheel ID");
 }
 return id;
}

function leesPrioriteit(tekst: string): Prioriteit {
 if (tekst === "laag" || tekst === "normaal" || tekst === "hoog") {
  return tekst;
 }
 throw new Error("Kies laag, normaal of hoog");
}

const rl = createInterface({ input: stdin, output: stdout });

try {
 let taken: Taak[] = laadTaken();
 while (true) {
  console.log("\nBEE Task Tracker");
  console.log("1 Tonen | 2 Toevoegen | 3 Status | 4 Verwijder | 0 Stop");
  const keuze = (await rl.question("Keuze: ")).trim();
  if (keuze === "0") break;
  try {
   let nieuw = taken;
   switch (keuze) {
    case "1":
     console.table(taken);
     console.log("Open:", taken.filter(t => !t.klaar).length);
     console.log("Afgerond:", taken.filter(t => t.klaar).length);
     break;
    case "2": {
     const titel = await rl.question("Titel: ");
     const p = await rl.question("Prioriteit: ");
     nieuw = voegToe(taken, { titel, prioriteit: leesPrioriteit(p.trim()) });
     break;
    }
    case "3": {
     const id = leesId(await rl.question("ID: "));
     const status = (await rl.question("Klaar (j/n): ")).trim();
     if (status !== "j" && status !== "n") {
      throw new Error("Kies j of n");
     }
     nieuw = wijzigStatus(taken, id, status === "j");
     break;
    }
    case "4":
     nieuw = verwijder(taken, leesId(await rl.question("ID: ")));
     break;
    default:
     console.log("Onbekende keuze");
   }
   if (nieuw !== taken) {
    bewaarTaken(nieuw);
    taken = nieuw;
    console.log("Opgeslagen");
   }
  } catch (fout: unknown) {
   console.log(fout instanceof Error ? fout.message : "Fout");
  }
 }
} catch (fout: unknown) {
 console.error(fout instanceof Error ? fout.message : "Opstartfout");
 process.exitCode = 1;
} finally {
 rl.close();
}