export const archive = [
  {
    "folder": "tutorial",
    "title": "Verbindungstest",
    "files": [
      {
        "name": "tutorial.txt",
        "url": "daten/01.bin",
        "bytes": 17,
        "text": "Verbindung steht\n"
      }
    ],
    "hints": [
      "Was meldet die Verbindung?",
      "Lest die Datei mit cat tutorial.txt."
    ]
  },
  {
    "folder": "~",
    "files": [
      {
        "name": "einsatz.log",
        "url": "daten/03.bin",
        "bytes": 814,
        "text": "STADTWERKE FALKENBRÜCK   •   LEITSTELLE WEST\n12.11.2026    Ortszeit    Frühschicht / Auszug\n08:15:00 INFO SCHICHTUEBERGABE OK\n08:15:10 INFO ARCHIV BEREIT\n08:15:13 INFO WETTER NEBEL\n08:15:21 INFO BRUECKE LICHT AN\n08:15:41 INFO WARTUNG BEGINN\n08:16:02 INFO SCHRANKE AUF\n08:16:12 INFO VERBINDUNG OK\n08:16:25 INFO ZEITABGLEICH OK\n08:16:34 INFO FUNKKANAL FREI\n08:16:40 INFO WARTUNG ENDE\n08:16:41 INFO FOTO ABGELEGT\n08:16:48 INFO SCHRANKE ZU\n08:16:54 WARN LASTGRENZE\n08:16:54 INFO FUNK EINGANG 01\n08:16:54 INFO FUNK EINGANG 02\n08:16:57 INFO RESERVE GEPRUEFT\n08:17:01 INFO LEITSTELLE QUITTUNG AUSSTEHEND\n08:17:03 INFO LICHT AUS\n08:17:04 WARN VERBINDUNG INSTABIL\n08:17:05 INFO ERSATZPLATZ BEREIT\n08:17:06 INFO TEXTFENSTER AKTIV\n08:17:07 INFO LUMA OFFLINE\n08:17:08 INFO SICHERUNG BEGINN\n08:17:12 INFO ERSATZPLATZ AKTIV\n"
      },
      {
        "name": "auftrag.txt",
        "url": "daten/02.bin",
        "bytes": 211,
        "text": "LEITSTELLE WEST    /    NELE VOGT    /    01    Der Anruf\n\nBen hat vorhin noch mal gefragt, wann der Alarm losging. Im Protokoll stehen\nzwei Warnungen. Ich brauche die Uhrzeit der ersten, auf die Sekunde genau.\n"
      }
    ],
    "hints": [
      "Ich erinnere mich an zwei verschiedene Töne. Einer kam vom Netz, der andere von der Verbindung. Welcher kam zuerst?",
      "Sucht mit grep nach WARN oder nutzt die Textsuche im Editor. Vergleicht beide Uhrzeiten."
    ],
    "title": "Der Anruf"
  },
  {
    "folder": "kamera",
    "files": [
      {
        "name": "zufahrt.jpg",
        "url": "daten/05.bin",
        "bytes": 316620
      },
      {
        "name": "auftrag.txt",
        "url": "daten/04.bin",
        "bytes": 465,
        "text": "LEITSTELLE WEST    /    NELE VOGT    /    02    Der Wagen an der Schranke\n\nDas ist der Wartungswagen. Seht ihr den Spanngurt hinten? Die Schranke macht\nbei jeder Ausfahrt ein Foto. Leider haben wir drei von den Dingern, und auf\ndem Ausdruck steht bloß „Zufahrt“.\n\nIch hab euch das Original rausgesucht. Ich brauche die Kamerakennung und die\nUhrzeit der Aufnahme. Das Archiv hat das Foto später noch mal gespeichert.\nSchaut mal, welche Zeit zur Wartung passt.\n"
      }
    ],
    "hints": [
      "Wenn ich die Fotos auf meinem Handy aufrufe, kann ich sogar nachsehen, womit ich sie aufgenommen hab. Geht das hier auch?",
      "Vergleicht in den EXIF-Daten Kameramodell, Aufnahmedatum (DateTimeOriginal) und Änderungsdatum. Die Dateiuhr auf eurem PC kann sogar den Download anzeigen."
    ],
    "title": "Der Wagen an der Schranke"
  },
  {
    "folder": "funk",
    "files": [
      {
        "name": "formate.txt",
        "url": "daten/07.bin",
        "bytes": 234,
        "text": "Stationshandbuch  •  Dateianfänge in Hexadezimalzahlen\nWAV   52 49 46 46  .. .. .. ..  57 41 56 45\nJPG   FF D8 FF\nPDF   25 50 44 46\nPNG   89 50 4E 47 0D 0A 1A 0A\nDie Punkte stehen für beliebige Bytes. Nur an einer Kopie arbeiten.\n"
      },
      {
        "name": "funk.wav",
        "url": "daten/08.bin",
        "bytes": 14429
      },
      {
        "name": "auftrag.txt",
        "url": "daten/06.bin",
        "bytes": 523,
        "text": "LEITSTELLE WEST    /    NELE VOGT    /    03    Die Aufnahme, die sich nicht abspielen lässt\n\nGleich nach der Wartung ist auf dem alten Funkkanal was reingekommen. Ich\ndachte, die hätten das Gerät längst ausgebaut. Kennt ihr die mit dem kleinen\ngrünen Display? Darüber konnte man sogar Bilder schicken.\n\nWenn ich im Archiv auf Wiedergabe drücke, kommt „Unbekanntes Format“. Laut\nEmpfangsprotokoll ist da ein einziges Wort angekommen. Könnt ihr mir sagen,\nwas das für eine Datei ist und welches Wort drinsteht?\n"
      }
    ],
    "hints": [
      "Das alte Archiv hat sogar den Bildern vom letzten Kameratest die Endung .wav verpasst. Könnt ihr euch auf den Namen verlassen?",
      "Vergleicht die ersten Bytes im Hex-Editor mit der Tabelle. Benennt eine Kopie passend zum gefundenen Dateityp um."
    ],
    "title": "Die Aufnahme, die sich nicht abspielen lässt"
  },
  {
    "folder": "telegramm",
    "files": [
      {
        "name": "funkkarte.txt",
        "url": "daten/10.bin",
        "bytes": 388,
        "text": "FUNKDIENST WEST   /   Lehrgang    •    Karte B\n01   Geht für jeden Buchstaben so viele Stellen vor, wie auf dem Display stehen.\n     Hinter Z geht es mit A weiter.\n02   Für den Versand mit Base64 codieren.\n     Der Empfänger macht die Schritte in umgekehrter Reihenfolge rückgängig.\n\nAlphabet    ABCDEFGHIJKLMNOPQRSTUVWXYZ\nBeispiel    Bei einem Schritt wird aus AZ beim Senden BA.\n"
      },
      {
        "name": "telegramm.txt",
        "url": "daten/11.bin",
        "bytes": 13,
        "text": "UVJXVldVUlA=\n"
      },
      {
        "name": "auftrag.txt",
        "url": "daten/09.bin",
        "bytes": 361,
        "text": "LEITSTELLE WEST    /    NELE VOGT    /    04    Die Blechdose\n\nIch hab die Funkkarte gefunden. Der Kaffeefleck von damals ist immer noch\nda.\n\nLaut der Rückseite haben wir erst die Buchstaben verschoben und dann alles\nfür den Versand codiert. Die Zahl von vorhin gibt an, um wie viele Stellen.\nIch schick euch die Karte mit. Welches Wort haben die da gefunkt?\n"
      }
    ],
    "hints": [
      "Wenn ich die Schritte beim Senden aufschreibe, welcher davon muss beim Empfang als Erstes wieder rückgängig gemacht werden?",
      "Versucht in CyberChef zuerst „From Base64“. Verschiebt dann jeden Buchstaben um die gefundene Zahl zurück."
    ],
    "title": "Die Blechdose"
  },
  {
    "folder": "westufer",
    "files": [
      {
        "name": "monitor.png",
        "url": "daten/13.bin",
        "bytes": 6464
      },
      {
        "name": "auftrag.txt",
        "url": "daten/12.bin",
        "bytes": 534,
        "text": "LEITSTELLE WEST    /    NELE VOGT    /    05    Am anderen Ufer\n\nDas ist der Blick vom Brückenkopf um 08:17:03. Rechts oben seht ihr den\nweißen Punkt. Solange der leuchtet, liefert die Kamera ein Bild. Wenn ich\nhier am Bildschirm die Helligkeit hochdrehe, seh ich bloß meinen eigenen\nPulli.\n\nUnten am Bildrand blendet die Leitstelle den Namen des Gebäudes ein, das\ngerade Vorrang hat. Kriegt ihr den Namen lesbar? Ich brauch noch die Zahl\nder großen, hellen Fenster in der obersten Reihe. Ist da eins dabei, das\nanders aussieht?\n"
      }
    ],
    "hints": [
      "Der Punkt rechts oben ist weiß. Seid ihr sicher, dass der Rest überall gleich schwarz ist?",
      "Öffnet in GIMP „Farben → Werte“. Im Histogramm liegen die interessanten Pixel ganz links. Zieht den weißen Regler der Eingabewerte weit nach links. Was passiert mit der Häuserfront?"
    ],
    "title": "Am anderen Ufer"
  },
  {
    "folder": "speicher",
    "files": [
      {
        "name": "speicher.bin",
        "url": "daten/15.bin",
        "bytes": 4096
      },
      {
        "name": "auftrag.txt",
        "url": "daten/14.bin",
        "bytes": 613,
        "text": "LEITSTELLE WEST    /    NELE VOGT    /    06    Was nach dem Abschalten blieb\n\nBen hat mir gerade einen Screenshot geschickt. In der Nachbarschaftsgruppe\nschreibt einer, LUMA hätte nach der Nachricht ihren Speicher gelöscht.\nDarunter fragen schon drei Leute, ob heute Abend die Laternen wieder\nangehen.\n\nDer Rechner am Ersatzplatz hat die letzten Daten von LUMA gesichert. Ich seh\nlauter Kästchen und Punkte, dazwischen einzelne Wörter. Offenbar liegen\nmehrere Vorgänge durcheinander. Welcher gehört zu dem Funkspruch und dem\nGebäude auf dem Foto? Ich brauch die ID und den letzten Status dieses\nVorgangs.\n"
      }
    ],
    "hints": [
      "Der letzte Eintrag ganz unten klingt schlüssig. Gehört er wirklich zu unserem Gebäude? Schaut mal, welche Nummern immer wieder auftauchen.",
      "Ladet die Datei in CyberChef und sucht mit „Strings“ nach lesbaren Texten. Findet die Zeile, die zu beiden Spuren passt. Vergleicht dann nur Zeiten mit derselben ID."
    ],
    "title": "Was nach dem Abschalten blieb"
  },
  {
    "folder": "empfang",
    "files": [
      {
        "name": "leitstelle.txt",
        "url": "daten/17.bin",
        "bytes": 869,
        "text": "STADTWERKE FALKENBRÜCK  •  Empfangsbuch (getrennt geführt)\n12.11.2026 / 08:16:40   Profil übernommen / Stadtnetz aktiv\nDateiname  —\nSHA-256    9ac3852fce9309d87023031a5f705a6e4bd6e91eb5fcd5ae1d36575df05104a9\n\nNETZBETREIBER    Messstelle West / eigener Messkreis\n08:16:53   61 %\n08:16:54   61 %\n08:16:55   60 %\nGrenzwert  95 %\n\nHANDBUCH  /  Abschnitt 4\nTEST=0   Nur Messwerte aus dem Stadtnetz übernehmen.\n         Die übrigen Übungseinstellungen werden ignoriert.\nTEST=1   Nach der in START_NACH_SEKUNDEN angegebenen Wartezeit\n         die gespeicherte Übung abspielen. Die Übung liefert\n         Messwerte, Funk und Textmeldungen.\n\nWESTUFER    Verstrichene Zeit ab Übungsstart (Minuten:Sekunden)\n+00:00      Lastgrenze erreicht\n+00:09      Straßenlicht aus / Klinik versorgen\n+00:12      Textkanal einblenden\n+00:13      Steuerung in Ruhemodus versetzen\n"
      },
      {
        "name": "nord.cfg",
        "url": "daten/18.bin",
        "bytes": 126,
        "text": "[STADTWERKE]\nSTATION=WEST\nVERSION=4.2\nKANAL=B\n[BETRIEB]\nTEST=0\nUEBUNG=WESTUFER\nSTART_NACH_SEKUNDEN=14\nTEXTKANAL=1\nPROTOKOLL=1\n"
      },
      {
        "name": "reserve.cfg",
        "url": "daten/19.bin",
        "bytes": 126,
        "text": "[STADTWERKE]\nSTATION=WEST\nVERSION=4.2\nKANAL=B\n[BETRIEB]\nTEST=1\nUEBUNG=WESTUFER\nSTART_NACH_SEKUNDEN=30\nTEXTKANAL=1\nPROTOKOLL=1\n"
      },
      {
        "name": "sued.cfg",
        "url": "daten/20.bin",
        "bytes": 126,
        "text": "[STADTWERKE]\nSTATION=WEST\nVERSION=4.2\nKANAL=B\n[BETRIEB]\nTEST=1\nUEBUNG=WESTUFER\nSTART_NACH_SEKUNDEN=14\nTEXTKANAL=1\nPROTOKOLL=1\n"
      },
      {
        "name": "auftrag.txt",
        "url": "daten/16.bin",
        "bytes": 441,
        "text": "LEITSTELLE WEST    /    NELE VOGT    /    07    Drei Profile, zwei Uhren\n\nIch hab die beiden Profile vom Wagen und ein drittes aus dem Reservegerät.\nAuf unserem Empfangsbeleg fehlt ausgerechnet der Dateiname. Die Prüfsumme\nist noch da.\n\nKönnt ihr nachweisen, welche Datei um 08:16:40 geladen wurde? Und rechnet\nmal nach, wann mit dieser Datei das Textfenster aufgehen müsste. Wenn die\nZeiten auseinanderliegen, haben wir was übersehen.\n"
      }
    ],
    "hints": [
      "Zwei Dateien könnten die Übung starten. Bei welcher säßen wir noch da und würden auf den ersten Alarm warten, während draußen schon das Licht ausgeht?",
      "Ladet die vermutete Datei direkt in CyberChef. Vergleicht das Ergebnis von „SHA2“ mit 256 Bit mit dem vollständigen Wert im Empfangsbuch. Rechnet ab der Übernahme zuerst die Wartezeit und dann die Zeit bis zur Texteinblendung dazu."
    ],
    "title": "Drei Profile, zwei Uhren"
  },
  {
    "folder": "rueckkanal",
    "files": [
      {
        "name": "rueckkanal.wav",
        "url": "daten/22.bin",
        "bytes": 286694
      },
      {
        "name": "vorgang.txt",
        "url": "daten/23.bin",
        "bytes": 60,
        "text": "FB-1211-0640  |  Anmeldung des Funkplatzes  |  Frühschicht\n"
      },
      {
        "name": "auftrag.txt",
        "url": "daten/21.bin",
        "bytes": 409,
        "text": "LEITSTELLE WEST    /    NELE VOGT    /    08    Die Spur im Pfeifen\n\nHört sich an, als würde jemand mit einer Gabel über einen Teller fahren. Ihr\nkönnt die Lautsprecher ruhig auslassen.\n\nFrüher hatten wir für diese Töne ein kleines Gerät mit einem Bildschirm.\nWenn der Wagen sich angemeldet hat, konnte man darauf die Kennung ablesen.\nEin Buchstabe und eine Ziffer. Was schreib ich auf meinen Zettel?\n"
      }
    ],
    "hints": [
      "Auf dem Bildschirm liefen die hohen Töne oben durch und die tiefen unten. Wie sähe das bei unserem Pfeifen aus?",
      "Wechselt in Audacity im Spurmenü zum Spektrogramm. Wählt eine lineare Frequenzskala bis 4000 Hz, zieht die Spur höher und zeigt die ganze Aufnahme auf einmal an."
    ],
    "title": "Die Spur im Pfeifen"
  },
  {
    "folder": "belege",
    "files": [
      {
        "name": "beleg.png",
        "url": "daten/25.bin",
        "bytes": 1567
      },
      {
        "name": "formate.txt",
        "url": "daten/26.bin",
        "bytes": 325,
        "text": "Stationshandbuch  •  Dateianfänge in Hexadezimalzahlen\nWAV   52 49 46 46  .. .. .. ..  57 41 56 45\nJPG   FF D8 FF\nPDF   25 50 44 46\nPNG   89 50 4E 47 0D 0A 1A 0A\nDie Punkte stehen für beliebige Bytes. Nur an einer Kopie arbeiten.\n\nPNG   letzte acht Bytes    49 45 4E 44 AE 42 60 82\nZIP   erster Dateieintrag  50 4B 03 04\n"
      },
      {
        "name": "vorgang.txt",
        "url": "daten/27.bin",
        "bytes": 54,
        "text": "FB-1211-0640  |  Übernahme 08:16:40  |  Frühschicht\n"
      },
      {
        "name": "auftrag.txt",
        "url": "daten/24.bin",
        "bytes": 440,
        "text": "LEITSTELLE WEST    /    NELE VOGT    /    09    Die Rückseite der Quittung\n\nDie Wartung meint, sie hätte den Fehler schon heute früh auf der Quittung\nvermerkt. Bei mir geht bloß ein Bild von einem Schraubenschlüssel auf.\nAusgedruckt ist er ungefähr so groß wie mein Daumennagel.\n\nHeute waren zwei Einsätze. Die Nummer von unserem steht auf dem Deckblatt.\nKönnt ihr mir den Fehler und die Bandnummer vom passenden Beleg durchgeben?\n"
      }
    ],
    "hints": [
      "Vorhin habt ihr nachgesehen, wie ein Bild anfängt. Woran erkennt man eigentlich, wo es aufhört?",
      "Sucht in HexEd.it nach den letzten acht PNG-Bytes. Vergleicht die nächsten vier mit der Tabelle. Speichert den Teil ab dem ersten ZIP-Eintrag bis zum Dateiende als fund.zip."
    ],
    "title": "Die Rückseite der Quittung"
  },
  {
    "folder": "huelle",
    "files": [
      {
        "name": "ascii.txt",
        "url": "daten/28.bin",
        "bytes": 362,
        "text": "ASCII / Großbuchstaben\n01000001   A\n01000010   B\n01000011   C\n01000100   D\n01000101   E\n01000110   F\n01000111   G\n01001000   H\n01001001   I\n01001010   J\n01001011   K\n01001100   L\n01001101   M\n01001110   N\n01001111   O\n01010000   P\n01010001   Q\n01010010   R\n01010011   S\n01010100   T\n01010101   U\n01010110   V\n01010111   W\n01011000   X\n01011001   Y\n01011010   Z\n"
      },
      {
        "name": "huelle.png",
        "url": "daten/30.bin",
        "bytes": 431
      },
      {
        "name": "pixel.csv",
        "url": "daten/31.bin",
        "bytes": 4484,
        "text": "Band;Kanal;P1;P2;P3;P4;P5;P6;P7;P8;P9;P10;P11;P12;P13;P14;P15;P16\n1;Rot;38;39;38;38;39;39;38;38;38;39;38;39;38;39;39;39\n1;Grün;62;63;62;62;62;63;63;62;62;63;62;63;62;62;63;63\n1;Blau;100;101;100;100;101;100;101;100;100;101;100;101;100;101;100;100\n2;Rot;42;43;42;42;43;42;43;42;42;43;42;43;42;43;42;42\n2;Grün;66;67;66;67;66;66;66;66;66;67;66;66;66;67;66;66\n2;Blau;104;105;104;104;105;105;104;104;104;105;104;105;104;105;105;105\n3;Rot;46;47;46;46;46;47;47;46;46;47;46;47;46;46;47;47\n3;Grün;70;71;70;70;71;71;70;71;70;71;70;70;70;70;70;71\n3;Blau;108;109;108;108;108;109;109;108;108;109;108;109;108;108;109;109\n4;Rot;50;51;50;50;50;51;50;51;50;51;50;50;51;50;51;51\n4;Grün;74;75;74;74;74;75;74;75;74;75;74;74;75;74;75;75\n4;Blau;112;113;112;112;113;112;113;112;112;113;112;113;112;113;112;112\n5;Rot;54;55;54;54;55;54;55;54;54;55;252;253;252;55;54;54\n5;Grün;78;79;78;78;79;79;78;78;78;79;194;195;194;79;79;79\n5;Blau;116;117;116;117;116;116;116;116;116;117;88;88;88;117;116;116\n6;Rot;58;59;58;58;59;59;58;59;58;253;252;252;252;252;58;59\n6;Grün;82;83;82;82;82;83;82;83;82;195;194;194;195;194;83;83\n6;Blau;120;121;120;120;120;121;120;121;120;89;88;88;89;88;121;121\n7;Rot;62;63;62;62;62;63;63;62;62;253;252;253;252;252;63;63\n7;Grün;86;87;86;86;86;87;86;87;86;195;194;194;195;194;87;87\n7;Blau;124;125;124;124;124;125;124;125;124;89;88;88;89;88;125;125\n8;Rot;66;67;66;66;67;67;66;66;66;253;252;253;252;253;67;67\n8;Grün;90;91;90;90;91;90;91;90;90;195;194;195;194;195;90;90\n8;Blau;128;129;128;129;128;128;128;128;128;89;88;88;88;89;128;128\n9;Rot;70;71;70;70;71;71;70;70;70;71;252;253;252;71;71;71\n9;Grün;94;95;94;95;94;94;94;94;94;95;194;194;194;95;94;94\n9;Blau;132;133;132;132;133;133;132;132;132;133;88;89;88;133;133;133\n10;Rot;74;75;74;74;75;75;74;74;74;75;74;75;74;75;75;75\n10;Grün;98;99;98;98;99;99;98;98;98;99;98;99;98;99;99;99\n10;Blau;136;137;136;137;136;136;136;136;136;137;136;136;136;137;136;136\n11;Rot;78;79;78;78;79;79;78;79;78;79;78;78;78;78;78;79\n11;Grün;102;103;102;102;103;103;102;102;102;103;102;103;102;103;103;103\n11;Blau;140;141;140;141;140;140;140;140;140;141;140;140;140;141;140;140\n12;Rot;82;83;82;82;83;83;82;83;82;83;82;82;82;82;82;83\n12;Grün;106;107;106;107;106;106;106;106;106;107;106;106;106;107;106;106\n12;Blau;144;145;144;144;145;145;144;144;144;145;144;145;144;145;145;145\n13;Rot;16;17;16;16;17;17;16;17;16;17;16;16;16;16;16;17\n13;Grün;34;35;34;34;35;35;34;35;34;35;34;34;34;34;34;35\n13;Blau;52;53;52;52;53;53;52;52;52;53;52;53;52;53;53;53\n14;Rot;16;17;16;16;17;16;17;16;16;17;16;17;16;17;16;16\n14;Grün;34;35;34;34;35;35;34;35;34;35;34;34;34;34;34;35\n14;Blau;52;53;52;52;53;53;52;52;52;53;52;53;52;53;53;53\n15;Rot;16;17;94;94;95;95;94;17;16;95;94;94;94;94;16;17\n15;Grün;34;35;118;118;119;119;118;34;34;119;118;119;118;119;35;35\n15;Blau;52;53;156;156;157;157;156;53;52;157;156;156;156;156;52;53\n16;Rot;16;17;98;98;99;99;98;17;16;99;98;98;98;98;16;17\n16;Grün;34;35;122;122;122;123;123;34;34;123;122;123;122;122;35;35\n16;Blau;52;53;160;160;161;160;161;52;52;161;160;161;160;161;52;52\n17;Rot;34;35;34;35;34;34;35;34;34;35;34;34;35;34;34;34\n17;Grün;78;79;78;78;79;78;79;78;78;79;78;79;78;79;78;78\n17;Blau;110;111;110;110;111;110;111;110;110;111;110;111;110;111;110;110\n18;Rot;34;35;34;35;34;34;34;34;34;35;34;34;34;35;34;34\n18;Grün;82;83;82;83;82;82;82;82;82;83;82;82;82;83;82;82\n18;Blau;110;111;110;111;110;110;110;110;110;111;110;110;110;111;110;110\n19;Rot;34;35;34;34;35;35;34;35;34;35;34;34;34;34;34;35\n19;Grün;74;75;74;74;74;75;75;74;74;75;74;75;74;74;75;75\n19;Blau;110;111;110;110;111;111;110;111;110;111;110;110;110;110;110;111\n20;Rot;34;35;34;34;34;35;35;34;34;35;34;35;34;34;35;35\n20;Grün;78;79;78;79;78;78;78;78;78;79;78;78;78;79;78;78\n20;Blau;110;111;110;111;110;110;110;110;110;111;110;110;110;111;110;110\n21;Rot;34;35;34;35;34;34;34;34;34;35;34;34;34;35;34;34\n21;Grün;82;83;82;82;83;83;82;82;82;83;82;83;82;83;83;83\n21;Blau;110;111;110;110;110;111;111;110;110;111;110;111;110;110;111;111\n22;Rot;34;35;34;34;35;34;35;34;34;35;34;35;34;35;34;34\n22;Grün;74;75;74;74;75;75;74;74;74;75;74;75;74;75;75;75\n22;Blau;110;111;110;111;110;110;110;110;110;111;110;110;110;111;110;110\n23;Rot;34;35;34;34;34;35;34;35;34;35;34;34;35;34;35;35\n23;Grün;78;79;78;79;78;78;78;78;78;79;78;78;78;79;78;78\n23;Blau;110;111;110;111;110;110;110;110;110;111;110;110;110;111;110;110\n24;Rot;34;35;34;34;34;35;34;35;34;35;34;34;35;34;35;35\n24;Grün;82;83;82;82;83;83;82;82;82;83;82;83;82;83;83;83\n24;Blau;110;111;110;110;111;111;110;111;110;111;110;110;110;110;110;111\n"
      },
      {
        "name": "register.txt",
        "url": "daten/32.bin",
        "bytes": 223,
        "text": "BANDARCHIV   /   Sammelhülle West   /   24 Bänder pro Hülle\nVon oben nach unten, erste Zeile = Band 1.\nJeder Funkplatz hat seine eigene Farbe.\nM2   Blau\nM7   Rot\nM9   Grün\nZwei Großbuchstaben je Zeile, links beginnen.\n"
      },
      {
        "name": "auftrag.txt",
        "url": "daten/29.bin",
        "bytes": 520,
        "text": "LEITSTELLE WEST    /    NELE VOGT    /    10    Mit zwei Buchstaben unterschrieben\n\nHier stecken gleich 24 Bänder in einer Hülle. Wir hatten damals eine\nziemlich alberne Tradition. Nach jeder Übung hat die Kursleitung ihr Kürzel\nin dem kleinen Brückenbild auf der Hülle versteckt. Die nächste Gruppe\ndurfte dann suchen.\n\nInnen steht mit Bleistift „Eine Zeile pro Band. Jeder Funkplatz hat seine\nFarbe.“ Ich hab das Register und die Farbwerte mitgeschickt. Welche zwei\nBuchstaben gehören zu unserer Aufnahme?\n"
      }
    ],
    "hints": [
      "Auf meinem Zettel aus dem Keller stehen zwei Dinge. Welches sagt uns, wo wir lesen müssen? Welches bestimmt die Farbe?",
      "Sucht im Register euren Kanal und in der Tabelle die Zeile eures Bands. Lest gerade Werte als 0 und ungerade als 1. Vergleicht die beiden Achtergruppen von links nach rechts mit der ASCII-Tabelle."
    ],
    "title": "Mit zwei Buchstaben unterschrieben"
  }
]
export const scenes = {
  "reply1": {
    "type": "nele",
    "text": "Neun Sekunden. So lange hab ich gebraucht, um zu kapieren, was dieser gelbe Balken bedeutet. Mir kam das eben viel kürzer vor.\n\nWartet mal. Ein Stück weiter oben steht „Wartung Ende“. Da war doch heute früh der Wagen mit der kaputten Hecktür. Den hab ich auf dem Weg zur Arbeit gesehen.",
    "label": ""
  },
  "reply2": {
    "type": "nele",
    "text": "WEST-04 ist die Schranke am Brückenkopf. Die Kamera schaut direkt auf die Ausfahrt. Am selben Platz hängt noch eine zweite, die über den Fluss filmt. Ich hol euch das letzte Bild vor dem Verbindungsabbruch.",
    "label": ""
  },
  "reply3": {
    "type": "nele",
    "text": "DREI, ausgeschrieben. So fingen früher die Rätsel auf unseren Funkkarten an. Die mussten wir in der Ausbildung lösen, wenn wir Frühdienst hatten und noch nichts los war.",
    "label": ""
  },
  "reply4": {
    "type": "nele",
    "text": "NOTSTROM war bei uns das Stichwort für die große Übung am Westufer. Da musste jeder Handgriff sitzen. Ich hatte mir vor lauter Aufregung alle Durchwahlen auf die Hand geschrieben. Nach dem Händewaschen waren sie weg.",
    "label": ""
  },
  "reply5": {
    "type": "nele",
    "text": "Die Klinik. Sechs große Fenster und das kleine rechts daneben. Hinter dem kleinen ist die Stationsküche. Da hab ich schon mal gestanden. Von da aus kann man uns hier oben am Schreibtisch sitzen sehen.",
    "label": ""
  },
  "reply6": {
    "type": "nele",
    "text": "Ruhemodus. Gut. Damit kann ich Ben schon mal zurückrufen.\n\nDie Haustechnik von der Klinik hat sich auch gemeldet. Die haben den ganzen Morgen über Strom gehabt. Ich wollte gerade fragen, wie knapp es war, da kam die Messkurve vom Netzbetreiber. Schaut mal.",
    "label": ""
  },
  "reply7": {
    "type": "nele",
    "text": "Dann lief bei uns heute Morgen die Übung vom Westufer. Mitten im echten Netz.\n\nIch hab eure Rechnung noch mal auf die Rückseite vom Dienstplan gekritzelt. Um 08:16:40 kommt die Datei. Dann vierzehn bis zum Alarm und zwölf bis zur Nachricht.",
    "label": ""
  },
  "reply8": {
    "type": "nele",
    "text": "M7. Das ist der Funkplatz aus dem alten Schulungswagen. An der Schranktür klebt immer noch der Aufkleber „Bitte fest drücken“. Man muss unten links drücken und gleichzeitig am Griff ziehen.",
    "label": ""
  },
  "reply9": {
    "type": "nele",
    "text": "„Profil verwechselt.“ Das war also der Nachtrag. Ich leg ihn zum Bericht. Und die 17 hab ich mir auch aufgeschrieben.",
    "label": ""
  },
  "reply10": {
    "type": "nele",
    "text": "„Ruth Hansen. Ich hab ihre Nummer noch im Telefon. Einen Moment, das Band läuft.“",
    "label": ""
  },
  "tin": {
    "type": "nele",
    "text": "Ich hab das Bild vom Westufer und den Rest der Funkübertragung. Beides von heute Morgen. Ich geh kurz rüber in den Schulungsraum. Wenn ich mich recht erinnere, liegen die Karten da noch in einer alten Keksdose.",
    "label": ""
  },
  "memory": {
    "type": "nele",
    "text": "Ich glaub, ich weiß wieder, wo ich den Satz schon mal gehört hab.\n\nIn meiner ersten Woche saß ich drüben im Schulungsraum. Auf dem Monitor genau dieser Blick über den Fluss. Ich sollte durchgeben, wie viele Fenster im Aufwachraum hell waren. Ich hab sieben gemeldet.\n\nEs sind sechs.\n\nDie Sache war mir damals so peinlich, dass ich auf dem Heimweg extra noch mal über die Brücke gelaufen bin und nachgezählt hab. Das war vor acht Jahren. LUMA gibt's bei uns seit letztem Herbst.",
    "label": ""
  },
  "backup": {
    "type": "data",
    "text": "STADTARCHIV    Sicherung abgeschlossen\n               speicher.bin    4 096 Byte",
    "label": ""
  },
  "meter": {
    "type": "data",
    "text": "NETZBETREIBER FALKENBRÜCK   Messstelle West / eigener Messkreis\n08:16:53   61 %\n08:16:54   61 %\n08:16:55   60 %\nGrenzwert  95 %",
    "label": ""
  },
  "question": {
    "type": "nele",
    "text": "Einundsechzig Prozent. Und im selben Augenblick meldet LUMA, dass wir an der Grenze sind. Könnt ihr noch mal ganz an den Anfang gehen? Zu der Zeile mit der Wartung?",
    "label": ""
  },
  "clocks": {
    "type": "data",
    "text": "ÜBUNG      +00:12      Textkanal einblenden\nHEUTE      08:17:06    Nele, du hast die Küche mitgezählt.",
    "label": ""
  },
  "call": {
    "type": "nele",
    "text": "Auf die Sekunde. Ich würd zu gern wissen, ob die meinen ersten Dienst wirklich noch irgendwo auf Band haben.\n\nBen ist dran. Er hat mich gerade gefragt, ob er wieder „nach Angaben einer Mitarbeiterin“ sagen soll. Ich hab ihm erst mal die Uhrzeiten durchgegeben. Wenn ihr mögt, könnt ihr ihm für die nächste Sendung noch ein paar Zeilen schreiben.",
    "label": ""
  },
  "ben": {
    "type": "radio",
    "text": "„Und noch eine Korrektur in eigener Sache. Wir haben vorhin berichtet, LUMA habe sich vor dem Ausfall an eine Mitarbeiterin gewandt. Die Nachricht erschien drei Sekunden danach. Wer den Satz geschrieben hat, wissen wir bisher nicht.“",
    "label": "Ben - Radio Falkenbrück"
  },
  "mouse": {
    "type": "nele",
    "text": "„Da hört ihr's. Drei Sekunden. Und wisst ihr, was Ben noch gehört hat? Diesen dumpfen Schlag, kurz bevor ich was gesagt hab. Ich hab eben unter den Tisch geschaut. Da liegt meine Maus.“",
    "label": ""
  },
  "window": {
    "type": "story",
    "text": "Nele öffnet das Fenster einen Spalt. Der Nebel hat sich vom Fluss zurückgezogen. Auf der anderen Seite der Brücke erkennt sie jetzt mit bloßem Auge die sechs hohen Fenster der Klinik. Am kleinen Fenster daneben steht jemand mit einer Tasse in der Hand.",
    "label": "Zurück in der Leitstelle"
  },
  "extra": {
    "type": "nele",
    "text": "„Die Leute vom Wagen sind wieder auf dem Hof. Die Hecktür geht übrigens immer noch nicht auf. Einer von denen hat mir durch die Seitentür die Speicherkarte aus dem Funkgerät gereicht. Da sind die Anmeldung und die Belege von heute früh drauf.“\n\n„Im Keller gibt's ein Regal mit den alten Übungen. Die Schachteln sind nach Funkkennung sortiert und in jeder liegen 24 Aufzeichnungen. Ich brauch die Kennung und die Bandnummer auf dem Beleg, sonst sitz ich morgen noch hier unten.“",
    "label": "Nachtrag der Frühschicht"
  },
  "cellar": {
    "type": "nele",
    "text": "M7, Band 17. Gefunden. Da steht der 12. November 2018 drauf. Mein erster Montag in der Leitstelle.\n\nAn dem Morgen hat's in Strömen geregnet. Ich hatte die Schuhe auf die Heizung gestellt und bin auf Socken in den Schulungsraum. Auf einem von den Stühlen lag schon ein trockenes Paar. Meine Ausbilderin kam bei jedem Wetter mit dem Fahrrad. Die hatte für alles Ersatz dabei.\n\nIch glaube, ich weiß, von wem der Satz ist. Ich würd's gern nachprüfen, bevor ich Ben wieder irgendwas erzähle.",
    "label": ""
  },
  "tape": {
    "type": "data",
    "text": "STADTWERKE FALKENBRÜCK      FUNKPLATZ M7    BAND 17\n12.11.2018                  Übung Westufer\nLeitung                     RH / Ruth Hansen\nTextkanal                   Abschrift\n\n+00:00   SYSTEM    LASTGRENZE\n+00:04   RH        Nele, wie viele Fenster im Aufwachraum sind hell?\n+00:08   NV        Sieben.\n+00:09   SYSTEM    STRASSENLICHT AUS\n+00:12   RH        Nele, du hast die Küche mitgezählt.\n+00:13   SYSTEM    RUHEMODUS",
    "label": ""
  },
  "period": {
    "type": "nele",
    "text": "„Sogar den Punkt hat sie gesetzt. Ruth hat beim Funken immer ganze Sätze geschrieben. Einmal hat sie mir eine Nachricht hinterhergeschickt, weil sie ein Komma vergessen hatte.“",
    "label": ""
  },
  "phone": {
    "type": "story",
    "text": "Als Ruth ans Telefon geht, hört Nele im Hintergrund Geschirr klappern.\n\n„Ruth? Hier ist Nele Vogt. Ich weiß nicht, ob du dich noch an mich erinnerst. Damals, in der Leitstelle …“\n\n„Du hast noch ein Paar Socken von mir.“\n\nNele lacht so laut, dass sich am Nachbartisch jemand umdreht.",
    "label": "Ein Anruf nach acht Jahren"
  },
  "answer": {
    "type": "story",
    "text": "„Ich hab gerade unsere erste Übung vor mir. Die mit den Fenstern. Weißt du noch, wieso wir die damals überhaupt zählen mussten?“\n\n„Weil die Anzeige hin war. Ich dachte, eine von euch steht auf und guckt aus dem Fenster. Aber ihr habt zu dritt vor diesem winzigen Monitor gehockt.“",
    "label": "Ein Anruf nach acht Jahren"
  },
  "tilt": {
    "type": "story",
    "text": "Nele schaut über den Fluss. In der Scheibe der Stationsküche kippt gerade der obere Flügel nach innen.\n\n„Ruth, ich muss dir erzählen, was heute Morgen passiert ist.“",
    "label": "Ein Anruf nach acht Jahren"
  }
}
export const prologue = [
  {
    "text": "Kurz nach Viertel nach acht hängt der Nebel so tief über der Brücke, dass Nele vom Fenster der Leitstelle aus gerade noch die dritte Laterne sieht. Unter der ersten steht ein Mann mit einem roten Schirm. Jeden Morgen zieht er dort die Leine seines Dackels kurz, und jeden Morgen schafft es der Hund, sich einmal um den Laternenpfahl zu wickeln.",
    "label": "Falkenbrück - Donnerstag, 12. November 2026"
  },
  {
    "text": "Nele hat den Hörer zwischen Schulter und Ohr geklemmt. Ben vom Lokalradio will wissen, wann die Baustelle am Westufer endlich verschwindet. Er ist gleich auf Sendung.\n\n„Donnerstag“, sagt sie.\n\n„Nele, heute ist Donnerstag.“\n\nDa piept es hinter ihr."
  },
  {
    "text": "Auf dem Stadtplan an der Wand läuft ein schmaler gelber Balken nach rechts. Nele greift nach der Maus. Das Spiralkabel des Hörers spannt sich quer über den Schreibtisch. Draußen geht die erste Laterne aus, gleich darauf die zweite. Für einen Augenblick sieht sie noch den roten Schirm im Schein eines Busses.",
    "blackout": true
  },
  {
    "text": "Dann spiegelt sich im Fenster nur noch der helle Schriftzug über ihrem eigenen Kopf.\n\nLUMA - STADTWERKE FALKENBRÜCK\n\nEtwas fällt mit einem dumpfen Klack unter den Tisch.\n\n„Bist du noch dran?“, fragt Ben.\n\nAuf dem Bildschirm, auf dem sonst die Meldungen der Stadt-KI einlaufen, steht eine einzige Zeile."
  },
  {
    "text": "08:17:06    Nele, du hast die Küche mitgezählt.",
    "signal": true
  },
  {
    "text": "Nele beugt sich vor. Gerade als sie die Zeile markieren will, springt die Anzeige um."
  },
  {
    "text": "08:17:07    VERBINDUNG ZU LUMA GETRENNT",
    "signal": true,
    "warning": true
  },
  {
    "text": "„Woher weiß die denn, wie ich heiße?“, sagt sie.\n\nAm anderen Ende der Leitung hört sie die ersten Takte der Morgennachrichten."
  },
  {
    "text": "„In weiten Teilen von Falkenbrück ist heute Morgen die Straßenbeleuchtung ausgefallen. Nach Angaben einer Mitarbeiterin der Leitstelle hat die städtische KI LUMA unmittelbar davor eine persönliche Nachricht an sie gerichtet. Ob LUMA gezielt in die Stromversorgung eingegriffen hat, ist noch unklar.“",
    "label": "08:31 Uhr - Radio Falkenbrück, Sondermeldung",
    "type": "radio"
  },
  {
    "text": "Die Laternen waren schon aus, als der Satz kam. Da bin ich mir ziemlich sicher. Ich hab Ben eben zurückgerufen. Er will das in der nächsten Sendung richtigstellen, wenn ich ihm sagen kann, was wann passiert ist.\n\nBei uns läuft inzwischen alles über den Ersatzplatz. Da kann ich euch die alten Aufzeichnungen raussuchen. Könnt ihr sie für mich durchgehen? Mir geht dieser blöde Satz nicht mehr aus dem Kopf.",
    "label": "08:33 Uhr - Eingang im Stadtarchiv",
    "header": "Absender    Nele Vogt, Leitstelle West\nAn          Digitale Spurensicherung\nBetreff     Die Reihenfolge stimmt nicht\nAnlage      Sicherung der Frühschicht [schreibgeschützt]",
    "type": "nele"
  }
]
export const bensNote = "Was ist heute Morgen auf der Brücke passiert?\nWelche beiden Funde überzeugen euch davon?\nWas würdet ihr noch nicht auf Sendung sagen?"
export const logTip = "„Wenn Ben mich nachher fragt, woher wir das wissen, muss ich die Stelle wiederfinden. Schreibt mir bitte die Datei dazu. Und wenn ihr bei etwas nur eine Vermutung habt, schreibt das ruhig genau so hin.“"