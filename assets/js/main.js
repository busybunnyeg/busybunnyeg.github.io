/* Busy Bunny — shared header/footer, nav, and small utilities used across pages. */

const WHATSAPP_NUMBER = '201044177413';

function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const NAV_ITEMS = [
  { href: 'index.html', key: 'nav.home', page: 'home' },
  { href: 'busy-board.html', key: 'nav.busyboard', page: 'busyboard' },
  { href: 'catalog.html', key: 'nav.catalog', page: 'catalog' },
  { href: '#contact-footer', key: 'nav.contact', page: 'contact' }
];

function renderHeader(activePage) {
  const mount = document.getElementById('site-header');
  if (!mount) return;
  const navHtml = NAV_ITEMS.map(item =>
    `<a href="${item.href}" data-i18n="${item.key}" class="${item.page === activePage ? 'active' : ''}"></a>`
  ).join('');

  mount.innerHTML = `
    <header class="site-header">
      <div class="container bar">
        <a class="brand" href="index.html">
          <span class="logo-chip"><img src="assets/images/logo-real.jpg" alt="Busy Bunny"></span>
        </a>
        <nav class="main-nav" id="mainNav">${navHtml}</nav>
        <div class="header-actions">
          <div class="lang-toggle">
            <button type="button" data-lang="ar">ع</button>
            <button type="button" data-lang="en">EN</button>
          </div>
          <button type="button" class="burger" id="burgerBtn" aria-label="menu">☰</button>
        </div>
      </div>
    </header>
  `;

  document.getElementById('burgerBtn').addEventListener('click', () => {
    document.getElementById('mainNav').classList.toggle('open');
  });

  applyI18n(mount);
  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  const saved = localStorage.getItem('bb_lang') || 'ar';
  mount.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === saved);
  });
}

function renderFooter() {
  const mount = document.getElementById('site-footer');
  if (!mount) return;
  mount.innerHTML = `
    <footer class="site-footer" id="contact-footer">
      <div class="container">
        <div class="foot-brand">
          <span class="logo-chip"><img src="assets/images/logo-real.jpg" alt="Busy Bunny"></span>
          <div>
            <p data-i18n="footer.delivery"></p>
            <p>© <span id="footYear"></span> Busy Bunny — <span data-i18n="footer.rights"></span></p>
          </div>
        </div>
        <a class="btn btn-whatsapp" id="footWaBtn" target="_blank" rel="noopener">
          <span>💬</span> <span data-i18n="footer.whatsapp"></span>
        </a>
      </div>
    </footer>
    <a class="whatsapp-float" id="floatWaBtn" href="#" target="_blank" rel="noopener" aria-label="WhatsApp">💬</a>
  `;
  document.getElementById('footYear').textContent = new Date().getFullYear();
  const link = waLink(t('wa.order.title'));
  document.getElementById('footWaBtn').href = link;
  document.getElementById('floatWaBtn').href = link;
  applyI18n(mount);
  document.addEventListener('bb:langchange', () => {
    const l = waLink(t('wa.order.title'));
    document.getElementById('footWaBtn').href = l;
    document.getElementById('floatWaBtn').href = l;
  });
}

function mountHeroMascot() {
  const holder = document.getElementById('heroMascot');
  if (!holder) return;
  holder.innerHTML = `
    <div class="mascot-photo-circle">
      <img src="assets/images/mascot-purple-real.jpg" alt="Busy Bunny mascot">
    </div>
  `;
  holder.classList.add('mascot-greet');
  setTimeout(() => holder.classList.add('mascot-bounce'), 1100);
}

document.addEventListener('DOMContentLoaded', mountHeroMascot);
