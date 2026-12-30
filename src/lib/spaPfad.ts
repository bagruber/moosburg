/**
 * Gegenstück zu public/404.html. GitHub Pages kennt nur Dateien; für eine
 * Adresse wie /rathaus/kontakt liefert es 404.html, und die leitet auf die
 * Startseite um, mit der eigentlichen Adresse in `?p=` und deren Abfrage in
 * `&q=`. Hier wird daraus wieder die Adresse, die jemand aufgerufen hat.
 *
 * Gibt `null` zurück, wenn es nichts wiederherzustellen gibt. Geprüft wird der
 * Parameter selbst: Die frühere Suche nach der Zeichenfolge „p=“ traf auch
 * `?step=2`, und der Parameter war danach weg.
 */
export function urspruenglicheAdresse(pfad: string, abfrage: string, anker: string): string | null {
  const params = new URLSearchParams(abfrage);
  if (!params.has("p")) return null;
  const p = params.get("p") ?? "";
  const q = params.get("q") ?? "";
  return pfad.replace(/\/$/, "") + p.replace(/~and~/g, "&") + (q ? "?" + q.replace(/~and~/g, "&") : "") + anker;
}
