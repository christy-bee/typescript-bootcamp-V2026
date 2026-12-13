const invoer = " 45 ";
const tekst = invoer.trim();
const minuten = Number(tekst);
const geldig = tekst !== "" &&
 Number.isInteger(minuten) && minuten > 0;
console.log(`Minuten: ${minuten}`);
console.log(`Geldig: ${geldig}`);
console.log(" BEE ".trim().toLowerCase());