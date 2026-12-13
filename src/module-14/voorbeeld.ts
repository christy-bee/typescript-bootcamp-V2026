function controleerTitel(tekst: string): string {
 const titel = tekst.trim();
 if (titel.length === 0) {
 throw new Error("Titel is verplicht");
 }
 return titel;
}
try {
 console.log(controleerTitel(" Git "));
 console.log(controleerTitel(" "));
} catch (fout: unknown) {
 console.log(fout instanceof Error ? fout.message : "Fout");
} finally {
 console.log("Controle afgerond");
}