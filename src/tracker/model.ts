export type Prioriteit = "laag" | "normaal" | "hoog";
export interface Taak {
 readonly id: number;
 titel: string;
 klaar: boolean;
 prioriteit: Prioriteit;
}
export type NieuweTaak = Omit<Taak, "id" | "klaar">;