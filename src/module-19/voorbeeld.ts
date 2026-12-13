const formulier = document.querySelector("#formulier");
const invoer = document.querySelector("#titel");
const lijst = document.querySelector("#lijst");

if (!(formulier instanceof HTMLFormElement) ||
 !(invoer instanceof HTMLInputElement) ||
 !(lijst instanceof HTMLUListElement)) {
 throw new Error("HTML-element ontbreekt");
}

formulier.addEventListener("submit", event => {
 event.preventDefault();
 const titel = invoer.value.trim();
 if (!titel) return;
 const li = document.createElement("li");
 li.textContent = titel;
 lijst.append(li);
 invoer.value = "";
});