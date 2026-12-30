import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Firma } from "@/data/firmen";
import { FirmaCard } from "./FirmaCard";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

/**
 * Ein Abschnitt einer Verzeichnisseite (Essen, Gesundheit, Freizeit):
 * Überschrift, ein Satz dazu, die Betriebe als Karten. Mitglieder der
 * Moosburg Marketing eG stehen vorn, danach nach Namen. `children` steht
 * zwischen Text und Karten, etwa für ein Bild.
 */
export function FirmenAbschnitt({
  id,
  titel,
  lead,
  firmen,
  children,
}: {
  id: string;
  titel: string;
  lead: ReactNode;
  firmen: Firma[];
  children?: ReactNode;
}) {
  const sortiert = [...firmen].sort(
    (a, b) => Number(b.moma_mitglied) - Number(a.moma_mitglied) || a.name.localeCompare(b.name),
  );
  return (
    <Reveal>
      <section id={id} className="scroll-mt-40">
        {/* Ohne Kategoriezeile: Sie trug wörtlich dasselbe wie die Überschrift
            darunter. Ein Etikett steht nur da, wo es etwas anderes sagt. */}
        <SectionHeader heading={titel} />
        <p className="-mt-3 max-w-3xl text-base text-ink-soft">{lead}</p>
        {children}
        {sortiert.length === 0 ? (
          <p className="mt-6 rounded-xl border border-ink-line/40 bg-cream-dark/30 px-4 py-3 text-sm text-ink-muted">
            Aktuell kein Eintrag in dieser Kategorie. Mehr unter{" "}
            <Link to="/mein-moosburg/firmen" className="text-red-700 hover:underline">Firmenverzeichnis</Link>.
          </p>
        ) : (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {sortiert.map((f) => (
              <li key={f.id}>
                <FirmaCard firma={f} variant="compact" />
              </li>
            ))}
          </ul>
        )}
      </section>
    </Reveal>
  );
}
