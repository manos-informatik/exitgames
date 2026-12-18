# LUMA im Unterricht erproben

**Nur für die Lehrkraft.** Diese Seite, das [Drehbuch](../KONZEPT.md) und die [Werkzeugreserve](Reserve.html) enthalten Lösungen. Im Web spielen die Teams über den [Spielzugang](../README.md#lokal-ausprobieren). Für die Variante ohne Terminal stehen sieben [Etappen](etappen/) bereit.

## Vor der Stunde

- [ ] Unter einem **Schülerkonto am Schul-PC** den Spielzugang, Unterpfad, `tutorial`, Dateiendungen, Downloadordner, Tabwechsel und `export` prüfen. Danach den Spielstand mit `reset` und `RESET JA` löschen.
- [ ] Beide Fotos lokal auf Kameramodell, Aufnahmezeit und Änderungszeit mit Sekunden prüfen. Wenn die Windows-Details unvollständig sind, das EXIF-Blatt verwenden. Ein Upload zu Jimpl ist nur für die fiktiven Falldateien vorgesehen.
- [ ] CyberChef und HexEd.it öffnen. In CyberChef eine heruntergeladene `.cfg` unverändert als Datei in Input ziehen und den SHA-256-Wert mit der Reserve vergleichen. Für ein gesperrtes Schulnetz bei Bedarf eine lokale CyberChef-Kopie vorbereiten.
- [ ] In GIMP beide Korrekturschritte an der 16-Bit-Kopie ausführen. In Audacity das Spektrogramm mit linearer Skala bis 4000 Hz prüfen. Fenster und Funkkennung müssen vom letzten Platz aus erkennbar sein.
- [ ] Die [Reserve](Reserve.html) mit `tonwerte.png` und `spektrum.png` im selben Ordner öffnen. Die zwölf Abschnitte einzeln bereithalten. Nur bei Bedienproblemen das benötigte Blatt ausgeben. Die beiden Speicherblätter gehören zusammen. Erst nach der Adressbestimmung den Anhang von Spur 9 ausgeben.
- [ ] Drei bis fünf Teams mit dem [Beobachtungsbogen](../KONZEPT.md#bedienung-mit-drei-bis-fünf-teams-erproben) testen. Pro Spur Start, Ende und Zeitverlust durch Bedienung getrennt notieren. 50 Minuten für den Hauptfall sind ein Planwert.

## Ablauf mit und ohne Terminal

- **0–10 Minuten** · Prolog vorlesen, Vermutungen zu Reihenfolge und Absender sammeln.
- **10–20 Minuten** · Im Web `tutorial` nutzen. Ohne Terminal `probe.txt` öffnen, im Editor mit **Strg+F** suchen und an einer Kopie den Werkzeugwechsel ausprobieren. Die Rollen für Bedienung, Prüfung und Dokumentation nach jeder Spur wechseln.
- **20–70 Minuten** · Die Aufträge aus `auftrag.txt` bearbeiten. Bei den parallelen Spuren beide Ergebnisse abwarten. Fundstelle und Schlussfolgerung zeigen lassen. Erst danach die passende Antwort von Nele und gegebenenfalls die gemeinsame Szene vorlesen. Im Web übernimmt das Spiel die Freigabe.
- **70–80 Minuten** · Nach Spur 7 erst die eigene Erklärung mit zwei Belegen und einer offenen Frage sammeln. `bericht` ist freiwillig. Mit `sendung` Bens Korrektur abrufen oder aus dem Drehbuch vorlesen. Bei Zeitnot ab Minute 75 die [Befundkarte](../KONZEPT.md#befundkarte) im Plenum einsetzen. Der Nachtrag kann in eine weitere Stunde wandern.
- **80–90 Minuten** · Radiotexte vergleichen, die Rollen von KI und Schutzsteuerung besprechen und Ergebnisse sichern.

### Etappen ohne Terminal

Nur das jeweils freigegebene ZIP verteilen und vollständig entpacken lassen. Mit `Hilfen_NN.html` öffnen die Teams die beiden Hinweise je Spur. `Logbuch.txt` lässt sich unter einem Teamkürzel speichern. Bei `.log` oder `.cfg` hilft „Öffnen mit → Editor“. Frühere Ordner behalten, etwa für die Zuordnung in Spur 5. Die [Gesamtakte](../LUMA-Fallakte.zip) dient der Vorbereitung oder einem offenen Probelauf und zeigt sofort alle Spuren.

| Zeitpunkt | Paket | Inhalt |
|---|---|---|
| Einstieg | [01 Einsatz](etappen/01_Einsatz.zip) | Übung, Logbuch, Spur 1 |
| Nach 1 | [02 Kamera und Funk](etappen/02_Kamera_Funk.zip) | 2 und 3 in beliebiger Reihenfolge |
| Nach 2 und 3 | [03 Telegramm und Westufer](etappen/03_Telegramm_Westufer.zip) | 4 und 5 in beliebiger Reihenfolge |
| Nach 4 und 5 | [04 Speicher](etappen/04_Speicher.zip) | 6 |
| Nach 6 | [05 Empfang](etappen/05_Empfang.zip) | 7 und Redaktionspause |
| Nach der Sendung, freiwillig | [06 Nachtrag](etappen/06_Nachtrag.zip) | 8 und 9 in beliebiger Reihenfolge |
| Nach 8 und 9 | [07 Bandhülle](etappen/07_Bandhuelle.zip) | 10 und anschließend die Abschrift aus dem Drehbuch |

## Lösungskarte

| Spur | Erwartete Antwort nach `solve` | Wichtiger Beleg |
|---|---|---|
| 1 | `08:16:54 9` | Erste Lastwarnung bis Licht aus um 08:17:03 |
| 2 | `WEST-04 08:16:40 08:31:22` | Foto 148 mit Gurt, Kameramodell, Originalzeit und Export |
| 3 | `PNG C7C0 DREI` | PNG-Signatur, Bytes 0x1D und 0x1E, Display mit RX 41 auf Kanal B |
| 4 | `NOTSTROM FALKE` | Teil 2 um 08:16:54, Base64 rückgängig machen, `QRWVWURP IDONH` um drei zurück |
| 5 | `KLINIK 6 R42` | WEST-04 → WEST-02 → [sechs große und ein kleines Fenster](tonwerte.png) |
| 6 | `K8 RUHEMODUS 08:17:07` | Gemeinsame ID für Plan und Ziel, jüngste Statuszeit dieser ID |
| 7 | `sued.cfg 8cea220b 08:17:06` | 56 Stellen vergleichen, acht ergänzen. 08:16:40 + 14 s + 12 s |
| 8 | `M7` | [Spektrogramm](spektrum.png) im Intervall 8,50–11,75 s für FB-1211-0640 |
| 9 | `173068 PROFIL VERWECHSELT 17` | Erstes ZIP-Byte bei `0x2A40C`, Vorgang und Übernahmezeit auf Beleg 52 |
| 10 | `RH Q` | M7 → Rot, Band 17 → Zeile 17. `01010010 01001000 01010001` |

## Gesprächskarten für die letzten zehn Minuten

- **3 Minuten für die Meldung.** Zwei Entwürfe mit Ben vergleichen. Was belegt die Reihenfolge? Wieso war die erste Nachricht des Radios trotzdem plausibel?
- **2 Minuten für zwei Methoden.** Die Klasse ordnet je eine Fundstelle und die Grenze ihrer Aussage zu.

  | Verfahren | Leitfrage |
  |---|---|
  | Metadaten | Welcher Zeitstempel beschreibt die Aufnahme? Was könnte jemand geändert haben? |
  | Dateisignatur | Warum widersprechen die ersten Bytes der Endung `.wav`? |
  | Codierung und Verschlüsselung | Welchen Schritt kann jeder ohne Schlüssel rückgängig machen? Wo braucht ihr die Zahl vom Display? |
  | Prüfsumme | Welche Datei passt? Was sagt das über die Person, die sie ausgewählt hat? |
  | Spektrogramm | Wie wird die Funkkennung ohne Abspielen sichtbar? |
  | Steganografie | Was steckt in den letzten Bits der Farbwerte? Warum braucht ihr zusätzlich die Abschrift? |

- **4 Minuten für Verantwortung.** Aus `systeminfo.txt` Prognose und feste Regel unterscheiden. Den Eintrag `QUELLE` im Speicher mit den 61 Prozent der unabhängigen Messung vergleichen. Wie hätten getrennte Ausgänge den Vorfall verhindert? Welcher Beleg trägt die Aussage zur Stromversorgung der Klinik? Was bleibt nach dem letzten Speicherstand offen?
- **1 Minute für die Sicherung.** `export` ausführen und auf gemeinsam genutzten Geräten zurücksetzen.

## Pflege

Die fertigen Pakete lassen sich ohne Python verteilen. Beide Kamerafotos sind fiktive KI-Bilder. Alle Daten sind für das Spiel erstellt. Die folgenden Schritte im Projektordner ausführen.

1. Aufträge und Hinweise in `KONZEPT.md`, Beweise in `lehrkraft/erstellen.py` und die Zeitlinie in `lehrkraft/befunde.js` pflegen. `python3 lehrkraft/erstellen.py` erzeugt die Arbeitsdateien, Gesamtakte und sieben Etappen neu. Benötigt Python 3.10+, Pillow, NumPy, ExifTool und DejaVu Sans Mono Bold. Nach Änderungen an den Bilddaten die ausgegebene ZIP-Position und den Bildkopf mit der Lösungskarte und den Tests vergleichen.
2. Nach Änderungen am Monitorbild oder Tonsignal die beiden Kontrollansichten erneuern.

```sh
ffmpeg -v error -y -i fall/05_westufer/monitor.png -vf "format=gray16le,lut=y='clip(val*65535/28,0,65535)',format=gray" lehrkraft/tonwerte.png
sox fall/08_rueckkanal/rueckkanal.wav -n rate 8000 spectrogram -y 257 -x 1600 -w Hann -z 60 -Z -26 -t "Funkarchiv   |   Messung West" -o lehrkraft/spektrum.png
```

3. `python3 lehrkraft/reserve.py` erzeugt die Druckblätter. Mit `python3 lehrkraft/pruefen.py` die Inhalte, Archivkopien, Etappen und Lösungswege prüfen. Zusätzlich Fenster, Schrift und Spektrogramm visuell beurteilen.
4. Mit `npm test` das Spiel bauen und prüfen. Für den vollständigen Chrome-Test einmal `npm ci` und anschließend `npm run test:browser` ausführen. Nur `dist/` bereitstellen.
