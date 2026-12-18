---
name: Nhel Jhon Gallego OJT Blog
colors:
  paper: "#ffffff"
  ink: "#000000"
  soft: "#555555"
  rule: "#cfcfcf"
  paper-dark: "#000000"
  ink-dark: "#ffffff"
  soft-dark: "#ababab"
  rule-dark: "#3d3d3d"
  violet: "#5b2bc4"
  violet-dark: "#a88bfa"
typography:
  display: { fontFamily: Archivo, fontWeight: 800, fontSize: "clamp(2.75rem, 7vw, 6rem)", letterSpacing: "-0.025em" }
  numeral: { fontFamily: Archivo, fontWeight: 850, fontStretch: "62%" }
  body: { fontFamily: Archivo, fontWeight: 400, fontSize: "1.0625rem", lineHeight: 1.6 }
rounded: { none: 0 }
---

# Design

A big-number wall calendar. Weeks are found by numeral, not by cards.

- **Color:** pure black and white, with gray only for captions, labels and light rules. Themes swap `--paper` and `--ink`.
- **Violet:** a hint only, for the current page or week, link and button hover, focus, and selection. Never for text, page backgrounds or photos. Deep on white, bright on black.
- **Galaxy:** a hint, always on black in both themes. Exception: behind the name on the home page the strip fades straight into the page color, and is nearly gone under the text. Strip (`images/galaxy-strip.webp`): top of the company section, and a calendar week on hover or focus until it has a photo. Sky (`images/galaxy-sky.webp`): a panel behind every week's numeral (a top band on phones), the whole of weeks 4, 8 and 12, and the profile's closing section. Always dimmed under text. Photos and stories in the other nine weeks stay on plain paper. Prints as black on white.
- **Photos:** the only other color on the site. Never apply `grayscale`, blend modes or overlays. Exception: on hover or focus, a calendar week shows its photo 1, dimmed under the number.
- **Week entries:** title, photos, then one paragraph opening with a drop cap, three lines tall (two on small screens). Two or more photos form a carousel at one shared height, with round arrow buttons; a single photo is never cropped.
- **Type:** Archivo only, self-hosted. Week numerals use the condensed width; everything else is normal width.
- **Shape:** square corners (only the header's profile photo and icon buttons are round), 1px ink rules. No shadows or rounded cards.
- **Rhythm:** weeks 4, 8 and 12 close each month under a night sky.
- **State:** current week is filled violet in the sticky strip.
- **Motion:** one moment, the theme sweep from the toggle. Off under reduced motion.
- **Loading:** a gray shimmer (`--rule` and `--paper`) holds each photo's space until it loads. Under reduced motion it is a still gray block.
