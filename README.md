# Aircraft Identifier

**I. Bond, 1985 — completed web restoration, 2026 (v1.0.0)**

## Licence

Copyright (c) 1985 Ian Bond — original BBC BASIC program and drawings.
Copyright (c) 2026 Bond & Pollard Ltd — modern browser implementation.

Released under the MIT Licence. See [LICENSE](LICENSE) for details.

The licence covers the original software and illustrations, not
third-party reference material. See [SOURCES.md](SOURCES.md)
for reference data and acknowledgements.

## Play Online

**[Play Aircraft Identifier](https://bondandpollard.github.io/aircraft-identifier/web/)**

The game runs directly in a modern browser once GitHub Pages is enabled. No installation is required.

Originally written in BBC BASIC for the Acorn Electron, Aircraft Identifier was designed to help the reader recognise different types of airliner. It displays a side-on vector drawing accompanied by aircraft dimensions and performance information. Written before the Web, its original specifications were assembled from the information available at the time; the exact historical reference books are unknown.

The original program is in two parts. `AIRCRAFT` displays the title and Boeing 747 illustration, then chains `IDENTIFIER`, which presents the introduction, numbered menu and aircraft profiles. Fourteen of the twenty drawing procedures contained geometry; six remained empty. Some specification records were incomplete or placeholders.

The web edition preserves the original twenty menu pages, completes the missing six drawings and adds two classic British jetliners: the Vickers VC10 and de Havilland Comet. The A300/A310 page includes two reference variants. All drawings are vector polylines, not photographs. The eight new illustrations are AI-assisted schematic interpretations, not original 1985 artwork or scale engineering drawings.

## Software recovery

The original BBC BASIC programs, AIRCRAFT and IDENTIFIER,
were recovered from audio cassette by converting the
recording to WAV, converting the WAV file to UEF and
extracting the BASIC source code using an emulator.

The original recordings, UEF files and recovered source
code are preserved in the
[BBC BASIC archive](https://github.com/bondandpollard/bbc-basic).

The Aircraft Identifier is the worked example in
[Acorn Software Recovery and Preservation](https://github.com/bondandpollard/bbc-basic/blob/HEAD/RECOVERY.md),
which documents the complete cassette recovery process.

## Release v1.0.0

The author has visually accepted all 22 aircraft illustrations. Six reference-data corrections have been made: Boeing 757-200 cruise speed, Boeing 767-200 engine options, Trident 3B height, Tu-134A typical seating, Caravelle tail identification and standard VC10 approximate service ceiling. The original BASIC programs, all accepted artwork and navigation are unchanged. The specification figures are approximate and intended for educational recognition, not operational use. See [SOURCES.md](SOURCES.md) for the supporting references and remaining limitations.

## Changes in v0.4

Revised four schematic profiles following the visual review: Il-62M (17), VC10 (21), Comet 4 (22) and Caravelle (18). The first three use simplified proportions taken from side-elevation recognition references, with revised wing, engine and tail outlines. The Caravelle retains its existing geometry except for the raised horizontal stabiliser. All other eighteen drawings, original BASIC code and aircraft specification records are unchanged. The revised artwork was subsequently accepted by the author.

## Changes in v0.3

Redrew the Il-62M, VC10 and Comet 4 in the minimalist, angular style of the original BBC BASIC recognition drawings, with simple straight-line outlines and no windows, glazing or perspective effects. The rear engine pairs are represented by a single overlapping side profile with a simplified exhaust; the Comet uses an integrated wing-root fairing and a simplified pinion tank. The other nineteen profiles and all aircraft specification records are unchanged.

## Changes in v0.2

Revised only the newly created Il-62M (page 17), VC10 (page 21) and Comet 4 (page 22) drawings. The paired rear engines of the Il-62 and VC10 overlap in side elevation; the Comet now depicts integrated wing-root engines rather than separate pods. The Comet recognition text identifies its leading-edge pinion fuel tanks. All fourteen recovered drawings and the other five new illustrations are unchanged.

## Running the program

Extract the repository and open `web/index.html` in a modern browser. No server, package installation, libraries or Internet connection are necessary to use the application itself. External reference links require Internet access.

Press Space or select Continue to view the menu. Choose a numbered page or click an aircraft name. Each profile displays the side view, variant-specific reference data and identifying features. Return to the menu with the SPACE / MENU button or Escape; use Previous and Next (or the left and right cursor keys) to browse. On original pages, expand **Original 1985 specification record** to inspect the historical text without replacing it with revised figures.

The interface uses the blue/yellow palette and page-oriented navigation of the BASIC program, with responsive layout and buttons for touchscreens. It is a reconstruction, not a pixel-exact BBC BASIC emulator.

## Historical preservation and reference data

`BASIC/aircraft.bas` and `BASIC/identifier.bas` contain the original uploaded files byte for byte; only the filenames have changed. The generated `web/js/original-data.js` retains their actual coordinates and original DATA fields, including missing values and the letter O in numeric text. `tools/recover.py` extracts those coordinates, respecting MOVE, DRAW and pen continuity across RESTORE statements. The screen transformation is `x' = x`, `y' = 1024 - y`, using the original BBC graphics coordinate convention and a cropped SVG viewBox.

`web/js/aircraft-data.js` contains the separate modern reference dataset and new drawings. Aircraft specifications are approximate representative figures for the variants identified. Performance and passenger capacity vary according to configuration and operating conditions. Service ceilings, illustrative cruise altitudes and unspecified speed categories are explicitly labelled. The data is intended for educational recognition; not every figure has been independently confirmed, and the drawings are not engineering plans. See [SOURCES.md](SOURCES.md). The aircraft are not drawn to a common scale. The ATP was originally listed in 1985 before its first flight in 1986.

## Regression testing

Run from the repository root with Node.js:

```bash
node --test test/*.js
```

Regenerate the original coordinate data, if needed, using Python 3:

```bash
python tools/recover.py
```

The 13 tests cover the release data corrections, original coordinate continuity, title geometry, historical data preservation, all profile fields and new drawings, coordinate conversion and page validation. Browser smoke tests are optional (`tools/browser_smoke.py` uses Python Playwright and Linux Chromium). Tests check implementation and completeness, not historical accuracy of every figure. Physical device and emulator comparison remain outstanding. GitHub Pages deployment and live URL verification are not included in this release package.

## Repository structure

```
BASIC/          Original BBC BASIC listings
web/
  index.html    Browser entry point
  css/          Stylesheets
  js/           JavaScript and vector data
test/           Node.js regression tests
tools/          BASIC extraction and optional browser smoke tests
README.md       Application documentation
SOURCES.md      Reference sources and review notes
```

Original concept and BASIC program: Ian Bond. Web implementation and new schematic artwork: AI-assisted development under Ian's direction.

Dedicated to Alan and Pamela Bond, who gave Ian an Acorn Electron for Christmas 1983.
