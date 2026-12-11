// ==========================================
// SUBHAM JAISWAL — PORTFOLIO INTERACTIONS
// ==========================================

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

// MOBILE NAVIGATION
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-link');

function closeMobileMenu() {
  if (!navLinks || !menuToggle) return;
  navLinks.classList.remove('active');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu',
    );

    menuToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  });

  navItems.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', (event) => {
    if (
      !event.target.closest('.navbar') &&
      navLinks.classList.contains('active')
    ) {
      closeMobileMenu();
    }
  });
}

// ACTIVE SECTION NAV HIGHLIGHTING
const sections = document.querySelectorAll('main section[id]');

function setActiveNavLink(sectionId) {
  navItems.forEach((link) => {
    const isMatch = link.getAttribute('href') === `#${sectionId}`;
    link.classList.toggle('active', isMatch);
  });
}

if ('IntersectionObserver' in window && sections.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNavLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-25% 0px -60% 0px',
      threshold: 0,
    },
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll('.reveal');

if (prefersReducedMotion) {
  revealElements.forEach((element) => element.classList.add('show'));
} else if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add('show');
  });
}

// AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

// SCROLL PROGRESS & BACK TO TOP
const progressBar = document.getElementById('scroll-progress');
const backToTop = document.getElementById('back-to-top');

function updateScrollUI() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress =
    scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = `${Math.min(progress, 100)}%`;
  }

  if (backToTop) {
    backToTop.classList.toggle('visible', window.scrollY > 350);
  }
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('resize', updateScrollUI);
updateScrollUI();

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  });
}

// DARK / LIGHT THEME
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'light') {
  document.body.classList.add('light-theme');
}

function updateThemeButton() {
  if (!themeToggle) return;
  const isLight = document.body.classList.contains('light-theme');

  themeToggle.innerHTML = isLight
    ? '<i class="fa-solid fa-moon" aria-hidden="true"></i>'
    : '<i class="fa-solid fa-sun" aria-hidden="true"></i>';

  themeToggle.setAttribute(
    'aria-label',
    isLight ? 'Switch to dark mode' : 'Switch to light mode',
  );

  themeToggle.title = isLight ? 'Switch to dark mode' : 'Switch to light mode';
}

updateThemeButton();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');

    const theme = document.body.classList.contains('light-theme')
      ? 'light'
      : 'dark';

    localStorage.setItem('portfolio-theme', theme);
    updateThemeButton();
  });
}

// TYPING ANIMATION
const typedText = document.getElementById('typed-text');

const phrases = [
  'Frontend Developer',
  'React UI Builder',
  'JavaScript Developer',
  'Creative Problem Solver',
];

if (typedText && !prefersReducedMotion) {
  let phraseIndex = 0;
  let characterIndex = phrases[0].length;
  let deleting = true;

  typedText.textContent = phrases[0];

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (deleting) {
      characterIndex--;
    } else {
      characterIndex++;
    }

    typedText.textContent = currentPhrase.substring(0, characterIndex);

    let delay = deleting ? 45 : 85;

    if (!deleting && characterIndex === currentPhrase.length) {
      deleting = true;
      delay = 1300;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }

    window.setTimeout(typeEffect, delay);
  }

  window.setTimeout(typeEffect, 1300);
}

// CONTACT FORM
// Optional: Paste your free Web3Forms access key below to send messages
// directly from the site without opening the visitor's email client.
const WEB3FORMS_ACCESS_KEY = '';

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    formStatus.classList.remove('error');

    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please complete all fields.';
      formStatus.classList.add('error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.classList.add('error');
      return;
    }

    if (WEB3FORMS_ACCESS_KEY) {
      if (submitBtn) submitBtn.disabled = true;
      formStatus.textContent = 'Sending message...';

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `Portfolio message from ${name}`,
            name,
            email,
            message,
          }),
        });

        const data = await response.json();

        if (data.success) {
          formStatus.textContent =
            'Thanks for reaching out! Your message has been sent.';
          contactForm.reset();
        } else {
          throw new Error('Submission failed');
        }
      } catch {
        formStatus.textContent =
          'Could not send right now. Please email shubh221403@gmail.com directly.';
        formStatus.classList.add('error');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    formStatus.textContent = 'Opening your email application...';
    window.location.href = `mailto:shubh221403@gmail.com?subject=${subject}&body=${body}`;
  });
}
