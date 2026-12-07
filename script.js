/* ============================================================
   Laélien Cavé — Interactions
   ============================================================ */

(function () {
  'use strict';

  const root = document.documentElement;
  const body = document.body;

  /* ---------- Theme (persistant) ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('lc-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', savedTheme || (prefersDark ? 'dark' : 'light'));

  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('lc-theme', next);
  });

  /* ---------- Halo qui suit la souris ---------- */
  const cursorGlow = document.getElementById('cursorGlow');
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (cursorGlow && finePointer && !reducedMotion) {
    let gx = window.innerWidth / 2;
    let gy = window.innerHeight / 3;
    let tx = gx;
    let ty = gy;

    window.addEventListener('pointermove', (event) => {
      tx = event.clientX;
      ty = event.clientY;
      cursorGlow.classList.add('visible');
    }, { passive: true });

    window.addEventListener('pointerleave', () => cursorGlow.classList.remove('visible'));

    const follow = () => {
      gx += (tx - gx) * 0.07;
      gy += (ty - gy) * 0.07;
      cursorGlow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(follow);
    };
    follow();
  }

  /* ---------- Menu mobile ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  const navLinksAll = navLinks.querySelectorAll('a');

  function closeMenu(restoreFocus = false) {
    if (!navLinks.classList.contains('open')) return;
    navLinks.classList.remove('open');
    body.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Ouvrir le menu');
    if (restoreFocus) menuBtn.focus();
  }

  menuBtn.addEventListener('click', () => {
    const isOpen = !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', isOpen);
    body.classList.toggle('menu-open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    if (isOpen && window.matchMedia('(max-width: 900px)').matches) {
      window.setTimeout(() => navLinksAll[0].focus(), 280);
    }
  });

  // Rotation ou redimensionnement : on referme le menu plein écran.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });

  navLinksAll.forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('click', (event) => {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(event.target) &&
        !menuBtn.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu(true);
  });

  /* ---------- Nav, barre de progression et retour en haut ---------- */
  const nav = document.querySelector('.nav');
  const progress = document.getElementById('scrollProgress');
  const toTop = document.getElementById('toTop');

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 24);
    toTop.classList.toggle('visible', y > 600);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  onScroll();

  /* ---------- Lien actif dans la navigation ---------- */
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinksAll.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((section) => navObserver.observe(section));
  }

  /* ---------- Reveal au scroll ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach((item, i) => {
      item.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
      observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  /* ---------- Année dans le footer ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Copier l'email ---------- */
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      const label = button.querySelector('span');
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const tmp = document.createElement('textarea');
          tmp.value = value;
          tmp.style.position = 'fixed';
          tmp.style.opacity = '0';
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand('copy');
          tmp.remove();
        }
        label.textContent = 'Copié !';
      } catch (error) {
        label.textContent = 'Copiez : ' + value;
      }
      window.setTimeout(() => { label.textContent = "Copier l'email"; }, 2200);
    });
  });

  /* ---------- Formulaire de contact (envoi direct) ---------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  const submitLabel = document.getElementById('submitLabel');
  const originalLabel = submitLabel.textContent;
  // Clé gratuite Web3Forms : https://web3forms.com/ (à recevoir une fois par email).
  const WEB3FORMS_KEY = 'badc2af6-b016-4234-a193-dfcdd576d263';
  const endpoint = 'https://api.web3forms.com/submit';
  const keyMissing = !WEB3FORMS_KEY || WEB3FORMS_KEY.startsWith('A_REMPLACER');

  if (keyMissing) {
    status.style.color = 'var(--pink-text)';
    status.textContent = 'Clé Web3Forms à configurer : colle ta clé dans script.js (WEB3FORMS_KEY).';
  }

  // Les boutons de forfaits pré-remplissent le formulaire de contact.
  document.querySelectorAll('[data-plan]').forEach((button) => {
    button.addEventListener('click', () => {
      const plan = button.dataset.plan;
      form.elements.namedItem('type').value =
        plan === 'Supervision' ? 'Supervision de projet'
        : plan === 'Demande sur mesure' ? 'Autre demande'
        : "Création de site avec l'IA";
      const message = form.elements.namedItem('message');
      if (!message.value.trim()) {
        message.value = plan === 'Demande sur mesure'
          ? 'Bonjour, je fais une demande sur mesure. Voici mon projet et le budget que je peux mettre :'
          : `Bonjour, je suis intéressé(e) par « ${plan} ». Pouvez-vous me recontacter ?`;
      }
    });
  });

  if (location.protocol !== 'http:' && location.protocol !== 'https:') {
    document.getElementById('formNotice').hidden = false;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      status.style.color = 'var(--pink-text)';
      status.textContent = 'Merci de remplir tous les champs correctement.';
      form.reportValidity();
      return;
    }

    if (keyMissing) {
      status.style.color = 'var(--pink-text)';
      status.textContent = 'Clé Web3Forms à configurer : colle ta clé dans script.js (WEB3FORMS_KEY).';
      return;
    }

    // Petit délai anti-spam côté navigateur.
    const lastSend = Number(localStorage.getItem('lc-last-send') || 0);
    if (Date.now() - lastSend < 15000) {
      status.style.color = 'var(--pink-text)';
      status.textContent = 'Merci de patienter quelques secondes avant de renvoyer un message.';
      return;
    }

    const data = new FormData(form);
    const type = (data.get('type') || '').toString();
    const email = (data.get('email') || '').toString().trim();
    const payload = {
      access_key: WEB3FORMS_KEY,
      name: (data.get('name') || '').toString().trim(),
      email,
      replyto: email,
      type,
      message: (data.get('message') || '').toString().trim(),
      subject: `Nouvelle demande — ${type}`,
      botcheck: Boolean(data.get('botcheck')),
      _honey: (data.get('_honey') || '').toString()
    };

    submitBtn.disabled = true;
    submitLabel.textContent = 'Envoi en cours…';
    status.style.color = 'var(--text-secondary)';
    status.textContent = 'Envoi de votre message…';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      const reason = String(result.body?.data?.message || result.message || '').toLowerCase();

      if (result.success !== true) {
        if (reason.includes('access key') || reason.includes('invalid') || reason.includes('key')) {
          throw new Error('Clé Web3Forms invalide : colle la bonne clé dans script.js (WEB3FORMS_KEY).');
        }
        throw new Error(result.body?.data?.message || result.message || 'Le service a refusé l’envoi.');
      }

      status.style.color = 'var(--green-text)';
      status.textContent = '✓ Message envoyé ! Je vous réponds sous 24 h.';
      localStorage.setItem('lc-last-send', String(Date.now()));
      form.reset();
    } catch (error) {
      status.style.color = 'var(--pink-text)';
      status.textContent = error.message && !error.message.startsWith('HTTP')
        ? error.message
        : 'L’envoi a échoué. Réessayez ou écrivez-moi à laelien.cve@gmail.com.';
    } finally {
      submitBtn.disabled = false;
      submitLabel.textContent = originalLabel;
    }
  });
})();
