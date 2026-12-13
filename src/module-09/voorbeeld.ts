type Resultaat =
 | { ok: true; waarde: number }
 | { ok: false; fout: string };
function leesAantal(x: unknown): Resultaat {
 if (typeof x === "number" &&
 Number.isInteger(x) && x > 0) {
 return { ok: true, waarde: x };
 }
 return { ok: false, fout: "Ongeldig aantal" };
}
for (const invoer of [5, "5", null]) {
 const r = leesAantal(invoer);
 if (r.ok) console.log(r.waarde);
 else console.log(r.fout);
}