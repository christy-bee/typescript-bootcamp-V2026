const taken: string[] = ["HTML", "Git"];
taken.push("TypeScript");

function toonTaken(lijst: string[]): void {
 for (let i = 0; i < lijst.length; i++) {
  console.log(i, lijst[i]);
 }
}

toonTaken(taken);