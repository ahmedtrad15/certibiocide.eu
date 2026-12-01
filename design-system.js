/* ═══════════════════════════════════════════════════════════════
   CERTIBIOCIDE-FORMATION.NET — Design System JS v2.0
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ════════════════════════════════════════
   1. HEADER : scroll effect + mobile menu
   ════════════════════════════════════════ */

(function initHeader() {
  const header = document.querySelector('.ds-header');
  const burger = document.querySelector('.ds-burger');
  const mobileMenu = document.querySelector('.ds-mobile-menu');
  const mobileClose = document.querySelector('.ds-mobile-close');

  if (!header) return;

  // Scroll shadow
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Burger open
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      mobileMenu.classList.add('open');
      document.body.style.overflow = 'hidden';
      burger.setAttribute('aria-expanded', 'true');
    });
  }

  // Close mobile menu
  const closeMobile = () => {
    mobileMenu && mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    burger && burger.setAttribute('aria-expanded', 'false');
  };
  mobileClose && mobileClose.addEventListener('click', closeMobile);

  // Close on backdrop click
  document.addEventListener('click', (e) => {
    if (mobileMenu && mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !burger.contains(e.target)) {
      closeMobile();
    }
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobile();
  });
})();

/* ════════════════════════════════════════
   2. TOC : active section + progress + mobile
   ════════════════════════════════════════ */

(function initTOC() {
  const tocLinks = document.querySelectorAll('.ds-toc-link');
  const tocProgress = document.querySelector('.ds-toc-progress');
  const headings = [];

  if (!tocLinks.length) return;

  tocLinks.forEach(link => {
    const id = link.getAttribute('href').replace('#', '');
    const el = document.getElementById(id);
    if (el) headings.push({ el, link });
  });

  // Progress bar
  const updateProgress = () => {
    if (!tocProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    tocProgress.style.width = Math.min(100, (scrollTop / docHeight) * 100) + '%';
  };

  // Active section detection
  const updateActive = () => {
    const scrollY = window.scrollY + 120;
    let current = null;
    headings.forEach(({ el }) => {
      if (el.offsetTop <= scrollY) current = el.id;
    });
    tocLinks.forEach(link => {
      const isActive = link.getAttribute('href') === '#' + current;
      link.classList.toggle('active', isActive);
    });
  };

  window.addEventListener('scroll', () => {
    updateActive();
    updateProgress();
  }, { passive: true });

  updateActive();
  updateProgress();

  // Mobile TOC toggle
  const mobileTrigger = document.querySelector('.ds-toc-mobile-trigger');
  const mobileContent = document.querySelector('.ds-toc-mobile-content');
  if (mobileTrigger && mobileContent) {
    mobileTrigger.addEventListener('click', () => {
      const open = mobileContent.classList.toggle('open');
      mobileTrigger.querySelector('.ds-toc-arrow').style.transform = open ? 'rotate(180deg)' : '';
    });
  }
})();

/* ════════════════════════════════════════
   3. ACCORDION / FAQ
   ════════════════════════════════════════ */

(function initAccordion() {
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.contains('open');

      // Close all siblings
      item.closest('.accordion-wrap, .faq-list, section')
        .querySelectorAll('.accordion-item.open')
        .forEach(o => {
          if (o !== item) {
            o.classList.remove('open');
            o.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
          }
        });

      item.classList.toggle('open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });
})();

/* ════════════════════════════════════════
   4. BLOG FILTERS (client-side)
   ════════════════════════════════════════ */

(function initBlogFilters() {
  const filterBtns = document.querySelectorAll('.blog-filter-btn');
  const cards = document.querySelectorAll('[data-cocon]');
  const countEl = document.querySelector('.blog-results-count');
  if (!filterBtns.length || !cards.length) return;

  let active = 'all';

  const applyFilter = () => {
    let visible = 0;
    cards.forEach(card => {
      const cocon = card.dataset.cocon;
      const show = active === 'all' || cocon === active;
      card.style.display = show ? '' : 'none';
      card.closest('.blog-grid-item') && (card.closest('.blog-grid-item').style.display = show ? '' : 'none');
      if (show) visible++;
    });
    if (countEl) countEl.textContent = visible + ' article' + (visible > 1 ? 's' : '');
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      active = btn.dataset.filter;
      applyFilter();
    });
  });
})();

/* ════════════════════════════════════════
   5. SEARCH (basic client-side)
   ════════════════════════════════════════ */

(function initSearch() {
  const input = document.querySelector('.blog-search-input');
  const cards = document.querySelectorAll('[data-search]');
  if (!input || !cards.length) return;

  let debounce;
  input.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      const q = input.value.trim().toLowerCase();
      cards.forEach(card => {
        const text = card.dataset.search.toLowerCase();
        const match = !q || text.includes(q);
        card.style.display = match ? '' : 'none';
        const item = card.closest('.blog-grid-item');
        if (item) item.style.display = match ? '' : 'none';
      });
    }, 200);
  });
})();

/* ════════════════════════════════════════
   6. COUNTERS (intersection observer)
   ════════════════════════════════════════ */

(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const easeOut = (t) => t * (2 - t);
  const animateCount = (el, target, duration = 1500) => {
    const start = performance.now();
    const isDecimal = target % 1 !== 0;
    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = easeOut(progress) * target;
      el.textContent = isDecimal ? value.toFixed(1) : Math.floor(value).toLocaleString('fr-FR');
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString('fr-FR');
    };
    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = '1';
        animateCount(entry.target, parseFloat(entry.target.dataset.target));
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ════════════════════════════════════════
   7. MOBILE CTA FLOAT
   ════════════════════════════════════════ */

(function initMobileFloat() {
  const float = document.querySelector('.cta-mobile-float');
  const closeBtn = document.querySelector('.cta-mobile-float-close');
  if (!float) return;

  const dismissed = localStorage.getItem('cta-float-dismissed');
  if (dismissed && Date.now() - parseInt(dismissed) < 7 * 24 * 60 * 60 * 1000) {
    float.style.display = 'none';
    return;
  }

  closeBtn && closeBtn.addEventListener('click', () => {
    float.style.display = 'none';
    localStorage.setItem('cta-float-dismissed', Date.now().toString());
  });
})();

/* ════════════════════════════════════════
   8. SMOOTH SCROLL (TOC anchors)
   ════════════════════════════════════════ */

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ════════════════════════════════════════
   9. LAZY IMAGE FALLBACK
   ════════════════════════════════════════ */

document.querySelectorAll('img[loading="lazy"]').forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const placeholder = img.nextElementSibling;
    if (placeholder && placeholder.classList.contains('card-blog-placeholder')) {
      placeholder.style.display = 'flex';
    }
  });
});
