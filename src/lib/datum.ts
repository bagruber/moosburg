/**
 * Datumsrechnung an einer Stelle. Jede Funktion bekommt ihr Datum als Argument
 * und fragt die Uhr nicht selbst: Nur so lässt sich prüfen, was am Wochenende,
 * am Jahreswechsel und an der Saisongrenze herauskommt. Vorher stand dieselbe
 * Rechnung in vier Seiten, in einer davon mit einem festen „Heute“ vom April.
 *
 * Ein Tag ohne Uhrzeit ist hier immer ein ISO-Datum (`2026-12-30`).
 */

const TAG_MS = 86_400_000;

/** ISO-Datum der Ortszeit, ohne den Sprung über UTC, den `toISOString` macht. */
export function isoTag(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * Der heutige Tag in Moosburg, nicht der des Geräts. Sonst böte der Kalender
 * kurz nach Mitternacht woanders einen Tag an, der im Rathaus schon läuft.
 */
export function heuteInMoosburg(jetzt: Date = new Date()): string {
  return jetzt.toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });
}

/** Ganze Tage von `ab` bis `ziel`, negativ, wenn `ziel` vorbei ist. */
export function tageBis(ziel: string, ab: string): number {
  return Math.round((Date.parse(ziel) - Date.parse(ab)) / TAG_MS);
}

/** Der Tag `tage` nach `ab`. */
export function tagePlus(ab: string, tage: number): string {
  return new Date(Date.parse(ab) + tage * TAG_MS).toISOString().slice(0, 10);
}

/** Die nächsten Werktage nach `ab`, also frühestens der Folgetag. Feiertage kennt die Liste nicht. */
export function naechsteWerktage(anzahl: number, ab: string): Date[] {
  const tage: Date[] = [];
  const d = new Date(`${ab}T00:00:00`);
  while (tage.length < anzahl) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) tage.push(new Date(d));
  }
  return tage;
}

/** Kalenderwoche nach ISO 8601: Die Woche gehört zu dem Jahr, in dem ihr Donnerstag liegt. */
export function kalenderwoche(d: Date): number {
  const donnerstag = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 4 - (d.getDay() || 7));
  const jahresanfang = new Date(donnerstag.getFullYear(), 0, 1);
  return Math.ceil(((+donnerstag - +jahresanfang) / TAG_MS + 1) / 7);
}

/**
 * Liegt der Tag in der Spanne von `von` bis `bis`, beide als [Monat, Tag] und
 * einschließlich? Eine Spanne darf über den Jahreswechsel laufen (Eisstadion,
 * Oktober bis März).
 */
export function inSaison(d: Date, von: [number, number], bis: [number, number]): boolean {
  const tag = (d.getMonth() + 1) * 100 + d.getDate();
  const a = von[0] * 100 + von[1];
  const b = bis[0] * 100 + bis[1];
  return a <= b ? tag >= a && tag <= b : tag >= a || tag <= b;
}
