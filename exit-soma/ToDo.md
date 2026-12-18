# Abnahme SOMA · 18.12.2026

**Stand** · Lokale Prüfung in Chrome unter Linux. Die Zeitwerte und die Wirkung im Klassenraum sind noch zu erproben. Eine Veröffentlichung war kein Teil des Auftrags.

| Prüfpunkt der Vorlage | Status | Nachweis und Grenze |
|---|---|---|
| Lehrplan | bestanden | [Konzept](KONZEPT.md), amtliche Fassung, reguläre Klasse 7, fünf gemeinsame Ziele. |
| Spielwelt | bestanden | Tabellen im Konzept und Durchläufe 123456 und 132456. In beiden Fällen schließt die Rettung ohne Pflichteintrag ab. |
| Vielfalt | bestanden | Beide Denkwege jeder Karte mit den Daten auf Papier durchgerechnet. Die zwei Ansätze zu HTML/CSS wurden zusätzlich im Browser erprobt. Alle Zeitwerte sind geschätzt. |
| Hilfen | bestanden | Alle vier Abrufe je Station im Browser, auch nach Wechsel. Gegenfragen und Werkzeugersatz in der [Lehrkraftmappe](lehrkraft/README.md). |
| Antwortprüfung | bestanden | `npm test` prüft unter anderem 128 Webentwürfe mit sechs Treffern, 65 536 Kombinationen aus Zeile und Hexwert und 1024 Kombinationen im Finale. Tests für Schreibweisen, Einheiten, exakte Dezimalbrüche, vertauschte Teile, unvollständige Eingaben und Gegenproben. Umlaute in Notizen und Export. |
| Freischaltungen | bestanden | Rekursive Prüfung aller erreichbaren Reihenfolgen und Rücksprünge. Browser prüft gesperrte Station, verfrühten Export, Hilfen und zweiten gültigen Entwurf. Keine optionalen Rätsel oder Tab-Vervollständigung vorgesehen. |
| Sitzung | bestanden | Chrome mit und ohne Notizen, Reload im Prolog, beim Schreiben, nach Stationswechsel, in beiden Werkstätten und nach dem Ende. Versionsschutz, Speicherblockade, anderer Pfad, Textausgabe, Esc, falsche und richtige Resetbestätigung. |
| Downloads | bestanden | Sieben echte Datenkopien einschließlich Funkprobe byteweise verglichen. Logbuch inhaltlich mit mehrzeiligem UTF-8-Text geprüft. ZIPs entpackt und Webdaten und Material gegengeprüft. Abbruch beim Nachladen und erneutes Senden getestet. Externe Tabs entfallen, alle Inhalte bleiben im Spiel. |
| Darstellung | bestanden | Kontrollbilder für Start, Prolog, Fehlermeldung, Logbuch, lange Aufträge, Werkstätten und Abschluss gesichtet. 1366 × 768, 390 × 844 und Tastaturlauf mit großer Schrift bei 430 × 800, reduzierte Bewegung. A4-Druckvorschau mit 15 Seiten auf vollständige Textenden geprüft. |
| Auslieferung | bestanden | Frischer Build mit Positivliste, Dateistart ohne Netz, lokaler HTTP-Stamm und Unterpfad. ZIP entspricht dist/. Kein Eingriff in das Nachbarspiel, die Repository-Startseite oder Pages. Live-Veröffentlichung entfällt mangels Auftrag. |
| Praxistest | offen | Unter einem Schulprofil Filter, Dateizugriff und -endungen, Downloads, Speicherdauer, Browser, Projektion aus der letzten Reihe und Bedienung mit tatsächlich verwendeten Hilfsmitteln testen. Drei bis fünf Teams mit dem Beobachtungsbogen begleiten. |
| Offlinevariante | bestanden | Fünf Etappenpakete und Gesamtmaterial entpackt. Beide Reihenfolgen mit den enthaltenen Daten und Freigabegrenzen nachvollzogen. Alle Hilfekarten mit dem Webbestand abgeglichen. Der Schluss steht in der Lehrkraftmappe. Papierdurchlauf mit echten Teams ist Teil des offenen Praxistests. |
| Übergabe | bestanden | Direktstart, lokale Servervariante, Unterrichtsplan und getrennte Ausgaben geprüft. [Startanleitung](README.md) und [Lehrkraftmappe](lehrkraft/README.md). |

## Änderungen aus der Erprobung

- Ein bloßes Wiederholen der Zahl im Einstieg hätte die Zuordnung umgangen. Die erste Station verlangt zusätzlich einen Messkanal und hat zwei Reihen mit demselben Endwert.
- Eine CSS-Musterantwort hätte mehrere passende Entwürfe ausgeschlossen. Der Prüfer wertet stattdessen die Wirkung auf beide Elemente aus.
- Eine einzige Bildregel hätte nur einen Zugang geboten. Die Spaltensummen lassen sich unabhängig vom Spiegelbild nutzen. Der Hexwert verlangt die Verbindung zur Codierung.
- Beim ersten Dateistart kollidierten zwei globale Variablen. Der Anwendungscode hat jetzt einen eigenen Geltungsbereich. Der Browsertest öffnet die Datei direkt und spielt sie bis zum Ende.
- Die Messkarte der ersten Station war bei 768 Pixeln Höhe unnötig lang. Kürzere Zeilen und eine kompaktere Darstellung zeigen die gesamte Reihe. Bei großer Schrift bleiben breite Tabellen im eigenen Bereich horizontal scrollbar. Die Tastaturprüfung kontrolliert den Erhalt der Spalten.
- Langfristige Kontrolle nach Änderungen mit `npm test` und `npm run test:browser`. Die Tests erzeugen temporäre Kontrollbilder und eine Druckprobe. Nach der ersten Unterrichtserprobung Zeiten je Station, Hilfestufe und Bedienhürden getrennt auswerten.
