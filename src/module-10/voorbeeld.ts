const taken = [
 { id: 1, titel: "Git", minuten: 30, klaar: true },
 { id: 2, titel: "TS", minuten: 60, klaar: false }
];
console.log(taken.find(t => t.id === 2)?.titel);
console.log(taken.filter(t => !t.klaar).length);
console.log(taken.map(t => t.titel).join(", "));
console.log(taken.reduce((som, t) => som + t.minuten, 0));
const gesorteerd = [...taken].sort((a, b) =>
 b.minuten - a.minuten);
console.log(gesorteerd[0]?.titel);
const verwijderd = taken.filter(t => t.id !== 1);
console.log(verwijderd.length);