# certibiocide.eu — refonte de décembre 2026

Handover for the fixes from the lead-drop audit (1 Dec 2026) and the refonte brief.
Site text is in French; this document is in English for the team.

**Status (update 2, 1 Dec 2026):** Phases 1–4 are done, plus a second pass:
no placeholders left on the site, new logo and favicon, Qualiopi and CPF badges,
a full FAQ page (`faq.html`, 48 questions), 7 new blog posts, and links/icons that
work on any host (GitHub Pages sub-folder, OVH, or opened straight from disk).

### Update 2 at a glance

- **Links:** every internal link is now relative and points to `page.html`
  (`certibiocide-nuisibles.html`, `faq.html`…). The previous extensionless links
  (`/certibiocide-nuisibles`) needed Apache rewrite rules and broke on GitHub Pages
  (the repo deploys there under `/certibiocide.eu/`) and in local previews.
  Canonicals, `og:url`, JSON-LD and `sitemap.xml` use the same `.html` addresses,
  which are also the addresses Google already knew before the refonte.
- **Icons:** the SVG sprite is now embedded at the top of each page
  (`<svg class="svg-sprite">`, only the icons the page uses) and referenced as
  `<use href="#i-…">`. External sprites (`/assets/icons.svg#…`) fail on `file://`,
  under a sub-folder, and with some CDNs. `assets/icons.svg` stays as the source.
- **Placeholders removed:** dates → "Toute l’année, sur demande" (the original
  site's "Sessions toute l’année"); habilitation → "Organisme habilité par le
  ministère de la Transition écologique, certifié Qualiopi" (the original site's own
  claim + the Qualiopi certificate supplied by the owner); legal notice → the
  original values (NDA 11922488592, "Siège social : France", publication by
  "l’équipe certibiocide.eu"); call hours, reviewer, Nuisibles day split → removed;
  Autres produits price → "sur devis"; renouvellement → same price as the initial course.
- **Testimonials:** the section is removed. Invented reviews were not written
  (forbidden as a deceptive commercial practice in France, art. L121-4 Code de la
  consommation, and against Google's policies). Add real reviews when you have them.
- **Logo / favicon:** `media/logo-certibiocide.webp|png` (301×120, transparent),
  `favicon.ico`, `media/favicon-32.png`, `media/favicon-192.png`,
  `media/apple-touch-icon.png`. Old `media/certibiocide.png` and `media/logo.jpg` removed.
- **Badges:** `media/qualiopi.webp`, `media/mon-compte-formation-eligible.webp`
  (homepage trust strip, footer of every page, CPF post).
- **FAQ:** `faq.html` (7 themes, 48 Q&A, FAQPage JSON-LD), linked in the header,
  mobile menu, footer and every new post; homepage FAQ now shows 8 key questions.
- **New posts:** `certibiocide-desinfectants-obligation-2026`, `comment-obtenir-certibiocide`,
  `certibiocide-cpf-mon-compte-formation`, `certibiocide-obligations-entreprise`,
  `certibiocide-certiphyto-difference`, `types-produits-biocides-tp`,
  `certibiocide-derogations-exemptions` (all sourced from the ministry notice, May 2025).
- **Restauration post:** corrected to match the official exemption (§6.a-1): a
  "Ce que dit la notice officielle" box and a fixed introduction.
- **Cleanup:** unused images, `media.zip` and `exter.jpg` removed.

### Update 7 — photos

25 supplied photos, optimised to WebP in `media/` (descriptive French names, a
1200 px version and a 640 px `-640` version; photos that were only 640 px wide have
the small file only). They are used for:
- the 35 blog articles that had no image: card thumbnail (blog, related posts,
  homepage) and a photo at the top of the article;
- homepage course cards, the Désinfectants and Nuisibles pages (3 photos each),
  the "Nos formations" cards, "Qui sommes-nous" and the sign-up page;
- `og:image` (social sharing) on 43 pages and `image` in the Article structured data.
Every photo has a French alt text; photos below the fold load lazily.

### Update 6 — Désinfectants sessions, homepage tabs, no WhatsApp

- **WhatsApp removed everywhere:** contact blocks (accueil, inscription, merci),
  mobile action bar (now Appeler + Réserver), and the FAQ answer that mentioned it.
- **13 Certibiocide Désinfectants sessions** (one day, 09:00 – 17:00, en visio)
  added to `assets/sessions.js`, next to the 28 Nuisibles sessions. One-day sessions
  use the same date as start and end.
- **Homepage "Prochaines sessions"** with two tabs (Désinfectants · Nuisibles),
  keyboard accessible (arrow keys, Home/End). Each date is a link that opens the
  sign-up form with the course and the session pre-selected.
- Same date layout on both course pages; the next session shows on all four
  course cards; the form's "Session souhaitée" list follows the chosen course.

### Update 5 — Nuisibles session calendar

The visual refresh tried in this update was reverted at the owner's request: the
design (styles, fonts, layout) is the previous version. Only the sessions remain.

**Sessions (single source):** `assets/sessions.js`. Edit the `dates` list
(start, end as `AAAA-MM-JJ`) and save; nothing else to touch. It feeds:
- the "Prochaines sessions" calendar on `certibiocide-nuisibles.html` (grouped
  by month, next 3 months shown, the rest behind "Afficher les N autres dates");
- "Prochaine session" on the homepage Nuisibles card and both Nuisibles booking
  cards (the original text "Toute l’année, sur demande" stays in the HTML and
  comes back automatically once the last date has passed);
- the optional "Session souhaitée" list in the `inscription.html` form, shown only
  when Nuisibles is chosen and pre-selected by each "Réserver" link
  (`inscription.html?formation=nuisibles&session=2027-01-12`). The chosen session
  is sent with the form (`session` field) to Web3Forms and the backup webhook.
Past sessions disappear on their own (a session stays listed until its last day).
Code: section 13 of `design-system.js`; styles: section 31 of `design-system.css`.

### Update 4

- **"Certibiocide Autres produits" course removed** (not sold): page deleted
  (`/certibiocide-autres-produits` → 301 to `/certibiocide-nuisibles.html`), menu,
  mobile menu, footer, form option, blog card, related cards and guides links
  removed; the course selector sends TP8/TP15/TP21 to Nuisibles (which covers
  them, per the ministry notice). Regulatory facts that mention this certificate
  (3 certificates since 2024, durations, the TP table) are kept, without links.
- Blog: 40 articles. Sitemap: 50 URLs.

### Update 3

- **E-mail:** `contact@formapest.com` everywhere (pages, forms, JS, this document).
- **`poste.png` removed** from every page (author boxes now use the site icon; the
  "Identité Numérique La Poste" image in the CPF post is gone).
- **Footer:** WhatsApp link and CPF badge removed (WhatsApp stays in the mobile
  action bar and contact blocks; Qualiopi stays in the footer).
- **CPF badge** now only in the homepage hero and the finance sections
  (`certibiocide-desinfectants#tarif`, `certibiocide-nuisibles#financement`,
  `financement-certibiocide-cpf-opco`, `certibiocide-cpf-mon-compte-formation`).
  The trust strip shows "100 % en visio" instead.
- **20 new posts** (41 articles in the blog): QCM Nuisibles, technicien 3D,
  TP14/TP18/TP20, contrôles et risques, coiffure, taxis, EHPAD, gardiens/bailleurs,
  centres équestres/élevages, entreprises de nettoyage, distributeurs/vente en ligne,
  laboratoires, façades/toitures, eau ozonée, acheteurs, agriculture/horticulture,
  punaises de lit, frelons/moustiques, détergent ou désinfectant, lire une étiquette.
- **Internal linking:** "Guides utiles" blocks on the Désinfectants, Nuisibles,
  Formations and Réglementation pages; sector links from the "Obligation 2026" and
  "Dérogations" posts; each new post links to its course page and 2–4 related guides,
  plus 3 related cards. Every new post receives at least 3 internal links.
- **Animations:** hero fade-in, staggered scroll reveal, hover lift on buttons and
  cards, action-bar slide-in. All disabled when the visitor asks the system for
  reduced motion; nothing is hidden when JavaScript is off.

---

## 1. Deploy (OVHcloud, Apache — or GitHub Pages)

1. Upload to the web root: every `*.html`, `favicon.ico`, `design-system.css`,
   `design-system.js`, `assets/`, `media/`, `.htaccess`, `robots.txt`, `sitemap.xml`.
   Do **not** upload `docs/` or `.github/` (the `.htaccess` blocks them anyway).
2. **Delete from the server** the old files `article1.html`, `article2.html`,
   `article3.html`, `seo-additions.css`, `style3.css` and any `*.md` file.
3. `.htaccess` only does: https + no-www, `article1-3` → new posts (301),
   `/page` or `/page/` → `/page.html` (301), real 404. No rewrite is needed for the
   site to work, so it also runs on GitHub Pages as-is.
4. In Search Console: submit `https://certibiocide.eu/sitemap.xml` (50 URLs).
5. Check on the live server:

```bash
curl -sI https://certibiocide.eu/article1.html
```

```bash
curl -sI https://certibiocide.eu/certibiocide-nuisibles
```

Expected: one `301` each, to `/certibiocide-obligatoire.html` and
`/certibiocide-nuisibles.html`; `/nexiste-pas` must return `404`.

---

## 2. Changelog (file → what → why)

| File(s) | What changed | Why |
|---|---|---|
| `article1/2/3.html` → `certibiocide-obligatoire`, `formation-certibiocide-visio-deroulement`, `financement-certibiocide-cpf-opco` | Renamed to their canonical slugs | T1: canonicals pointed to 404 pages |
| `.htaccess` (new) | `-MultiViews`; https + no-www; 301 `articleN` → slug; 301 `/index(.html)` → `/`; 301 every `*.html` → extensionless; no trailing slash; `/page` served from `page.html`; real 404 page; internal files blocked; cache headers | T2: one URL per page |
| `robots.txt` (new) | Allow all, sitemap link | T3 |
| `sitemap.xml` (new) | 21 clean URLs with `<lastmod>`; noindex pages (mentions légales, CGV, merci) and 404 excluded | T4 |
| `404.html` (new) | Noindex 404 page with links to the two courses and the blog | Real 404 status, not a soft 404 |
| All 25 pages | One shared header, mobile menu and footer (same links everywhere, `aria-current`); root-relative extensionless links; canonicals, `og:url`, breadcrumbs and JSON-LD on clean URLs | T2, T5 (dead links), consistency |
| All pages `<head>` | GA4 tag replaced by Consent Mode v2 defaults (`denied`); `gtag.js` is only downloaded after "Accepter"; Font Awesome CDN removed | T7 / CNIL; speed |
| All pages | `contact@formapest.com` → `contact@formapest.com`; one brand in `<title>` (`… \| certibiocide.eu`); internal labels "Cocon 3 — Priorité 2026 / Page-fille N" and "Requêtes couvertes" removed | T6, brand and trust |
| `assets/icons.svg` (new) | Lucide-style SVG sprite; replaces Font Awesome icons and every emoji used as an icon | Phase 4: one icon set, no emojis |
| `design-system.css` | AA contrast (`--color-brand` #15803D, tertiary text #64748B); fluid headings with `clamp()`; 2 button styles; mobile header (logo + burger, 64 px, 44 px targets); mobile menu hidden with `visibility`; article layouts stack and stretch below 1024 px; collapsible Sommaire; `.table-scroll`; one-column forms (48 px fields, 16 px text, inline errors); cookie banner; mobile action bar; lead box; homepage, course, blog and booking components; generated layout utilities (§2.1) | M1–M7, Phase 4 |
| `seo-additions.css`, `style3.css` | Removed | Legacy prototype palette (#0D4C46) overriding the design system on 13 pages, and causing the M4 flex-row bug |
| `design-system.js` | v3: consent banner + Consent Mode v2; `contact_click` (tel, WhatsApp); `generate_lead` (counted on `/merci`, or inline for blog lead boxes, never twice); French validation, loading state, Web3Forms + backup webhook; mobile action bar (hidden over the cookie banner, the forms and while typing); course selector; keyboard-usable mega-menu; focus-trapped mobile menu | Phase 1.1–1.3 |
| `index.html` | Hero = two course cards (duration, price, next session, one button); urgency banner and duplicate CTAs removed; trust strip; "Quel Certibiocide me faut-il ?" selector (3 questions); stats block merged into the trust strip; testimonials replaced by placeholders; unified contact form, form first on mobile; double-slash redirect fixed | Phase 1.3, Phase 4 home, M2, M3 |
| `inscription.html` | Same unified form as the homepage; "what's included" panel; course pre-selected via `?formation=`; dead `/politique-confidentialite` link removed | C6, Phase 1.3 |
| `merci.html` | Rebuilt; fires `generate_lead` | C2 |
| `certibiocide-desinfectants.html`, `certibiocide-nuisibles.html` | Booking card in the hero (under the H1 on mobile): duration, price, inclusions, next session, Réserver + Appeler; sticky compact card + Sommaire in a right column on desktop; unverifiable `aggregateRating` removed from Course JSON-LD | Phase 4 course pages |
| `certibiocide-nuisibles.html` | "569 € 490 €" → **490 € TTC**; day-by-day plan (Jour 1/2/3) built from the existing module durations; "Vous avez un Certiphyto ?" section quoting the official notice | Phase 4 |
| `certibiocide-obligatoire`, `financement-…`, `formation-certibiocide` | "569 €" reference price removed (also in FAQ JSON-LD) | No unproven struck-through price |
| `blog.html` | Rebuilt: one featured guide per course; filters (Désinfectants, Nuisibles, Financement, Secteurs, Réglementation, Formation en ligne); card grid with category, date, reading time; search; short lead form | Phase 4 blog |
| 12 posts | One template: collapsible Sommaire; lead box after "En bref" and before the final CTA; 3 related-post cards. The two old-template posts (visio, CPF/OPCO) aligned on the same layout; leftover floating CTA and an original `<p>…</div>` error fixed | C5, Phase 4 article template |
| `certibiocide-autres-produits.html`, `renouvellement-certibiocide.html` (new) | Article template, written from the ministry's *notice explicative* (May 2025), Article + Breadcrumb + FAQPage JSON-LD | T5: the menu linked to 404s |
| `mentions-legales.html` | Address, SIRET, legal form and publication director as placeholders; habilitation claim → placeholder; data section (Web3Forms, backup, retention) and cookie section rewritten (`#donnees`, `#cookies`) | Legal and trust |
| `qui-sommes-nous.html`, `formation-certibiocide.html` | "Habilité par le Ministère" claims → placeholder / neutral wording | Unverifiable official claim |
| 11 posts | Source link `ecologie.gouv.fr/politiques-publiques/certibiocide` (now 404) → official notice PDF; notice download no longer hosted on formapest.com | Dead external sources |
| 6 internal links | Links to pages that never existed (`/certibiocide-en-visio`, `/tarif-formation-certibiocide`, `/plateforme-biocid-anses`, `/reussir-qcm-certibiocide`, `/sanctions-dgccrf-biocide`, `#faq`) retargeted to existing content or removed | No internal 404 |
| `docs/notes-internes/` | The 5 internal SEO `.md` notes moved out of the web root | They were publicly downloadable |

### 2.1 Inline styles

877 `style=""` attributes before, 267 after. Every layout declaration (display,
grid, flex, gap, width, padding, margin, position) was moved to a class: either a
named component class or a generated utility (`u-…`, section 28 of
`design-system.css`, `!important` so pages render exactly as before). Multi-column
utility grids collapse to one column at 768 px or below. The 267 remaining
attributes are purely decorative (colour, background, border, font weight), as the
brief allows.

---

## 3. Placeholders

None left on the site (`grep -rn "COMPLÉTER" --include=*.html .` returns nothing).
Owner items still worth doing, none of them visible as a gap on the pages:

| Item | Where |
|---|---|
| Web3Forms key tied to `contact@formapest.com` (current key kept) | every form (`access_key`) |
| Backup webhook URL (empty = backup off) | `window.CB_CONFIG.webhookUrl` in each `<head>` |
| SIRET, legal form and postal address (legally required in the mentions légales for a company) | `mentions-legales.html` |
| Real dated reviews, with consent, if you want a testimonials block again | `index.html` |

---

## 4. Email delivery: what to do and DNS records

**Important nuance.** Web3Forms sends notifications from *its own* domain, so
SPF/DKIM/DMARC on `certibiocide.eu` do not, on their own, keep that notification out
of spam. The fix is the combination below.

1. Create the mailbox `contact@formapest.com` at your mail provider.
2. In Web3Forms, create a **new access key** for that address and replace the
   current key in the forms (search for `e4285b81-3704-4ac4-b5dc-411014b21fd4` and replace it everywhere).
3. In the mailbox: a filter "sender contains `web3forms.com` → never spam, mark
   important". Mark one test as "Pas un spam". Go through the spam folder of the old
   mailbox for the last 60 days and call those prospects back.
4. Turn on the backup webhook (§5), so a lead reaches a Google Sheet even if the
   email is filtered. **This is the real safety net:** the site counts a lead as sent
   if either Web3Forms or the webhook accepts it.
5. Add these DNS records. They protect mail sent **from** `contact@formapest.com`
   (your replies, the confirmation email):

| Type | Name | Value | Notes |
|---|---|---|---|
| MX | `@` | from your provider | needed to receive mail at the domain |
| TXT (SPF) | `@` | `v=spf1 include:<provider> ~all` | **only one** SPF record. Google Workspace `include:_spf.google.com` · Microsoft 365 `include:spf.protection.outlook.com` · OVH `include:mx.ovh.com` · Zoho EU `include:zoho.eu`. Add the include of any SMTP that Make.com uses. |
| TXT (DKIM) | `<selector>._domainkey` | public key generated in the provider console | e.g. `google._domainkey`; enable signing after adding it |
| TXT (DMARC) | `_dmarc` | `v=DMARC1; p=none; rua=mailto:contact@formapest.com; fo=1` | after 2–4 weeks of clean reports, move to `p=quarantine` |

Check with mail-tester.com (aim for 9/10 or more) once DNS has propagated.

## 5. Backup channel + confirmation email (Make.com)

1. Make.com → new scenario → **Webhooks › Custom webhook** → copy its URL into
   `window.CB_CONFIG = { webhookUrl: '…' }` in the `<head>` of the pages (one line,
   same on every page). The site sends form-encoded fields: `formation, nom,
   telephone, email, entreprise, message, form_location, subject, received_at, page_url`.
2. **Google Sheets › Add a row** (sheet "Leads").
3. **Email › Send an email** from `contact@formapest.com` to `{{email}}`:

   > Objet : Nous avons bien reçu votre demande — certibiocide.eu
   >
   > Bonjour {{nom}},
   >
   > Nous avons bien reçu votre demande concernant : {{formation}}.
   > Un conseiller vous rappelle sous 24 h ouvrées au {{telephone}}.
   > Pour une question urgente : 07 44 31 36 08.
   >
   > L’équipe certibiocide.eu

Web3Forms also offers an autoresponder on its paid plan; use one or the other, not
both. Without either, the `/merci` page and the inline confirmation are the
on-page confirmation (already in place).

## 6. GA4

* **Consent:** GA4 is only loaded after "Accepter" (CNIL). With "Refuser",
  nothing is sent; that is expected, so GA4 numbers will be lower than before.
* **Key event:** GA4 → Admin → *Events* → once `generate_lead` appears (up to
  24 h after the first lead), switch on *Mark as key event*. Or right away:
  Admin → *Key events* → *New key event* → `generate_lead`. Optionally `contact_click` too.
* **Custom dimensions** (Admin → *Custom definitions*, scope *Event*):
  `form_location`, `formation`, `method`, `link_location`, `page_slug`, `recommendation`.
* Events sent: `generate_lead {form_location: homepage | inscription | blog | <post slug>, formation: desinfectants | nuisibles | autre}`,
  `contact_click {method: phone | whatsapp, link_location: mobile_bar | header | footer | contact | inscription | merci | booking_hero | booking_sticky | page}`,
  `course_selector {recommendation}`.
* Check in Admin → *DebugView* after a test lead (accept cookies first).

---

## 7. Test report

Legend per cell: **scroll** (no horizontal scroll) · **header** (logo visible; at ≤1024 px burger on screen and ≥ 44 px) · **menu** (opens and closes; desktop nav at 1440) · **form** (form fits, no overflow; — = no form on the page). Also measured at 414 and 1024 px: all ✅ (see `docs/screenshots/after-audit.json`).

| Page | 360 px | 390 px | 768 px | 1440 px | Before, 390 px |
|---|---|---|---|---|---|
| `/404` | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | new page |
| `/blog` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 395px wide, logo 0px, burger off-screen |
| `/certibiocide-autres-produits` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | new page |
| `/certibiocide-desinfectants` | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | page 395px wide, logo 0px, burger off-screen |
| `/certibiocide-nuisibles` | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | page 395px wide, logo 0px, burger off-screen |
| `/certibiocide-obligatoire` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 618px wide, logo 0px, burger off-screen |
| `/cgv` | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | page 395px wide, logo 0px, burger off-screen |
| `/decideur-acquereur-distributeur` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 521px wide, logo 0px, burger off-screen |
| `/desinfection-collectivites-territoriales` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 535px wide, logo 0px, burger off-screen |
| `/desinfection-etablissements-scolaires` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 496px wide, logo 0px, burger off-screen |
| `/desinfection-haccp-restauration` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 480px wide, logo 0px, burger off-screen |
| `/desinfection-milieu-hospitalier` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 424px wide, logo 0px, burger off-screen |
| `/desinfection-raisonnee` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 418px wide, logo 0px, burger off-screen |
| `/exemption-certibiocide-professionnels-sante` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 550px wide, logo 0px, burger off-screen |
| `/financement-certibiocide-cpf-opco` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 423px wide, logo 0px, burger off-screen |
| `/formation-certibiocide` | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | page 395px wide, logo 0px, burger off-screen |
| `/formation-certibiocide-visio-deroulement` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 402px wide, logo 0px, burger off-screen |
| `/` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 568px wide, logo 0px, burger off-screen |
| `/inscription` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 395px wide, logo 0px, burger off-screen |
| `/mentions-legales` | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | page 395px wide, logo 0px, burger off-screen |
| `/merci` | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | page 395px wide, logo 0px, burger off-screen |
| `/qui-sommes-nous` | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | ✅ ✅ ✅ — | page 395px wide, logo 0px, burger off-screen |
| `/reglementation-biocide-france` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 453px wide, logo 0px, burger off-screen |
| `/renouvellement-certibiocide` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | new page |
| `/tp2-tp3-tp4-difference` | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | ✅ ✅ ✅ ✅ | page 549px wide, logo 0px, burger off-screen |

**Result: 150/150 page × width combinations without horizontal scroll** (25 pages × 6 widths), measured with `document.documentElement.scrollWidth` against `innerWidth`, and also with the `overflow-x: clip` safety net switched off. Before: every page overflowed at 360 and 390 px (395–618 px wide), and the logo measured 0 px.

### Functional tests (Chromium, real pages, Web3Forms / webhook / GA4 mocked)

All 28 checks pass:

- Cookie banner on first visit; GA4 script **not** requested before consent; "Refuser" → no GA4 request, no cookie; "Accepter" / "Personnaliser" → GA4 loaded; the three buttons are styled identically; the footer link reopens the banner; the mobile bar hides while the banner is open.
- `contact_click` sent for the phone and WhatsApp buttons (`method`, `link_location`).
- Mobile menu opens (with Réserver / Contact / Appeler) and closes with Escape; the mega-menu opens with Enter and closes with Escape.
- Homepage form: empty submit → 3 French inline errors, focus on the first field; phone pattern error; fields 48 px, 16 px text; valid submit → Web3Forms payload correct (formation, phone, email, `form_location`) → redirect to `/merci` → `generate_lead {homepage, nuisibles}`; reloading `/merci` does not count it twice.
- Blog post: 2 lead boxes, course pre-selected, 3 related posts; with Web3Forms **down** and the webhook up, the lead is still accepted (inline confirmation) and the webhook receives it; `generate_lead` carries the post slug.
- With Web3Forms down and no webhook: visible error message with the phone number.
- Selector routes TP8/TP15/TP21 to Autres produits; `/inscription?formation=nuisibles` pre-selects the course; the mobile bar's "Réserver" pre-selects the course on course pages.

### Links and canonicals

- 2,142 internal references (links, images, scripts, JSON-LD URLs) across 25 pages → **all 200**, no broken `#anchor`.
- 23 canonical URLs → all 200. 21 sitemap URLs → all 200.
- Old URLs → single 301: `/article1.html` → `/certibiocide-obligatoire`, `/article2` → `/formation-certibiocide-visio-deroulement`, `/article3.html` → `/financement-certibiocide-cpf-opco`, `/index.html` → `/`, `/blog.html` → `/blog`, `/inscription.html` → `/inscription`, `/merci.html` → `/merci`, `/certibiocide-nuisibles/` → `/certibiocide-nuisibles`.
- Tested on a local server that reproduces the `.htaccess` rules; re-check on OVH after upload (§1).

### Screenshots (390 px)

- Header, before / after: `docs/screenshots/compare-home-header-390.png`
- Contact form, before / after: `docs/screenshots/compare-home-contact-390.png`

---

## 8. Things to check or decide

1. **Mentions légales:** French law (LCEN art. 6) requires the company name, legal
   form, address and SIRET/RCS. The page now shows the values the original site had;
   add the missing ones.
2. **Owner claims kept as-is:** "+3 000 stagiaires", "99 % de réussite",
   "depuis 2015", "habilité par le ministère", Qualiopi. Keep the proof at hand.
3. **"4,9 / 5" and "569 €"** stay removed (unsourced rating; struck-through
   reference price must be a price actually charged before).
4. **CPF more expensive than direct** (195 € vs 145 €): unchanged.
5. **Content still worth writing:** Nuisibles QCM, TP14/TP18/TP20 buying rules,
   technicien 3D career, sanctions and controls, more sectors (hôtellerie,
   coiffure, piscines, transport sanitaire, élevage TP3, nettoyage).
