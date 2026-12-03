/* =========================================================
   Alhafi Koïbour — script.js
   1. Formulaire de contact (mailto, sans serveur)
   2. Carrousel d'accueil
   3. Bandeau défilant des certifications
   ========================================================= */

/* ---------- 1. Formulaire de contact ---------- */

/* Une seule adresse pour tout le site : gardez les pieds de page alignés. */
const CONTACT_EMAIL = 'contact@alhafikoibour.com';

const form = document.getElementById('contactForm');

if (form) {
  const status = document.getElementById('contactStatus');

  const notify = (message) => {
    if (!status) return;
    status.textContent = message;
    status.hidden = false;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const value = (name) => String(data.get(name) ?? '').trim();

    const service = value('service');
    const email = value('email');

    const subject = encodeURIComponent(
      `${service ? `[${service}] ` : ''}${value('sujet')}`
    );

    const lines = [
      value('message'),
      '',
      '—',
      `${value('prenom')} ${value('nom')}`.trim(),
      email ? `Répondre à : ${email}` : ''
    ].filter(Boolean);

    const body = encodeURIComponent(lines.join('\n'));

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    notify(
      `Votre logiciel de messagerie va s'ouvrir. S'il ne s'ouvre pas, ` +
      `écrivez directement à ${CONTACT_EMAIL}.`
    );
  });
}

/* ---------- 2. Carrousel d'accueil ---------- */

const heroCarousel = document.querySelector('.hero-carousel');

if (heroCarousel) {
  const slides = Array.from(heroCarousel.querySelectorAll('.hero-slide'));

  if (slides.length > 1) {
    const previousButton = heroCarousel.querySelector('[data-hero-previous]');
    const nextButton = heroCarousel.querySelector('[data-hero-next]');
    const toggleButton = heroCarousel.querySelector('[data-hero-toggle]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let activeSlide = 0;
    let autoplayId = null;
    let autoplayEnabled = !reducedMotion.matches;

    const showSlide = (index) => {
      activeSlide = (index + slides.length) % slides.length;
      heroCarousel.dataset.activeSlide = String(activeSlide);

      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeSlide;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
        /* inert retire les liens de la diapo masquée de l'ordre de tabulation */
        slide.inert = !isActive;
      });
    };

    const stopAutoplay = () => {
      window.clearInterval(autoplayId);
      autoplayId = null;
    };

    const startAutoplay = () => {
      if (!autoplayEnabled || autoplayId !== null) return;
      if (reducedMotion.matches || document.hidden) return;
      if (heroCarousel.matches(':hover')) return;
      if (heroCarousel.contains(document.activeElement)) return;
      autoplayId = window.setInterval(() => showSlide(activeSlide + 1), 6000);
    };

    const restartAutoplay = () => {
      stopAutoplay();
      startAutoplay();
    };

    const syncToggle = () => {
      if (!toggleButton) return;
      toggleButton.dataset.state = autoplayEnabled ? 'playing' : 'paused';
      toggleButton.textContent = autoplayEnabled ? '❚❚' : '▶';
      toggleButton.setAttribute(
        'aria-label',
        autoplayEnabled ? 'Mettre le diaporama en pause' : 'Reprendre le diaporama'
      );
    };

    previousButton?.addEventListener('click', () => {
      showSlide(activeSlide - 1);
      restartAutoplay();
    });

    nextButton?.addEventListener('click', () => {
      showSlide(activeSlide + 1);
      restartAutoplay();
    });

    toggleButton?.addEventListener('click', () => {
      autoplayEnabled = !autoplayEnabled;
      syncToggle();
      if (autoplayEnabled) restartAutoplay();
      else stopAutoplay();
    });

    heroCarousel.addEventListener('mouseenter', stopAutoplay);
    heroCarousel.addEventListener('mouseleave', startAutoplay);
    heroCarousel.addEventListener('focusin', stopAutoplay);

    /* Ne relance que si le focus sort vraiment du carrousel */
    heroCarousel.addEventListener('focusout', (event) => {
      if (!heroCarousel.contains(event.relatedTarget)) startAutoplay();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    });

    reducedMotion.addEventListener('change', (event) => {
      autoplayEnabled = !event.matches;
      syncToggle();
      if (autoplayEnabled) restartAutoplay();
      else stopAutoplay();
    });

    showSlide(0);
    syncToggle();
    startAutoplay();
  }
}

/* ---------- 3. Bandeau défilant des certifications ---------- */

const certTrack = document.querySelector('[data-cert-track]');
const certGroup = certTrack?.querySelector('[data-cert-group]');

if (certTrack && certGroup) {
  const duplicate = certGroup.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  duplicate.inert = true;
  duplicate.querySelectorAll('a').forEach((link) => {
    link.tabIndex = -1;
  });
  certTrack.appendChild(duplicate);
  certTrack.classList.add('is-ready');
}
