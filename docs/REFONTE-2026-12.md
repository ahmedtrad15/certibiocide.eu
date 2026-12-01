# certibiocide.eu — refonte de décembre 2026

Handover for the fixes from the lead-drop audit (1 Dec 2026) and the refonte brief.
Site text is in French; this document is in English for the team.

**Status:** Phases 1–4 are implemented in this branch. Phase 5 (new blog posts) is
*not* written yet; see §9. Everything marked `[À COMPLÉTER : …]` on the site is
information only the owner can provide. Those placeholders are shown on purpose
with a yellow dashed highlight, so nobody publishes them by mistake.

---

## 1. Deploy (OVHcloud, Apache)

1. Upload to the web root: every `*.html`, `design-system.css`, `design-system.js`,
   `assets/`, `media/`, `.htaccess`, `robots.txt`, `sitemap.xml`.
   Do **not** upload `docs/`, `refonte/`, `.github/` (the `.htaccess` blocks them anyway).
2. **Delete from the server** the old files `article1.html`, `article2.html`,
   `article3.html`, `seo-additions.css`, `style3.css` and any `*.md` file. The 301 redirects
   in `.htaccess` take over the old URLs.
3. In Search Console: submit `https://certibiocide.eu/sitemap.xml`, then request
   indexing for `/`, `/certibiocide-desinfectants`, `/certibiocide-nuisibles`,
   `/certibiocide-autres-produits` and `/renouvellement-certibiocide`.
4. Check the redirects on the live server (they were tested on a local mirror of the rules):

```bash
curl -sI https://certibiocide.eu/article1.html
```

```bash
curl -sI https://certibiocide.eu/inscription.html
```

```bash
curl -sI https://www.certibiocide.eu/blog
```

Expected: one `301` each, to `/certibiocide-obligatoire`, `/inscription` and
`https://certibiocide.eu/blog`. Then `curl -sI https://certibiocide.eu/inscription`
must return `200`, and `curl -sI https://certibiocide.eu/nexiste-pas` must return `404`.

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
| All pages | `contact@formapest.com` → `contact@certibiocide.eu`; one brand in `<title>` (`… \| certibiocide.eu`); internal labels "Cocon 3 — Priorité 2026 / Page-fille N" and "Requêtes couvertes" removed | T6, brand and trust |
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

## 3. Placeholders `[À COMPLÉTER]`

| Placeholder | Page(s) |
|---|---|
| Référence de l’habilitation Certibiocide (+ lien vers la liste officielle) | footer of every page, `index` (trust strip), `mentions-legales`, `qui-sommes-nous` (×2) |
| Clé Web3Forms liée à `contact@certibiocide.eu` (HTML comment next to the current key) | every form: `index`, `inscription`, `blog`, 12 posts, 2 new pages |
| URL du webhook Make.com / Google Apps Script (`window.CB_CONFIG.webhookUrl`) | `<head>` of every page, `design-system.js` default |
| Prochaine session (date) | `index` (×2), `certibiocide-desinfectants`, `certibiocide-nuisibles`, `certibiocide-autres-produits`, `renouvellement-certibiocide` |
| Qualiopi (si applicable) | `index` |
| Avis Google : note / nombre d’avis, lien vers la fiche | `index` |
| 3 témoignages : texte exact avec accord, prénom + initiale, métier — type d’entreprise, formation suivie + mois/année | `index` |
| Jours et horaires d’appel | `index`, `inscription`, `merci` |
| Découpage réel des 3 journées Nuisibles | `certibiocide-nuisibles` |
| Tarif Autres produits ; tarifs du renouvellement par catégorie | `certibiocide-autres-produits`, `renouvellement-certibiocide` |
| Nom et fonction du relecteur | `certibiocide-autres-produits`, `renouvellement-certibiocide` |
| Forme juridique et capital, adresse postale, SIRET, directeur de la publication (personne physique) | `mentions-legales` |
| Outil de sauvegarde des leads, durée de conservation des données | `mentions-legales` |

Find them all with `grep -rn "À COMPLÉTER" --include=*.html .`

---

## 4. Email delivery: what to do and DNS records

**Important nuance.** Web3Forms sends notifications from *its own* domain, so
SPF/DKIM/DMARC on `certibiocide.eu` do not, on their own, keep that notification out
of spam. The fix is the combination below.

1. Create the mailbox `contact@certibiocide.eu` at your mail provider.
2. In Web3Forms, create a **new access key** for that address and replace the
   current key in the forms (search for `[À COMPLÉTER : remplacer par la clé Web3Forms`).
3. In the mailbox: a filter "sender contains `web3forms.com` → never spam, mark
   important". Mark one test as "Pas un spam". Go through the spam folder of the old
   mailbox for the last 60 days and call those prospects back.
4. Turn on the backup webhook (§5), so a lead reaches a Google Sheet even if the
   email is filtered. **This is the real safety net:** the site counts a lead as sent
   if either Web3Forms or the webhook accepts it.
5. Add these DNS records. They protect mail sent **from** `contact@certibiocide.eu`
   (your replies, the confirmation email):

| Type | Name | Value | Notes |
|---|---|---|---|
| MX | `@` | from your provider | needed to receive mail at the domain |
| TXT (SPF) | `@` | `v=spf1 include:<provider> ~all` | **only one** SPF record. Google Workspace `include:_spf.google.com` · Microsoft 365 `include:spf.protection.outlook.com` · OVH `include:mx.ovh.com` · Zoho EU `include:zoho.eu`. Add the include of any SMTP that Make.com uses. |
| TXT (DKIM) | `<selector>._domainkey` | public key generated in the provider console | e.g. `google._domainkey`; enable signing after adding it |
| TXT (DMARC) | `_dmarc` | `v=DMARC1; p=none; rua=mailto:contact@certibiocide.eu; fo=1` | after 2–4 weeks of clean reports, move to `p=quarantine` |

Check with mail-tester.com (aim for 9/10 or more) once DNS has propagated.

## 5. Backup channel + confirmation email (Make.com)

1. Make.com → new scenario → **Webhooks › Custom webhook** → copy its URL into
   `window.CB_CONFIG = { webhookUrl: '…' }` in the `<head>` of the pages (one line,
   same on every page). The site sends form-encoded fields: `formation, nom,
   telephone, email, entreprise, message, form_location, subject, received_at, page_url`.
2. **Google Sheets › Add a row** (sheet "Leads").
3. **Email › Send an email** from `contact@certibiocide.eu` to `{{email}}`:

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

## 8. Things to check or decide (found while working)

1. **Restauration post vs the official exemption.** `/desinfection-haccp-restauration`
   says a chef or HACCP manager who chooses disinfectants is a "décideur Certibiocide".
   The ministry's notice (May 2025, §6.a-1) lists *restaurants, cantines, cafés,
   bars, boulangers, bouchers, traiteurs* among the professionals who **do not** need
   the Désinfectants certificate for production areas; only changing rooms, offices
   and similar rooms are covered. Not changed here (regulatory content), but please
   have it reviewed. It may mislead buyers and attract complaints.
2. **Testimonials.** The three homepage quotes (Jean-Eude M., Edwige L., Marc B.)
   were replaced by placeholders. Two of those names already appear in the May 2025
   blog prototype with different quotes, so they look like sample text. Publish only
   real, dated reviews with written consent.
3. **"Habilité par le Ministère".** Replaced by placeholders everywhere. Once you have
   the reference, put it in the footer, trust strip, legal notice and "À propos", and
   link to the official CERTIBIOCIDE application.
4. **"4,9 / 5" rating.** Removed from the homepage and from the Course JSON-LD
   (`aggregateRating` without a review count is invalid, and unverifiable). Add it
   back only with a real source (Google reviews).
5. **"569 €".** Removed: a struck-through reference price must be a price you
   actually charged before (French pricing rules). If it was, it can be restored
   with that proof.
6. **Unverified owner claims kept as-is:** "+3 000 stagiaires", "99 % de réussite"
   (source: internal register), "depuis 2015" (À propos). Keep the proof at hand.
7. **CPF more expensive than direct** (195 € vs 145 €): flagged by the audit, not changed.
8. **Old prototype files** in the repository (`media.zip`, `exter.jpg`) are not used
   by the site; don't upload them.

## 9. Not done yet: Phase 5 (content plan)

The brief puts the new posts after the fixes ship. Not written in this pass:

1. Certibiocide nuisibles : prix, durée et financement
2. QCM Certibiocide nuisibles : format, seuil de réussite, questions types
3. Certiphyto et Certibiocide : fin de la passerelle, que faire ?
4. Devenir technicien 3D : formation et certificat obligatoires
5. TP14, TP18, TP20 : quels produits et quelles règles d’achat
6. Comment obtenir sa carte Certibiocide : compte, application CERTIBIOCIDE, choix de la session
7. Que risque-t-on sans Certibiocide ? Contrôles DGCCRF et sanctions
8. Secteurs : hôtellerie, coiffure/esthétique, piscines, transport sanitaire, élevage (TP3), entreprises de nettoyage

The official notice (May 2025) already answers several of them (QCM 30 questions /
20 correct, the 2 h / 7 h top-up session, the application CERTIBIOCIDE, Certiphyto,
hairdressers and taxis named as concerned). The blog template, lead boxes and
related-post block are ready for them: add each new post to `POSTS` in the blog
build script or by hand to `blog.html` and `sitemap.xml`.
Also refresh the 12 existing posts on a rolling basis (facts, "Mis à jour le",
`dateModified`, drop "2026" from titles).
