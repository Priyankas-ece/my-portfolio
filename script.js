/* ═══════════════════════════════════════════════════════════════
   SUNRISE HORIZON — Portfolio Interactions
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollReveal();
  initActiveSectionHighlight();
  initThemeToggle();
  initResumeCheck();
  initCopyEmail();
  initContactForm();
});

/* ── 1. Mobile Navigation Drawer ── */
function initMobileNav() {
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!menuBtn || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* ── 2. Gentle Fade-In on Scroll ── */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* ── 3. Highlight Active Nav Link While Scrolling ── */
function initActiveSectionHighlight() {
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.nav-link');
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        links.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ── 4. Sunrise / Dusk Theme Toggle ── */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  const label = toggleBtn.querySelector('.toggle-label');
  const savedTheme = localStorage.getItem('portfolio-theme');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    //if (label) label.textContent = theme === 'dusk' ? 'Sunrise' : 'Dusk';
    if (label) label.textContent = theme === 'dusk' ? 'Dusk Mode' : 'Dawn Mode';
  };

  if (savedTheme === 'dusk' || savedTheme === 'sunrise') {
    applyTheme(savedTheme);
  }

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dusk' ? 'sunrise' : 'dusk';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
  });
}

/* ── 5. Helpful Guard if Resume PDF Isn't Added Yet ── */
function initResumeCheck() {
  const cvButtons = document.querySelectorAll('a[download]');
  cvButtons.forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      const href = btn.getAttribute('href');
      if (!href) return;
      if (window.location.protocol.startsWith('http')) {
        try {
          const res = await fetch(href, { method: 'HEAD' });
          if (!res.ok) {
            e.preventDefault();
            alert('Please add your PDF file at assets/Priyanka_S_Resume.pdf before deploying.');
          }
        } catch {
          // Ignore network errors
        }
      }
    });
  });
}

/* ── 6. One-Click Copy Email ── */
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  const emailEl = document.getElementById('email-text');
  if (!copyBtn || !emailEl) return;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailEl.textContent.trim());
      copyBtn.textContent = 'Copied ✓';
      setTimeout(() => {
        copyBtn.textContent = 'Copy Email';
      }, 2200);
    } catch {
      copyBtn.textContent = 'Select & Copy';
    }
  });
}

/* ── 7. Working Contact Form (Web3Forms) ── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit-btn');
  const statusEl = document.getElementById('form-status');
  const keyInput = document.getElementById('web3forms-key');
  if (!form || !submitBtn || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.className = 'form-status';

    if (!keyInput || keyInput.value === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      statusEl.textContent = 'Form key not added yet — paste your free Web3Forms key in index.html.';
      statusEl.classList.add('error');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    statusEl.textContent = '';

    try {
      const formData = new FormData(form);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        form.reset();
        statusEl.textContent = 'Message sent! Thank you for reaching out.';
        statusEl.classList.add('success');
      } else {
        statusEl.textContent = result.message || 'Could not send message. Please try again.';
        statusEl.classList.add('error');
      }
    } catch {
      statusEl.textContent = 'Network error. Please try copying my email above.';
      statusEl.classList.add('error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  });
}