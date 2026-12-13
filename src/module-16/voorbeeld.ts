import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
const rl = createInterface({ input: stdin, output: stdout });
try {
 const naam = (await rl.question("Naam: ")).trim();
 console.log(naam ? `Hallo ${naam}` : "Geen naam");
} finally {
 rl.close();
}