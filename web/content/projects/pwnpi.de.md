---
title: PwnPi
summary: USB- und Funk-Pentest-Firmware für den Raspberry Pi Zero W und Zero 2 W, von Grund auf neu gebaut in Rust, Svelte 5 und Buildroot — inspiriert von P4wnP1 A.L.O.A., mit DuckyScript 3.0, kombiniertem USB-Gadget und Web-Konsole.
category: Software
tags: [Rust, Svelte, Buildroot, Raspberry Pi]
links:
  - label: Neueste Version herunterladen
    href: https://github.com/MrJSA/PwnPi/releases/latest
    icon: arrow
  - label: Quellcode auf GitHub
    href: https://github.com/MrJSA/PwnPi
    icon: github
  - label: Schnellstart
    href: https://github.com/MrJSA/PwnPi/blob/main/docs/QUICKSTART.md
    icon: file
---

## Worum es geht

PwnPi macht aus einem Raspberry Pi Zero W oder Zero 2 W ein kleines USB- und Funk-Werkzeug für Sicherheitstests.
An einen Computer angesteckt, kann er sich als Netzwerkadapter, Tastatur, Maus, serielle Schnittstelle oder
USB-Laufwerk ausgeben — auch mehreres gleichzeitig — und wird über eine Web-Konsole per USB, WLAN oder Bluetooth
gesteuert.

Ideen und Funktionsumfang stammen von **P4wnP1 A.L.O.A.**, das mit der Zeit brüchig geworden ist: Kali bietet das
Image nicht mehr an, und die meisten verbliebenen Forks werden nicht mehr gepflegt. Statt den alten Go- und
Raspbian-Stack zu flicken, habe ich alles von Grund auf neu gebaut — schnell, sicher und zuverlässig ab dem ersten
Start.

> **Nur für autorisierte Tests.** PwnPi ist für Penetrationstests, Laborforschung und Ausbildung gedacht — auf eigenen
> Systemen oder mit ausdrücklicher schriftlicher Erlaubnis.

## Was es kann

| Bereich                 | Funktionen                                                                                            |
| ----------------------- | ----------------------------------------------------------------------------------------------------- |
| USB-Gadget              | RNDIS, CDC ECM, HID-Tastatur und -Maus, USB-Seriell, Massenspeicher (64 MB–4 GB oder CD-ROM-ISO), Live-Endpunktanzeige, eigene VID/PID |
| HID & DuckyScript       | DuckyScript 1.0, 2.0 und 3.0, internationale Tastaturlayouts, Skript-Bibliothek je Betriebssystem mit Drag & Drop, Maus-Jiggler |
| Vorlagen                | USB-, WLAN-, Bluetooth-, Netzwerk-, Trigger- und Sequenz-Einstellungen als Profile speichern und mit einem Klick aktivieren |
| Trigger & Sequenzen     | Skripte und Aktionen mit Verzögerungen verketten — bei USB-Verbindung, DHCP-Lease, Start, WLAN-AP-Start oder GPIO-Taster |
| WLAN & Bluetooth        | WPA2-Access-Point mit zufälligem Schlüssel je Gerät, Client-Modus mit AP-Failover, Bluetooth-Netzwerkbrücke |
| System                  | Live-Log-Ansicht, Sicherung und Wiederherstellung, optional HTTPS, LED- und GPIO-Steuerung, Passwortwechsel |

![USB-Gadget-Seite mit Endpunkt-Budget](/images/projects/pwnpi/usb-gadget.webp)

![HID-Tastatur, DuckyScript-Bibliothek und Maus](/images/projects/pwnpi/hid-duckyscript.webp)

![Trigger und mehrstufige Aktionssequenzen](/images/projects/pwnpi/triggers-sequences.webp)

## Wie es gebaut ist

- **Rust-Daemon und CLI** — USB-Gadget-Verwaltung, DuckyScript-Engine, Netzwerk, Trigger und eine
  passwortgeschützte REST-API in einem schnell startenden Rust-Prozess mit wenig Speicherbedarf.
- **Svelte-5-Web-Konsole** — kompiliert zu einem statischen Paket von etwa 45 KB (gzip), das der Daemon selbst
  ausliefert, also ohne Node.js auf dem Pi.
- **Buildroot-Images** — schlanke Images für den Pi Zero W und Zero 2 W mit einer SD-Partition, die beim ersten Start
  auf die volle Kartengröße wächst, eigenen Zugangsdaten je Gerät und vorinstallierten Pentest- und
  Diagnosewerkzeugen.

PwnPi ist Open Source unter der GPL-3.0-Lizenz.
