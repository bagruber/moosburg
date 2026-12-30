import { useEffect } from "react";

/**
 * Titel im Tab und in der Verlaufsliste: der Seitenname vorn, damit sich
 * mehrere offene Seiten unterscheiden lassen (WCAG 2.4.2). Ruft `PageHeader`
 * mit der sichtbaren Überschrift auf, beide können also nicht auseinanderlaufen.
 * Ohne Aufruf bleibt der Titel aus index.html stehen, so auf der Startseite.
 */
export function useSeitentitel(titel: string) {
  useEffect(() => {
    const vorher = document.title;
    document.title = `${titel} · Moosburg an der Isar (Konzeptvorschlag)`;
    return () => {
      document.title = vorher;
    };
  }, [titel]);
}
