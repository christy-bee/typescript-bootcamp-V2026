function leesNamen(tekst: string | null): string[] {
 if (tekst === null) return [];
 const data: unknown = JSON.parse(tekst);
 if (!Array.isArray(data) ||
 !data.every(x => typeof x === "string")) {
 throw new Error("Ongeldige opslag");
 }
 return data;
}
console.log(leesNamen('["Git","CSS"]'));
console.log(leesNamen(null));