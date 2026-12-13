type Prioriteit = "laag" | "normaal" | "hoog";
interface Taak {
 readonly id: number;
 titel: string;
 klaar: boolean;
 prioriteit: Prioriteit;
 notitie?: string;
}
const taak: Taak = {
 id: 1, titel: "Git", klaar: false,
 prioriteit: "hoog"
};

const taken: Taak[] = [taak];
taken.push({ id: 2, titel: "CSS", klaar: true, prioriteit: "laag" });

for (const t of taken) {
 console.log(t.id, t.titel, t.klaar);
}

function zoekTaak(id: number): Taak | undefined {
 return taken.find(t => t.id === id);
}
console.log(zoekTaak(1)?.titel ?? "Niet gevonden");
console.log(zoekTaak(99)?.titel ?? "Niet gevonden");

function openTaken(): Taak[] {
 return taken.filter(t => !t.klaar);
}
function verwijderTaak(id: number): Taak[] {
 return taken.filter(t => t.id !== id);
}
console.table(openTaken());
console.table(verwijderTaak(1));

function eerste<T>(lijst: T[]): T | undefined {
 return lijst[0];
}
console.log(eerste(taken)?.titel);