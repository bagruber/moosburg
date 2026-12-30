import { Link } from "react-router-dom";
import type { Icon } from "@phosphor-icons/react";
import {
  Key,
  Buildings,
  Shield,
  Armchair,
  ArrowRight,
  ArrowSquareOut,
  UserCheck,
  CoatHanger,
  MapTrifold,
} from "@phosphor-icons/react";
import { PageHeader } from "@/components/PageHeader";
import { LinkListe } from "@/components/LinkListe";
import { findRoute } from "@/routes";
import { firmen } from "@/data/firmen";
import { FirmaCard, FirmenLegende } from "@/components/FirmaCard";
import { HeuteBanner } from "@/components/HeuteBanner";
import { NavTab, type NavItem } from "@/components/SectionNav";

const route = findRoute("mein-moosburg/wohnen")!;

const SECTIONS = [
  { id: "neu",       label: "Neu in Moosburg",      icon: UserCheck, accent: "rb-6" },
  { id: "geld",      label: "Wohngeld & Hilfen",    icon: Shield,   accent: "rb-5" },
  { id: "mieten",    label: "Wohnen mieten",        icon: Key,      accent: "rb-7" },
  { id: "bauen",     label: "Bauen & Eigentum",     icon: Buildings, accent: "rb-3" },
  { id: "einrichten", label: "Wohnen & Einrichten", icon: Armchair, accent: "rb-4" },
] as const;

const IMMOBILIEN_FIRMEN = firmen.filter((f) => f.primary_kategorie === "Immobilien & Bauen");
const WOHNEN_DEKO = firmen.filter((f) =>
  f.primary_kategorie === "Wohnen & Deko" || f.kategorien.includes("Wohnen & Deko"),
);

export function Wohnen() {
  return (
    <>
      <PageHeader
        title={route.title}
        intro={route.intro}
        crumbs={[{ label: "Mein Moosburg", to: "/mein-moosburg" }, { label: "Wohnen" }]}
        variant="foto-daneben"
        bild="haus-geranien-9072"
        script="zuhause in Moosburg"
      />

      <HeuteBanner hideSeason />

      <NavTab items={SECTIONS.map((s): NavItem => ({ id: s.id, label: s.label }))} />

      <article className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-16">

            {/* ── Neu in Moosburg ──────────────────────────────── */}
            <Sec id="neu" icon={UserCheck} accent="rb-6"
              title="Frisch zugezogen?"
              lead="An- und Ummeldung, Müll-Anschluss, Wahllokal, Hundesteuer, der erste Behördengang nach dem Umzug." />
            <div className="grid gap-3 sm:grid-cols-2">
              <BigLink to="/lebenslage/neu-in-moosburg" icon={UserCheck} accent="rb-6"
                title="Lebenslage: Neu in Moosburg"
                body="Checkliste mit allem, was nach dem Umzug zu erledigen ist, personalisiert nach Ihrem Profil." />
              <BigLink to="/lebenslage/umziehen" icon={CoatHanger} accent="rb-6"
                title="Lebenslage: Umziehen"
                body="Anmelden, ummelden, abmelden, innerhalb Moosburgs oder nach außerhalb." />
            </div>

            {/* ── Wohngeld & soziale Hilfen ────────────────────── */}
            <Sec id="geld" icon={Shield} accent="rb-5"
              title="Wohngeld & soziale Hilfen"
              lead="Wer aufgrund seines Einkommens beim Wohnen Unterstützung braucht, vom Landratsamt Freising verwaltet, die Stadt informiert und vermittelt." />
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoLink to="/rathaus/online-dienste" icon={Shield} accent="rb-5"
                title="Wohngeldantrag"
                body="Mietzuschuss oder Lastenzuschuss für Eigentümer. Antrag online über das Landratsamt Freising." />
              <InfoLink to="/rathaus/online-dienste" icon={Key} accent="rb-5"
                title="Wohnberechtigungs­schein (WBS)"
                body="Voraussetzung für eine geförderte Wohnung. Antrag im Rathaus oder über das Landratsamt." />
              <InfoLink to="/lebenslage/pflege-alter" icon={Shield} accent="rb-5"
                title="Wohnen im Alter"
                body="Senioren­einrichtungen, betreutes Wohnen, ambulante Pflege: Übersicht in der Lebens­lage Pflege & Alter." />
              <InfoLink to="/rathaus/kontakt" icon={Shield} accent="rb-5"
                title="Soziale Beratung im Rathaus"
                body="SG 11 Sozial- und Fundamt, unbürokratische Erstauskunft zu Hilfen und Zuschüssen." />
            </div>

            {/* ── Wohnen mieten ─────────────────────────────────── */}
            <Sec id="mieten" icon={Key} accent="rb-7"
              title="Wohnen mieten"
              lead="Moosburg hat keinen eigenen Mietspiegel, das Landratsamt Freising und qualifizierte Immobilien­makler kennen das aktuelle Marktniveau." />
            <div className="grid gap-3 sm:grid-cols-2">
              <a href="https://www.kreis-freising.de" target="_blank" rel="noreferrer"
                className="group flex items-start gap-3 rounded-xl border border-ink-line/50 bg-white p-4 transition hover:border-red-500">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                  style={{ backgroundColor: "var(--color-rb-7)1A", color: "var(--color-rb-7)" }}>
                  <Key className="h-5 w-5" weight="regular" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="card-title text-base text-ink">Mietspiegel Landkreis Freising</h3>
                  <p className="mt-1 text-xs text-ink-soft">
                    Orientierungs­werte für Mieten in der Region, mit Vergleichs­zahlen für Moosburg.
                  </p>
                </div>
                <ArrowSquareOut className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted" weight="regular" />
              </a>
              <Link to="/rathaus/satzungen?lebenslage=wohnen"
                className="group flex items-start gap-3 rounded-xl border border-ink-line/50 bg-white p-4 transition hover:border-red-500">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                  style={{ backgroundColor: "var(--color-rb-7)1A", color: "var(--color-rb-7)" }}>
                  <Shield className="h-5 w-5" weight="regular" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="card-title text-base text-ink">Satzungen rund ums Wohnen</h3>
                  <p className="mt-1 text-xs text-ink-soft">
                    Wasserversorgung, Abwasser, Hauslärm, alle wohn­relevanten Satzungen gefiltert.
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* ── Sidebar ─────────────────────────────────────────────── */}
          <aside className="space-y-6">
            <LinkListe
              titel="Lebenslagen"
              betont
              links={[
                { label: "Neu in Moosburg", to: "/lebenslage/neu-in-moosburg" },
                { label: "Umziehen", to: "/lebenslage/umziehen" },
                { label: "Bauen & Wohnen", to: "/lebenslage/bauen-wohnen" },
                { label: "Pflege & Alter", to: "/lebenslage/pflege-alter" },
              ]}
            />

            <LinkListe
              titel="Stadt­service"
              links={[
                { label: "Bauantrag & Bau­beratung", to: "/rathaus/bauantrag" },
                { label: "An-/Ummeldung: Termin buchen", to: "/rathaus/termin-buchen" },
                { label: "Stadt­entwicklung & B-Pläne", to: "/mitgestalten/stadtentwicklung" },
              ]}
            />

            <section className="rounded-xl border border-ink-line/40 bg-cream-dark/30 p-4 text-xs text-ink-soft">
              <p>
                Wohnungs­vermietung läuft in Moosburg in der Regel über private Vermieter und Makler.
                Die Stadt selbst hat keinen größeren eigenen Wohnungs­bestand zu vergeben.
              </p>
            </section>
          </aside>
        </div>

        {/* ── Bauen & Eigentum ──────────────────────────────────────── */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <Sec id="bauen" icon={Buildings} accent="rb-3"
              title="Bauen & Eigentum"
              lead="Vom ersten Bauplatz-Gedanken bis zum Notartermin, samt der Bau­firmen, die Sie unterwegs unterstützen." />
            <div className="grid gap-3 sm:grid-cols-2">
              <BigLink to="/rathaus/bauantrag" icon={Buildings} accent="rb-3"
                title="Bauantrag & Bauberatung"
                body="Drei Wege ins Bauen: Bebauungsplan checken, Antrag stellen oder verfahrensfrei loslegen." />
              <BigLink to="/mitgestalten/stadtentwicklung" icon={MapTrifold} accent="rb-3"
                title="Bebauungs- & Flächen­nutzungspläne"
                body="Welche Bebauung wo erlaubt ist, alle aktuellen Pläne der Stadt." />
            </div>

            {/* Legende vor der Firmenliste */}
            <FirmenLegende className="mt-2" />
            <div>
              <h3 className="card-title text-base text-ink">Immobilien­makler, Bauunternehmen & Architekten</h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {IMMOBILIEN_FIRMEN
                  .slice()
                  .sort((a, b) => Number(b.moma_mitglied) - Number(a.moma_mitglied) || a.name.localeCompare(b.name))
                  .map((f) => (
                    <li key={f.id}>
                      <FirmaCard firma={f} variant="compact" />
                    </li>
                  ))}
              </ul>
            </div>

            {/* ── Wohnen & Einrichten ──────────────────────────── */}
            <Sec id="einrichten" icon={Armchair} accent="rb-4"
              title="Wohnen & Einrichten"
              lead="Möbel, Deko, Heimtextilien, die Moosburger Geschäfte rund ums Einrichten." />
            <ul className="grid gap-3 sm:grid-cols-2">
              {WOHNEN_DEKO
                .slice()
                .sort((a, b) => Number(b.moma_mitglied) - Number(a.moma_mitglied) || a.name.localeCompare(b.name))
                .map((f) => (
                  <li key={f.id}>
                    <FirmaCard firma={f} variant="compact" />
                  </li>
                ))}
            </ul>
          </div>

          <aside />
        </div>
      </article>
    </>
  );
}

/* ── helpers ─────────────────────────────────────────────────────────── */

function Sec({ id, icon: Icon, accent, title, lead }: {
  id: string; icon: Icon; accent: string; title: string; lead: string;
}) {
  const color = `var(--color-${accent})`;
  return (
    <section id={id} className="scroll-mt-40">
      <div className="flex items-center gap-3">
        <span
          className="grid h-11 w-11 place-items-center rounded-xl"
          style={{ backgroundColor: `${color}1A`, color }}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" weight="regular" />
        </span>
        <h2 className="headline text-2xl lg:text-3xl text-ink">{title}</h2>
      </div>
      <p className="mt-3 max-w-3xl text-base text-ink-soft">{lead}</p>
    </section>
  );
}

function BigLink({ to, icon: Icon, accent, title, body }: {
  to: string; icon: Icon; accent: string; title: string; body: string;
}) {
  const color = `var(--color-${accent})`;
  return (
    <Link to={to}
      className="group flex items-start gap-3 rounded-xl border border-ink-line/50 bg-white p-5 transition hover:border-red-500">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
        style={{ backgroundColor: `${color}1A`, color }} aria-hidden="true">
        <Icon className="h-5 w-5" weight="regular" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="card-title text-lg text-ink">{title}</h3>
        <p className="mt-1 text-sm text-ink-soft">{body}</p>
        <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-red-700">
          Öffnen <ArrowRight className="h-3.5 w-3.5" weight="regular" />
        </span>
      </div>
    </Link>
  );
}

function InfoLink({ to, icon: Icon, accent, title, body }: {
  to: string; icon: Icon; accent: string; title: string; body: string;
}) {
  const color = `var(--color-${accent})`;
  return (
    <Link to={to}
      className="group flex items-start gap-3 rounded-xl border border-ink-line/50 bg-white p-4 transition hover:border-red-500">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
        style={{ backgroundColor: `${color}1A`, color }} aria-hidden="true">
        <Icon className="h-5 w-5" weight="regular" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="card-title text-base text-ink">{title}</h3>
        <p className="mt-1 text-xs text-ink-soft">{body}</p>
      </div>
    </Link>
  );
}
