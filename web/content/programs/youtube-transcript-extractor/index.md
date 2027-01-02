---
title: YouTube Transcript Extractor
summary: Fetches the transcript of any YouTube video, cleans it into readable paragraphs and exports it as TXT or PDF — a small native desktop app for Windows, macOS and Linux, built with Rust and Slint.
date: 2027-01-02
order: 2
icon: /images/programs/youtube-transcript-extractor/icon.webp
cover: /images/programs/youtube-transcript-extractor/cover.webp
platforms: [Windows, macOS, Linux]
status: v2.0.1
tags: [Rust, Slint, PDF]
stores:
  download: https://github.com/MrJSA/YouTubeTranscribeExtractor/releases/latest
  source: https://github.com/MrJSA/YouTubeTranscribeExtractor
  wiki: https://github.com/MrJSA/YouTubeTranscribeExtractor/wiki
screenshots:
  - /images/programs/youtube-transcript-extractor/01-transcript.webp
---

## What it is

YouTube Transcript Extractor turns the captions of a YouTube video into clean text you can actually read. Paste a
link or a video ID, press Enter, and it fetches the transcript, removes the timestamps and joins the lines into
paragraphs. The result can be copied or saved as a TXT or PDF file, named after the video.

It is one standalone program for **Windows, macOS and Linux**, with no Python or other runtime to install.

## What it does

| Feature | What it means |
| :--- | :--- |
| Any link | Standard links, `youtu.be`, Shorts, live videos or the 11-character video ID |
| Languages | Lists every manual and auto-generated caption track and switches between them |
| Cleaning | Removes timestamps, optionally strips notes like `[Music]` or `[Applause]` and tidies the spacing |
| Paragraphs | Starts a new paragraph where the speaker pauses, with an adjustable pause length (10 seconds by default) |
| Export | Copy to the clipboard, or save as UTF-8 TXT or A4 PDF, named after the video |
| Unicode | Umlauts and other international characters work in the app, the TXT and the PDF |
| Status | Fetching runs in the background, with live status and a word and character count |

## How it is built

The program is written entirely in **Rust** with a **Slint** interface. It reads the caption tracks straight from
YouTube in its own code, cleans them with a small text processor and writes the PDF with `genpdf`, using the fonts
installed on the computer. Fetching runs on a background thread, so the window stays responsive. Each release is
built and tested for Windows, macOS and Linux by GitHub Actions.

YouTube Transcript Extractor is free software under the **GPL-3.0**.
