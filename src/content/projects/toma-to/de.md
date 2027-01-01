---
title: TOMA-TO
summary: Ein ruhiger Pomodoro-Timer zum Anfassen, mit E-Paper-Avatar, Klängen, eigener Platine und gedrucktem Gehäuse.
coverAlt: Rendering des weißen Timers mit großem orangefarbenem Drehknopf, Lautsprecher und Tomaten-Avatar auf dem Display
links:
  github: Projekt auf GitHub
  poster: Poster (PDF)
gallery:
  - "Der fertige Timer, auf dem Display die Einstellung 25 Minuten mal 4"
  - "Fokus-Modus mit Restzeit und Fortschritt der Intervalle"
  - "Das Gerät beim Einstellen des Timers"
  - "Innenleben mit Platine, Drehgeber und Akku"
  - "Das Poster zum Projekt"
  - "Der schlafende Timer in der Hand"
  - "Die eigene Leiterplatte, Version 2"
  - "Drahtmodell des Gehäuses"
  - "Rendering des Gehäuses"
---

TOMA-TO ist ein kleiner Fokus-Timer für die Pomodoro-Technik, der beim Lernen ohne Apps, Benachrichtigungen und blinkende Zahlen auskommt. Entstanden ist er zwischen April und Juli 2025 im Kurs „Digital/Physical Prototyping“ meines Masters Human Factors an der Hochschule Furtwangen.

## Aufgabe

Die Prototyping Challenge hatte das Thema „Sonic UX: smarte Alltagshelfer mit interaktivem Sound“. Mein Ansatz: Ein eigenes Gerät für die Konzentration, das sich ruhig verhält und seine Rückmeldungen über kurze Klänge gibt statt über einen schrillen Summer.

## Vorgehen

Bedient wird alles mit einem einzigen Dreh-Druckknopf: drehen ändert den Wert, drücken startet, lange drücken wechselt zwischen Fokuszeit und Intervallen. Ein Tomaten-Avatar auf dem E-Paper-Display gibt dem Gerät Charakter. Avatare, Icons und die Titelschrift habe ich Pixel für Pixel in Aseprite gezeichnet.

Im Inneren arbeiten ein XIAO ESP32-C6, ein DFPlayer Mini für die Klänge, ein 2,7-Zoll-E-Paper-Display und ein 1200-mAh-Akku. Die Platine habe ich in EasyEDA entworfen und in der zweiten Version an die Form des Gehäuses angepasst, das in Shapr3D entstanden und 3D-gedruckt ist. Die Firmware ist ein Arduino-Sketch.

## Bedienkonzept

Ein langer Druck bricht den Timer nicht sofort ab, sondern pausiert ihn und fragt nach, damit nichts versehentlich verloren geht. Nach 30 Sekunden ohne Bedienung geht das Gerät in den Tiefschlaf, ein Druck weckt es wieder auf. Einstellungen und Lautstärke bleiben gespeichert. Die Teile sind so angeordnet, dass sie sich einzeln tauschen lassen.

<!--
## Herausforderungen

Was hat nicht auf Anhieb funktioniert (Display, Sound, Platine V1, Gehäuse)? Wie hast du es gelöst?
-->

## Ergebnis

Ein funktionierender, tragbarer Timer mit Akku, auf Wunsch mit Band und Karabiner. Das Projekt ist als Open Hardware veröffentlicht, mit Firmware, Platinendaten und allen Druckteilen.

<!--
## Gelernt

Was nimmst du aus dem Projekt mit?
-->
