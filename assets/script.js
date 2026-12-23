(() => {
  'use strict';

  const cfg = typeof SITE_CONFIG !== 'undefined' ? SITE_CONFIG : {
    brandName: 'YKB Media',
    whatsappNumber: '919876543210',
    phoneDisplay: '+91 98765 43210',
    email: 'contact@ykbmedia.com',
    location: 'Delhi NCR, India',
    social: {}
  };

  // 1. Dynamic Year
  document.querySelectorAll('#year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // 2. Inject config contact details & social links
  document.querySelectorAll('[data-contact="phone"]').forEach(el => {
    el.textContent = cfg.phoneDisplay;
    if (el.tagName === 'A') el.href = `tel:${cfg.phoneDisplay.replace(/\s+/g, '')}`;
  });
  document.querySelectorAll('[data-contact="email"]').forEach(el => {
    el.textContent = cfg.email;
    if (el.tagName === 'A') el.href = `mailto:${cfg.email}`;
  });
  document.querySelectorAll('[data-contact="location"]').forEach(el => {
    el.textContent = cfg.location;
  });
  document.querySelectorAll('[data-wa-link]').forEach(el => {
    const text = encodeURIComponent(`Hello ${cfg.brandName}, I want to enquire about your services.`);
    el.href = `https://wa.me/${cfg.whatsappNumber}?text=${text}`;
  });
  if (cfg.social) {
    Object.entries(cfg.social).forEach(([key, url]) => {
      if (!url) return;
      document.querySelectorAll(`[data-social="${key}"]`).forEach(el => {
        el.href = url;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      });
    });
  }

  // 3. Header scroll state & scroll progress bar
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 30);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = h > 0 ? `${Math.min(100, (y / h) * 100)}%` : '0%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 4. Mobile menu & dropdown toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
  document.querySelectorAll('.nav-dropdown').forEach(dd => {
    const btn = dd.querySelector('.nav-drop-button');
    if (!btn) return;
    btn.addEventListener('click', e => {
      e.preventDefault();
      const open = dd.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // 5. Scroll reveal animation (fixes original entries[0] bug)
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => obs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('active'));
  }

  // 6. Animated counters
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1100;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        countObs.unobserve(el);
      });
    }, { threshold: 0.35 });
    counters.forEach(el => countObs.observe(el));
  }

  // 7. Portfolio category filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portItems = document.querySelectorAll('.portfolio .port');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      portItems.forEach(item => {
        const cats = (item.dataset.category || '').split(' ');
        const show = f === 'all' || cats.includes(f);
        item.classList.toggle('hidden', !show);
      });
    });
  });

  // 8. FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
        const oa = other.querySelector('.faq-a');
        if (oa) oa.style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  // 9. Enquiry Form -> WhatsApp (works cleanly with #enquiry-form)
  const form = document.getElementById('enquiry-form');
  const statusEl = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = (fd.get('name') || '').toString().trim();
      const phone = (fd.get('phone') || '').toString().trim();
      const email = (fd.get('email') || '').toString().trim();
      const biz = (fd.get('businessType') || 'Not specified').toString().trim();
      const service = (fd.get('service') || '').toString().trim();
      const budget = (fd.get('budget') || 'Not decided').toString().trim();
      const pref = (fd.get('contactPreference') || 'WhatsApp').toString().trim();
      const details = (fd.get('details') || '').toString().trim();

      if (!name || !phone || !service || !details) {
        if (statusEl) statusEl.textContent = 'Please fill all required (*) fields.';
        return;
      }

      const lines = [
        `Hello ${cfg.brandName}! New Project Enquiry:`,
        `• Name: ${name}`,
        `• Phone: ${phone}`,
        email ? `• Email: ${email}` : null,
        `• Business Type: ${biz}`,
        `• Service Required: ${service}`,
        `• Approx. Budget: ${budget}`,
        `• Preferred Contact: ${pref}`,
        `• Details: ${details}`
      ].filter(Boolean).join('\n');

      const waUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(lines)}`;
      if (statusEl) statusEl.textContent = 'Opening WhatsApp with your project enquiry… Press Send there to deliver.';
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // 10. Active nav highlight on scroll
  const sections = document.querySelectorAll('main section[id]');
  if (sections.length) {
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
      });
      if (!current) return;
      document.querySelectorAll('.primary-nav .nav-link').forEach(a => {
        const href = a.getAttribute('href') || '';
        a.classList.toggle('active', href === `#${current}`);
      });
    }, { passive: true });
  }
})();
