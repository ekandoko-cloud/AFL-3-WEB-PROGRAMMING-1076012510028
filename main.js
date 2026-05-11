const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});

// Progress bar
const bars = document.querySelectorAll('.progress-bar-fill');
if (bars.length) {
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.width = e.target.dataset.width || '100%'; o.unobserve(e.target); }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => obs.observe(b));
}

// Lightbox gallery
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const imgEl = document.getElementById('lightbox-img');
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    const img = item.querySelector('img'); if (!img) return; imgEl.src = img.src; lightbox.classList.add('active');
  }));
  document.getElementById('lightbox-close')?.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('active'); });
}

// Contact form utk message terkirim
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault(); const btn = form.querySelector('button[type="submit"]'); btn.textContent = 'Terkirim!'; btn.disabled = true;
  setTimeout(() => { btn.textContent = 'Send Message'; btn.disabled = false; form.reset(); }, 3000);
});

// Gallery filter
document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter-btn').forEach(b => { b.classList.remove('btn-primary'); b.classList.add('btn-outline'); });
  btn.classList.remove('btn-outline'); btn.classList.add('btn-primary');
  const filter = btn.dataset.filter; document.querySelectorAll('[data-category]').forEach(item => item.style.display = (filter === 'all' || item.dataset.category === filter) ? '' : 'none');
}));

// Hamburger utk mobile
const ham = document.getElementById('hamburger'), mobile = document.getElementById('mobile-menu');
if (ham && mobile) {
  ham.addEventListener('click', () => { ham.classList.toggle('open'); mobile.classList.toggle('open'); });
  mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { ham.classList.remove('open'); mobile.classList.remove('open'); }));
}
