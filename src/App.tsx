import { lazy, type ComponentType } from "react";
import { Routes, Route } from "react-router-dom";
import { PageLayout } from "@/components/PageLayout";
import { HomePage } from "@/pages/HomePage";
import { HubPage } from "@/pages/HubPage";
import { NichtGefunden } from "@/pages/NichtGefunden";
import { hubs, type Hub } from "@/routes";

/**
 * Lädt eine Seite erst, wenn jemand sie aufruft. Vorher lagen alle Seiten samt
 * Firmenverzeichnis in einer Datei von 1,8 MB, die auch die Startseite holte.
 * `name` ist der Export der Seitendatei; ein Tippfehler fällt beim Typecheck auf.
 */
function lade<N extends string>(modul: () => Promise<Record<N, ComponentType>>, name: N) {
  return lazy(() => modul().then((m) => ({ default: m[name] })));
}

/**
 * Adresse → Seite. Die einzige Stelle, die beides zusammenführt:
 * `scripts/generate-sitemap.mjs` liest diese Tabelle, der Rauchtest die
 * Sitemap. Titel, Einleitung und Icon je Adresse stehen in `routes.ts`.
 * Startseite und die vier Bereiche sind nicht dabei, sie gehören zum Einstieg.
 */
const seiten = {
  "rathaus/termin-buchen": lade(() => import("@/pages/flagship/TerminBuchen"), "TerminBuchen"),
  "rathaus/online-dienste": lade(() => import("@/pages/flagship/OnlineDienste"), "OnlineDienste"),
  "rathaus/stellenangebote": lade(() => import("@/pages/flagship/Stellenangebote"), "Stellenangebote"),
  "rathaus/kontakt": lade(() => import("@/pages/flagship/Kontakt"), "Kontakt"),
  "rathaus/ver-entsorgung": lade(() => import("@/pages/flagship/VerEntsorgung"), "VerEntsorgung"),
  "rathaus/bauantrag": lade(() => import("@/pages/flagship/Bauen"), "Bauen"),
  "rathaus/notfall": lade(() => import("@/pages/flagship/Notfall"), "Notfall"),
  "rathaus/satzungen": lade(() => import("@/pages/flagship/Satzungen"), "Satzungen"),

  "mein-moosburg/einkaufen": lade(() => import("@/pages/flagship/Einkaufen"), "Einkaufen"),
  "mein-moosburg/essen": lade(() => import("@/pages/flagship/Essen"), "Essen"),
  "mein-moosburg/gesundheit": lade(() => import("@/pages/flagship/Gesundheit"), "Gesundheit"),
  "mein-moosburg/freizeit": lade(() => import("@/pages/flagship/Freizeit"), "Freizeit"),
  "mein-moosburg/mobilitaet": lade(() => import("@/pages/flagship/Mobilitaet"), "Mobilitaet"),
  "mein-moosburg/umwelt": lade(() => import("@/pages/flagship/Umwelt"), "Umwelt"),
  "mein-moosburg/wohnen": lade(() => import("@/pages/flagship/Wohnen"), "Wohnen"),
  "mein-moosburg/firmen": lade(() => import("@/pages/flagship/Firmen"), "Firmen"),
  "mein-moosburg/diese-woche": lade(() => import("@/pages/flagship/DieseWoche"), "DieseWoche"),
  "mein-moosburg/stadtplan": lade(() => import("@/pages/flagship/StadtKarte"), "StadtKarte"),
  "mein-moosburg/veranstaltungen": lade(() => import("@/pages/flagship/Veranstaltungen"), "Veranstaltungen"),
  "mein-moosburg/familie": lade(() => import("@/pages/flagship/FamilieBildung"), "FamilieBildung"),
  "mein-moosburg/familie/schulen": lade(() => import("@/pages/flagship/FamilieBildung"), "FamilieBildung"),

  "zu-besuch/entdecken": lade(() => import("@/pages/flagship/Entdecken"), "Entdecken"),
  "zu-besuch/geschichte": lade(() => import("@/pages/flagship/Geschichte"), "Geschichte"),
  "zu-besuch/fuehrungen": lade(() => import("@/pages/flagship/Fuehrungen"), "Fuehrungen"),
  "zu-besuch/essen-uebernachten": lade(() => import("@/pages/flagship/EssenUebernachten"), "EssenUebernachten"),
  "zu-besuch/highlights": lade(() => import("@/pages/flagship/Highlights"), "Highlights"),
  "zu-besuch/anreise": lade(() => import("@/pages/flagship/Anreise"), "Anreise"),

  "mitgestalten/maengel-melden": lade(() => import("@/pages/flagship/MaengelMelden"), "MaengelMelden"),
  "mitgestalten/stadtrat": lade(() => import("@/pages/flagship/Stadtrat"), "Stadtrat"),
  "mitgestalten/beteiligung": lade(() => import("@/pages/flagship/Beteiligung"), "Beteiligung"),
  "mitgestalten/stadtentwicklung": lade(() => import("@/pages/flagship/Stadtentwicklung"), "Stadtentwicklung"),
  "mitgestalten/haushalt": lade(() => import("@/pages/flagship/Stadtfinanzen"), "Stadtfinanzen"),
  "mitgestalten/wahlen": lade(() => import("@/pages/flagship/Wahlen"), "Wahlen"),

  "lebenslage/neu-in-moosburg": lade(() => import("@/pages/flagship/NeuInMoosburg"), "NeuInMoosburg"),
  "lebenslage/familie-kind": lade(() => import("@/pages/lebenslage/FamilieKind"), "FamilieKind"),
  "lebenslage/heiraten": lade(() => import("@/pages/lebenslage/Heiraten"), "Heiraten"),
  "lebenslage/umziehen": lade(() => import("@/pages/lebenslage/Umziehen"), "Umziehen"),
  "lebenslage/trauerfall": lade(() => import("@/pages/lebenslage/Trauerfall"), "Trauerfall"),
  "lebenslage/bauen-wohnen": lade(() => import("@/pages/lebenslage/BauenWohnen"), "BauenWohnen"),
  "lebenslage/auto-verkehr": lade(() => import("@/pages/lebenslage/AutoVerkehr"), "AutoVerkehr"),
  "lebenslage/pflege-alter": lade(() => import("@/pages/lebenslage/PflegeAlter"), "PflegeAlter"),
  "lebenslage/arbeit-ausbildung": lade(() => import("@/pages/lebenslage/ArbeitAusbildung"), "ArbeitAusbildung"),
  "lebenslage/vereinsleben": lade(() => import("@/pages/lebenslage/Vereinsleben"), "Vereinsleben"),
  "lebenslage/ehrenamt": lade(() => import("@/pages/lebenslage/Ehrenamt"), "Ehrenamt"),
  "lebenslage/unternehmen": lade(() => import("@/pages/lebenslage/UnternehmenGewerbe"), "UnternehmenGewerbe"),

  "thema/fair-trade": lade(() => import("@/pages/thema/FairTrade"), "FairTrade"),
  "thema/strassennamen": lade(() => import("@/pages/thema/Strassennamen"), "Strassennamen"),
  "thema/partnerstaedte": lade(() => import("@/pages/thema/Partnerstaedte"), "Partnerstaedte"),
  "thema/partnerstaedte/:slug": lade(() => import("@/pages/thema/Partnerstadt"), "Partnerstadt"),
  "thema/johannisturm": lade(() => import("@/pages/thema/Johannisturm"), "Johannisturm"),

  konto: lade(() => import("@/pages/Konto"), "KontoPage"),
  // Konzept- und Design-Beschreibung für das Projektteam
  konzept: lade(() => import("@/pages/Konzept"), "Konzept"),
};

export default function App() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<HomePage />} />
        {(Object.keys(hubs) as Hub[]).map((hub) => (
          <Route key={hub} path={`/${hub}`} element={<HubPage hub={hub} />} />
        ))}
        {Object.entries(seiten).map(([pfad, Seite]) => (
          <Route key={pfad} path={`/${pfad}`} element={<Seite />} />
        ))}
        <Route path="*" element={<NichtGefunden />} />
      </Route>
    </Routes>
  );
}
