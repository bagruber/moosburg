import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Icon } from "@phosphor-icons/react";
import {
  Ambulance,
  Pill as PillIcon,
  Stethoscope,
  PersonSimpleTaiChi,
  Pulse,
  PawPrint,
  Heart,
  Tooth,
  ArrowRight,
  ArrowSquareOut,
  Phone,
  BabyCarriage,
  HandPalm,
  HouseLine,
} from "@phosphor-icons/react";
import { PageHeader } from "@/components/PageHeader";
import { FirmenAbschnitt } from "@/components/FirmenAbschnitt";
import { LinkListe } from "@/components/LinkListe";
import { SectionHeader } from "@/components/SectionHeader";
import { SpotlightSection } from "@/components/SpotlightSection";
import { Reveal } from "@/components/Reveal";
import { HeuteBanner } from "@/components/HeuteBanner";
import { TipCard } from "@/components/TipCard";
import { findRoute } from "@/routes";
import { firmen, type Firma } from "@/data/firmen";
import { FirmenLegende } from "@/components/FirmaCard";
import { useAppState } from "@/state/AppState";
import { NavTab, type NavItem } from "@/components/SectionNav";

const route = findRoute("mein-moosburg/gesundheit")!;

/** Match a Firma to a section by primary OR any sub-category tag. */
function inAny(f: Firma, tags: string[]): boolean {
  return tags.some((t) => f.primary_kategorie === t || f.kategorien.includes(t));
}

/** The dental practices are tagged as plain "Arzt/Facharzt" in the source.
 *  Pull them out into their own section by name. */
const DENTAL_RE = /zahnarzt|zahnärztin|zahnarztpraxis|kieferorth/i;
function isDental(f: Firma): boolean {
  return DENTAL_RE.test(f.name);
}

type Section = {
  id: string;
  label: string;
  icon: Icon;
  accent: string;
  lead: ReactNode;
  match: (f: Firma) => boolean;
};

const SECTIONS: Section[] = [
  {
    id: "apotheken",
    label: "Apotheken",
    icon: PillIcon,
    accent: "rb-5",
    lead: "Drei Apotheken in der Innenstadt. Notdienst rotiert mit den Apotheken im Landkreis. Die Suche der Bayerischen Apothekerkammer zeigt die heute geöffnete.",
    match: (f) => inAny(f, ["Apotheke"]),
  },
  {
    id: "aerzte",
    label: "Ärztinnen & Ärzte",
    icon: Stethoscope,
    accent: "rb-6",
    lead: <>Allgemein- und Fach­ärzt­innen vor Ort. Für den ärztlichen Bereit­schafts­dienst außerhalb der Sprech­zeiten gilt die <strong>116 117</strong>.</>,
    match: (f) => !isDental(f) && inAny(f, ["Arzt", "Allgemeinarzt", "Facharzt"]),
  },
  {
    id: "zahn",
    label: "Zahn­medizin & Kiefer­orthopädie",
    icon: Tooth,
    accent: "rb-4",
    lead: "Zahn­arzt­praxen und kiefer­orthopädische Behandlung in Moosburg.",
    match: isDental,
  },
  {
    id: "physio",
    label: "Physiotherapie & Osteopathie",
    icon: PersonSimpleTaiChi,
    accent: "rb-7",
    lead: "Praxen für Bewegungs- und manuelle Therapie.",
    match: (f) => inAny(f, ["Physiotherapie & Osteopathie"]),
  },
  {
    id: "heilpraktiker",
    label: "Heilpraktiker, Beratung & Therapie",
    icon: Pulse,
    accent: "rb-3",
    lead: "Alternativ­medizin, Psycho­therapie, Sucht- und Lebensberatung.",
    match: (f) => inAny(f, ["Heilpraktiker", "Beratung & Therapie"]),
  },
  {
    id: "geburt",
    label: "Geburtshilfe & Kleinkind",
    icon: Heart,
    accent: "rb-1",
    lead: "Hebammen, Stillberatung und Angebote rund um die frühe Kindheit.",
    match: (f) => inAny(f, ["Geburtshilfe & Kleinkind"]),
  },
  {
    id: "tierarzt",
    label: "Tier­ärztinnen & Tier­ärzte",
    icon: PawPrint,
    accent: "rb-8",
    lead: "Veterinär­medizinische Praxen für Haustiere.",
    match: (f) => inAny(f, ["Tierarzt"]),
  },
];

export function Gesundheit() {
  const { profile } = useAppState();
  const navItems: NavItem[] = SECTIONS.map((s) => ({ id: s.id, label: s.label }));

  return (
    <>
      <PageHeader
        title={route.title}
        intro={route.intro}
        crumbs={[{ label: "Mein Moosburg", to: "/mein-moosburg" }, { label: "Gesundheit" }]}
        variant="foto-daneben"
        image="images/brücke.jpg"
        script="gut versorgt"
      />

      <HeuteBanner />

      <NavTab items={navItems} />

      {/* Notfall-Hero — direkter Querverweis */}
      <section className="border-b border-ink-line/50 bg-cream-dark/40">
        <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-red-500/80 bg-red-50 p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-red-500 text-cream">
                <Ambulance className="h-5 w-5" weight="regular" />
              </span>
              <div>
                <div className="text-sm font-semibold text-ink">Im Notfall</div>
                <div className="text-sm text-ink-soft">
                  Akut: <a href="tel:112" className="font-display text-lg text-red-700 hover:underline">112</a>{" "}
                  · Ärztlicher Bereitschaftsdienst:{" "}
                  <a href="tel:116117" className="font-display text-lg text-red-700 hover:underline">116 117</a>{" "}
                  · Apotheken-Notdienst:{" "}
                  <a
                    href="https://www.aponet.de/apotheke/notdienstsuche"
                    target="_blank"
                    rel="noreferrer"
                    className="text-red-700 hover:underline"
                  >
                    aponet.de
                  </a>
                </div>
              </div>
            </div>
            <Link
              to="/rathaus/notfall"
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500 bg-white px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100"
            >
              Alle Notfall-Nummern
              <ArrowRight className="h-3.5 w-3.5" weight="regular" />
            </Link>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-16">
            {/* Legend at the top */}
            <FirmenLegende fairTrade />

            {/* Profile-driven hints */}
            {profile.hasChildren && (
              <TipCard
                icon={BabyCarriage}
                title="Kinder­ärzt:innen & Hebammen"
                body="Für Kinder und werdende Eltern: Pädiater­praxen, Vorsorge, Hebammen­dienste."
                personalReason="Sie haben Kinder"
                to="/mein-moosburg/familie"
                accent="rb-6"
              />
            )}
            {profile.receivesPension && (
              <TipCard
                icon={HouseLine}
                title="Hausärzt:innen mit Hausbesuchen"
                body="Mehrere Moosburger Praxen bieten Hausbesuche für ältere Patient:innen an, siehe Hinweis in der Praxis-Detailansicht."
                personalReason="Sie beziehen Rente"
                to="/lebenslage/pflege-alter"
                accent="rb-6"
              />
            )}

            {SECTIONS.map((s) => (
              <FirmenAbschnitt key={s.id} id={s.id} titel={s.label} lead={s.lead} firmen={firmen.filter(s.match)} />
            ))}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <LinkListe
              titel="Quick-Links"
              betont
              links={[
                { label: "Notdienste & Notfall­nummern", to: "/rathaus/notfall" },
                { label: "Lebenslage: Pflege & Alter", to: "/lebenslage/pflege-alter" },
                { label: "Firmen­verzeichnis komplett", to: "/mein-moosburg/firmen" },
              ]}
            />

            <section className="rounded-xl border border-ink-line/40 bg-white p-4">
              <div className="eyebrow text-ink-muted">Apotheken-Notdienst</div>
              <p className="mt-2 text-xs text-ink-soft">
                Welche Apotheke heute Bereitschaft hat, zeigt die Suche der Bayerischen
                Apothekerkammer, taggenau für Ihre Postleitzahl.
              </p>
              <a
                href="https://www.aponet.de/apotheke/notdienstsuche"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-red-700 hover:underline"
              >
                Notdienst­suche öffnen
                <ArrowSquareOut className="h-3 w-3" weight="regular" />
              </a>
            </section>

            <section className="rounded-xl border border-ink-line/40 bg-white p-4">
              <div className="eyebrow text-ink-muted">Arzt-Suche bayernweit</div>
              <p className="mt-2 text-xs text-ink-soft">
                Über die Bayerische Landesärztekammer können Sie auch außerhalb Moosburgs Praxen
                nach Fachgebiet suchen.
              </p>
              <a
                href="https://www.blaek.de/arztsuche"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-red-700 hover:underline"
              >
                Zur Arzt­suche der BLÄK
                <ArrowSquareOut className="h-3 w-3" weight="regular" />
              </a>
            </section>

            <section className="rounded-xl border border-ink-line/40 bg-cream-dark/30 p-4 text-xs text-ink-soft">
              <div className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" weight="regular" />
                <p>
                  Hinweis: Alle Einträge stammen aus dem Firmen­verzeichnis von{" "}
                  <a href="https://meinmoosburg.de" target="_blank" rel="noreferrer" className="text-red-700 hover:underline">meinmoosburg.de</a>.
                  Bei Änderungen oder fehlenden Einträgen wenden Sie sich bitte an die Moosburg
                  Marketing eG.
                </p>
              </div>
            </section>
          </aside>
        </div>
      </article>

      {/* ─────────────────────────────────────────────────────────────────
         CLOSER: Pflege & Alter als ink-Spotlight (gesellschaftliches Thema)
      ────────────────────────────────────────────────────────────────── */}
      <SpotlightSection tone="tinte">
        <Reveal>
          <SectionHeader
            eyebrow="Wenn Angehörige Hilfe brauchen"
            heading="Pflege & Alter"
            light
          />
        </Reveal>
        <Reveal delay={1}>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <Pill icon={HandPalm}
              title="Pflegeberatung"
              body="Erstauskunft, Pflegegrad, ambulant vs. stationär, neutrale Beratung im Landkreis Freising." />
            <Pill icon={HouseLine}
              title="Senioren­einrichtungen"
              body="AWO Seniorenpark, Caritas-Pflegedienste, ambulante Krankenpflege David, Pflegedienst Mann." />
            <Pill icon={Phone}
              title="Krisendienst Psychiatrie"
              body="0800 655 3000 · 365 Tage, 0–24 Uhr für seelische Krisen im Alter." />
          </div>
        </Reveal>
        <Reveal delay={2}>
          <div className="mt-8">
            <Link
              to="/lebenslage/pflege-alter"
              className="inline-flex items-center gap-2 rounded-lg bg-cream px-5 py-2.5 text-sm font-medium text-ink hover:bg-cream-dark"
            >
              Lebenslage „Pflege & Alter" öffnen
              <ArrowRight className="h-4 w-4" weight="regular" />
            </Link>
          </div>
        </Reveal>
      </SpotlightSection>
    </>
  );
}

function Pill({ icon: Icon, title, body }: { icon: Icon; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-cream/15 bg-cream/5 p-5">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-cream/10 text-gold-200">
        <Icon className="h-5 w-5" weight="regular" />
      </span>
      <h3 className="mt-3 card-title text-base text-cream">{title}</h3>
      <p className="mt-1 text-xs text-cream/75">{body}</p>
    </div>
  );
}

