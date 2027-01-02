---
summary: Wandelt Disc-Images und ROMs von Retro-Spielen für Emulatoren und echte Konsolen um — CHD, CSO, ZSO, RVZ, WBFS, PBP, VCD und M3U in einem schnellen, nativen Programm für Windows, macOS und Linux, ohne externe Tools.
---

## Worum es geht

Retro Game Converter wandelt Disc-Images und ROMs von Retro-Spielen in die Formate um, die Emulatoren und echte
Konsolen erwarten. Konsole und Umwandlung auswählen, einzelne Dateien oder ganze Ordner hineinziehen, und das
Programm wandelt den ganzen Stapel parallel auf allen CPU-Kernen um.

Es ist ein eigenständiges Programm für **Windows, macOS und Linux**. Alle Umwandlungen sind eingebaut, man muss also
weder `chdman`, `maxcso`, `psxpackager` noch `DolphinTool` suchen und mitliefern. Es ist für PC-Archive und Emulatoren
gedacht, aber auch für echte Hardware: Laufwerksemulatoren, Flashcarts und Custom-Firmware wie xStation, Fenrir,
GDEMU, Terraonion MODE, OPL, Swiss, Nintendont, USB Loader GX, EverDrive-64 und FXPAK Pro.

## Konsolen und Formate

| Konsole | Umwandlung | Für |
| :--- | :--- | :--- |
| PlayStation 1 | CUE / ISO ↔ CHD | Emulatoren, PC-Archiv, xStation, PS3 webMAN MOD |
| PlayStation 1 | CUE / ISO / M3U → PBP | EBOOT.PBP mit einer oder mehreren Discs für PSP, DuckStation, RetroArch |
| PlayStation 1 | CUE / ISO → VCD | PS2 POPStarter |
| PlayStation 2 | ISO ↔ ZSO | OPL, MX4SIO, Neutrino |
| PlayStation 2 | ISO ↔ CHD (DVD) | PCSX2, OPL, interne PS3-Festplatte |
| PSP | ISO ↔ CSO | PSP-Custom-Firmware, PPSSPP |
| Sega Saturn | CUE ↔ CHD | Fenrir, Terraonion MODE, Emulatoren |
| Sega Dreamcast | GDI ↔ CHD | GDEMU, Terraonion MODE, Flycast |
| GameCube | RVZ / GCZ / WBFS → ISO | Swiss und Nintendont, in deren Ordnerstruktur |
| GameCube / Wii | ISO / GCM / WBFS → RVZ | Dolphin |
| Wii | ISO / RVZ / GCZ → WBFS | USB Loader GX, aufgeteilt für die 4-GB-Grenze von FAT32 |
| Nintendo 64 | V64 / N64 → Z64 | EverDrive-64 |
| SNES | SMC / SFC → sauberes SFC | FXPAK Pro / SD2SNES Pro |
| Mehrere Discs | M3U-Playlists | Fasst die Discs jedes Spiels automatisch zusammen |

## Sicher gebaut

- **Keine halb geschriebenen Dateien** — jede Ausgabe wird zuerst in einen temporären Ordner geschrieben und erst an
  ihren Platz verschoben, wenn sie fertig ist. Abbrechen, ein Fehler oder das Schließen des Fensters hinterlässt
  nichts Kaputtes.
- **Geprüft vor dem Löschen** — mit der Option *Delete source on success* werden CHD-, CSO-, ZSO- und RVZ-Dateien vollständig
  zurückgelesen und mit der Quelle verglichen, bevor die Quelle entfernt wird.
- **Beschädigte Dateien werden gemeldet** — beim Entpacken werden die CHD-Prüfsummen kontrolliert, eine beschädigte
  CHD ergibt also einen Fehler statt eines kaputten Images.
- **Für große Stapel gemacht** — Dateien oder verschachtelte Ordner per Drag & Drop, Speichern neben der Quelle oder
  in einem Ausgabeordner, vorhandene Dateien überspringen und M3U-Playlists für Spiele mit mehreren Discs direkt nach
  dem Umwandeln anlegen.

## Wie es gebaut ist

Das Programm ist komplett in **Rust** geschrieben, mit einer Oberfläche in **Slint**. Für CHD sowie GameCube- und
Wii-Images nutzt es Rust-Bibliotheken, für CSO, ZSO, PBP, VCD, die ROM-Werkzeuge und die Playlists meinen eigenen
Code. Alle Umwandlungen haben bitgenaue Hin-und-zurück-Tests, dazu Tests für beschädigte Dateien, Abbrechen und den
Schutz der Quelldateien. Jeder Push wird unter Windows, macOS und Linux gebaut und getestet, und jede Version wird
von dort veröffentlicht.

Retro Game Converter ist freie Software unter der **GPL-3.0**.
