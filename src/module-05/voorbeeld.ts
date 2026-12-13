const minuten = 45;
if (minuten <= 0) {
 console.log("Ongeldig");
} else if (minuten <= 30) {
 console.log("Korte taak");
} else {
 console.log("Lange taak");
}
const keuze: string = "1";
switch (keuze) {
 case "1": console.log("Tonen"); break;
 case "0": console.log("Stoppen"); break;
 default: console.log("Onbekend");
}