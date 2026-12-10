# 🚒 LSS-Survivor

**Das Zusatzskript für** [**Leitstellenspiel.de**](https://www.leitstellenspiel.de)**, das dir die Routine abnimmt.**

Alarmierung, Verbandseinsätze, Sicherheitswachen, Ausbildung, Einkauf und sogar der Bau echter Wachen: LSS-Survivor erledigt das, damit du dich auf das konzentrieren kannst, was Spaß macht.

💬 **Discord (Support, Updates, Feature-Wünsche):** https://discord.gg/FXnQf5uScx

---

## ✨ Funktionen

**🚨 Einsätze**

* Alarmiert passende Fahrzeuge, auf Wunsch nur wenn der Einsatz komplett bedienbar ist
* Lukrative Einsätze zuerst, nicht machbare werden übersprungen
* NEF, RTH, Patiententransporte und Gefangene laufen mit
* Hängende Einsätze werden erkannt und Fahrzeuge abgezogen

**🛡️ Sicherheitswachen**

* Geplante Einsätze werden rechtzeitig vor Beginn besetzt
* Weit entfernte Fahrzeuge fahren früher los, damit sie pünktlich da sind

**🤝 Verband**

* Fährt bei Verbandseinsätzen mit (First Responder) und füllt Lücken bei Einsätzen anderer
* Teilt eigene Einsätze nach Verbandsregeln (Mindest-Credits, Schlussfahrzeug erst nach Ablauf der Zeit)
* Nutzt freie Plätze in Verbandslehrgängen und gibt eigene frei

**🏗️ Ausbau & Einkauf**

* Erkennt Engpässe und schlägt passende Fahrzeuge, Erweiterungen oder Gebäude vor (auf Wunsch nur als Vorschau)
* **Realbau:** baut Wachen an echten Standorten aus OpenStreetMap
* Ausbildung, Personalverteilung und ungenutzte Fahrzeuge an Engpässe verlegen

**📱 Komfort**

* Start/Stopp mit einem Klick, Dauerbetrieb, Nachtmodus
* Meldungen und Steuerung per Telegram oder Discord-Webhook
* Profil für neue Accounts mit Sparbesatzung und Aufbau-Modus
* Läuft auch auf dem iPad

---

## 📥 Installation

1. Installiere die Browser-Erweiterung **Tampermonkey**:

   * [Chrome](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   * [Firefox](https://addons.mozilla.org/de/firefox/addon/tampermonkey/)
   * [Safari (Mac & iPad)](https://apps.apple.com/app/tampermonkey/id1482490089)
2. Klicke hier: [**LSS-Survivor installieren**](https://raw.githubusercontent.com/LSS-Survivor/lss-survivor/main/lss-survivor.user.js)
3. Tampermonkey öffnet sich, klicke auf **Installieren**.
4. Öffne [leitstellenspiel.de](https://www.leitstellenspiel.de) und lade die Seite neu. Das LSS-Survivor-Fenster erscheint im Spiel.

Updates kommen automatisch über Tampermonkey.

### 🎨 Optional: LSS Modern (Design)

Ein zweites, kleines Skript, das die Spielseite modern und aufgeräumt aussehen lässt – nur Optik, es ändert nichts am Spiel:
einheitliches Raster ohne abgeschnittene Ränder, Einsätze als Karten mit Farbstreifen, ruhige dunkle Farben.
Die Karte lässt sich ausblenden – dann sitzt das LSS-Survivor-Fenster fest an ihrer Stelle.

Klicke hier: [**LSS Modern installieren**](https://raw.githubusercontent.com/LSS-Survivor/lss-survivor/main/lss-modern.user.js) · Design an/aus: 🎨 oder Alt+D · Karte an/aus: 🗺 oder Alt+K

---

## ⚙️ Erster Start

* LSS-Survivor startet im **Testmodus**: Es zeigt nur an, was es tun würde. Schalte den Testmodus erst aus, wenn alles passt.
* Unter **Profil** wählst du „großes Konto“ oder „neues Konto“ (Sparbesatzung, Aufbau-Modus, vorsichtige Käufe).
* Unter **Spielgebiet** kannst du Bundesländer festlegen, z. B. `DE-HH,DE-SH`. Leer = überall.
* Einstellungen lassen sich exportieren und in einem anderen Browser importieren. Zugangsdaten (Telegram, Discord) werden dabei nicht mitkopiert.

Hilfe beim Einrichten gibt's im Discord: https://discord.gg/FXnQf5uScx

---

## ❓ Häufige Fragen

**Kostet das was?**  
Nein, LSS-Survivor ist kostenlos.

**Verträgt es sich mit dem LSS-Manager?**  
Ja, beide können gleichzeitig laufen.

**Ich habe einen Fehler gefunden / eine Idee.**  
Melde dich im Discord: https://discord.gg/FXnQf5uScx – im Skript gibt es eine Diagnose-Funktion, deren Text du mitschicken kannst.

---

## ⚠️ Wichtiger Hinweis

Laut den AGB von Leitstellenspiel.de (§ 3.5) sind automatisierende Skripte verboten. Die Nutzung erfolgt **auf eigenes Risiko**, dein Account kann gesperrt werden. Dieses Projekt steht in keiner Verbindung zu Leitstellenspiel.de oder dessen Betreiber.
