# Design-System Moosburg

*Lebendes Dokument. Änderungen bitte mit Datum vermerken.*

---

## Grundhaltung — "Hybrid mit Rollen" (Option C aus Entscheidungsrunde 1)

Eine Marke, zwei Dichten.

- **Identity-Flächen** (Homepage-Hero, Zu Besuch, Mitgestalten, Portraits, Landing-Pages): Das Brand-Briefing voll ausspielen — die Themenfarbe der Seite großflächig, große Serifen-Titel in Satzschreibung, Madelon Script als genau ein Akzent pro Seite, Rainbow-Stripe nur im Seitenkopf der Website.
- **Service-Flächen** (Dienstleistungen A–Z, Rathaus-Details, Tabellen, Formular-Ansichten): Ruhig auf Cream/Weiß, Rot nur für CTAs und Akzente, keine Script-Elemente. Peter Praktisch darf nicht von Typografie abgelenkt werden.

Die Design-Tokens sind für beide Flächen identisch — nur die **Frequenz** der Brand-Gesten unterscheidet sich.

---

## Farben

**Die Tokens stehen nicht mehr hier.** Quelle ist `moosburg-design/css/theme.css`,
nachzulesen im Showcase des Repos; die freigegebenen Paare prüft dort
`npm run kontrast`. Eine zweite Tabelle hier wäre eine zweite Wahrheit, und sie
war es auch: `ink-muted` stand hier noch auf `#888`, im Kanon seit August 2026
auf `#6f6b63`.

Was für diesen Prototyp gilt, und nur das:

**Farbe nach Gegenstand, nicht nach Bereich.** Die Zuordnung steht als Register in
`src/lib/farbregister.ts`: Tiefrot für Rat und Feste, Erdbraun für Bauen, Boden und
Geschichte, Nachtblau für Geld, Wahlen und Recht, Isar-Petrol für Wege, Wasser und
Ankommen, Tannengrün für Natur, Aubergine für Bildung, Kultur und Begegnung,
Gold-700 für Mitmachen, Tinte für Übersichten und Verzeichnisse. Dieselben Farben
tragen dieselben Gegenstände im Stadtrat und im Data Hub.

Nach Bereich zu färben war die Alternative und ist verworfen: dann hätte „Mein
Moosburg" eine Farbe, und Veranstaltungen, Schulen und Radwege sähen gleich aus,
obwohl sie nichts gemeinsam haben.

**Service-Seiten tragen keine Fläche.** Rathaus und alles darunter bleibt Creme.

**`red-600` ist keine Themenfarbe**, sondern die Hinweis-Fläche für Stellen mit
Aufmerksamkeitscharakter: Jubiläen, besondere Feste. Höchstens eine pro Seite. Rot
bleibt sonst Bedienfarbe, nicht Flächenfarbe.

**Flächenfolge:** über die ganze Breite oder gar nicht, höchstens eine dunkle Fläche
pro Bildschirm, zwei dunkle nie direkt aneinander. Wo die Zuordnung das verletzen
würde, wird eine der beiden Creme — so auf „Moosburg entdecken", „Partnerstädte",
„Geschichte & Erinnerung" und „Stadtfinanzen".

**Rainbow-Streifen** (`rb-1` bis `rb-9`): nie als Gradient, immer als 9-Segment-Reihe
in fester Reihenfolge, 4 px. **Seit dem 26.09.2026 nur noch im Seitenkopf der
Website** (`Header`). Steht der Regenbogen dort, schließt er keine Zwischenebene mehr
ab; vorher standen bis zu fünf Stripes auf einer Seite.

---

## Typografie

### Familien

- **Source Serif 4** (serif, variable via `@fontsource-variable`, Import über
  `/opsz.css`) — Display und Headlines, **in Satzschreibung**. Der `opsz`-Import ist
  Absicht: ohne die Achse der optischen Größen bekämen die großen Titel die Zeichnung
  der Lesegröße.
- **Atkinson Hyperlegible Next** (sans, variable) — Body, UI, Labels, Buttons.
- **Madelon Script** (self-hosted OTF) — Script-Akzent. Nur groß, nur einmal pro
  Layout, überlappend mit dem Serifen-Titel.

Playfair und Inter sind seit dem 26.09.2026 aus dem Kanon: Inter war als
austauschbare Standardschrift aufgefallen, Atkinson ist auf Lesbarkeit hin
entworfen.

**Versalien gibt es nicht mehr** — eine einzige Ausnahme: die H1 der Startseite
(`Moosburg an der Isar`, Klasse `.headline--versal`). Ein Ortsname als Signatur,
einmal im ganzen Auftritt.

### Skala

| Klasse | Größe | Einsatz |
|---|---|---|
| `text-[4rem]` / `display-1` | 64px | Homepage-Hero, Seiten-H1 in Identity-Flächen |
| `text-[3rem]` / `display-2` | 48px | Section-Opener |
| `text-[2.25rem]` / `display-3` | 36px | H2 |
| `text-xl` - `text-2xl` | 20–24px | H3, Intro-Leads |
| `text-base` | 16px | Body |
| `text-sm` | 14px | Meta, Kompakt-Tabellen |
| `eyebrow` (Custom) | 14px | Kategoriezeile, Satzschreibung |

### Regel-Sätze

- `.headline` — Source Serif 4, Satzschreibung, Line-Height 1.05
- `.script-accent` — Madelon, einmal pro Seite, 4–8× so groß wie Body
- `.eyebrow` — Atkinson 600, Satzschreibung, 14px; steht nur dort, wo die Zeile etwas anderes sagt als die Überschrift darunter

---

## Spacing & Layout

- Container: `max-w-7xl mx-auto px-4 lg:px-8`
- Vertikale Rhythmik: Sektionen `py-12` (kompakt) bis `py-20` (Hero/Identity)
- Großzügiger Whitespace — CLAUDE.md §2 sagt ausdrücklich "Bochum-/Ulm-Niveau, nicht Freiburg-Dichte"

## Radii

- Buttons/Input (Pille): `rounded-full` oder `rounded-[22px]`
- Cards: `rounded-xl` (14px) — solide, nicht zu weich
- Kleine UI-Elemente (Chips, Badges): `rounded-md` (8px)

## Shadows

- `shadow-soft` für Hover-Karten
- `shadow-lift` für Modal/Dropdown
- Ruhephase hat keine Schatten — Schatten ist ein Interaktionssignal

---

## Iconografie

**Phosphor Icons** (`@phosphor-icons/react`, MIT). ~1.500 Icons mit runden Abschlüssen —
freundlicher als eine rein geometrische Strichfamilie und damit näher an Cremeweiß,
Serifen-Titel und Regenbogenstreifen. Ersetzt Tabler seit 0.40.

- Service-Kacheln: 24px oder 28px, Gold oder Rot je nach Kontext
- Inline-Icons (Telefon, Adresse): 16px, `ink-muted`
- Große Illustration: 40–48px in kreisrundem Badge (`bg-red-50`/`bg-gold-100`)

### Gewichte

Phosphor steuert die Strichstärke über `weight`, nicht über `stroke`. Erlaubt sind
**genau drei**:

| `weight` | Einsatz |
|---|---|
| `light` | große, zurückhaltende Icons ab ~32px |
| `regular` | Standard, praktisch überall |
| `bold` | kleine Icons unter 16px, Häkchen, Pfeile in Buttons |

`thin`, `fill` und `duotone` sind **nicht in Gebrauch und werden beim Build entfernt**
(`phosphorTrimWeights` in `vite.config.ts`). Jedes Phosphor-Icon liefert sonst alle sechs
Gewichte als Map mit — bei 157 verwendeten Icons rund 265 kB, die nie gerendert werden.
Wer ein viertes Gewicht einführt, muss `USED_WEIGHTS` dort ergänzen, sonst rendert das
Icon leer.

### Auswahlregeln

- **Ein Icon, eine Bedeutung.** Kein Glyph zweimal für verschiedene Ziele. Ein Audit fand
  zehn solcher Kollisionen, u. a. denselben Handschlag für *Heiraten* und *Ehrenamt*.
- **Metapher vor Verfügbarkeit.** Eine abwehrende Handfläche für *Pflege & Alter* oder ein
  Wolkenkratzer für das Firmenverzeichnis einer 19.000-Einwohner-Stadt sind
  Namenstreffer, keine Bedeutungstreffer.
- **Kein Funkel-Icon.** `Sparkle` und Verwandte sind als KI-Signet verbrannt und
  insbesondere für personalisierte Inhalte tabu — dort `UserCheck`.
- **Konfessionsfrei bleiben.** Für *Im Trauerfall* steht `HandHeart` (Anteilnahme), nicht
  Kreuz oder Kerze.

---

## Textrhythmus

Diese Regeln stammen aus einem Audit, das gezielt nach maschinell wirkenden Stellen
gesucht hat (0.39). Der Befund: Das Vokabular war unauffällig — keine Werbe-Adjektive wie
„vielfältig" oder „umfassend" —, aber der **Rhythmus** war es nicht.

- **Gedankenstrich sparsam.** Er war 314-mal im Einsatz, in 74,5 % aller Intros genau
  einmal, immer als Drehpunkt zwischen Aufzählung und Nutzenversprechen. Zum Vergleich:
  Die aus den Altseiten übernommenen Firmenbeschreibungen (`firmen.ts`, 1.406 Texte)
  verwenden ihn **kein einziges Mal**. Je nach Satzbau Punkt, Doppelpunkt oder Komma —
  aber nicht überall dasselbe Ersatzzeichen.
- **Nicht jedes Intro gleich lang.** Die 51 Intros lagen bei 17,6 Wörtern Mittel mit einer
  Streuung von 4,4; über die Hälfte in einem einzigen Fünf-Wort-Fenster. Acht Wörter sind
  erlaubt, dreißig auch.
- **Aufzählungen bleiben.** Sie tragen die Scanbarkeit — man sieht sofort, was einen auf
  der Seite erwartet. Das Muster war der Gedankenstrich dahinter, nicht die Liste davor.
- **Keine Floskel-Abbinder.** „auf einen Blick", „an einem Ort", „der rote Faden",
  „den passenden Einstieg" standen am Ende von 23,5 % aller Intros.
- **Überschriften dürfen länger als fünf Wörter sein.** Alle 62 H2 lagen zwischen einem
  und fünf Wörtern — keine einzige darüber. Das ist keine Regel, das war ein Reflex.
- **Nichts zweimal sagen.** 17,6 % der Intros hatten weiter unten auf derselben Seite eine
  fast wortgleiche Wiederholung.

---

## Bildsprache

- Warm, authentisch, lokale Substanz — Altstadt, Isar, Menschen, Brauchtum
- Konsistente Farb-Nachbearbeitung — warme Mitten, nicht überzogene Sättigung
- **Kein Text auf abgedunkeltem Foto und kein Verlauf darüber.** Der Nachweis steht
  klein unter dem Bild. Früher lag der Titel über dem Bild; das kostet das Bild und
  macht den Text trotzdem nicht sicher lesbar.
- Die Stadtserie vom 21.09.2026 liegt in `public/images/stadt/`, je Motiv in 1200 und
  2400 px, Nachweis „Ben Arya Gruber". Ein Motiv je Bereich, nicht mehrfach genutzt.
- **Gesichter-Regel ausgesetzt** (26.09.2026): Die Regel „mindestens einmal pro Seite
  ein menschliches Gesicht" gilt vorerst nicht, weil keine der 32 Aufnahmen Menschen
  von vorn zeigt. Personenfotos werden nachgeliefert, dann wird die Regel neu
  bewertet.
- Nie als generisches Stock-Wallpaper hinter Text — Bild ist Inhalt, nicht Dekoration

### Bildregister (ab 0.46)

Alle Fotos der Stadtserie stehen in `src/data/bilder.ts`, Schlüssel ist der
Dateiname ohne Größe. Dort und nur dort stehen Titel, Format, Fokuspunkt, Ort
und Nachweis. Die Seiten nennen nur `bild="muenster-laterne-8937"`.

Vorher standen die Pfade in fünfzehn Aufrufen und der Nachweis daneben. Jede
weitere Angabe hätte man fünfzehnmal wiederholen müssen, und eine Korrektur am
Nachweis wäre an vierzehn Stellen liegen geblieben.

**Ein Ort steht nur dort, wo das Motiv ihn eindeutig zeigt.** Die Aufnahmeorte
der übrigen Fotos liegen nicht vor; geraten wird nicht, auch nicht „Altstadt“.
Lieber keine Ortszeile als eine falsche.

**Der Fokus ist Pflicht bei jedem Bild, das flacher zugeschnitten wird** als das
Original, also in Stadtfenster, C2-Köpfen und der Jubiläumskarte. Er wird am
gebauten Stand bei 390 px geprüft, nicht gerechnet.

### Bildunterschrift (ab 0.46)

`Bildunterschrift.tsx`, liest aus dem Register: Titel in der Titelschrift
kursiv, darunter Ort, Monat und Jahr, Nachweis.

**Der Ort ist ein Weg, kein Schmuck.** Hat das Foto einen Kartenpunkt, führt er
als Link auf `/mein-moosburg/stadtplan?pin=<id>`; der Stadtplan springt dorthin,
schaltet die Ebene ein und öffnet das Popup. Ohne Punkt steht der Ort als Text,
ohne Ort keine Stecknadel.

**Option C, die Handschrift-Notiz** (`BildNotiz`), zeigt auf ein Einzelelement
im Bild und steht dabei außerhalb des Bildes; nur die Pfeilspitze reicht heran.
Höchstens eine pro Bildschirm, nie in einem Seitenkopf, dort steht schon die
Überlappung. Der Text steht zusätzlich als `sr-only` in der Unterschrift, damit
nichts nur in der Handschrift steht. Am Handy als Zeile über dem Bild, ohne
Pfeil. Einmal im Einsatz (Einkaufen & Märkte), bis entschieden ist, ob C bleibt.

### Goldrahmen (ab 0.46)

`GoldRahmen.tsx` legt vier Linien über ein Bild, ohne dessen Layout zu ändern.
Gerechnet ist er ein Stellvertreter; die Handzeichnung kommt nach.

**Warum vier Linien und kein Rechteck.** Jede Kante liegt in einem eigenen
Koordinatensystem von (0,0) nach (länge,0) und wird an ihren Platz gedreht. So
streckt sich beim Formatwechsel nur die Länge, und das Zittern bleibt gleich
stark, ob das Bild 2:3 oder 16:7 ist. Ein gezeichneter Gesamtrahmen würde platt
gedrückt. Wenn Benedicts Datei kommt, wechselt nur die Quelle der vier Linien.

**Warum ein Strich und keine Fläche.** Nur eine Mittellinie mit `stroke` hält
die Strichstärke beim Strecken (`vector-effect: non-scaling-stroke`), und nur
ein Strich lässt sich beim Überfahren nachzeichnen.

| Platzierung | Rahmen |
|---|---|
| Kopf C1 und C2 | versetzt, nach rechts |
| Bild in der Spalte (Wahrzeichen) | versetzt, vom Text weg; nur der erste Block |
| Diptychon | einer, nur um das Querformat |
| Karten | `zeigen="hover"`, im Ruhezustand ohne Rahmen |
| Stadtfenster, Fläche Rot-600, Bilder unter 200 px, Service-Seiten | keiner |

**Höchstens ein ruhender Rahmen pro Bildschirm**; Hover-Rahmen zählen nicht. Auf
der Seite des Versatzes 12 px mehr Abstand, damit die Linie nichts kreuzt. Über
die volle Breite gibt es keinen Rahmen: dort fehlen die Seiten, und eine
einzelne Linie oben oder unten wäre der verbotene Kantenakzent.

Die Ecken-Variante (`art="ecken"`) ist gebaut, aber nirgends gesetzt; sie lässt
sich mit `?rahmen=ecken` vorführen.

### Stadtfenster (ab 0.46)

Flacher Bildstreifen über die ganze Breite, `clamp(220px, 33vw, 480px)`, mit der
Unterschrift in der Inhaltsspalte. Kein Text darauf, kein Rahmen.

**Er zählt wie eine dunkle Fläche:** nie direkt an einem Band, einer
Tinte-Fläche oder dem Fuß, höchstens einer pro Bildschirm. Nur auf Zu Besuch und
der Startseite, nie auf Service-Seiten — dort soll ein Bild danebenstehen und
nicht den Weg unterbrechen.

### Diptychon (ab 0.46)

Hochformat schmal links (0,62 zu 1), Querformat rechts und 36 px tiefer, eine
gemeinsame Unterschrift. Gleiche Oberkanten ließen die beiden als zwei Einträge
lesen statt als ein Bild in zwei Teilen. Nur ein Rahmen, am Querformat. Am Handy
bleiben beide nebeneinander, solange jedes etwa 150 px behält.

### Scroll-Effekte (ab 0.46)

`useScrollFortschritt` schreibt `--p` von 0 auf 1 ans Element, `BildEffekt`
macht daraus Scharfstellen oder Zoom. Kein `animation-timeline`: Firefox kann es
nur hinter einem Schalter, und ein Effekt, der in einem Browser fehlt, ist
schlechter als einer, der überall gleich läuft.

Nie zwei Effekte an einem Bild, nie mehr als einer pro Bildschirm, nie im
Seitenkopf. Bei „Bewegung reduzieren“ steht `--p` auf 1 und es wird kein
Listener angemeldet; die Seite ist dann vollständig und in Ruhe.

**Noch nicht entschieden:** A Scharfstellen oder C Zoom. Beide sind gebaut,
umschaltbar über `?fx=schaerfe`, `?fx=zoom8`, `?fx=zoom12`, `?fx=zoom16`,
`?fx=aus`. Nach der Wahl fällt der andere weg.

### Federzeichnungen (ab 0.42)

Handgezeichnete Moosburger Gebäude als ruhiger Grund auf einfarbigen Flächen. Quellen in
`design-handoff/.../assets/sketch_svg/`, optimierte Fassungen in `public/sketches/`
(SVGO mit `floatPrecision: 0`, spart 67–70 %). Eingebunden über `SketchGround`, nicht als
`<img>`: `mask-image` hält die Datei extern und lässt sie trotzdem eine Token-Farbe annehmen.

**Sie ergänzen Fotos, sie ersetzen sie nicht.** Der Foto-Hero bleibt unangetastet — eine
Strichzeichnung kann etwas, das ein Foto nicht kann: hinter Text stehen, ohne um
Aufmerksamkeit zu kämpfen. Sie hat keine tonale Masse, nur Linien.

Deckkraft je Grund (am gebauten Stand ermittelt, nicht gerechnet — dieselbe Zahl wirkt auf
Creme deutlich leiser als auf Ink):

| Grund | Farbe | Deckkraft |
|---|---|---|
| Creme / Creme-Dark | Ink | 11 % |
| Ink | Creme | 13 % |
| Gold-500 | Creme | 22 % |
| Rot-900 / Rot-600 | Creme | 16 % |

Regeln:

- **Ein Motiv je Seite**, angeschnitten unten rechts. Ab `sm` sichtbar, darunter verschmiert die Feder.
- **Kein zweites Motiv desselben Gebäudes im selben Hub.** `muensterA` steht in Zu Besuch,
  `muensterB` deshalb nur auf der Fehlerseite.
- **Keine Gebäude mit Beschriftung.** `pubB` trägt den Schriftzug „THE PUB"; ein einzelner
  Betriebsname gehört nicht ins Seitendesign. Darum `pubD`/`pubE`.
- **Nicht auf jede dunkle Fläche.** Rund 24 Ink-/Rot-Flächen tragen bewusst keine — flächendeckend
  wird die Zeichnung zur Tapete, genau die Abnutzung, die die Rose auf 64 Eyebrows hatte.
- **Nicht bei schwerem Thema.** Geschichte & Erinnerung hat einen roten Kopf und bleibt leer,
  weil die zweite Seitenhälfte das Stalag VII A behandelt.

Belegte Motive (Stand 0.44), damit nicht jedes Mal alles neu gesichtet wird:

| Motiv | Seite | Fläche |
|---|---|---|
| `rathausB` | Rathaus (Hub) | Creme-Kopf |
| `rathausC` | Stadtrat · Stadtfinanzen | Rot-Kopf · Gold-Kopf |
| `buechereiA` | Familie & Bildung | Rot-Kopf |
| `muensterA` | Moosburg entdecken | Ink-Spotlight |
| `muensterB` | Fehlerseite | Creme-Kopf |
| `griesA` | Neu in Moosburg | Creme-Kopf |
| `griesB` | Veranstaltungs-Highlights | Gold-Kopf |
| `hirschenA` | Bauen & Wohnen | Creme-Kopf |
| `hirschenB` | Einkaufen & Märkte | Ink-Spotlight |
| `kaufhausWeinerA` | Unternehmen & Gewerbe | Creme-Kopf |
| `pubD` | Essen & Trinken | Rot-Spotlight |
| `pubE` | Stadtführungen | Ink-Spotlight |

Ungenutzt und verfügbar: `rathausA`, `buechereiB`–`E`, `pubA`, `pubC`.

---

## Komponenten-Konventionen

- Alle Komponenten in `src/components/ui/*` (Primitives) und `src/components/*` (Seiten-Teile)
- Props ähneln shadcn-Stil (variant, size) wo sinnvoll
- Kein CSS-in-JS — alles Tailwind über die Design-Tokens
- Keine inline-Farbwerte außerhalb `index.css` — immer Token verwenden

### Abschnitts-Überschriften haben zwei Stufen

`SectionHeader` kennt `size="lg"` (Vorgabe) und `size="sm"`.

- **`lg`** eröffnet ein Kapitel: große Serifen-Zeile. Die Rose vor dem Eyebrow ist
  seit dem 26.09.2026 weg — sie stand vor fast jeder Überschrift und markierte damit
  nichts mehr.
- **`sm`** führt fort oder bindet ab: kleinere Zeile, engerer Abstand, Eyebrow **ohne Rose**.

Die Rose ist ein Markenzeichen, kein Aufzählungspunkt. Vor 0.39 trug sie alle 64 Eyebrows
und markierte damit nichts mehr. Ein Formularschritt und ein Navigations-Abbinder dürfen
nicht dasselbe Gewicht haben.

### Übersichtsseiten brauchen eine Rangfolge

`HubPage` zeigt **zwei hervorgehobene Einstiege** mit Einleitungstext, alles Weitere als
kompakte Karten mit **Icon, Titel und Pfeil — ohne Fließtext**. Die Zuordnung steht in
`hubFeatured` (`src/pages/HubPage.tsx`).

Der fehlende Text ist Absicht, nicht Sparsamkeit: Ein Absatz in Kachelgröße gepresst bricht
mitten im Wort ab. Statt die Abschneidung zu reparieren, entfällt der Anlass. Die
Zwischenstufe zwischen „alle Kacheln gleich" (keine Rangfolge) und „alles als Liste"
(kein Wiedererkennen) — 0.43 nach Rückmeldung zu 0.39.

Notrufnummern laufen **nicht** in dieser Rangfolge mit, sondern stehen als eigene Leiste
darüber (`URGENT_SLUG`). Eine Kachelmatrix, in der „Notdienste" so schwer wiegt wie
„Stellenangebote", ist keine Übersicht, sondern eine Aufzählung.

Dasselbe Kartenmuster trägt die Fehlerseite (`NichtGefunden`): eine Sackgasse braucht Ausgänge,
nicht nur einen Rückweg.

### Tailwind: Grid-Tracklisten mit Unterstrich

```
✗ grid-cols-[minmax(0,2fr),minmax(0,1fr)]   → ungültiges CSS, Deklaration verworfen
✓ grid-cols-[minmax(0,2fr)_minmax(0,1fr)]
```

`grid-template-columns` ist leerzeichensepariert; in Tailwind-Arbitrary-Values maskiert
der Unterstrich das Leerzeichen. Das Komma innerhalb von `minmax(0,1fr)` bleibt. 0.39 hat
52 solcher Klassen repariert — sie hatten dazu geführt, dass jede zweispaltige Sektion
still zu einer gestapelten Spalte zusammenfiel.

---

## Accessibility

- Ziel: WCAG 2.1 AA (CLAUDE.md §2)
- Fokus-Ring: Rot-500, 2px, offset 2px, sichtbar (globaler Style in index.css)
- Ausreichend Kontrast: Rot-500 auf Cream passt, Gold-500 nur auf dunklem Grund oder als Rahmen (Gold-auf-Cream nicht für Text)
- Buttons mit Icon-only bekommen `aria-label`
- Scripte-Headlines bekommen `aria-label` mit entziffertem Text, wo der Script schwer lesbar sein könnte
