---
title: TOMA-TO
summary: A calm, physical Pomodoro timer with an e-paper avatar, sounds, its own circuit board and a printed case.
coverAlt: Render of the white timer with a large orange knob, a speaker and a tomato avatar on the display
links:
  github: Project on GitHub
  poster: Poster (PDF)
gallery:
  - "The finished timer, set to 25 minutes times 4"
  - "Focus mode with the remaining time and the progress through the intervals"
  - "The device while the timer is being set"
  - "Inside: circuit board, rotary encoder and battery"
  - "The project poster"
  - "The sleeping timer in a hand"
  - "The custom circuit board, version 2"
  - "Wireframe of the case"
  - "Render of the case"
---

TOMA-TO is a small focus timer for the Pomodoro Technique that helps you study without apps, notifications or blinking numbers. I built it between April and July 2025 in the course "Digital/Physical Prototyping" of my Human Factors master's at Furtwangen University.

## Brief

The topic of the prototyping challenge was "Sonic UX: smart everyday helpers with interactive sound". My answer: a device of its own for concentration that stays quiet in the background and gives feedback with short sounds instead of a harsh buzzer.

## Approach

Everything is operated with a single rotary push button: turning changes the value, pressing starts, a long press switches between focus time and intervals. A tomato avatar on the e-paper display gives the device character. I drew the avatars, icons and title font pixel by pixel in Aseprite.

Inside are a XIAO ESP32-C6, a DFPlayer Mini for the sounds, a 2.7" e-paper display and a 1200 mAh battery. I designed the circuit board in EasyEDA and adapted its shape to the case in the second version. The case was modelled in Shapr3D and 3D-printed. The firmware is an Arduino sketch.

## Interaction

A long press does not cancel the timer right away: it pauses it and asks first, so nothing is lost by accident. After 30 seconds without input the device goes into deep sleep, and a press wakes it up. Settings and volume are kept. The parts are arranged so that each can be exchanged on its own.

<!--
## Challenges

What did not work at first (display, sound, board V1, case)? How did you solve it?
-->

## Result

A working, portable, battery-powered timer, with an optional strap and carabiner. The project is published as open hardware, with firmware, board files and all printed parts.

<!--
## Learnt

What do you take away from the project?
-->
