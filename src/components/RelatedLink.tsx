import { Link } from "react-router-dom";
import { CaretRight, type Icon } from "@phosphor-icons/react";

/**
 * Verweis auf eine verwandte Seite am Fuß der Lebenslagen: eine Zeile, die
 * ganz klickbar ist. Stand vorher siebenmal einzeln in den Seiten.
 */
export function RelatedLink({ to, label, icon: Zeichen }: { to: string; label: string; icon?: Icon }) {
  const titel = <span className="card-title text-ink">{label}</span>;
  return (
    <Link
      to={to}
      className="group flex items-center justify-between gap-3 rounded-xl border border-ink-line/70 bg-cream px-5 py-4 transition hover:border-red-500/40"
    >
      {Zeichen ? (
        <span className="flex items-center gap-2">
          <Zeichen className="h-5 w-5 text-red-700" weight="regular" />
          {titel}
        </span>
      ) : (
        titel
      )}
      <CaretRight className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:translate-x-0.5 group-hover:text-red-700" weight="regular" />
    </Link>
  );
}
