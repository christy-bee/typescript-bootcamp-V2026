function duur(aantal: number, perTaak = 30): number {
 return aantal * perTaak;
}
function toon(titel: string, extra?: string): void {
 console.log(extra ? `${titel}: ${extra}` : titel);
}
const dubbel = (n: number): number => n * 2;
console.log(duur(3));
console.log(duur(3, 15));
toon("Git", "oefenen");
toon("HTML");
console.log(dubbel(5));