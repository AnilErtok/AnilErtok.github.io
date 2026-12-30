(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Menüyü kapat' : 'Menüyü aç');
    nav.classList.toggle('is-open', isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Menüyü aç');
    nav.classList.remove('is-open');
  }));

  const archiveGrid = document.querySelector('.archive-grid');
  const archiveButton = document.querySelector('.archive-more');
  archiveButton.addEventListener('click', () => {
    const isOpen = archiveButton.getAttribute('aria-expanded') !== 'true';
    archiveGrid.classList.toggle('is-open', isOpen);
    archiveButton.setAttribute('aria-expanded', String(isOpen));
    archiveButton.innerHTML = isOpen ? 'Arşivi daralt <span>↑</span>' : 'Arşivin tamamını göster <span>↓</span>';
  });

  const links = [...document.querySelectorAll('[data-lightbox]')];
  const lightbox = document.querySelector('.lightbox');
  const image = lightbox.querySelector('.lightbox-image');
  const caption = lightbox.querySelector('figcaption');
  const count = lightbox.querySelector('.lightbox-count');
  const closeButton = lightbox.querySelector('.lightbox-close');
  let currentIndex = 0;
  let returnFocus = null;
  let touchStartX = null;

  function show(index) {
    currentIndex = (index + links.length) % links.length;
    const link = links[currentIndex];
    const thumb = link.querySelector('img');
    image.src = link.href;
    image.alt = thumb?.alt || link.dataset.caption || 'Sergi görseli';
    caption.textContent = link.dataset.caption || thumb?.alt || '';
    count.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(links.length).padStart(2, '0')}`;
  }

  function open(index, trigger) {
    returnFocus = trigger;
    show(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    closeButton.focus();
  }

  function close() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    image.src = '';
    returnFocus?.focus();
  }

  links.forEach((link, index) => link.addEventListener('click', (event) => {
    event.preventDefault();
    open(index, link);
  }));

  closeButton.addEventListener('click', close);
  lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(currentIndex - 1));
  lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(currentIndex + 1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(currentIndex - 1);
    if (event.key === 'ArrowRight') show(currentIndex + 1);
    if (event.key === 'Tab') {
      const focusable = [...lightbox.querySelectorAll('button')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  lightbox.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
  lightbox.addEventListener('touchend', (event) => {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(distance) > 48) show(currentIndex + (distance < 0 ? 1 : -1));
    touchStartX = null;
  }, { passive: true });
})();
