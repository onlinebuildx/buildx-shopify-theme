/* Build-X Theme — base.js */

// ── Mobile nav ──────────────────────────────────────────────
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav     = document.getElementById('mobile-nav');
const mobileClose   = document.getElementById('mobile-nav-close');
if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => mobileNav.classList.add('open'));
  mobileClose  && mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
  mobileNav.addEventListener('click', (e) => { if (e.target === mobileNav) mobileNav.classList.remove('open'); });
}

// ── Specs accordion ──────────────────────────────────────────
document.querySelectorAll('.specs-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    btn.classList.toggle('open');
    body && body.classList.toggle('open');
  });
});

// ── Product gallery thumbnails ────────────────────────────────
const mainImg = document.getElementById('gallery-main-img');
document.querySelectorAll('.product-gallery-thumb').forEach((thumb) => {
  thumb.addEventListener('click', () => {
    document.querySelectorAll('.product-gallery-thumb').forEach((t) => t.classList.remove('active'));
    thumb.classList.add('active');
    if (mainImg) mainImg.src = thumb.dataset.src;
  });
});

// ── Quantity selector ─────────────────────────────────────────
document.querySelectorAll('.qty-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const input = btn.parentElement.querySelector('.qty-num');
    if (!input) return;
    let val = parseInt(input.textContent || '1', 10);
    if (btn.dataset.action === 'dec') val = Math.max(1, val - 1);
    if (btn.dataset.action === 'inc') val = val + 1;
    input.textContent = val;
    const qtyInput = document.querySelector('input[name="quantity"]');
    if (qtyInput) qtyInput.value = val;
  });
});

// ── Variant selection ─────────────────────────────────────────
document.querySelectorAll('.variant-option').forEach((opt) => {
  opt.addEventListener('click', () => {
    const group = opt.closest('.variant-options');
    group && group.querySelectorAll('.variant-option').forEach((o) => o.classList.remove('selected'));
    opt.classList.add('selected');
    const select = document.querySelector('select[name="id"]');
    if (select) {
      const optionEl = Array.from(select.options).find((o) => o.text.trim() === opt.dataset.value);
      if (optionEl) { select.value = optionEl.value; }
    }
  });
});
