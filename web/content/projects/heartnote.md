---
title: HeartNote
summary: A curated, self-hosted cookbook with 121 reliable everyday recipes — portion calculator, step timers, shopping list and cook mode, in English and German.
date: 2026-12-30
order: 6
category: Software
status: Live
featured: true
cover: /images/projects/heartnote.webp
tags: [SvelteKit, Rust, SQLite]
links:
  - label: Open HeartNote
    href: https://heartnote.mrjsa.com
    icon: globe
---

## What it is

HeartNote is my cookbook on the web: a curated collection of everyday recipes that work the first time, from a
slow-simmered Bolognese and German potato salad to ramen, gyoza and cinnamon rolls. Many recipes come in several
variations in one place — classic and vegetarian or vegan, or a quick weeknight version next to the slow weekend one.

It is built for the kitchen, not for scrolling: no life stories above the recipe, just the ingredients, the steps
and the tools that help while cooking. You can browse everything without an account.

## What it covers

| Area               | What you get                                                                                         |
| ------------------ | ---------------------------------------------------------------------------------------------------- |
| Recipes            | 121 recipes — mains, sides, soups, pasta, sauces, baking, breakfast and desserts, plus Japanese, Korean, Indian and other Asian dishes |
| Finding a dish     | Search by dish or ingredient; filter by category, diet, difficulty and total time; cards or a photo wall |
| Diets              | Vegetarian, vegan, gluten-free, high-protein and quick (under 30 minutes) labels on every recipe      |
| Portions           | Change the servings and every ingredient amount is recalculated                                      |
| Cooking            | Cook mode, a timer on every timed step, ticking off steps as you go, kitchen notes and nutrition per serving |
| Planning           | A shopping list filled from any recipe, favorites, sharing and a clean print layout                  |
| Languages          | Every recipe and the whole interface in English and German, plus light and dark mode                |

## How it is built

The frontend is SvelteKit, served by a Rust backend with its own API and a local SQLite database. The server writes
the title, description and share image of every recipe into the page itself, so links look right when they are
shared and search engines see each recipe on its own. All fonts, images and scripts come from my own server, with
strict security headers in front.

Reading recipes needs no account and no tracking. To keep the cookbook free it can show Google ads, but only after
visitors agree in a consent dialog; theme, language, favorites and the shopping list stay in the browser.
