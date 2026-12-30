---
title: HeartNote
summary: Ein kuratiertes, selbst gehostetes Kochbuch mit 121 gelingsicheren Alltagsrezepten — Portionsrechner, Schritt-Timer, Einkaufsliste und Kochmodus, auf Deutsch und Englisch.
category: Software
tags: [SvelteKit, Rust, SQLite]
links:
  - label: HeartNote öffnen
    href: https://heartnote.mrjsa.com
    icon: globe
---

## Worum es geht

HeartNote ist mein Kochbuch im Web: eine kuratierte Sammlung von Alltagsrezepten, die beim ersten Mal gelingen —
von der lange geschmorten Bolognese und dem Kartoffelsalat bis zu Ramen, Gyoza und Zimtschnecken. Viele Rezepte gibt
es in mehreren Varianten an einem Ort — klassisch und vegetarisch oder vegan, oder eine schnelle Feierabendversion
neben der ausführlichen fürs Wochenende.

Es ist für die Küche gebaut, nicht zum Scrollen: keine Lebensgeschichten über dem Rezept, nur die Zutaten, die
Schritte und die Werkzeuge, die beim Kochen helfen. Alles lässt sich ohne Konto ansehen.

## Was es bietet

| Bereich            | Was man bekommt                                                                                      |
| ------------------ | ---------------------------------------------------------------------------------------------------- |
| Rezepte            | 121 Rezepte — Hauptgerichte, Beilagen, Suppen, Pasta, Saucen, Backen, Frühstück und Desserts, dazu japanische, koreanische, indische und weitere asiatische Gerichte |
| Gerichte finden    | Suche nach Gericht oder Zutat; Filter nach Kategorie, Ernährung, Schwierigkeit und Gesamtzeit; Karten oder Fotowand |
| Ernährung          | Kennzeichnung vegetarisch, vegan, glutenfrei, proteinreich und schnell (unter 30 Minuten) bei jedem Rezept |
| Portionen          | Portionszahl ändern, und alle Zutatenmengen werden neu berechnet                                     |
| Kochen             | Kochmodus, ein Timer bei jedem Schritt mit Zeitangabe, Schritte abhaken, Küchennotizen und Nährwerte pro Portion |
| Planen             | Einkaufsliste aus jedem Rezept, Favoriten, Teilen und eine saubere Druckansicht                      |
| Sprachen           | Alle Rezepte und die ganze Oberfläche auf Deutsch und Englisch, dazu helles und dunkles Design       |

## Wie es gebaut ist

Das Frontend ist SvelteKit und wird von einem Rust-Backend mit eigener API und einer lokalen SQLite-Datenbank
ausgeliefert. Der Server schreibt Titel, Beschreibung und Vorschaubild jedes Rezepts direkt in die Seite, damit geteilte
Links richtig aussehen und Suchmaschinen jedes Rezept einzeln finden. Alle Schriften, Bilder und Skripte kommen von
meinem eigenen Server, mit strengen Sicherheits-Headern davor.

Zum Lesen der Rezepte braucht es weder Konto noch Tracking. Damit das Kochbuch kostenlos bleibt, kann es
Google-Werbung zeigen — aber erst, nachdem Besucher in einem Einwilligungsdialog zugestimmt haben; Design, Sprache,
Favoriten und Einkaufsliste bleiben im Browser.
