# Geschichte NRW – Sek I (Hauptschule) – Web‑App (nur HTML, CSS & JS)

Diese einfache Lern‑App (Deutsch) hilft Schüler*innen der **Hauptschule NRW** (Sek I, **Klassen 5–10**) beim Lernen in **Geschichte** – komplett **ohne Frameworks**, nur mit **HTML, CSS & JavaScript**. Der Lernfortschritt wird **lokal** im Browser gespeichert (localStorage).

**Curriculare Orientierung:** Inhalte & Beispiele folgen thematisch dem **Lehrplannavigator NRW – Lernbereich Gesellschaftslehre (Erdkunde, Geschichte, Politik)**, Hauptschule (NEU ab 2022/23). Offizielle Einstiegsseite zu **Kernlehrplänen**: Bildungsportal NRW.Quellen: Lehrplannavigator (Hauptschule, GL) · Bildungsportal Kernlehrpläne.

## Ordnerstruktur
```
content/            # Module, Lektionen, Quiz (JSON)
index.html          # Single-Page-App
style.css           # Dark-Theme Styles
app.js              # Routing, Rendering, Progress (localStorage)
```

## Start (lokal)
1. ZIP entpacken.  
2. Öffne `index.html` im Browser (Doppelklick).  
   > Tipp: Falls dein Browser lokale `fetch()`-Anfragen blockiert, starte einen Mini-Server:
   ```bash
   # Python 3
   python3 -m http.server 8080
   # oder Node
   npx http-server -p 8080
   ```
   Rufe dann `http://localhost:8080` auf.

## Bedienung
- **Start**: Überblick & Lernpfade (Jahrgänge 5/6, 7/8, 9/10).  
- **Lernpfade**: Module öffnen → **Lektion** lesen/als erledigt markieren (**+5 XP**).  
- **Quiz**: sofortiges Feedback, **XP** und einfacher **Kompetenz‑Boost** (Sach/Methoden/Urteil/Handlung).  
- **Fortschritt**: XP, erledigte Lektionen, Quiz‑Bestwerte, Kompetenzen je Modul.  
- **Zurücksetzen**: löscht lokale Daten (keine Server‑Speicherung).

## Anpassung
- Inhalte in `content/modules.json` erweitern (weitere Module, Lektionen, Quizfragen).  
- Styling in `style.css`.

## Datenschutz
- Keine Nutzerkonten, keine Server‑Calls. Alle Daten bleiben im Browser (localStorage). Bei gemeinsam genutzten Geräten kann der Fortschritt für alle sichtbar sein – ggf. **eigenes Benutzerprofil** (separate Browserprofile) verwenden.

## Quellen (NRW)
- Lehrplannavigator NRW – Hauptschule, Gesellschaftslehre (Erdkunde, Geschichte, Politik) **NEU ab 2022/23**:  
  https://lehrplannavigator.nrw.de/sekundarstufe-i/hauptschule/gesellschaftslehre-erdkunde-geschichte-politik-neu-ab-20222023
- Bildungsportal NRW – **Kernlehrpläne** (Sek I Überblick):  
  https://www.schulministerium.nrw/kernlehrplaene

*Diese App ist eine Demonstration ohne Anspruch auf Vollständigkeit oder amtliche Richtigkeit. Bitte gleiche Inhalte mit dem schulinternen Lehrplan ab.*
