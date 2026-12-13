import test from "node:test";
import assert from "node:assert/strict";
import { voegToe, wijzigStatus, verwijder } from "./service.js";

test("toevoegen behoudt de originele lijst", () => {
 const lijst = voegToe([], { titel: "Git", prioriteit: "hoog" });
 const nieuw = voegToe(lijst, { titel: "TS", prioriteit: "laag" });
 assert.equal(lijst.length, 1);
 assert.equal(nieuw.length, 2);
 assert.notEqual(nieuw[0]?.id, nieuw[1]?.id);
});

test("lege titel wordt geweigerd", () => {
 assert.throws(() => voegToe([], { titel: " ", prioriteit: "laag" }));
});

test("status wijzigen en verwijderen", () => {
 const lijst = voegToe([], { titel: "Git", prioriteit: "hoog" });
 const id = lijst[0]!.id;
 assert.equal(wijzigStatus(lijst, id, true)[0]?.klaar, true);
 assert.equal(verwijder(lijst, id).length, 0);
});