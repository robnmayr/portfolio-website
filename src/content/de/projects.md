---
# Der Projekte-Bereich (Deutsch). Die englische Fassung ist ../en/projects.md.
# Die Projekte selbst stehen nicht hier: jedes Projekt ist ein Ordner in
# ../projects/ (siehe die README dort).

# Die Zeile unter der Überschrift.
intro: Ausgewählte Arbeiten zu Hardware, Prototypen und Forschung.

# Der Filter (ein Dropdown neben der Überschrift): sein Label für Screenreader, die zwei
# Standardeinträge (die hervorgehobenen Projekte, alle Projekte) und die Überschrift über
# den Kategorien. Welche Kategorien angeboten werden: die unten in `categories`, die
# mindestens ein Projekt hat (als `category` oder in seinen `tags`).
filter:
  label: Projekte filtern
  featured: Ausgewählte
  all: Alle Projekte
  categories: Kategorien
  # Die Überschrift des Bereichs je nach Auswahl (sie ist zugleich der Filter).
  # Für jede Kategorie unten ein Eintrag; fehlt einer, steht dort nur ihr Name.
  titles:
    featured: Ausgewählte Projekte
    all: Alle Projekte
    hardware: Projekte zu Hardware
    research: Projekte zur Forschung
    assistive: Projekte zu Assistiver Technologie
    interaction: Projekte zu Mensch-Maschine

# Was Screenreader für die vorderste Karte und für den Tab einer Karte dahinter
# ansagen ({title} wird zum Titel des Projekts).
showProject: "Projekt anzeigen: {title}"
openLabel: "Projekt öffnen: {title}"

# Das Label am Mauszeiger über der Vorschau eines Projekts.
details: Für Details klicken

# Der Knopf im Projektfenster, der das 3D-Modell in seine Teile auffächert und wieder
# zusammensetzt.
explode: Auffächern
assemble: Zusammensetzen

# Der Schließen-Button des Projektfensters (Label für Screenreader).
close: Schließen

# Der Dither-Schalter unter dem 3D-Modell: sein Label und seine zwei Buttons.
viewMode: Ansicht
ditherOn: Dither-Effekt
ditherOff: Saubere Ansicht
# Der dritte Knopf, nur am Computer: die Aufschrift und was beim Darüberfahren steht.
auto: Auto
ditherAuto: "Auto: Dither, der unter dem Cursor ausblendet"

# Der Button, der das 3D-Modell zurück in die erste Ansicht dreht.
resetView: Ansicht zurücksetzen

# Wird anstelle des 3D-Modells gezeigt, wenn es nicht geladen werden kann.
loadError: Das 3D-Modell konnte nicht geladen werden.

# Kleine Überschriften im Projektfenster.
tools: Tools & Tech
gallery: Galerie
# Die vergrößerte Ansicht der Bilder und Videos: was der Screenreader für eine Kachel sagt
# ({title} wird zu ihrer Beschreibung) und die beiden Pfeile.
enlarge: "Vergrößern: {title}"
previous: Vorheriges
next: Nächstes

# Was Screenreader ansagen, solange das 3D-Modell eines Projekts lädt.
loading: 3D-Modell wird geladen

# Das Radar-Chart im Projektfenster: Überschrift, die Namen
# der beiden Formen und die Felder (die Schlüssel sind die aus `radar:` in der
# project.md; die Reihenfolge hier ist die Reihenfolge um das Chart).
radar:
  heading: Schwerpunkte der Arbeit
  project: Dieses Projekt
  average: Ø Alle Projekte
  axes:
    research: Forschung
    interaction: Interaktion
    design: Design
    software: Software
    electronics: Elektronik
    mechanics: Mechanik

# Das Abzeichen auf einer Karte mit `soon: true`.
soon: Demnächst

# Die Kategorien: das Label jedes Schlüssels (die `category` eines Projekts und die Einträge
# seiner `tags`). Die `category` ist auch das kleine Label auf der Karte des Projekts. Die
# Reihenfolge hier ist die Reihenfolge im Dropdown.
categories:
  hardware: Hardware
  research: Forschung
  assistive: Assistive Technologie
  interaction: Mensch-Maschine
---
