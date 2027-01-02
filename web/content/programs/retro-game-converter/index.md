---
title: Retro Game Converter
summary: Converts retro game disc images and ROMs for emulators and real consoles — CHD, CSO, ZSO, RVZ, WBFS, PBP, VCD and M3U in one fast native app for Windows, macOS and Linux, with no external tools.
date: 2027-01-01
order: 1
icon: /images/programs/retro-game-converter/icon.webp
cover: /images/programs/retro-game-converter/cover.webp
platforms: [Windows, macOS, Linux]
status: v0.2.1
tags: [Rust, Slint, CHD, Emulation]
stores:
  download: https://github.com/MrJSA/Retro-Game-Converter/releases/latest
  source: https://github.com/MrJSA/Retro-Game-Converter
  wiki: https://github.com/MrJSA/Retro-Game-Converter/wiki
screenshots:
  - /images/programs/retro-game-converter/01-overview.webp
  - /images/programs/retro-game-converter/02-batch-conversion.webp
  - /images/programs/retro-game-converter/03-wii-wbfs-fat32.webp
---

## What it is

Retro Game Converter turns retro game disc images and ROMs into the formats that emulators and real consoles
expect. Pick the console and the conversion, drop in single files or whole folders, and it converts the entire
batch in parallel across all CPU cores.

It is one standalone program for **Windows, macOS and Linux**. Every conversion engine is built into it, so there is
no need to find and bundle `chdman`, `maxcso`, `psxpackager` or `DolphinTool`. It is made for PC archives and
emulators as well as real hardware: optical drive emulators, flashcarts and custom firmware such as xStation, Fenrir,
GDEMU, Terraonion MODE, OPL, Swiss, Nintendont, USB Loader GX, EverDrive-64 and FXPAK Pro.

## Consoles and formats

| Console | Conversion | For |
| :--- | :--- | :--- |
| PlayStation 1 | CUE / ISO ↔ CHD | Emulators, PC archive, xStation, PS3 webMAN MOD |
| PlayStation 1 | CUE / ISO / M3U → PBP | Single and multi-disc EBOOT.PBP for PSP, DuckStation, RetroArch |
| PlayStation 1 | CUE / ISO → VCD | PS2 POPStarter |
| PlayStation 2 | ISO ↔ ZSO | OPL, MX4SIO, Neutrino |
| PlayStation 2 | ISO ↔ CHD (DVD) | PCSX2, OPL, PS3 internal HDD |
| PSP | ISO ↔ CSO | PSP custom firmware, PPSSPP |
| Sega Saturn | CUE ↔ CHD | Fenrir, Terraonion MODE, emulators |
| Sega Dreamcast | GDI ↔ CHD | GDEMU, Terraonion MODE, Flycast |
| GameCube | RVZ / GCZ / WBFS → ISO | Swiss and Nintendont, in their folder layout |
| GameCube / Wii | ISO / GCM / WBFS → RVZ | Dolphin |
| Wii | ISO / RVZ / GCZ → WBFS | USB Loader GX, split for FAT32's 4 GB limit |
| Nintendo 64 | V64 / N64 → Z64 | EverDrive-64 |
| SNES | SMC / SFC → clean SFC | FXPAK Pro / SD2SNES Pro |
| Multi-disc | M3U playlists | Groups the discs of each game automatically |

## Safe by design

- **No half-written files** — every output is written to a temporary folder first and only moved into place when
  it is complete. Cancelling, an error or closing the window leaves nothing broken behind.
- **Checked before deleting** — with *Delete source on success*, CHD, CSO, ZSO and RVZ files are read back in full
  and compared with the source before the source is removed.
- **Damaged files are reported** — CHD checksums are verified on extraction, so a damaged CHD gives an error instead
  of a broken image.
- **Batch friendly** — drag and drop files or nested folders, save next to the source or into one output folder,
  skip existing files and create M3U playlists for multi-disc games right after converting.

## How it is built

The program is written entirely in **Rust** with a **Slint** interface. The converters use Rust libraries for CHD
and for GameCube and Wii images, and my own code for CSO, ZSO, PBP, VCD, the ROM tools and the playlists. All of them
have bit-exact round-trip tests, plus tests for damaged files, cancellation and source protection. Every push is
built and tested on Windows, macOS and Linux, and each release is published from there.

Retro Game Converter is free software under the **GPL-3.0**.
