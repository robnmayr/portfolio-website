---
title: Futura
summary: Eine kabellose Low-Profile-Tastatur mit sichtbarer Platine, deutschem ISO-Layout und selbst gedruckten Keycaps.
coverAlt: Rendering der Tastatur mit schwarzen Tastenkappen, silbernem Drehregler und orangefarbenem Licht
links:
  github: Projekt auf GitHub
gallery:
  - "Tippen auf der gebauten Tastatur, orangefarbenes Licht unter dem Gehäuse"
  - "Rendering vor hellem Hintergrund"
  - "Rendering vor dunklem Hintergrund mit orangefarbenem Licht"
  - "Die Schichten: Tastenkappen, Schalter, Platine und Gehäuseteile"
  - "Der Drehregler aus der Nähe"
  - "Die Tastenkappen aus der Nähe"
  - "Die gebaute Tastatur auf dem Schreibtisch"
  - "Rendering am Schreibtisch mit Maus und Monitoren"
  - "Rendering vor den beiden Monitorarmen"
---

Futura ist die Tastatur, die ich haben wollte und nirgends kaufen konnte: kabellos, flach und für den Mac gemacht, mit deutschem ISO-Layout, in Weiß mit orangen Akzenten. Angefangen habe ich im Mai 2026, im Dezember 2026 konnte ich das Projekt abschließen.

## Warum

Meine erste mechanische Tastatur war eine günstige Gaming-Tastatur im 60-%-Format mit hohem Profil und ANSI-Layout. Im Studium kam das MacBook, und seitdem tippe ich am liebsten auf flachen Tasten. Apples Magic Keyboard war mir aber zu teuer und ließ sich nicht anpassen.

Am besten getippt hat sich die NuPhy Air75 V2, sie hatte allerdings ANSI. Ich schreibe blind mit zehn Fingern und habe trotzdem immer wieder Zeichen gesucht. Mit der Lofree Flow Lite hatte ich ISO-DE zurück. Dafür fand ich kaum passende Keycaps, habe ständig die Screenshot-Taste über Backspace erwischt und hatte überall doppelte Symbole für Mac und Windows.

Dann bin ich auf Work Louder gestoßen. Die KNOB war in Silber, Weiß und Orange genau mein Stil, hatte aber ANSI und lag über meinem Budget. Beim XYZ Work Board sitzt die Platine offen auf einem gedruckten Stand, es ist allerdings ortholinear und schwarz. Also wollte ich mir eine eigene Tastatur bauen, die zusammenbringt, was mir an beiden gefiel.

## Vorgehen

Meine Tastatur sollte kabellos und low-profile sein, ein ISO-DE-Layout mit reinen Mac-Symbolen haben und alle Tasten meines MacBooks, normal versetzt angeordnet. Außerdem wollte ich den offenen Aufbau des Work Board und Keycaps nach dem Vorbild der KNOB. Als Controller habe ich den XIAO BLE gewählt. Ich kannte ihn aus einem Video über eine ZMK-Tastatur, und eine Platine mit nacktem Mikrocontroller habe ich mir noch nicht zugetraut.

Die Platine ist in KiCad entstanden, die mechanischen Teile in Shapr3D. Als Firmware läuft ZMK, ergänzt um ein eigenes Modul für die Status-LEDs und das weiche Ein- und Ausblenden der Beleuchtung. Gestell, Stabilizer, Knöpfe und Keycaps sind 3D-gedruckt, die Plate ist aus 1,5 mm Acryl gelasert. Den Prototyp habe ich von Hand gelötet.

## Herausforderungen

Low-Profile-Stabilizer für die Plate-Montage gab es nicht zu kaufen. Ich habe sie selbst konstruiert und viele Iterationen gebraucht. Nur die Drähte stammen aus einem gewöhnlichen Set.

Auf der Vorderseite sollte keine Leiterbahn zu sehen sein. Dafür musste ich jedes Bauteil genau platzieren und die Platine sorgfältig routen.

Der XIAO saß so, dass ich zum Laden schlecht an seine USB-Buchse kam. Deshalb habe ich eine eigene USB-C-Buchse mit Lade-IC ergänzt. Trotz langer Suche habe ich dafür kein Vorbild gefunden.

Bei den Keycaps habe ich lange probiert, bis die Beschriftung aus der 0,2-mm-Düse gut lesbar war und sich die Kappen gut angefühlt haben.

## Ergebnis

Herausgekommen ist eine kabellose 75-%-Tastatur mit 80 Tasten in ISO-DE, Hotswap-Switches von Lofree, einem Drehgeber und oranger Unterbeleuchtung aus 26 LEDs. Sie wiegt 417 g, ist ohne Knopf 2,3 cm hoch und lässt sich mit Magnetfüßen auf 5° anstellen.

## Gelernt

Ich habe meine Kenntnisse im PCB-Design verbessert. Und ich habe gelernt, dass man zu einer zufriedenstellenden Lösung kommt, wenn man nicht aufgibt.

Außerdem kann ich jetzt besser aus dem, was mich an anderen Produkten stört, klare Anforderungen ableiten. Durch das Dokumentieren weiß ich auch, was andere brauchen, um die Tastatur nachzubauen, von der Stückliste und den Fertigungsdaten bis zur Lizenz.
