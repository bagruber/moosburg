import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MagnifyingGlass, ArrowElbowDownLeft, X } from "@phosphor-icons/react";
import { leistungsIndex, seitenIndex, suche, type Sucheintrag } from "@/lib/suche";
import { cn } from "@/lib/cn";

type Variant = "hero" | "compact";

export function SearchField({
  variant = "compact",
  placeholder = "Ich suche…",
  onResultSelected,
}: {
  variant?: Variant;
  placeholder?: string;
  onResultSelected?: () => void;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(0);
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listeId = useId();
  const [leistungen, setLeistungen] = useState<Sucheintrag[]>([]);
  const entries = useMemo(() => [...seitenIndex(), ...leistungen], [leistungen]);

  // Der Aufgabenkatalog mit seinen 139 Leistungen kommt erst, wenn jemand das
  // Feld betritt. Er liegt in derselben Datei wie die Ansprechpersonen, und die
  // soll nicht jede Seite mitladen. Bis er da ist, findet die Suche die Seiten.
  const katalogAngefordert = useRef(false);
  function ladeLeistungen() {
    if (katalogAngefordert.current) return;
    katalogAngefordert.current = true;
    import("@/data/ansprechpartner").then(
      (m) => setLeistungen(leistungsIndex(Object.keys(m.aufgabenToAnsprechpartner))),
      () => {
        katalogAngefordert.current = false;
      },
    );
  }

  const q = query.trim().toLowerCase();
  const results = useMemo(() => suche(entries, q), [q, entries]);
  const offen = open && q !== "";
  const optionId = (i: number) => `${listeId}-${i}`;

  useEffect(() => {
    setCursor(0);
  }, [query]);

  // Die Liste ist niedriger als acht Treffer. Wer mit den Pfeiltasten nach
  // unten geht, soll die markierte Zeile sehen. Bewegt wird nur die Liste:
  // scrollIntoView würde am Handy die ganze Seite mitziehen.
  useEffect(() => {
    const option = document.getElementById(`${listeId}-${cursor}`);
    const liste = option?.parentElement;
    if (!option || !liste) return;
    const o = option.getBoundingClientRect();
    const l = liste.getBoundingClientRect();
    if (o.top < l.top) liste.scrollTop -= l.top - o.top;
    else if (o.bottom > l.bottom) liste.scrollTop += o.bottom - l.bottom;
  }, [cursor, listeId]);

  // Jeder Zwischenstand geht an die Zählung von moosburg.eu, die daraus den
  // gesuchten Begriff macht. Gezählt wird er dort ohne Bezug zum Besuch.
  useEffect(() => {
    if (q) window.zaehl?.melde?.("suche", { q, n: results.length });
  }, [q, results.length]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function goTo(slug: string) {
    navigate(`/${slug}`);
    setQuery("");
    setOpen(false);
    onResultSelected?.();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(results.length - 1, c + 1));
      setOpen(true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(0, c - 1));
    } else if (e.key === "Enter" && results[cursor]) {
      e.preventDefault();
      goTo(results[cursor].slug);
    } else if (e.key === "Escape") {
      setQuery("");
      setOpen(false);
      (e.target as HTMLInputElement).blur();
    }
  }

  function highlight(text: string) {
    if (!q) return text;
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <mark className="bg-gold-200 px-0.5 text-ink">{text.slice(idx, idx + q.length)}</mark>
        {text.slice(idx + q.length)}
      </>
    );
  }

  const isHero = variant === "hero";

  return (
    <div ref={wrapperRef} className={cn("relative", isHero ? "w-full" : "w-full max-w-md")}>
      <div
        className={cn(
          "group flex items-center bg-white transition-colors",
          isHero
            ? "rounded-xl border-2 border-ink-line px-5 shadow-soft focus-within:border-red-500"
            : "rounded-xl border border-ink-line bg-cream px-4 focus-within:border-red-500 focus-within:bg-white",
        )}
      >
        <MagnifyingGlass className={cn("text-ink-muted", isHero ? "h-5 w-5" : "h-4 w-4")} weight="regular" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => {
            ladeLeistungen();
            if (query) setOpen(true);
          }}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          role="combobox"
          aria-label="Suche"
          aria-autocomplete="list"
          aria-expanded={offen && results.length > 0}
          aria-controls={listeId}
          aria-activedescendant={offen && results[cursor] ? optionId(cursor) : undefined}
          autoComplete="off"
          className={cn(
            "w-full bg-transparent outline-none",
            isHero ? "py-4 pl-3 pr-2 text-base" : "py-2 pl-2.5 pr-2 text-sm",
          )}
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setOpen(false);
            }}
            aria-label="Eingabe löschen"
            className="grid h-7 w-7 place-items-center rounded-full text-ink-muted hover:bg-cream-dark hover:text-ink"
          >
            <X className="h-4 w-4" weight="regular" />
          </button>
        )}
        {isHero && (
          <button
            onClick={() => results[0] && goTo(results[0].slug)}
            className="my-1.5 rounded-xl bg-red-500 px-6 py-2.5 text-sm font-semibold text-cream transition hover:bg-red-700"
          >
            Suchen
          </button>
        )}
      </div>

      {offen && (
        <div
          className={cn(
            "absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-md border border-ink-line bg-white shadow-lift",
          )}
        >
          {results.length === 0 ? (
            <div className="p-5 text-center text-sm text-ink-muted">
              <div>
                Keine Treffer für <strong className="text-ink">„{query}"</strong>.
              </div>
              <div className="mt-2 text-xs">
                Versuchen Sie einen anderen Begriff oder wählen Sie direkt aus{" "}
                <button
                  className="font-semibold text-red-700 hover:underline"
                  onClick={() => goTo("rathaus/online-dienste")}
                >
                  Online-Dienste A–Z
                </button>
                .
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-ink-line/60 bg-cream-dark px-4 py-2 text-[11px] text-ink-muted">
                <span role="status">{results.length} Treffer</span>
                <span className="flex items-center gap-1">
                  <ArrowElbowDownLeft className="h-3 w-3" weight="regular" />
                  zum Öffnen
                </span>
              </div>
              {/* Die Optionen sind selbst das Klickziel. Ein Knopf darin wäre für
                  Screenreader ein zweites Bedienelement in jeder Zeile, und der
                  Fokus bleibt ohnehin im Eingabefeld (aria-activedescendant). */}
              <ul id={listeId} role="listbox" aria-label="Suchtreffer" className="max-h-[360px] overflow-y-auto">
                {results.map((r, i) => (
                  <li
                    key={r.slug}
                    id={optionId(i)}
                    role="option"
                    aria-selected={i === cursor}
                    onMouseEnter={() => setCursor(i)}
                    // Der Fokus bleibt im Feld, sonst sagt der Screenreader die Seite neu an.
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => goTo(r.slug)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition",
                      i === cursor ? "bg-cream-dark" : "hover:bg-cream-dark/60",
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="card-title text-sm text-ink">{highlight(r.title)}</div>
                      <div className="mt-0.5 text-xs text-ink-muted">{r.context}</div>
                    </div>
                    <ArrowElbowDownLeft
                      className={cn(
                        "h-4 w-4 transition",
                        i === cursor ? "text-red-700" : "text-ink-line",
                      )}
                      weight="regular"
                    />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
