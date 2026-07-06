/* ============================================================
   AURA FAMILY DENTAL CARE — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Nav: transparent → white on scroll ── */
  const nav = document.querySelector('.nav');
  if (nav) {
    const heroEl = document.querySelector('.hero');
    function updateNav() {
      const scrolled = window.scrollY > 40;
      nav.classList.toggle('scrolled', scrolled);
      if (heroEl) nav.classList.toggle('transparent', !scrolled);
    }
    if (heroEl) nav.classList.add('transparent');
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav();
  }

  /* ── Mobile menu ── */
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.nav-mobile');
  const navClose   = document.querySelector('.nav-close');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  if (navClose && mobileNav) {
    navClose.addEventListener('click', closeMobile);
  }
  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobile));
  }
  function closeMobile() {
    mobileNav && mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ── Scroll reveal ── */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible', 'in-view');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => revealObs.observe(el));
  }

  /* ── Stats counter ── */
  const statNums = document.querySelectorAll('.stat-number[data-target]');
  if (statNums.length) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          countObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    statNums.forEach(el => countObs.observe(el));
  }

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const suffix   = el.dataset.suffix || '';
    const duration = 1800;
    const start    = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ── Active nav link highlighting ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const id = this.getAttribute('href');
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const navHeight = nav ? nav.offsetHeight : 0;
        window.scrollTo({ top: target.offsetTop - navHeight - 16, behavior: 'smooth' });
      }
    });
  });

  /* ── WhatsApp FAB tooltip on hover ── */
  const fab = document.querySelector('.whatsapp-fab');
  if (fab) {
    fab.addEventListener('click', () => {
      const msg = encodeURIComponent("Hello Aura Family Dental Care, I'd like to book an appointment.");
      window.open(`https://wa.me/233544079966?text=${msg}`, '_blank');
    });
  }

  /* ── Testimonial carousel (simple) ── */
  const slider    = document.querySelector('.testimonial-slider');
  const prevBtn   = document.querySelector('.testimonial-prev');
  const nextBtn   = document.querySelector('.testimonial-next');
  if (slider && prevBtn && nextBtn) {
    let idx = 0;
    const cards = slider.querySelectorAll('.testimonial-card');
    const total = cards.length;
    function goTo(n) {
      idx = (n + total) % total;
      const cardWidth = cards[0].offsetWidth + 28;
      slider.style.transform = `translateX(-${idx * cardWidth}px)`;
    }
    prevBtn.addEventListener('click', () => goTo(idx - 1));
    nextBtn.addEventListener('click', () => goTo(idx + 1));
    let autoplay = setInterval(() => goTo(idx + 1), 5000);
    slider.addEventListener('mouseenter', () => clearInterval(autoplay));
    slider.addEventListener('mouseleave', () => { autoplay = setInterval(() => goTo(idx + 1), 5000); });
  }

  /* ── Form submission (Netlify-compatible) ── */
  const forms = document.querySelectorAll('form[data-netlify]');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) {
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;
      }
    });
  });

  /* ── Current day highlight in hours table ── */
  const dayMap = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const today  = dayMap[new Date().getDay()];
  document.querySelectorAll('.hours-table tr').forEach(row => {
    const dayCell = row.querySelector('td:first-child');
    if (dayCell && dayCell.textContent.trim().toLowerCase() === today.toLowerCase()) {
      row.classList.add('today');
      const hoursCell = row.querySelector('td:last-child');
      if (hoursCell) {
        hoursCell.innerHTML += ' <span class="hours-badge">Today</span>';
      }
    }
  });

  /* ── Back to top (scroll-triggered) ── */
  const backTop = document.getElementById('back-top');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.style.opacity = window.scrollY > 500 ? '1' : '0';
      backTop.style.pointerEvents = window.scrollY > 500 ? 'auto' : 'none';
    }, { passive: true });
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

});
