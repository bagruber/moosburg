import { Link } from "react-router-dom";
import { ArrowSquareOut, CaretRight } from "@phosphor-icons/react";

export type Verweis = { label: string; to: string } | { label: string; href: string };

const zeile = "group flex items-center justify-between gap-2 text-ink hover:text-red-700";

/**
 * Kurze Liste von Verweisen in der Seitenleiste, mit Überschrift. `betont`
 * setzt sie in den goldenen Kasten; davon gibt es je Seite höchstens einen.
 * Ein `href` führt nach außen, öffnet ein neues Fenster und zeigt das am Pfeil.
 */
export function LinkListe({ titel, links, betont = false }: { titel: string; links: Verweis[]; betont?: boolean }) {
  return (
    <section className={betont ? "rounded-xl border border-gold-500/30 bg-gold-100/40 p-5" : undefined}>
      <div className={betont ? "eyebrow text-gold-700" : "eyebrow text-ink-muted"}>{titel}</div>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            {"to" in l ? (
              <Link to={l.to} className={zeile}>
                <span>{l.label}</span>
                <CaretRight className="h-3.5 w-3.5 shrink-0" weight="regular" />
              </Link>
            ) : (
              <a href={l.href} target="_blank" rel="noreferrer" className={zeile}>
                <span>{l.label}</span>
                <ArrowSquareOut className="h-3.5 w-3.5 shrink-0" weight="regular" />
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
