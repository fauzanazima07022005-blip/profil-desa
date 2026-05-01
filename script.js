/* ============================================================
   script.js — Gampong Teupin Raya
   Semua fitur aktif & terverifikasi
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* Pastikan Lucide sudah dimuat, lalu render semua ikon */
  function renderIcons() {
    if (window.lucide) { window.lucide.createIcons(); }
  }
  renderIcons();

  /* Jalankan semua modul */
  initTheme();
  initNavbar();
  initScrollAnim();
  initActiveNav();
  initTabs();
  initGaleriFilter();
  initLightbox();
  initBackToTop();
  initTyping();
  initCounters();
  initParticles();
  initSmoothScroll();

  /* Re-render ikon setelah semua DOM siap */
  setTimeout(renderIcons, 300);
});

/* ═══════════════════════════════════
   1. DARK / LIGHT MODE
═══════════════════════════════════ */
function initTheme() {
  var html  = document.documentElement;
  var btn   = document.getElementById('themeToggle');
  var saved = localStorage.getItem('tr-theme') || 'light';
  html.setAttribute('data-theme', saved);
  if (!btn) return;

  btn.addEventListener('click', function () {
    var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('tr-theme', next);
    if (window.lucide) { window.lucide.createIcons(); }
  });
}

/* ═══════════════════════════════════
   2. NAVBAR — sticky + hamburger
═══════════════════════════════════ */
function initNavbar() {
  var navbar    = document.getElementById('navbar');
  var ham       = document.getElementById('hamburger');
  var navLinks  = document.getElementById('navLinks');
  if (!navbar) return;

  /* Kelas scrolled saat halaman turun */
  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  if (!ham || !navLinks) return;

  /* Toggle hamburger */
  ham.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = ham.classList.toggle('open');
    navLinks.classList.toggle('open', open);
  });

  /* Tutup saat link diklik */
  navLinks.querySelectorAll('.nav-link').forEach(function (a) {
    a.addEventListener('click', function () {
      ham.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* Tutup saat klik di luar */
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) {
      ham.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });
}

/* ═══════════════════════════════════
   3. SCROLL ANIMATIONS
═══════════════════════════════════ */
function initScrollAnim() {
  var els = document.querySelectorAll('.animate-on-scroll');
  if (!els.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('animated');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });

  els.forEach(function (el) { io.observe(el); });
}

/* ═══════════════════════════════════
   4. ACTIVE NAV LINK
═══════════════════════════════════ */
function initActiveNav() {
  var sections = document.querySelectorAll('section[id]');
  var links    = document.querySelectorAll('.nav-link');
  if (!sections.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        links.forEach(function (l) { l.classList.remove('active'); });
        var active = document.querySelector('.nav-link[href="#' + e.target.id + '"]');
        if (active) { active.classList.add('active'); }
      }
    });
  }, { threshold: 0.3, rootMargin: '-68px 0px 0px 0px' });

  sections.forEach(function (s) { io.observe(s); });
}

/* ═══════════════════════════════════
   5. TAB SYSTEM (Profil)
═══════════════════════════════════ */
function initTabs() {
  var btns     = document.querySelectorAll('.tab-btn');
  var contents = document.querySelectorAll('.tab-content');
  if (!btns.length) return;

  /* Aktifkan elemen animasi di tab pertama yang sudah active */
  var first = document.querySelector('.tab-content.active');
  if (first) {
    first.querySelectorAll('.animate-on-scroll').forEach(function (el) {
      el.classList.add('animated');
    });
  }

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-tab');

      /* Update tombol */
      btns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      /* Update konten */
      contents.forEach(function (c) { c.classList.remove('active'); });
      var tc = document.getElementById('tab-' + target);
      if (!tc) return;
      tc.classList.add('active');

      /* Aktifkan animasi dalam tab */
      tc.querySelectorAll('.animate-on-scroll').forEach(function (el) {
        el.classList.add('animated');
      });

      /* Re-render ikon Lucide */
      if (window.lucide) { window.lucide.createIcons(); }
    });
  });
}

/* ═══════════════════════════════════
   6. GALERI FILTER
═══════════════════════════════════ */
function initGaleriFilter() {
  var btns  = document.querySelectorAll('.filter-btn');
  var items = document.querySelectorAll('.g-item');
  if (!btns.length) return;

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter');

      items.forEach(function (item) {
        var match = (filter === 'all' || item.getAttribute('data-cat') === filter);
        if (match) {
          item.style.display   = '';
          item.style.opacity   = '0';
          item.style.transform = 'scale(.92)';
          /* Force reflow lalu animasikan masuk */
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              item.style.transition = 'opacity .35s ease, transform .35s ease';
              item.style.opacity    = '1';
              item.style.transform  = 'scale(1)';
            });
          });
        } else {
          item.style.transition = 'opacity .25s ease, transform .25s ease';
          item.style.opacity    = '0';
          item.style.transform  = 'scale(.92)';
          setTimeout(function () { item.style.display = 'none'; }, 260);
        }
      });
    });
  });
}

/* ═══════════════════════════════════
   7. LIGHTBOX
═══════════════════════════════════ */
function initLightbox() {
  var lb       = document.getElementById('lightbox');
  var lbImg    = document.getElementById('lightboxImg');
  var lbCap    = document.getElementById('lightboxCaption');
  var lbClose  = document.getElementById('lightboxClose');
  var items    = document.querySelectorAll('.g-item');
  if (!lb) return;

  function open(src, alt, caption) {
    lbImg.src          = src;
    lbImg.alt          = alt || '';
    lbCap.textContent  = caption || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (window.lucide) { window.lucide.createIcons(); }
  }
  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    /* Tunda kosongkan src agar animasi fade selesai */
    setTimeout(function () { lbImg.src = ''; }, 300);
  }

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      var img  = item.querySelector('img');
      var span = item.querySelector('.g-ov span');
      if (img) { open(img.src, img.alt, span ? span.textContent : ''); }
    });
  });

  if (lbClose) { lbClose.addEventListener('click', close); }
  lb.addEventListener('click', function (e) { if (e.target === lb) { close(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); } });
}

/* ═══════════════════════════════════
   8. BACK TO TOP
═══════════════════════════════════ */
function initBackToTop() {
  var btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ═══════════════════════════════════
   9. HERO TYPING — hanya "Teupin Raya"
   Efek ketik lalu hapus, berulang
═══════════════════════════════════ */
function initTyping() {
  var el = document.getElementById('heroTyping');
  if (!el) return;

  var text    = 'Teupin Raya';
  var idx     = 0;
  var deleting = false;
  var pause   = false;

  function tick() {
    if (pause) {
      pause = false;
      deleting = true;
      setTimeout(tick, 80);
      return;
    }

    if (!deleting) {
      /* Ketik */
      if (idx <= text.length) {
        el.textContent = text.slice(0, idx);
        idx++;
        setTimeout(tick, 110);
      } else {
        /* Tahan dulu sebelum hapus */
        pause = true;
        setTimeout(tick, 2200);
      }
    } else {
      /* Hapus */
      if (idx > 0) {
        el.textContent = text.slice(0, idx);
        idx--;
        setTimeout(tick, 60);
      } else {
        /* Tahan sebelum ketik ulang */
        deleting = false;
        setTimeout(tick, 500);
      }
    }
  }

  /* Tunda start agar animasi hero selesai dulu */
  setTimeout(tick, 1200);
}

/* ═══════════════════════════════════
   10. COUNTER ANIMATION (hero stats)
═══════════════════════════════════ */
function initCounters() {
  var bar  = document.querySelector('.hero-stats');
  var nums = document.querySelectorAll('.stat-num[data-target]');
  if (!bar || !nums.length) return;

  var done = false;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && !done) {
        done = true;
        nums.forEach(function (el) { countUp(el); });
      }
    });
  }, { threshold: 0.5 });
  io.observe(bar);
}

function countUp(el) {
  var target  = parseFloat(el.getAttribute('data-target') || '0');
  var suffix  = el.getAttribute('data-suffix') || '';
  var isFloat = el.getAttribute('data-float') === 'true';
  var dur     = 1800;
  var t0      = null;

  function step(ts) {
    if (!t0) { t0 = ts; }
    var p    = Math.min((ts - t0) / dur, 1);
    var ease = 1 - Math.pow(1 - p, 3);
    var val  = target * ease;
    el.textContent = isFloat
      ? val.toFixed(1) + suffix
      : Math.round(val).toLocaleString('id-ID') + suffix;
    if (p < 1) { requestAnimationFrame(step); }
  }
  requestAnimationFrame(step);
}

/* ═══════════════════════════════════
   11. PARTICLE CANVAS (hero)
═══════════════════════════════════ */
function initParticles() {
  var canvas = document.getElementById('heroCanvas');
  if (!canvas || !canvas.getContext) return;

  var ctx  = canvas.getContext('2d');
  var W, H;
  var pts  = [];
  var N    = 55;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function mkPt(init) {
    return {
      x:  Math.random() * (W || 800),
      y:  init ? Math.random() * (H || 600) : (H || 600) + 6,
      r:  Math.random() * 2.2 + 0.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(Math.random() * 0.55 + 0.18),
      a:  Math.random() * 0.45 + 0.08
    };
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  for (var i = 0; i < N; i++) { pts.push(mkPt(true)); }

  (function loop() {
    ctx.clearRect(0, 0, W, H);
    for (var j = 0; j < pts.length; j++) {
      var p = pts[j];
      p.x += p.vx; p.y += p.vy;
      if (p.y < -8) { pts[j] = mkPt(false); continue; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(134,239,172,' + p.a + ')';
      ctx.fill();
    }
    requestAnimationFrame(loop);
  }());
}

/* ═══════════════════════════════════
   12. SMOOTH SCROLL semua anchor
═══════════════════════════════════ */
function initSmoothScroll() {
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href === '#') return;
    var target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    var top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: top, behavior: 'smooth' });
  });
}

/* ═══════════════════════════════════
   13. FORM VALIDASI & SUBMIT
═══════════════════════════════════ */
function handleSubmit() {
  /* Ambil elemen */
  var nama    = document.getElementById('nama');
  var email   = document.getElementById('email');
  var subjek  = document.getElementById('subjek');
  var pesan   = document.getElementById('pesan');
  var btn     = document.getElementById('submitBtn');
  var btnText = document.getElementById('btnText');
  var success = document.getElementById('formSuccess');

  /* Reset error */
  ['errNama','errEmail','errSubjek','errPesan'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) { el.textContent = ''; }
  });
  [nama, email, subjek, pesan].forEach(function (f) {
    if (f) { f.classList.remove('error'); }
  });
  if (success) { success.classList.remove('show'); }

  /* Validasi */
  var valid = true;

  if (!nama || !nama.value.trim()) {
    setErr(nama, 'errNama', 'Nama lengkap wajib diisi.');
    valid = false;
  }
  if (!email || !email.value.trim()) {
    setErr(email, 'errEmail', 'Email wajib diisi.');
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    setErr(email, 'errEmail', 'Format email tidak valid.');
    valid = false;
  }
  if (!subjek || !subjek.value.trim()) {
    setErr(subjek, 'errSubjek', 'Subjek wajib diisi.');
    valid = false;
  }
  if (!pesan || !pesan.value.trim()) {
    setErr(pesan, 'errPesan', 'Pesan wajib diisi.');
    valid = false;
  }

  if (!valid) {
    if (btn) { btn.classList.add('shake'); setTimeout(function () { btn.classList.remove('shake'); }, 500); }
    return;
  }

  /* Loading state */
  if (btn) { btn.disabled = true; }
  if (btnText) { btnText.textContent = 'Mengirim...'; }
  /* Tambah spinner sebelum teks */
  var sp = document.createElement('span');
  sp.className = 'spinner';
  if (btn) { btn.insertBefore(sp, btn.firstChild); }

  /* Simulasi kirim */
  setTimeout(function () {
    /* Reset tombol */
    if (btn) { btn.disabled = false; }
    if (btnText) { btnText.textContent = 'Kirim Pesan'; }
    var spEl = btn ? btn.querySelector('.spinner') : null;
    if (spEl) { spEl.remove(); }

    /* Kosongkan field */
    [nama, email, subjek, pesan].forEach(function (f) { if (f) { f.value = ''; } });
    var tel = document.getElementById('telepon');
    if (tel) { tel.value = ''; }

    /* Tampilkan sukses */
    if (success) {
      success.classList.add('show');
      if (window.lucide) { window.lucide.createIcons(); }
      setTimeout(function () { success.classList.remove('show'); }, 5000);
    }
  }, 1800);
}

function setErr(field, errId, msg) {
  var errEl = document.getElementById(errId);
  if (errEl) { errEl.textContent = msg; }
  if (field) {
    field.classList.add('error');
    field.addEventListener('input', function () {
      field.classList.remove('error');
      if (errEl) { errEl.textContent = ''; }
    }, { once: true });
  }
}