function eerste<T>(lijst: T[]): T | undefined {
 return lijst[0];
}
function lees<T, K extends keyof T>(obj: T, key: K): T[K] {
 return obj[key];
}
type Taak = { id: number; titel: string; klaar: boolean };
type Wijziging = Partial<Omit<Taak, "id">>;
const wijziging: Wijziging = { klaar: true };
const taak: Taak = { id: 1, titel: "Git", klaar: false };
const telling: [string, number] = ["Open", 2];
const labels: Record<"laag" | "hoog", string> = {
 laag: "Rustig", hoog: "Dringend"
};
console.log(eerste([10, 20]), eerste<string>([]));
console.log(lees(taak, "titel"), telling[1]);
console.log({ ...taak, ...wijziging }, labels.hoog);