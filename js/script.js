/* =====================================================
   Personal Portfolio - Main Script
   Features: navigation, typing effect, theme toggle,
   project filter, form validation
   ===================================================== */

   /* ---------- Navigation interactions ---------- */
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const scrollTopBtn = document.getElementById('scrollTopBtn');

function handleScroll() {
  // Shadow on navbar and show/hide scroll-to-top button
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  scrollTopBtn.classList.toggle('show', window.scrollY > 400);

  // Find which section is currently in view
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', handleScroll);
handleScroll();

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Close the mobile menu after clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});

/* ---------- Typing animation ---------- */
const typedText = document.getElementById('typed-text');
const words = ['Software Development', 'Data Analysis', 'Full-Stack Web Apps', 'Problem Solving'];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const word = words[wordIndex];
  typedText.textContent = word.substring(0, charIndex);

  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(type, 100);
  } else if (!deleting) {
    deleting = true;
    setTimeout(type, 1500);          // pause at full word
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(type, 50);
  } else {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, 300);
  }
}
type();

/* ---------- Scroll reveal ---------- */
const revealTargets = document.querySelectorAll(
  '.about-text, .skill-category, .project-item, .timeline-item, .cert-card, #contact .card-custom'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);   // animate only once
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => observer.observe(el));

/* ---------- Theme toggle ---------- */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-bs-theme', theme);
  // In dark mode show a sun (click for light); in light mode show a moon
  themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

let savedTheme = 'dark';
try {
  savedTheme = localStorage.getItem('theme') || 'dark';
} catch (e) {
  console.warn('Local Storage unavailable:', e);
}
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-bs-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem('theme', next);
  } catch (e) {
    console.warn('Could not save theme:', e);
  }
});

/* ---------- Project filtering ---------- */
const filterButtons = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-item');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;
    projectItems.forEach(item => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('d-none', !show);   // Bootstrap's "display: none"
    });
  });
});

/* ---------- Contact form validation (frontend only) ---------- */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

const rules = {
  name:    value => value.trim().length >= 2,
  email:   value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
  subject: value => value.trim().length >= 3,
  message: value => value.trim().length >= 10
};

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();   // stop the page from reloading
  let allValid = true;

  Object.keys(rules).forEach(id => {
    const field = document.getElementById(id);
    const ok = rules[id](field.value);
    field.classList.toggle('is-invalid', !ok);
    field.classList.toggle('is-valid', ok);
    if (!ok) allValid = false;
  });

  if (!allValid) {
    formStatus.className = 'mt-3 alert alert-danger';
    formStatus.textContent = 'Please fix the highlighted fields and try again.';
    return;
  }

  // No backend, so nothing is actually sent.
  formStatus.className = 'mt-3 alert alert-success';
  formStatus.textContent = 'Your input is valid. Note: this form is frontend-only and no message was sent. Please email me directly.';
  contactForm.reset();
  contactForm.querySelectorAll('.form-control').forEach(f => f.classList.remove('is-valid', 'is-invalid'));
});

// Clear an error as soon as the user fixes the field
Object.keys(rules).forEach(id => {
  document.getElementById(id).addEventListener('input', (e) => {
    if (rules[id](e.target.value)) e.target.classList.remove('is-invalid');
  });
});

/* ---------- Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();