/**
 * QUANTARIS - Official Landing Page JavaScript
 * Features: Space particle canvas, scroll reveals, sticky navbar, parallax, ripple effect.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSpaceCanvas();
  initScrollReveal();
  initRippleEffect();
  initParallax();
  initNavSpy();
  initCopyContract();
});

/* --------------------------------------------------------------------------
   1. NAVBAR STICKY & MOBILE MENU
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Navbar Scroll Effect
  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile Toggle Click
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('is-open');
      mobileToggle.classList.toggle('is-active');
      navMenu.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', !isOpen);
    });

    // Close mobile menu when link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('is-active');
        navMenu.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth Scroll offset for navigation anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   2. ACTIVE NAV SPY
   -------------------------------------------------------------------------- */
function initNavSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/* --------------------------------------------------------------------------
   3. SPACE BACKGROUND CANVAS (STARS, PARTICLES, PLANETS)
   -------------------------------------------------------------------------- */
function initSpaceCanvas() {
  const canvas = document.getElementById('space-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  // Resize Listener
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createStars();
    createParticles();
  });

  // Star generation
  let stars = [];
  function createStars() {
    stars = [];
    const count = Math.floor((width * height) / 7000);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        color: Math.random() > 0.85 ? '#5ac53a' : '#ffffff'
      });
    }
  }

  // Floating Green Space Particles
  let particles = [];
  function createParticles() {
    particles = [];
    const count = Math.floor(width / 35);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 0.8,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.4 - 0.1,
        alpha: Math.random() * 0.6 + 0.2,
        pulseSpeed: Math.random() * 0.01 + 0.005
      });
    }
  }

  // Distant Floating Space Orbs / Planets
  const planets = [
    { x: width * 0.85, y: height * 0.2, radius: 180, color: 'rgba(90, 197, 58, 0.04)', vy: 0.05 },
    { x: width * 0.1, y: height * 0.75, radius: 240, color: 'rgba(23, 28, 36, 0.6)', vy: -0.04 }
  ];

  createStars();
  createParticles();

  // Animation Loop (60 FPS)
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw Distant Planets
    planets.forEach(p => {
      p.y += p.vy;
      if (p.y > height + p.radius) p.y = -p.radius;
      if (p.y < -p.radius) p.y = height + p.radius;

      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
      grad.addColorStop(0, p.color);
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw Stars
    stars.forEach(s => {
      s.alpha += s.twinkleSpeed;
      if (s.alpha > 1 || s.alpha < 0.1) {
        s.twinkleSpeed = -s.twinkleSpeed;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha));
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Draw & Update Particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.005;

      ctx.save();
      ctx.globalAlpha = Math.max(0.1, Math.min(0.8, p.alpha));
      ctx.fillStyle = '#5ac53a';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#5ac53a';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* --------------------------------------------------------------------------
   4. SCROLL REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const observerOptions = {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. BUTTON RIPPLE EFFECT
   -------------------------------------------------------------------------- */
function initRippleEffect() {
  const rippleButtons = document.querySelectorAll('.btn-ripple');

  rippleButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const circle = document.createElement('span');
      circle.classList.add('ripple');
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;

      this.appendChild(circle);

      setTimeout(() => {
        circle.remove();
      }, 600);
    });
  });
}

/* --------------------------------------------------------------------------
   6. SUBTLE MOUSE PARALLAX FOR HERO VISUAL
   -------------------------------------------------------------------------- */
function initParallax() {
  const parallaxWrapper = document.getElementById('parallax-wrapper');
  if (!parallaxWrapper) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener('mousemove', (e) => {
    const { innerWidth, innerHeight } = window;
    // Normalize coordinates (-1 to 1)
    targetX = (e.clientX / innerWidth - 0.5) * 2;
    targetY = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  function updateParallax() {
    // Smooth linear interpolation (lerp)
    currentX += (targetX - currentX) * 0.05;
    currentY += (targetY - currentY) * 0.05;

    const moveX = currentX * 16;
    const moveY = currentY * 16;

    parallaxWrapper.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;

    requestAnimationFrame(updateParallax);
  }

  updateParallax();
}

/* --------------------------------------------------------------------------
   7. COPY CONTRACT ADDRESS
   -------------------------------------------------------------------------- */
function initCopyContract() {
  const copyBtn = document.getElementById('copy-contract-btn');
  const contractAddressEl = document.getElementById('contract-address');

  if (copyBtn && contractAddressEl) {
    copyBtn.addEventListener('click', () => {
      const address = contractAddressEl.innerText.trim();
      navigator.clipboard.writeText(address).then(() => {
        const textSpan = copyBtn.querySelector('.copy-text');
        if (textSpan) {
          const originalText = textSpan.innerText;
          textSpan.innerText = 'Copied!';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            textSpan.innerText = originalText;
            copyBtn.classList.remove('copied');
          }, 2000);
        }
      }).catch(err => {
        console.error('Failed to copy: ', err);
      });
    });
  }
}
