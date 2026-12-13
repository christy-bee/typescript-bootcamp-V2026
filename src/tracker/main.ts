console.log("BEE Task Tracker");
const taakTitel = "Git oefenen";
let geschatteMinuten = 45;
const voltooid = false;
console.log(taakTitel, geschatteMinuten, voltooid);

const ruweTitel = " TypeScript leren ";
console.log(`Titel: ${ruweTitel.trim()}`);

const invoer = "45";
const tekst = invoer.trim();
const minuten = Number(tekst);
const geldig = tekst !== "" &&
 Number.isInteger(minuten) && minuten > 0;
console.log(`Minuten: ${minuten}`);
console.log(`Geldig: ${geldig}`);

if (geschatteMinuten <= 0) {
 console.log("Ongeldig");
} else if (geschatteMinuten <= 30) {
 console.log("Korte taak");
} else {
 console.log("Lange taak");
}