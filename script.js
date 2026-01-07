const animated = document.querySelectorAll(".slide-up, .fade-in");

window.addEventListener("scroll", () => {
  animated.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});
// Highlight active navbar link automatically
const navLinks = document.querySelectorAll(".navbar nav a");
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  const linkPage = link.getAttribute("href");

  if (linkPage === currentPage) {
    link.classList.add("active");
  }
});

// Add JS fallback for feature-card hover glow (supports touch devices)
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.features .feature-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('hovered'));
    card.addEventListener('mouseleave', () => card.classList.remove('hovered'));

    // Touch support: toggle on touchstart, remove on touchend or outside tap
    card.addEventListener('touchstart', (e) => {
      cards.forEach(c => c.classList.remove('hovered'));
      card.classList.add('hovered');
    });
  });

  // Remove hovered state when tapping elsewhere
  document.addEventListener('touchstart', (e) => {
    if (!e.target.closest('.features .feature-card')) {
      cards.forEach(c => c.classList.remove('hovered'));
    }
  });
});

  // Mobile nav toggle: toggles `.open` on header.navbar and updates aria-expanded
  (function(){
    const navToggle = document.querySelector('.nav-toggle');
    const navbar = document.querySelector('.navbar');
    if (!navToggle || !navbar) return;

    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navbar.classList.toggle('open');
    });

    // Close mobile nav when a link is clicked
    document.querySelectorAll('.navbar nav a').forEach(a => {
      a.addEventListener('click', () => {
        if (navbar.classList.contains('open')) {
          navbar.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Ensure menu closes when resizing to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && navbar.classList.contains('open')) {
        navbar.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  })();
