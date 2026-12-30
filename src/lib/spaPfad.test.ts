import { describe, expect, it } from "vitest";
import { urspruenglicheAdresse } from "./spaPfad";

describe("urspruenglicheAdresse", () => {
  it("stellt den Pfad aus ?p= wieder her", () => {
    expect(urspruenglicheAdresse("/moosburg/", "?p=/rathaus/kontakt", "")).toBe("/moosburg/rathaus/kontakt");
  });

  it("nimmt Abfrage und Anker mit", () => {
    expect(urspruenglicheAdresse("/moosburg/", "?p=/mein-moosburg/firmen&q=kategorie=baecker~and~q=brot", "#liste")).toBe(
      "/moosburg/mein-moosburg/firmen?kategorie=baecker&q=brot#liste",
    );
  });

  it("lässt Adressen ohne p in Ruhe, auch wenn ein Parametername auf p endet", () => {
    expect(urspruenglicheAdresse("/moosburg/rathaus/termin-buchen", "?step=2", "")).toBeNull();
    expect(urspruenglicheAdresse("/moosburg/", "", "")).toBeNull();
    expect(urspruenglicheAdresse("/moosburg/mein-moosburg/firmen", "?q=p=1", "")).toBeNull();
  });
});
