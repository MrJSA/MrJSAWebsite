---
title: Lax Vox Voice Guide
summary: An evidence-based guide to the Lax Vox water-resistance tube technique — 16 chapters on how it works, setup, dosage and safety, with 22 progressive exercises and five ready-to-use routines, in English and German.
date: 2026-12-15
order: 4
category: Audio
status: Live
featured: true
cover: /images/projects/laxvox-manual.webp
tags: [SvelteKit, Rust, Docker]
links:
  - label: Read the guide
    href: https://laxvox.mrjsa.com
    icon: file
  - label: Source on GitHub
    href: https://github.com/MrJSA/LaxVox-Manual
    icon: github
---

## What it is

The Lax Vox Voice Guide is a practical, evidence-based reference for the Lax Vox technique: phonating through a
silicone tube into a bottle of water, one of the semi-occluded vocal tract (SOVT) exercises. It explains how the
water's backpressure and the bubbles work on the voice, how to set it up, how long to practise and when not to use
it — and then puts it into practice with 22 progressive exercises and five ready-to-use routines for singers,
speakers and teachers.

Every claim is backed by the studies, clinical guidelines and manuals listed in the last chapter. The guide is for
education and healthy-voice self-care; it is not medical advice and does not replace an ENT doctor or a
speech-language pathologist.

## What it covers

| #     | Chapter                                  | Focus                                                                     |
| ----- | ---------------------------------------- | ------------------------------------------------------------------------- |
| 01    | What is Lax Vox?                         | The name, "form follows function", from glass tubes to the silicone tube  |
| 02    | Equipment & tube care                    | Tube length and diameter, the right bottle, cleaning and replacing        |
| 03    | How it works                             | Hydrostatic backpressure, the bubble massage, lower impact stress         |
| 04    | Water depth                              | Why 1–5 cm relaxes and 10–18 cm loads, finding your sweet spot            |
| 05    | Lax Vox vs. other SOVT tools             | Tube vs. straw, glass tube, mask and lip trill — which tool when          |
| 06    | What the research shows                  | Singers, teachers, voice disorders — what is proven and what is not       |
| 07    | Setup & the five-step protocol           | Bottle, tube, the "kiss" lip seal, the Sihvo & Denizoglu protocol         |
| 08    | Dosage & session length                  | 2–5 minutes, 3–5 times a day, micro-resets, the fatigue threshold         |
| 09    | Troubleshooting                          | No bubbles, puffed cheeks, jaw or throat strain — cause and quick fix     |
| 10    | Safety & when to see a doctor            | Contraindications, hygiene, the 4-week rule and red flags                 |
| 11–14 | Exercise library                         | 22 exercises: foundation, pitch & range, dynamics, carryover into speech  |
| 15    | Ready-to-use routines                    | Warm-up, cool-down, teacher micro-reset, range builder, return after a cold |
| 16    | Sources & further reading                | Studies, guidelines, manuals and patient leaflets by topic                |

## How it is built

The guide shares its stack and design with my [X32 / M32 Field Guide](/projects/x32-manual/): every chapter is
written in Markdown and prerendered to static HTML with SvelteKit, with a full-text search that loads on demand, a
chapter sidebar, real tables, rounded gradient cards and drifting wave lines behind every page. Social preview
images, structured data and English / German alternates are on every page.

A tiny Rust (axum) server delivers precompressed Brotli/Gzip files with strict security headers from a read-only
`scratch` container of about 15 MB. No cookies, no trackers, no database — just fast pages to open on the phone
next to the water bottle.
