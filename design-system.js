/* ═══════════════════════════════════════════════════════════════
   certibiocide.eu — Design System JS v3.0 (refonte déc. 2026)
   1. Header, méga-menu, menu mobile
   2. Sommaire (TOC)
   3. Accordéon FAQ
   4. Blog : filtres + recherche
   5. Compteurs
   6. Défilement doux
   7. Images : repli si erreur
   8. Consentement cookies (CNIL) + Google Consent Mode v2 + GA4
   9. Suivi : contact_click, generate_lead
  10. Formulaires de contact (validation FR, Web3Forms + webhook)
  11. Barre d'action mobile
  12. Sélecteur « Quel Certibiocide me faut-il ? »
   ═══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const CFG = Object.assign({
    ga4Id: 'G-WLS8EMGH04',
    web3formsEndpoint: 'https://api.web3forms.com/submit',
    webhookUrl: '',                 // set in window.CB_CONFIG (head of each page)
    phoneHref: 'tel:+33744313608',
    phoneLabel: '07 44 31 36 08',
    whatsappHref: 'https://wa.me/33744313608?text=' + encodeURIComponent('Bonjour, je souhaite des informations sur la formation Certibiocide.'),
    bookingUrl: 'inscription.html',
    thanksUrl: 'merci.html',
    consentKey: 'cb_consent_v1',
    consentMaxAgeDays: 180,         // CNIL : redemander le choix au bout de 6 mois
  }, window.CB_CONFIG || {});

  const root = document.documentElement;
  const mqMobile = window.matchMedia('(max-width: 1024px)');
  const store = (area) => ({
    get(k) { try { return JSON.parse(window[area].getItem(k)); } catch { return null; } },
    set(k, v) { try { window[area].setItem(k, JSON.stringify(v)); } catch { /* stockage indisponible */ } },
    del(k) { try { window[area].removeItem(k); } catch { /* idem */ } },
  });
  const local = store('localStorage');
  const session = store('sessionStorage');
  const icon = (name) => `<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  const gtag = window.gtag;

  /* ════════ 1. HEADER ════════ */
  function initHeader() {
    const header = document.querySelector('.ds-header');
    if (!header) return;
    const burger = document.querySelector('.ds-burger');
    const menu = document.getElementById('mobile-menu');
    const closeBtn = menu && menu.querySelector('.ds-mobile-close');

    window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 10), { passive: true });

    const openMenu = () => {
      menu.classList.add('open');
      root.classList.add('menu-open');
      document.body.classList.add('no-scroll');
      burger.setAttribute('aria-expanded', 'true');
      (closeBtn || menu).focus();
    };
    const closeMenu = (returnFocus = true) => {
      if (!menu.classList.contains('open')) return;
      menu.classList.remove('open');
      root.classList.remove('menu-open');
      document.body.classList.remove('no-scroll');
      burger.setAttribute('aria-expanded', 'false');
      if (returnFocus) burger.focus();
    };
    if (burger && menu) {
      burger.addEventListener('click', openMenu);
      closeBtn && closeBtn.addEventListener('click', () => closeMenu());
      menu.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(false); });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
        if (e.key === 'Tab' && menu.classList.contains('open')) {     // garde le focus dans le menu
          const f = menu.querySelectorAll('a, button');
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
      mqMobile.addEventListener('change', (e) => { if (!e.matches) closeMenu(false); });
    }

    // Méga-menu « Nos formations » : clic / clavier, pas seulement survol
    document.querySelectorAll('.ds-nav-item').forEach((item) => {
      const btn = item.querySelector('button[aria-expanded]');
      if (!btn) return;
      const set = (open) => { item.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); };
      btn.addEventListener('click', () => set(!item.classList.contains('is-open')));
      item.addEventListener('mouseenter', () => set(true));
      item.addEventListener('mouseleave', () => set(false));
      item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) set(false); });
      item.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.focus(); } });
    });
  }

  /* ════════ 2. SOMMAIRE ════════ */
  function initTOC() {
    // Sommaire repliable : fermé par défaut sur mobile, toujours ouvert sur ordinateur
    const details = document.querySelectorAll('details.article-toc');
    const sync = () => details.forEach((d) => { d.open = !mqMobile.matches; });
    if (details.length) { sync(); mqMobile.addEventListener('change', sync); }
    details.forEach((d) => d.addEventListener('click', (e) => { if (e.target.closest('a') && mqMobile.matches) d.open = false; }));

    const links = document.querySelectorAll('.toc-list a, .ds-toc-link');
    const headings = [...links].map((link) => ({ link, el: document.getElementById((link.getAttribute('href') || '').slice(1)) })).filter((h) => h.el);
    if (!headings.length) return;
    const progress = document.querySelector('.ds-toc-progress');
    const update = () => {
      const y = window.scrollY + 120;
      let current = null;
      headings.forEach(({ el }) => { if (el.offsetTop <= y) current = el.id; });
      headings.forEach(({ link }) => {
        const on = link.getAttribute('href') === '#' + current;
        link.classList.toggle('active', on);
        if (on) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
      });
      if (progress) {
        const h = root.scrollHeight - window.innerHeight;
        progress.style.width = Math.min(100, (window.scrollY / h) * 100) + '%';
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ════════ 3. ACCORDÉON ════════ */
  function initAccordion() {
    document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const isOpen = item.classList.contains('open');
        const scope = item.closest('.accordion-wrap, .faq-list, section');
        scope && scope.querySelectorAll('.accordion-item.open').forEach((o) => {
          if (o !== item) { o.classList.remove('open'); o.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false'); }
        });
        item.classList.toggle('open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /* ════════ 4. BLOG : FILTRES + RECHERCHE ════════ */
  function initBlog() {
    const buttons = document.querySelectorAll('.blog-filter-btn');
    const cards = document.querySelectorAll('[data-category]');
    const input = document.querySelector('.blog-search-input');
    const countEl = document.querySelector('.blog-results-count');
    if (!cards.length || (!buttons.length && !input)) return;
    let active = 'all';
    let query = '';
    const apply = () => {
      let visible = 0;
      cards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const text = (card.dataset.search || card.textContent).toLowerCase();
        const show = (active === 'all' || cats.includes(active)) && (!query || text.includes(query));
        card.hidden = !show;
        if (show) visible++;
      });
      if (countEl) countEl.textContent = visible + ' article' + (visible > 1 ? 's' : '');
    };
    buttons.forEach((btn) => btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      active = btn.dataset.filter;
      apply();
    }));
    let t;
    input && input.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => { query = input.value.trim().toLowerCase(); apply(); }, 150);
    });
  }

  /* ════════ 5. COMPTEURS ════════ */
  function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (!counters.length || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fmt = (v, dec) => dec ? v.toFixed(1).replace('.', ',') : Math.floor(v).toLocaleString('fr-FR');
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting || en.target.dataset.animated) return;
      const el = en.target, target = parseFloat(el.dataset.target), dec = target % 1 !== 0, start = performance.now();
      el.dataset.animated = '1';
      const step = (now) => {
        const p = Math.min((now - start) / 1500, 1);
        el.textContent = fmt(p * (2 - p) * target, dec);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.5 });
    counters.forEach((el) => io.observe(el));
  }

  /* ════════ 6. DÉFILEMENT DOUX (ancres internes) ════════ */
  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || link.hasAttribute('data-cb-consent-open')) return;
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      const header = document.querySelector('.ds-header');
      const top = target.getBoundingClientRect().top + window.scrollY - ((header && header.offsetHeight) || 72) - 16;
      window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', '#' + target.id);
    });
  }

  /* ════════ 7. IMAGES ════════ */
  function initImages() {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => img.addEventListener('error', () => {
      img.hidden = true;
      const ph = img.nextElementSibling;
      if (ph && ph.classList.contains('card-blog-placeholder')) ph.hidden = false;
    }));
  }

  /* ════════ 8. CONSENTEMENT ════════
     Mode « basique » : gtag.js n'est téléchargé qu'après acceptation, donc
     aucun cookie GA4 avant consentement. Les événements émis avant attendent
     dans le dataLayer et ne partent que si le visiteur accepte. */
  let gaLoaded = false;
  const loadGA = () => {
    if (gaLoaded || !CFG.ga4Id) return;
    gaLoaded = true;
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CFG.ga4Id);
    document.head.append(s);
  };
  const applyConsent = (analytics) => {
    gtag('consent', 'update', { analytics_storage: analytics ? 'granted' : 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    if (analytics) loadGA();
  };
  const readConsent = () => {
    const c = local.get(CFG.consentKey);
    if (!c || typeof c.ts !== 'number' || Date.now() - c.ts > CFG.consentMaxAgeDays * 864e5) return null;
    return c;
  };
  let banner;
  const closeBanner = () => { if (banner) banner.hidden = true; root.classList.remove('consent-open'); };
  const saveConsent = (analytics) => { local.set(CFG.consentKey, { analytics: !!analytics, ts: Date.now() }); applyConsent(analytics); closeBanner(); };
  function buildBanner() {
    banner = document.createElement('div');
    banner.className = 'consent';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-labelledby', 'consent-title');
    banner.innerHTML = `
      <div class="consent-inner">
        <p class="consent-title" id="consent-title">Vos choix concernant les cookies</p>
        <p class="consent-text">Nous utilisons Google Analytics pour mesurer l’audience du site, uniquement si vous l’acceptez. Vous pouvez changer d’avis à tout moment avec le lien « Gestion des cookies » en bas de page. <a href="mentions-legales.html#cookies">En savoir plus</a></p>
        <form class="consent-prefs" hidden>
          <label class="consent-switch"><input type="checkbox" name="analytics"><span><strong>Mesure d’audience</strong> (Google Analytics 4) : statistiques de visite.</span></label>
          <p class="consent-note">Le stockage de votre choix est strictement nécessaire et ne peut pas être désactivé.</p>
        </form>
        <div class="consent-actions">
          <button type="button" class="consent-btn" data-consent="refuse">Refuser</button>
          <button type="button" class="consent-btn" data-consent="customize" aria-expanded="false">Personnaliser</button>
          <button type="button" class="consent-btn" data-consent="accept">Accepter</button>
          <button type="button" class="consent-btn" data-consent="save" hidden>Enregistrer mes choix</button>
        </div>
      </div>`;
    banner.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-consent]');
      if (!btn) return;
      const prefs = banner.querySelector('.consent-prefs');
      const action = btn.dataset.consent;
      if (action === 'accept') saveConsent(true);
      else if (action === 'refuse') saveConsent(false);
      else if (action === 'save') saveConsent(prefs.elements.analytics.checked);
      else if (action === 'customize') {
        const open = prefs.hidden;
        prefs.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        banner.querySelector('[data-consent="save"]').hidden = !open;
        if (open) prefs.elements.analytics.focus();
      }
    });
    document.body.append(banner);
  }
  const openBanner = () => {
    if (!banner) buildBanner();
    const c = readConsent();
    banner.querySelector('.consent-prefs').elements.analytics.checked = !!(c && c.analytics);
    banner.hidden = false;
    root.classList.add('consent-open');
  };
  function initConsent() {
    const c = readConsent();
    if (c) applyConsent(c.analytics); else openBanner();
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-cb-consent-open]')) { e.preventDefault(); openBanner(); banner.querySelector('button').focus(); }
    });
  }

  /* ════════ 9. SUIVI ════════ */
  const pageSlug = () => {
    const p = location.pathname.replace(/\/+$/, '').split('/').pop().replace(/\.html$/, '');
    return p === '' || p === 'index' ? 'homepage' : p;
  };
  const normaliseFormation = (v) => {
    const s = String(v || '').toLowerCase();
    if (s.includes('désinf') || s.includes('desinf')) return 'desinfectants';
    if (s.includes('nuisib')) return 'nuisibles';
    return 'autre';
  };
  function initClickTracking() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      const method = href.startsWith('tel:') ? 'phone' : /wa\.me|whatsapp\.com/i.test(href) ? 'whatsapp' : null;
      if (!method) return;
      const zone = a.closest('[data-cb-location]');
      gtag('event', 'contact_click', {
        method,
        link_location: zone ? zone.dataset.cbLocation : a.closest('.ds-header, .ds-mobile-menu') ? 'header' : a.closest('.ds-footer') ? 'footer' : 'page',
        page_slug: pageSlug(),
        transport_type: 'beacon',
      });
    });
  }
  // generate_lead : déclenché sur /merci (événement clé GA4) à partir des
  // paramètres mémorisés à l'envoi ; consommés une seule fois (pas de double
  // comptage si la page est rechargée). Les formulaires data-cb-success="inline"
  // le déclenchent directement.
  const LEAD_KEY = 'cb_pending_lead';
  const fireLead = (p) => gtag('event', 'generate_lead', Object.assign({ currency: 'EUR' }, p));
  function initThanksPage() {
    if (pageSlug() !== CFG.thanksUrl.replace(/^\//, '').replace(/\.html$/, '')) return;
    const p = session.get(LEAD_KEY);
    session.del(LEAD_KEY);
    // Sans paramètres (envoi sans JavaScript, redirection Web3Forms) on compte quand
    // même le lead, mais une seule fois par onglet : un rechargement ne recompte pas.
    if (!p && session.get('cb_lead_counted')) return;
    session.set('cb_lead_counted', true);
    fireLead(p || { form_location: 'inconnu', formation: 'autre' });
  }

  /* ════════ 10. FORMULAIRES ════════ */
  let announcer;
  const announce = (text) => {
    if (!announcer) {
      announcer = document.createElement('div');
      announcer.className = 'visually-hidden';
      announcer.setAttribute('aria-live', 'polite');
      document.body.append(announcer);
    }
    announcer.textContent = '';
    setTimeout(() => { announcer.textContent = text; }, 400);
  };
  const MSG = {
    valueMissing: { formation: 'Veuillez choisir une formation.', telephone: 'Veuillez indiquer votre numéro de téléphone.',
      email: 'Veuillez indiquer votre adresse e-mail.', nom: 'Veuillez indiquer votre prénom et votre nom.', _: 'Ce champ est obligatoire.' },
    typeMismatch: { email: 'Adresse e-mail invalide (exemple : nom@entreprise.fr).', _: 'Format invalide.' },
    patternMismatch: { telephone: 'Numéro invalide : 10 chiffres, par exemple 06 12 34 56 78.', _: 'Format invalide.' },
    tooShort: { _: 'Ce champ est trop court.' },
  };
  const messageFor = (f) => {
    for (const k of Object.keys(MSG)) if (f.validity[k]) return MSG[k][f.name] || MSG[k]._;
    return 'Valeur invalide.';
  };
  const errorEl = (f) => {
    if (!f.dataset.error) f.dataset.error = (f.id || f.name) + '-erreur';
    let el = document.getElementById(f.dataset.error);
    if (!el) {
      el = document.createElement('p');
      el.id = f.dataset.error;
      el.className = 'ds-form-error';
      el.hidden = true;
      f.insertAdjacentElement('afterend', el);
    }
    return el;
  };
  const linkError = (f, id, shown) => {
    const ids = (f.getAttribute('aria-describedby') || '').split(/\s+/).filter((i) => i && i !== id);
    if (shown) ids.push(id);
    if (ids.length) f.setAttribute('aria-describedby', ids.join(' ')); else f.removeAttribute('aria-describedby');
  };
  // Une erreur n'apparaît qu'une fois le champ quitté (ou à l'envoi).
  const validate = (f, speak) => {
    if (!f.willValidate) return true;
    const ok = f.checkValidity();
    if (!f.dataset.touched) return ok;
    const err = errorEl(f);
    f.setAttribute('aria-invalid', ok ? 'false' : 'true');
    err.hidden = ok;
    err.textContent = ok ? '' : messageFor(f);
    linkError(f, err.id, !ok);
    if (!ok && speak) {
      const label = f.labels && f.labels[0] ? f.labels[0].textContent.replace(/[*()]|facultatif/g, '').trim() + ' : ' : '';
      announce(label + err.textContent);
    }
    return ok;
  };
  const setBusy = (form, on) => {
    const btn = form.querySelector('[type="submit"]');
    form.toggleAttribute('aria-busy', on);
    if (!btn) return;
    if (on) { btn.dataset.label = btn.innerHTML; btn.textContent = 'Envoi en cours…'; btn.setAttribute('aria-busy', 'true'); btn.disabled = true; }
    else { btn.innerHTML = btn.dataset.label || btn.innerHTML; btn.removeAttribute('aria-busy'); btn.disabled = false; }
  };
  const showStatus = (form, type, html) => {
    let box = form.querySelector('.ds-form-status');
    if (!box) { box = document.createElement('div'); box.className = 'ds-form-status'; box.tabIndex = -1; form.append(box); }
    box.setAttribute('role', type === 'error' ? 'alert' : 'status');
    box.dataset.type = type;
    box.innerHTML = html;
    box.focus();
  };
  // Canal de secours : beacon form-urlencoded (pas de pré-requête CORS, survit
  // à la redirection). Make.com et Google Apps Script (e.parameter) le lisent.
  const sendBackup = (data) => {
    if (!CFG.webhookUrl) return false;
    const body = new URLSearchParams(data);
    body.set('received_at', new Date().toISOString());
    body.set('page_url', location.href);
    try { if (navigator.sendBeacon && navigator.sendBeacon(CFG.webhookUrl, body)) return true; } catch { /* repli fetch */ }
    fetch(CFG.webhookUrl, { method: 'POST', body, mode: 'no-cors', keepalive: true }).catch(() => {});
    return true;
  };
  const sendWeb3Forms = async (data) => {
    const res = await fetch(CFG.web3formsEndpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.success === false) throw new Error(json.message || 'HTTP ' + res.status);
  };
  function initForm(form) {
    form.noValidate = true; // messages en français, gérés ici
    // /inscription?formation=nuisibles → formation présélectionnée
    const wanted = new URLSearchParams(location.search).get('formation');
    const select = form.elements.formation;
    if (wanted && select && select.tagName === 'SELECT' && !select.value) {
      const opt = [...select.options].find((o) => o.value && o.value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(wanted.toLowerCase()));
      if (opt) select.value = opt.value;
    }
    [...form.elements].forEach((f) => { if (f.willValidate) f.setAttribute('aria-invalid', 'false'); });
    form.addEventListener('blur', (e) => {
      const f = e.target;
      if (!f.matches || !f.matches('input, select, textarea')) return;
      if (f.value !== '') f.dataset.touched = '1';
      validate(f, true);
    }, true);
    form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') validate(e.target, false); });
    form.addEventListener('change', (e) => { if (e.target.tagName === 'SELECT') { e.target.dataset.touched = '1'; validate(e.target, true); } });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.hasAttribute('aria-busy')) return;
      let first = null;
      [...form.elements].filter((f) => f.willValidate).forEach((f) => { f.dataset.touched = '1'; if (!validate(f, false) && !first) first = f; });
      if (first) { first.focus(); return; }
      const fd = new FormData(form);
      if (fd.get('botcheck')) return; // pot de miel rempli : robot
      fd.delete('botcheck');
      fd.delete('redirect');
      const data = Object.fromEntries(fd.entries());
      const formation = normaliseFormation(data.formation);
      const where = form.dataset.formLocation || pageSlug();
      data.form_location = where;
      data.subject = `Nouvelle demande Certibiocide (${formation}) — ${where}`;
      data.from_name = 'Site certibiocide.eu';

      setBusy(form, true);
      const backup = sendBackup(data);
      let ok = false;
      try { await sendWeb3Forms(data); ok = true; } catch { ok = backup; }
      const params = { form_location: where, formation };
      if (ok && form.dataset.cbSuccess === 'inline') {
        fireLead(params);
        form.reset();
        [...form.elements].forEach((f) => { delete f.dataset.touched; if (f.willValidate) f.setAttribute('aria-invalid', 'false'); });
        showStatus(form, 'success', '<strong>Merci, votre demande est bien envoyée.</strong> Un conseiller vous rappelle sous 24 h ouvrées.');
      } else if (ok) {
        session.set(LEAD_KEY, params);
        location.assign(CFG.thanksUrl);
        return;
      } else {
        showStatus(form, 'error', `<strong>L’envoi n’a pas abouti.</strong> Réessayez dans un instant ou appelez-nous au <a href="${CFG.phoneHref}">${CFG.phoneLabel}</a>.`);
      }
      setBusy(form, false);
    });
  }

  /* ════════ 11. BARRE D'ACTION MOBILE ════════
     Masquée sur ordinateur (CSS), pendant l'affichage du bandeau cookies,
     quand un formulaire est à l'écran, et quand un champ a le focus
     (clavier virtuel) : elle ne recouvre jamais un bouton d'envoi. */
  function initActionBar() {
    if (document.body.hasAttribute('data-no-action-bar') || document.querySelector('.action-bar')) return;
    const course = { 'certibiocide-desinfectants': 'desinfectants', 'certibiocide-nuisibles': 'nuisibles', 'renouvellement-certibiocide': 'renouvellement' }[pageSlug()];
    const booking = course ? `${CFG.bookingUrl}?formation=${course}` : CFG.bookingUrl;
    const bar = document.createElement('nav');
    bar.className = 'action-bar';
    bar.setAttribute('aria-label', 'Contact rapide');
    bar.dataset.cbLocation = 'mobile_bar';
    bar.innerHTML = `
      <a class="action-bar-btn" href="${CFG.phoneHref}">${icon('phone')}<span>Appeler</span></a>
      <a class="action-bar-btn action-bar-btn--primary" href="${booking}">${icon('calendar')}<span>Réserver</span></a>`;
    document.body.append(bar);
    root.classList.add('has-action-bar');
    const forms = document.querySelectorAll('form[data-cb-lead]');
    if ('IntersectionObserver' in window && forms.length) {
      const visible = new Set();
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target)));
        bar.classList.toggle('is-hidden', visible.size > 0);
      }, { threshold: 0.1 });
      forms.forEach((f) => io.observe(f));
    }
    document.addEventListener('focusin', (e) => { if (e.target.matches('input, select, textarea')) root.classList.add('field-focus'); });
    document.addEventListener('focusout', () => root.classList.remove('field-focus'));
  }

  /* ════════ 12. SÉLECTEUR DE FORMATION ════════ */
  function initSelector() {
    document.querySelectorAll('[data-course-selector]').forEach((form) => {
      const result = form.querySelector('.selector-result');
      const RESULTS = {
        nuisibles: { title: 'Certibiocide Nuisibles (21 h)', text: 'Vous appliquez vous-même des rodenticides ou insecticides (TP14, TP18, TP20) : c’est le certificat des techniciens 3D.', href: 'certibiocide-nuisibles.html' },
        desinfectants: { title: 'Certibiocide Désinfectants (7 h)', text: 'Vous décidez de l’usage, achetez ou vendez des désinfectants TP2, TP3 ou TP4 : c’est la formation d’une journée.', href: 'certibiocide-desinfectants.html' },
        autres: { title: 'Certibiocide Nuisibles (21 h)', text: 'Vos produits relèvent des TP8, TP15 ou TP21 (bois, avicides, antisalissures) : le Certibiocide Nuisibles les couvre aussi. C’est la formation que nous proposons pour ces produits.', href: 'certibiocide-nuisibles.html' },
      };
      RESULTS.inconnu = { title: 'Parlons-en 5 minutes', text: 'Vous ne savez pas à quel type (TP) appartiennent vos produits : regardez la mention « TP » sur l’étiquette ou la fiche de données de sécurité, ou appelez-nous, nous vous orientons gratuitement.', href: 'formation-certibiocide.html' };
      const NOTES = {
        // Formulations reprises de la notice ministérielle « Certibiocide » (mai 2025)
        desinfectants: {
          applique: 'Le certificat est exigé du « décideur », la personne qui choisit les produits et définit les protocoles. Si vous appliquez uniquement des produits choisis par un décideur, en suivant ses protocoles, il n’est pas exigé pour vous.',
          achete: 'Vous choisissez les produits ou ordonnez leur achat : vous êtes « décideur » ou « acquéreur », le certificat est exigé.',
          vend: 'Vous vendez ces produits à des utilisateurs finaux : vous êtes « distributeur », le certificat est exigé.',
        },
        nuisibles: {
          applique: 'Le certificat « nuisibles » est exigé des utilisateurs professionnels, notamment les techniciens 3D.',
          achete: 'Le certificat « nuisibles » est aussi exigé des acquéreurs de ces produits.',
          vend: 'Le certificat « nuisibles » est aussi exigé des distributeurs de ces produits.',
        },
        autres: {
          applique: 'Selon la notice du ministère, le Certibiocide Nuisibles couvre aussi les TP8, TP15 et TP21.',
          achete: 'Selon la notice du ministère, le Certibiocide Nuisibles couvre aussi les TP8, TP15 et TP21.',
          vend: 'Selon la notice du ministère, le Certibiocide Nuisibles couvre aussi les TP8, TP15 et TP21.',
        },
      };
      form.addEventListener('change', () => {
        const v = Object.fromEntries(new FormData(form).entries());
        if (!v.q1 || !v.q2 || !v.q3) return;
        const key = RESULTS[v.q1] ? v.q1 : 'inconnu';
        const r = RESULTS[key];
        const note = NOTES[key] && NOTES[key][v.q2] ? `<p>${NOTES[key][v.q2]}</p>` : '';
        const group = v.q3 === 'groupe' ? '<p>Pour plusieurs salariés, demandez un devis de groupe : la formation est finançable par votre OPCO.</p>' : '';
        result.hidden = false;
        result.innerHTML = `<p class="selector-result-label">Notre recommandation</p>
          <p class="selector-result-title">${r.title}</p><p>${r.text}</p>${note}${group}
          <div class="selector-result-actions"><a class="btn btn--primary btn--md" href="${r.href}">${key === 'inconnu' ? 'Comparer les formations' : 'Voir la formation'}</a>
          <a class="btn btn--secondary btn--md" href="${CFG.phoneHref}">${icon('phone')} ${CFG.phoneLabel}</a></div>`;
        gtag('event', 'course_selector', { recommendation: key });
      });
    });
  }

  const init = () => {
    initHeader(); initTOC(); initAccordion(); initBlog(); initCounters(); initSmoothScroll(); initImages();
    initConsent(); initClickTracking(); initThanksPage();
    document.querySelectorAll('form[data-cb-lead]').forEach(initForm);
    initActionBar(); initSelector(); initReveal(); initSessions();
  };

  /* ════════ 12. ANIMATIONS AU DÉFILEMENT ════════
     Les éléments apparaissent en fondu quand ils entrent à l'écran.
     Rien n'est masqué sans JavaScript ni quand l'utilisateur
     a demandé moins d'animations. */
  function initReveal() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sel = ['.section-header', '.trust-item', '.usp-card', '.step-card', '.card-blog', '.card-feature', '.selector', '.accordion-item',
      '.faq-group-title', '.lead-box', '.guides-list li', '.related-posts-grid > *', '.contact-layout > *', '.day-plan > *',
      '.article-body > section > h2', '.figure-cpf', '.cta-final', '.encadre-bref'].join(',');
    const els = [...document.querySelectorAll(sel)].filter((el) => !el.closest('.ds-header, .ds-mobile-menu, .consent, .course-aside'));
    const vh = innerHeight;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) return; // déjà visible au chargement : pas d'effet
      const sibs = el.parentElement ? [...el.parentElement.children].filter((c) => c.matches(sel)) : [];
      const i = Math.max(0, sibs.indexOf(el));
      el.style.setProperty('--reveal-delay', `${Math.min(i, 5) * 70}ms`);
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ════════ 13. SESSIONS (données : assets/sessions.js) ════════
     Une seule source pour : le calendrier des pages formation, les onglets
     de l'accueil, la « Prochaine session » des cartes et la liste
     « Session souhaitée » du formulaire. Les sessions terminées sont
     masquées automatiquement. */
  const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const DAYS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
  const DAYS_LONG = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const parseDay = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const dayNum = (d) => (d.getDate() === 1 ? '1er' : String(d.getDate()));
  const sameDay = (s, e) => s.getTime() === e.getTime();
  const rangeLabel = (s, e) => {
    if (sameDay(s, e)) return `${dayNum(s)} ${MONTHS[s.getMonth()]} ${s.getFullYear()}`;
    return s.getMonth() === e.getMonth()
      ? `${dayNum(s)} – ${dayNum(e)} ${MONTHS[s.getMonth()]} ${s.getFullYear()}`
      : `${dayNum(s)} ${MONTHS[s.getMonth()]} – ${dayNum(e)} ${MONTHS[e.getMonth()]} ${e.getFullYear()}`;
  };
  const rangeLong = (s, e) => (sameDay(s, e)
    ? `du ${DAYS_LONG[s.getDay()]} ${dayNum(s)} ${MONTHS[s.getMonth()]} ${s.getFullYear()}`
    : `du ${DAYS_LONG[s.getDay()]} ${dayNum(s)} au ${DAYS_LONG[e.getDay()]} ${dayNum(e)} ${MONTHS[e.getMonth()]} ${e.getFullYear()}`);
  const weekdays = (s, e) => (sameDay(s, e) ? DAYS[s.getDay()] : `${DAYS[s.getDay()]} – ${DAYS[e.getDay()]}`);
  const dayRange = (s, e) => (sameDay(s, e) ? String(s.getDate()) : `${s.getDate()}–${e.getDate()}`);
  const plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
  function upcoming(key) {
    const c = (window.CB_SESSIONS || {})[key];
    if (!c || !Array.isArray(c.dates)) return null;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const seen = new Set();
    const list = c.dates.map(([a, b]) => ({ id: a, start: parseDay(a), end: parseDay(b || a) }))
      .filter((x) => x.end >= today && !seen.has(x.id) && seen.add(x.id))
      .sort((x, y) => x.start - y.start);
    return { key, conf: c, list };
  }
  const bookingHref = (key, x) => `${CFG.bookingUrl}?formation=${key}&amp;session=${x.id}`;

  function renderCalendar(el) {
    const key = el.dataset.sessions; const u = upcoming(key);
    if (!u) return;
    if (!u.list.length) { el.innerHTML = `<p class="sessions-empty">Les prochaines dates seront publiées prochainement. Appelez-nous au <a href="${CFG.phoneHref}">${CFG.phoneLabel}</a>.</p>`; return; }
    const groups = new Map();
    u.list.forEach((x) => { const k = `${MONTHS[x.start.getMonth()]} ${x.start.getFullYear()}`; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); });
    const block = ([month, rows]) => `<div class="sessions-month">
        <p class="sessions-month-title">${month.charAt(0).toUpperCase() + month.slice(1)}</p>
        <ul class="sessions-list">${rows.map((x) => `
          <li><a class="sessions-chip" href="${bookingHref(key, x)}" aria-label="Réserver la session ${rangeLong(x.start, x.end)}">
            <span class="sessions-days">${dayRange(x.start, x.end)}</span>
            <span class="sessions-weekdays">${weekdays(x.start, x.end)}</span>
          </a></li>`).join('')}
        </ul>
      </div>`;
    const limit = parseInt(el.dataset.sessionsMonths || '4', 10);
    const all = [...groups]; const first = all.slice(0, limit); const rest = all.slice(limit);
    const restCount = rest.reduce((n, [, rows]) => n + rows.length, 0);
    const restLabel = () => `Afficher ${restCount > 1 ? `les ${restCount} autres dates` : 'l’autre date'} (${rest[0][0]}${rest.length > 1 ? ` – ${rest[rest.length - 1][0]}` : ''})`;
    el.innerHTML = `<div class="sessions-grid">${first.map(block).join('')}${rest.length ? `<div class="sessions-rest" id="sessions-rest-${key}-${Math.random().toString(36).slice(2, 7)}" hidden>${rest.map(block).join('')}</div>` : ''}</div>
      ${rest.length ? `<p class="sessions-toggle-wrap"><button type="button" class="sessions-toggle" aria-expanded="false">${restLabel()}</button></p>` : ''}`;
    const btn = el.querySelector('.sessions-toggle');
    if (btn) {
      const box = el.querySelector('.sessions-rest');
      btn.setAttribute('aria-controls', box.id);
      btn.addEventListener('click', () => {
        const open = box.hidden; box.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'Masquer les dates suivantes' : restLabel();
      });
    }
  }

  function initSessionTabs(root) {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const k = { ArrowRight: 1, ArrowLeft: -1, Home: 'first', End: 'last' }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        const n = k === 'first' ? 0 : k === 'last' ? tabs.length - 1 : (i + k + tabs.length) % tabs.length;
        select(tabs[n], true);
      });
    });
    select(tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0]);
  }

  function initSessions() {
    // Prochaine session (le texte d'origine reste affiché s'il n'y a plus de date)
    document.querySelectorAll('[data-next-session]').forEach((el) => {
      const u = upcoming(el.dataset.nextSession);
      if (u && u.list.length) el.textContent = rangeLabel(u.list[0].start, u.list[0].end);
    });
    // Nombre de dates (onglets)
    document.querySelectorAll('[data-sessions-count]').forEach((el) => {
      const u = upcoming(el.dataset.sessionsCount);
      if (u) el.textContent = plural(u.list.length, 'date');
    });
    // Informations communes
    document.querySelectorAll('[data-sessions-info]').forEach((el) => {
      const u = upcoming(el.dataset.sessionsInfo);
      if (!u) return;
      el.innerHTML = `<p class="sessions-title">${u.conf.titre}</p>
        <ul class="sessions-facts">
          <li><span>Horaires</span> ${u.conf.horaires}</li>
          <li><span>Modalité</span> ${u.conf.modalite}</li>
        </ul>
        <p class="sessions-hint">Cliquez sur une date pour réserver votre place.</p>`;
    });
    document.querySelectorAll('[data-sessions]').forEach(renderCalendar);
    document.querySelectorAll('[data-sessions-tabs]').forEach(initSessionTabs);

    // Formulaire d'inscription : liste « Session souhaitée » selon la formation choisie
    document.querySelectorAll('[data-session-field]').forEach((group) => {
      const select = group.querySelector('select');
      const form = group.closest('form');
      const formation = form && form.querySelector('[name="formation"]');
      if (!select || !formation) return;
      const byFormation = {};
      Object.keys(window.CB_SESSIONS || {}).forEach((k) => { const u = upcoming(k); if (u && u.list.length) byFormation[u.conf.formation] = u; });
      const placeholder = select.options[0] ? select.options[0].cloneNode(true) : new Option('Je choisirai plus tard', '');
      const fill = (u) => {
        select.innerHTML = ''; select.appendChild(placeholder.cloneNode(true));
        if (!u) return;
        u.list.forEach((x) => {
          const o = document.createElement('option');
          o.value = `${rangeLabel(x.start, x.end)} (${x.id})`;
          o.textContent = `${rangeLabel(x.start, x.end)} · ${weekdays(x.start, x.end)}`;
          o.dataset.id = x.id;
          select.appendChild(o);
        });
      };
      const sync = () => { const u = byFormation[formation.value]; fill(u); group.hidden = !u; };
      const params = new URLSearchParams(location.search);
      const wantedKey = params.get('formation'); const wanted = params.get('session');
      if (wanted && wantedKey && window.CB_SESSIONS && window.CB_SESSIONS[wantedKey] && !formation.value) formation.value = window.CB_SESSIONS[wantedKey].formation;
      sync();
      if (wanted) { const opt = [...select.options].find((o) => o.dataset.id === wanted); if (opt) opt.selected = true; }
      formation.addEventListener('change', sync);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
