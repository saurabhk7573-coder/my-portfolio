// ===========================
//   THEME TOGGLE
// ===========================
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const html        = document.documentElement;

// Load saved theme from localStorage
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  if (theme === 'dark') {
    themeIcon.className = 'bx bx-moon';
    themeToggle.title   = 'Switch to Light Mode';
  } else {
    themeIcon.className = 'bx bx-sun';
    themeToggle.title   = 'Switch to Dark Mode';
  }
}


// ===========================
//   TYPED TEXT ANIMATION
// ===========================
const typedEl  = document.querySelector('.typed-text');
const words    = ['Web Developer', 'MERN Stack Developer', 'Frontend Developer', 'UI Designer'];
let wordIndex  = 0;
let charIndex  = 0;
let isDeleting = false;

function type() {
  const current = words[wordIndex];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    setTimeout(type, 1600);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting  = false;
    wordIndex   = (wordIndex + 1) % words.length;
  }

  setTimeout(type, isDeleting ? 55 : 100);
}

type();


// ===========================
//   NAVBAR — SCROLL & ACTIVE
// ===========================
const header   = document.getElementById('header');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {

  // Add shadow on scroll
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // Highlight active nav link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 220) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });

  // Trigger skill bar animation
  animateSkills();
});


// ===========================
//   MOBILE HAMBURGER MENU
// ===========================
const menuIcon = document.getElementById('menu-icon');
const navbar   = document.getElementById('navbar');

menuIcon.addEventListener('click', () => {
  navbar.classList.toggle('open');
  menuIcon.className = navbar.classList.contains('open')
    ? 'bx bx-x'
    : 'bx bx-menu';
});

// Close menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('open');
    menuIcon.className = 'bx bx-menu';
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && !menuIcon.contains(e.target)) {
    navbar.classList.remove('open');
    menuIcon.className = 'bx bx-menu';
  }
});


// ===========================
//   SKILL BAR ANIMATION
// ===========================
let skillsAnimated = false;

function animateSkills() {
  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;

  const sectionTop = skillsSection.getBoundingClientRect().top;

  if (sectionTop < window.innerHeight - 100 && !skillsAnimated) {
    skillsAnimated = true;
    document.querySelectorAll('.skill-fill').forEach(fill => {
      fill.style.width = fill.dataset.width + '%';
    });
  }
}

// Run once on page load in case skills section is visible
animateSkills();


// ===========================
//   CONTACT FORM
// ===========================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn          = contactForm.querySelector('.btn');
  const originalHTML = btn.innerHTML;

  // Success state
  btn.innerHTML          = 'Message Sent! ✓';
  btn.style.background   = '#00cc88';
  btn.style.borderColor  = '#00cc88';
  btn.style.color        = '#fff';
  btn.disabled           = true;

  // Reset after 3 seconds
  setTimeout(() => {
    btn.innerHTML         = originalHTML;
    btn.style.background  = '';
    btn.style.borderColor = '';
    btn.style.color       = '';
    btn.disabled          = false;
    contactForm.reset();
  }, 3000);
});


// ===========================
//   SCROLL REVEAL ANIMATION
// ===========================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe cards and sections
document.querySelectorAll(
  '.skill-card, .portfolio-card, .contact-detail, .about-content, .home-content'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});