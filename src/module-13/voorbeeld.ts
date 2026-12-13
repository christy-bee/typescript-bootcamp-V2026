interface Telbaar {
 verhoog(): void;
 lees(): number;
}
class Teller implements Telbaar {
 private waarde = 0;
 constructor(public readonly naam: string) {}
 verhoog(): void { this.waarde++; }
 lees(): number { return this.waarde; }
}
class StudieTeller extends Teller {
 constructor() { super("Studie"); }
}
const teller = new StudieTeller();
teller.verhoog();
teller.verhoog();
console.log(teller.naam, teller.lees());