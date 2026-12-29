---
# Beispieltext für das Projektfenster. Ersetze alles in dieser Datei durch eigene Texte.
title: Beispielprojekt eins
summary: Eine kompakte, kabellose Tastatur, entworfen und gebaut von der ersten Skizze bis zur letzten Tastenkappe.
coverAlt: Rendering der Tastatur mit schwarzen Tastenkappen, silbernem Drehregler und orangefarbenem Licht
links:
  github: Code auf GitHub
  demo: Live-Demo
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
  - "Rendering des ganzen Arbeitsplatzes"
---

Eine Tastatur für Menschen, die den ganzen Tag schreiben und programmieren: klein, leise und mit genau so vielen Tasten wie nötig. (Beispieltext.)

## Problem

Die meisten Tastaturen sind für ein Datenblatt gebaut, nicht für einen Menschen. Die Aufgabe war ein kompaktes Board, das sich über einen ganzen Arbeitstag gut anfühlt, mit einer Ladung Wochen hält und auf einen Schreibtisch gehört.

Die Grenzen: ein Budget von wenigen hundert Euro, Teile, die eine Person bestellen kann, kein Spezialwerkzeug und ein Semester Zeit. Außerdem sollte sie reparierbar sein, damit die Tastatur jahrelang nützlich bleibt.

## Vorgehen

Zuerst kleine, billige Tests: Papier- und Schaumstoffmodelle für die Größe, dann 3D-gedruckte Gehäuse für Winkel und Höhe, erst danach die Platine. Die Idee war, früh falsch zu liegen, solange das nur ein paar Cent kostet.

Schaltungsentwurf und Firmware habe ich mir unterwegs selbst beigebracht: KiCad aus Tutorials, QMK aus dem Quellcode und den Gehäuseentwurf durch das Zerlegen anderer Tastaturen.

## Rückschläge

Die erste Platine funktionierte gar nicht: Ein Stecker war gespiegelt. Die zweite lief, leerte aber den Akku in zwei Tagen, weil ein Chip nie einschlief.

Gelöst habe ich es durch Messen statt Raten: Ein günstiges Strommessgerät zeigte, wo der Strom blieb, und eine Checkliste für jede neue Revision (Footprints 1:1 ausgedruckt und an die echten Teile gehalten) beendete die gespiegelten Bauteile.

## Ergebnis

Eine kabellose 65-Prozent-Tastatur mit wechselbaren Schaltern, Aluminiumrahmen und einem Akku, der etwa drei Wochen hält. Sie ist messbar leise (etwa 8 dB weniger als das vorherige Board) und seit der dritten Revision meine Alltagstastatur.

## Gelernt

Hardware bestraft Annahmen: Ein paar Zehntelmillimeter entscheiden, ob sich eine Taste richtig anfühlt. Es hat meine Arbeitsweise verändert: zuerst das kleinste testbare Stück bauen, messen, dann entscheiden.
