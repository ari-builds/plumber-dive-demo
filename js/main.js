/* FlowFix — main interactions */
/* Plain, direct, no buzzwords */

(() => {
  'use strict';

  // Respect reduced motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Chip selection
  const chips = document.querySelectorAll('.chip');
  let selectedChip = null;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (selectedChip) selectedChip.classList.remove('active');
      chip.classList.add('active');
      selectedChip = chip;
    });

    chip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        chip.click();
      }
    });
  });

  // Form submit (demo only)
  const form = document.getElementById('report');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const data = {
        chip: selectedChip ? selectedChip.dataset.chip : 'Unspecified',
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        desc: form.desc.value.trim()
      };

      // Demo feedback
      const btn = form.querySelector('.send-btn');
      const original = btn.textContent;
      btn.textContent = 'Sent — demo only';
      btn.disabled = true;
      btn.style.background = '#4a7c3a';

      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
        btn.style.background = '';
        form.reset();
        if (selectedChip) {
          selectedChip.classList.remove('active');
          selectedChip = null;
        }
      }, 2000);

      console.log('[FlowFix demo] Form data:', data);
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        target.focus({ preventScroll: true });
      }
    });
  });

  // Scroll indicator: hero depth fade
  const hero = document.getElementById('hero');
  const heroDepth = hero?.querySelector('.hero-depth');
  if (hero && heroDepth && !prefersReduced) {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = hero.offsetHeight;
      const progress = Math.min(scrollY / (heroHeight * 0.6), 1);
      heroDepth.style.opacity = 0.3 + progress * 0.7;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // Parallax caustics on scroll (subtle)
  const caustics = document.querySelectorAll('.caustic');
  if (caustics.length && !prefersReduced) {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        caustics.forEach((c, i) => {
          const speed = 0.03 + i * 0.01;
          const offset = scrollY * speed;
          c.style.transform = `translateY(${offset}px)`;
        });
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // IntersectionObserver for section reveals
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.section').forEach(section => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(24px)';
      section.style.transition = 'opacity 600ms ease, transform 600ms ease';
      observer.observe(section);
    });
  }

  // Viewport height fix for mobile browsers
  const setVh = () => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  };
  setVh();
  window.addEventListener('resize', setVh);

  // Log ready
  console.log('FlowFix demo loaded');
})();