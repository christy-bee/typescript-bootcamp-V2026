const formulier = document.querySelector("#formulier");
const invoer = document.querySelector("#titel");
const lijst = document.querySelector("#lijst");
const melding = document.querySelector("#melding");

if (!(formulier instanceof HTMLFormElement) ||
 !(invoer instanceof HTMLInputElement) ||
 !(lijst instanceof HTMLUListElement) ||
 !(melding instanceof HTMLParagraphElement)) {
 throw new Error("HTML-element ontbreekt");
}

const veiligeLijst = lijst;
const sleutel = "bee-tracker-namen-v1";
let namen: string[] = [];
let beschikbaar = true;

try {
 const tekst = localStorage.getItem(sleutel);
 const data: unknown = tekst === null ? [] : JSON.parse(tekst);
 if (!Array.isArray(data) || !data.every(x => typeof x === "string")) {
  throw new Error("Ongeldige opslag");
 }
 namen = data;
} catch {
 melding.textContent = "Opslag niet beschikbaar of beschadigd";
 beschikbaar = false;
}

function render(): void {
 veiligeLijst.replaceChildren();
 for (const naam of namen) {
  const li = document.createElement("li");
  li.textContent = naam;
  veiligeLijst.append(li);
 }
}

render();

formulier.addEventListener("submit", event => {
 event.preventDefault();
 const titel = invoer.value.trim();
 if (!beschikbaar || !titel) return;
 const nieuw = [...namen, titel];
 try {
  localStorage.setItem(sleutel, JSON.stringify(nieuw));
  namen = nieuw;
  render();
  invoer.value = "";
  melding.textContent = "Opgeslagen";
 } catch {
  melding.textContent = "Opslaan mislukt";
 }
});