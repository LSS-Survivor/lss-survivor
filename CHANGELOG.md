# Changelog

## 3.0.8 – 10.12.2026

- Neu: Ein-Klick-Alarm (Einstellung „Ein-Klick-Alarm“, standardmäßig aus). Der „Alarm“-Knopf in der Einsatzliste schickt sofort alles Nötige. Geht es nicht komplett, kommt eine Meldung mit dem, was fehlt, und den Knöpfen „Trotzdem schicken“ und „Fenster öffnen“. Bei einer Nachforderung im laufenden Einsatz wird das Verfügbare direkt geschickt. Bei freigegebenen und fremden Verbandseinsätzen kein ELW/FüKw vor der Endzeit. Umschalt+Klick öffnet das Einsatzfenster wie gewohnt.
- Neu: Andocken. Blendet das Design-Skript „LSS Modern“ die Karte aus, sitzen das Bot-Fenster und das Sprechwunsch-Fenster fest als Kacheln an ihrer Stelle.
- Behoben: „3 Wasserwerfer“ wurde als „3 Liter Wasser“ gelesen – fehlende Wasserwerfer wurden deshalb nie nachgeschickt.

## 3.0.7 – 10.12.2026

- Engpass vor Realbau: Offene Kauf-/Ausbau-Vorschläge bis 300.000 Cr (zusammen höchstens 1 Mio.) hält der Realbau zusätzlich zur Reserve zurück.
- Fehlende RTW: Stellplatz-Ausbauten dafür baut der Bot jetzt selbst (bis „Bauen automatisch bis“). Bisher plante er dafür einen NAW ein, der einen Notarzt braucht – deshalb landete der Ausbau nur in der Vorschlagsliste.
- Kein doppelter Neubau mehr: Derselbe Neubau-Vorschlag kommt nicht mehr doppelt in die Liste, vor dem Bauen wird geprüft, ob dort schon eine Wache steht, und der Bot wartet bis zu 30 Sekunden auf die Bestätigung des Spiels.

## 3.0.6 – 09.12.2026

- Sprechwünsche: Alte Funkmeldungen, deren Fahrzeug längst keinen Status 5 mehr hat, werden im Funk blass als „✓ erledigt“ markiert.

## 3.0.5 – 09.12.2026

- Neu: Fenster „Sprechwünsche“ neben dem Bot für Sprechwunsch-Admins (Einstellung „Sprechwunsch-Admin-Fenster“, standardmäßig aus). Zeigt alle offenen Verbands-Sprechwünsche mit Besitzer, Einsatz und Wartezeit, älteste zuerst. Ist der Besitzer offline, kann der Patient/Gefangene dort ohne Transport entlassen werden (einzeln oder alle auf einmal).

## 3.0.4 – 09.12.2026

- Neu: Bei [Verband]-Sprechwünschen im Funk steht, wem das Fahrzeug gehört und wie lange der Wunsch schon offen ist (ab 30 Min. orange, ab 1 Std. rot). Einstellung „Sprechwünsche: Besitzer & Wartezeit“.

## 3.0.3 – 09.12.2026

- Realbau: Standort-Abfragen bei OpenStreetMap haben jetzt eine Zeitgrenze und warten nicht mehr endlos.
- Realbau: Ein hängendes Laden gilt nach 15 Minuten als abgebrochen und wird neu gestartet.
- Realbau: Unter der Länderliste steht jetzt, warum gerade nicht gebaut wird (z. B. Personal, Credit-Reserve, Leitstelle, Standorte laden). Dasselbe steht in der Diagnose.

## 3.0.2 – 08.12.2026

### Neu: ITH (Intensivtransporthubschrauber)
- Der ITH (Fahrzeugtyp 193) wird jetzt unterstützt.
- Er zählt bei der Alarmierung als RTH, als Notarzt-Fahrzeug und für Intensivverlegungen (ITW/ITH).
- Ausbau und Einkauf kennen den ITH (400.000 Credits, an RTH-Stationen, Besatzung 3–4 mit 1× Notarzt und 2× Intensivpflege), auch solange die LSSM-Daten ihn noch nicht enthalten.

## 3.0.1 – 08.12.2026

- Realbau: kein falsches „Bau fehlgeschlagen“ mehr, wenn das Spiel ein neues Gebäude erst verzögert meldet.
- Realbau: Die Credit-Reserve wird beim schnellen Bauen mehrerer Wachen nicht mehr unterschritten.
- Ausbildung: Bei Lehrgängen wird Personal mit den wenigsten Ausbildungen bevorzugt.

## 3.0.0 – 06.12.2026

- Erste öffentliche Version.
