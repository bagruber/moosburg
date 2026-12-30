// SPA redirect handshake with 404.html — restores the path the user asked for.
// Part of the bundle instead of inline in index.html: moosburg.eu sends a CSP
// with script-src 'self', which blocks inline scripts. main.tsx imports this
// first, so it runs before the router reads the location.
import { urspruenglicheAdresse } from "./lib/spaPfad";

const ziel = urspruenglicheAdresse(window.location.pathname, window.location.search, window.location.hash);
if (ziel !== null) window.history.replaceState(null, "", ziel);
