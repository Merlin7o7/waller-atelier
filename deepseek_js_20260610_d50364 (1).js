document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const toggle = document.querySelector('[data-mobile-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  const close = document.querySelector('[data-close-mobile]');
  toggle?.addEventListener('click', () => menu.classList.add('active'));
  close?.addEventListener('click', () => menu.classList.remove('active'));

  // Product Gallery Thumbnail Switcher
  const mainImg = document.getElementById('main-product-image');
  const thumbs = document.querySelectorAll('.thumbnail[data-full]');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      mainImg.src = thumb.dataset.full;
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // Variant selection (simplified for demo; real Salla variant logic would be more involved)
  const variantGroups = document.querySelectorAll('[data-variant]');
  variantGroups.forEach(group => {
    const buttons = group.querySelectorAll('button');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        // In a full Salla integration, update the hidden variant_id input and price
      });
    });
  });

  // Before/After Slider (basic impl)
  const slider = document.querySelector('[data-before-after]');
  if (slider) {
    const before = slider.querySelector('[data-type="before"]');
    const after = slider.querySelector('[data-type="after"]');
    const handle = slider.querySelector('.before-after__handle');
    let active = false;
    handle.addEventListener('mousedown', () => active = true);
    window.addEventListener('mouseup', () => active = false);
    window.addEventListener('mousemove', (e) => {
      if (!active) return;
      const rect = slider.getBoundingClientRect();
      let x = (e.clientX - rect.left) / rect.width * 100;
      x = Math.min(100, Math.max(0, x));
      after.style.clipPath = `inset(0 0 0 ${x}%)`;
      handle.style.left = `${x}%`;
    });
    // Touch events
    handle.addEventListener('touchstart', () => active = true);
    window.addEventListener('touchend', () => active = false);
    window.addEventListener('touchmove', (e) => {
      if (!active) return;
      const rect = slider.getBoundingClientRect();
      let x = (e.touches[0].clientX - rect.left) / rect.width * 100;
      x = Math.min(100, Math.max(0, x));
      after.style.clipPath = `inset(0 0 0 ${x}%)`;
      handle.style.left = `${x}%`;
    });
  }

  // Recently viewed (localStorage)
  const productId = document.body.dataset.productId; // set on product page
  if (productId) {
    let viewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    viewed = viewed.filter(id => id !== productId);
    viewed.unshift(productId);
    viewed = viewed.slice(0, 8);
    localStorage.setItem('recentlyViewed', JSON.stringify(viewed));
  }
  // Render recently viewed on product page (client-side)
  const container = document.getElementById('recently-viewed');
  if (container) {
    const viewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    // In a real theme you'd fetch product data via API; here we show placeholder
    if (viewed.length) {
      container.innerHTML = viewed.map(id => `<div class="product-card"><p>Product ${id}</p></div>`).join('');
    }
  }
});