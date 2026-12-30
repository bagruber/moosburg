import { hubs, lebenslagen, routes, themenSeiten, type Hub } from "@/routes";

/**
 * Die Suche des Prototyps, ohne Oberfläche: Index bauen, Treffer werten.
 *
 * Vorher steckte beides in der Komponente und kannte nur die 56 Seitentitel
 * mit ihren Einleitungen. „Führungszeugnis“, das Leitbeispiel des Konzepts,
 * traf nur den Bereich Rathaus, weil das Wort dort im Vorspann steht. Jetzt
 * sind auch die Leistungen aus dem Aufgabenkatalog Einträge, und die Seiten
 * tragen die Wörter, unter denen Menschen sie suchen.
 */

export type Sucheintrag = {
  title: string;
  /** Ziel ohne führenden Schrägstrich, bei Leistungen samt `?q=`. */
  slug: string;
  context: string;
  /** Gefaltet, siehe `falte`. */
  titel: string;
  stichworte: string;
  text: string;
};

/**
 * Wörter, unter denen eine Seite gesucht wird, die aber weder im Titel noch
 * in der Einleitung stehen. Die Häufig-gesucht-Chips der Startseite und die
 * Anliegen aus der Nutzerforschung (Müll, Öffnungszeiten, Baustellen,
 * Ansprechpartner, Formulare) sind der Ausgangspunkt.
 */
const STICHWORTE: Record<string, string> = {
  "rathaus/termin-buchen": "ummelden anmelden abmelden wohnsitz personalausweis perso reisepass pass ausweis kfz zulassung auto standesamt",
  "rathaus/online-dienste": "formular formulare antrag anträge bürgerservice dienstleistung leistungen",
  "rathaus/ver-entsorgung": "müll müllabfuhr müllkalender abfall tonne restmüll biotonne sperrmüll wertstoffhof altglas container wasser abwasser kehrplan",
  "rathaus/kontakt": "öffnungszeiten telefon ansprechpartner zuständig zuständigkeit organigramm adresse",
  "rathaus/bauantrag": "bauen bebauungsplan baugenehmigung",
  "rathaus/notfall": "notruf notdienst feuerwehr polizei hochwasser",
  "rathaus/stellenangebote": "job jobs arbeit stelle karriere bewerbung",
  "rathaus/satzungen": "satzung verordnung gebühren",
  "mein-moosburg/veranstaltungen": "termine events kalender fest konzert",
  "mein-moosburg/familie": "kita kindergarten krippe schule hort ferien betreuung",
  "mein-moosburg/mobilitaet": "baustelle baustellen sperrung parken parkplatz bus bahn fahrrad radweg",
  "mein-moosburg/freizeit": "verein sport freibad schwimmbad eisstadion bücherei bibliothek",
  "mein-moosburg/gesundheit": "arzt ärzte apotheke zahnarzt",
  "mein-moosburg/firmen": "firma unternehmen betrieb handwerker",
  "mitgestalten/maengel-melden": "schlagloch laterne schaden kaputt defekt",
  "mitgestalten/stadtrat": "stadtratssitzung sitzung protokoll niederschrift beschluss fraktion bürgermeister",
  "mitgestalten/haushalt": "finanzen geld schulden haushalt",
  "lebenslage/familie-kind": "kita-platz kitaplatz geburt kindergeld elterngeld",
  "lebenslage/umziehen": "umzug ummelden",
  "lebenslage/heiraten": "hochzeit trauung standesamt ehe",
  "lebenslage/trauerfall": "tod sterbefall beerdigung bestattung friedhof",
};

/**
 * Kleinbuchstaben, Umlaute und ihre Umschrift auf denselben Buchstaben: „müll“,
 * „muell“ und „mull“ sind danach dasselbe Wort, „straße“ und „strasse“ auch.
 * Beide Seiten des Vergleichs gehen durch dieselbe Faltung.
 */
export function falte(s: string): string {
  return s
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/ä|ae/g, "a")
    .replace(/ö|oe/g, "o")
    .replace(/ü|ue/g, "u")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function eintrag(title: string, slug: string, context: string, text = ""): Sucheintrag {
  return { title, slug, context, titel: falte(title), stichworte: falte(STICHWORTE[slug] ?? ""), text: falte(text) };
}

/** Die Seiten: Bereiche, Unterseiten, Lebenslagen, Themenseiten. */
export function seitenIndex(): Sucheintrag[] {
  return [
    ...(Object.keys(hubs) as Hub[]).map((h) => eintrag(hubs[h].title, h, "Hauptbereich", `${hubs[h].tagline} ${hubs[h].intro}`)),
    ...routes.map((r) => eintrag(r.title, r.slug, hubs[r.hub].title, r.intro)),
    ...lebenslagen.map((l) => eintrag(l.title, l.slug, "Lebenslage", l.intro)),
    ...themenSeiten.map((t) => eintrag(t.title, t.slug, "Themenseite", t.intro)),
  ];
}

/** Die Leistungen aus dem Aufgabenkatalog. Jede führt in die Liste der Online-Dienste, dort schon gefiltert. */
export function leistungsIndex(aufgaben: string[]): Sucheintrag[] {
  return aufgaben.map((a) => eintrag(a, `rathaus/online-dienste?q=${encodeURIComponent(a)}`, "Leistung der Verwaltung"));
}

/** Abstand nach Levenshtein, abgebrochen, sobald er `grenze` übersteigt. */
function abstand(a: string, b: string, grenze: number): number {
  if (Math.abs(a.length - b.length) > grenze) return grenze + 1;
  let zeile = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const neu = [i];
    let kleinstes = i;
    for (let j = 1; j <= b.length; j++) {
      neu[j] = Math.min(zeile[j] + 1, neu[j - 1] + 1, zeile[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      kleinstes = Math.min(kleinstes, neu[j]);
    }
    if (kleinstes > grenze) return grenze + 1;
    zeile = neu;
  }
  return zeile[b.length];
}

const beginntEinWort = (feld: string, wort: string) => feld.startsWith(wort) || feld.includes(" " + wort);

/**
 * Wie gut trifft ein einzelnes Wort den Eintrag? Kleiner ist besser, `null`
 * heißt gar nicht. Die Stufen: Titel vor Stichwort vor Einleitung, Wortanfang
 * vor Wortmitte, und ganz hinten der Tippfehler.
 */
function wertung(e: Sucheintrag, wort: string): number | null {
  if (e.titel === wort) return 0;
  if (e.titel.startsWith(wort)) return 10;
  if (beginntEinWort(e.titel, wort)) return 20;
  if (e.titel.includes(wort)) return 30;
  if (beginntEinWort(e.stichworte, wort)) return 40;
  if (beginntEinWort(e.text, wort)) return 60;
  if (e.text.includes(wort)) return 70;
  // Tippfehler erst ab fünf Buchstaben, sonst trifft „amt“ jedes „art“. Verglichen
  // wird mit dem Wortanfang in der Länge der Eingabe, damit ein Verschreiber
  // auch beim Tippen schon verziehen wird.
  if (wort.length < 5) return null;
  const grenze = wort.length >= 9 ? 2 : 1;
  let bester: number | null = null;
  for (const w of `${e.titel} ${e.stichworte}`.split(" ")) {
    if (w.length < wort.length - grenze) continue;
    for (const kandidat of [w.slice(0, wort.length), w.slice(0, wort.length + 1)]) {
      const d = abstand(wort, kandidat, grenze);
      if (d <= grenze && (bester === null || d < bester)) bester = d;
    }
  }
  return bester === null ? null : 80 + bester;
}

/**
 * Die besten Treffer für eine Eingabe. Mehrere Wörter müssen alle treffen
 * („kita platz“). Bei gleicher Wertung entscheidet die Reihenfolge im Index,
 * also Seiten vor Leistungen.
 */
export function suche(index: Sucheintrag[], eingabe: string, hoechstens = 8): Sucheintrag[] {
  const woerter = falte(eingabe).split(" ").filter(Boolean);
  if (woerter.length === 0) return [];
  const ganz = woerter.join(" ");
  const treffer: { e: Sucheintrag; w: number; i: number }[] = [];
  index.forEach((e, i) => {
    let summe = 0;
    for (const wort of woerter) {
      const w = wertung(e, wort);
      if (w === null) return;
      summe += w;
    }
    // Steht die Eingabe als Ganzes im Titel, schlägt das jede Einzelwertung.
    if (woerter.length > 1 && e.titel.includes(ganz)) summe = e.titel.startsWith(ganz) ? 10 : 30;
    treffer.push({ e, w: summe, i });
  });
  return treffer
    .sort((a, b) => a.w - b.w || a.i - b.i)
    .slice(0, hoechstens)
    .map((t) => t.e);
}
