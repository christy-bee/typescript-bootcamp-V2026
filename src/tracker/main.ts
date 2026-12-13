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