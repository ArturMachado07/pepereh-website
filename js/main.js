/* ============================================
   PEPEREH - Thinking Big
   JavaScript Principal - Funcionalidades
   Versão: 1.0
   ============================================ */

'use strict';

// ============================================
// DOM READY
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initNavbar();
  initMobileMenu();
  initThemeToggle();
  initScrollReveal();
  initCounters();
  initTestimonialsSlider();
  initFaqAccordion();
  initPortfolioFilters();
  initBackToTop();
  initSmoothScroll();
  initFormValidation();
  initPhoneMask();
  initClientsCarousel();
  initScrollAnimations();
});

// ============================================
// LOADING SCREEN
// ============================================
function initLoadingScreen() {
  const loadingScreen = document.querySelector('.loading-screen');
  if (!loadingScreen) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      document.body.style.overflow = '';
    }, 800);
  });

  // Fallback: hide after 3s if load event doesn't fire
  setTimeout(() => {
    if (!loadingScreen.classList.contains('hidden')) {
      loadingScreen.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }, 3000);
}

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add/remove scrolled class
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Hide/show navbar on scroll direction
    if (currentScroll > lastScroll && currentScroll > 200) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
  });
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
  const btnMobile = document.querySelector('.btn-mobile');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileOverlay = document.querySelector('.mobile-menu-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-menu a');

  if (!btnMobile || !mobileMenu) return;

  function toggleMenu() {
    btnMobile.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    if (mobileOverlay) mobileOverlay.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  }

  btnMobile.addEventListener('click', toggleMenu);

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', toggleMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
  });

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      toggleMenu();
    }
  });
}

// ============================================
// THEME TOGGLE (DARK MODE)
// ============================================
function initThemeToggle() {
  const themeToggle = document.querySelector('.btn-theme-toggle');
  if (!themeToggle) return;

  // Check saved theme
  const savedTheme = localStorage.getItem('pepereh-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
  updateLogo(savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('pepereh-theme', newTheme);
    updateThemeIcon(newTheme);
    updateLogo(newTheme);
  });

  function updateThemeIcon(theme) {
    themeToggle.innerHTML = theme === 'dark' ? '☀️' : '🌙';
  }

  function updateLogo(theme) {
    const logoImgs = document.querySelectorAll('.navbar-logo img, .footer-brand img');
    logoImgs.forEach(img => {
      if (theme === 'dark') {
        img.src = 'assets/images/logo-dark.svg';
      } else {
        img.src = 'assets/images/logo-light.svg';
      }
    });
  }
}

// ============================================
// SCROLL REVEAL
// ============================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

// ============================================
// COUNTERS ANIMATION
// ============================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');

  if (counters.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetValue = parseInt(target.getAttribute('data-target') || target.textContent.replace(/[^0-9]/g, ''));
        animateCounter(target, targetValue);
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => {
    // Store target value
    const text = counter.textContent;
    const num = parseInt(text.replace(/[^0-9]/g, ''));
    if (!isNaN(num)) {
      counter.setAttribute('data-target', num);
      counter.textContent = '0';
      if (text.includes('+')) {
        counter.setAttribute('data-suffix', '+');
      }
    }
    observer.observe(counter);
  });

  function animateCounter(element, target) {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const suffix = element.getAttribute('data-suffix') || '';

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current) + suffix;
    }, duration / steps);
  }
}

// ============================================
// TESTIMONIALS SLIDER
// ============================================
function initTestimonialsSlider() {
  const slider = document.querySelector('.testimonials-slider');
  const dots = document.querySelectorAll('.testimonial-dot');

  if (!slider || dots.length === 0) return;

  let currentIndex = 0;
  const cards = slider.querySelectorAll('.testimonial-card');
  const totalCards = cards.length;

  function getCardsPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function updateSlider() {
    const cardsPerView = getCardsPerView();
    const maxIndex = Math.max(0, totalCards - cardsPerView);
    if (currentIndex > maxIndex) currentIndex = maxIndex;

    const cardWidth = 100 / cardsPerView;
    slider.style.transform = `translateX(-${currentIndex * cardWidth}%)`;

    // Update dots
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentIndex = index;
      updateSlider();
    });
  });

  // Auto-play
  let autoplayInterval = setInterval(() => {
    const cardsPerView = getCardsPerView();
    const maxIndex = Math.max(0, totalCards - cardsPerView);
    currentIndex = (currentIndex + 1) > maxIndex ? 0 : currentIndex + 1;
    updateSlider();
  }, 5000);

  // Pause on hover
  slider.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
  slider.addEventListener('mouseleave', () => {
    autoplayInterval = setInterval(() => {
      const cardsPerView = getCardsPerView();
      const maxIndex = Math.max(0, totalCards - cardsPerView);
      currentIndex = (currentIndex + 1) > maxIndex ? 0 : currentIndex + 1;
      updateSlider();
    }, 5000);
  });

  // Touch support
  let startX = 0;
  let isDragging = false;

  slider.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
    clearInterval(autoplayInterval);
  });

  slider.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        currentIndex = Math.min(currentIndex + 1, totalCards - getCardsPerView());
      } else {
        currentIndex = Math.max(currentIndex - 1, 0);
      }
      updateSlider();
    }

    isDragging = false;
  });

  // Update on resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateSlider, 100);
  });

  // Initial update
  updateSlider();
}

// ============================================
// FAQ ACCORDION
// ============================================
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all
      faqItems.forEach(other => {
        other.classList.remove('active');
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// ============================================
// PORTFOLIO FILTERS
// ============================================
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = 'block';
          item.style.animation = 'fadeInUp 0.6s ease';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// ============================================
// BACK TO TOP
// ============================================
function initBackToTop() {
  const backToTop = document.querySelector('.back-to-top');
  if (!backToTop) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============================================
// FORM VALIDATION
// ============================================
function initFormValidation() {
  const forms = document.querySelectorAll('form[data-validate]');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');

      inputs.forEach(input => {
        const errorElement = input.parentElement.querySelector('.form-error');

        // Remove existing error
        if (errorElement) {
          errorElement.remove();
        }
        input.classList.remove('form-error-input');

        // Validate
        if (!input.value.trim()) {
          showError(input, 'Este campo é obrigatório');
          isValid = false;
        } else if (input.type === 'email' && !isValidEmail(input.value)) {
          showError(input, 'Por favor, insira um email válido');
          isValid = false;
        } else if (input.type === 'tel' && !isValidPhone(input.value)) {
          showError(input, 'Por favor, insira um telefone válido');
          isValid = false;
        }
      });

      if (isValid) {
        // Simulate submission
        const submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) {
          const originalText = submitBtn.textContent;
          submitBtn.textContent = 'Enviando...';
          submitBtn.disabled = true;

          setTimeout(() => {
            submitBtn.textContent = 'Mensagem enviada! ✅';
            submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

            setTimeout(() => {
              submitBtn.textContent = originalText;
              submitBtn.disabled = false;
              submitBtn.style.background = '';
              form.reset();
            }, 3000);
          }, 1500);
        }
      }
    });
  });

  function showError(input, message) {
    input.classList.add('form-error-input');
    const error = document.createElement('span');
    error.className = 'form-error';
    error.textContent = message;
    error.style.cssText = `
      display: block;
      font-size: 0.75rem;
      color: #ef4444;
      margin-top: 0.25rem;
    `;
    input.parentElement.appendChild(error);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    return phone.replace(/\D/g, '').length >= 9;
  }
}

// ============================================
// PHONE MASK
// ============================================
function initPhoneMask() {
  const phoneInputs = document.querySelectorAll('input[type="tel"]');

  phoneInputs.forEach(input => {
    input.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');

      if (value.length > 12) {
        value = value.slice(0, 12);
      }

      // Format: +244 XXX XXX XXX (Angola format)
      if (value.length > 0) {
        if (value.length <= 3) {
          value = `+${value}`;
        } else if (value.length <= 6) {
          value = `+${value.slice(0, 3)} ${value.slice(3)}`;
        } else if (value.length <= 9) {
          value = `+${value.slice(0, 3)} ${value.slice(3, 6)} ${value.slice(6)}`;
        } else {
          value = `+${value.slice(0, 3)} ${value.slice(3, 6)} ${value.slice(6, 9)} ${value.slice(9)}`;
        }
      }

      e.target.value = value;
    });
  });
}

// ============================================
// CLIENTS CAROUSEL
// ============================================
function initClientsCarousel() {
  const track = document.querySelector('.clients-track');
  if (!track) return;

  // Clone track for seamless loop
  const clone = track.cloneNode(true);
  track.parentElement.appendChild(clone);
}

// ============================================
// SCROLL ANIMATIONS (Parallax & Effects)
// ============================================
function initScrollAnimations() {
  const heroGradients = document.querySelectorAll('.hero-gradient, .hero-gradient-2');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Parallax for hero gradients
    heroGradients.forEach((el, index) => {
      const speed = 0.1 + (index * 0.05);
      el.style.transform = `translateY(${scrollY * speed}px)`;
    });
  });
}

// ============================================
// PERFORMANCE: LAZY LOADING
// ============================================
if ('loading' in HTMLImageElement.prototype) {
  // Native lazy loading supported
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.loading = 'lazy';
  });
} else {
  // Fallback: use IntersectionObserver
  const lazyImages = document.querySelectorAll('img[data-src]');

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });

  lazyImages.forEach(img => imageObserver.observe(img));
}

// ============================================
// CONSOLE BRANDING
// ============================================
console.log('%c PEPEREH - Thinking Big ',
  'background: linear-gradient(135deg, #7c3aed, #2563eb); color: white; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 8px;'
);
console.log('%c 🌍 Comunicação 360º • Branding • Design • Tecnologia ',
  'color: #7c3aed; font-size: 14px; font-weight: 500;'
);