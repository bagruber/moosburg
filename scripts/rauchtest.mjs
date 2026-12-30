/**
 * Rauchtest über alle Seiten des fertigen Builds, vor dem Upload.
 *
 *     pnpm run build && pnpm run rauchtest
 *
 * `tsc` und ein grüner Build sagen nichts darüber, ob eine Seite im Browser
 * steht: Der Kartenbruch vom Oktober 2026 entstand zur Laufzeit in einem Paket
 * und lag 16 Tage live. Dieser Lauf serviert `dist/` per `vite preview`, öffnet
 * jede Adresse im installierten Chrome und bricht ab, wenn eine davon
 *
 *   - einen Laufzeitfehler wirft oder einen in die Konsole schreibt,
 *   - die Fehlergrenze zeigt statt ihres Inhalts,
 *   - keinen Text in #inhalt hat oder dort bei der Lade-Rose stehen bleibt,
 *   - im Tab denselben Titel trägt wie die Startseite,
 *   - den Hinweis „Konzeptvorschlag“ nicht trägt,
 *   - eine eigene Datei nicht bekommt (400 oder mehr, oder index.html an ihrer Stelle).
 *
 * Die Adressen kommen aus `dist/sitemap.xml`, die der Build aus der
 * Routentabelle schreibt; dazu die beiden Seiten, die dort bewusst fehlen.
 */
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import net from "node:net";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { chromium } from "playwright-core";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");

/** Stehen nicht in der Sitemap (noindex, Mock-Konto), sind aber echte Seiten. */
const ZUSAETZLICH = ["/konzept", "/konto"];

// Der base-Pfad steht im gebauten index.html: /moosburg/ für Pages, /stadt/
// für moosburg.eu. /assets/zaehler.js gehört der Domain und zählt nicht mit.
const html = readFileSync(resolve(dist, "index.html"), "utf8");
const base = [...html.matchAll(/(?:src|href)="([^"]*?)assets\//g)]
  .map((m) => m[1])
  .sort((a, b) => b.length - a.length)[0];

const pfade = [...readFileSync(resolve(dist, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => {
    const pfad = new URL(m[1]).pathname;
    // Ein Build mit --base=/stadt/ ohne SITE_URL schreibt Pages-Adressen in die
    // Sitemap. Dann liefe jede Seite in ihr Zeitlimit statt in einen Befund.
    if (!(pfad + "/").startsWith(base)) throw new Error(`Sitemap (${m[1]}) passt nicht zum base-Pfad ${base}: SITE_URL beim Build gesetzt?`);
    return pfad.slice(base.length - 1) || "/";
  })
  .concat(ZUSAETZLICH);

const port = await new Promise((ok, nein) => {
  const probe = net.createServer();
  probe.once("error", nein);
  probe.listen(0, "127.0.0.1", () => {
    const { port } = probe.address();
    probe.close(() => ok(port));
  });
});
const herkunft = `http://127.0.0.1:${port}`;

// base ausdrücklich, weil der Build ihn je Ziel per Schalter setzt.
const server = spawn(
  process.execPath,
  [resolve(root, "node_modules/vite/bin/vite.js"), "preview", "--port", String(port), "--strictPort", "--host", "127.0.0.1", "--base", base],
  { cwd: root, stdio: "ignore" },
);

let auffaellig = 0;
let browser;
try {
  for (let start = Date.now(); ; ) {
    try {
      if ((await fetch(herkunft + base)).ok) break;
    } catch {
      /* Server startet noch */
    }
    if (Date.now() - start > 30000) throw new Error("vite preview antwortet nicht");
    await new Promise((r) => setTimeout(r, 200));
  }

  // swiftshader: Die Karten brauchen WebGL, ein CI-Rechner hat keine Grafikkarte.
  browser = await chromium.launch({ channel: "chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const seite = await browser.newPage({ viewport: { width: 1280, height: 860 } });

  let fehler = [];
  seite.on("pageerror", (e) => fehler.push(`Laufzeitfehler: ${e.message.slice(0, 200)}`));
  // Ein 404 meldet der response-Handler mit Adresse, die Konsolenzeile dazu wäre doppelt.
  seite.on("console", (m) => {
    if (m.type() === "error" && !m.text().startsWith("Failed to load resource")) fehler.push(`Konsole: ${m.text().slice(0, 200)}`);
  });
  // `vite preview` beantwortet eine fehlende Datei mit index.html und 200.
  // Eine eigene Datei, die als HTML kommt, obwohl sie nicht die Seite ist, fehlt also.
  seite.on("response", (r) => {
    if (!r.url().startsWith(herkunft + base)) return;
    const pfad = r.url().slice(herkunft.length);
    if (r.status() >= 400) fehler.push(`${r.status()} ${pfad}`);
    else if (r.request().resourceType() !== "document" && (r.headers()["content-type"] ?? "").includes("text/html")) fehler.push(`fehlt: ${pfad}`);
  });

  const startTitel = html.match(/<title>([^<]*)<\/title>/)[1];
  for (const pfad of pfade) {
    fehler = [];
    await seite.goto(herkunft + base.slice(0, -1) + pfad, { waitUntil: "load", timeout: 30000 });
    const text = await seite
      // Jede Seite ist ein eigenes Stück Code. Solange es lädt, steht in #inhalt
      // die Rose mit „Wird geladen“: Text ist da, die Seite nicht.
      .waitForFunction(() => {
        const inhalt = document.querySelector("#inhalt");
        return inhalt && !inhalt.querySelector('[aria-busy="true"]') && inhalt.innerText.trim().length > 0;
      }, null, { timeout: 10000 })
      .then(() => true, () => false);
    // Karten melden ihren Fehler erst, wenn Stil und Ebenen geladen sind.
    await seite.waitForTimeout((await seite.locator("canvas").count()) ? 2500 : 250);

    if (!text) fehler.push("#inhalt ist leer oder lädt noch");
    if (pfad !== "/" && (await seite.title()) === startTitel) fehler.push("Titel im Tab wie auf der Startseite");
    if (await seite.getByText("Diese Seite lässt sich gerade nicht anzeigen").count()) fehler.push("Fehlergrenze statt Inhalt");
    if (!(await seite.getByText("Konzeptvorschlag").count())) fehler.push("Hinweis „Konzeptvorschlag“ fehlt");

    if (fehler.length) {
      auffaellig++;
      console.log(pfad);
      for (const f of [...new Set(fehler)].slice(0, 6)) console.log(`    ${f}`);
    }
  }
} finally {
  await browser?.close();
  server.kill();
}

console.log(`${pfade.length} Seiten geprüft, ${auffaellig} auffällig`);
process.exit(auffaellig ? 1 : 0);
