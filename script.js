// Formulaire de contact : ouvre la messagerie avec le message pré-rempli (aucun serveur requis).
// Les barres de progression et leur carousel ont été supprimés avec les pourcentages.
const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get('sujet'));
    const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('prenom')} ${data.get('nom')}`);
    window.location.href = `mailto:alhafikoibour@gmail.com?subject=${subject}&body=${body}`;
  });
}

const heroCarousel = document.querySelector('.hero-carousel');

if (heroCarousel) {
  const slides = Array.from(heroCarousel.querySelectorAll('.hero-slide'));
  const previousButton = heroCarousel.querySelector('[data-hero-previous]');
  const nextButton = heroCarousel.querySelector('[data-hero-next]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeSlide = 0;
  let autoplayId = null;

  const showSlide = (index) => {
    activeSlide = (index + slides.length) % slides.length;
    heroCarousel.dataset.activeSlide = String(activeSlide);

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeSlide;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
  };

  const stopAutoplay = () => {
    window.clearInterval(autoplayId);
    autoplayId = null;
  };

  const startAutoplay = () => {
    if (
      reducedMotion.matches ||
      document.hidden ||
      heroCarousel.matches(':hover') ||
      heroCarousel.contains(document.activeElement) ||
      autoplayId !== null
    ) {
      return;
    }

    autoplayId = window.setInterval(() => showSlide(activeSlide + 1), 5000);
  };

  const navigate = (direction) => {
    showSlide(activeSlide + direction);
    stopAutoplay();
    startAutoplay();
  };

  previousButton.addEventListener('click', () => navigate(-1));
  nextButton.addEventListener('click', () => navigate(1));
  heroCarousel.addEventListener('mouseenter', stopAutoplay);
  heroCarousel.addEventListener('mouseleave', startAutoplay);
  heroCarousel.addEventListener('focusin', stopAutoplay);
  heroCarousel.addEventListener('focusout', startAutoplay);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  startAutoplay();
}

const certTrack = document.querySelector('[data-cert-track]');
const certGroup = certTrack && certTrack.querySelector('[data-cert-group]');

if (certTrack && certGroup) {
  const duplicate = certGroup.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  duplicate.querySelectorAll('a').forEach((link) => {
    link.tabIndex = -1;
  });
  certTrack.appendChild(duplicate);
  certTrack.classList.add('is-ready');
}