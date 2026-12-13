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
const kopie: Taak = { ...taak, klaar: true };
console.log(taak.klaar, kopie.klaar);
console.log(taak.notitie ?? "Geen notitie");