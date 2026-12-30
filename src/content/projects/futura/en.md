---
title: Futura
summary: A wireless low-profile keyboard with an exposed circuit board, a German ISO layout and self-printed keycaps.
coverAlt: Render of the keyboard with black keycaps, a silver knob and orange light
links:
  github: Project on GitHub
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
---

Futura is the keyboard I wanted and could not buy anywhere: wireless, flat and made for the Mac, with a German ISO layout, in white with orange accents. I started in May 2026 and finished the project in December 2026.

## Why

My first mechanical keyboard was a cheap 60% gaming board with a high profile and an ANSI layout. When I started studying I got a MacBook, and since then I have liked typing on flat keys best. Apple's Magic Keyboard was too expensive for me, though, and could not be customised.

The NuPhy Air75 V2 had the best typing feel, but it was ANSI. I type blind with ten fingers and still kept searching for symbols. With the Lofree Flow Lite I had ISO-DE back. But I found hardly any keycaps that fit it. I also kept hitting the screenshot key above Backspace, and everything carried both Mac and Windows legends.

Then I came across Work Louder. The KNOB was exactly my style in silver, white and orange, but it was ANSI and beyond my budget. The XYZ Work Board has its circuit board out in the open on a printed stand, but it is ortholinear and black. So I wanted to build a keyboard of my own that brought together what I liked about both.

## Approach

My keyboard was to be wireless and low-profile, with an ISO-DE layout, Mac symbols only and every key my MacBook has, in a normal staggered arrangement. I also wanted the open build of the Work Board and keycaps modelled on the KNOB. I chose the XIAO BLE as the controller. I knew it from a video about a ZMK keyboard, and I did not yet trust myself to design a board around a bare microcontroller.

I designed the circuit board in KiCad and the mechanical parts in Shapr3D. The firmware is ZMK with a module of my own for the status LEDs and for fading the backlight softly in and out. The frame, stabilizers, knobs and keycaps are 3D-printed, and the plate is laser-cut from 1.5 mm acrylic. I soldered the prototype by hand.

## Challenges

Low-profile, plate-mounted stabilizers were not for sale anywhere. I designed them myself and went through many iterations. Only the wires come from a regular set.

I wanted no traces visible on the front, so I had to place every part precisely and route the board carefully.

The XIAO sat in a spot where its USB port was awkward to reach for charging. I added a USB-C port with its own charger IC. I searched for a long time and found no existing example of this.

With the keycaps I kept experimenting until the legends from the 0.2 mm nozzle were easy to read and the caps felt good.

## Result

The result is a wireless 75% keyboard with 80 keys in ISO-DE, hot-swap switches by Lofree, a rotary encoder and orange underglow from 26 LEDs. It weighs 417 g, is 2.3 cm high without the knob and tilts to 5° on magnetic feet.

## Learnt

I got better at PCB design. And I learnt that if you do not give up, you do arrive at a solution you are happy with.

I also got better at turning what bothers me about other products into clear requirements. Documenting the project taught me what others need to build the keyboard themselves, from the parts list and production files to the licence.
