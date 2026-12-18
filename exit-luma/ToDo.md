# Analyse und Feedback – Die letzte Nachricht von LUMA

> **Zielgruppe** Klasse 9 · **Spielzeit** 90 Minuten · **Gruppengröße** 2–3 Personen  
> **Prüfumfang** Story, sämtliche zehn Rätsel, Beweisdateien, Lösungsmöglichkeiten, Benutzeroberfläche, Unterrichtskonzept und technische Umsetzung.

## Umsetzungsstand

**18.12.2026 · 23 von 24 Punkten der [Prioritätenliste](#15-abschließende-prioritätenliste) im Projekt umgesetzt.** Unter jedem Punkt steht, was geändert wurde und woran sich die Änderung überprüfen lässt.

- **Noch offen** ist der Praxistest unter einem Schülerkonto im Schulnetz. Die 90 Minuten bleiben eine Planung. Die tatsächliche Lösbarkeit und der Zeitbedarf mit unerfahrenen Teams müssen im Unterricht erprobt werden.
- **Für den Einsatz** gelten die [aktuelle Lösungskarte](lehrkraft/README.md#lösungskarte), das [Drehbuch](KONZEPT.md) und die [Spielanleitung](README.md). Die Abschnitte 1–14 und das ursprüngliche Fazit dokumentieren die Ausgangsfassung. Dort stehen noch die damaligen Dateigrößen, Antworten und Prüfergebnisse.
- **Die Veröffentlichung** ist lokal vorbereitet. Der Pages-Workflow liefert beim nächsten Lauf nur den Spielordner aus. Es gab keinen Live-Upload und keine Änderung der Repository-Sichtbarkeit. Wer ein öffentliches Quellrepository einsehen kann, kann dort auch die Lösungen lesen.
- **Die Antwortprüfung** erfolgt lokal im Browser. Die Teams müssen zusätzliche Befunde eingeben, etwa die fehlenden acht Hashzeichen. Die Anwendung kann weder den Einsatz eines bestimmten Werkzeugs nachweisen noch gezielte Einsicht in heruntergeladene Daten verhindern. Fachlich gleichwertige Lösungswege bleiben zulässig. Die Lehrkraft kann die Fundstelle zeigen lassen.

### Weitere Änderungen aus der Einzelanalyse

- **Spur 1** · Das [Einsatzprotokoll](fall/01_einsatz/einsatz.log) umfasst 423 Ereignisse mit unterschiedlichen Messintervallen und vier Warnungen. Gefragt sind die erste Lastwarnung und der selbst berechnete Abstand bis zum Lichtausfall.
- **Spur 3** · Zum Dateityp und Displaywort kommen zwei Bytes aus dem Dateikopf. Die feste PNG-Signatur stünde bereits in [formate.txt](fall/03_funk/formate.txt). Deshalb beschreibt die Tabelle die Adressen und ein fremdes Beispiel. Bloßes Umbenennen liefert den Kontrollwert noch nicht.
- **Spuren 4–7** · Die Klinik meldet sich, die unabhängige Messkurve trifft ein und widerspricht dem Alarm. Am letzten Speicherstand lässt sich eine spätere Löschung weder belegen noch ausschließen. Diese Grenzen der Belege stehen in Neles Antworten und den Gesprächskarten.
- **Bedienung** · `start` fasst den Vorfall zusammen und verweist auf `prolog`. `hilfe 1` und `hilfe 2` ergänzen `hint`. Alte Spielstände übernehmen den Fortschritt. Bei fehlgeschlagenem Nachladen lässt sich die Eingabe wiederholen.
- **Unterricht** · Wechselnde Teamrollen, eine gemeinsame Auflösung bei Zeitnot, eine lokale EXIF-Alternative, ein PowerShell-Befehl für SHA-256 und einzelne Ersatzblätter für ausgefallene Werkzeuge sind in der [Lehrkraftanleitung](lehrkraft/README.md) und der [Reserve](lehrkraft/Reserve.html) beschrieben.

### Prüfung der überarbeiteten Fassung

| Prüfung | Ergebnis |
|---|---|
| `python3 lehrkraft/pruefen.py` | 45 Dateien in der Gesamtakte, sieben getrennte Etappen und Belege aller zehn Spuren geprüft. |
| `npm test` | 18 Tests bestanden, einschließlich Freischaltungen, Eingabevarianten und zulässiger Dateien im Webordner. |
| `node tests/browser.js` nach dem Build | Alle acht Reihenfolgen bis zum Abspann sowie 43 Downloads in Chrome geprüft. 33 Dateien sind bytegleich, bei zehn Aufträgen entfallen die Unterrichtsnotizen. |
| Bedienung und Fehlerfälle | Tastatur, vergrößerte Schrift, Spielstände, Export, blockierter Speicher, fehlerhafte Downloads und fehlende Abschnitte im lokalen Test geprüft. |
| Druckvorschau | Chrome erzeugt zwölf A4-Seiten aus `Reserve.html`. Beide Kontrollbilder werden geladen. |
| Pages | Lokal nachgebildeter Veröffentlichungsordner mit 66 Dateien unter `exit-luma/dist/`. Der Vergleich mit `dist/` ergab keine Abweichungen. |

### Bildnachweis

- Für das zusätzliche fiktive Kamerafoto wurde das integrierte Bildwerkzeug ImageGen verwendet. [Gespeicherte Vorlage](lehrkraft/hof-vorlage.jpg) und [Spielkopie mit EXIF-Daten](fall/02_kamera/zufahrt_147.jpg).
- Verwendeter Prompt

  > Photorealistic 3:2 landscape gate camera still. A plain white German utility panel van exits a wet brick municipal depot through an open red and white barrier. Slightly elevated rear three-quarter view. Show both plain closed rear doors clearly, no strap, no tape, no logo. Blurred unreadable plate. Foggy November morning by a river, cobbles, bare trees, amber streetlamp. No people, text, timestamp or overlay.

---

## Ausgangsanalyse vor der Umsetzung

Ich habe das Spiel einschließlich der tatsächlichen Schülerdateien untersucht, die Lösungen anhand der Rohdaten nachvollzogen und die vorhandenen automatisierten Tests ausgeführt. Die folgenden Einschätzungen zur Schwierigkeit beruhen auf dieser Analyse. Ein Praxistest mit einer neunten Klasse steht noch aus.

[Direkt zur priorisierten Checkliste](#15-abschließende-prioritätenliste)

## 1. Gesamtbewertung

| Bereich | Bewertung | Einschätzung |
|---|---|---|
| Grundidee | 🟢 Sehr gut | Eigenständige, interessante und altersgerechte Spielidee |
| Atmosphäre | 🟢 Sehr gut | Liebevolle Details und ein wiedererkennbares Erscheinungsbild |
| Story und Dramaturgie | 🟡 Gut | Interessante Auflösung, einige logische Schwächen |
| Zusammenhang der Rätsel | 🟢 Sehr gut | Viele Ergebnisse werden sinnvoll weiterverwendet |
| Schwierigkeitsgrad | 🟡 Gut | Einzelne Aufgaben sind zu leicht umgehbar, andere bedienungsintensiv |
| Beweisdateien | 🟡 Ausbaufähig | Teilweise sehr überzeugend, teilweise zu klein oder zu offensichtlich konstruiert |
| Vermeidung von Abkürzungen | 🟠 Überarbeitungsbedarf | Besonders bei Spur 6, 7 und 9 |
| Unterrichtstauglichkeit | 🟡 Gut | Zeitplanung und Werkzeugwechsel sind die größten Risiken |
| Benutzeroberfläche | 🟢 Sehr gut | Übersichtliche, durchdachte und zugängliche Umsetzung |
| Technische Umsetzung | 🟢 Sehr gut | Umfangreiche und erfolgreiche automatisierte Tests |

### Was besonders gut gelungen ist

- Die Geschichte verbindet informatische Konzepte mit einer persönlichen, emotionalen Handlung.
- Die rätselhafte Nachricht mit der Küche erzeugt unmittelbar Neugier.
- Die Rätsel wirken größtenteils wie echte Ermittlungsarbeit.
- Die Schülerinnen und Schüler arbeiten mit tatsächlich untersuchbaren Dateien und realen Werkzeugen.
- Bereits gewonnene Erkenntnisse werden in späteren Rätseln benötigt.
- Der Wechsel zwischen frei wählbaren und gemeinsamen Spuren lockert den Spielablauf auf.
- Die Unterscheidung zwischen gesicherten Erkenntnissen und Vermutungen ist didaktisch besonders wertvoll.
- Die Auflösung hinterfragt die vorschnelle Zuschreibung menschlicher Absichten an eine KI.
- Der freiwillige Nachtrag ermöglicht eine sinnvolle Differenzierung.
- Der Verzicht auf Countdown, Strafpunkte und erzwungene Logbucheinträge ist für den Unterricht sinnvoll.

---

## 2. Die wichtigsten Verbesserungen im Überblick

Diese Punkte würde ich vor dem ersten größeren Unterrichtseinsatz priorisieren.

- 🔴 **Spur 7 so überarbeiten, dass die Prüfsummenberechnung tatsächlich erforderlich ist.**
- 🔴 **Die Veröffentlichung der Lehrkraftmaterialien und Musterlösungen verhindern.**
- 🔴 **Den Speicherabzug in Spur 6 deutlich umfangreicher und weniger eindeutig gestalten.**
- 🟠 Die technische Ursache des Zwischenfalls innerhalb der Geschichte plausibler erklären.
- 🟠 Die Herkunft und Funktion der ungewöhnlichen Beweisdateien besser begründen.
- 🟠 Die Auswertung des Hauptfalls stärker in die Hände der Schülerinnen und Schüler legen.
- 🟠 Die beiden Belege in Spur 9 ähnlich plausibel gestalten.
- 🟠 Die tatsächliche Bearbeitungszeit mit unerfahrenen Schülerteams überprüfen.
- 🟡 Die kurzen Textdateien durch glaubwürdige zusätzliche Informationen ergänzen.
- 🟡 Den Zusammenhang zwischen LUMA, der Klinik, dem Stromnetz und der alten Übung verdeutlichen.

---

## 3. Story und Dramaturgie

### 3.1 Der Einstieg

#### 🟢 Was gut funktioniert

- Der Prolog ist anschaulich geschrieben und erzeugt eine nachvollziehbare Situation.
- Der rote Schirm, der Dackel, der Nebel und das Telefonat geben der Geschichte Persönlichkeit.
- Die Nachricht „Nele, du hast die Küche mitgezählt.“ ist ungewöhnlich, einprägsam und weckt Interesse.
- Die widersprüchlichen Aussagen von Nele und dem Lokalradio schaffen einen konkreten Ermittlungsauftrag.
- Der vermeintliche Zusammenhang zwischen einer persönlichen Nachricht der KI und dem Stromausfall bietet einen guten Einstieg in die kritische Auseinandersetzung mit künstlicher Intelligenz.

#### 🟠 Verbesserungsvorschläge

- **Der Prolog beantwortet bereits eine der zentralen Ermittlungsfragen.**
  - Die Schülerinnen und Schüler erleben ausdrücklich, dass zuerst die Laternen ausgehen und anschließend die Nachricht erscheint.
  - Damit wissen sie bereits, dass Nele recht hat.
  - Die erste Ermittlung dient hauptsächlich der Bestätigung eines bekannten Sachverhalts.
  - Spannender wäre es, wenn die Reihenfolge zunächst weniger eindeutig wäre.
- **Die genaue Uhrzeit der Nachricht wird zu früh verraten.**
  - Im Prolog steht bereits `08:17:06`.
  - Diese Uhrzeit gehört später zur Lösung des letzten Haupträtsels.
  - Dadurch verliert die abschließende Zeitberechnung an Bedeutung.
- **Die Radioaussage ist etwas unplausibel.**
  - Ben telefoniert während des Vorfalls unmittelbar mit Nele.
  - Trotzdem berichtet er später eine falsche Reihenfolge und beruft sich dabei auf eine Mitarbeiterin der Leitstelle.
  - Es fehlt eine Erklärung, wie dieses Missverständnis entstanden ist.

#### Konkreter Änderungsvorschlag

- Ben hört während des Telefonats lediglich ein Geräusch, Neles erschrockene Reaktion und anschließend den Verbindungsabbruch.
- Seine Redaktion rekonstruiert daraus vorschnell den vermeintlichen Ablauf.
- Nele ist sich aufgrund des hektischen Moments selbst nicht vollständig sicher.
- Die Uhrzeit der Nachricht wird lediglich als `08:17 Uhr` angezeigt.
- Die genaue Sekunde müssen die Teams später durch die Untersuchung rekonstruieren.

Eine mögliche Formulierung für Nele wäre

> „Ich hätte schwören können, dass die Laternen schon aus waren. Aber das ging alles so schnell. Ben sagt, in seiner Redaktion hätten sie es anders verstanden. Könnt ihr herausfinden, was sich wirklich belegen lässt?“

Dadurch entsteht echte Unsicherheit und ein stärkerer Ermittlungsanreiz.

### 3.2 Die Rolle von LUMA

#### 🟠 LUMAs Aufgaben werden zu spät erklärt

- Zu Beginn erfahren die Teams nur, dass LUMA die Stadt-KI ist.
- Welche Aufgaben sie übernimmt und welche Befugnisse sie besitzt, bleibt lange offen.
- Insbesondere der Zusammenhang zwischen Straßenbeleuchtung, Stromversorgung und Klinik wird erst im späteren Verlauf deutlich.
- Für die Schülerinnen und Schüler ist dadurch schwer einzuschätzen, welches Verhalten überhaupt ungewöhnlich ist.

**Empfehlung**

- Bereits im Prolog einige grundlegende Informationen einbauen.
- Alternativ im Startverzeichnis eine zusätzliche Datei `systeminfo.txt` bereitstellen.

```text
STADTWERKE FALKENBRÜCK
Anlagenübersicht / Leitstelle West

System          LUMA
Inbetriebnahme  Oktober 2025

Aufgaben
- Überwachung der regionalen Stromversorgung
- Auswertung eingehender Messwerte
- Erkennung drohender Überlastungen
- Steuerung nachrangiger Verbraucher
- Sicherstellung der Versorgung kritischer Einrichtungen

Betriebszustand vor Schichtbeginn
Automatikbetrieb aktiv
```

- Die Datei sollte die spätere Lösung offenlassen.
- Sie würde den Teams ermöglichen, frühzeitig eigene begründete Hypothesen aufzustellen.

#### 🟠 Der KI-Aspekt könnte stärker herausgearbeitet werden

- Im aktuellen Spiel verhält sich LUMA überwiegend wie eine regelbasierte Steuerung.
- Die eigentliche Ursache ist eine falsch geladene Konfiguration.
- Die persönliche Nachricht stammt aus einer Aufzeichnung.
- Welche Aufgabe tatsächlich durch künstliche Intelligenz übernommen wird, bleibt unklar.

**Empfehlung**

- LUMA beispielsweise für die Vorhersage von Lastspitzen einsetzen.
- Die eigentliche Abschaltung erfolgt anschließend über eine fest definierte Schutzfunktion.
- Damit lässt sich im Unterricht zwischen folgenden Bestandteilen unterscheiden.
  - Eingabedaten
  - KI-gestützte Vorhersage
  - Fest programmierte Regeln
  - Automatische Handlungen
  - Menschliche Verantwortung

**Mögliche Abschlussfrage**

> Welche Entscheidung hat LUMA selbst getroffen, welche war bereits vorgegeben und an welcher Stelle ist der eigentliche Fehler entstanden?

### 3.3 Die Ursache des Stromausfalls

#### 🟠 Der zentrale technische Fehler benötigt eine bessere Erklärung

Momentan kann eine Übungskonfiguration offenbar ohne weitere Prüfung in das produktive Stromnetz geladen werden. Anschließend haben simulierte Messwerte unmittelbare Auswirkungen auf die reale Stadt.

Das ist grundsätzlich eine geeignete Grundlage für die Geschichte. Allerdings ergeben sich mehrere Fragen.

- Warum befinden sich Übungsdaten auf einem Wartungswagen für das reale Stromnetz?
- Warum dürfen Übungsprofile überhaupt in der Leitstelle geladen werden?
- Warum existiert keine zusätzliche Bestätigung?
- Weshalb kann eine Übung reale Verbraucher abschalten?
- Warum erkennt LUMA den Widerspruch zwischen den tatsächlichen und den simulierten Messwerten nicht?
- Wieso wird ausgerechnet eine acht Jahre alte Übung verwendet?

#### Empfehlung

Die Geschichte um eine konkrete Wartungssituation ergänzen.

- Ein defekter Steuerungsrechner musste kurzfristig ersetzt werden.
- Dafür wurde ein ehemaliges Schulungsgerät verwendet.
- Auf diesem befanden sich noch ältere Betriebsprofile.
- Beim Wiederherstellen der Konfiguration wurden Produktiv- und Schulungsdaten gemeinsam übernommen.
- Die Trennung zwischen beiden Betriebsarten erfolgte bislang über unterschiedliche Geräte.
- Durch den Austausch entfiel diese Trennung versehentlich.

Dadurch erhielten mehrere bereits vorhandene Elemente eine zusätzliche Bedeutung.

- Der Wartungswagen.
- Das Reservegerät.
- Die alten Übungsdateien.
- Der Zusammenhang mit Neles Ausbildung.
- Die spätere Quittung über die Profilverwechslung.

Die Erklärung ließe sich schrittweise über mehrere Dateien verteilen, sodass sie erst gegen Ende vollständig verständlich wird.

### 3.4 Die alte Übung aus dem Jahr 2018

#### 🟢 Besonders gelungen

- Die Verbindung zwischen einer persönlichen Erinnerung und der technischen Ursache ist eine der größten Stärken des Spiels.
- Das Küchenfenster besitzt sowohl eine fachliche als auch eine emotionale Bedeutung.
- Die Erkenntnis, dass der Satz aus einer Zeit vor LUMAs Existenz stammt, ist ein guter Wendepunkt.
- Die Geschichte mit den ausgeliehenen Socken rundet den Nachtrag glaubwürdig und menschlich ab.

#### 🟠 Verbesserungsvorschläge

- **Die gesamte alte Übung dauert laut Abschrift lediglich 13 Sekunden.**
  - Nach vier Sekunden fragt Ruth nach den Fenstern.
  - Vier Sekunden später antwortet Nele.
  - Weitere vier Sekunden später erfolgt bereits die Korrektur.
  - Direkt danach endet die Übung im Ruhemodus.
  - Für einen Ausbildungsvorgang mit geschriebenen Nachrichten wirkt das sehr knapp.
- **Warum wird eine persönliche Unterhaltung für spätere Übungsdurchläufe gespeichert?**
  - Die Lehrkraftfassung erklärt die Wiederverwendung.
  - Die Schülerinnen und Schüler erfahren darüber vergleichsweise wenig.
- **Warum erscheint nur der letzte Satz?**
  - Die frühere Frage und Neles Antwort befinden sich ebenfalls im Textkanal.
  - Das Handbuch erklärt zwar das Öffnen des Textkanals bei `+00:12`, die Ursache dafür könnte aber nachvollziehbarer werden.

#### Empfehlung

- Die 13 Sekunden als gespeicherten **Ausschnitt einer längeren Übung** kennzeichnen.
- Beispielsweise lief die eigentliche Übung über 20 Minuten. Für den Systemtest wird lediglich die letzte Sequenz abgespielt.
- Eine Archivbeschreibung ergänzen, in der die Aufzeichnung als historischer Referenzfall bezeichnet wird.
- Im Handbuch erklären, dass beim Öffnen des Textkanals ausschließlich die zuletzt gespeicherte Nachricht eingeblendet wird.

Damit bleibt die bisherige Zeitrechnung erhalten.

### 3.5 Offene Fragen nach dem Ende

Folgende Punkte bleiben teilweise unbeantwortet, obwohl sie für die Geschichte relevant sind.

- Wann wurde die Straßenbeleuchtung wieder eingeschaltet?
- Ist LUMA weiterhin offline?
- Wer übernimmt inzwischen die Steuerung des Netzes?
- Wurde die fehlerhafte Konfiguration entfernt?
- Was passiert, wenn erneut eine Überlastung droht?
- Warum hat der Ersatzplatz die Beleuchtung nicht unmittelbar wieder eingeschaltet?
- Was unternehmen die Stadtwerke, damit sich der Vorfall nicht wiederholt?

**Empfehlung**

Eine kurze abschließende Betriebsmeldung integrieren.

```text
STADTWERKE FALKENBRÜCK
Abschlussmeldung / Leitstelle West

Straßenbeleuchtung     Wiederhergestellt
Versorgung Klinik      Ohne Unterbrechung
Steuerung              Ersatzplatz
LUMA                   Für Untersuchung gesperrt

Die Betriebsprofile werden vor der erneuten
Inbetriebnahme unabhängig überprüft.
```

Die Geschichte hätte damit einen vollständigen technischen Abschluss. Das persönliche Rätsel um die Verfasserin der Nachricht kann trotzdem im Nachtrag offenbleiben.

---

## 4. Einzelanalyse aller Rätsel

### Spur 1 – Der Anruf

**Datei** `01_einsatz/einsatz.log` · **Größe** ca. 10,5 KiB, 281 Ereignisse · **Schwierigkeit** 🟢 Einfach · **Geplante Zeit** 3 Minuten

#### Positiv

- Sehr gut als Einstiegsrätsel geeignet.
- Die Datei ist ausreichend groß, um eine gezielte Suche sinnvoll zu machen.
- Die beiden Warnungen sind eindeutig unterscheidbar.
- Die chronologische Reihenfolge ist korrekt.
- Die Verwendung von `grep` ergibt einen unmittelbaren praktischen Nutzen.
- Die Datei enthält bereits Informationen, die später erneut relevant werden.

#### Verbesserungspotenzial

- Viele Routineeinträge wirken zufällig generiert.
- Die nahezu sekundengenaue Folge unterschiedlicher Messwerte wirkt stellenweise künstlich.
- Der Auftrag verrät bereits, dass exakt zwei Warnungen existieren.
- Die eigentliche zentrale Frage nach der Reihenfolge von Nachricht und Lichtausfall wird durch die verlangte Antwort noch nicht bearbeitet.
- Nele nennt nach der Lösung selbstständig den Abstand von neun Sekunden, obwohl die Teams diesen nicht berechnet haben müssen.

#### Empfehlung

- Die aktuelle Dateigröße grundsätzlich beibehalten oder moderat auf 400–600 Ereignisse erhöhen.
- Unterschiedliche Ereignisdichten und wiederkehrende Meldungen einzelner Geräte verwenden.
- Weitere harmlose Warnungen einbauen, beispielsweise aus anderen Stadtteilen.
- Den Auftrag entsprechend konkretisieren.

> „Wann wurde die erste Warnung ausgelöst, die unsere Stromversorgung betrifft? Und wie viele Sekunden später gingen die Laternen aus?“

**Mögliches Antwortformat**

```text
solve HH:MM:SS SEKUNDEN
```

**Fazit** – Ein guter Einstieg, der mit einer kleinen Erweiterung noch stärker zur eigentlichen Ermittlungsarbeit beitragen könnte.

### Spur 2 – Der Wagen an der Schranke

**Datei** `02_kamera/zufahrt.jpg` · **Größe** ca. 309 KiB, 1536 × 1024 Pixel · **Schwierigkeit** 🟢 Einfach bis mittel · **Geplante Zeit** 5 Minuten

#### Positiv

- Das Foto ist sehr überzeugend.
- Die regnerische, neblige Atmosphäre passt gut zur Geschichte.
- Der Spanngurt ist tatsächlich gut sichtbar.
- Die Metadaten enthalten nachvollziehbare und unterschiedliche Zeitangaben.
- Die Aufnahmezeit stimmt mit dem Wartungsende überein.

Die tatsächlichen Metadaten wurden geprüft.

| Eigenschaft | Inhalt |
|---|---|
| Kameramodell | `WEST-04` |
| Aufnahmezeit | `08:16:40` |
| Änderungszeit | `08:31:22` |
| Software | `Archivexport 4.2` |

#### Verbesserungspotenzial

- Die Aufnahmezeit ist bereits aus dem Einsatzprotokoll ableitbar.
- Kamerakennung und beide Zeitstempel stehen bereits innerhalb der ersten wenigen hundert Bytes der Datei im Klartext.
- Die Lösung lässt sich deshalb auch mit einem einfachen Text- oder Hex-Editor ermitteln.
- Die Kamerakennung wird im späteren Spiel kaum noch benötigt.
- Nele spricht von mehreren Schranken, die Teams erhalten jedoch lediglich ein einziges Foto.

#### Empfehlung

- Zwei oder drei Fotos verschiedener Ausfahrten bereitstellen.
- Auf den Fotos könnten ähnliche Wartungsfahrzeuge zu sehen sein.
- Der Spanngurt dient als visuelles Unterscheidungsmerkmal.
- Alle Bilder sollten glaubwürdige Metadaten und unterschiedliche Aufnahmezeiten besitzen.
- Die richtige Kamera könnte später zur Auswahl des passenden Kontrollbildes benötigt werden.

```text
zufahrt_147.jpg
zufahrt_148.jpg
zufahrt_149.jpg
```

- Das Änderungsdatum sollte weiterhin eine plausible falsche Fährte darstellen.
- Die alternative Untersuchung über einen Hex-Editor würde ich grundsätzlich zulassen, sofern die Teams erklären können, welche Zeitangabe sie weshalb ausgewählt haben.

**Fazit** – Eine der atmosphärisch stärksten Dateien. Durch mehrere Aufnahmen könnte daraus ein noch überzeugenderes Ermittlungsrätsel werden.

### Spur 3 – Die Aufnahme, die sich nicht abspielen lässt

**Dateien** `funk.wav`, `formate.txt` · **Größe** ca. 14 KiB · **Schwierigkeit** 🟡 Mittel · **Geplante Zeit** 5 Minuten

#### Positiv

- Die Datei ist tatsächlich ein PNG mit falscher Dateiendung.
- Die Dateisignatur stimmt mit der bereitgestellten Tabelle überein.
- Das grüne Funkdisplay ist gut gestaltet und lesbar.
- Der Empfangszeitpunkt stimmt mit dem Einsatzprotokoll überein.
- Die gefundene Zahl wird sinnvoll im nächsten Rätsel weiterverwendet.
- Das Wort `DREI` liegt im Bild und ist nicht einfach als Klartext in der Datei gespeichert.

#### Problem

- Manche Programme erkennen den tatsächlichen Dateityp unabhängig von der Dateiendung.
- Ein Team kann die Datei direkt mit einem geeigneten Bildbetrachter öffnen.
- Auch das bloße Umbenennen in `.png` auf Verdacht kann ausreichen.
- Die vier möglichen Dateiformate schränken den Suchraum zusätzlich stark ein.
- Damit lässt sich das Lernziel der Untersuchung von Dateisignaturen umgehen.

#### Empfehlung

- Die ersten Bytes als Bestandteil des Lösungsvorgangs einbeziehen.
- Alternativ zwei oder drei fehlerhaft bezeichnete Dateien bereitstellen, von denen nur eine zur gesuchten Übertragung gehört.
- Das Empfangsprotokoll könnte eine Kennung enthalten, die mit der Anzeige im richtigen Bild übereinstimmen muss.
- Die Formattabelle um einige weitere gebräuchliche Dateiformate ergänzen.
- Eine kurze Erklärung vorsehen, warum das alte Archiv alle Funkübertragungen mit `.wav` speichert.

**Mögliches Antwortformat**

```text
solve DATEITYP SIGNATUR WORT
```

Dabei könnten bereits die ersten vier Bytes genügen.

#### Dateigröße

- Die aktuelle PNG-Größe ist für das einfache Display technisch plausibel.
- Eine künstliche Vergrößerung wäre wenig hilfreich.
- Ein umfangreicheres Funkarchiv mit mehreren Übertragungen würde einen deutlich größeren Mehrwert bieten.

**Fazit** – Gute Grundidee und gute Umsetzung, allerdings mit einer leicht erreichbaren Abkürzung.

### Spur 4 – Die Blechdose

**Dateien** `telegramm.txt`, `funkkarte.txt` · **Größe des Telegramms** 13 Byte · **Schwierigkeit** 🟡 Mittel · **Geplante Zeit** 8 Minuten

#### Positiv

- Die Kombination aus Base64 und Caesar-Verschlüsselung ist fachlich sinnvoll.
- Die Reihenfolge der beiden Schritte ist korrekt.
- Das vorherige Rätsel liefert den benötigten Schlüssel.
- Die Funkkarte erklärt die Verschiebung verständlich.
- Die Entschlüsselung wurde überprüft.

```text
UVJXVldVUlA=
      ↓ Base64
QRWVWURP
      ↓ Caesar −3
NOTSTROM
```

#### 🔴 Hauptproblem

Die eigentliche Beweisdatei besteht aus einer einzigen zwölfstelligen Zeichenfolge und einem Zeilenumbruch.

- Es ist sofort offensichtlich, welche Zeichenfolge bearbeitet werden muss.
- Die Zeichenfolge ist leicht als Base64 erkennbar.
- Nach dem Decodieren kann ein automatisches Analysewerkzeug alle Caesar-Verschiebungen ausprobieren.
- Dadurch wird die zuvor ermittelte Zahl theoretisch überflüssig.
- Das Lösungswort `NOTSTROM` ist im Kontext eines Stromausfalls relativ naheliegend und könnte erraten werden.
- Der Zusammenhang zwischen einem alten Ausbildungsrätsel und einer automatisch eingespielten Stromnetzsimulation bleibt etwas konstruiert.

#### Empfehlung

Aus dem einzelnen Telegramm ein kleines Funkprotokoll machen.

```text
FUNKDIENST WEST
Empfangsarchiv / Kanal B

08:10:14  RX 01  ...
08:13:52  RX 02  ...
08:16:54  RX 03  ...
08:16:54  RX 04  ...
08:18:21  RX 05  ...
```

- Etwa 15–30 glaubwürdige Übertragungen.
- Unterschiedliche Uhrzeiten und Kanäle.
- Mehrere syntaktisch korrekte Base64-Nachrichten.
- Die Kennung aus dem vorherigen Funkbild bestimmt den relevanten Eintrag.
- Die entschlüsselte Nachricht sollte mehr als ein einzelnes naheliegendes Wort enthalten.

```text
PLAN NOTSTROM
GRUPPE FALKE
PRIORITAET ZWEI
```

- Ein weniger vorhersehbarer Bestandteil könnte später als zusätzlicher Bezugspunkt dienen.
- Das Zwischenergebnis nach der Base64-Decodierung könnte ebenfalls abgefragt werden.

#### Empfohlener Umfang

- Etwa 1–4 KiB.
- Mehrere plausibel zusammengehörende Funksprüche.
- Keine zufälligen Zeichenfolgen als bloßes Füllmaterial.

**Fazit** – Inhaltlich ein gutes Rätsel, dessen eigentliche Beweisdatei aktuell deutlich zu klein ist.

### Spur 5 – Am anderen Ufer

**Datei** `monitor.png` · **Größe** ca. 7 KiB, 960 × 540 Pixel, 16 Bit Graustufen · **Schwierigkeit** 🟠 Mittel bis anspruchsvoll · **Geplante Zeit** 7 Minuten

#### 🟢 Besonders gelungen

- Das Bild enthält tatsächlich extrem geringe Helligkeitsunterschiede.
- Die Graustufenwerte `0`, `7`, `14`, `21` und `28` liegen auf einer Skala bis `65535`.
- Der weiße Kontrollpunkt verhindert eine triviale automatische Anpassung des vollständigen Wertebereichs.
- Die sechs großen Fenster und das kleinere Küchenfenster sind nach der vorgesehenen Bearbeitung eindeutig erkennbar.
- Der Gebäudename ist gut lesbar.
- Das Rätsel verbindet eine informatische Methode sehr überzeugend mit der Handlung.
- Die Auflösung der Küchenfrage ist emotional und fachlich sinnvoll vorbereitet.

#### Verbesserungspotenzial

- Das aufbereitete Bild wirkt wie eine schematische Zeichnung.
- Im Vergleich zum realistischen Schrankenfoto ist der Unterschied sehr deutlich.
- Die Bezeichnung als Kamerabild könnte daher irritieren.
- Die erforderliche zweimalige Tonwertkorrektur ist für unerfahrene Schülerinnen und Schüler relativ speziell.
- Die Aufgabe hängt stark von der korrekten Bedienung von GIMP ab.
- Die Umwandlung in 8 Bit kann die benötigten Informationen vollständig zerstören.
- Bei bekanntem Gebäudenamen ließe sich die Fensteranzahl durch wenige Versuche erraten.

#### Empfehlung

- Das Bild ausdrücklich als vereinfachtes **Nachtsicht- oder Kontrollbild der Leitstelle** bezeichnen.
- Alternativ eine realistischere Darstellung mit folgenden Elementen verwenden.
  - Leichtes Bildrauschen
  - Variierende Fensterhelligkeiten
  - Einzelne Gebäudedetails
  - Reflexionen
  - Angedeutete Bäume und Fassadenstrukturen
- Die sechs großen und das kleine Fenster müssen weiterhin eindeutig unterscheidbar bleiben.
- Eine zusätzliche Kamerakennung oder eine kurze Kontrollnummer im dunklen Bereich einblenden.
- Den zweiten Hinweis um den Hinweis auf nichtlineare Tonwerte ergänzen, der bislang vor allem in der Lehrkraftfassung steht.

#### Dateigröße

- Die geringe Dateigröße entsteht vor allem durch wenige unterschiedliche Pixelwerte und die gute PNG-Kompression.
- Sie stellt technisch kein Problem dar.
- Ein realistischerer Bildinhalt könnte die Datei sinnvoll auf etwa 100–500 KiB vergrößern.

#### Unterrichtshinweis

- Die genaue Bedienfolge unbedingt mit der tatsächlich installierten GIMP-Version testen.
- Eine lokal verfügbare, vorbereitete Hilfekarte wäre sinnvoll.
- Die bereits vorhandene Kontrollansicht der Lehrkraft eignet sich gut als Reserve.

**Fazit** – Eines der besten Rätsel des Spiels. Vor allem die Darstellung und die Bedienbarkeit verdienen noch etwas Aufmerksamkeit.

### Spur 6 – Was nach dem Abschalten blieb

**Datei** `speicher.bin` · **Größe** 4096 Byte · **Schwierigkeit** 🟡 Aktuell eher einfach bis mittel · **Geplante Zeit** 8 Minuten

#### Positiv

- Die Kombination aus Speicheranalyse und früheren Erkenntnissen ist sehr sinnvoll.
- Die Speicherreihenfolge entspricht nicht der zeitlichen Reihenfolge.
- Mehrere Vorgänge teilen sich einzelne Eigenschaften.
- Die Teams sollen Plan, Ziel, ID und Status miteinander verknüpfen.
- Der zusätzliche Handbuchauszug bietet eine gute Einführung in den Hexdump.

#### 🔴 Hauptproblem – Der Speicherabzug ist zu klein und zu eindeutig

Der gesamte Speicherabzug enthält lediglich zehn lesbare Zeichenfolgen. Davon ist eine die Überschrift.

Schon eine einfache Extraktion der lesbaren Zeichen liefert unter anderem diese Einträge.

```text
08:17:03 | ID: K8 | PLAN: NOTSTROM | ZIEL: KLINIK | LICHT: AUS
08:16:54 | ID: K8 | INPUT: LASTGRENZE
08:17:07 | ID: K8 | STATUS: RUHEMODUS
08:17:02 | ID: K8 | STATUS: AKTIV
```

Dadurch entstehen mehrere Abkürzungen.

- Nur ein Vorgang besitzt den Status `RUHEMODUS`.
- Dieser Status ist angesichts des Verbindungsabbruchs besonders auffällig.
- Die gesuchten Begriffe `NOTSTROM` und `KLINIK` stehen gemeinsam in einer einzigen Meldung.
- Die übrigen Vorgänge sind schnell als Ablenkung ausgeschlossen.
- Die gesamte Datei lässt sich in einem Hex-Editor relativ schnell durchscrollen.
- Die eigentliche Auswertung benötigt kaum noch Ermittlungsarbeit.

#### 🔴 Zusätzliches Storyproblem

Die Ausgangsfrage lautet sinngemäß, ob LUMA ihren Speicher gelöscht hat.

Der gefundene Status `RUHEMODUS` beantwortet diese Frage jedoch nur teilweise.

- Ein gespeicherter Status beweist, dass dieser Zustand gemeldet wurde.
- Er beweist weder, dass der gesamte Speicher erhalten geblieben ist, noch dass später keine Löschung stattgefunden hat.
- Eine Sicherung des Ersatzrechners ist außerdem etwas anderes als der aktuelle Speicherzustand von LUMA.

Diese Unterscheidung wäre ein besonders wertvoller Lernmoment.

#### Empfehlung

Den Speicherabzug deutlich erweitern.

| Eigenschaft | Aktuell | Empfehlung |
|---|---:|---:|
| Dateigröße | 4 KiB | 128–512 KiB |
| Lesbare Zeichenfolgen | 10 | 50–120 |
| Unterschiedliche Vorgänge | 3 | 10–20 |
| Vorgänge mit `NOTSTROM` | 2 | 4–6 |
| Vorgänge mit `KLINIK` | 2 | 3–5 |
| Vorgänge mit `RUHEMODUS` | 1 | mindestens 3 |

- Plan und Ziel auf unterschiedliche Speicherstellen verteilen.
- Mehrere Statusänderungen je Vorgang einbauen.
- Auch ältere abgeschlossene Vorgänge mit ähnlichen Eigenschaften vorsehen.
- Zeitstempel aus einem größeren Zeitraum verwenden.
- Einige glaubwürdige Systemtexte und technische Meldungen ergänzen.
- Gewöhnliche Binärdaten zwischen den Meldungen verwenden.

```text
08:16:55 | ID: K8 | PLAN: NOTSTROM
08:16:58 | ID: K8 | ZIEL: KLINIK
08:17:02 | ID: K8 | STATUS: AKTIV
08:17:07 | ID: K8 | STATUS: RUHEMODUS
```

Diese Einträge sollten an unterschiedlichen Stellen der Datei liegen.

#### Verbesserte Fragestellung

> „Welcher Vorgang gehört zu unserem Funkspruch und zum Gebäude am Westufer? Welchen Zustand könnt ihr zuletzt nachweisen? Wann wurde er gespeichert?“

**Mögliches Antwortformat**

```text
solve ID STATUS HH:MM:SS
```

**Fazit** – Sehr gute Rätselidee mit erheblichem Ausbaupotenzial. Hier lohnt sich eine größere und abwechslungsreichere Datei besonders.

### Spur 7 – Alarm bei 61 Prozent

**Dateien** `nord.cfg`, `sued.cfg`, `reserve.cfg`, `leitstelle.txt`, `handbuch.txt` · **Größe der Konfigurationen** jeweils 126 Byte · **Schwierigkeit** 🔴 Sollte das anspruchsvollste Haupträtsel sein · **Geplante Zeit** 14 Minuten

#### Positiv

- Die Zusammenführung der bisherigen Ereignisse ist dramaturgisch sinnvoll.
- Der Widerspruch zwischen 61 Prozent tatsächlicher Last und einer Warnschwelle von 95 Prozent ist nachvollziehbar.
- Die drei Prüfsummen unterscheiden sich erwartungsgemäß.
- Die Prüfsumme auf dem Empfangsbeleg stimmt tatsächlich mit `sued.cfg` überein.
- Die Berechnung der Zeitpunkte ist korrekt.
- Das Handbuch erklärt Konfigurationsdateien und Schalter verständlich.
- Die Gegenüberstellung der beiden Uhren ist sehr gut gelungen.

#### 🔴 Kritisches Problem – Das Finale lässt sich ohne Prüfsumme lösen

Die drei Dateien unterscheiden sich in den entscheidenden Einstellungen folgendermaßen.

| Datei | TEST | Wartezeit |
|---|---:|---:|
| `nord.cfg` | 0 | 14 Sekunden |
| `sued.cfg` | 1 | 14 Sekunden |
| `reserve.cfg` | 1 | 30 Sekunden |

**Bereits bekannte Informationen**

- Wartungsende um `08:16:40`.
- Lastwarnung um `08:16:54`.
- Nachricht um `08:17:06`.
- Beginn der Nachricht zwölf Sekunden nach Übungsbeginn.

**Schlussfolgerung**

- Zwischen Wartungsende und Warnung liegen 14 Sekunden.
- `nord.cfg` ist kein Übungsprofil.
- `reserve.cfg` startet zu spät.
- Folglich bleibt nur `sued.cfg`.

**Die gesamte Prüfsummenberechnung kann übersprungen werden.**

#### 🔴 Noch einfachere Abkürzung

Ich habe die Antwortprüfung auch ohne Untersuchung der Konfigurationsdateien getestet.

Mit der bereits bekannten Uhrzeit ergeben sich lediglich drei naheliegende Versuche.

```text
solve nord.cfg 08:17:06
solve reserve.cfg 08:17:06
solve sued.cfg 08:17:06
```

Der dritte Versuch schließt den Hauptfall erfolgreich ab.

Damit können Schülerinnen und Schüler das wichtigste Rätsel des Spiels durch bloßes Ausprobieren lösen.

#### Empfehlung – Variante mit geringem Änderungsaufwand

- Mindestens zwei Konfigurationen mit gleicher Wartezeit und aktiviertem Testbetrieb vorsehen.
- Die Dateien in weiteren, für die Zeitberechnung unerheblichen Einstellungen unterscheiden.
- Die genaue Nachrichtenzeit vor dem Finale nicht vollständig anzeigen.
- Einen Teil der Prüfsumme als zusätzlichen Lösungsbestandteil verlangen, der auf dem Empfangsbeleg fehlt.

**Beispiel für einen beschädigten Ausdruck**

```text
SHA-256

9ac3852fce9309d87023031a5f705a6e
4bd6e91eb5fcd5ae1d36575d????????
```

Die Aufgabe wäre, die fehlenden acht Zeichen aus der tatsächlich berechneten Prüfsumme zu ergänzen.

```text
solve DATEINAME PRÜFZIFFERN HH:MM:SS
```

Die Vergleichswerte auf dem Beleg müssen weiterhin lang genug sein, um die Datei eindeutig zuzuordnen.

#### Empfehlung – Umfangreichere Variante

Sechs bis acht realistische Konfigurationsdateien bereitstellen.

**Beispiel für einen möglichen Aufbau**

```ini
[STATION]
ID=WEST
VERSION=4.2
KOMPONENTE=LASTSTEUERUNG

[MESSUNG]
INTERVALL_MS=500
WIEDERHOLUNGEN=3
KANAL=B

[GRENZWERTE]
WARNUNG=85
KRITISCH=95
HYSTERESE=3

[PROTOKOLL]
AKTIV=1
FORMAT=STANDARD

[BETRIEB]
TEST=1
UEBUNG=WESTUFER
START_NACH_SEKUNDEN=14
TEXTKANAL=1
```

- Mehrere Profile sollten dieselben relevanten Einstellungen besitzen.
- Der Hashvergleich muss die entscheidende Zuordnung ermöglichen.
- Die Dateien sollten jeweils etwa 0,5–2 KiB umfassen.
- Die Teams müssen die passende Datei identifizieren und anschließend deren Inhalt interpretieren.
- Eine zusätzliche Aufgabe könnte die theoretische Nachrichtenzeit bei Verwendung eines anderen Profils betreffen.

#### Wichtig für die praktische Umsetzung

- Die Schülerinnen und Schüler müssen die Originaldateien direkt in CyberChef laden.
- Beim Kopieren aus einem Texteditor können die Zeilenumbrüche verändert werden.
- Ich habe das mit der vorliegenden Datei überprüft. Bereits die Umwandlung von Linux- in Windows-Zeilenumbrüche erzeugt eine völlig andere Prüfsumme.
- Die Dateien sollten deshalb auch im Git-Projekt vor automatischen Zeilenumbruchänderungen geschützt werden.

**Fazit** – Das größte fachliche Überarbeitungsfeld im gesamten Spiel. Gerade im Finale sollte die vorgesehene Untersuchungsmethode unverzichtbar sein.

---

## 5. Analyse der Zusatzrätsel

### Spur 8 – Die Spur im Pfeifen

**Datei** `rueckkanal.wav` · **Größe** ca. 280 KiB, 3,25 Sekunden · **Schwierigkeit** 🟡 Mittel · **Geplante Zeit** 5 Minuten

#### Positiv

- Kreative Verwendung eines Spektrogramms.
- Die Kennung `M7` ist in der Kontrollansicht eindeutig erkennbar.
- Das Signal wurde technisch korrekt erzeugt.
- Die Aufgabe ist vollständig ohne Ton lösbar.
- Die gefundene Kennung wird im letzten Rätsel benötigt.

#### Verbesserungspotenzial

- Der Mitschnitt enthält praktisch ausschließlich die gesuchte Information.
- Die Aufnahme wirkt dadurch stark konstruiert.
- `vorgang.txt` umfasst lediglich eine einzige Zeile und hat für die eigentliche Auswahl keine große Bedeutung.
- Die Teams müssen keine passende Stelle im Mitschnitt finden.
- Es wird nur eine einzige Anmeldung bereitgestellt.

#### Empfehlung

- Den Mitschnitt auf etwa 15–30 Sekunden verlängern.
- Eine vollständige Anmeldung mit kurzen Signalfolgen vor und nach der Kennung erzeugen.
- Zwei oder drei unterschiedliche Funkkennungen einbauen.
- Einen passenden Empfangszeitpunkt im Begleitprotokoll angeben.
- Die Schülerinnen und Schüler müssen zunächst die richtige Anmeldung auswählen.
- Die Hinweise zur linearen Frequenzskala und zur Darstellung bis 4000 Hz beibehalten.

```text
FUNKARCHIV / FRÜHSCHICHT

Vorgang          Beginn       Dauer
FB-1211-0515     00:01.00     3,5 s
FB-1211-0640     00:08.50     3,5 s
FB-1211-0712     00:16.00     3,5 s
```

- Die tatsächlichen Zeiten müssten zur erzeugten Aufnahme passen.
- Die erwartete Dateigröße von etwa 1–3 MiB wäre für diesen Zweck vollkommen angemessen.

**Fazit** – Ein motivierendes Zusatzrätsel, das durch eine echte Auswahlaufgabe gewinnen würde.

### Spur 9 – Die Rückseite der Quittung

**Datei** `beleg.png` · **Größe** 1567 Byte · **Schwierigkeit** 🟠 Mittel bis anspruchsvoll · **Geplante Zeit** 7 Minuten

#### Positiv

- Die Kombination aus einem gültigen PNG und einem angehängten ZIP funktioniert.
- Das PNG-Ende und der ZIP-Anfang sind korrekt vorhanden.
- Das Archiv enthält tatsächlich zwei komprimierte Belege.
- Die gesuchten Informationen stehen nicht unmittelbar als Klartext in der Bilddatei.
- Der Rückgriff auf das Wissen aus Spur 3 ist didaktisch sinnvoll.
- Der Fehlervermerk besitzt einen eigenen, späteren Zeitstempel.

#### 🔴 Problem 1 – Die Datei ist sehr klein

- Das PNG endet bereits nach 1039 Byte.
- Das gesamte angehängte ZIP umfasst lediglich 528 Byte.
- Im Hex-Editor ist der relevante Bereich sehr schnell erreichbar.
- Eine gezielte Suche nach Dateigrenzen ist dadurch kaum erforderlich.

#### 🔴 Problem 2 – Der richtige Beleg ist zu offensichtlich

Die beiden tatsächlichen Belege unterscheiden sich erheblich.

| Merkmal | Beleg 51 | Beleg 52 |
|---|---|---|
| Unkomprimierte Größe | 84 Byte | 278 Byte |
| Inhalt | Prüfung des Ersatzplatzes | Wartung und Fehlerbeschreibung |
| Fehler | KEINER | PROFIL VERWECHSELT |
| Band | 11 | 17 |

- Nur ein Beleg enthält überhaupt eine relevante Fehlerbeschreibung.
- Nur dieser Fehler besteht aus zwei Wörtern, wie es auch die Antwortprüfung verlangt.
- Der zweite Beleg ist deutlich umfangreicher.
- Die Vorgangsnummer wird für die Auswahl praktisch nicht benötigt.

#### 🔴 Problem 3 – Die Dateigrenze lässt sich umgehen

- Geeignete Archivprogramme erkennen das angehängte ZIP direkt.
- Die vorliegende PNG-Datei lässt sich tatsächlich unmittelbar als ZIP-Archiv interpretieren.
- Das ist im Konzept sogar als Hilfsmöglichkeit vorgesehen.
- Dadurch kann der eigentliche Lerngegenstand der Dateigrenzen entfallen.

#### 🟠 Problem 4 – Die Story erklärt das versteckte ZIP nicht

- Warum befindet sich eine wichtige Wartungsquittung hinter einem Schraubenschlüsselbild?
- Warum werden Wartungsinformationen absichtlich auf diese Weise verborgen?
- Warum kann die Werkstatt die Informationen nicht einfach erneut bereitstellen?

#### Empfehlung

- Das Bild als Vorschaubild eines alten Wartungsprogramms erklären.
- Das Programm speichert Vorschaubild und Originalbelege gemeinsam in einer proprietären Exportdatei.
- Durch einen Archivierungsfehler ist lediglich die Endung `.png` erhalten geblieben.
- Das Vorschaubild auf etwa 512 × 512 Pixel vergrößern und realistischer gestalten.
- Vier bis sechs vergleichbar umfangreiche Belege einbauen.
- Jeder Beleg enthält eine Vorgangsnummer, eine Uhrzeit, eine Wartungsbeschreibung, einen plausiblen Fehler, eine Bandnummer und einen Nachtrag.

**Mögliche Fehler**

```text
SENSOR DEFEKT
PROFIL VERWECHSELT
KABEL BESCHÄDIGT
SIGNAL UNVOLLSTÄNDIG
```

- Die Fehler dürfen nur mithilfe der Vorgangsnummer eindeutig zugeordnet werden.
- Zusätzlich könnte die Byteposition des ZIP-Anfangs als Lösungsbestandteil verlangt werden.

```text
solve POSITION FEHLER BANDNUMMER
```

**Fazit** – Eine sehr gute Idee, die durch umfangreichere und gleichwertige Belege deutlich verbessert werden kann.

### Spur 10 – Mit zwei Buchstaben unterschrieben

**Dateien** `brueckenbild.png`, `farbwerte.csv`, `archivkarte.txt`, `kursheft.txt` · **Größe** 431 Byte Bilddatei, ca. 4,4 KiB CSV · **Schwierigkeit** 🟡 Mittel bis anspruchsvoll · **Geplante Zeit** 8 Minuten

#### 🟢 Besonders gelungen

- Die Funkkennung und die Bandnummer aus beiden vorherigen Rätseln werden benötigt.
- Die Zuordnung von Funkplatz und Farbkanal ist verständlich.
- Die Umrechnung gerader und ungerader Zahlen in Bits ist gut erklärt.
- Die ASCII-Tabelle ist ausreichend.
- Alle Farbwerte der CSV stimmen mit den tatsächlichen Pixelwerten des Bildes überein.
- Die gesuchte Information ist eindeutig vorhanden.

**Überprüfte Lösung**

```text
Funkplatz M7 → Rot
Band 17      → Bildzeile 17

01010010 01001000
    R        H
```

#### Verbesserungspotenzial

- Das eigentliche Bild wird zum Lösen nicht benötigt, da sämtliche Werte in der CSV stehen.
- Die Datei `brueckenbild.png` ist mit 16 × 24 Pixeln sehr klein.
- Die CSV enthält in der relevanten Zeile fast ausschließlich die Werte 34 und 35.
- Dadurch wirkt die Codierung sehr offensichtlich.
- Das Kursheft erklärt das Verfahren bereits nahezu vollständig.
- Die beiden Initialen alleine sind noch kein Beweis für die Urheberschaft der Nachricht.

#### Interessante Auffälligkeit bei der Datenanalyse

Die 72 Kombinationen aus Bildzeilen und Farbkanälen verwenden lediglich sieben verschiedene Kürzel.

| Kürzel | Häufigkeit |
|---|---:|
| LW | 16 |
| PD | 16 |
| MA | 13 |
| JT | 10 |
| FS | 8 |
| EK | 8 |
| RH | 1 |

Damit ist `RH` das einzige Kürzel, das genau einmal vorkommt. Bei einer automatisierten Auswertung aller Zeilen fällt die gesuchte Lösung dadurch besonders auf.

#### Empfehlung

- Das Bild als bewusst kleines historisches Pixelbild beibehalten oder moderat auf beispielsweise 32 × 24 Pixel erweitern.
- Unterschiedlichere, zum Motiv passende Farbwerte verwenden.
- Weitere Kürzel mit ähnlichen Häufigkeiten einbauen.
- Auch das richtige Kürzel mehrfach an anderen Stellen vorkommen lassen.
- Den Bildbezug stärken, indem die Teams zunächst die gesuchte Zeile aus dem Bild oder aus einem Ausschnitt bestimmen.
- Die CSV als barrierearme Alternative beibehalten.
- Ein kleines zusätzliches Kontrollmerkmal einbauen, beispielsweise ein drittes Zeichen oder eine Prüfzahl.

#### Besonders wichtig

- Die abschließende Abschrift sollte weiterhin zeigen, dass Ruth die Nachricht tatsächlich geschrieben hat.
- Die Unterscheidung zwischen einem gefundenen Kürzel und einem vollständigen Beleg ist fachlich wertvoll.

**Fazit** – Ein gelungenes Abschlussrätsel mit guter Vernetzung. Die Daten könnten noch natürlicher gestaltet werden.

---

## 6. Zusammenfassung der empfohlenen Dateigrößen

Eine größere Datei ist nicht automatisch ein besseres Rätsel. Entscheidend ist, ob genügend glaubwürdige Informationen enthalten sind, aus denen die Teams gezielt auswählen müssen.

| Spur | Datei | Aktuell | Empfehlung | Priorität |
|---|---|---:|---|---|
| 1 | `einsatz.log` | 10,5 KiB | 10–30 KiB | 🟢 |
| 2 | `zufahrt.jpg` | 309 KiB | 2–3 Fotos vergleichbarer Größe | 🟡 |
| 3 | `funk.wav` | 14 KiB | 1–3 Funkdateien | 🟡 |
| 4 | `telegramm.txt` | 13 Byte | 1–4 KiB | 🔴 |
| 5 | `monitor.png` | 7 KiB | 100–500 KiB bei realistischeren Bilddaten | 🟡 |
| 6 | `speicher.bin` | 4 KiB | 128–512 KiB | 🔴 |
| 7 | Konfigurationsdateien | je 126 Byte | je 0,5–2 KiB | 🔴 |
| 8 | `rueckkanal.wav` | 280 KiB | 1–3 MiB | 🟠 |
| 9 | `beleg.png` | 1,5 KiB | 30–200 KiB | 🔴 |
| 10 | `brueckenbild.png` | 431 Byte | Motivabhängig | 🟡 |
| 10 | `farbwerte.csv` | 4,4 KiB | 4–15 KiB | 🟢 |

### Grundsätze für die Erweiterung

- Keine Dateien ausschließlich mit bedeutungslosen Zufallsdaten auffüllen.
- Zusätzliche Daten sollten zur Handlung und zum jeweiligen Dateityp passen.
- Ablenkungen müssen mit den erlernten Methoden eindeutig ausgeschlossen werden können.
- Ein vollständiges Durchscrollen sollte bei Suchaufgaben unattraktiv sein.
- Fachlich sinnvolle alternative Lösungswege sollten erlaubt bleiben.
- Ein zufälliger Treffer oder das bloße Erraten eines naheliegenden Wortes sollte möglichst selten ausreichen.

---

## 7. Konsistenz zwischen Story und Dateien

### 7.1 Überprüfte Zeitachse

Die zentralen Zeiten sind rechnerisch konsistent.

| Uhrzeit | Ereignis | Ergebnis |
|---|---|---|
| 08:15:41 | Wartungsbeginn | ✅ |
| 08:16:40 | Wartungsende | ✅ |
| 08:16:40 | Aufnahme des Wartungswagens | ✅ |
| 08:16:40 | Aktivierung des Profils | ✅ |
| 08:16:54 | Beginn der Übung | ✅ |
| 08:16:54 | Erste Lastwarnung | ✅ |
| 08:16:54 | Eingang beider Funkübertragungen | ✅ |
| 08:17:03 | Straßenbeleuchtung aus | ✅ |
| 08:17:04 | Verbindung instabil | ✅ |
| 08:17:06 | Textfenster aktiv | ✅ |
| 08:17:07 | Ruhemodus und Verbindungsabbruch | ✅ |
| 08:17:08 | Beginn der Sicherung | ✅ |
| 08:17:12 | Ersatzplatz aktiv | ✅ |
| 08:23:11 | Fehlervermerk der Wartung | ✅ |
| 08:31:22 | Archivexport des Fotos | ✅ |
| 08:33:00 | Beginn der Ermittlung | ✅ |

Auch der 12. November 2026 als Donnerstag und der 12. November 2018 als Montag passen zusammen.

### 7.2 Kleine Unstimmigkeiten

#### 🟡 Empfangsprotokoll und Funkübertragung

- Im Einsatzprotokoll erscheinen zwei Funkeingänge.
- Nele spricht in Spur 3 von einem einzigen angekommenen Wort.
- Das ist grundsätzlich vereinbar, könnte aber genauer formuliert werden.

**Vorschlag**

> „Der erste Teil der Übertragung soll nur ein einziges Wort enthalten. Den zweiten Teil suche ich gerade noch.“

#### 🟡 Funkbild und Telegramm

- Das Funkbild enthält Kanal, Empfangszeit und Teilnummer.
- Im Telegramm fehlen diese Angaben vollständig.
- Dadurch entsteht kein unmittelbar nachprüfbarer Zusammenhang zwischen den beiden Dateien.
- **Vorschlag** – Eine gemeinsame Übertragungskennung für beide Teile verwenden.

#### 🟡 Kamerakennung

- Das Schrankenfoto trägt `WEST-04`.
- Das Kontrollbild trägt `WEST / 02`.
- Unterschiedliche Kameras sind logisch.
- Für die Teams bleibt die Zuordnung jedoch weitgehend eine Behauptung von Nele.
- **Vorschlag** – Eine kleine Übersicht der Kamerastandorte bereitstellen.

```text
WEST-01   Haupteingang
WEST-02   Brückenkopf / Blick Westufer
WEST-03   Betriebshof
WEST-04   Ausfahrtschranke
```

#### 🟡 Stromversorgung der Klinik

- Das Foto zeigt beleuchtete Fenster.
- Der Speicher enthält einen Plan zur Versorgung der Klinik.
- Die Haustechnik bestätigt später die ununterbrochene Versorgung.
- Der Zusammenhang ist stimmig, könnte jedoch durch eine eigene kleine Messdatei der Klinik noch überzeugender belegt werden.

#### 🟡 Status von LUMA und übrige Vorgänge

- LUMA geht um `08:17:07` offline.
- Ein anderer Speichervorgang meldet um `08:17:08` noch den Status `AKTIV`.
- Das kann plausibel sein, wenn der Speicher auch unabhängige Komponenten enthält.
- Diese Unterscheidung sollte im Handbuch kurz erwähnt werden.

#### 🟡 Physisches Band und digitale Aufzeichnung

- LUMA verwendet offenbar eine digitale Übungsaufzeichnung.
- Im Nachtrag sucht Nele das physische Band im Keller.
- Es fehlt die Erklärung, wie beide Aufzeichnungen zusammengehören.

**Vorschlag**

- Die alte Aufnahme wurde für spätere Übungen digitalisiert.
- Die aktuelle Kopie enthält nur den technischen Übungsausschnitt.
- Das Originalband enthält zusätzlich die vollständigen Nachrichten und die Namen der Beteiligten.

Damit wäre auch nachvollziehbar, weshalb die Teams die Urheberin erst im Nachtrag identifizieren können.

---

## 8. Vermeidung unbeabsichtigter Lösungswege

### 8.1 Bewertung der einzelnen Rätsel

| Spur | Mögliche Abkürzung | Risiko |
|---|---|---|
| 1 | Manuelles Durchscrollen | 🟢 Gering |
| 2 | Klartext im Dateikopf und bekannte Wartungszeit | 🟡 Mittel |
| 3 | Automatische Bilderkennung oder Umbenennen | 🟠 Erhöht |
| 4 | Automatische Entschlüsselung oder Erraten | 🟠 Erhöht |
| 5 | Erraten von Gebäude und Fensteranzahl | 🟡 Mittel |
| 6 | Einzigartiger Status und wenige Speichertexte | 🔴 Hoch |
| 7 | Ausschlussverfahren oder drei Antwortversuche | 🔴 Sehr hoch |
| 8 | Erraten einer kurzen Kennung | 🟡 Mittel |
| 9 | Direktes Öffnen als ZIP und offensichtlicher Beleg | 🔴 Hoch |
| 10 | Auswertung aller Kombinationen oder Nutzung ausschließlich der CSV | 🟡 Mittel |

### 8.2 Geeignete Gegenmaßnahmen

- Antworten aus zwei oder mehreren logisch zusammengehörenden Bestandteilen zusammensetzen.
- Frühere Ergebnisse tatsächlich für die Auswahl späterer Daten benötigen.
- Mehrere plausible Kandidaten bereitstellen.
- Mindestens einen Lösungsbestandteil verwenden, der sich nur aus der untersuchten Datei ergibt.
- Relevante und irrelevante Daten optisch ähnlich gestalten.
- Ergebnisse möglichst nicht in Hilfetexten, Überschriften oder Beispielen vorwegnehmen.
- Bei wiederholten Fehlversuchen eine fachliche Reflexionsfrage anzeigen.
- Die Schülerinnen und Schüler im Unterricht gelegentlich die Fundstelle zeigen lassen.

#### Was ich vermeiden würde

- Lange Sperrzeiten nach falschen Eingaben.
- Eine begrenzte Anzahl an Versuchen.
- Punktabzug für die Nutzung von Hilfen.
- Verpflichtende Screenshots bei jedem Rätsel.
- Eine künstliche Vergrößerung von Dateien durch sinnlose Datenmengen.
- Das Verbieten alternativer Werkzeuge, die zum gleichen fachlichen Ergebnis führen.

---

## 9. Spannung und Beteiligung der Schülerinnen und Schüler

### 🟠 Die Teams könnten mehr selbst kombinieren

Aktuell übernimmt Nele häufig einen großen Teil der Schlussfolgerungen.

- Sie berechnet nach Spur 1 selbst den Abstand von neun Sekunden.
- Sie stellt nach Spur 4 die Verbindung mit der Übung her.
- Sie erklärt nach Spur 5 die Bedeutung des Küchenfensters.
- Sie erkennt nach Spur 6 selbst den Widerspruch zwischen Messwert und Warnung.
- Sie erklärt nach Spur 7 fast vollständig die technische Ursache.
- Ben liest bereits eine fertige Radiomeldung vor, bevor die Teams ihren eigenen Bericht verfassen können.

Das hält die Handlung verständlich, nimmt den Schülerinnen und Schülern aber einen Teil des Erfolgserlebnisses.

#### Empfehlung

An einigen Stellen zunächst eine offene Frage stellen, beispielsweise nach Spur 6.

> „Der Netzbetreiber hat mir gerade seine Messwerte geschickt. Ich versteh das nicht. Schaut euch mal die Werte von 08:16:54 an. Was stimmt hier nicht?“

Anschließend erhalten die Teams die Möglichkeit, selbst eine Erklärung zu entwickeln.

#### Mögliches verbessertes Finale

- Die Teams ermitteln das tatsächlich geladene Profil.
- Sie rekonstruieren den zeitlichen Ablauf.
- Sie vergleichen die Warnung mit der unabhängigen Messung.
- Sie formulieren ihre Erklärung für Ben.
- Erst anschließend wird Bens tatsächliche Korrektur vorgelesen.
- Die Teams vergleichen ihre eigene Erklärung mit der Radiomeldung.

Der Radiobericht kann weiterhin freiwillig bleiben.

### 🟡 Die Spannung könnte zwischenzeitlich stärker ansteigen

Der größte Spannungsmoment liegt derzeit im Prolog. Danach folgt überwiegend eine ruhige Untersuchung.

**Mögliche zusätzliche Handlungsmomente**

- Die Klinik meldet sich und bittet um Auskunft über die Netzstörung.
- Ben kündigt an, dass seine Redaktion eine weitere Meldung vorbereitet.
- Ein Techniker behauptet, die Konfiguration sei unverändert geblieben.
- Das Foto widerspricht zunächst einer Aussage des Wartungsteams.
- Die tatsächliche Messkurve trifft erst nach der vermuteten Auflösung ein.
- Ein Archivmitarbeiter entdeckt, dass die Übung bereits vor LUMAs Inbetriebnahme existierte.

Dabei sollte die Spannung aus neuen Erkenntnissen entstehen. Ein zusätzlicher echter Zeitdruck ist dafür nicht erforderlich.

---

## 10. Schwierigkeitsgrad und Unterrichtszeit

### 10.1 Einschätzung der Bearbeitungszeiten

Die aktuell angesetzten Zeiten erscheinen für erfahrene Schülerinnen und Schüler überwiegend erreichbar. Für Teams, die CyberChef, HexEd.it, GIMP und Audacity erstmals verwenden, halte ich sie teilweise für optimistisch.

| Spur | Geplant | Meine Einschätzung für unerfahrene Teams |
|---|---:|---:|
| 1 – Protokoll | 3 min | 3–5 min |
| 2 – Metadaten | 5 min | 4–7 min |
| 3 – Dateisignatur | 5 min | 5–8 min |
| 4 – Entschlüsselung | 8 min | 6–10 min |
| 5 – Tonwertkorrektur | 7 min | 8–15 min |
| 6 – Speicheranalyse | 8 min | 5–10 min |
| 7 – Prüfsumme und Zeitrechnung | 14 min | 12–20 min |
| **Hauptfall** | **50 min** | **43–75 min** |
| 8 – Spektrogramm | 5 min | 5–10 min |
| 9 – Dateigrenzen | 7 min | 8–15 min |
| 10 – Steganografie | 8 min | 7–12 min |

Diese Werte sind Schätzungen und enthalten noch keine umfangreicheren Erweiterungen der Dateien.

#### Größte zeitliche Risiken

- Downloadordner finden.
- Dateiendungen unter Windows sichtbar machen.
- Dateien korrekt umbenennen.
- Zwischen Terminal, Browser und lokalen Programmen wechseln.
- Unbekannte Bedienoberflächen verstehen.
- Einstellungen von GIMP und Audacity finden.
- Dateien korrekt in CyberChef laden.
- Versehentlich veränderte Dateien erneut herunterladen.

### 10.2 Empfohlene Unterrichtsplanung für 90 Minuten

- **Minute 0–10**
  - Prolog.
  - Erste Vermutungen.
  - Erläuterung des Ermittlungsauftrags.
- **Minute 10–20**
  - Tutorial.
  - Download und Werkzeugwechsel ausprobieren.
  - Rollen im Team verteilen.
- **Minute 20–70**
  - Hauptfall bearbeiten.
  - Individuelle Hilfestellungen.
- **Minute 70–80**
  - Finale abschließen.
  - Schnellere Teams beginnen den Nachtrag.
  - Bei Bedarf gemeinsame Rekonstruktion.
- **Minute 80–90**
  - Radiomeldungen und Ergebnisse vergleichen.
  - KI-Verhalten und menschliche Verantwortung diskutieren.
  - Ergebnisse sichern.

#### Alternative bei zwei Doppelstunden

- Erste Doppelstunde für Hauptfall und technische Grundlagen.
- Zweite Doppelstunde für Nachtrag, vertiefte Dateianalyse, Radioberichte und KI-Reflexion.

Gerade bei einer umfangreicheren Ausgestaltung der Beweisdateien wäre diese Variante didaktisch attraktiv.

---

## 11. Benutzeroberfläche und Bedienung

### 🟢 Sehr gut umgesetzt

- Übersichtliche Aufteilung von Terminal und Lesehilfe.
- Gut lesbare Typografie.
- Angenehme, konsistente Farbgestaltung.
- Passende Atmosphäre durch Panorama und Nebel.
- Die visuelle Auflösung mit den Klinikfenstern ist besonders gelungen.
- Sinnvolle Unterstützung durch Tab-Vervollständigung.
- Befehlsverlauf über die Pfeiltasten.
- Wiederherstellung des Spielstands.
- Große Schrift und hoher Kontrast.
- Konzentrationsmodus.
- Getrennte fachliche und technische Hilfen.
- Verständliche Rückmeldungen bei fehlerhaften Eingaben.
- Freiwillige Notizen und Exportmöglichkeit.

### 🟡 Verbesserungsvorschläge

#### Tutorial erweitern

Das Tutorial behandelt momentan vor allem `ls`, `cat`, `get` und `solve`.

**Mögliche Ergänzungen**

- Eine einfache Suche mit `grep`.
- Einen kurzen Ordnerwechsel mit `cd`.
- Das Öffnen eines Werkzeugs mit `tools`.
- Ein Beispiel für einen bewusst falschen Lösungsversuch.
- Das erneute Auffinden einer heruntergeladenen Datei.

Gerade `grep` ist für die erste Aufgabe wichtig und wird bisher hauptsächlich über die Hilfen vermittelt.

#### Einstieg in die Geschichte absichern

- Der direkte Befehl `start` überspringt den Prolog.
- Wer das Spiel eigenständig beginnt, kann dadurch wichtige Informationen verpassen.
- Das ist besonders relevant, wenn Lernende später in die Stunde kommen oder das Spiel zu Hause nachholen.

**Empfehlung**

- Zu Beginn des Falls eine kurze Zusammenfassung des Vorfalls anzeigen.
- Auf den Befehl `prolog` zum vollständigen Nachlesen hinweisen.

#### Hinweise verständlicher benennen

Ergänzend zu `hint 1` und `hint 2` könnten deutsche Befehlsalternativen angeboten werden.

```text
hilfe 1
hilfe 2
```

Die englischen Terminalbefehle würde ich im Übrigen beibehalten.

#### Downloads übersichtlicher gestalten

Mehrere Spuren enthalten gleichnamige Dateien.

- `auftrag.txt`
- `formate.txt`
- `handbuch.txt`
- `vorgang.txt`

Im gemeinsamen Downloadordner können dadurch automatisch umbenannte Dateien entstehen.

```text
handbuch.txt
handbuch (1).txt
vorgang.txt
vorgang (1).txt
```

Gerade für unerfahrene Teams ist das eine mögliche Fehlerquelle.

**Empfehlung**

- Unterschiedliche, inhaltlich aussagekräftige Dateinamen verwenden.
- Alternativ beim Download einen Spurpräfix ergänzen.
- Beispielsweise `06_hexhandbuch.txt` und `07_betriebshandbuch.txt`.

#### Lernfortschritt sichtbar machen

- Eine kurze optionale Übersicht der bereits gesicherten Tatsachen wäre hilfreich.
- Die bestehende Akte bildet dafür bereits eine gute Grundlage.
- Zusätzlich könnte eine chronologische Rekonstruktion nach und nach entstehen.
- Dabei dürfen ausschließlich tatsächlich ermittelte Informationen erscheinen.

---

## 12. Technische und organisatorische Hinweise

### 🔴 Veröffentlichung der Lösungen verhindern

Im übergeordneten Projekt befindet sich die Datei [static.yml](../.github/workflows/static.yml).

Dort wird gegenwärtig das gesamte Repository für GitHub Pages hochgeladen.

```yaml
with:
  path: '.'
```

Dadurch können bei diesem Veröffentlichungsverfahren auch folgende Dateien Bestandteil der bereitgestellten Website werden.

- `KONZEPT.md` einschließlich sämtlicher Lösungen.
- `lehrkraft/README.md` mit der vollständigen Lösungskarte.
- Die Kontrollbilder der Lehrkraft.
- Die Generator- und Prüfskripte.
- `LUMA-Fallakte.zip` mit allen zunächst gesperrten Spuren.
- Die Testdateien mit den erwarteten Antworten.

Das widerspricht der eigenen Bereitstellungsanleitung, die ausschließlich den Inhalt von `dist/` vorsieht.

**Dringende Empfehlung**

- Einen separaten Veröffentlichungsordner erzeugen.
- Ausschließlich die benötigten Spielverzeichnisse ausliefern.
- Lehrkraftmaterialien außerhalb des veröffentlichten Verzeichnisses aufbewahren.
- Falls das GitHub-Repository öffentlich ist, die Musterlösungen zusätzlich in einem privaten Bereich verwalten.

Ich habe den lokalen Veröffentlichungsworkflow geprüft. Ob die einzelnen Dateien gegenwärtig auf der öffentlichen Website abrufbar sind, wurde nicht live überprüft.

### 🔴 Lösungen im JavaScript-Quelltext

In [src/game.js](src/game.js) beziehungsweise der ausgelieferten `dist/game.js` stehen die erwarteten Lösungen direkt als reguläre Ausdrücke.

Außerdem enthält `dist/archiv.js` bereits sämtliche späteren Nachrichten und Auflösungen.

- Informatikinteressierte Schülerinnen und Schüler könnten dadurch die gesamte Geschichte vorzeitig lesen.
- Die sichtbaren Freischaltungen verhindern den Zugriff über das Spielterminal.
- Eine vollständig statische Webanwendung kann Lösungsinformationen grundsätzlich nur eingeschränkt verbergen.

**Empfehlung**

- Für den unbenoteten Unterricht mindestens die unmittelbar lesbaren Lösungsausdrücke vermeiden.
- Den Umfang vorzeitig geladener späterer Inhalte reduzieren.
- Bei einem höheren Schutzbedarf die Antwortprüfung und Freischaltung serverseitig durchführen.
- Den Aufwand gegen die tatsächliche Unterrichtssituation abwägen.

### 🟠 ZIP-Fallakte

- Die alternative ZIP-Fallakte enthält sämtliche Spuren von Anfang an.
- Insbesondere die späteren Konfigurationsdateien und Wartungsbelege können frühzeitig wesentliche Teile der Geschichte verraten.
- Die Anleitung weist bereits auf dieses Problem hin.

**Empfehlung**

Zusätzlich getrennte Pakete für die einzelnen Spielabschnitte bereitstellen.

```text
01_Einsatz.zip
02_Kamera_Funk.zip
03_Telegramm_Westufer.zip
04_Speicher.zip
05_Empfang.zip
06_Nachtrag.zip
07_Bandhuelle.zip
```

Damit ließe sich die Offlinevariante wesentlich einfacher im Unterricht einsetzen.

### 🟡 Externe Werkzeuge

- Jimpl benötigt einen Upload des Fotos.
- GIMP und Audacity müssen lokal verfügbar sein.
- CyberChef und HexEd.it müssen im Schulnetz erreichbar sein.
- Blockierte Downloads oder neue Browsertabs können den Spielablauf beeinträchtigen.

**Empfehlung**

- Einen vollständig vorbereiteten Ersatzweg für jedes Werkzeug vorsehen.
- Für Metadaten möglichst eine lokale Alternative verfügbar machen.
- CyberChef bei Bedarf lokal bereitstellen.
- Die Analyseprogramme vor Unterrichtsbeginn einmal starten.
- Die tatsächlichen Schulrechner mit Schülerberechtigungen testen.
- Für jede Untersuchung eine ausgedruckte Kontrollansicht bereithalten.

---

## 13. Didaktische Verbesserungen

### 13.1 Codierung, Verschlüsselung und Steganografie unterscheiden

Das Spiel eignet sich sehr gut, um diese Begriffe voneinander abzugrenzen.

| Verfahren | Beispiel im Spiel | Zentrale Erkenntnis |
|---|---|---|
| Codierung | Base64 | Daten werden in einer anderen Darstellung gespeichert. |
| Verschlüsselung | Caesar | Ein Schlüssel bestimmt die Veränderung des Klartexts. |
| Dateisignatur | Falsche WAV-Datei | Dateiendung und tatsächlicher Inhalt können voneinander abweichen. |
| Metadaten | Kamerafoto | Eine Datei enthält weitere Informationen neben ihrem sichtbaren Inhalt. |
| Prüfsumme | SHA-256 | Dateiinhalt lässt sich mit einem Referenzwert vergleichen. |
| Steganografie | Farbwerte des Brückenbildes | Informationen können in unauffälligen Datenänderungen verborgen werden. |
| Spektralanalyse | Funkkennung | Eine andere Darstellung macht verborgene Strukturen erkennbar. |

Ich würde diese Übersicht für die abschließende Reflexion nutzen.

### 13.2 Beweis und Vermutung stärker trennen

Einige hervorragende Diskussionsmöglichkeiten ergeben sich bereits aus dem vorhandenen Material.

- Beweist ein Aufnahmezeitpunkt, dass das Foto unverändert ist?
- Beweist ein Wartungswagen am Ausgang, wer die Konfiguration geladen hat?
- Beweisen beleuchtete Fenster, woher der Strom kommt?
- Beweist ein Ruhemodus, dass kein Speicher gelöscht wurde?
- Beweist eine passende Prüfsumme, wer eine Datei erstellt oder ausgewählt hat?
- Beweist eine persönliche Nachricht, dass die KI deren Inhalt versteht?
- Beweisen zwei passende Initialen, wer eine Nachricht verfasst hat?

Diese Fragen passen unmittelbar zur digitalen Spurensicherung und zum kritischen Umgang mit Informationen.

### 13.3 Zusammenarbeit im Team

Die vorgesehenen Rollen sind sinnvoll. Bei zwei oder drei Personen an einem Rechner besteht allerdings die Gefahr, dass eine Person dauerhaft die Bedienung übernimmt.

**Empfehlung**

- Nach jeder Spur die Bedienperson wechseln lassen.
- Eine Person übernimmt die Untersuchung.
- Eine Person überprüft die Belege und stellt Rückfragen.
- Eine dritte Person dokumentiert und entwickelt Hypothesen.
- Beim nächsten Rätsel werden die Aufgaben getauscht.

### 13.4 Abschlussdiskussion über KI

Die Geschichte bietet die Möglichkeit, über die technischen Rätsel hinauszugehen.

**Geeignete Fragen**

- Hat LUMA einen Fehler gemacht?
- Hat LUMA anhand der bereitgestellten Daten korrekt gehandelt?
- Wer trägt Verantwortung für die Auswahl der Daten?
- Hätte die KI erkennen können, dass es sich um eine Übung handelt?
- Welche zusätzlichen Prüfungen hätten den Vorfall verhindert?
- Warum waren Menschen so schnell bereit, der KI eine Absicht zu unterstellen?
- Welche Aussage des Radios war zu welchem Zeitpunkt tatsächlich belegt?

Dafür würde ich möglichst zehn Minuten reservieren.

---

## 14. Ergebnisse der technischen Überprüfung

Folgende Prüfungen habe ich erfolgreich durchgeführt.

| Prüfung | Ergebnis |
|---|---|
| Übereinstimmung der ZIP-Fallakte mit den Originaldateien | ✅ Bestanden |
| Prüfung aller 36 Dateien der Fallakte | ✅ Bestanden |
| Prüfung der EXIF-Metadaten | ✅ Bestanden |
| Prüfung der PNG-Dateisignatur | ✅ Bestanden |
| Entschlüsselung des Telegramms | ✅ Bestanden |
| Prüfung der 16-Bit-Graustufen und Fenster | ✅ Bestanden |
| Auswertung des Speicherabbilds | ✅ Bestanden |
| SHA-256-Vergleich aller Konfigurationen | ✅ Bestanden |
| Prüfung der vollständigen Zeitrechnung | ✅ Bestanden |
| Frequenzanalyse der Audiodatei | ✅ Bestanden |
| Extraktion und Untersuchung des ZIP-Anhangs | ✅ Bestanden |
| Vergleich der CSV mit den tatsächlichen Pixelwerten | ✅ Bestanden |
| Automatisierte Spiellogiktests | ✅ 17 von 17 |
| Sämtliche acht möglichen Spielreihenfolgen in Chrome | ✅ Bestanden |
| Prüfung aller 34 Browserdownloads | ✅ Bestanden |
| Spielstand, Wiederherstellung und Zurücksetzen | ✅ Bestanden |
| Tastatursteuerung und vergrößerte Schrift | ✅ Bestanden |

Die externe Bedienung von GIMP, Audacity und den Webwerkzeugen auf den konkreten Windows-Schulrechnern bleibt gesondert zu prüfen.

Diese Prüfung beschreibt den Stand vor der Umsetzung. Die Änderungen und neuen Prüfergebnisse sind [oben dokumentiert](#umsetzungsstand).

---

## 15. Abschließende Prioritätenliste

**Stand 18.12.2026.** Die Farben bezeichnen die ursprüngliche Dringlichkeit. Häkchen markieren im Projekt umgesetzte Änderungen. [Zurück zum Umsetzungsstand](#umsetzungsstand)

### 🔴 Priorität 1 – Unbedingt vor dem Unterrichtseinsatz

- [x] **Veröffentlichung auf die vorgesehenen Spielinhalte beschränken.**
  - Der [Pages-Workflow](../.github/workflows/static.yml) prüft `dist/` und kopiert nur diesen Ordner in ein eigenes Veröffentlichungsverzeichnis. Der verlinkte Pfad `/exit-luma/dist/` bleibt erhalten. Der Buildtest prüft die erlaubten Dateien und Unterordner.
- [x] **Leicht zugängliche Musterlösungen aus dem veröffentlichten Material entfernen.**
  - [build.js](build.js) erzeugt aus der Lösungskarte Prüfwerte für zulässige Antworten. Die Webanwendung lädt 15 komprimierte Abschnitte im Spielverlauf nach. Lehrkrafttexte, Tests, Fallakte und Lösungstabelle liegen außerhalb des Webordners. Das erschwert versehentliche Spoiler. Die Grenzen der statischen Variante stehen [oben](#umsetzungsstand).
- [x] **Spur 7 so gestalten, dass die Prüfsummenberechnung unverzichtbar wird.**
  - Auf dem [Empfangsbeleg](fall/07_empfang/leitstelle.txt) fehlen acht Hexziffern. `ost.cfg` und `sued.cfg` passen zeitlich. Erst der SHA-256-Vergleich identifiziert die Datei und liefert die acht Zeichen für `solve`. [.gitattributes](.gitattributes) schützt die Dateibytes vor automatischen Zeilenumbruchänderungen.
- [x] **Die vollständige Lösungszeit von Spur 7 im Prolog zurückhalten.**
  - Die Textuhr zeigt nur `08:17`. Nele sieht zuerst zum Bus und dann zum Bildschirm. Ben hat am Telefon nur den Schlag und Neles Stimme gehört. Auch das Einsatzprotokoll nennt keine sekundengenaue Textanzeige. Die Klasse berechnet sie mit den beiden Zeitabständen.
- [x] **Den Speicherabzug von Spur 6 vergrößern und weitere plausible Vorgänge einbauen.**
  - [speicher.bin](fall/06_speicher/speicher.bin) enthält auf 128 KiB 89 lesbare Blöcke zu zwölf Vorgängen. Fünf IDs passen zum Plan und vier zum Ziel. Nur eine steht in beiden Listen. Zeitlich gemischte Einträge verlangen den letzten Status mit Uhrzeit. Das Handbuch erklärt die unabhängigen Nebenanlagen.
- [x] **Die Belege von Spur 9 in Aufbau, Umfang und Antwortformat vergleichbar gestalten.**
  - Die [Werkstattvorschau](fall/09_belege/beleg.png) enthält fünf komprimierte Belege. Alle haben einen Fehler aus zwei Wörtern, eine Bandnummer, eine Übernahmezeit und einen Nachtrag. Fehler und Band kommen jeweils mehrfach vor. Zur Auswahl dient die Vorgangsnummer. Für `solve` ist zusätzlich die ZIP-Startadresse nötig.
- [ ] **Die Werkzeugbedienung auf den tatsächlichen Schulrechnern prüfen.**
  - **Offen vor Ort.** Die lokale Prüfung deckt Chrome und die Beweisdaten ab. Für Windows, Schulfilter, GIMP, Audacity, EXIF und die Sicht aus der letzten Reihe fehlen hier die Schulgeräte. [Prüfliste](lehrkraft/README.md#vor-der-stunde), [Beobachtungsbogen](KONZEPT.md#bedienung-mit-drei-bis-fünf-teams-erproben) und [zwölf Druckseiten](lehrkraft/Reserve.html) sind vorbereitet.

### 🟠 Priorität 2 – Wesentliche Qualitätssteigerung

- [x] **Die Rolle und Funktionsweise von LUMA früher erklären.**
  - Prolog, Einstieg mit `start` und [Systemübersicht](fall/01_einsatz/systeminfo.txt) erklären Prognose, Netzwächter und feste Schutzregel. Im Speicher steht die Quelle des Alarms. Die unabhängige Messung kommt erst nach Spur 6, als die Klinik nachfragt.
- [x] **Den Wechsel zwischen Schulungs- und Produktivbetrieb glaubwürdiger begründen.**
  - Der Ersatzrechner stammt aus einem physisch getrennten Schulungsraum. Die Sicherung enthält Live- und Übungsprofile im selben Ordner. Das gewählte Profil wechselt die Datenquelle, während die Ausgänge in der Leitstelle mit dem Stadtnetz verbunden bleiben.
- [x] **Die alte Übung als Ausschnitt einer längeren Aufzeichnung kennzeichnen.**
  - Das [Betriebshandbuch](fall/07_empfang/handbuch.txt) erklärt die zweite Uhr. Die 13 Sekunden gehören zum Ende einer zwanzigminütigen Übung. Die Abschrift ordnet die frühere Frage und Neles Antwort mit negativen Zeitangaben vor diesem Ausschnitt ein.
- [x] **Den Zusammenhang zwischen digitaler Übung und physischem Originalband erklären.**
  - Für den Systemtest wurden Messwerte, Funkrätsel und Text digitalisiert. Die Namen stehen in der Abschrift beim Original. Funkplatz und Bandnummer führen im Nachtrag zum richtigen Band. Das Kürzel allein belegt die Urheberschaft noch nicht.
- [x] **Das Telegramm durch ein umfangreicheres Funkprotokoll ersetzen.**
  - Im [Empfangsarchiv](fall/04_telegramm/telegramm.txt) stehen 20 Textteile. Drei gleich lange Meldungen zur selben Sekunde nennen nach der Entschlüsselung denselben Plan und verschiedene Gruppen. Kanal und RX-Nummer vom Display entscheiden. Die Antwort verlangt Plan und Gruppe.
- [x] **Den Funkmitschnitt um weitere Anmeldungen erweitern.**
  - Der [Mitschnitt](fall/08_rueckkanal/rueckkanal.wav) dauert 20 Sekunden und enthält drei Anmeldungen mit Start- und Endsignalen. [vorgang.txt](fall/08_rueckkanal/vorgang.txt) verbindet den Auftrag mit einem Zeitfenster. Die Kennung kann ohne Ton im Spektrogramm gelesen werden.
- [x] **Das Kontrollbild realistischer gestalten oder als schematisches Kontrollbild kennzeichnen.**
  - Zwei schematische Nachtbilder mit 16 Bit, Messrauschen und eigenen Feldkennungen ersetzen die Einzelansicht. [Standorte](fall/02_kamera/standorte.txt) und [Kameraring](fall/05_westufer/kameraring.txt) verknüpfen die Spuren 2 und 5. Die [Klinikmessung](fall/07_empfang/versorgung.csv) belegt die durchgehende Versorgung unabhängig von den Fenstern.
- [x] **Den Abschlussbericht stärker den Teams überlassen.**
  - Nach Spur 7 hält das Spiel an. Mit `bericht` können die Teams eine eigene Meldung samt zwei Belegen und einer offenen Frage entwerfen. Erst `sendung` zeigt die Rechnung und Bens Korrektur. Ein leerer Bericht ist zulässig und der Entwurf bleibt lokal bearbeitbar.
- [x] **Die Wiederherstellung der Beleuchtung und den Zustand von LUMA auflösen.**
  - Nele bestätigt die manuelle Wiedereinschaltung am Ersatzplatz. Auch im Panorama gehen die Laternen wieder an. LUMA bleibt offline, das Profil ist gesperrt. Vor dem Neustart prüfen zwei Personen Datenquelle und Ausgänge. Die persönliche Frage bleibt für den Nachtrag offen.

### 🟡 Priorität 3 – Feinschliff

- [x] **Tutorial um `grep`, `cd` und Werkzeugwechsel erweitern.**
  - Das [Tutorial](src/app.js) hat acht Schritte mit Übungsordner, Suche, Download, Werkzeugübersicht und einem absichtlich falschen Versuch. Den Wechsel zu HexEd.it können die Teams üben, auch wenn sie den Fall ohne externen Tab starten möchten.
- [x] **Gleichnamige Downloads besser unterscheidbar machen.**
  - Der Build stellt mehrfach vorkommenden Namen die Spurnummer voran, etwa `06_handbuch.txt` und `07_handbuch.txt`. Im Terminal bleiben die kurzen Namen gültig. Alle 43 Downloadnamen sind eindeutig.
- [x] **Mehrere Kamerafotos bereitstellen.**
  - Zwei [Schrankenbilder](fall/02_kamera/) zeigen ähnliche Wagen. Der orangefarbene Spanngurt kennzeichnet den gesuchten Wagen. Kameramodell, Aufnahme- und Exportzeit müssen gemeinsam aus den Metadaten gelesen werden.
- [x] **Weitere plausible Konfigurationsdateien ergänzen.**
  - [Sechs Profile](fall/07_empfang/) zu jeweils 515 Byte enthalten Messung, Grenzwerte, Protokoll und Betriebsart. Vier nutzen Übungsdaten, zwei Livewerte. Zwei Übungsprofile haben dieselbe Wartezeit von 14 Sekunden. Die Lösungskarte im Konzept rechnet auch das Reserveprofil vor.
- [x] **Die Farbwerte und Kürzel des Brückenbildes abwechslungsreicher gestalten.**
  - Die [Farbtabelle](fall/10_huelle/farbwerte.csv) bildet alle 24 × 24 Pixel in drei Kanälen ab. Acht Kürzel kommen jeweils neunmal vor. Der dritte Buchstabe dient zur Kontrolle. Die Prüfung gleicht jeden Farbwert mit dem PNG ab und findet die richtige Kombination genau einmal.
- [x] **Eine optionale chronologische Ermittlungsübersicht ergänzen.**
  - `zeitlinie` sortiert die [belegten Ereignisse](lehrkraft/befunde.js) der gelösten Spuren nach Stationszeit und nennt ihre Quellen. Die Zeitpositionen im Funkmitschnitt bleiben getrennt von der Uhrzeit des Einsatzes.
- [x] **Die Offline-Fallakte abschnittsweise bereitstellen.**
  - [Sieben ZIP-Pakete](lehrkraft/etappen/) enthalten jeweils nur die neuen Aufträge, Beweise und zugehörigen Hilfen. Das erste enthält zusätzlich die Probe und das Logbuch. Die Hinweise im ZIP erklären die Suche im Editor und die Arbeit mit entpackten Dateien. Die Gesamtakte bleibt für die Vorbereitung verfügbar.
- [x] **Mehr Zeit für die abschließende KI-Diskussion einplanen.**
  - Der [Ablauf](KONZEPT.md#unterrichtsverlauf) reserviert Minute 80–90 für Radiotexte, Methoden, Verantwortung und Sicherung. Die [Gesprächskarten](lehrkraft/README.md#gesprächskarten-für-die-letzten-zehn-minuten) helfen beim Vergleich. Eine zweite Doppelstunde ist als Alternative für den Nachtrag vorgesehen.

---

## Gesamtfazit der ursprünglichen Analyse

**„Die letzte Nachricht von LUMA“ besitzt bereits eine sehr gute Grundlage für ein informatisches Exitgame.** Besonders die persönliche Geschichte um Nele, die sechs Fenster und das Küchenfenster hebt das Spiel von einer gewöhnlichen Sammlung unabhängiger Informatikrätsel ab.

Den größten Verbesserungsbedarf sehe ich bei der Gestaltung der Beweisdateien und der tatsächlichen Notwendigkeit der vorgesehenen Untersuchungsmethoden. Mehrere Aufgaben lassen sich gegenwärtig mit erheblich weniger Aufwand lösen, als ihr didaktisches Ziel erwarten lässt.

Ich würde die grundlegende Geschichte, die Gestaltung, das Terminal und die Reihenfolge der Rätsel beibehalten. Die nächste Entwicklungsphase sollte sich vor allem auf drei Ziele konzentrieren.

- **Glaubwürdige und ausreichend umfangreiche Beweisdateien.**
- **Rätsel, bei denen die fachliche Untersuchung für die Lösung entscheidend ist.**
- **Mehr eigenständige Schlussfolgerungen durch die Schülerinnen und Schüler.**

Damit könnte aus dem bereits gut funktionierenden Spiel eine besonders überzeugende Unterrichtseinheit zur digitalen Spurensicherung und zum kritischen Umgang mit künstlicher Intelligenz werden.
