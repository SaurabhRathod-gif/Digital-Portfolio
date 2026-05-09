/* ===================================================
   SAURABH RATHOD — PORTFOLIO JAVASCRIPT
   Features:
   - Custom cursor
   - Typing effect
   - Scroll reveal animations
   - Navbar scroll effect + active link
   - Counter animation
   - Skill bar animation
   - Hamburger menu
   - Contact form
   - Back to top button
   =================================================== */

/* ---- 1. CUSTOM CURSOR ---- */
const cursorDot     = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Move cursor elements with the mouse
document.addEventListener('mousemove', (e) => {
  cursorDot.style.left     = e.clientX + 'px';
  cursorDot.style.top      = e.clientY + 'px';
  // Outline follows with slight lag (CSS transition handles it)
  cursorOutline.style.left = e.clientX + 'px';
  cursorOutline.style.top  = e.clientY + 'px';
});

// Grow cursor outline when hovering clickable elements
document.querySelectorAll('a, button, .project-card, .cert-card, .skill-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOutline.style.width  = '56px';
    cursorOutline.style.height = '56px';
    cursorOutline.style.borderColor = 'rgba(0,212,255,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursorOutline.style.width  = '36px';
    cursorOutline.style.height = '36px';
    cursorOutline.style.borderColor = 'rgba(0,212,255,0.5)';
  });
});


/* ---- 2. TYPING EFFECT ---- */
const typedEl = document.getElementById('typedText');

// Words to cycle through
const words = [
  'Software Developer',
  'Problem Solver',
  'C / C++ Programmer',
  'Python Developer',
  'Web Developer',
  'Tech Enthusiast'
];

let wordIndex   = 0;  // current word
let charIndex   = 0;  // current character
let isDeleting  = false;
const typingSpeed   = 100;  // ms per character typed
const deletingSpeed = 50;   // ms per character deleted
const pauseTime     = 1800; // ms pause after full word

function type() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    // Typing forward
    typedEl.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentWord.length) {
      // Word complete → pause then start deleting
      isDeleting = true;
      setTimeout(type, pauseTime);
      return;
    }
  } else {
    // Deleting
    typedEl.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      // Word deleted → move to next word
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  const speed = isDeleting ? deletingSpeed : typingSpeed;
  setTimeout(type, speed);
}

// Start typing after page load
setTimeout(type, 800);


/* ---- 3. NAVBAR SCROLL EFFECT ---- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link highlight based on section in view
  highlightNavLink();

  // Back to top button visibility
  toggleBackToTop();
});

function highlightNavLink() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}


/* ---- 4. HAMBURGER MENU (Mobile) ---- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});


/* ---- 5. SCROLL REVEAL ANIMATION ---- */
// Using IntersectionObserver to watch .reveal elements
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger animation with delay
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 80);

      revealObserver.unobserve(entry.target);

      // Trigger counter if inside about-stats
      if (entry.target.classList.contains('about-stats')) {
        animateCounters();
      }

      // Trigger skill bars if inside proficiency
      if (entry.target.classList.contains('proficiency')) {
        animateSkillBars();
      }
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});


/* ---- 6. COUNTER ANIMATION (Stats) ---- */
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(counter => {
    const target   = parseInt(counter.getAttribute('data-target'));
    const duration = 1500; // ms
    const step     = target / (duration / 16); // ~60fps
    let current    = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current);
    }, 16);
  });
}


/* ---- 7. SKILL BAR ANIMATION ---- */
function animateSkillBars() {
  document.querySelectorAll('.bar-fill').forEach(bar => {
    const width = bar.getAttribute('data-width');
    // Small delay before animating
    setTimeout(() => {
      bar.style.width = width + '%';
    }, 200);
  });
}


/* ---- 8. CONTACT FORM ---- */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent actual form submission (no backend yet)

    // Show success message
    formSuccess.classList.add('show');

    // Reset form after 3 seconds
    setTimeout(() => {
      contactForm.reset();
      formSuccess.classList.remove('show');
    }, 4000);

    // To integrate with a real backend like EmailJS:
    // emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', contactForm)
    //   .then(() => { formSuccess.classList.add('show'); })
    //   .catch((err) => { console.error('EmailJS error:', err); });
  });
}


/* ---- 9. BACK TO TOP BUTTON ---- */
const backToTop = document.getElementById('backToTop');

function toggleBackToTop() {
  if (window.scrollY > 400) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
}

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ---- 10. SMOOTH SCROLL for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* ---- 11. PAGE LOAD ANIMATION ---- */
window.addEventListener('load', () => {
  // Small fade-in for the whole page
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});


/* ---- 12. PROJECT CARD Tilt effect (subtle) ---- */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const centerX = rect.width  / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) *  4;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});