---
title: PwnPi
summary: USB and wireless pentest firmware for the Raspberry Pi Zero W and Zero 2 W, built from scratch in Rust, Svelte 5 and Buildroot — inspired by P4wnP1 A.L.O.A., with DuckyScript 3.0, a composite USB gadget and a web console.
date: 2026-12-29
order: 5
category: Software
status: v0.1.0
featured: true
cover: /images/projects/pwnpi.webp
tags: [Rust, Svelte, Buildroot, Raspberry Pi]
links:
  - label: Download latest release
    href: https://github.com/MrJSA/PwnPi/releases/latest
    icon: arrow
  - label: Source on GitHub
    href: https://github.com/MrJSA/PwnPi
    icon: github
  - label: Quick start
    href: https://github.com/MrJSA/PwnPi/blob/main/docs/QUICKSTART.md
    icon: file
---

## What it is

PwnPi turns a Raspberry Pi Zero W or Zero 2 W into a small USB and wireless tool for security testing. Plugged into
a computer, it can act as a network adapter, keyboard, mouse, serial port or USB drive — or several at once — and it
is controlled from a web console over USB, Wi-Fi or Bluetooth.

It takes its ideas and feature set from **P4wnP1 A.L.O.A.**, which has become fragile over time: Kali no longer
offers the image, and most of the remaining forks are unmaintained. Instead of patching the old Go and Raspbian
stack, I rebuilt it from the ground up so it is fast, secure and works reliably out of the box.

> **Authorized testing only.** PwnPi is meant for penetration testing, lab research and education on systems you own
> or have explicit written permission to test.

## What it does

| Area                    | Features                                                                                              |
| ----------------------- | ----------------------------------------------------------------------------------------------------- |
| USB gadget              | RNDIS, CDC ECM, HID keyboard and mouse, USB serial, mass storage (64 MB–4 GB or CD-ROM ISO), live endpoint meter, custom VID/PID |
| HID & DuckyScript       | DuckyScript 1.0, 2.0 and 3.0, international keyboard layouts, a script library per OS with drag and drop, mouse jiggler |
| Templates               | Save USB, Wi-Fi, Bluetooth, network, trigger and sequence settings as profiles; deploy in one click   |
| Triggers & sequences    | Chain scripts and actions with delays — on USB connect, DHCP lease, boot, Wi-Fi AP start or a GPIO button |
| Wi-Fi & Bluetooth       | WPA2 access point with a random per-device key, client mode with AP failover, Bluetooth network bridge |
| System                  | Live log viewer, backup and restore, optional HTTPS, LED and GPIO controls, password change           |

![USB gadget page with the endpoint budget](/images/projects/pwnpi/usb-gadget.webp)

![HID keyboard, DuckyScript library and mouse](/images/projects/pwnpi/hid-duckyscript.webp)

![Triggers and multi-step action sequences](/images/projects/pwnpi/triggers-sequences.webp)

## How it is built

- **Rust daemon and CLI** — the USB gadget manager, the DuckyScript engine, networking, triggers and a
  password-protected REST API, all in one fast-booting Rust process with a small memory footprint.
- **Svelte 5 web console** — compiled to a static bundle of about 45 KB (gzipped) that the daemon serves itself,
  so there is no Node.js on the Pi.
- **Buildroot images** — minimal images for the Pi Zero W and Zero 2 W with an SD card partition that grows to the
  full card on first boot, unique credentials generated per device and the usual pentest and diagnostic tools
  preinstalled.

PwnPi is open source under the GPL-3.0 licence.
