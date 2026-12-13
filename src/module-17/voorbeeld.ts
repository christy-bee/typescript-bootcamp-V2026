async function laadNaam(): Promise<string> {
 return "BEE";
}
const resultaten = await Promise.all([
 laadNaam(), Promise.resolve("TypeScript")
]);
console.log(resultaten.join(" - "));