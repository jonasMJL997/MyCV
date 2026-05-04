// ── Mobile nav ───────────────────────────────────────────────────
const menuToggle = document.getElementById('menu-toggle');
const navList    = document.querySelector('.nav-list');
const navLinks   = document.querySelectorAll('.nav-link');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navList?.classList.toggle('active');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navList?.classList.remove('active');
    menuToggle?.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

// ── Active nav on scroll ─────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
  const scrollY = window.scrollY + 110;
  let current = '';
  sections.forEach((s) => { if (scrollY >= s.offsetTop) current = s.id; });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

// ── Scroll reveal ────────────────────────────────────────────────
const revealEls = document.querySelectorAll('[data-reveal]');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = entry.target.dataset.revealDelay ?? 0;
      setTimeout(() => entry.target.classList.add('visible'), Number(delay));
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => observer.observe(el));
