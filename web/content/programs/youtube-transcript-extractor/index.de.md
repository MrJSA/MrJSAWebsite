---
summary: Holt das Transkript eines YouTube-Videos, macht daraus gut lesbare Absätze und exportiert es als TXT oder PDF — eine kleine, native Desktop-App für Windows, macOS und Linux, gebaut mit Rust und Slint.
---

## Worum es geht

YouTube Transcript Extractor macht aus den Untertiteln eines YouTube-Videos sauberen Text, den man wirklich lesen
kann. Link oder Video-ID einfügen, Enter drücken, und das Programm holt das Transkript, entfernt die Zeitstempel und
fügt die Zeilen zu Absätzen zusammen. Das Ergebnis lässt sich kopieren oder als TXT- oder PDF-Datei speichern,
benannt nach dem Video.

Es ist ein eigenständiges Programm für **Windows, macOS und Linux**, ohne Python oder eine andere Laufzeitumgebung.

## Was es kann

| Funktion | Was das heißt |
| :--- | :--- |
| Jeder Link | Normale Links, `youtu.be`, Shorts, Livestreams oder die 11-stellige Video-ID |
| Sprachen | Zeigt alle manuellen und automatisch erzeugten Untertitelspuren und wechselt zwischen ihnen |
| Bereinigen | Entfernt Zeitstempel, auf Wunsch auch Hinweise wie `[Music]` oder `[Applause]`, und räumt die Abstände auf |
| Absätze | Beginnt einen neuen Absatz, wo eine Sprechpause ist, mit einstellbarer Pausenlänge (standardmäßig 10 Sekunden) |
| Export | In die Zwischenablage kopieren oder als UTF-8-TXT oder A4-PDF speichern, benannt nach dem Video |
| Unicode | Umlaute und andere internationale Zeichen funktionieren in der App, im TXT und im PDF |
| Status | Das Abrufen läuft im Hintergrund, mit Live-Status und Wort- und Zeichenzähler |

## Wie es gebaut ist

Das Programm ist komplett in **Rust** geschrieben, mit einer Oberfläche in **Slint**. Es liest die Untertitelspuren
mit eigenem Code direkt von YouTube, bereinigt sie mit einem kleinen Textprozessor und schreibt das PDF mit `genpdf`,
mit den auf dem Computer installierten Schriften. Das Abrufen läuft in einem Hintergrund-Thread, damit das Fenster
reaktionsschnell bleibt. Jede Version wird von GitHub Actions für Windows, macOS und Linux gebaut und getestet.

YouTube Transcript Extractor ist freie Software unter der **GPL-3.0**.
