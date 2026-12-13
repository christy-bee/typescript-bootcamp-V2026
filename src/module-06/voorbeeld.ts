const taken: string[] = ["HTML", "Git"];
taken.push("TypeScript");
for (let i = 0; i < taken.length; i++) {
 console.log(i, taken[i]);
}
for (const taak of taken) {
 if (taak === "Git") continue;
 console.log(taak);
}
let teller = 3;
while (teller > 0) {
 console.log(teller);
 teller--;
}