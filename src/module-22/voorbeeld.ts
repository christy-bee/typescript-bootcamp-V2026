type Status = "open" | "klaar";
function statusLabel(status: Status): string {
 switch (status) {
 case "open": return "Nog doen";
 case "klaar": return "Afgerond";
 }
}
console.log(statusLabel("open"));
console.log(statusLabel("klaar"));