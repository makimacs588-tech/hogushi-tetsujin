// ===== ハンバーガーメニュー =====
const hamburger = document.getElementById('hamburger');
const spMenu    = document.getElementById('spMenu');

hamburger.addEventListener('click', () => {
  spMenu.classList.toggle('open');
});

// スマホメニューのリンクをクリックしたら閉じる
document.querySelectorAll('.sp-link').forEach(link => {
  link.addEventListener('click', () => {
    spMenu.classList.remove('open');
  });
});

// ===== スクロールでヘッダー背景を濃くする =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.style.background = 'rgba(10, 18, 28, 0.98)';
  } else {
    header.style.background = 'rgba(15, 25, 35, 0.92)';
  }
});

// ===== スクロールフェードイン =====
const fadeEls = document.querySelectorAll(
  '.concept-item, .menu-card, .atmo-box, .info-block, .access-map, .reserve-box'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80 * (entry.target.dataset.delay || 0));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach((el, i) => {
  el.dataset.delay = i % 4;
  observer.observe(el);
});

// ===== スムーススクロール（ヘッダー高さ分オフセット） =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
