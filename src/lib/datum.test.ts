import { describe, expect, it } from "vitest";
import { heuteInMoosburg, inSaison, isoTag, kalenderwoche, naechsteWerktage, tageBis, tagePlus } from "./datum";

describe("heuteInMoosburg", () => {
  it("nimmt den Tag in Moosburg, nicht den in UTC", () => {
    // 23:30 UTC am 30.12. ist in Moosburg schon der 31.
    expect(heuteInMoosburg(new Date("2026-12-30T23:30:00Z"))).toBe("2026-12-31");
    expect(heuteInMoosburg(new Date("2026-07-01T21:59:00Z"))).toBe("2026-07-01");
    expect(heuteInMoosburg(new Date("2026-07-01T22:00:00Z"))).toBe("2026-07-02");
  });
});

describe("tageBis und tagePlus", () => {
  it("zählt ganze Tage, auch über die Zeitumstellung und den Jahreswechsel", () => {
    expect(tageBis("2026-05-15", "2026-04-25")).toBe(20);
    expect(tageBis("2026-03-30", "2026-03-28")).toBe(2);
    expect(tageBis("2027-01-02", "2026-12-30")).toBe(3);
  });

  it("wird negativ, wenn die Frist vorbei ist", () => {
    expect(tageBis("2026-02-28", "2026-04-25")).toBe(-56);
  });

  it("sind Umkehrungen voneinander", () => {
    expect(tagePlus("2026-12-30", 3)).toBe("2027-01-02");
    expect(tageBis(tagePlus("2026-10-24", 13), "2026-10-24")).toBe(13);
  });
});

describe("naechsteWerktage", () => {
  it("beginnt am Folgetag und überspringt das Wochenende", () => {
    // Der 30.12.2026 ist ein Mittwoch.
    expect(naechsteWerktage(4, "2026-12-30").map(isoTag)).toEqual(["2026-12-31", "2027-01-01", "2027-01-04", "2027-01-05"]);
  });

  it("bietet an einem Freitag erst den Montag an", () => {
    expect(naechsteWerktage(1, "2026-12-11").map(isoTag)).toEqual(["2026-12-14"]);
  });
});

describe("kalenderwoche", () => {
  it("rechnet am Jahreswechsel nach ISO 8601", () => {
    expect(kalenderwoche(new Date(2026, 11, 30))).toBe(53);
    expect(kalenderwoche(new Date(2027, 0, 3))).toBe(53);
    expect(kalenderwoche(new Date(2027, 0, 4))).toBe(1);
    // Der 29.12.2025 ist ein Montag und gehört schon zur ersten Woche 2026.
    expect(kalenderwoche(new Date(2025, 11, 29))).toBe(1);
  });
});

describe("inSaison", () => {
  it("schließt beide Grenztage ein", () => {
    expect(inSaison(new Date(2026, 3, 15), [4, 15], [9, 15])).toBe(true);
    expect(inSaison(new Date(2026, 8, 15), [4, 15], [9, 15])).toBe(true);
    expect(inSaison(new Date(2026, 8, 16), [4, 15], [9, 15])).toBe(false);
  });

  it("läuft über den Jahreswechsel", () => {
    expect(inSaison(new Date(2026, 11, 30), [10, 1], [3, 15])).toBe(true);
    expect(inSaison(new Date(2027, 1, 1), [10, 1], [3, 15])).toBe(true);
    expect(inSaison(new Date(2026, 5, 1), [10, 1], [3, 15])).toBe(false);
  });
});
