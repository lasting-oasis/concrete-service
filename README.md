# Concrete Service

Bilingual static concept for a fictional Charlotte, NC concrete contractor. Open [the demo](https://lasting-oasis.github.io/concrete-service/), [the Spanish version](https://lasting-oasis.github.io/concrete-service/?lang=es), or [the illustrated driveway comparison](https://lasting-oasis.github.io/concrete-service/?lang=en&project=overlook).

## Local development

Open `index.html` directly or run `python -m http.server 8000` from this directory and visit http://localhost:8000/. No build or backend is required. GitHub Pages serves the root of the `gh-pages` branch. After testing, fast-forward both `main` and `gh-pages` to the same commit.

- `index.html` contains the page markup, inline icons, print template, and translations for static copy.
- `site.js` contains project and material data, translations for dynamic copy, the planner and event handlers. Project IDs are used in shared URLs. Keep them stable and update the base URL and Open Graph image if you change hosts.
- `site.css` contains responsive layouts, reduced-motion rules and the printable plan.
- Only the language preference persists in local storage. A link can select a language with `?lang=en` or `?lang=es`. Plan details stay in the page until reload. Visitors can copy their own plan, download text, or print to PDF.

## Sample content

Generated imagery, project descriptions, phone number, service area, and price ranges are for demonstration. Replace with verified business information and approved portfolio images before commercial use. There is no lead submission or data collection endpoint.

For rectangular driveways and patios the sample range is length × width in feet multiplied by the sum of the service rate, finish premium and optional removal rate (USD per square foot). Edit `services`, `finishes` and `removalRates` in `site.js`. Steps, foundations, and unknown dimensions need on-site review.

DM Sans and Barlow Condensed are bundled under the SIL Open Font License. See DM-Sans-LICENSE.txt and OFL.txt.
