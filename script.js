/* script.js - interaksi website portofolio Yesa */
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('mainNav');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  /* Toast notifikasi (memakai komponen Toast Bootstrap) */
  const toastEl = document.getElementById('appToast');
  function showToast(message, isError = false) {
    document.getElementById('toastMsg').textContent = message;
    toastEl.classList.toggle('error', isError);
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 4500 }).show();
  }

  /* Smooth scrolling + tutup hamburger menu setelah menu diklik */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (id === '#') {            // link placeholder yang belum diisi
        e.preventDefault();
        showToast('Link ini masih placeholder. Isi dengan link asli di index.html.');
        return;
      }
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      const menu = document.getElementById('navMenu');
      if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });

  /* Navbar berubah saat scroll, tombol back to top, dan menu aktif */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    backToTop.classList.toggle('show', window.scrollY > 400);
    let current = 'home';
    sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 140) current = sec.id; });
    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Scroll reveal + animasi progress bar skill */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('show');
      const card = entry.target.querySelector('.skill-card');
      if (card) card.querySelector('.progress-bar').style.width = card.dataset.level + '%';
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* Validasi form kontak */
  const form = document.getElementById('contactForm');
  const rules = {
    name:    { test: v => v.length >= 3, msg: 'Nama minimal 3 karakter.' },
    email:   { test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Masukkan email yang valid, contoh: nama@email.com.' },
    subject: { test: v => v.length >= 3, msg: 'Subjek minimal 3 karakter.' },
    message: { test: v => v.length >= 10, msg: 'Pesan minimal 10 karakter.' }
  };
  function validateField(id) {
    const input = document.getElementById(id);
    const ok = rules[id].test(input.value.trim());
    input.classList.toggle('is-invalid', !ok);
    input.classList.toggle('is-valid', ok);
    input.nextElementSibling.textContent = ok ? '' : rules[id].msg;
    return ok;
  }
  Object.keys(rules).forEach(id => document.getElementById(id).addEventListener('input', () => validateField(id)));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const allValid = Object.keys(rules).map(validateField).every(Boolean);
    if (!allValid) { showToast('Periksa kembali isian form Anda.', true); return; }
    // Belum ada backend, jadi pesan TIDAK dikirim. Hubungkan ke Formspree/EmailJS atau PHP agar benar-benar terkirim.
    showToast('Form berhasil divalidasi. Catatan: pesan belum terkirim karena website belum terhubung ke backend.');
    form.reset();
    form.querySelectorAll('.is-valid').forEach(i => i.classList.remove('is-valid'));
  });
});