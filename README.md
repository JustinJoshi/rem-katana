# Rem Katana — 3D-First AI Anime R&D Showcase

Static showcase page for GitHub Pages presenting the best takes, measured findings, and complete chronological R&D lineage (Stage 0 → Round 7 + Facial Acting R&D + Cel-3D Direct epilogue) of the Rem Katana animation project.

- **Default view:** Technical terminology (exact model stack, exposure sheets, ControlNet weights, camera math, and measured metrics).
- **Plain English switch:** Instant toggle in the sticky top bar (or `?view=plain`) that translates every heading, chart, takeaway, and round description into jargon-free language without interrupting video playback.
- **Streaming optimization:** All 33 videos are web-transcoded H.264 High (`-movflags +faststart`, 2-second GOP, `yuv420p`) totaling **70.9 MB** (down from 555 MB raw), paired with compressed JPEG posters, `IntersectionObserver` lazy loading, auto-pause when scrolled offscreen, and a single-active-player audio lock.
