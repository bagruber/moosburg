import { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { TabLeiste } from "./TabLeiste";
import { FehlerGrenze } from "./FehlerGrenze";
import { RoseLoader } from "./RoseLoader";

/**
 * Rahmen aller Seiten, als Layout-Route: Kopf, Fuß und Tab-Leiste bleiben beim
 * Seitenwechsel stehen, getauscht wird nur der Inhalt im <Outlet />.
 */
export function PageLayout() {
  const { pathname } = useLocation();
  const inhalt = useRef<HTMLElement>(null);
  const ersterAufbau = useRef(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    // Nach einem Seitenwechsel gehört der Fokus an den Anfang des neuen
    // Inhalts. Sonst steht er weiter auf dem Link im alten Kopf, und ein
    // Screenreader liest von dort weiter (WCAG 2.4.3). Beim ersten Aufbau
    // bleibt er, wo der Browser ihn hinsetzt.
    if (ersterAufbau.current) {
      ersterAufbau.current = false;
      return;
    }
    inhalt.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      {/* Erstes fokussierbares Element: überspringt Navigation und Suche (WCAG 2.4.1). */}
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-cream focus:no-underline focus:shadow-soft focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
      >
        Zum Inhalt springen
      </a>
      <Header />
      <main ref={inhalt} id="inhalt" tabIndex={-1} className="flex-1 focus:outline-none">
        <FehlerGrenze pfad={pathname}>
          {/* Jede Seite ist ein eigenes Stück Code und kommt erst beim Aufruf.
              Die Rose steht nur beim ersten Laden: Einen Wechsel führt der
              Router als Transition aus, bis dahin bleibt die alte Seite stehen. */}
          <Suspense fallback={<RoseLoader className="min-h-[60vh]" />}>
            <Outlet />
          </Suspense>
        </FehlerGrenze>
      </main>
      <Footer />
      {/* Platz unter dem Fuss, damit die Leiste nichts verdeckt. */}
      <div aria-hidden="true" className="h-16 lg:hidden" />
      <TabLeiste />
    </div>
  );
}
