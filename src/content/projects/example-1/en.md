---
# Sample text for the project window. Replace everything in this file with your own.
title: Example project one
summary: A compact wireless keyboard, designed and built from the first sketch to the last key cap.
coverAlt: Render of the keyboard with black keycaps, a silver knob and orange light
links:
  github: Code on GitHub
  demo: Live demo
gallery:
  - "Typing on the finished keyboard, orange light under the case"
  - "Render on a light background"
  - "Render on a dark background with orange light"
  - "The layers: keycaps, switches, circuit board and case parts"
  - "The knob up close"
  - "The keycaps up close"
  - "The finished keyboard on the desk"
  - "Render on the desk with mouse and monitors"
  - "Render in front of the two monitor arms"
  - "Render of the whole workspace"
---

A keyboard for people who write and code all day: small, quiet and with exactly as many keys as are needed. (Sample text.)

## Problem

Most keyboards are built for a data sheet, not for a person. The brief was a compact board that feels good over a whole working day, lasts weeks on one charge and looks like it belongs on a desk.

The limits: a budget of a few hundred euros, parts that can be ordered by one person, no special tools, and a deadline of one semester. It also had to be repairable, so that the keyboard stays useful for years.

## Approach

Small and cheap tests first: paper and foam models for the size, then 3D-printed cases for angle and height, and only then the circuit board. The idea was to be wrong early, when being wrong costs a few cents.

I taught myself circuit design and firmware along the way: KiCad from tutorials, QMK from its source code, and enclosure design by taking apart other keyboards.

## Setbacks

The first circuit board did not work at all: one connector was mirrored. The second one worked but drained the battery in two days because a chip never went to sleep.

I solved it by measuring instead of guessing: a cheap current meter showed where the power went, and a checklist for every new revision (footprints printed 1:1 and held against the real parts) ended the mirrored-part mistakes.

## Result

A 65 percent wireless keyboard with hot-swappable switches, an aluminium frame and a battery that lasts about three weeks. It is measurably quiet (about 8 dB less than the previous board) and has been the everyday keyboard since the third revision.

## Learnt

Hardware punishes assumptions: a few tenths of a millimetre decide whether a key feels right. It changed how I work: build the smallest testable piece first, measure, then decide.
