//  1. KONFIGURASI UTAMA 
const SITE_CONFIG = {
  // Format nomor WhatsApp internasional tanpa tanda "+" atau spasi (contoh: 6281234567890)
  whatsappNumber: '6281200000000',
  whatsappDisplay: '+62 812-0000-0000',
  phoneHref: '+6281200000000',
  phoneDisplay: '+62 812-0000-0000',

  // Alamat lengkap kos (Placeholder — ganti dengan alamat asli)
  address: 'Jl. ciwaru raya Kos No. 12, Kota Serang(Banten)',

  // Daftar keunggulan area sekitar
  areaHighlights: [
    'Akses mudah menuju jalan utama dan transportasi umum sekitar',
    'Dekat dengan area kampus, perkantoran, dan tempat makan harian',
    'Lingkungan perumahan yang tenang dengan minimarket di sekitar area',
  ],

  // URL Google Maps Embed (Ganti nilai src dengan link Embed dari Google Maps)
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1460.3002716627673!2d106.16392469771782!3d-6.129749361625912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e41f5954b6f5fb7%3A0x93e1656162de5a57!2sKosan%20bapak%20Daud!5e1!3m2!1sid!2sid!4v1796476625191!5m2!1sid!2sid" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"',

  // URL Google Maps untuk tombol "Lihat Lokasi di Google Maps"
  mapsExternalUrl: 'https://maps.app.goo.gl/fofLCnqKjYUKTt4T8',
  
};

  // 2. UTILITAS WHATSAPP & KONFIGURASI DOM
/**
 * Membuat tautan WhatsApp resmi dengan pesan otomatis yang sudah di-encode.
 * @param {string} message
 * @returns {string}
 */
function buildWhatsAppUrl(message) {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

/**
 * Mengisi informasi kontak, alamat, dan Google Maps dari SITE_CONFIG ke DOM.
 */
function applySiteConfig() {
  const addressTargets = ['display-address', 'contact-address', 'footer-address'];
  addressTargets.forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = SITE_CONFIG.address;
    }
  });

  const phoneEl = document.getElementById('contact-phone-number');
  if (phoneEl) {
    phoneEl.textContent = SITE_CONFIG.phoneDisplay;
    phoneEl.setAttribute('href', `tel:${SITE_CONFIG.phoneHref}`);
  }

  const footerPhoneEl = document.getElementById('footer-phone');
  if (footerPhoneEl) {
    footerPhoneEl.textContent = SITE_CONFIG.phoneDisplay;
    footerPhoneEl.setAttribute('href', `tel:${SITE_CONFIG.phoneHref}`);
  }

  const contactWaNumberEl = document.getElementById('contact-wa-number');
  if (contactWaNumberEl) {
    contactWaNumberEl.textContent = SITE_CONFIG.whatsappDisplay;
    contactWaNumberEl.setAttribute(
      'href',
      buildWhatsAppUrl('Halo Pemilik Rumah Kost, saya ingin bertanya mengenai ketersediaan kamar.')
    );
  }

  const areaHighlightsEl = document.getElementById('area-highlights');
  if (areaHighlightsEl && Array.isArray(SITE_CONFIG.areaHighlights)) {
    areaHighlightsEl.innerHTML = '';
    SITE_CONFIG.areaHighlights.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      areaHighlightsEl.appendChild(li);
    });
  }

  const mapsIframe = document.getElementById('google-maps-iframe');
  if (mapsIframe && SITE_CONFIG.mapsEmbedUrl) {
    mapsIframe.setAttribute('src', SITE_CONFIG.mapsEmbedUrl);
  }

  const mapsExternalLink = document.getElementById('maps-external-link');
  if (mapsExternalLink && SITE_CONFIG.mapsExternalUrl) {
    mapsExternalLink.setAttribute('href', SITE_CONFIG.mapsExternalUrl);
  }

  // Perbarui semua tautan WhatsApp umum (.js-wa-link)
  const genericWaLinks = document.querySelectorAll('.js-wa-link');
  genericWaLinks.forEach((link) => {
    const customMsg =
      link.getAttribute('data-wa-message') ||
      'Halo Pemilik Rumah Kost, saya ingin menanyakan informasi kamar.';
    link.setAttribute('href', buildWhatsAppUrl(customMsg));
  });

  // Perbarui semua tombol "Tanya Ketersediaan" kamar (.js-room-inquiry)
  const roomInquiryLinks = document.querySelectorAll('.js-room-inquiry');
  roomInquiryLinks.forEach((link) => {
    const roomName = link.getAttribute('data-room-name') || 'kamar kos';
    const roomPrice = link.getAttribute('data-room-price') || '';
    const priceSuffix = roomPrice ? ` (${roomPrice})` : '';
    const message = `Halo Pemilik Rumah Kost, saya tertarik dengan ${roomName}${priceSuffix}. Apakah kamar ini masih tersedia?`;
    link.setAttribute('href', buildWhatsAppUrl(message));
  });
}

  //  3. KONTAK INTERAKTIF (PILIH KAMAR -> PESAN WHATSAPP OTOMATIS)

function initContactWhatsAppSelector() {
  const roomSelect = document.getElementById('room-select');
  const contactWaCta = document.getElementById('contact-wa-cta');

  if (!roomSelect || !contactWaCta) {
    return;
  }

  const updateContactHref = () => {
    const selectedTopic = roomSelect.value;
    const message = `Halo Pemilik Rumah Kost, saya ingin menanyakan ketersediaan dan informasi mengenai ${selectedTopic}.`;
    contactWaCta.setAttribute('href', buildWhatsAppUrl(message));
  };

  updateContactHref();
  roomSelect.addEventListener('change', updateContactHref);
}

/* ==========================================================================
   4. STICKY NAVBAR & HAMBURGER MENU
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('site-header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta');

  // Sticky scroll background
  const handleHeaderScroll = () => {
    if (!header) return;
    if (window.scrollY > 16) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  if (!hamburgerBtn || !mobileMenu) {
    return;
  }

  const closeMenu = () => {
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.setAttribute('aria-label', 'Buka menu navigasi');
    mobileMenu.hidden = true;
  };

  const openMenu = () => {
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    hamburgerBtn.setAttribute('aria-label', 'Tutup menu navigasi');
    mobileMenu.hidden = false;
  };

  hamburgerBtn.addEventListener('click', () => {
    const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Tutup otomatis setelah memilih link navigasi mobile
  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Tutup jika menekan tombol Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && hamburgerBtn.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      hamburgerBtn.focus();
    }
  });

  // Tutup menu mobile saat ukuran layar diperlebar ke desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 920 && !mobileMenu.hidden) {
      closeMenu();
    }
  });
}

  //  5. SMOOTH SCROLLING DENGAN KOMPENSASI STICKY HEADER
function initSmoothScrolling() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  const header = document.getElementById('site-header');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      event.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const targetTop =
        targetElement.getBoundingClientRect().top + window.scrollY - headerHeight - 8;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });
}

/* ==========================================================================
   6. ACTIVE NAVIGATION BERDASARKAN SECTION
   ========================================================================== */
function initActiveSectionObserver() {
  const navSections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  if (!navSections.length || !allNavLinks.length) {
    return;
  }

  const setActiveLink = (sectionId) => {
    allNavLinks.forEach((link) => {
      const linkSection = link.getAttribute('data-section');
      if (linkSection === sectionId) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'location');
      } else {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      }
    });
  };

  if (!('IntersectionObserver' in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          // Hanya perbarui link navigasi untuk section yang ada di navbar
          const hasMatchingNav = document.querySelector(`.nav-link[data-section="${id}"]`);
          if (hasMatchingNav) {
            setActiveLink(id);
          }
        }
      });
    },
    {
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0,
    }
  );

  navSections.forEach((section) => observer.observe(section));
}

/* ==========================================================================
   7. ANIMASI MUNCUL HALUS (INTERSECTION OBSERVER)
   ========================================================================== */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.08,
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   8. TOMBOL KEMBALI KE ATAS
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const toggleVisibility = () => {
    if (window.scrollY > 420) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  };

  toggleVisibility();
  window.addEventListener('scroll', toggleVisibility, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  });
}

/* ==========================================================================
   9. FALLBACK GAMBAR & TAHUN COPYRIGHT OTOMATIS
   ========================================================================== */
function initImageFallbacks() {
  const images = document.querySelectorAll('.image-frame img');
  images.forEach((img) => {
    const markError = () => {
      const parent = img.closest('.image-frame');
      if (parent) {
        parent.classList.add('is-error');
      }
    };

    img.addEventListener('error', markError);

    if (img.complete && img.naturalWidth === 0) {
      markError();
    }
  });
}

function initCopyrightYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   10. INISIALISASI APLIKASI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  applySiteConfig();
  initContactWhatsAppSelector();
  initNavigation();
  initSmoothScrolling();
  initActiveSectionObserver();
  initRevealAnimations();
  initBackToTop();
  initImageFallbacks();
  initCopyrightYear();
});
