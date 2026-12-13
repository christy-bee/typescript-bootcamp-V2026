interface Profiel { naam: string; punten: number }
function isProfiel(x: unknown): x is Profiel {
 return typeof x === "object" && x !== null &&
 "naam" in x && typeof x.naam === "string" &&
 "punten" in x && typeof x.punten === "number" &&
 Number.isFinite(x.punten);
}
const tekst = '{"naam":"Sam","punten":10}';
const data: unknown = JSON.parse(tekst);
if (isProfiel(data)) {
 console.log(data.naam, data.punten);
} else {
 console.log("Ongeldige gegevens");
}