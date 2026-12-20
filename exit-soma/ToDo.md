# SOMA · Überarbeitung von Sprache und Terminal

**Enthält Lösungen.** Die folgenden Fundstellen und Entwürfe beziehen sich auf die Ausgangsfassung vom 20.12.2026. Die umgesetzten Texte stehen in [inhalt.js](lehrkraft/inhalt.js), die Übergänge zum Vorlesen in [Karten.md](lehrkraft/Karten.md).

Die technische Prüfung umfasst beide Reihenfolgen, Unterbrechungen, den Offlinebetrieb, kleine Fenster, 200 % Zoom und den A4-Druck. Offen bleiben die Vorleseprobe mit verteilten Rollen und die Erprobung mit einer Klasse. Die Beobachtungsfragen stehen am Ende.

**Der wichtigste Eingriff ist eine Pause vor dem Ablegen.** Jona sieht rechts freies Wasser. Das Team hat diesen Film selbst geladen. Jetzt muss jemand am zweiten Pult Jona aufhalten können. Heute benennt schon die Bildunterschrift die Wiederholung, der Erzähltext erklärt sie noch einmal und Jona stellt die passende Rätselfrage. Danach schließt man ein Fenster. Hier sollte das Team selbst die letzte Kamerameldung im Terminal aufrufen und entscheiden, welchem Bild es traut.

## 1. Was künstlich klingt und warum

„KI-generiert“ beschreibt hier einen Leseeindruck. Aus dem Wortlaut lässt sich die Herkunft der Texte nicht bestimmen. Auffällig sind vor allem die vielen Erklärungen **nach** einer bereits verständlichen Beobachtung. Dazu kommen Ketten aus Kurzbezeichnungen mit Mittelpunkt, fast identisch gebaute Arbeitsaufträge und Figuren, die im richtigen Moment die nächste Unterrichtsfrage stellen.

Drei Stimmen reichen für die Fahrt.

- **Jona** sagt, was am Steuer fehlt, woran die Erinnerung hängt und was gleich passieren könnte. Jona darf sich irren, abbrechen und auch einmal schweigen.
- **Das Pult** liefert überprüfbare Angaben. „Bild 17 empfangen“ ist eine Meldung. „Vergleicht die Bildnummer mit dem letzten Halt“ ist ein Hinweis für die Lesehilfe.
- **Das Team** zieht den Schluss und löst die nächste Handlung aus. Fachbegriffe, Eingabeformate und Hilfen bleiben jederzeit erreichbar. Die Lehrkraft bekommt die Reflexionsfragen.

### P1 · Als Erstes streichen oder verschieben

Fundstellen in [src/app.js](src/app.js), [src/instruments.js](src/instruments.js) und [lehrkraft/pakete.py](lehrkraft/pakete.py).

| Erledigt | Stelle und heutiger Wortlaut | Änderung |
|---|---|---|
| [x] | Logbuch, `edit()` · „Teamkürzel · freiwillig, keine Namen“, darunter „Freiwilliger Eintrag“ | Beide Beschriftungen aus dem Schreibbereich nehmen. `log` öffnet direkt **„Bordbuch / Kamera“** mit dem Feld „Notiz“. Die Quelle wechselt mit der Aufgabe. Ein leeres Bordbuch hindert niemanden am Weiterspielen. |
| [x] | Logbuch · „Was habt ihr gesehen? Wo findet ihr die Stelle wieder?“ | Streichen. Beim Öffnen aus einem Befund die Quelle als Kopf einsetzen, etwa „Empfänger / Bild 18“. Den Inhalt schreibt das Team. Keine vorformulierte Deutung. |
| [x] | Logbuch · „Fertig“ und „Logbuch speichern“ | Der Text wird beim Tippen lokal gesichert. „Zurück“ und „Als Text herunterladen“ unterscheiden die Aktionen. Erst beim Export ein optionales Feld „Funkrufzeichen“ anbieten. Kleiner Hinweis „Leer lassen oder ein Kürzel erfinden. Keine echten Namen.“ Ein Download ohne Eingabe bleibt möglich. |
| [x] | Papier · „SOMA · Logbuch (freiwillig)“, „Teamkürzel ohne Namen“ | „Bordbuch der SOMA“ mit Platz für Quelle, Zeit oder Skizze. Die Freiwilligkeit und der Umgang mit Namen stehen einmal in der Handreichung. |
| [x] | Start, `hero()` · „Informatik · Exitgame“, „Klasse 7“, Teamgröße und Dauer | Aus dem Spielbild entfernen. Diese Angaben gehören auf die Projektseite. Auf dem Bildschirm steht „Forschungsschiff / Ersatzpult“. Die drei unbeschrifteten 76-Zeilen übernehmen den Einstieg. |
| [x] | Funkprobe mit Motorzeile und unabhängigem Lampenschalter | Ida prüft vor der Nachtwache die Deckkamera. Zwei Pixelbilder führen durch `solve`, `status`, `open 2`, `daten` und `quelle 1`. Die Meldung lässt sich vor `senden` ändern. `weiter` führt zum Wachwechsel oder zur laufenden Partie. |
| [x] | Kopf und Werkstatt · „3 von 6 gelöst“, „Jona ausblenden“, „Gelösten Stand anzeigen“ | Zahlenfortschritt klein in die Lesehilfe. Auf dem Pult stehen „Tiefe gehalten“, „Archiv geladen“ oder der tatsächliche Kanal. „Funk einklappen“ und „Erste Freigabe“ bezeichnen die beiden Funktionen. |
| [x] | `consoleBox()`, `print()` · Formatbeispiel über der Eingabe und als Platzhalter, dazu „Enter sendet · ↑ letzter Versuch · F2 Eingabe“ | Beispiel einmal in der Lesehilfe. Tasten beim ersten Start einmal erläutern, dann unter `help`. Die Eingabe bleibt frei. |
| [x] | `solve()` · „Gültige Lösung. Der erste Befund bleibt im Logbuch.“ | Bei einem erneuten Versuch genügt „Probelauf beendet. Gespeicherte Einstellung unverändert.“ Beim ersten Erfolg unmittelbar die Folge zeigen. |
| [x] | „Mission erfüllt · An Deck“, „SOMA ist frei!“, „Bilanz ansehen“ | Die Überschrift verrät das Ende vor dem ersten Ruck des Gitters. Zuerst durch das Tor fahren, dann das Boot an der Oberfläche zeigen. Als nächste Zeile genügt „Riffaufnahme verfügbar“. Auswertung erst auf Abruf. |

**Klare Sprache beibehalten** bei blockiertem Speicher, fehlenden Dateien, alten Spielständen, Export und Löschen. Ein echtes Speicherproblem darf niemand für einen Teil der Geschichte halten. Keine rätselhaften Fehlercodes oder fiktiven Funkstörungen dafür erfinden.

## 2. Den Tauchgang als zusammenhängende Geschichte erzählen

Quelle für Dialoge, Aufgaben, Bildtexte und Papierkarten ist [lehrkraft/inhalt.js](lehrkraft/inhalt.js). Die folgenden Ersatzzeilen lassen sich einzeln ausprobieren. Die kurzen Aufträge stehen rechts in der Lesehilfe. Im Terminal erscheinen Gespräch, Daten und Folgen der Eingabe.

### P1 · Zwei Fragen tragen die Geschichte

**Wie kriegen wir SOMA aus der Höhle?** Das ist der Auftrag, sobald die Wand fällt. **Was hat Ida in der Nacht gesehen?** Das ist der Grund, nach der Rettung noch am Bildschirm zu bleiben. Dazwischen liegt ein Irrtum, der Jona beinahe das Boot kostet. Ausgerechnet die schärfste Aufnahme zeigt den falschen Weg.

- [x] Die neuen Szenen an den Stellen erzählen, an denen sich die Lage ändert. Eine gelöste Aufgabe soll etwas sichtbar oder möglich machen, das dem Team bis dahin gefehlt hat. Die nächste Frage ergibt sich daraus. Die Entwürfe unten ersetzen die entsprechenden Kurzzeilen der Tabelle, wo sich beide überschneiden.
- [x] Am zweiten Pult bleibt die Erzählung dicht bei den Schülerinnen und Schülern. Sie sehen Jonas Hand, hören das Bordtelefon und lesen den Empfang. Was unter Wasser passiert, erfahren sie durch Kameras und Messwerte. Beim Lesen zwischen zwei Eingaben vergeht keine heimliche Spielzeit.
- [x] Drei Dinge wiederkehren lassen. **Der blaue Kreis** verbindet Ida mit dem Ende. **Der schiefe Pfosten** gibt Jona erst Sicherheit und hilft später bei der wirklichen Ausfahrt. **Die 76** wandert vom rätselhaften Empfang in zwei verschiedene Spalten. Jedes Wiedersehen verändert, was die Gruppe darüber weiß.

### P1 · Vor dem ersten Befehl

- [x] **Prolog, Bild 1.** Idas blauen Kreis, den kleinen Finger und Jonas trockene Bemerkung über den Punkt oben rechts behalten. „Jona nimmt den Finger weg. Der Punkt sitzt immer noch genau in der Mitte.“ streichen. Der Punkt kann im Standbild gar nicht weglaufen. Das Abheben des Fingers reicht als kleine Bewegung.
- [x] **Bild 2.** Den Stein auf der gelben Kufe behalten. Nach „Das Bild friert ein“ den Rest des Absatzes streichen. Die drei Empfangszeilen erscheinen direkt darunter. Die Gruppe entdeckt selbst, dass dreimal dasselbe eintrifft.
- [x] **Bild 3.** „An Bord ist niemand“ klingt auf dem bemannten Forschungsschiff mehrdeutig. „In SOMA sitzt zum Glück keiner.“ Die abgeriebene Tinte am Knick streichen. Sie wirkt wie ein Hinweis auf ein späteres Kartenrätsel, das es nicht gibt.

#### Noch vor dem Felssturz · Idas Bitte

- [x] Ida einmal selbst zu Wort kommen lassen. Bisher lernen wir sie fast nur aus Jonas Erzählung kennen. Wenn die Gruppe Ida schon beim Wachwechsel begegnet, versteht sie später, warum Jona ausgerechnet zum Telefon greift. Den bisherigen Rückblick „Ida hat mich heute Nacht um drei …“ dafür kürzen.

> Unter dem Forschungsschiff ist SOMA auf dem Heimweg vom Riff. Jona steuert das kleine gelbe Tauchboot von der Brücke aus. Der Platz am zweiten Pult wird gerade frei.
>
> Ida von der Nachtwache steckt schon mit einem Arm in der Jacke. Mit der freien Hand malt sie einen blauen Kreis auf den Monitor.
>
> „Du weißt schon, dass der da oben rechts auch leuchtet?“, sagt Jona.
>
> „Seit wir das Schiff haben. Der hier ist vorhin ein Stück gewandert.“
>
> Jona beugt sich vor. „Auf dem Foto?“
>
> „Gerade eben, als die Kamera noch lief. Dann war das Bild weg.“ Ida legt den Stift neben die Tastatur. „Wenn ihr den Film habt, weckt mich. Auch wenn ich gerade erst eingeschlafen bin.“

Am Pult bleibt nur das zuletzt vollständig übertragene Einzelbild. Den Unterschied zwischen Idas kurzer Livebeobachtung und der gespeicherten Vorschau durch die Zeile `Vorschau gespeichert · 1 Bild` klären. Der vollständige Film liegt auf SOMA. Offen bleibt, ob sich das Licht bewegt hat oder die Kamera.

#### Unmittelbar nach dem Stoß · Warum gerade wir?

- [x] Nach den drei Empfangszeilen die beiden Pulte in derselben Szene zeigen. Hier muss klar werden, wer das Boot steuert, warum Jona Hilfe benötigt und wo der zweite Ausgang liegt. Die folgende Passage ersetzt die lange Planbeschreibung in Bild 3.

> Jona lässt den Fahrhebel los. „Zum Glück sitzt da unten keiner drin.“ Das Steinchen liegt noch auf der Kufe. Dahinter steht jetzt eine Wand.
>
> „Ist das Bild bei euch auch eingefroren?“
>
> Auf eurem Pult springen die Zahlen weiter. Auf Jonas Bildschirm sind die Felder daneben leer.
>
> Jona dreht den Plan zu euch. „Hier sind wir.“ Ein Finger liegt auf dem kleinen gelben Boot. „Vorn ist zu. Hinten, bei den beiden Gittern, geht’s ins offene Wasser.“
>
> „Zum Drehen reicht der Platz nie.“ Jona lässt den Finger rückwärts über das Papier gleiten. „Ich kann sie seitlich versetzen. Aber wenn sie mir dabei absackt, hängen wir unten am Rahmen. Könnt ihr sehen, wie tief wir sind?“

Die Automatik braucht die richtige Messleitung, um SOMA auf einer Höhe zu halten. Erst jetzt erscheinen Fahrtenbuch und Messreihen. Dass SOMA unbemannt ist und Ida den Film erwartet, muss in beiden Einstiegen vorkommen.

- [x] **Direktstart, `short`.** Die sieben erklärenden Sätze durch das eingekreiste Bild und diese kurze Szene ersetzen. Sie muss auch ohne Prolog verständlich bleiben.

> Auf dem Forschungsschiff zieht Jona euch einen Stuhl ans Ersatzpult. Vor dem Bug von SOMA liegt nur noch Geröll.
>
> „Zum Drehen ist es zu eng. Wir müssen rückwärts durch die Messstation. In SOMA sitzt keiner. Aber der ganze Film von letzter Nacht ist noch da unten.“
>
> Jona tippt auf den blauen Kreis. „Ida von der Nachtwache sagt, der Punkt ist gewandert. Ich soll sie wecken, sobald wir den Film haben.“
>
> Auf Jonas Pult fehlen die Beschriftungen. Auf eurem laufen noch vier Messreihen. „Ich muss die Tiefe halten, sonst stoßen wir ans Gitter. Welche Leitung ist es?“

### P1 · Die sechs Entscheidungen

| Erledigt | Stelle und Problem | Vorschlag für die Szene | Auftrag in der Lesehilfe |
|---|---|---|---|
| [x] | **1 · Tiefe.** „Ich kann die Tiefe halten lassen, wenn ihr mir sagt …“ ist umständlich. Danach erläutern Jona und Pult beide den Erfolg. | „Beim zweiten Halt kam der Brocken runter. Jetzt fehlen mir die Beschriftungen. Auf welcher Leitung hab ich die Tiefe?“ Nach dem Ausblenden **erst** eine neue 76, **dann** Jona „Die Anzeige ist aus. Wo kommt die jetzt her?“ | „Welcher Kanal misst die Tiefe? Wie tief war SOMA beim zweiten Halt?“ |
| [x] | **2 · Kamera.** „Sucht … Lest … Gebt beides ein.“ beschreibt jeden Handgriff. „Die Kamera sitzt hinten“ wiederholt die eben entzifferte Kennung. | „Wenn ich näher ranzoome, seh ich zwei dickere Pfosten“ behalten. Nach der Antwort nur die Empfangszeile und den neuen Blickkegel zeigen. | „Welche Kamera und welche Spur gehören zum letzten Halt?“ |
| [x] | **3 · Archiv.** „Ladet die Karte, das Sonarbild und die schärfste Filmfassung …“ vermischt Auswahl, Rechnung und Eingabeformat. | „In der kleinen Aufnahme sieht das ganze Gitter aus wie ein grauer Fleck.“ Karte und Sonar als feste Posten im Laufwerk zeigen. Die Geschichte vom schiefen Pfosten und der Flut behalten. Sie erklärt, weshalb Jona dem vertrauten Bild traut. | „Welcher Film zeigt die meisten Details und passt noch auf das Laufwerk? Wie viel bleibt frei?“ |
| [x] | **4 · Bildvergleich.** Nach der Beinahefahrt wirkt „Wenn die Sonne hier reinscheint …“ wie eine nachgereichte Begründung für die CSS-Aufgabe. | „Ich hätte fast den alten Film genommen. Schreibt mir die laufende Kamera groß drüber. Ich will das beim Umschalten sofort sehen.“ Die Erkenntnis erst nach dem Abgleich aussprechen. | „Livebild als einzige Hauptüberschrift, Schrift orange. Archiv als weißer Absatz. Beide Flächen dunkel.“ |
| [x] | **5 · Leuchttafel.** „Auf der Rückseite vom Plan hat jemand die Lampen nachgezählt“ klingt wie eine eigens für die Lösung erfundene Notiz. | „Ich hab das Bild zweimal angefordert. Immer dieselben Löcher.“ Die Spaltensummen stehen als Prüfdaten auf dem Werftplan. Nach der Reparatur nur „Moment. Die Kennung steht hier zweimal.“ Die Gruppe liest die Tiefen selbst ab. | „Ergänzt die Lücken. Welche Kennung steht in Zeile 4? Gebt sie binär und in Hex an.“ |
| [x] | **6 · Lotsenfunk.** „Wenn ich hier am Hebel nach links drücke …“ lenkt früh auf eine Seite. Danach folgen drei Fragen und eine Liste. | „Ich seh gerade noch die Spitze vom Pfosten. Sagt mir vor dem Schub, wo er im Bild sein müsste.“ Nach der Kursvorschau wartet Jona auf die Freigabe. | „Welche Meldung gehört zu SOMA? Legt Bildseite, Hebelrichtung und Echo fest.“ |

### P1 · Nach der Tiefe eine echte Wahl erzählen

- [x] **Beim ersten Erfolg einen Moment der Erleichterung zulassen.** Die Gruppe hat das Boot zum ersten Mal selbst beeinflusst. Danach kehrt die 76 zurück. Wer die Tiefenkopie selbst ausblendet, sieht die neue Zeile sofort. Wer weitergeht, bekommt denselben Vergleich einmal im Verlauf.

> Die Linie auf dem Schreiber wird waagerecht. Jona nimmt die Hand vom Regler. Die Linie bleibt, wo sie ist.
>
> „Gut. Jetzt hält sie sich von allein.“
>
> Ihr blendet die Tiefenanzeige aus. Darunter rückt die letzte Zeile um eins nach oben.
>
> `EMPFANG    … 76`
>
> „Da ist sie schon wieder.“ Jona schiebt den Stuhl näher. „Wer schickt uns denn da was?“

- [x] **Vor der Wahl beide Wege begründen.** Jona braucht ein Bild von heute und eine Möglichkeit, sich im Sand zu orientieren. Die Erinnerung an die Messstation führt zum Archiv. Das Team entscheidet, welcher Spur es zuerst folgt.

> „Als wir letzten Sommer hier durch sind, konntest du jede Schraube an den Gittern zählen. Jetzt seh ich vor lauter Sand kaum die Pfosten.“
>
> Neben dem Empfänger blinkt eine Bildnummer. Jona zieht die Schublade unter dem Pult auf. Auf der Innenseite klebt ein Zettel mit den Daten der alten Messfahrten.

Im Terminal werden **„Letztes Bordbild lesen“** und **„Vergleichsfahrt suchen“** gleichzeitig erreichbar. Danach nur den noch fehlenden Übergang erzählen.

#### Wenn zuerst die Kamera entschlüsselt wird

> Für einen Augenblick reißt der Sand auf. Zwei Pfosten. Einer steht so schief, dass seine Spitze fast den Bildrand berührt. Dann ist wieder alles grau.
>
> „Den kenn ich.“ Jona fährt mit dem Finger die Liste an der Schublade hinunter. „August. Wir sind damals ganz dicht daran vorbeigefahren. Wenn wir die Aufnahme finden, weiß ich wieder, wo die Gitter anfangen.“

Jetzt führt der Weg ins Archiv. Das Team kennt die heutige Kameraspur, aber noch keinen freien Durchlass. Den Scherz mit den „zwei dickeren Pfosten“ höchstens vor der Entschlüsselung verwenden.

#### Wenn zuerst der Film geladen wird

> Auf dem Standbild vom 14. August lehnt der Pfosten schief im Wasser.
>
> „Eine halbe Stunde haben wir versucht, den gerade zu kriegen. Dann kam die Flut.“ Jona grinst. „Von welcher Seite gucken wir heute eigentlich drauf?“
>
> Im Empfänger liegen drei Pakete. Zwei tragen die Nummer des letzten Halts.

Jetzt braucht die Gruppe die Quelle und die Spur des Bordbilds. Das Archiv bleibt beim engen Ausschnitt der Pfosten stehen. Die offene Seite kommt erst beim Abspielen ins Bild. Wenn der Film als Zweites geladen wird, genügt die Erinnerung an die Flut. Die Frage nach der Blickrichtung entfällt dann.

#### Im Archiv selbst · Was auf dem Spiel steht

- [x] Beim Öffnen des Laufwerks kurz die Nachtaufnahme zeigen. Das erklärt den knappen Platz und erinnert an Ida, bevor die Gruppe mit Einheiten rechnet. Den schreibgeschützten Film im Verzeichnis belassen. Keine scheinbare Löschoption anbieten.

> Ganz oben steht `RIFF / Nachtwache / Aufnahme vollständig`. Daneben ein kleines Schloss.
>
> „Sie hat also weitergefilmt.“ Jona atmet aus. „Wenigstens das.“
>
> Von der alten Messfahrt gibt es vier Fassungen. In der kleinsten verschwimmen die Gitterstäbe zu einem einzigen grauen Fleck.

„Aufnahme vollständig“ bedeutet, dass die Kamera bis zum Ende aufgezeichnet hat. Ob der Lichtpunkt auf dem Film zu erkennen ist, weiß noch niemand. Die Vergleichsfahrt aus dem Schiffsarchiv muss zusammen mit Karte und Sonar auf SOMAs Arbeitslaufwerk passen, damit das Ersatzpult die Bilder nebeneinander anzeigen kann.

### P1 · Den Moment zwischen Archiv und Livebild ausspielen

- [x] In `comparison` den einleitenden Absatz kürzen. Beide Bilder mit ihren tatsächlichen Kennungen direkt unter die letzte Eingabe setzen. Die Textalternative beschreibt dieselben Beobachtungen. Keine der Kennungen vor der Zuordnung als „live“ markieren.
- [x] Die Bildunterschrift „Eine helle Wolke zieht immer wieder denselben Bogen“ nimmt die zweite Beobachtung vorweg. Erst „Eine helle Wolke vor dem rechten Pfosten“, beim zweiten Bild „Die Wolke ist wieder am selben Pfosten.“ Die beiden Zustände müssen auch ohne Animation lesbar sein.
- [x] „Moment. Welches davon läuft gerade in der Schleife?“ streichen. Lieber Jona mitten im Satz abbrechen lassen. Die Gruppe kann jetzt den Empfänger und das Archiv zurückholen. Keine Zeitgrenze, kein automatisches Ablegen.
- [x] Die Szene genau einmal nach beiden Funden ausgeben. Bei **Kamera zuerst** gibt es zunächst nur den neuen Blickwinkel. Bei **Archiv zuerst** sieht man zunächst nur das datierte Standbild. Nach einem Neuladen an der offenen Stelle fortsetzen.

**Beispiel für den Verlauf.** Die Befehle mit `>` sind Eingaben des Teams. Die Archiv- und Empfangszeilen stammen aus bereits freigegebenen Quellen.

```text
MONITOR   HECK FB                    HECK SW
          Rechts ist Wasser frei.    Sand zwischen den Pfosten.
          Eine Wolke zieht vorbei.

JONA      Genau wie damals. Rechts zwischen den …

          Die Wolke zieht noch einmal am selben Pfosten vorbei.

JONA      Wartet.

soma:/pult> quelle 2
EMPFANG   Bild 18     Bord           HECK SW

soma:/pult> quelle 3
ARCHIV    14. August, Vorjahr        HECK FB

          Jona zieht die Hand vom Hebel.

JONA      Das war letzten Sommer. Ich wär da jetzt reingefahren.
          Schreibt mir die laufende Kamera groß drüber.
```

Die Quellennamen dürfen auch angeklickt werden. Allein das Öffnen beider Quellen bestätigt noch keine Zuordnung. Die letzten drei Zeilen erst zeigen, wenn das Team die richtige Spur als Livebild markiert hat. Als Markierung genügt die erste eindeutige Wahl der Hauptüberschrift im Entwurf. Wer direkt die fertige Antwort sendet, hört nur „Das war letzten Sommer. Ich wär da jetzt reingefahren.“ Der Archivbeleg braucht nach dem Zusammenführen zusätzlich die Spur. Der heutige Eintrag `success.fact` von Station 3 nennt nur Film und Restplatz.

### P1 · Von der Überschrift bis zum Tor

#### Nach dem Anwenden · Die erste Folge der Reparatur

- [x] **Die neue Überschrift im Einsatz zeigen.** Solange nur beide Bilder nebeneinanderstehen, wirkt HTML und CSS wie ein eingeschobener Schulauftrag. Jona wechselt jetzt tatsächlich die Ansicht. Die vom Team eingerichtete Kennung wandert mit. Im vergrößerten Livebild findet die Gruppe etwas, das im alten Film fehlt.

> Jona vertauscht die beiden Bilder. Die große Überschrift wandert mit. Darunter wirbelt immer noch Sand.
>
> „Gut, dass ich euch gefragt hab.“
>
> Im Sand blitzt etwas auf. Für einen Augenblick sieht es aus wie der Punkt in Idas Kreis. Dann taucht direkt daneben eine ganze Reihe Lichter auf. Sie stehen schnurgerade.
>
> „Geht mal näher ran.“

Das Pult vergrößert den Ausschnitt. Die Fragezeichen erscheinen erst in der empfangenen Bildkopie. Der zweite Ladeversuch zeigt dieselben Lücken. Den Unterschied zwischen den geordneten Lampen der Boje und dem später verzweigten Licht am Riff im Bild erkennbar machen.

#### Vor dem Raster · Warum ausgerechnet die vierte Zeile?

- [x] **Die Funktion der Boje vor der Rechnung klären.** Im Kartenrand ist die Tafel einer Lotsenboje abgebildet. Eine Klammer neben Zeile 4 trägt die Aufschrift „Kennung“. Daneben stehen Spiegelachse und Spaltensummen. Die Gruppe braucht die Kennung, um aus den gespeicherten Meldungen die richtige herauszusuchen.

> „Diese Tafeln hängen vor den Gittern“, sagt Jona. „Die Station misst, wo noch ein Boot durchpasst. Wenn wir wissen, vor welcher Boje wir stehen, kriegen wir vielleicht raus, was hinter dem Sand los ist.“

Die Meldungen selbst bleiben bis zur vollständigen Rekonstruktion geschlossen. Die Boje sendet längst. Mit der Reparatur kann das Team ihre Adresse lesen.

#### Nach dem Raster · Der erste Fund wird wieder wichtig

- [x] Erst die gefundene Kennung eintragen, dann den Plan von der Seite zeigen. Wer den Tiefentest am Anfang für erledigt hielt, braucht seinen Befund jetzt wieder. Das Pult markiert keine Meldung vorab.

> Jona setzt die Bleistiftspitze neben die Kennung. Dann wandert sie auf dem Plan ein Stück nach oben.
>
> „Moment. Die steht hier zweimal.“
>
> Zwei Bojen hängen übereinander. Zwischen ihnen liegen vier Meter. Vor der oberen kann das Wasser frei sein, während unten schon Geröll vor dem Gitter liegt.

Jetzt erscheinen die vier vollständigen Meldungen. Beim Markieren einer Zeile steht das alte Empfangsfenster wieder direkt daneben. Ein schmaler Rahmen verbindet es mit der **letzten Spalte der gewählten Zeile**, auch bei falscher Auswahl. So kann die Gruppe selbst entdecken, warum das kleine Fenster weiter 76 schrieb, als die Tiefenanzeige dunkel war.

#### Vor dem Senden · Jona wartet auf euch

- [x] **Die Blickrichtung als Handlung zeigen.** Jona richtet einen Bleistift auf dem Plan wie das Boot aus, die Spitze zum Bug. Die Gruppe trägt ihren Schub ein. Gleichzeitig zeigt die Heckkamera zum Meer. Die Richtung der richtigen Fahrt bleibt offen.

> „Mein Hebel geht nach dem Bug. Ihr guckt hinten raus.“ Jona legt den Finger an die Seite des Bleistifts. „Wenn ich jetzt schiebe, an welchem Pfosten kommen wir dann vorbei?“

- [x] **Dem Echo einen sichtbaren Zweck geben.** Im Bauplan sitzt der Empfänger auf der Meerseite der durchsichtigen Lampenleiste. Die acht Lampen gehören zum jeweiligen Tor. Das Schutzgitter bleibt unten, bis SOMA dem Empfänger sein eigenes Muster so zurückmeldet, wie es von draußen aussieht. Die Werftprobe mit vier Lampen reicht als Beispiel.
- [x] **Den Entschluss beim Team lassen.** In der Kursvorschau stehen die selbst gewählte Adresse, der Schubpfeil und das Echo. Darunter nur eine Zeile von Jona. „Ich hab die Hand am Hebel. Gebt mir ein Zeichen.“ Es folgt eine leere Eingabezeile. Wer den Kurs ändert, bleibt vor dem Gitter. Bei einem Fehlversuch bleibt die Tiefenhaltung an. Keine erfundene Kollision, kein Countdown.

### P2 · Fehler und Schluss

- [x] In [src/game.js](src/game.js) die wiederkehrenden „Prüft …“, „Vergleicht …“ und Gegenfragen aus den Fehlermeldungen in die vier abrufbaren Hilfen verschieben. Ein Fehlversuch liefert zuerst eine neue Beobachtung. Einen Grund nur nennen, wenn er zum konkreten Versuch passt.

| Versuch | Kurze Ausgabe am Pult |
|---|---|
| Nur `C` | „Die Tiefe fehlt.“ |
| `D 76` | „Kanal D bleibt beim ersten Schub auf 72.“ |
| `HECK FB` | „Die Spur gehört zu Bild 17.“ |
| `A 100 MB` | „Die Datei passt. Die Gitterstäbe sind noch unscharf.“ |
| CSS färbt beide Texte | „Die Regel trifft beide Beschriftungen.“ Die Treffer im Code markieren. |
| Bits und Hexwert widersprechen sich | „Bitfolge und Hexwert ergeben verschiedene Zahlen.“ |
| Mehrere Abweichungen beim Kurs | „Keine Freigabe. SOMA hält die Position.“ Den eigenen Kurs und die gewählte Meldung stehen lassen. |

- [x] **Rückkehr.** Den Tang an der Strebe, das kurze „Und jetzt rückwärts“ und die gelbe Nase an der Oberfläche behalten. Der erste helle Punkt muss in allen drei Riffbildern am selben Ort bleiben. In `captions.riff3` „Der defekte Bildpunkt oben rechts bleibt stehen“ durch „Der einzelne Punkt oben rechts bleibt stehen“ ersetzen. Die Deutung gehört der Gruppe.

#### Erst nach der richtigen Freigabe · Was rechts wirklich lag

- [x] Beim Ausfahren ein letztes Mal den schiefen Pfosten zeigen. Hier fehlt bisher der Beweis, welche Folgen die Fahrt nach dem Archivbild gehabt hätte. Erst jetzt darf sich der Sand auf der anderen Seite lichten. Die Szene ersetzt den Anfang bis einschließlich „Dann wird das Wasser hell“ in `ending.rescue`.

> Das linke Gitter ruckt. Ein Büschel Tang hängt an der untersten Strebe und fährt mit nach oben.
>
> „Ein Stück nach rechts“, sagt Jona. „Und jetzt rückwärts.“
>
> Der schiefe Pfosten gleitet am Rand des Heckbilds vorbei. Dicht neben ihm reißt der Sand auf. Dort, wo im Sommer das Wasser frei war, steckt ein kantiger Felsblock zwischen den Streben.
>
> Jona sieht noch hin, als der Tang schon den ganzen Bildschirm füllt.
>
> Dann wird das Wasser hell.

Für diesen Blick den Ausschnitt noch **vor** der Durchfahrt zeigen, solange die Heckkamera beide Gitter erfassen kann. Der Felsblock ist nur auf SOMAs Höhe zu sehen. Danach wechseln Bild und Text an Deck. Die Fahrt gilt beim Auftauchen als geschafft.

#### An Deck · Idas zweites Bild

- [x] **Die offene Frage aus der ersten Szene einlösen.** Bevor die Aufnahme läuft, liegt derselbe Stift noch neben der Tastatur. Die Gruppe öffnet den Film selbst. Die ersten beiden Bilder einzeln weiterblättern. Erst das dritte zeigt das ganze Riff.

> Eine halbe Stunde später hängt SOMA im Kran. Jona zieht den Stuhl heran, auf dem ihr vorhin gesessen habt. Der blaue Stift rollt über den Tisch. Jona fängt ihn auf, ohne hinzusehen.
>
> Im ersten Bild sitzt das Licht genau in Idas Kreis.
>
> Im zweiten leuchtet es ein Stück weiter rechts.
>
> „Sie hatte recht.“ Jona beugt sich vor. „Wartet mal. Der erste ist ja auch noch da.“

In der [aktuellen Grafik](design/meer.js) leuchten im zweiten Bild bereits drei Punkte. Für die kurze Täuschung zunächst nur die beiden benachbarten Punkte zeigen. Den dritten erst mit der Verzweigung aufleuchten lassen. Bildtext und Druckkarte entsprechend anpassen. Ida hat im kurzen Livebild eine Bewegung vermutet. Im Film sieht die Gruppe, wie ein Licht nach dem anderen angeht. Erst jetzt läuft die blaue Linie über den Fels. Der einzelne Punkt oben rechts bleibt stehen.

- [x] Das Telefonat aus `ending.frames` an Idas Bitte vom Anfang anschließen. Ida bekommt die erste Zeile am anderen Ende. „Habt ihr den Film?“ Jona schaut auf den Stift in der Hand. „Ja. Und deinen Stift hab ich auch.“ Kurze Pause. „Wozu brauchst du den?“

- [x] **Letzte Zeile.** „Ich muss den Kreis größer machen.“ stehen lassen. Keine Erfolgsmeldung, Moral oder Frage direkt dahinter. „Ida möchte wissen, warum Jona nach rechts gesteuert hat. Zeigt ihr zwei Stellen …“ klingt nach einem Arbeitsblatt und gibt Ida einen unvermittelten Rollenwechsel. Den Auftrag allein in die Nachbesprechung der [Handreichung](lehrkraft/README.md) übernehmen. `bericht` bleibt ein optionaler Eintrag.

## 3. Das Terminal zur Hauptansicht machen

### Wo SOMA heute Fläche und Zusammenhang verliert

In [src/app.js](src/app.js) erzeugt `workspace()` Stationsleiste, Funde, Szene, Frage, Werkzeuge, zwei Spalten und darunter `consoleBox()`. `message()` merkt sich bis zu 40 Meldungen pro Aufgabe. `print()` zeigt davon nur die letzte. Der Rest steckt hinter „Verlauf“ in umgekehrter Reihenfolge. Eine erfolgreiche Antwort kann in `.confirmed`, im Status und nochmals in `pair()` auftauchen. Ausgerechnet beim Bildvergleich verschwindet das Pult hinter einem Dialog.

LUMAs `index.html` in `../exit-luma/src/` trennt den scrollbaren Verlauf `#scroll` mit `#history`, die darunterliegende Eingabe `#commandLine` und die Lesehilfe `#rail`. Das Stylesheet `style.css` teilt den Platz ungefähr 2 zu 1. LUMAs `app.js` hängt Befehle und Ausgaben chronologisch an und zeigt an, wenn unten noch Text folgt. Für SOMA diese Anordnung und das Leseverhalten übernehmen. Die Befehle bleiben die eines Schiffspults. Niemand muss erst eine Ordnerstruktur lernen.

### P1 · Zielbild bei 1366 × 768

```text
SOMA   Forschungsschiff / Ersatzpult                       Verbindung steht
───────────────────────────────────────────────────────────────────────────
 BORDTERMINAL                                    │ LESEHILFE
                                                 │
 soma:/tiefe> C 76 m                             │ Zweiter Halt
 TIEFENHALTUNG    76 m                           │ Kanal und Tiefe ermittelt
                                                 │
 soma:/tiefe> anzeigen aus                       │ Quellen
 TIEFENKOPIE      aus                            │ Bordschreiber   Bild 18
 EMPFANG          … 76                           │ Lageplan
                                                 │
 JONA   Die Anzeige ist aus.                     │ Weiter
        Wo kommt die jetzt her?                  │ Kamera prüfen
                                                 │ Kartenarchiv öffnen
                                                 │
 soma:/tiefe> _                                  │ Hinweise   Begriffe
───────────────────────────────────────────────────────────────────────────
```

- [x] **Größe.** Links etwa zwei Drittel der Breite. Ziel bei normaler Schrift mindestens 800 × 500 CSS-Pixel für den Verlauf allein. Der Prompt sitzt direkt darunter und bleibt beim Lesen erreichbar. Nur eine schmale Kopfzeile. Titelgrafik zum Start behalten, unterwegs keine zweite Navigationszeile über dem Terminal.
- [x] **Lesehilfe.** Rechts höchstens eine aktuelle Frage, die benötigten Belege und wenige passende Aktionen. Funde über ihre Quelle öffnen. Kamera und Kartenarchiv nach dem Tiefentest gleichrangig anbieten. Noch gesperrte Aufgaben und Nummernleisten weglassen.
- [x] **Verlauf.** Eingabe, Antwort und nächste Beobachtung von oben nach unten anhängen. Zur ersten neuen Zeile scrollen. Wer weiter oben liest, behält die Position und sieht „Neue Meldung ↓“. Lange Tabellen dürfen den Anfang eines Funkspruchs nicht aus dem Blick schieben.
- [x] **Ein Eingabefeld.** Direkte Antworten und `solve` erhalten. „Befehl“ als eigenes Fenster streichen. Bekannte Befehle direkt ausführen. Für einen halbfertigen Versuch z. B. mit `/` am selben Prompt kurz auf Befehl umschalten. Esc oder das Ende von `hint 1` bringt Text, Cursor und Fokus zurück. ↑ und ↓ blättern bis zum eigenen Entwurf. Keine doppelte Bestätigung durch gehaltenes Enter.
- [x] **Bedienung.** Klick und Tastatur lösen dieselbe Aktion aus. Nach einem Klick etwa `quelle 2` im Verlauf zeigen, damit die Gruppe die Schreibweise nebenbei kennenlernt. SOMAs F2 zur Eingabe beibehalten, Esc aus Lesehilfe und Editor zurück zum Prompt. In LUMA hat F2 eine andere Funktion. Beide Hilfetexte sorgfältig auseinanderhalten.
- [x] **Kleine Fenster.** Bei 390 × 844 und 200 % Zoom den Verlauf über die volle Breite führen. Lesehilfe direkt im Seitenfluss ein- und ausklappen. Der letzte Versuch bleibt erhalten. Keine schwebende Konsole über der Bildschirmtastatur. Nur breite Tabellen dürfen horizontal scrollen.

### P1 · Alle Pop-ups ersetzen

In [src/index.html](src/index.html) das Element `#modal` und in [src/app.js](src/app.js) schließlich `dialog()`, `showModal()` und die zugehörige Fokusverwaltung entfernen. Auch für Fehlversuche, Einstellungen und Rücksetzen keine Ersatzfenster einführen.

| Erledigt | Heutiger Aufruf | Ziel im Terminal oder in der Lesehilfe |
|---|---|---|
| [x] | `prolog()`, `compare()`, `pair()` | Bild und kurze Textabschnitte im Verlauf. Lange Szenen mit „Weiterlesen“ fortsetzen. Ausblenden der Tiefenkopie erzeugt eine neue Empfangszeile. Beim Überspringen beide Zustände einmal untereinander zeigen. |
| [x] | „Verlauf“, `status`, `source()`, `solvedView()` | Chronologisch zurückscrollen. `status` listet Funde, `quelle 2` zeigt den Beleg. Die erste Freigabe bleibt als eigener Eintrag abrufbar, auch nach späteren Versuchen. |
| [x] | `hint()`, `terms()`, `help()`, ASCII, Hex, Bauplan | Rechts aufklappen. Die Frage bleibt oben. Eine Tafel kann beim Tippen offen bleiben. Alle vier Hilfen einzeln erreichbar lassen. |
| [x] | `commandLine()` | Entfällt. Ein Prompt verarbeitet Eingaben und Befehle. |
| [x] | `edit()` für Logbuch und Bericht | Editor im Terminal wie bei LUMAs `#editor`. Enter erzeugt einen Absatz. „Zurück“ stellt den Versuch wieder her. Private Notizen nie automatisch im öffentlichen Verlauf ausgeben. |
| [x] | `reviewCourse()` | Gewählte Zeile, eigener Pfeil, Zeichen und Echo zusammen im Verlauf zeigen. `ändern` bringt den Entwurf zurück. Erst `senden` oder „An Jona senden“ prüft den vollständigen Kurs. |
| [x] | `settings()`, `resetDialog()` | Ansicht in der Lesehilfe. Nach `reset` Konsequenzen und Export am Prompt anbieten. Nur die exakte Eingabe `RESET JA` im Bestätigungszustand löscht. Esc bricht ab. |
| [x] | `hero(false)`, `film()`, `balance()` | Die Rettung, die drei blätterbaren Bilder und das Telefonat im selben Verlauf fortführen. Die Bilanz bleibt über `bilanz` erreichbar. Der Erfolg zählt schon beim Auftauchen. |

### P1 · Was sich pro Rätsel im Terminal tun lässt

Einträge mit **neu** sind Vorschläge. Bestehende Antworten bleiben gültig. Befehle sind Abkürzungen und werden auch als anklickbare Aktionen angeboten.

| Aufgabe | Eingabe oder Handlung | Was im Verlauf bleibt |
|---|---|---|
| Tiefe | `daten`, direkte Antwort, **neu** `anzeigen aus` und `anzeigen an` | Bordschreiber mit echten Spaltenköpfen. Die Tiefenkopie erlischt, die Empfangszeilen laufen weiter. |
| Kamera | `open 2`, `ascii`, Kennung eingeben | Test- und Bordpaket, bestätigtes Bild mit Spur. Die Zeichentafel bleibt daneben. |
| Kartenarchiv | `open 3`, **neu** `vorschau D`, Antwort mit Restgröße | Speicherbalken als veränderbare Vorschau. Erst nach Freigabe Datum und Standbild. |
| Bildvergleich | `quelle 2`, `quelle 3`, `open 4`, sechs Wörter oder Auswahllisten | Beide Bilder und die Wirkung des HTML/CSS-Entwurfs im aktuellen Abschnitt. Beim Anwenden die bestätigte Ansicht festhalten. |
| Leuchttafel | `open 5`, `hex`, Bits und Hexwert oder Raster | Nur Lücken sind veränderbar. Text und Raster benutzen denselben Entwurf. Bei jeder Taste die Vorschau aktualisieren, keinen neuen Verlaufseintrag erzeugen. |
| Lotsenfunk | `open 6`, **neu** `boje 2D 76` oder Zeile markieren, Kurs eingeben, **neu** `ändern` oder `senden` | Die Adresse füllt keine Antworten aus. Der Kurs bleibt bis zum Senden bearbeitbar. Bei einem Fehler bleiben Meldung und eigener Pfeil zum Vergleich sichtbar. |

Die Werkstätten aus [src/instruments.js](src/instruments.js) bleiben als bedienbare Elemente im jüngsten Terminalabschnitt erhalten. Frühere Versuche werden zu kompakten, unveränderlichen Zeilen. Eine lange Liste alter Auswahlfelder würde den Tastaturweg bei jedem Versuch verlängern.

## 4. Umsetzung und Abnahme

- [x] Einstieg, Tiefenvergleich und freie Wahl zwischen Kamera und Archiv ohne Dialog durchspielen.
- [ ] Im Unterricht prüfen, ob ein Team die Herkunft der neuen 76 von selbst hinterfragt.
- [x] **Zustand trennen.** In [src/game.js](src/game.js) aktuellen Entwurf, bestätigte Funde, ungelesene Szene und ausstehende Bestätigung getrennt halten. In [src/app.js](src/app.js) die sichtbaren Zeilen daraus aufbauen. Beim Wiederöffnen zunächst „Weiterspielen“ anbieten. Keine alten Notizen, verworfenen Befehle oder fremden Eingaben vor der Auswahl zeigen. `clear` leert nur die Anzeige.
- [x] **Texte gemeinsam pflegen.** Dialog, Geräteausgabe und kurze Frage in [lehrkraft/inhalt.js](lehrkraft/inhalt.js) getrennt ablegen. [Papierfassung](lehrkraft/pakete.py), Hilfen, Karten, Anleitung und Export danach abgleichen. Auch auf Papier die zweite Wolke erst nach der ersten Beobachtung zeigen. Generierte Dateien beim späteren Umbau über den Build erneuern.
- [x] **Browserprüfung anpassen.** In [tests/browser.js](tests/browser.js) die bisherigen Erwartungen an offene Dialoge durch Prüfungen des sichtbaren Verlaufs ersetzen. Während beider Spielwege darf kein Dialog, Overlay oder neues Fenster erscheinen. Bei 1366 × 768 die tatsächlichen Maße des Verlaufs, den Prompt und den Zugang zu den Belegen prüfen.
- [x] **Unterbrechungen testen.** Mit `C 7` beginnen, Hilfe aufrufen und weitertippen. In beiden Werkstätten zwischen Text und Vorschau wechseln. Nach jeweils nur einer Parallelaufgabe, mitten im Bildvergleich, im Logbuch und vor dem Senden neu laden. Kein Dialog wiederholt sich, kein Kurs wird automatisch gesendet. Abbruch beim Löschen und Export unverändert prüfen.
- [ ] **Vorleseprobe.** Eine Person liest Jona, eine zweite Ida und die Erzählpassagen. Die Meldungen bleiben auf dem Bildschirm. Jede Zeile streichen, die dieselbe Beobachtung lediglich wiederholt. Dann ohne Bilder und ohne Farberkennung prüfen, ob alle nötigen Angaben erhalten sind. Mit einer Gruppe aus Klasse 7 testen, ob sie am Hebel von selbst den Empfänger mit dem Archiv vergleicht.

### Woran wir merken, dass die Geschichte trägt

- [ ] **Beim ersten Halt** die Gruppe auf dem Plan zeigen lassen, wo sie selbst sitzt, wo das Boot feststeckt und weshalb Jona erst die Tiefe sichern will. Auch beim Direktstart muss klar sein, was mit dem Film verloren ginge.
- [ ] **Nach nur einem der beiden Bilder** über beide Spielwege hinweg beobachten, ob die Gruppe von sich aus die fehlende Quelle sucht. „Was fehlt euch noch, bevor ihr losfahren könnt?“ genügt als Nachfrage.
- [ ] **Am Hebel** beobachten, wer die Fahrt stoppen möchte und welchen Beleg die Person dafür nennt. Nach der Ausfahrt nach dem Felsblock fragen. Warum hätte ausgerechnet die schärfste Aufnahme das Boot in Gefahr gebracht?
- [ ] **Nach dem Telefonat** ein Team die Fahrt aus Idas Sicht nacherzählen lassen. Was hat sie vor dem Schlafengehen gesehen? Was wissen wir erst, seit SOMA wieder an Deck ist? Wenn nur die sechs Lösungen im Gedächtnis bleiben, die Übergänge vor dem nächsten Durchgang überarbeiten.
