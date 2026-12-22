/**
 * Condecip Mirror - interaksi ringan
 * Ganti nomor/pesan WA di sini (satu tempat).
 */
const WA_NUMBER = '6287822503406';
const WA_TEXT = `Halo Kak Condecip Mirror, saya mau sewa convex mirror.
Nama: 
Acara (wedding/sempro/CFD/lainnya): 
Desain: 
Tanggal & jam: 
Lokasi: 
Boleh info ketersediaan dan total harganya ya, Kak. Terima kasih.`;

function buildWaLink() {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;
}

function initWaLinks() {
  const href = buildWaLink();
  document.querySelectorAll('.js-wa-link').forEach((el) => {
    el.setAttribute('href', href);
  });
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Buka menu');
    menu.classList.remove('is-open');
  };

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    if (open) {
      close();
    } else {
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Tutup menu');
      menu.classList.add('is-open');
    }
  });

  menu.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', close);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 720) close();
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  if (!lightbox || !img || !caption || !closeBtn) return;

  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    img.src = '';
    img.alt = '';
    caption.textContent = '';
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.gallery-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-full');
      const cap = btn.getAttribute('data-caption') || '';
      const thumb = btn.querySelector('img');
      img.src = src;
      img.alt = thumb ? thumb.alt : cap;
      caption.textContent = cap;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) close();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initWaLinks();
  initMobileNav();
  initLightbox();
});
