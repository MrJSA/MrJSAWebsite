---
title: Lax Vox Stimm-Leitfaden
summary: Ein evidenzbasierter Leitfaden zur Lax-Vox-Wasserschlauch-Technik — 16 Kapitel zu Wirkung, Aufbau, Dosierung und Sicherheit, mit 22 aufbauenden Übungen und fünf fertigen Routinen, auf Deutsch und Englisch.
category: Audio
tags: [SvelteKit, Rust, Docker]
links:
  - label: Leitfaden lesen
    href: https://laxvox.mrjsa.com/de/
    icon: file
  - label: Quellcode auf GitHub
    href: https://github.com/MrJSA/LaxVox-Manual
    icon: github
---

## Worum es geht

Der Lax Vox Stimm-Leitfaden ist eine praxisnahe, evidenzbasierte Referenz zur Lax-Vox-Technik: Phonieren durch einen
Silikonschlauch in eine Flasche Wasser, eine der Übungen mit teilweise verschlossenem Ansatzrohr (SOVT). Er erklärt,
wie Gegendruck und Blasen auf die Stimme wirken, wie man alles aufbaut, wie lange man übt und wann man es lassen
sollte — und setzt das mit 22 aufbauenden Übungen und fünf fertigen Routinen für Singende, Sprechende und Lehrkräfte
in die Praxis um.

Jede Aussage stützt sich auf die Studien, klinischen Leitlinien und Handbücher im letzten Kapitel. Der Leitfaden dient
der Information und der Pflege einer gesunden Stimme; er ist keine medizinische Beratung und ersetzt weder
HNO-Ärztin oder HNO-Arzt noch Logopädie.

## Was er abdeckt

| #     | Kapitel                                  | Schwerpunkt                                                                    |
| ----- | ---------------------------------------- | ------------------------------------------------------------------------------ |
| 01    | Was ist Lax Vox?                         | Der Name, „Form folgt Funktion“, vom Glasrohr zum Silikonschlauch              |
| 02    | Ausrüstung & Schlauchpflege              | Schlauchlänge und Durchmesser, die passende Flasche, Reinigen und Ersetzen     |
| 03    | So wirkt es                              | Hydrostatischer Gegendruck, die Blasen-Massage, geringere Aufprallkräfte       |
| 04    | Eintauchtiefe                            | Warum 1–5 cm entspannen und 10–18 cm belasten, den Sweet Spot finden           |
| 05    | Lax Vox vs. andere SOVT-Übungen          | Schlauch vs. Strohhalm, Glasrohr, Maske und Lippenflattern                     |
| 06    | Was die Forschung zeigt                  | Singende, Lehrkräfte, Stimmstörungen — was belegt ist und was nicht            |
| 07    | Aufbau & das Fünf-Schritte-Protokoll     | Flasche, Schlauch, der „Kuss“-Lippenschluss, das Protokoll nach Sihvo & Denizoglu |
| 08    | Dosierung & Übungsdauer                  | 2–5 Minuten, 3–5-mal täglich, Mikro-Resets, die Ermüdungsschwelle              |
| 09    | Typische Fehler & Lösungen               | Keine Blasen, aufgeblähte Wangen, Kiefer- oder Halsdruck — Ursache und Lösung  |
| 10    | Sicherheit & wann zum Arzt               | Gegenanzeigen, Hygiene, die 4-Wochen-Regel und Warnzeichen                     |
| 11–14 | Übungsbibliothek                         | 22 Übungen: Grundlagen, Tonhöhe & Umfang, Dynamik, Transfer ins Sprechen       |
| 15    | Fertige Trainingsroutinen                | Warm-up, Cool-down, Mikro-Reset für Lehrkräfte, Umfangstraining, nach dem Infekt |
| 16    | Quellen & weiterführende Literatur       | Studien, Leitlinien, Handbücher und Patienteninformationen nach Thema          |

## Wie er gebaut ist

Der Leitfaden teilt sich Stack und Design mit meinem [X32 / M32 Praxishandbuch](/de/projects/x32-manual/): Jedes
Kapitel ist in Markdown geschrieben und wird mit SvelteKit zu statischem HTML vorgerendert — mit einer Volltextsuche,
die erst bei Bedarf lädt, Kapitel-Seitenleiste, echten Tabellen, abgerundeten Karten mit Farbverläufen und treibenden
Wellenlinien hinter jeder Seite. Vorschaubilder für soziale Netzwerke, strukturierte Daten und deutsch-englische
Sprachverweise sind auf jeder Seite dabei.

Ein winziger Rust-Server (axum) liefert vorkomprimierte Brotli/Gzip-Dateien mit strengen Sicherheits-Headern aus einem
schreibgeschützten `scratch`-Container von etwa 15 MB. Keine Cookies, keine Tracker, keine Datenbank — nur schnelle
Seiten, die man neben der Wasserflasche auf dem Handy öffnet.
