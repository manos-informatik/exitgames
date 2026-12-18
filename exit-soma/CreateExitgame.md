# CreateExitgame · Informatik am Gymnasium in Sachsen

**Arbeitsauftrag für einen KI-Agenten** · Entwickle ein eigenständiges, deutschsprachiges Exitgame im Stil von Prompt Riddle. Die Teams erkunden ein simuliertes Terminal, stellen Vermutungen auf, untersuchen Material und verändern eine Spielwelt. Die Informatik liefert die entscheidende Idee zum Weiterkommen.

Der konkrete Auftrag bestimmt Thema, Umfang und Rahmenbedingungen. Er hat Vorrang vor den Vorgaben dieser Vorlage. Verwende diese Anleitung für alle offenen Punkte. Sie ist ohne Referenzprojekt nutzbar. Beispiele zeigen mögliche Verfahren. Wähle für jedes Spiel eigene Rätsel, Texte, Medien und Figuren.

**Verbindlich für jedes Spiel** sind ein überprüfbarer Lehrplanbezug, in der Regel ein bis zwei zentrale Lernbereiche, mindestens zwei eigenständige Denkwege je Rätsel, zugängliche Hilfen und ein erreichbarer, vollständiger Abschluss. Zeitwerte, Strukturen und Beispielbefehle lassen sich anpassen.

[Auftrag](#auftrag) · [Lehrplan](#lehrplan) · [Ideen](#ideen) · [Lösungswege](#wege) · [Rätselvorlage](#vorlage) · [Technik](#technik) · [Abnahme](#abnahme)

<a id="auftrag"></a>

## 1. Auftrag und Arbeitsumfang

### Kopiervorlage für die Lehrkraft

```text
Erstelle nach CreateExitgame.md ein deutschsprachiges Informatik-Exitgame
für das Gymnasium in Sachsen.

Klasse oder Jahrgang, ggf. GK/LK und Schuljahr:
Lernbereich(e), Unterrichtsthema oder Leitfrage:
Vorwissen und bereits verwendete Werkzeuge:
Unterrichtsziel (Erarbeitung, Übung, Wiederholung oder Transfer):
Gesamtdauer einschließlich Einstieg und Auswertung:
Teamgröße, Geräte und technische Einschränkungen:
Spielwelt, Stimmung, Wünsche und Ausschlüsse:
Frühere Spiele oder Mechaniken, die sich nicht wiederholen sollen:
Umfang (Konzept, Prototyp oder vollständiges Spiel):
Titel und Zielordner, falls vorgegeben:

Ergänze offene Angaben nach den Standards der Anleitung. Plane für jedes
Rätsel mindestens zwei unterschiedliche Denkwege. Akzeptiere alle fachlich
gültigen Lösungen. Dokumentiere Annahmen, Begründungen und Prüfungen.
```

**Ein kurzer Auftrag genügt ebenfalls.** „Klasse 9, Künstliche Intelligenz, Grundlagen des maschinellen Lernens bekannt, 90 Minuten. Erfinde die Spielwelt und erstelle das vollständige Spiel.“

### Vorgehen für den Agenten

1. Lies den Auftrag und die verfügbaren Projektanweisungen. Prüfe in einem Git-Projekt mit `git status --short` den Arbeitsstand. Schütze vorhandene Spiele und fremde Änderungen. Erstelle für ein neues Spiel einen eigenen Ordner `exit-<kurzname>/`.
2. Ermittle Klasse, Fachinhalt und Umfang aus dem Auftrag. Fehlt bei offener Auswahl eine Angabe, triff eine begründete Annahme. Fehlen sowohl Thema als auch Lernbereich und wurde keine freie Wahl vereinbart, frage gebündelt nach den entscheidenden Angaben. Eine vorgegebene Spielwelt kann als Ausgangspunkt für die fachliche Auswahl dienen.
3. Lege Lernziele, Erfolgskriterien und Zeitbudget fest. Entwickle dann Handlung, Ideen und Freischaltungen. Löse die geplanten Rätsel probeweise, bevor du aufwendige Medien produzierst. Überarbeite schwache Ideen.
4. Bearbeite den beauftragten Umfang selbstständig bis zur Übergabe. Hole eine Zwischenfreigabe ein, wenn der Auftrag sie vorsieht. Dokumentiere offene Punkte und Einschränkungen dort, wo sie sich auswirken.

| Umfang | Erwartetes Ergebnis |
|---|---|
| Konzept | `KONZEPT.md` mit Lehrplanbezug, Handlung und Ende, Zeitplan, Rätselübersicht, vollständigen Rätselkarten, Beispielmaterial, Lösungswegen, Freischaltungen und Prüfplan |
| Prototyp | Konzept und ein spielbarer Ausschnitt mit Einstieg, mindestens zwei verschiedenartigen Rätseln, Hilfen, Rückmeldungen, Übergang, Startanleitung und Tests des umgesetzten Teils |
| Vollständiges Spiel, Standard | Lauffähige Anwendung mit allen Materialien, abgeschlossener Handlung, Lehrkraftpaket, spielbarer Variante ohne Terminal und Internet, ausführbaren Tests, Prüfergebnissen und Startanleitung |

Wenn nur ein Konzept beauftragt ist, beschreibe technische Prüfungen als geplant. Gib bei einem Prototyp die Grenze des spielbaren Ausschnitts an. Ein vollständiges Spiel enthält keine ungelösten Platzhalter.

## 2. Spielgefühl und Erkundung

Beginne mit einer kurzen, spielbaren Situation. Zeige ein ungewöhnliches Detail, einen Anlass zum Handeln und ein konkretes Ziel. Die Teams sollen die Methode selbst entdecken können.

- **Orientierung.** Zu jedem Zeitpunkt ist erkennbar, was erreicht werden soll, welche Aktionen verfügbar sind und wie eine Lösung eingegeben oder ausgelöst wird.
- **Entdeckung.** Verstecke Zusammenhänge in aussagekräftigen Unterschieden, wiederkehrenden Mustern und Systemreaktionen. Jeder nötige Befehl ist über Hilfe, sichtbare Beispiele oder vorherige Nutzung auffindbar.
- **Experimente.** Erlaube eigene Eingaben, reversible Versuche und den Vergleich von Zuständen. Gib nach einem Versuch die beobachtbare Folge aus. Halte die Deutung offen.
- **Wirkung.** Eine Lösung stellt etwa eine Verbindung her, beleuchtet einen Raum oder verändert eine Karte. Zeige den neuen Zustand auch als Text. Frühere Funde bleiben zugänglich.
- **Überraschung.** Gib einem vertrauten Detail im späteren Verlauf eine zweite, logisch begründete Bedeutung. Die Teams sollen im Rückblick erklären können, woran sie diese hätten erkennen können.

**Beispiel für einen Einstieg**

> Seit 07:12 Uhr zeigt die Bahnhofsuhr immer dieselbe Minute. Die Züge fahren trotzdem. Auf Gleis 4 stehen laut Anzeige zwei Züge gleichzeitig. Findet heraus, welchem Signal die Weichensteuerung noch vertrauen kann.

Gib etwa `status`, `ls` und `inspect uhr` als erste Aktionen frei. Benenne das Eingabeformat und biete ein erfundenes Beispiel aus einem anderen Kontext an. Verrate die entscheidende Operation erst in einer passenden Hilfe. Vermeide willkürliche Passwörter, lange Einleitungstexte und reine Wissensabfragen.

<a id="lehrplan"></a>

## 3. Lehrplanbezug und fachliche Schwerpunktsetzung

Nutze die [amtliche Lehrplandatenbank Sachsen](https://www.schulportal.sachsen.de/lplandb/) und den [Lehrplan Gymnasium Informatik](https://www.schulportal.sachsen.de/lplandb/lehrplan/630). Prüfe die für Schuljahr, Klasse, Kursart und gegebenenfalls besondere Ausbildung gültige Fassung. Beachte Übergangsregelungen. Dokumentiere im Konzept Titel, Fassung, Geltungsbereich, Fundstelle und Abrufdatum. Wenn kein Zugriff möglich ist, nutze bereitgestellte Auszüge oder kennzeichne die Zuordnung als vorläufig. Erfinde keine Fundstellen.

### Orientierung für die Themenwahl

Die folgende Auswahl orientiert sich an der Fassung 2022. Sie dient der Ideenfindung. Berücksichtige auch alle weiteren einschlägigen Pflicht- und Wahlbereiche, Grund- und Leistungskurse sowie spätere Fassungen.

| Stufe | Fachliche Anknüpfungspunkte | Mögliche spielerische Handlung |
|---|---|---|
| 7 | Informationen und Daten, Informatiksysteme, Algorithmen | Eine Anzeige aus ihren Daten rekonstruieren, Eingabe und Ausgabe eines Geräts zuordnen |
| 8 | Algorithmen, Vernetzte Systeme, Komplexaufgabe | Eine Bühnensteuerung reparieren, Herkunft und Ziel einer Nachricht prüfen |
| 9 | Informationen und Daten, Künstliche Intelligenz, Netzwerke | Verknüpfte Datensätze auswerten, Fehlentscheidungen eines Modells erklären, ein Netz modellieren |
| 10 | Algorithmen, Sprachen, Komplexaufgabe | Einen fehlerhaften Filter durch Gegenbeispiele entlarven, ein beschädigtes Dokument strukturieren |
| 11/12 GK | Etwa Technische Informatik, Algorithmierung und Programmierung, Rechnernetze, Datenmanagement, Sprachen und Automaten | Eine Schaltung entwerfen oder einen Automaten mit gezielten Eingaben untersuchen |
| 11/12 LK | Etwa Datenstrukturen und Algorithmen, Berechenbarkeit, Programmierparadigmen, Softwareentwicklung, Informationssicherheit | Verfahren mit begründeten Grenzfällen vergleichen oder eine Spezifikation auf Widersprüche untersuchen |
| Wahlbereiche und Vertiefungen | Je nach Stufe etwa Computergrafik, Graphen, Robotik, Quanteninformatik, Informatik und Ökologie oder generative Kunst | Eine Szene durch Regeln erzeugen, einen ressourcenschonenden Weg finden oder Messreihen deuten |

### Vom Lernbereich zur Spielhandlung

1. Wähle in der Regel **einen oder zwei zentrale Lernbereiche**. Halte weitere Inhalte als Vorwissen, kurze Einführung, Wiederholung oder freiwillige Vertiefung fest. Behandle Wahlbereiche nur als bekannt, wenn dies begründet ist.
2. Leite für eine Doppelstunde etwa drei bis fünf beobachtbare Lernziele ab. Bewahre das im Lehrplan verlangte Niveau. Wer etwas beurteilen soll, braucht Kriterien und Gelegenheit zur Begründung. Ein richtiges Passwort allein belegt diese Leistung nicht.
3. Plane als grobe Orientierung 70 % der Rätselzeit für die Schwerpunkte, 20 % für Wiederholung und Vernetzung und 10 % für Transfer. Prüfe die Gewichtung auf **jedem** Hauptweg. Passe sie an Vorwissen, Dauer und Unterrichtsziel an.
4. Führe für jedes Ziel eine Zeile im Konzept. Jeder Pflichtweg muss alle als unverzichtbar markierten Ziele erreichen.

| Ziel-ID und Fundstelle | Lernhandlung | Vorwissen und Einführung | Rätsel und Nachweis | Auswertungsfrage |
|---|---|---|---|---|
| Z1 · Kl. 8, LB 1 Algorithmen | Eine Befehlsfolge entwickeln und ihre Wirkung kontrollieren | Sequenz bekannt, Gerätebefehle im Tutorial | R2 · gültige Folge und erklärter Zwischenwert | Woran erkennt ihr, ob die letzte Operation möglich ist? |

Wenn die Vorgabe zu Klasse oder Lernbereich fachlich abweicht, mache das im Konzept sichtbar. Biete eine altersgerechte Einführung oder ordne den Zusatz als Vorgriff ein.

## 4. Unterrichtsrahmen und Differenzierung

**Standards bei offenen Angaben.** Wähle die zum Thema passende Klassenstufe, bei völlig freier Wahl Klasse 9. Plane 90 Minuten, Teams aus zwei bis drei Personen pro Schul-PC, einen aktuellen Desktopbrowser und lokale Materialien. Führe Terminal und unbekannte Werkzeuge ein. Verzichte auf Konten, Telemetrie, externe Pflichtdienste, KI zur Laufzeit, Zeitdruck, Versuchslimits und Strafpunkte.

| Gesamtzeit | Einstieg und Übung | Rätsel einschließlich Finale | Sicherung und Puffer | Grober Umfang pro Team |
|---|---:|---:|---:|---|
| 45 min | 7 min | 28 min | 10 min | 3–4 Rätsel |
| 90 min | 15 min | 55 min | 20 min | 5–7 Rätsel |
| 135 min | 20 min | 90 min | 25 min | 7–10 Rätsel, ggf. in Etappen |

- Rechne Lesen, Diskussion, Rollenwechsel und Werkzeugwechsel ein. Kalkuliere für jede Wahlroute die Zeit eines unerfahrenen Teams. Gleichzeitig freigeschaltete Pflichtaufgaben am selben Gerät kosten in der Regel beide Bearbeitungszeiten.
- Plane für sechs Rätsel einschließlich Finale beispielsweise 4 + 7 + 9 + 10 + 10 + 15 = 55 Minuten der Doppelstunde ein. Ab Minute 55 sollte das Finale erreichbar sein. Halte eine Karte mit gesicherten Zwischenständen bereit, falls Teams zurückliegen.
- Verteile Bedienung, Gegenprüfung und Dokumentation im Wechsel. Im Zweierteam verbindet eine Person Gegenprüfung und Notizen. Gib allen dieselben Chancen, die zentrale Denkhandlung auszuführen.
- Unterstütze durch ein Glossar, kleine Beispieldaten, alternative Darstellungen und gestufte Hilfen. Fordere schnelle Teams durch eine zusätzliche Bedingung, ein eigenes Gegenbeispiel oder eine Optimierung heraus. Das Hauptende bleibt vollständig.
- Nutze die letzten 20 Minuten einer Doppelstunde beispielsweise für 5 Minuten Puffer, 7 Minuten Methodenvergleich, 5 Minuten Transfer und 3 Minuten Ergebnissicherung und Abmeldung am Gerät. Plane eine kurze individuelle Aufgabe, wenn Einzelleistungen sichtbar werden sollen.
- Markiere alle Zeitwerte als Schätzungen, bis ein Praxistest vorliegt.

## 5. Spielwelt, Handlung und Atmosphäre

Schreibe im Konzept zuerst den vollständigen Schluss aus Sicht der Lehrkraft. Bestimme, was sich durch das Handeln der Teams ändert. Entwickle daraus die Ausgangslage und den kurzen Prolog.

| Handlungsform | Leitfrage für die Entwicklung |
|---|---|
| Reparatur oder Rettung | Welche Teilsysteme reagieren nach und nach wieder? |
| Expedition oder Entdeckung | Welche unbekannten Regeln lassen sich durch Versuche erschließen? |
| Konstruktion oder Aufführung | Welche Komponenten müssen am Ende zusammenwirken? |
| Ermittlung oder Rekonstruktion | Welche Befunde unterscheiden zwei plausible Erklärungen? |
| Entscheidung oder Planspiel | Welche Folgen haben unterschiedliche, fachlich begründbare Entscheidungen? |
| Kommunikation oder Übersetzung | Welche gemeinsame Struktur steckt in zwei fremden Darstellungen? |

Gib Figuren eine Aufgabe, einen eigenen Ton und begrenztes Wissen. Lege Herkunft und Zweck jedes wesentlichen Materials fest. Erkläre, weshalb die Teams darauf zugreifen können. Begründe Widersprüche und löse sie fair auf. Greife ein Detail aus dem Einstieg im Finale wieder auf.

Führe eine Tabelle für die Konsistenz der Spielwelt. Bei einem technischen System beschreiben die Zeilen Zustandsänderungen, bei einem Ermittlungsfall Ereignisse. Halte bei Zeitangaben die Zeitbasis, Unterschiede zwischen Aufnahme, Versand und Empfang sowie mögliche Uhrabweichungen fest.

| Ereignis oder Zustand | Ursache | Wer weiß was? | Sichtbarer Beleg oder Reaktion | Ab wann zugänglich? | Auswirkung auf den Schluss |
|---|---|---|---|---|---|
| … | … | … | … | … | … |

Wähle den Abschluss passend zum Ziel. Ein Ermittlungsfall kann zwei unabhängige Belege erfordern, eine Reparatur einen bestandenen Funktionstest und eine Entscheidung eine begründete Abwägung. Ein freiwilliger Nachtrag vertieft eine neue Frage. Halte den Hauptabschluss auch ohne Nachtrag verständlich.

<a id="ideen"></a>

## 6. Ideen entwickeln und auswählen

1. **Varianten erzeugen.** Entwirf mindestens dreimal so viele kurze Rätselideen wie vorgesehene Rätsel. Variiere die Denkhandlung, das Medium und die Auswirkung auf die Spielwelt. Lege bei unklarem Umfang zunächst einen Zeitplan mit einer Zielzahl fest.
2. **Ideen prüfen.** Bewerte jede Idee kurz nach Fachbezug, Eigenständigkeit, erkennbarem Einstieg, Aha-Moment, Lösungsvielfalt, Passung zur Handlung, Alter, Zeit, Zugänglichkeit und technischer Machbarkeit. Verwirf unfaire oder fachlich schwache Ideen unabhängig von ihrer Atmosphäre.
3. **Auswahl zusammenstellen.** Vergleiche die gewählten Ideen untereinander und, falls vorhanden, mit früheren Spielen. Variiere auch die Art der Rückmeldung. Eine geänderte Farbe, ein anderes Dateiformat oder ein neuer Figurenname allein machen ein Rätsel noch nicht neu.
4. **Probeaufgabe bauen.** Erstelle für jede gewählte Idee kleine konkrete Testdaten. Versuche beide Denkwege damit. Scheitert ein Weg oder wird die Lösung durch ein zufälliges Detail verraten, ändere die Aufgabe vor der Produktion.
5. **Auswahl festhalten.** Dokumentiere im Konzept die endgültige Übersicht und knapp die wichtigsten Auswahlgründe. Halte den Ideenpool bei Bedarf als kurze Liste im Entwurf fest. Die Spielenden erhalten nur das ausgewählte Material.

| ID | Lernziel | Was tut das Team? | Entscheidende Einsicht | Denkwege A und B | Spielwirkung | Stufe | Minuten | Voraussetzung |
|---|---|---|---|---|---|---|---:|---|
| R2 | Z1 | Steuerfolge konstruieren | Die letzte Operation grenzt Vorgänger ein | Vorwärtssuche und Rückwärtsanalyse | Lastplattform fährt hoch | 3 | 7 | R1 |

**Richtwerte für eine Doppelstunde.** Wechsle zwischen Erkundung, Analyse und Gestaltung. Plane nach Möglichkeit ein Experiment, eine Konstruktion oder Veränderung, einen Perspektivwechsel, ein Rätsel mit mehreren korrekten Ergebnissen und ein verbindendes Finale. Ein Rätsel kann mehrere dieser Eigenschaften haben. Vermeide direkt aufeinanderfolgende Wiederholungen derselben Hauptmechanik, außer ein späterer Einsatz verlangt eine neue Erkenntnis. Prüfe das auch für frei wählbare Reihenfolgen.

## 7. Katalog der Rätselmechaniken

Nutze den Katalog als Ausgangspunkt für eigene Kombinationen. Wähle die Mechanik nach der fachlichen Handlung. Verknüpfe zwei Mechaniken nur dann, wenn der zweite Schritt eine begründete Funktion erfüllt.

| Mechanik | Spielidee | Zwei mögliche Zugänge |
|---|---|---|
| Dekodieren | Ein Signal enthält Kartenkoordinaten | Codetabelle anwenden oder Zuordnung aus bekannten Signalpaaren erschließen |
| Rekonstruieren | Eine Partitur ist in Fragmente zerfallen | Übergänge zusammensetzen oder Zeitmarken auswerten |
| Debugging | Eine Aufzugsteuerung hält zu früh | Ablauf verfolgen oder einen Grenzfall konstruieren |
| Unbekannte Funktion erschließen | Eine Maschine sortiert Bauteile | Gezielte Eingaben testen oder vorhandene Ein- und Ausgaben vergleichen |
| Datenanalyse | Ein Messwert passt nicht zum Betrieb | Zeitreihe visualisieren oder Regeln auf Datensätze anwenden |
| Logische Deduktion | Zwei Meldungen können nicht zugleich stimmen | Falltabelle führen oder einen Widerspruch herleiten |
| Simulation | Ein Roboter muss eine Probe bergen | Befehle vorwärts simulieren oder vom Ziel rückwärts planen |
| Konstruktion | Drei Sensoren steuern ein Licht | Aus einer Wahrheitstabelle aufbauen oder die Sperrfälle formulieren |
| Optimierung | Ein Transport benötigt möglichst wenig Energie | Wege systematisch vergleichen oder Untergrenze bestimmen und erreichen |
| Mustererkennung | Ein verfremdetes Bild wiederholt sich | Bildblöcke vergleichen oder periodische Zahlenfolgen finden |
| Modellieren | Ein Archiv verwechselt gleichnamige Objekte | Beziehungen skizzieren oder an Kollisionen geeignete Schlüssel erkennen |
| Daten verknüpfen | Ein vermisstes Requisit aufspüren | Vom Objekt zur Ausleihe oder vom Ereignis zum Objekt suchen |
| Perspektivwechsel | Ein Grundriss steckt in einer Messreihe | Werte räumlich anordnen oder Koordinatenbeziehungen auswerten |
| Experimentieren | Nur bestimmte Schalter öffnen eine Schleuse | Jeweils eine Variable ändern oder Hypothesen mit Trennfällen testen |
| Klassifikation | Ein Modell sortiert Proben falsch | Entscheidungsweg verfolgen oder ähnliche Fälle mit wechselndem Merkmal vergleichen |
| Gegenbeispiel | Ein Filter verspricht fehlerfreie Auswahl | Unerlaubten Treffer oder fälschlich abgewiesenen Fall konstruieren |
| Reihenfolge | Nachrichten kommen ungeordnet an | Abhängigkeiten auswerten oder einen konsistenten Ablauf nachspielen |
| Ausschluss | Mehrere Geräte kommen als Quelle infrage | Unmögliche Kandidaten streichen oder gemeinsame Merkmale schneiden |
| Kooperation | Zwei Pulte zeigen dieselbe Anlage verschieden | Gemeinsame Bezugspunkte finden oder Änderungen am Gegenpult vorhersagen |
| Metarätsel | Bisherige Erfolge ergeben eine Steuerregel | Teilergebnisse kombinieren oder vom geforderten Endzustand aus zuordnen |

Für jeden gewählten Ansatz müssen die benötigten Informationen tatsächlich im Spiel verfügbar sein. Prüfe z. B. bei einem Filter, ob beide Fehlerarten vorkommen, bevor du beide als Lösungswege einplanst.

<a id="wege"></a>

## 8. Lösungsvielfalt und faire Antwortprüfung

### Verbindliche Regel je Rätsel

Entwickle **mindestens zwei fachlich unterschiedliche, vollständig ausführbare Denkwege** für jedes Haupt-, Wahl-, Zusatz- und Finalrätsel. Ein reines Bedienungstutorial zählt nicht als Rätsel. Beide Wege müssen mit dem jeweiligen Vorwissen, den freigeschalteten Informationen und der verfügbaren Technik funktionieren. Jeder Weg allein muss zum Erfolg führen. Ein Team braucht nur einen davon.

**Prüffrage.** Würde sich die geistige Arbeit ändern, wenn beide Teams dasselbe Werkzeug verwenden? Wenn beide bloß den gleichen Filter in verschiedenen Programmen eingeben, entwirf einen zweiten Ansatz. Verändere bei Bedarf Daten, Zielzustand oder Fragestellung.

| Unterscheidung | Beispiel | Konsequenz |
|---|---|---|
| Denkweg | Vorwärts simulieren oder rückwärts schließen | Beide Wege vollständig herleiten und testen |
| Werkzeug | Texteditor oder Tabellenkalkulation | Technische Alternativen und Ausfallreserve festhalten |
| Informationsquelle | Schaltplan oder Messprotokoll | Für jeden Weg prüfen, welche Information welche Schlussfolgerung erlaubt |
| Gültiges Ergebnis | Mehrere korrekte Steuerfolgen | Alle Ergebnisse akzeptieren, die die Kriterien erfüllen |
| Schreibweise | `20 min` und `20 Minuten` | Semantisch gleichwertige Eingaben vereinheitlichen |
| Spielweg | R3 oder R4 führt zu R5 | Zielabdeckung und Freischaltung für beide Routen prüfen |

Ein Rätsel mit einer eindeutigen Antwort kann viele Denkwege haben. Umgekehrt beweisen mehrere mögliche Antworten noch keine unterschiedlichen Denkwege. Ermögliche, wo sinnvoll, auch Mischformen oder einen dritten unerwarteten Weg. Weder ein bestimmtes Werkzeug noch eine bestimmte Reihenfolge der Untersuchung darf heimlich Voraussetzung sein.

### Prüfe die fachliche Leistung passend zur Aufgabe

| Aufgabentyp | Geeignete Prüfung |
|---|---|
| Eindeutiger Befund | Abgeleiteten Erwartungswert mit fachlich erlaubten Varianten vergleichen. Mehrteilige Eingaben nur verlangen, wenn die Teile für den Nachweis wichtig sind. |
| Menge oder Zuordnung | Inhalt, Vollständigkeit und ggf. Eindeutigkeit prüfen. Die Reihenfolge darf nur zählen, wenn sie fachlich relevant ist. |
| Konstruktion oder Befehlsfolge | Erlaubte Elemente, Randbedingungen und erreichten Zustand prüfen. Akzeptiere jede gültige Konstruktion. |
| Optimierung | Erst Gültigkeit, dann die geforderte Schranke oder das unabhängig bestätigte Optimum prüfen. Bei offenem Ziel Verbesserungen optional würdigen. |
| Unbekannte Regel | Zulässige Modellklasse offen eingrenzen oder eine passende Hypothese samt Test akzeptieren. Endlich viele Beispiele legen im Allgemeinen keine eindeutige Funktion fest. |
| Begründung oder Werturteil | Prüfe einen beobachtbaren Zwischenschritt im Spiel. Nutze für die Begründung transparente Kriterien und eine Lehrkraftauswertung. Vermeide starre Satzvergleiche und vermeintliche automatische Freitextbewertungen. |

Wenn die gewählte Methode selbst Lernziel ist, baue sie in die geforderte Leistung ein. Soll etwa eine Abfrage formuliert werden, kann ein Team vom Beziehungsmodell oder von benötigten Ergebnisspalten ausgehen. Auf beiden Wegen erstellt das Team eine Abfrage. Zur Prüfung eignen sich ein begrenzter visueller Abfrageeditor und mehrere kontrollierte Beispieldatenbestände. Die bloße Eingabe des gefundenen Namens würde hier zu wenig zeigen.

### Durchgearbeitetes Beispiel für die Lehrkraft · Der Energiekern

**Klasse 8, LB 1 Algorithmen.** Das Team entwickelt eine Sequenz und erklärt einen Zwischenzustand. Die Anlage startet bei 1. Das Handbuch nennt `A` für „erhöhe um 3“ und `B` für „verdopple“. Jede Folge beginnt neu bei 1. Ein Testlauf zeigt alle Zwischenwerte. Die Plattform reagiert erst nach dem fünften Zeichen.

> Die Lastplattform steht ganz unten. Der Antrieb liest genau fünf Steuerzeichen. Zeigt der Antrieb danach genau 20 Energieeinheiten an, rastet die Plattform ein. Findet eine Folge, die sie dorthin bringt. Ihr könnt eure Folge am Prüfstand testen.

- **Weg A · Vorwärts.** Nutze zuerst zwei Additionen. Aus 1 wird 4, dann 7. Eine Verdopplung bringt 14. Zwei Additionen reichen bis 20. Damit funktioniert `AABAA`.
- **Weg B · Rückwärts.** Beginne bei 20. Eine letzte Verdopplung setzt 10 voraus. Zweimal 3 abziehen ergibt 7 und 4. Zweimal halbieren ergibt 2 und 1. Lies die inversen Schritte in umgekehrter Reihenfolge als Vorwärtsbefehle. Es entsteht `BBAAB`.
- **Weiterer Weg.** Stelle alle möglichen Zustände nach jedem Schritt in einem Baum dar. Bewahre bei gleichen Zuständen die unterschiedlichen Vorgänger. Bei fünf binären Entscheidungen gibt es 32 vollständige Folgen.
- **Prüfung.** Entferne äußere Leerzeichen und erlaube hier Kleinbuchstaben. Prüfe danach genau fünf Zeichen aus A und B. Simuliere die Operationen ab 1 und akzeptiere genau den Endwert 20. Der Prüfstand ändert den Fortschritt nicht. Erst `solve FOLGE` setzt die Plattform in Bewegung.
- **Kontrollfälle.** `AABAA` ergibt 1 → 4 → 7 → 14 → 17 → 20. `BBAAB` ergibt 1 → 2 → 4 → 7 → 10 → 20. Diese beiden und nur diese beiden Folgen erfüllen die Bedingungen. `AAAAA` endet bei 16. `ABCA` verletzt Länge und Alphabet. `ABABA` endet bei 25. Prüfe die 32 Folgen unabhängig von der Spielfunktion.
- **Hilfen.** 1 „Wie viel Energie können die letzten beiden Zeichen noch liefern?“ 2 „Welche Werte könnten unmittelbar vor 20 stehen?“ 3 „Bei einer Verdopplung musst du rückwärts halbieren. Bei einer Addition ziehst du 3 ab.“ Alternativ „Zeichne von 1 aus für jeden Schritt zwei Äste. Markiere Werte, die schon zu groß sind.“
- **Reserve und Sicherung.** Nutze Befehlskarten und eine Tabelle mit sechs Zuständen. Frage im Plenum, warum eine ungerade Zahl unmittelbar nach einer Verdopplung ausgeschlossen ist und wieso zwei Folgen denselben Zielwert erreichen.

Das Beispiel ist eine kurze Einstiegsaufgabe. Soll systematisches Konstruieren sichtbar werden, lasse die Teams anschließend für einen veränderten Zielwert einen möglichen Vorgänger begründen. Verlange dafür keine Pflichtnotiz im Spiel.

## 9. Spielstruktur und Freischaltungen

Wähle die Struktur passend zur Unterrichtsabsicht. Plane linear für aufeinander aufbauende Fertigkeiten, parallel für frei wählbare Reihenfolgen, mit Alternativen für unterschiedliche Interessen oder offen für selbstständige Erkundung. Ein Metarätsel kann jede dieser Strukturen abschließen.

Verwende stabile IDs und ausdrückliche Bedingungen wie `alle(R2,R3)`, `eines(R4a,R4b)` oder `mindestens(2,R6,R7,R8)`. Halte Fortschritt, Auswahl des aktiven Rätsels und bereits abgespielte Szenen getrennt. Prüfe pro benötigtem Wert, woher er stammt und wann er erstmals verfügbar ist.

### Beispiel für einen gemischten Ablauf

| ID | Voraussetzung | Wirkung | Dauer |
|---|---|---|---:|
| R1 | Start | Karte und beide Pulte verfügbar | 4 min |
| R2 | R1 | Kalibrierwert liegt vor | 7 min |
| R3 | R1 | Zieladresse steht fest | 9 min |
| R4a | alle(R2,R3) | Steuerregel durch Analyse gewonnen | 10 min |
| R4b | alle(R2,R3) | Gleichwertige Steuerregel durch Versuche gewonnen | 10 min |
| R5 | eines(R4a,R4b) | Steuerregel an neuer Situation überprüft | 10 min |
| R6 | R5 | Frühere Ergebnisse gemeinsam für das Finale verwendet | 15 min |
| X1 | R6 und bewusster Start | Freiwillige Optimierung mit eigener Rückmeldung | zusätzlich 8 min |

Beide Reihenfolgen von R2 und R3 funktionieren. R4a und R4b haben jeweils eigene zwei Denkwege. Nach dem ersten gewählten Erfolg steht R5 offen. Der andere Zweig darf zur Vertiefung zugänglich bleiben. Eine zweite Lösung wiederholt keine Szene und überschreibt keinen gesicherten Befund. Alle kürzesten Hauptwege durchlaufen sechs Rätsel in geschätzt 55 Minuten.

- Vermeide Zirkelschlüsse, Sackgassen, widersprüchliche Zustände und überflüssige Pflichtaufgaben. Stelle für offene Umgebungen einen jederzeit erreichbaren Überblick bereit.
- Führe für jede Zusammenführung die benötigten Werte und Lernziele auf. Ein späteres Rätsel darf kein Detail voraussetzen, das nur in einem überspringbaren Zweig vorkommt.
- Verknüpfe im Finale die **Bedeutung** früherer Ergebnisse. Eine bloße Aneinanderreihung von Lösungswörtern reicht für einen fachlichen Transfer selten aus.
- Halte die Entscheidung über einen Nachtrag freiwillig. Kennzeichne den Hauptabschluss deutlich und biete eine Rückkehr zur Auswertung.

<a id="vorlage"></a>

## 10. Verbindliche Vorlage für jedes Rätsel

Lege für jedes Rätsel im Konzept eine vollständige Karte an. Trenne die sichtbaren Texte von den internen Lösungen. Die Angaben dürfen auch strukturiert gespeichert und als Markdown ausgegeben werden.

```markdown
### [ID] · [spoilerfreier Titel] · [Minuten] · [Stufe 1–5]

#### Lernziel und Voraussetzungen
- Klasse, Lehrplanfundstelle, Ziel-ID und beobachtbarer Nachweis
- Vorwissen, neu eingeführtes Wissen und Hilfsmittel
- Freigabebedingung, bekannter Zustand und verfügbare Informationen

#### Sichtbar für das Team
- Szene, Anlass und Auftrag im Wortlaut
- Objekte, Daten, erkennbare Einstiegspunkte und mögliche Aktionen
- Ziel, zulässige Eingaben, Einheiten und neutrales Formatbeispiel
- Hinweis 1, Hinweis 2, Hinweis 3 und alternativer Denkanstoß
- Rückmeldung bei Erfolg und sichtbare Änderung der Spielwelt

#### Intern für die Lehrkraft und die Umsetzung
- Mechanik, beabsichtigte Einsicht und Funktion im Gesamtspiel
- Quelle, Entstehung, relevante Werte und plausible Ablenkungen
- Weg A mit Startpunkt, Schritten, Fundstellen und Zwischenwerten
- Weg B mit Startpunkt, Schritten, Fundstellen und Zwischenwerten
- Fachlicher Unterschied der Wege und weitere plausible Ansätze
- Erfolgskriterium, gültige Beispiele und Verfahren zur Antwortprüfung
- Typische Fehlannahmen, passende Rückfragen und falsche Kontrollfälle
- Erlaubte Abkürzungen und unbeabsichtigte Umgehungen des Lernziels
- Werkzeugreserve, Zugang ohne Ton oder Bild und Offlineumsetzung
- Lehrkraftintervention, kurze Transferfrage und Bewertungskriterien
- Auswirkungen auf Folgerätsel, gemeinsame Szenen und freigegebene Werte
- Tests je Denkweg, Eingabevariante und Spielzustand mit Ergebnis
```

## 11. Schwierigkeit, Hilfe und Rückmeldungen

| Stufe | Erwartete Leistung |
|---|---|
| 1 | Eine sichtbare Information entdecken und direkt anwenden |
| 2 | Ein bekanntes Verfahren selbst auswählen |
| 3 | Mehrere Schritte oder Darstellungen verbinden |
| 4 | Eine Strategie für ein ungewohntes Problem entwickeln und prüfen |
| 5 | Verallgemeinern, ein Modell kritisch prüfen oder eine Lösung begründet optimieren |

Plane einen frühen Erfolg, einen überwiegend steigenden Anspruch und gelegentliche Entlastung. Betrachte Fachwissen, Methodenwahl, Abstraktion, Schrittzahl und Transfer getrennt. Lange Texte, unklare Symbole und unnötige Werkzeugwechsel erhöhen den Bedienaufwand. Beseitige diese Hürden.

| Aufruf | Wirkung |
|---|---|
| `hint 1` | Lenkt Aufmerksamkeit auf eine Beobachtung oder einen Widerspruch. |
| `hint 2` | Gibt fachliche Orientierung und nennt eine nützliche Beziehung. |
| `hint 3` | Zeigt einen ausführbaren ersten Schritt mit einem passenden Werkzeug. |
| `hint alternativ` | Öffnet einen anderen Denkweg. Wer bisher vorwärts gearbeitet hat, erhält etwa einen Impuls zur Rückwärtsanalyse. |
| Lehrkraftkarte | Bietet eine Diagnosefrage und bei Bedarf einen Zwischenstand. Die zentrale Schlussfolgerung bleibt beim Team. |

Alle Spielhilfen sind jederzeit für das aktive Rätsel einzeln, wiederholt und ohne Abzug verfügbar. Biete bei mehreren Strategien eine Auswahl des Ansatzes an. Leite aus einem einzelnen Fehler keine feste Zuordnung zu einem Leistungsniveau ab.

Unterscheide unbekannten Befehl, falsches Format, zulässigen Versuch mit verfehltem Ziel und technischen Fehler. Antworte konkret und spoilerarm. Ein Simulator darf beobachtbare Zwischenwerte liefern. Eine Passwortprüfung verrät keine einzelnen richtigen Zeichen.

## 12. Spielmaterial und Abkürzungen

Löse jedes Rätsel aus Sicht des Teams unter den jeweiligen Freigabebedingungen. Ermittle für jeden Denkweg die kleinste hinreichende Informationsmenge. Prüfe, ob die entscheidende fachliche Leistung darin noch vorkommt.

**Erhalte kreative Abkürzungen.** Ein elegantes Gegenbeispiel, eine selbst geschriebene Auswertung, ein unerwarteter Zusammenhang oder eine kürzere Rechnung sind wertvolle Lösungen. Ein verräterischer Dateiname oder eine sichtbare Musterantwort umgehen die Lernhandlung. Ändere in diesem Fall Material oder Erfolgskriterium. Ist systematisches Durchprobieren das Lernziel, ermögliche einen Vergleich des Aufwands. Sonst sichere das Verständnis etwa durch eine Vorhersage für einen neuen Fall.

Material kann aus Dateien, interaktiven Geräten, Datensätzen, Schaltungen, Karten oder Zustandsübergängen bestehen. Für eine Simulation dokumentiere mindestens den Ausgangszustand, gültige Aktionen, Reaktionen, Rücksetzverhalten und das Ziel. Verwende bei Dateirätseln echte untersuchbare Arbeitskopien. Vermeide bloß beschriebene Dateien oder Schaltflächen ohne Funktion.

### Umfang und Qualität der Dateien

Die Größen sind optionale Richtwerte für umfangreiche Suchaufgaben. Kleine, von Hand prüfbare Beispiele sind für andere Lernziele oft besser geeignet. Wähle nur Formate, die das neue Thema trägt. Ein kurzer Auftrag darf kurz bleiben. Suchaufgaben brauchen genug plausible Vergleichsfälle, damit gezieltes Filtern einen Vorteil hat.

| Material | Richtwert | Was die Auswahl begründen soll |
|---|---|---|
| Ereignisprotokoll | 400–600 Einträge, etwa 10–30 KiB | Wiederkehrende Geräte, unterschiedliche Intervalle, mehrere passende Warnungen |
| Fotos | 2–3 vergleichbare Aufnahmen | Sichtbares Merkmal, Kamerakennung und mehrere unterscheidbare Zeitangaben |
| Kurznachrichten | 15–30 Einträge, etwa 1–4 KiB | Zeit, Kanal, Teilnummer oder gemeinsame ID |
| Bild mit schwachen Kontrasten | Etwa 100–500 KiB je nach Motiv | Original mit ausreichender Farbtiefe, prüfbare Details nach der Korrektur |
| Speicherabbild | 128–512 KiB, 50–120 lesbare Einträge | 10–20 Vorgänge, mehrere Treffer pro Kriterium, eindeutige Schnittmenge |
| Konfigurationen | 4–6 Dateien zu etwa 0,5–2 KiB | Ähnliche Einstellungen, mindestens zwei Kandidaten nach der ersten Auswahl |
| Tonaufnahme | Etwa 1–3 MiB | Mehrere Zeitfenster, eindeutige Zuordnung über eine zweite Quelle |
| Datei mit Anhang | Etwa 30–200 KiB | Plausible Vorschau, 4–6 ähnlich aufgebaute Belege, bestimmbare Dateigrenze |
| Pixelbild und Wertetabelle | Motivabhängig, etwa 4–15 KiB CSV | Werte für alle Kanäle stimmen pixelgenau mit dem Original überein |

### Gegenproben vor der Freigabe

- **Raten und Überfliegen.** Probiere Handlung, Dateinamen, Reihenfolge, Länge, einzige Großschreibung, erste und letzte Zeile, häufigsten und seltensten Wert. Prüfe, ob eine auffällige Zeile die richtige Datei ohne Untersuchung verrät.
- **Schnellsuche.** Öffne Kopien im Editor, durchsuche lesbare Zeichenfolgen und Metadaten. Mehrere plausible Treffer sollen sich durch sachliche Kriterien unterscheiden. Nutze fachlich relevante Daten als Ablenkung. Vermeide bedeutungslose Füllbytes.
- **Automatische Erkennung.** Teste Umbenennen, Vorschau, automatisches Entpacken und automatische Decodierung. Wenn die Dateigrenze das Lernziel ist, verlange die Startadresse. Ist es die Untersuchung eines Headers, frage einen dateispezifischen Wert ab, der in der Formattabelle fehlt.
- **Prüfsummen.** Soll eine Prüfsumme berechnet werden, halte einen Teil des Vergleichswerts zurück und fordere ihn als Antwort. Teste das Original und eine veränderte Kopie. Kläre, was der Vergleich über die Datei belegt und welche Aussagen über Personen offenbleiben.
- **Vorzeitige Enthüllungen.** Durchsuche Prolog, Beispiele, Titel, Illustrationen, Alternativtexte, Hilfen, Autovervollständigung, Export, Quelltexte und zunächst geladene Daten. Kein späteres Ergebnis darf hier unbeabsichtigt stehen.
- **Fairness.** Akzeptiere fachlich gleichwertige Methoden. Verlange nur so viele Antwortteile, wie der Nachweis erfordert. Unterscheide falsches Format und falschen Befund. Gib bei Fehlern eine hilfreiche Rückfrage, ohne einzelne richtige Zeichen zu bestätigen.

Erzeuge Materialien reproduzierbar aus kontrollierten, fiktiven Daten. Nutze feste Zufallsstartwerte, stabile Kennungen, eindeutige Datumsformate, definierte Zeichencodierung und Zeilenenden. Schütze byteabhängige Dateien mit `.gitattributes`. Erzeuge Bilder und Ton in der benötigten Auflösung, Bittiefe und Abtastrate. Verifiziere die endgültigen Dateien nach jedem Export. Dokumentiere Herkunft und Nutzungsrechte von Medien. Bewahre Vorlagen und Generatoren getrennt von Spielkopien auf.

## 13. Terminal und interaktive Spielmechaniken

Halte den Kern klein und konsistent. Die Teams sollen die Spielwelt erkunden können, ohne echte Shellkenntnisse vorauszusetzen. Zeige nur verwendbare Befehle und erkläre deren Syntax mit neutralen Beispielen. Biete auf Wunsch anklickbare, tastaturzugängliche Aktionen mit demselben Verhalten an.

| Funktion | Erwartetes Verhalten |
|---|---|
| `prolog`, `tutorial`, `start`, `weiter` | Vorlesemodus frei bedienen, getrennt üben, mit Kurzfassung beginnen oder fortsetzen. |
| `help`, `help BEFEHL`, `tools`, `clear` | Befehle und Werkzeughinweise nachschlagen. Nur den sichtbaren Terminalverlauf leeren. |
| `status`, `open ID` | Offene Aufgaben und den aktiven Auftrag zeigen. Zwischen freigeschalteten Rätseln wechseln, ohne Arbeit zu verlieren. |
| `hint`, `hint 1`, `hint 2`, `hint 3`, `hint alternativ` | Hilfen nach Kapitel 11, auch als `hilfe` mit denselben Argumenten. |
| `solve ANTWORT` | Nur das aktive Rätsel anhand seiner fachlichen Kriterien prüfen. Bei interaktiven Konstruktionen kann eine bestätigte Aktion dieselbe Prüfung auslösen. |
| `log`, `bericht`, `export` | Freiwillige Einträge zu Methode, Beobachtung und Deutung. UTF-8-Export mit optionalem Teamkürzel, zugänglichem Status und eigenen Texten. |
| `bilanz`, ggf. `nachtrag` | Nach dem Finale Ergebnisse nachlesen und eine optionale Vertiefung bewusst starten. |
| `reset` | Erst nach exakt `RESET JA` den eigenen Stand und Verlauf löschen. Esc oder andere Eingabe bricht ab. Ein Geräteversuch hat eine eigene Rücksetzfunktion. |

### Thematische Erweiterungen

| Bei Bedarf | Einsatz im Spiel |
|---|---|
| `pwd`, `ls`, `cd`, `cat`, `grep`, `get` | Freigegebene virtuelle Ordner durchsuchen, lesen, filtern und unveränderte Arbeitskopien laden. Gleichnamige Downloads erhalten ein Rätselpräfix. |
| `inspect`, `compare`, `combine` | Eigenschaften untersuchen, Unterschiede sichtbar machen, zusammengehörige Objekte verbinden |
| `machine`, `test`, `simulate` | Eigene Testwerte an ein Modell übergeben, einen Ablauf simulieren oder eine Hypothese untersuchen |
| `connect`, `route`, `switch`, `repair` | Verbindungen und Zustände in einem fiktiven System ändern und Folgen beobachten |
| `query`, `robot` | Einen kontrollierten Datenbestand auswerten oder einen virtuellen Roboter über einen begrenzten Befehlssatz steuern |
| `akte`, `zeitlinie`, `karte` | Bisherige Funde mit Quellen, freigeschalteten Orten und Veränderungen nachlesen |
| `schrift`, `kontrast`, `effekte`, `ton`, `fokus` | Darstellung und Zugänglichkeit anpassen, Einstellungen lokal behalten |

Gib jedem Fachbefehl eine definierte Eingabesprache, einen Wertebereich, Beispielaufrufe und Fehlermeldungen. Begrenze Berechnungsaufwand und Ausgabelänge. Alle Befehle arbeiten ausschließlich mit der kontrollierten Spielsimulation.

- Übe im überspringbaren Tutorial nur die tatsächlich benötigten Aktionen. Verwende neutrale Daten für eine Erkundung, einen falschen und einen richtigen Versuch sowie gegebenenfalls Download, Wiederfinden und Werkzeugwechsel. Die Übung ändert keinen Spielfortschritt.
- Aktualisiere nach Erfolg den gespeicherten Zustand und zeige den Übergang genau einmal. Freigaben müssen auch nach einem Neuladen konsistent sein. Bei Ladefehlern bleiben Eingabe und Fortschritt erhalten. Biete einen erneuten Versuch an.
- Keine Sprungcodes, Pflichtnotizen, erzwungenen Downloads oder automatischen Freigaben nach Zeitablauf. Die Teams können die Auflösung ohne Berichtsentwurf öffnen, sobald das fachliche Finale gelöst wurde.

## 14. Gestaltung und Barrierefreiheit

- Entwickle ein eigenes Leitmotiv, Farbschema und eine wiedererkennbare Umgebung aus dem neuen Thema. Skizziere Start, laufende Untersuchung und Auflösung. Der visuelle Wechsel soll die Geschichte begleiten und keine Fundstelle vorwegnehmen.
- Verwende echtes HTML für Texte, Terminal, Lesehilfe und Eingabefelder. Halte die Eingabe sichtbar. Zeige rechts oder darunter die aktuelle Frage, das Antwortformat, offene Wege und kurze Bedienhilfen. Lange Ausgaben bleiben scrollbar und kopierbar.
- Plane gut lesbare Systemschriften, etwa 18 px und 1,5-fachen Zeilenabstand, eine Monospace-Schrift für Daten, sichtbaren Tastaturfokus und hohen Kontrast. Kennzeichne Status auch durch Text oder Symbole. Ton startet aus. Unterstütze reduzierte Bewegung, verzichte auf Blinken und erzwungene Wartezeiten.
- Gestalte alle Spielaktionen für die Tastatur. Externe Programme behalten ihre normale Bedienung. Biete für rein visuelle oder akustische Befunde eine gleichwertige alternative Darstellung an, die die Schlussfolgerung den Teams überlässt.
- Enter bestätigt im Terminal, Pfeil hoch und runter blättern im Verlauf, Esc schließt Hilfen. Wenn Tab ergänzt, verwende nur freigegebene Namen und biete immer einen klaren Ausweg per Tastatur. Im Editor schreibt Enter eine neue Zeile, Tab wechselt das Feld. Browserkürzel bleiben erhalten.
- Konstruktionsaufgaben erhalten neben Ziehen mit der Maus eine Bedienung per Tastatur, etwa durch Auswahl von Start- und Zielobjekt. Kündige wichtige Statusänderungen für Screenreader kurz an. Teste, dass Alternativtexte gleichwertige Informationen geben und das Ergebnis offenlassen.
- Prüfe bei langen Aufträgen, ob Auftrag, aktive Eingabe und wichtige Rückmeldungen auch mit vergrößerter Schrift erreichbar bleiben. Erlaube das erneute Lesen von Szenen ohne erneute Freigabe.

<a id="technik"></a>

## 15. Projektstruktur und technische Umsetzung

Die folgende Struktur dient als Standard für ein vollständiges Spiel. Passe sie an das vorhandene Projekt und die eingesetzten Werkzeuge an. Halte Dateinamen und Startbefehle in der README aktuell. Die Anleitung funktioniert auch in einem leeren Arbeitsordner.

```text
exit-<kurzname>/
  README.md                 Einstieg, Bedienung, lokaler Betrieb, Bereitstellung
  KONZEPT.md                Lernziele, Drehbuch, Ablauf, Datenquellen, Lösungen
  ToDo.md                   Prüfliste, Änderungen, offene Praxistests
  patchnotes.md             kurze, spoilerfreie Versionshinweise
  design/                   Gestaltungsentwurf und Mediennachweise
  material/<id>/…           Quellen je Rätsel, Aufträge und Arbeitskopien
  material/                 Übungsdatei, Logbuchvorlage und Offlinehilfen
  lehrkraft/README.md       Lösungskarte, Unterrichtsplan und Vorbereitung
  lehrkraft/                Generatoren, Prüfskripte, Kontrollbilder, Druckreserve
  lehrkraft/etappen/        getrennte ZIP-Pakete je Freigabeschritt
  <kurzname>-Material.zip   Gesamtmaterial zur Vorbereitung
  src/                      HTML, CSS, Spiellogik, Darstellung und Medien
  tests/                    Material-, Logik- und Browsertests
  build.js                  reproduzierbarer Build mit erlaubten Ausgabedateien
  package.json              Befehle und Entwicklungsabhängigkeiten
  package-lock.json         festgelegte Paketversionen
  .gitattributes            Schutz der Spieldateien vor Byteänderungen
  .gitignore                lokale Abhängigkeiten und temporäre Ausgaben
  dist/                     veröffentlichbare Webanwendung mit daten/
```

### Projektregeln

1. **Vorhandene Referenz prüfen.** Falls `exit-luma/` oder ein anderes Referenzspiel bereitsteht, lies dessen Konzept, README, Lehrkraftmaterial, Spiellogik, Build und Tests. Prüfe feste Nummern, Dateizahlen, Überschriften, Szenen, Speicherkennungen und Annahmen zur Reihenfolge. Übernimm geeignete technische Verfahren. Ersetze inhaltliche und strukturelle Abhängigkeiten durch die Regeln des neuen Spiels.
2. **Inhalte, Zustand und Darstellung trennen.** Verwende stabile IDs für Rätsel, Voraussetzungen, Szenen, Objekte und Lernziele. Definiere je Rätsel Freigaberegel, Material, Aktionen, Hilfen, Prüfverfahren und Zustandsänderung. Nutze dieselbe Freigabelogik für Oberfläche, Terminal, Fortschritt, Hilfe, Export und Erzeugung der Offlinepakete.
3. **Eine Quelle je Inhalt.** Leite sichtbare Aufträge und Hilfen für Web und Papier aus demselben Bestand ab. Erzeuge erst Materialien, dann Archive und Kontrollansichten, anschließend das Spiel. Pflege Änderungen an der Quelle. Erzeuge `dist/` neu und prüfe auf veraltete Dateien. Halte erwartete Ergebnisse in unabhängigen Tests fest.
4. **Technik begrenzen.** Nutze lokales HTML, CSS und JavaScript mit relativen Pfaden. Binde benötigte Schriftarten, Medien und Bibliotheken lokal ein. Stelle Eingaben und Dateiinhalte als Text dar. Führe keine Benutzereingaben als beliebigen Code, Shell-Befehl oder direkte Datenbankanweisung aus. Verwende für programmierbare Modelle einen begrenzten Interpreter oder einen kontrollierten Baukasten mit Schrittlimit.
5. **Speichern und Fortsetzen.** Trenne lokale Spielstände nach Spielkennung, Browserprofil und Anwendungspfad. Speichere versioniert aktives Rätsel, Versuchsstände, gelöste Aufgaben, Szenenposition, Bericht, Notizen und Einstellungen. Prüfe geladene Daten. Bewahre unbekannte Versionen bis zur bestätigten Löschung. Bei gesperrtem Speicher im Tab weiterspielen und auf Export vor dem Neuladen hinweisen. Erkläre den Wechsel von Teams am selben Gerät.
6. **Prüfung und Spoilerschutz.** Verwende für Konstruktionen regelbasierte Prüfungen und für feste Antworten, soweit sinnvoll, abgeleitete Prüfwerte. Liefere keine lesbare Lösungsliste aus. Lade spätere Abschnitte erst bei Bedarf. Eine statische Anwendung schützt vor versehentlichen Spoilern. Wer sämtliche Ressourcen untersucht, kann Antworten rekonstruieren. Plane für verbindliche Leistungsbewertungen eine gesonderte Prüfung.
7. **Auslieferung.** Erlaube im Webordner ausschließlich benötigte Ressourcen. Liefere Dateien bytegleich aus. Halte Lehrkraftmaterial, Archivpakete, Entwürfe, Tests und Lösungen außerhalb. Prüfe bei beauftragter Integration bestehende Pfade, Repository-Sichtbarkeit und automatische Veröffentlichungen. Erhalte bisherige Spiele und Links. Veröffentliche nur im vereinbarten Umfang.

## 16. Lehrkraftmaterial und Ausweichwege

Erstelle im vollständigen Spiel ein eigenständig nutzbares Lehrkraftpaket. Kennzeichne Lösungen und halte sie vom Spielbereich getrennt.

- **Schnellstart.** Nenne Vorbereitung, Geräte, benötigte Programme, Zeitplanung, Einstieg, Rollen, Differenzierung, Zwischenziele und Vorgehen bei Zeitnot. Gib eine vorlesbare Kurzfassung und die passenden Übergänge mit.
- **Lösungskarte.** Liefere je Rätsel Ziel, Fundstellen, beide Denkwege mit Zwischenwerten, Erfolgskriterium, zulässige Antworten, Fehlannahmen und eine Diagnosefrage. Beschreibe auch ungewöhnliche gültige Wege und die Reserve bei einem Werkzeugausfall.
- **Lernnachweis.** Ergänze Musterlösung oder Musterbericht und eine kurze Auswertungsaufgabe. Gib für offene Aufgaben konkrete Qualitätsmerkmale an, etwa „passende Entscheidung“, „Beleg aus dem Spiel“ und „plausible Begründung mit benannter Grenze“. Zeige eine tragfähige und eine unzureichende Begründung.
- **Methodenvergleich.** Lasse zwei Teams unterschiedliche Denkwege erklären. Frage, wo sich Zeit sparen ließ, welche Information unverzichtbar war und wie sich die Strategie bei einer veränderten Bedingung bewährt.
- **Datenschutz.** Verwende ausschließlich fiktive Spieldaten. Bevorzuge lokale Verarbeitung. Externe Dienste sind freiwillig und öffnen sich nur auf Anforderung. Keine privaten Bilder, Klarnamen, echten Zugangsdaten, personenbezogenen Protokolle oder automatische Übertragung von Teaminhalten.

### Spielbare Variante ohne Terminal und Internet

Ermittle die Etappen aus dem tatsächlichen Freischaltungsplan. Erstelle getrennte, eindeutig benannte ZIP-Pakete oder druckbare Umschläge je Freigabe und Wahlzweig. Das erste Paket enthält Einstieg, kurze Übung und ein freiwilliges Papierlogbuch. Jedes weitere enthält die neu verfügbaren Materialien, den Auftrag und einzeln abrufbare Hilfen. Frühere Materialien bleiben zugänglich.

Gib der Lehrkraft eine Tabelle mit **Bedingung, auszugebendem Paket, Prüfkriterium und Übergangstext**. Für Kapitel 9 wären R2 und R3 nach R1 gleichzeitig verfügbar. Nach beiden folgt die Wahl von R4a oder R4b. Jede der beiden Lösungen öffnet R5. Die Gesamtakte und die vollständige Druckreserve bleiben bei der Lehrkraft.

Ersetze interaktive Befehle durch lokal ausführbare oder manuelle Handlungen. Erhalte beide Denkwege. Prüfe bei Experimenten, ob Teams auch eigene Eingaben wählen können. Eine Lehrkraft kann anhand einer verdeckten Regel die Rolle der Maschine übernehmen. Eine vorgedruckte Liste mit der gesuchten Antwort wäre ungeeignet.

| Untersuchung | Werkzeugbeispiel | Reserve bei Ausfall |
|---|---|---|
| Protokoll und Tabellen | Terminal, Texteditor, Tabellenkalkulation | Ausdruck mit Zeilennummern und mehreren Kandidaten |
| Fotodaten | Lokale EXIF-Ansicht oder ExifTool | Metadaten aller Vergleichsbilder |
| Rohdaten und Dateigrenzen | Lokaler Hexeditor | Hexdump mit Adressen, getrennt auszugebender Anhang |
| Codierung, Zeichenfolgen, Prüfsummen | Lokale Decodierhilfe, für SHA-256 auch PowerShell `Get-FileHash` | Zwischenwerte oder Prüfsummen sämtlicher Kandidaten zum Abgleich |
| Bild und Ton | GIMP, Audacity | Kontrollbilder, beschriftetes Spektrogramm oder Messwerttabelle |
| Simulation und Robotik | Virtuelles Gerät, kontrollierter Interpreter | Befehls- und Zustandskarten, Rasterplan, verdeckte Reaktionsregel |
| Datenmodelle und Abfragen | Lokaler Abfrageeditor | Verknüpfbare Tabellenkarten mit mehreren plausiblen Treffern |
| Klassifikation und Automaten | Entscheidungsmodell, interaktives Zustandsdiagramm | Eingabekarten und getrennte Übergangstabelle für die Lehrkraft |

Entpacke und erprobe die Pakete ohne Internet. Prüfe jeden Zweig, die Ausgabe der Hilfen, die Zusammenführung und den vollständigen Schluss. Benenne benötigte lokale Programme und Einschränkungen einer reinen Druckfassung.

## 17. Didaktische und kreative Qualitätskontrolle

Prüfe die Auswahl einmal vor der technischen Umsetzung und erneut am fertigen Material. Dokumentiere konkrete Schwächen und ihre Korrektur im Konzept oder in `ToDo.md`. Nutze bei einem reinen Konzept die verfügbaren Beispieldaten.

| Prüffrage | Bei einem Mangel |
|---|---|
| Ist die entscheidende Einsicht informatisch und für die Zielgruppe erreichbar? | Vorwissen klären, eine Einführung ergänzen oder die Aufgabe ersetzen |
| Verlangt jedes Pflichtziel eine sichtbare Leistung auf jeder Route? | Fehlenden Nachweis in eine gemeinsame Aufgabe oder die Auswertung einbauen |
| Könnte das Rätsel ohne Bezug zur Spielwelt unverändert auf einem Arbeitsblatt stehen? | Auftrag, Daten oder Konsequenz aus einem konkreten Problem der Spielwelt entwickeln |
| Lassen sich zwei echte Denkwege jeweils vollständig durchführen? | Zweiten Zugang schaffen oder Rätsel neu entwerfen |
| Gibt es eine plausible richtige Antwort, die die Prüfung ablehnen würde? | Fachliche Bedingungen präzisieren und den Fall in die Tests aufnehmen |
| Ist die Lösung mit zulässigem Vorwissen und vorliegenden Informationen begründbar? | Fehlendes Indiz ergänzen, Annahmen offenlegen oder mehrere Resultate zulassen |
| Entdecken die Teams etwas selbst oder führen sie nur Anweisungen aus? | Methode in die Hilfen verlagern und eine sichtbare Spur anbieten |
| Gibt es Abwechslung in Denkhandlungen, Materialien, Rückmeldungen und Wirkung? | Ähnliche Aufgaben zusammenlegen oder durch eine andere Mechanik ersetzen |
| Funktionieren Finale und Auswertung auch ohne Zusatzaufgaben? | Benötigte Informationen auf allen Hauptwegen verfügbar machen |
| Passt der langsamere Hauptweg einschließlich Wechselzeiten ins Zeitbudget? | Leselast und Umwege kürzen, Vertiefung auslagern, dann neu erproben |

### Gegenprobe für ein Rätsel mit eindeutiger Antwort

Nutze dieses zweite Beispiel zur Kontrolle der Lösungsvielfalt. Bei einer Ausstellung soll ein Bild nur dann den Saal verlassen, wenn die Luftfeuchtigkeit **mehr als 60 % für mindestens zehn volle Minuten am Stück** beträgt. Das Protokoll erfasst jede Wertänderung. Ein Wert gilt bis zur nächsten Zeile desselben Geräts. Untersucht wird das Zeitfenster von 10:02 bis 10:16 Uhr.

Der Plan ordnet das Bild Saal B zu. Laut Geräteliste gehört S4 zu diesem Saal. Die Servicekarte bescheinigt S4 einen um drei Prozentpunkte zu hohen Messwert. S4 meldet um 10:02 Uhr 65 %, um 10:09 Uhr 62 % und um 10:16 Uhr 58 %. Ein anderer Sensor überschreitet die Grenze länger, gehört aber ins Foyer.

- **Weg A.** Korrigiere die Messwerte auf 62 %, 59 % und 55 %. Markiere die Zeitintervalle über 60 %. Nur das erste Intervall zählt. Es dauert sieben Minuten.
- **Weg B.** Übertrage die Grenze auf die Rohwerte. Bei S4 muss der Rohwert über 63 % liegen. Suche den ersten Zeitpunkt nach Beginn der Überschreitung, an dem der Rohwert wieder höchstens 63 % beträgt. Um 10:09 Uhr endet das Intervall.
- **Prüfung.** Beide Wege ergeben `S4 7 BLEIBT`. Ohne Korrektur erscheinen 14 Minuten plausibel. Teste zusätzlich exakt 60 %, exakt zehn Minuten oberhalb der Grenze und zwei kürzere, unterbrochene Überschreitungen.
- **Einsatz im Spiel.** Verteile Plan, Geräteliste, Wartung und Messreihe auf glaubwürdige Quellen. Ergänze Vergleichsfälle. Falls die Einordnung von Messdaten das Lernziel ist, kann die Lehrkraft nach dem Unterschied zwischen Prozent und Prozentpunkten fragen.

<a id="abnahme"></a>

## 18. Bauen, testen und abnehmen

### Reproduzierbarer Start

Lege für ein vollständiges Spiel die benötigten Skripte und Abhängigkeiten an. Dokumentiere die tatsächlich verwendeten Versionen und die Reihenfolge der Befehle in `README.md`. Die folgende Befehlsfolge ist ein Beispiel für ein Projekt mit npm und Python. Verwende nur Befehle, die im konkreten Projekt vorhanden sind. Unter Windows kann `py -3` den Aufruf `python3` ersetzen.

```sh
npm ci
python3 lehrkraft/erstellen.py
python3 lehrkraft/reserve.py
python3 lehrkraft/pruefen.py
npm run build
npm test
npm run test:browser
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Öffne beim lokalen Test `http://127.0.0.1:8000/` und beende den Server anschließend mit **Strg+C**. Prüfe zusätzlich einen verschachtelten URL-Pfad über HTTP. Falls ein Server erforderlich ist, beschreibe den Start ohne Internet und unterscheide ihn vom direkten Öffnen einer HTML-Datei.

### Teststrategie

1. **Rätsel einzeln lösen.** Nutze nur die zu diesem Zeitpunkt freigegebenen Spielmaterialien. Leite Weg A und Weg B unabhängig von der Spielfunktion her. Dokumentiere pro Weg Eingaben, Zwischenwerte, Ergebnis und benötigte Zeit. Kennzeichne simulierte oder geschätzte Zeiten getrennt von beobachteten Unterrichtszeiten.
2. **Antwortprüfung herausfordern.** Teste reguläre Lösungen, unerwartete gültige Lösungen, ungültige Randfälle, unvollständige Eingaben und Wiederholungen. Bei kleinen endlichen Eingaberäumen prüfe alle Kandidaten mit einer unabhängig hergeleiteten Erwartung. Bei größeren Räumen nutze Eigenschaften, Grenzwerte und gezielte Gegenbeispiele.
3. **Freischaltungen überprüfen.** Ermittle alle erreichbaren Kombinationen aus gelösten Aufgaben und relevanten Zuständen. Prüfe, dass jeder zulässige Hauptweg zum Abschluss gelangen kann, dass keine Pflichtziele fehlen und dass keine gesperrten Daten sichtbar sind. Teste überschaubare Reihenfolgen vollständig. Bei großen Abläufen fasse nachweislich gleichwertige Zustände zusammen und dokumentiere die Abdeckung.
4. **Im Browser durchspielen.** Teste jede Wahlroute, jede Zusammenführung, beide Reihenfolgen unabhängiger Paare und mindestens einen Verlauf mit freiwilligen Aufgaben. Prüfe auch das Weiterspielen nach Neuladen und nach einer zweiten gültigen Lösung. Im Beispiel aus Kapitel 9 ergeben sich vier kürzeste Hauptwege aus zwei Reihenfolgen und zwei Wahlzweigen.
5. **Ausfall und Offlinebetrieb testen.** Wiederhole die kritischen Schritte ohne Webzugriff, bei gesperrtem Speicher und mit den Ersatzmaterialien. Prüfe den Übergang von einer laufenden Sitzung zur Reserve.
6. **Korrigieren und nachprüfen.** Ergänze für jeden behobenen Fehler einen passenden Testfall. Baue erneut, prüfe die betroffene Stelle und wiederhole die zugehörigen vollständigen Wege.

### Abnahmeliste

Übernimm diese Liste in `ToDo.md`. Halte pro Punkt Status, Nachweis und offene Arbeit fest. Zulässige Statusangaben sind **bestanden**, **fehlgeschlagen**, **offen** und **entfällt mit Begründung**. Markiere nur tatsächlich durchgeführte, erfolgreiche Prüfungen als bestanden.

- [ ] **Lehrplan** · Geltende Fassung, Klassenstufe, Kurs, Vorwissen und beobachtbare Lernziele sind belegt. Alle Hauptwege decken die Pflichtziele ab.
- [ ] **Spielwelt** · Ereignisse, Figuren, Daten und Zustandsänderungen stimmen überein. Alle nötigen Informationen sind rechtzeitig verfügbar. Jede Route hat einen vollständigen Schluss.
- [ ] **Vielfalt** · Zwei eigenständige Denkwege je Rätsel sind geprüft. Alternative gültige Ansätze bleiben möglich. Der Wechsel der Mechaniken ist nachvollziehbar.
- [ ] **Hilfen** · Alle drei Stufen, der alternative Denkanstoß, Rückfragen und Werkzeugreserven funktionieren vor und nach einem Wechsel des aktiven Rätsels.
- [ ] **Antwortprüfung** · Gültige Varianten, Großschreibung, Leerzeichen, Umlaute, Einheiten, falsche Werte, fehlende oder vertauschte Teile und wiederholte Eingaben wurden kontextgerecht geprüft. Fehler und Hilfen lösen keine Freigabe aus.
- [ ] **Freischaltungen** · Pflicht-, Wahl- und Zusatzwege, gesperrte Pfade, zweite Erfolge und einmalige Übergänge wurden getestet. Tab, Hilfe, Status, Export und Szenen enthalten keine vorzeitigen Lösungen.
- [ ] **Sitzung** · Mit und ohne Notizen durchspielen. Nach einem Aufgabenwechsel, mitten in einer Szene, beim Schreiben und nach der Auflösung neu laden. Blockierten Speicher, unbekannte Version, Export, abgebrochenen und bestätigten Reset sowie Trennung von anderen Spielen prüfen.
- [ ] **Downloads** · Jeden echten Browserdownload mit der vorgesehenen Spielkopie vergleichen. Ausnahmen wie gekürzte Aufträge explizit dokumentieren. Alle ZIPs entpacken, Inhalte und Freigabegrenzen prüfen. Blockierte Tabs, fehlende Dateien und erneutes Laden testen.
- [ ] **Darstellung** · Start, Prolog, lange Aufträge, Fehlermeldungen, Editor und alle Abschlüsse visuell prüfen. Bei 1366 × 768, vergrößerter Schrift, schmaler Ansicht und reduziertem Bewegungseffekt allein per Tastatur bedienen. Druckseiten auf abgeschnittenen Inhalt prüfen.
- [ ] **Auslieferung** · Frischer Build ohne fremde Dateien, tote Links oder Reste eines Referenzspiels. Unterpfad, Skripte und Binärdaten funktionieren. Bestehende Spiele bleiben erreichbar. Lokalen Test und tatsächliche Veröffentlichung getrennt ausweisen.
- [ ] **Praxistest** · Durch die Lehrkraft unter einem regulären Schulprofil Dateiendungen, Rechte, Filter, Downloads, Werkzeugversionen, Projektion aus der letzten Reihe und Rückkehr ins Spiel prüfen. Drei bis fünf Teams beobachten. Pro Rätsel Dauer, verwendete Hilfe und Bedienhürden getrennt erfassen. Bei Zeitüberschreitung zuerst unnötige Werkzeugwechsel und Leselast reduzieren, dann erneut testen.
- [ ] **Offlinevariante** · Pakete und Übergänge stimmen mit dem Spiel überein. Ohne Internet und Terminal lässt sich jeder Hauptweg einschließlich Finale lösen.
- [ ] **Übergabe** · Frischer Start nach README, vollständige Lehrkraftunterlagen und Trennung der Ausgaben sind geprüft. Offene Vor-Ort-Tests sind gesondert ausgewiesen.

## 19. Übergabe an die Lehrkraft

Übergebe die tatsächlich erstellten Dateien und einen kurzen, eigenständig verständlichen Startweg. Halte die erste Nachricht und `patchnotes.md` spoilerfrei. Lege Lösungen ausschließlich in den dafür vorgesehenen internen Unterlagen ab.

1. Nenne Titel, Zielgruppe, zentrale Lernbereiche, Dauer, Teamgröße und besondere Voraussetzungen.
2. Verlinke die spielbare Ausgabe oder den Projektordner, die Startanleitung, das Konzept, das Lehrkraftpaket, die Offlinevariante und die Prüfliste entsprechend dem beauftragten Umfang.
3. Erkläre in wenigen Schritten, was die Lehrkraft vor der Stunde vorbereitet, was sie den Teams aushändigt und wie eine Sitzung fortgesetzt oder zurückgesetzt wird.
4. Fasse die wichtigsten Annahmen, die tatsächlich ausgeführten Prüfungen, bekannte Einschränkungen und ausstehende Praxistests zusammen. Unterscheide lokale Erprobung, Unterrichtstest und tatsächliche Veröffentlichung.

**Schlussprüfung für den Agenten.** Kann ein Team ohne Kenntnis der Musterlösung den ersten sinnvollen Schritt entdecken, für jedes Rätsel einen eigenen Zugang wählen und anschließend erklären, welche informatische Erkenntnis die Spielwelt verändert hat? Überarbeite jede Stelle, an der die Antwort unklar bleibt.
