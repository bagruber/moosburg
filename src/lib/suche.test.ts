import { describe, expect, it } from "vitest";
import { aufgabenToAnsprechpartner } from "@/data/ansprechpartner";
import { falte, leistungsIndex, seitenIndex, suche } from "./suche";

const seiten = seitenIndex();
const index = [...seiten, ...leistungsIndex(Object.keys(aufgabenToAnsprechpartner))];
const erster = (q: string, i = index) => suche(i, q)[0];

describe("falte", () => {
  it("macht Umlaut, Umschrift und ß gleich", () => {
    expect(falte("Müll")).toBe(falte("Muell"));
    expect(falte("Straßennamen")).toBe(falte("strassennamen"));
    expect(falte("Ver- & Entsorgung")).toBe("ver entsorgung");
  });
});

describe("suche", () => {
  it("findet das Leitbeispiel des Konzepts als Leistung, nicht nur den Bereich Rathaus", () => {
    const t = erster("führungszeugnis");
    expect(t.title).toBe("Führungszeugnis");
    expect(t.slug).toBe("rathaus/online-dienste?q=F%C3%BChrungszeugnis");
  });

  it("führt Alltagswörter auf die Seite, die sie meint", () => {
    expect(erster("ummelden").slug).toBe("rathaus/termin-buchen");
    expect(erster("müll").slug).toBe("rathaus/ver-entsorgung");
    expect(erster("öffnungszeiten").slug).toBe("rathaus/kontakt");
    expect(erster("kita").slug).toBe("mein-moosburg/familie");
    expect(erster("schlagloch").slug).toBe("mitgestalten/maengel-melden");
  });

  it("stellt den Titel vor Stichwort und Einleitung", () => {
    expect(erster("stadtrat").slug).toBe("mitgestalten/stadtrat");
    expect(erster("bauen").slug).toBe("rathaus/bauantrag");
    expect(erster("wahlen").slug).toBe("mitgestalten/wahlen");
  });

  it("verzeiht Umschrift und einen Tippfehler", () => {
    expect(erster("muell").slug).toBe("rathaus/ver-entsorgung");
    expect(erster("strassennamen").slug).toBe("thema/strassennamen");
    expect(erster("fürungszeugnis").title).toBe("Führungszeugnis");
    expect(erster("hundestuer").title).toBe("Hundesteuer");
    expect(erster("partnerstätde").slug).toBe("thema/partnerstaedte");
  });

  it("verlangt bei mehreren Wörtern, dass alle treffen", () => {
    expect(erster("kita platz").slug).toBe("lebenslage/familie-kind");
    expect(suche(index, "kita zeppelin")).toEqual([]);
  });

  it("gibt bei leerer oder fremder Eingabe nichts zurück", () => {
    expect(suche(index, "")).toEqual([]);
    expect(suche(index, "   ")).toEqual([]);
    expect(suche(index, "xyzzy")).toEqual([]);
    // Drei Buchstaben reichen nicht für eine Tippfehler-Vermutung.
    expect(suche(index, "qqq")).toEqual([]);
  });

  it("liefert höchstens acht Treffer und kommt ohne Leistungen aus", () => {
    expect(suche(index, "a").length).toBeLessThanOrEqual(8);
    expect(erster("führungszeugnis", seiten).slug).toBe("rathaus");
  });
});

describe("Stichworte", () => {
  it("gehören alle zu einer Seite, die es gibt", () => {
    // Ein Tippfehler im Schlüssel fiele sonst nie auf: Das Stichwort wäre einfach wirkungslos.
    const mitStichwort = seiten.filter((e) => e.stichworte).length;
    expect(mitStichwort).toBe(21);
  });
});
