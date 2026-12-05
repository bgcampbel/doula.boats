# Beth Campbell Doula Care — website

A static, four-page website for **Beth Campbell**, a birth doula serving Allegheny County, Pennsylvania, built around the domain **doula.boats**. The design keeps the editorial layout and typography of the reference Wix template (oversized serif display type, letter-spaced uppercase navigation, thin rules, asymmetric image/text splits, generous whitespace) in a restrained ocean palette. The theme is deliberately flat: solid color bands, rectangular photos, hairline rules, the home hero seascape, and no gradients, shadows, or scroll animations. The copy is intentionally short.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home — hero, Matthew 8:26 verse, “What is a birth doula?”, impact statistics, values, about preview, contact call-to-action |
| `about.html` | About Beth — bio, the one credential, values, personal note |
| `services.html` | The single package, how it works, FAQ |
| `resources.html` | Evidence links, childbirth and parenting classes, reproductive justice resources, Allegheny County family support, crisis lines, patient rights document |
| `404.html` | Friendly not-found page |

## The single package

Beth offers **one package: Complete birth doula care**, priced at **$1000**. The package includes:

- Free 30-minute consult
- **Two prenatal sessions in the home** — session one builds the birth plan, session two practices pain management (breathing, movement, positions, counterpressure, relaxation)
- On-call support 24/7 from 37 weeks
- Support through labor and delivery
- **One postpartum follow-up session**
- Partner support throughout

Beth is a **birth doula only**. The postpartum follow-up is part of the birth package, not a separate postpartum service. The package lives on `services.html`; the home page links to it.

## Credentials

The site lists only Beth’s actual credentials:

- Comprehensive Perinatal Doula certificate — Masters of Maternity
- Working toward Certified Perinatal Doula status in Pennsylvania
- Working toward Medicaid provider status

Do not add other certifications, insurance claims, or hospital affiliations unless they are accurate.

## Values and reproductive justice

Beth’s values section is grounded in **reproductive justice** — the right to have children, not have children, and parent with dignity — and in the **radical doula** tradition of Miriam Zoila Pérez’s *Radical Doula Guide*: doula work as activism, accessible services, and care that does not assume who a client is. The resources page links to the Radical Doula Guide, SisterSong, and a Loretta Ross video on reproductive justice.

## Research cited on the home page

The “What is a birth doula?” section uses the ASPE evidence review:

- Knocke K, Chappel A, Sugar S, De Lew N, Sommers BD. *Doula Care and Maternal Health: An Evidence Review.* Issue Brief No. HP-2022-24. Office of the Assistant Secretary for Planning and Evaluation, U.S. Department of Health and Human Services. December 2022. <https://aspe.hhs.gov/reports/doula-care-maternal-health>

The four claims used on the site:

1. **Cesarean delivery:** decreases the likelihood of a cesarean delivery.
2. **Epidural analgesia:** reduces the need for epidural analgesia.
3. **Breastfeeding:** increases likelihood of initiating breastfeeding.
4. **Preterm birth:** lowers preterm birth rates.

The page cites the ASPE review and notes that these findings come from the randomized and observational studies summarized in it, which vary in design. Keep that caveat if you edit the statistics.

## Contact

There is no contact page. **Email links are currently disabled:** the address **beth.campbell01@gmail.com** and the “Email Beth” labels remain as plain text, with no `mailto:` links or JSON-LD email. To re-enable contact, add `href="mailto:beth.campbell01@gmail.com"` to the header Contact link, the nav-note address, and each call-to-action button, and restore the `email` field in the home JSON-LD.

## Preview locally

```bash
cd source
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Design system

- **Fonts:** Cormorant Garamond (display serif) + Jost (sans) from Google Fonts.
- **Type scale:** large — base body text is 19px desktop / 18px mobile. Adjust the `font-size` values and rem-based clamps in `css/styles.css`.
- **Palette:** deep sea `#12363b`, ocean `#24585c`, sand `#f3ebdd`, cream `#fbf8f2`, brass `#a98652`, coral `#b9715a`.
- **Layout:** fixed header that turns solid on scroll; flat deep-sea heroes (the About and Services pages open directly on content); rectangular photos with a 2px radius; ruled value columns.
- **Theme:** flat color bands and hairline rules. The home hero uses the original sailboat seascape; the remaining pages stay flat. The palette stays in the deep sea / sand / cream range.
- **Motion:** none. Scroll reveals have been removed; buttons and links change color only.
- **Responsive:** breakpoints at 1200, 1024, 960, 760, and 460 px. Mobile menu is a full-screen cream panel with focus management and `inert` while closed.

## Photos

Beth’s photos were copied from `/home/beth/Downloads/Beth_doula` into `assets/`:

| File | Used for |
|---|---|
| `beth-street.jpg` | home About preview and About bio portrait |
| `beth-portrait.jpg` | alternate portrait, not currently used |
| `beth-dog-kiss.jpg` | About “Off the clock” |

Resized and compressed for web. Confirm permission to publish before launch.

## Deployment

Plain static site — upload the folder to any host.

- **Netlify / Vercel / Cloudflare Pages:** connect the folder or repo; no build command; publish directory is the project root.
- **GitHub Pages:** push the repository and enable Pages (Settings → Pages → Deploy from a branch → `main` / `/source`). The included `CNAME` file already contains `doula.boats`; enter the same domain under Custom domain and enable **Enforce HTTPS**. Add these DNS records at your registrar for the apex domain: A records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and AAAA records to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`. For `www`, add a CNAME to `<username>.github.io`. The empty `.nojekyll` file stops Jekyll from processing the site.
- **Traditional hosting:** upload the contents of `source/`.

`robots.txt` and `sitemap.xml` reference `https://doula.boats`. Update them if the domain changes.

## Accessibility notes

- Skip link on every page; visible focus rings; landmarks (`header`, `nav`, `main`).
- Mobile navigation uses `aria-expanded`, `aria-controls`, Escape-to-close, focus return, a basic focus trap, and `inert` while hidden.
- Decorative SVGs are `aria-hidden`; images have descriptive alt text.
- All content is visible without JavaScript; `main.js` is only needed for the mobile menu.

## SEO

Each page has a unique title, meta description, canonical URL, Open Graph tags, and a Twitter card. The home page includes `ProfessionalService` JSON-LD for Beth Campbell. `assets/og-image.jpg` is a 1200×630 social card captured from the home hero.

## File map

`source/` is the publish directory. `WEBSITE.md` stays outside it so internal notes are not served.

```
.
├── WEBSITE.md
└── source/
    ├── index.html
    ├── about.html
    ├── services.html
    ├── resources.html
    ├── 404.html
    ├── robots.txt
    ├── sitemap.xml
    ├── CNAME
    ├── .nojekyll
    ├── css/styles.css
    ├── js/main.js
    └── assets/
        ├── favicon.svg
        ├── hero.svg
        ├── beth-street.jpg
        ├── beth-portrait.jpg
        ├── beth-dog-kiss.jpg
        ├── pregnant-bill-of-rights.jpg
        └── og-image.jpg
```

## Credits

- Layout and type inspiration: the supplied Wix editorial template reference.
- Photography: Beth Campbell’s own photos, resized for the web.
- Reproductive justice and radical doula framing: Miriam Zoila Pérez, *The Radical Doula Guide*; reproductive justice framework from SisterSong and women of color organizers.
- Sailboat logo and favicon are original SVGs created for this site.
- Fonts: Cormorant Garamond and Jost, licensed under the SIL Open Font License via Google Fonts.

## Content disclaimer

Doula support is non-clinical and does not replace care from a physician, midwife, or nurse. The site copy is informational and not medical advice. In an emergency, call 911. In a mental health crisis, call or text 988.
