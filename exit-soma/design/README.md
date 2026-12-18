# Gestaltung und Herkunft

| Szene | Bildaufbau | Funktion |
|---|---|---|
| Start | Links pixelgezeichnetes SOMA-Logo und Auftrag, rechts gelbes Boot unter schräg einfallendem Licht im [Riff](../dist/meer.svg). | Der Scheinwerfer richtet den Blick in den unbekannten Tunnel. |
| Arbeit | Oben Stationsleiste, links Sichtfenster mit textlichen Betriebsanzeigen, darunter der Auftrag. Rechts Daten und Werkzeuge. Unten bleibt die Eingabe erreichbar. | Am großen Bildschirm scrollen beide Spalten getrennt. In den Werkstätten bekommt die Vorschau den Platz des Fensters. |
| Auflösung | Derselbe Druckkörper durchstößt die [Wasseroberfläche](../dist/sonne.svg). Bilanz und Bericht sind direkt erreichbar. | Die Lage des Boots ändert sich sichtbar. Die Schlussmeldung funktioniert auch ohne Bild. |

Das Meer basiert auf einem Raster von 480 × 270 Einheiten. Winkelige Konturen und begrenzte Farbflächen greifen die Pixelaufgabe auf. Tiefblau #031420 trägt den Text, Türkis #62f5d5 markiert freigegebene Aktionen und Gold #ffca58 die Hauptaktion und den Fokus. Lesetext in Systemschrift, Messreihen in lokaler Monospace-Schrift. Die beiden Bilder sind dekorativ, die tatsächlichen Befunde stehen in HTML. Keine automatische Bewegung, keine Tonspur.

Die beiden SVG-Szenen stammen aus dem eigenen Generator [meer.js](meer.js) mit festem Startwert 217. Schriftzug im Build und Wellensymbol in der HTML-Vorlage sind ebenfalls eigene Pfade. Texte, Daten und Figuren wurden für dieses Spiel erfunden. Keine externen Medien, Fonts oder Vorlagen im Spiel. Die Entwicklungsabhängigkeit Playwright Core verbleibt außerhalb der Auslieferung.
