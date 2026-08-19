/* Busy Bunny — busy-board.html configurator state machine & price calculator. */

const cfgState = {
  sizeId: null,
  selectedToys: [],       // array of toy ids, keeps selection order
  childName: '',
  nameLang: 'ar',
  themeTab: 'disney',
  themeId: null,
  cartoonAddon: false,
  colorId: null,
  printedNote: ''
};

function findToy(toyId) {
  for (const section of CATALOG_SECTIONS) {
    const toy = section.toys.find(t => t.id === toyId);
    if (toy) return { toy, section };
  }
  return null;
}

function currentSize() {
  return BOARD_SIZES.find(s => s.id === cfgState.sizeId) || null;
}

function isToyAllowed(toy) {
  if (cfgState.sizeId === 's' && toy.smallExcluded) return false;
  return true;
}

function calcPrice() {
  const size = currentSize();
  if (!size || cfgState.selectedToys.length === 0) return null;
  let advancedCount = 0;
  cfgState.selectedToys.forEach(id => {
    const found = findToy(id);
    if (found && found.section.price === ADVANCED_TOY_PRICE) advancedCount++;
  });
  const advancedAddon = advancedCount * (ADVANCED_TOY_PRICE - REGULAR_TOY_PRICE);
  const cartoonAddon = cfgState.cartoonAddon ? CARTOON_ADDON_PRICE : 0;
  const printedAddon = cfgState.colorId === 'printed' ? size.printedPrice : 0;
  const total = size.price + advancedAddon + cartoonAddon + printedAddon;
  return { base: size.price, advancedAddon, cartoonAddon, printedAddon, total };
}

/* ---------------- rendering ---------------- */

function renderSizeGrid() {
  const lang = document.documentElement.lang;
  const grid = document.getElementById('sizeGrid');
  grid.innerHTML = BOARD_SIZES.map(size => `
    <div class="size-card ${cfgState.sizeId === size.id ? 'selected' : ''}" data-size="${size.id}">
      ${size.badge ? `<span class="badge" data-i18n="cfg.bestvalue"></span>` : ''}
      <h3>${size.id.toUpperCase()}</h3>
      <div class="dims">${size.dims[lang]}</div>
      <div class="slots">${t('cfg.slots', { n: size.slots })}</div>
      <div class="price-line">
        <span class="strike">${size.shownPrice}</span>
        <span class="real">${size.price} ${t('cfg.summary.currency')}</span>
      </div>
      <div class="per-toy">${t('cfg.pertoy', { n: Math.round(size.price / size.slots) })}</div>
    </div>
  `).join('');
  applyI18n(grid);

  grid.querySelectorAll('.size-card').forEach(card => {
    card.addEventListener('click', () => selectSize(card.dataset.size));
  });
}

function selectSize(sizeId) {
  cfgState.sizeId = sizeId;
  const size = currentSize();

  // drop toys no longer allowed on this size, and trim to new slot cap
  cfgState.selectedToys = cfgState.selectedToys.filter(id => {
    const found = findToy(id);
    return found && isToyAllowed(found.toy);
  });
  if (cfgState.selectedToys.length > size.slots) {
    cfgState.selectedToys = cfgState.selectedToys.slice(0, size.slots);
  }
  // enforce small-size exclusive pairs (e.g. shape sorting vs xylophone)
  if (sizeId === 's') {
    const seenPairs = new Set();
    cfgState.selectedToys = cfgState.selectedToys.filter(id => {
      const found = findToy(id);
      if (found && found.toy.smallPair) {
        if (seenPairs.has(found.toy.smallPair)) return false;
        seenPairs.add(found.toy.smallPair);
      }
      return true;
    });
  }

  renderAll();
}

function toggleToy(toyId) {
  const found = findToy(toyId);
  if (!found) return;
  const { toy } = found;
  const size = currentSize();
  if (!size) return;
  if (!isToyAllowed(toy)) return;

  const idx = cfgState.selectedToys.indexOf(toyId);
  if (idx > -1) {
    cfgState.selectedToys.splice(idx, 1);
  } else {
    if (cfgState.selectedToys.length >= size.slots) return;
    if (cfgState.sizeId === 's' && toy.smallPair) {
      cfgState.selectedToys = cfgState.selectedToys.filter(id => {
        const f = findToy(id);
        return !(f && f.toy.smallPair === toy.smallPair);
      });
    }
    cfgState.selectedToys.push(toyId);
  }
  renderAll();
}

function renderToyStep() {
  const lang = document.documentElement.lang;
  const body = document.getElementById('toyStepBody');
  const size = currentSize();

  if (!size) {
    body.innerHTML = `<div class="notice-box"><span>👆</span><div>${t('cfg.step1.title')}</div></div>`;
    return;
  }

  const counterHtml = `<div class="toy-counter"><span>${t('cfg.selected', { n: cfgState.selectedToys.length, max: size.slots })}</span></div>`;
  const smallNote = cfgState.sizeId === 's' ? `<div class="notice-box"><span>ℹ️</span><div>${t('cfg.smallnote')}</div></div>` : '';

  const sectionsHtml = CATALOG_SECTIONS.map(section => {
    const toys = section.toys.filter(toy => isToyAllowed(toy));
    if (!toys.length) return '';
    return `
      <h4 style="color:var(--purple-dark);margin:18px 0 10px;">${section.name[lang]} <small style="color:var(--ink-soft);font-weight:400;">(${section.price} ${t('cfg.summary.currency')})</small></h4>
      <div class="toy-grid">
        ${toys.map(toy => {
          const selected = cfgState.selectedToys.includes(toy.id);
          const atCap = !selected && cfgState.selectedToys.length >= size.slots;
          const pairNote = (cfgState.sizeId === 's' && toy.smallPair) ? `<div style="font-size:.65rem;color:var(--pink);">${t('cfg.pairnote')}</div>` : '';
          return `
            <div class="toy-card ${selected ? 'selected' : ''} ${atCap ? 'disabled' : ''}" data-toy="${toy.id}">
              <span class="check">✓</span>
              <div class="toy-icon">${toy.img}</div>
              <div class="toy-name">${toy.name[lang]}</div>
              <div class="toy-price">${section.price} ${t('cfg.summary.currency')}</div>
              ${pairNote}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }).join('');

  body.innerHTML = counterHtml + smallNote + sectionsHtml;

  body.querySelectorAll('.toy-card').forEach(card => {
    card.addEventListener('click', () => toggleToy(card.dataset.toy));
  });
}

function renderThemeTabs() {
  const lang = document.documentElement.lang;
  const tabsEl = document.getElementById('themeTabs');
  tabsEl.innerHTML = THEME_CATEGORIES.map(cat => `
    <button type="button" class="${cfgState.themeTab === cat.id ? 'active' : ''}" data-cat="${cat.id}">${cat.name[lang]}</button>
  `).join('');
  tabsEl.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      cfgState.themeTab = btn.dataset.cat;
      renderThemeTabs();
      renderThemeGrid();
    });
  });
}

function renderThemeGrid() {
  const lang = document.documentElement.lang;
  const cat = THEME_CATEGORIES.find(c => c.id === cfgState.themeTab);
  const grid = document.getElementById('themeGrid');
  grid.innerHTML = cat.themes.map(theme => `
    <div class="theme-chip ${cfgState.themeId === theme.id ? 'selected' : ''}" data-theme="${theme.id}">${theme.name[lang]}</div>
  `).join('');
  grid.querySelectorAll('.theme-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      cfgState.themeId = cfgState.themeId === chip.dataset.theme ? null : chip.dataset.theme;
      renderThemeGrid();
      renderSummary();
    });
  });
}

function renderColorGrid() {
  const lang = document.documentElement.lang;
  const grid = document.getElementById('colorGrid');
  const size = currentSize();
  grid.innerHTML = BOARD_COLORS.map(c => `
    <div class="color-swatch ${cfgState.colorId === c.id ? 'selected' : ''}" data-color="${c.id}">
      <div class="dot" style="background:${c.hex};"></div>
      <span>${c.name[lang]}</span>
      ${c.isPrinted && size ? `<small>+${size.printedPrice} ${t('cfg.summary.currency')}</small>` : ''}
    </div>
  `).join('');
  grid.querySelectorAll('.color-swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      cfgState.colorId = sw.dataset.color;
      renderColorGrid();
      renderPrintedField();
      renderSummary();
    });
  });
}

function renderPrintedField() {
  const field = document.getElementById('printedNoteField');
  const size = currentSize();
  if (cfgState.colorId === 'printed') {
    field.style.display = 'block';
    document.getElementById('printedPriceNote').textContent = size ? t('cfg.color.printed.price', { n: size.printedPrice }) : '';
  } else {
    field.style.display = 'none';
  }
}

function renderSummary() {
  const box = document.getElementById('summaryBox');
  const price = calcPrice();
  const lang = document.documentElement.lang;

  if (!price) {
    box.innerHTML = `<h3 data-i18n="cfg.summary.title"></h3><p class="summary-empty" data-i18n="cfg.summary.empty"></p>`;
    applyI18n(box);
    return;
  }

  let lines = `<div class="summary-line"><span>${t('cfg.summary.base')}</span><span>${price.base} ${t('cfg.summary.currency')}</span></div>`;
  if (price.advancedAddon > 0) {
    lines += `<div class="summary-line"><span>${t('cfg.summary.advanced')}</span><span>+${price.advancedAddon} ${t('cfg.summary.currency')}</span></div>`;
  }
  if (price.cartoonAddon > 0) {
    lines += `<div class="summary-line"><span>${t('cfg.summary.cartoon')}</span><span>+${price.cartoonAddon} ${t('cfg.summary.currency')}</span></div>`;
  }
  if (price.printedAddon > 0) {
    lines += `<div class="summary-line"><span>${t('cfg.summary.printed')}</span><span>+${price.printedAddon} ${t('cfg.summary.currency')}</span></div>`;
  }

  box.innerHTML = `
    <h3 data-i18n="cfg.summary.title"></h3>
    ${lines}
    <div class="summary-total"><span data-i18n="cfg.summary.total"></span><span>${price.total} ${t('cfg.summary.currency')}</span></div>
  `;
  applyI18n(box);
}

function renderAll() {
  renderSizeGrid();
  renderToyStep();
  renderThemeTabs();
  renderThemeGrid();
  renderColorGrid();
  renderPrintedField();
  renderSummary();
}

/* ---------------- contact & submit ---------------- */

function buildOrderMessage() {
  const lang = document.documentElement.lang;
  const size = currentSize();
  const price = calcPrice();
  const toyNames = cfgState.selectedToys.map(id => findToy(id).toy.name[lang]).join('، ');
  const themeName = cfgState.themeId
    ? THEME_CATEGORIES.flatMap(c => c.themes).find(th => th.id === cfgState.themeId).name[lang]
    : '-';
  const colorName = cfgState.colorId
    ? BOARD_COLORS.find(c => c.id === cfgState.colorId).name[lang]
    : '-';

  const lines = [
    `*${t('wa.order.title')}*`,
    `${t('wa.order.size')}: ${size ? size.id.toUpperCase() + ' (' + size.dims[lang] + ')' : '-'}`,
    `${t('wa.order.toys')}: ${toyNames || '-'}`,
    `${t('wa.order.childname')}: ${cfgState.childName || '-'} (${cfgState.nameLang === 'ar' ? t('cfg.name.ar') : t('cfg.name.en')})`,
    `${t('wa.order.theme')}: ${themeName}`,
    `${t('wa.order.cartoon')}: ${cfgState.cartoonAddon ? '✅' : '❌'}`,
    `${t('wa.order.color')}: ${colorName}`,
  ];
  if (cfgState.colorId === 'printed' && cfgState.printedNote) {
    lines.push(`${t('wa.order.printednote')}: ${cfgState.printedNote}`);
  }
  lines.push(`${t('wa.order.total')}: ${price ? price.total : 0} ${t('cfg.summary.currency')}`);
  lines.push('');
  lines.push(`${t('wa.order.name')}: ${document.getElementById('contactName').value}`);
  lines.push(`${t('wa.order.phone1')}: ${document.getElementById('contactPhone1').value}`);
  const phone2 = document.getElementById('contactPhone2').value;
  if (phone2) lines.push(`${t('wa.order.phone2')}: ${phone2}`);
  lines.push(`${t('wa.order.address')}: ${document.getElementById('contactAddress').value}`);
  const notes = document.getElementById('contactNotes').value;
  if (notes) lines.push(`${t('wa.order.notes')}: ${notes}`);

  return lines.join('\n');
}

function handleSubmitOrder() {
  const name = document.getElementById('contactName').value.trim();
  const phone1 = document.getElementById('contactPhone1').value.trim();
  const errorEl = document.getElementById('formError');

  if (!cfgState.sizeId || !name || !phone1) {
    errorEl.style.display = 'block';
    errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  errorEl.style.display = 'none';
  const message = buildOrderMessage();
  window.open(waLink(message), '_blank');
}

function initConfigurator() {
  document.getElementById('childNameInput').addEventListener('input', (e) => {
    cfgState.childName = e.target.value;
  });
  document.querySelectorAll('#nameLangRow .radio-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      cfgState.nameLang = pill.dataset.val;
      document.querySelectorAll('#nameLangRow .radio-pill').forEach(p => p.classList.toggle('checked', p === pill));
      pill.querySelector('input').checked = true;
    });
  });
  document.getElementById('cartoonAddon').addEventListener('change', (e) => {
    cfgState.cartoonAddon = e.target.checked;
    renderSummary();
  });
  document.getElementById('printedNoteInput').addEventListener('input', (e) => {
    cfgState.printedNote = e.target.value;
  });
  document.getElementById('submitOrderBtn').addEventListener('click', handleSubmitOrder);

  renderAll();
  document.addEventListener('bb:langchange', renderAll);
}
