(function () {
  'use strict';

  const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isHome = path === 'index.html' || path === '';
  document.body.classList.add(isHome ? 'page-home' : 'page-inner');
  document.body.classList.add('page-' + (isHome ? 'home' : path.replace('.html', '')));

  const progress = document.createElement('div');
  progress.className = 'site-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  const updateScroll = function () {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    progress.style.width = Math.min(100, (window.scrollY / max) * 100) + '%';
    const nav = document.querySelector('.nav');
    if (nav && isHome) nav.classList.toggle('is-scrolled', window.scrollY > 120);
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    const href = (link.getAttribute('href') || '').split('#')[0].toLowerCase();
    if (href && href === path) link.classList.add('active');
  });

  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burger && mobileMenu && typeof burger.onclick !== 'function') {
    burger.addEventListener('click', function () {
      const open = mobileMenu.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      burger.textContent = open ? '×' : '☰';
    });
  }

  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        if (burger) {
          burger.setAttribute('aria-expanded', 'false');
          burger.textContent = '☰';
        }
      });
    });
  }

  const partnersA = [
    ['Sofitel', 'Hotels & Resorts'],
    ['Park Hyatt', 'Saigon'],
    ['Caravelle', 'Saigon'],
    ['Le Corto', 'Fine Dining'],
    ['Anan Saigon', 'Modern Vietnamese'],
    ['Pullman', 'Hotels & Resorts'],
    ['InterContinental', 'Hotels & Resorts'],
    ['The Reverie', 'Saigon'],
    ['Capella', 'Hanoi'],
    ['JW Marriott', 'Luxury Hotel'],
    ['Sheraton', 'Saigon Grand Opera'],
    ['Renaissance', 'Riverside Saigon'],
    ['La Vela', 'Saigon Hotel'],
    ['Mai House', 'Saigon Hotel'],
    ['M Social', 'Saigon'],
    ['Sedona Suites', 'Ho Chi Minh City']
  ];
  const partnersB = [
    ['Villa Sông', 'Boutique Hotel'],
    ['Hotel des Arts', 'MGallery'],
    ['Mia Saigon', 'Luxury Boutique'],
    ['New World', 'Saigon Hotel'],
    ['Sofitel Legend', 'Metropole Hanoi'],
    ['Pan Pacific', 'Hanoi'],
    ['The Deck', 'Saigon'],
    ['Quince', 'Eatery'],
    ['L’Usine', 'Hospitality Group'],
    ['Pizza 4P’s', 'Restaurant Group'],
    ['Akuna', 'Fine Dining'],
    ['The Monkey Gallery', 'Dining Studio'],
    ['Esta', 'Modern Asian'],
    ['Nén Light', 'Storytelling Cuisine'],
    ['Å by TUNG', 'Fine Dining'],
    ['+ 190', 'Long-term Partners']
  ];

  function partnerMarkup(item, duplicate) {
    return '<div class="partner-logo"' + (duplicate ? ' aria-hidden="true"' : '') + '>' +
      '<strong>' + item[0] + '</strong><span>' + item[1] + '</span></div>';
  }

  function renderPartners(id, list) {
    const track = document.getElementById(id);
    if (!track) return;
    const first = list.map(function (item) { return partnerMarkup(item, false); }).join('');
    const second = list.map(function (item) { return partnerMarkup(item, true); }).join('');
    track.innerHTML = first + second;
  }
  renderPartners('partnerTrackA', partnersA);
  renderPartners('partnerTrackB', partnersB);

  function standardizeFooter() {
    const oldFooter = document.querySelector('footer');
    if (!oldFooter) return;

    const existingContact = document.querySelector('.site-contact-band');
    if (!existingContact) {
      const contact = document.createElement('section');
      contact.className = 'site-contact-band';
      contact.innerHTML =
        '<div class="site-contact-inner">' +
          '<div class="site-contact-copy">' +
            '<div class="site-contact-kicker">— Sẵn sàng hợp tác</div>' +
            '<h2>Chọn nhanh <em>kênh liên hệ</em><br>phù hợp với bạn</h2>' +
            '<p>Không bắt buộc qua form. Gọi trực tiếp account manager, ghé showroom, hoặc gửi email trực tiếp. Wine Embassy phản hồi mọi kênh trong vòng 24h ngày làm việc.</p>' +
          '</div>' +
          '<div class="site-contact-options">' +
            '<a href="services.html#consultation-form"><span><small>— Form</small>Đặt lịch tư vấn</span><b>→</b></a>' +
            '<a href="tel:+842838222999"><span><small>— Hotline B2B</small>+84 28 3822 2999</span><b>↗</b></a>' +
            '<a href="mailto:b2b@wineembassy.vn"><span><small>— Email Sales</small>b2b@wineembassy.vn</span><b>↗</b></a>' +
            '<a href="services.html#consultation-form"><span><small>— Showroom</small>Đặt lịch tasting on-site</span><b>→</b></a>' +
          '</div>' +
        '</div>';
      oldFooter.parentNode.insertBefore(contact, oldFooter);
    }

    oldFooter.className = 'site-footer';
    oldFooter.innerHTML =
      '<div class="site-footer-grid">' +
        '<div class="site-footer-brand">' +
          '<a class="site-footer-logo" href="index.html">Wine <em>Embassy</em></a>' +
          '<p>Nhà nhập khẩu &amp; phân phối rượu vang chuyên biệt cho HORECA, retail và doanh nghiệp tại Việt Nam — từ 2012. Vier Fine Wines là dòng premium selection thuộc cùng hệ thống.</p>' +
          '<form class="site-footer-newsletter"><input type="email" aria-label="Email B2B" placeholder="Email B2B của bạn" required><button type="submit">Subscribe</button></form>' +
          '<div class="site-showrooms">' +
            '<p><b>— Thảo Điền HCMC · Flagship</b><span>12 Nguyễn Văn Hưởng, Thảo Điền, Q.2, TP.HCM<br>Tasting · Showroom · B2B office</span></p>' +
            '<p><b>— Riverview HCMC</b><span>28 Thái Văn Lung, Bến Nghé, Q.1, TP.HCM<br>Showroom · Retail · Private tasting</span></p>' +
            '<p><b>— Hai Bà Trưng Hà Nội</b><span>45 Hai Bà Trưng, Hoàn Kiếm, Hà Nội<br>Showroom · B2B sales</span></p>' +
          '</div>' +
        '</div>' +
        '<div class="site-footer-col"><h3>Services</h3><a href="services.html#services">Wine List Consulting</a><a href="services.html#services">Menu Pairing</a><a href="services.html#services">Staff Training</a><a href="services.html#consultation-form">Sample Kit &amp; Tasting</a><a href="services.html#services">Wine Dinner &amp; Event</a><a href="services.html#services">Corporate Gifting</a><a href="portfolio.html">Retail Portfolio</a><a href="services.html#consultation-form">Reorder Support</a></div>' +
        '<div class="site-footer-col"><h3>Portfolio</h3><a href="portfolio.html">Tất cả wines</a><a href="portfolio.html">Vang đỏ</a><a href="portfolio.html">Vang trắng</a><a href="portfolio.html">Vang sủi &amp; Champagne</a><a href="portfolio.html">Vang hồng</a><a href="collections.html">Fine &amp; Rare</a><a href="collections.html">Vier Fine Wines</a><a href="collections.html">Collections</a></div>' +
        '<div class="site-footer-col"><h3>Company</h3><a href="our-story.html">About Wine Embassy</a><a href="our-story.html">Stories &amp; Journal</a><a href="our-story.html">Press &amp; Awards</a><a href="services.html#consultation-form">Đặt lịch tư vấn</a><a href="services.html#consultation-form">Trade Application</a><a href="services.html#consultation-form">Contact</a><a href="our-story.html">Careers</a><a href="our-story.html">FAQ</a></div>' +
      '</div>' +
      '<div class="site-footer-bottom"><span>© 2026 Wine Embassy Vietnam · MST 0312345678 · Giấy phép kinh doanh rượu số 1234/GP</span><span><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Trách nhiệm uống có ý thức · 18+</a></span></div>';

    const newsletter = oldFooter.querySelector('.site-footer-newsletter');
    if (newsletter) newsletter.addEventListener('submit', function (event) {
      event.preventDefault();
      siteToast('Đã đăng ký nhận bản tin Wine Embassy.');
      newsletter.reset();
    });

    if (!document.querySelector('.site-consult-fab') && path !== 'portfolio.html' && path !== 'collections.html') {
      const fab = document.createElement('a');
      fab.className = 'site-consult-fab';
      fab.href = 'services.html#consultation-form';
      fab.innerHTML = '<i></i> Đặt lịch tư vấn <span>→</span>';
      document.body.appendChild(fab);
    }
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const targets = Array.from(document.querySelectorAll('main section, body > section:not(.hero):not(.persona-strip), .wine-card, .coll-card, .svc-card, .need-card, .story-card'));
    targets.forEach(function (el) { el.classList.add('reveal'); });
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    targets.forEach(function (el) { observer.observe(el); });
  }

  function siteToast(message) {
    let toast = document.querySelector('.site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'site-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () { toast.classList.remove('show'); }, 2300);
  }

  const legacyFab = document.querySelector('.fab-consult');
  if (legacyFab) legacyFab.remove();
  standardizeFooter();

  /* Persistent tasting memory shared by every page. */
  const PersistentTasting = (function () {
    const storageKey = 'we_tasting_selection';
    const stateKey = 'we_tasting_popup_collapsed';
    const clean = function (item) {
      if (!item) return null;
      const name = String(item.name || item).trim();
      if (!name) return null;
      const id = String(item.id || name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
      return { id: id, name: name, origin: String(item.origin || 'Wine Embassy selection') };
    };
    const read = function () {
      try {
        const stored = JSON.parse(window.localStorage.getItem(storageKey) || '[]');
        return Array.isArray(stored) ? stored.map(clean).filter(Boolean) : [];
      } catch (error) { return []; }
    };
    const write = function (items) {
      const unique = [];
      items.map(clean).filter(Boolean).forEach(function (item) {
        if (!unique.some(function (current) { return current.id === item.id; })) unique.push(item);
      });
      try { window.localStorage.setItem(storageKey, JSON.stringify(unique)); } catch (error) { /* local preview may block storage */ }
      window.dispatchEvent(new CustomEvent('we:tasting-updated', { detail: unique }));
      return unique;
    };
    const add = function (item) {
      const next = clean(item);
      if (!next) return read();
      const items = read();
      if (!items.some(function (current) { return current.id === next.id; })) items.push(next);
      try { window.localStorage.setItem(stateKey, 'false'); } catch (error) { /* ignore */ }
      return write(items);
    };
    const remove = function (id) { return write(read().filter(function (item) { return item.id !== id; })); };
    return { read: read, write: write, add: add, remove: remove, storageKey: storageKey, stateKey: stateKey };
  })();
  window.WETastingList = PersistentTasting;

  if (path !== 'portfolio.html') {
    const safeText = function (value) {
      return String(value || '').replace(/[&<>"']/g, function (char) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]; });
    };
    const memoryDrawer = document.createElement('aside');
    memoryDrawer.className = 'global-tasting-drawer';
    memoryDrawer.id = 'persistentTastingDrawer';
    memoryDrawer.setAttribute('aria-label', 'Danh sách chai đã chọn để tasting');
    memoryDrawer.innerHTML = '<div class="global-tasting-head"><strong>Tasting list <span>0</span></strong><button type="button" aria-label="Thu gọn">−</button></div><div class="global-tasting-body"></div>';
    document.body.appendChild(memoryDrawer);
    const memoryHeadButton = memoryDrawer.querySelector('.global-tasting-head button');
    const memoryCount = memoryDrawer.querySelector('.global-tasting-head span');
    const memoryBody = memoryDrawer.querySelector('.global-tasting-body');

    const setMemoryCollapsed = function (collapsed) {
      memoryDrawer.classList.toggle('collapsed', collapsed);
      memoryHeadButton.textContent = collapsed ? '+' : '−';
      memoryHeadButton.setAttribute('aria-label', collapsed ? 'Mở danh sách tasting' : 'Thu gọn danh sách tasting');
      try { window.localStorage.setItem(PersistentTasting.stateKey, String(collapsed)); } catch (error) { /* ignore */ }
    };
    const renderMemory = function () {
      const items = PersistentTasting.read();
      memoryCount.textContent = String(items.length);
      memoryDrawer.classList.toggle('visible', items.length > 0);
      document.body.classList.toggle('has-tasting-selection', items.length > 0);
      if (!items.length) { memoryBody.innerHTML = ''; return; }
      memoryBody.innerHTML = items.map(function (item, index) {
        return '<div class="global-tasting-item"><i class="' + (index % 2 ? 'gold' : '') + '"></i><span><b>' + safeText(item.name) + '</b><small>' + safeText(item.origin) + '</small></span><button type="button" data-remove="' + safeText(item.id) + '" aria-label="Xóa ' + safeText(item.name) + '">×</button></div>';
      }).join('') + '<a class="global-tasting-submit" href="services.html#consultation-form">Đặt lịch tasting <span>→</span></a><button class="global-tasting-continue" type="button">Continue browsing</button>';
      memoryBody.querySelectorAll('[data-remove]').forEach(function (button) {
        button.addEventListener('click', function () { PersistentTasting.remove(button.dataset.remove); });
      });
      memoryBody.querySelector('.global-tasting-continue').addEventListener('click', function () { setMemoryCollapsed(true); });
    };
    memoryHeadButton.addEventListener('click', function () { setMemoryCollapsed(!memoryDrawer.classList.contains('collapsed')); });
    window.addEventListener('we:tasting-updated', function () { setMemoryCollapsed(false); renderMemory(); });
    window.addEventListener('storage', function (event) { if (event.key === PersistentTasting.storageKey) renderMemory(); });
    let rememberedCollapsed = false;
    try { rememberedCollapsed = window.localStorage.getItem(PersistentTasting.stateKey) === 'true'; } catch (error) { /* ignore */ }
    setMemoryCollapsed(rememberedCollapsed);
    renderMemory();
  }

  if (isHome) {
    const filterToggle = document.querySelector('.search-filter-toggle');
    const filterPanel = document.querySelector('.filter-panel');
    if (filterToggle && filterPanel) {
      filterToggle.setAttribute('aria-expanded', 'true');
      filterToggle.addEventListener('click', function () {
        const hidden = filterPanel.hidden;
        filterPanel.hidden = !hidden;
        filterToggle.setAttribute('aria-expanded', String(hidden));
      });
    }

    document.querySelectorAll('.port-chips .chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        document.querySelectorAll('.port-chips .chip').forEach(function (item) { item.classList.remove('active'); });
        chip.classList.add('active');
        if (!/^tất cả$/i.test(chip.textContent.trim())) siteToast('Đã chọn: ' + chip.textContent.trim());
      });
    });

    document.querySelectorAll('.filter-xemthem').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        siteToast('Danh sách đầy đủ sẽ hiển thị trong Portfolio Explorer.');
      });
    });

    const searchButton = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');
    if (searchButton && searchInput) {
      const runSearch = function () {
        const query = searchInput.value.trim();
        if (!query) {
          siteToast('Nhập tên chai, giống nho, nhà vang hoặc vùng trồng.');
          return;
        }
        window.location.href = 'portfolio.html?q=' + encodeURIComponent(query);
      };
      searchButton.addEventListener('click', runSearch);
      searchInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') runSearch();
      });
    }

    document.querySelectorAll('.wine-cta-main').forEach(function (button) {
      button.addEventListener('click', function () {
        const card = button.closest('.wine-card');
        const name = card && card.querySelector('.wine-name');
        const origin = card && card.querySelector('.wine-origin');
        const wineName = name ? name.textContent.trim().replace(/\s+/g, ' ') : 'Wine selection';
        PersistentTasting.add({ name: wineName, origin: origin ? origin.textContent.trim() : 'Wine Embassy selection' });
        button.textContent = '✓ Đã chọn tasting';
        siteToast('Đã lưu ' + wineName + ' vào Tasting list.');
      });
    });

    document.querySelectorAll('.persona-cta-main').forEach(function (button) {
      button.addEventListener('click', function () {
        window.location.href = 'services.html#consultation-form';
      });
    });

    const newsletter = document.querySelector('.foot-newsletter');
    if (newsletter) {
      const email = newsletter.querySelector('input[type="email"]');
      const submit = newsletter.querySelector('button');
      if (email && submit) {
        submit.addEventListener('click', function () {
          if (!email.value.trim() || !email.checkValidity()) {
            siteToast('Vui lòng nhập email công việc hợp lệ.');
            email.focus();
            return;
          }
          siteToast('Đăng ký thành công — hẹn gặp bạn trong bản tin tiếp theo.');
          email.value = '';
        });
      }
    }
  }

  if (path === 'portfolio.html') {
    const normalizeText = function (value) {
      return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd');
    };
    const escapeHtml = function (value) {
      return String(value || '').replace(/[&<>"']/g, function (char) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char];
      });
    };

    const filterData = [
      { group: 'type', title: 'Loại rượu', hint: 'Chọn một hoặc nhiều loại', options: ['Vang đỏ', 'Vang trắng', 'Vang hồng', 'Vang sủi', 'Champagne', 'Vang ngọt / tráng miệng', 'Vang cường hóa'] },
      { group: 'country', title: 'Quốc gia', hint: 'Xuất xứ sản phẩm', searchable: true, options: ['Pháp', 'Ý', 'Tây Ban Nha', 'Bồ Đào Nha', 'Chile', 'Argentina', 'New Zealand', 'Áo', 'Hungary', 'Đức', 'Úc', 'Nam Phi'] },
      { group: 'region', title: 'Vùng trồng / Appellation', hint: 'Region, appellation hoặc sub-region', searchable: true, collapsed: true, options: ['Bordeaux', 'Bourgogne', 'Champagne', 'Rhône', 'Languedoc', 'Puglia', 'Veneto', 'Piemonte', 'Rioja', 'Navarra', 'Tokaj', 'Marlborough'] },
      { group: 'grape', title: 'Giống nho', hint: 'Tìm theo varietal hoặc blend', searchable: true, collapsed: true, options: ['Primitivo', 'Negroamaro', 'Susumaniello', 'Chardonnay', 'Sauvignon Blanc', 'Pinot Grigio', 'Pinot Noir', 'Merlot', 'Cabernet Sauvignon', 'Tempranillo', 'Syrah', 'Furmint', 'Arinto', 'Aglianico'] },
      { group: 'winery', title: 'Nhà sản xuất / Winery', hint: 'Nhà vang và thương hiệu', searchable: true, collapsed: true, options: ['Gosset', 'Varvaglione 1921', 'Les Jamelles', 'Enzo Bartoli', 'Grand Tokaj', 'Luis Cañas', 'Pago de Cirsus', 'Casa Silva', 'Botter', 'Thistledown'] },
      { group: 'business', title: 'Mục đích sử dụng B2B', hint: 'Lọc theo bối cảnh kinh doanh', collapsed: true, options: ['By-the-glass', 'Food pairing', 'Fine dining', 'Casual dining', 'Hotel minibar', 'Banquet / Wedding', 'Corporate gift', 'Retail shelf', 'Wine tasting', 'Event volume', 'Limited allocation'] },
      { group: 'segment', title: 'Phân khúc sản phẩm', hint: 'Không hiển thị giá công khai', segment: true, collapsed: true, options: ['Entry', 'Accessible Premium', 'Premium', 'Fine Wine', 'Fine & Rare'] },
      { group: 'cert', title: 'Chứng nhận / Điểm số', hint: 'Certification, awards và critics', collapsed: true, options: ['Organic', 'Biodynamic', 'Vegan', 'Sustainable', 'Gold Medal', '90+ Points', 'Old Vines', 'Single Vineyard', 'Limited Vintage'] }
    ];

    const optionMarkup = function (label, segment) {
      const safe = escapeHtml(label);
      if (segment) return '<label class="advanced-segment"><input type="checkbox" data-label="' + safe + '"><span>' + safe + '</span></label>';
      return '<label class="advanced-check"><input type="checkbox" data-label="' + safe + '"><span>' + safe + '</span></label>';
    };
    const sectionMarkup = function (section) {
      const search = section.searchable ? '<label class="advanced-option-search"><span>⌕</span><input type="search" placeholder="Tìm trong danh sách..."></label>' : '';
      return '<section class="advanced-filter-section' + (section.collapsed ? ' collapsed' : '') + '" data-filter-group="' + section.group + '">' +
        '<button class="advanced-filter-heading" type="button"><span><b>' + section.title + '</b><small>' + section.hint + '</small></span><i>⌄</i></button>' +
        '<div class="advanced-filter-content">' + search + '<div class="' + (section.segment ? 'advanced-segments' : 'advanced-options') + '">' + section.options.map(function (item) { return optionMarkup(item, section.segment); }).join('') + '</div></div>' +
      '</section>';
    };

    const overlay = document.createElement('div');
    overlay.className = 'advanced-filter-overlay';
    overlay.id = 'filterOverlay';
    const drawer = document.createElement('aside');
    drawer.className = 'advanced-filter-drawer';
    drawer.id = 'filterDrawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('aria-label', 'Bộ lọc nâng cao');
    drawer.innerHTML = '<div class="advanced-drawer-header"><div><span>Wine Portfolio</span><h2>Lọc nâng cao</h2><p>Thu hẹp danh mục theo thông tin rượu và nhu cầu kinh doanh. Bộ lọc không hiển thị giá chai công khai.</p></div><button id="closeFilter" type="button" aria-label="Đóng">×</button></div>' +
      '<div class="advanced-drawer-body">' + filterData.map(sectionMarkup).join('') + '</div>' +
      '<div class="advanced-drawer-footer"><button id="clearFilters" type="button">Xóa bộ lọc</button><button id="applyFilters" type="button">Áp dụng bộ lọc</button></div>';
    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    const openFilter = document.getElementById('openFilter');
    const closeFilter = document.getElementById('closeFilter');
    const clearFilters = document.getElementById('clearFilters');
    const applyFilters = document.getElementById('applyFilters');
    const filterCount = document.getElementById('filterCount');
    const allChecks = Array.from(drawer.querySelectorAll('input[type="checkbox"]'));
    const wineCards = Array.from(document.querySelectorAll('.wine-grid .wine-card'));
    const searchInput = document.querySelector('.listing .search-input');
    const searchButton = document.querySelector('.listing .search-btn');
    const toolbar = document.querySelector('.listing-toolbar');
    const activeSummary = document.createElement('div');
    activeSummary.className = 'advanced-active-summary';
    activeSummary.id = 'activeSummary';
    if (toolbar) toolbar.parentNode.insertBefore(activeSummary, toolbar);

    const keywordMap = {
      'phap': ['france'], 'y': ['italy'], 'tay ban nha': ['spain'], 'bo dao nha': ['portugal'], 'ao': ['austria'], 'duc': ['germany'], 'uc': ['australia'], 'nam phi': ['south africa'],
      'vang trang': ['white-wine'], 'vang hong': ['rose-wine'], 'vang sui': ['sparkling-wine'], 'champagne': ['champagne', 'sparkling-wine'], 'vang do': ['red-wine'],
      'banquet / wedding': ['banquet', 'event'], 'gold medal': ['gold'], '90+ points': ['badge-90', '92pt', '94pt', '95', '96'], 'limited vintage': ['limited']
    };
    const keywordsFor = function (label) {
      const key = normalizeText(label);
      return (keywordMap[key] || [key]).map(normalizeText);
    };
    const cardHaystack = function (card) {
      const visual = card.querySelector('.wine-img');
      let type = 'red-wine';
      if (visual && visual.classList.contains('white-wine')) type = 'white-wine';
      if (visual && visual.classList.contains('rose-wine')) type = 'rose-wine';
      if (visual && (visual.classList.contains('sparkling-wine') || visual.classList.contains('champagne-wine'))) type = 'sparkling-wine';
      return normalizeText(card.textContent + ' ' + card.className + ' ' + (visual ? visual.className : '') + ' ' + type);
    };
    const selectedByGroup = function () {
      const groups = {};
      allChecks.filter(function (check) { return check.checked; }).forEach(function (check) {
        const group = check.closest('[data-filter-group]').dataset.filterGroup;
        if (!groups[group]) groups[group] = [];
        groups[group].push(check.dataset.label);
      });
      return groups;
    };
    const applyCatalog = function () {
      const groups = selectedByGroup();
      const query = normalizeText(searchInput ? searchInput.value.trim() : '');
      let shown = 0;
      wineCards.forEach(function (card) {
        const haystack = cardHaystack(card);
        const matchesText = !query || haystack.includes(query);
        const matchesFilters = Object.keys(groups).every(function (group) {
          return groups[group].some(function (label) { return keywordsFor(label).some(function (term) { return haystack.includes(term); }); });
        });
        const visible = matchesText && matchesFilters;
        card.hidden = !visible;
        if (visible) shown += 1;
      });
      const countNode = document.querySelector('.listing-count b');
      if (countNode) countNode.textContent = String(shown);
      return shown;
    };
    const setDrawer = function (open) {
      drawer.classList.toggle('open', open);
      overlay.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if (openFilter) openFilter.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('filter-open', open);
    };
    const updateFilterUi = function () {
      const selected = allChecks.filter(function (check) { return check.checked; });
      if (filterCount) {
        filterCount.textContent = String(selected.length);
        filterCount.classList.toggle('show', selected.length > 0);
      }
      if (openFilter) openFilter.classList.toggle('active', selected.length > 0);
      applyFilters.textContent = selected.length ? 'Áp dụng ' + selected.length + ' bộ lọc' : 'Áp dụng bộ lọc';
      activeSummary.innerHTML = selected.map(function (check) { return '<span>' + escapeHtml(check.dataset.label) + '</span>'; }).join('');
      activeSummary.classList.toggle('show', selected.length > 0);
    };
    if (openFilter) openFilter.addEventListener('click', function () { setDrawer(true); });
    closeFilter.addEventListener('click', function () { setDrawer(false); });
    overlay.addEventListener('click', function () { setDrawer(false); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') setDrawer(false); });
    drawer.querySelectorAll('.advanced-filter-heading').forEach(function (heading) {
      heading.addEventListener('click', function () { heading.closest('.advanced-filter-section').classList.toggle('collapsed'); });
    });
    drawer.querySelectorAll('.advanced-option-search input').forEach(function (input) {
      input.addEventListener('input', function () {
        const query = normalizeText(input.value);
        input.closest('.advanced-filter-content').querySelectorAll('.advanced-check').forEach(function (option) {
          option.hidden = !normalizeText(option.textContent).includes(query);
        });
      });
    });
    allChecks.forEach(function (check) { check.addEventListener('change', updateFilterUi); });
    clearFilters.addEventListener('click', function () {
      allChecks.forEach(function (check) { check.checked = false; });
      drawer.querySelectorAll('.advanced-option-search input').forEach(function (input) { input.value = ''; input.dispatchEvent(new Event('input')); });
      updateFilterUi();
      applyCatalog();
    });
    applyFilters.addEventListener('click', function () {
      const shown = applyCatalog();
      updateFilterUi();
      setDrawer(false);
      siteToast('Đã áp dụng bộ lọc · ' + shown + ' SKU phù hợp');
    });
    if (searchInput) searchInput.addEventListener('input', applyCatalog);
    if (searchButton) searchButton.addEventListener('click', applyCatalog);

    const query = new URLSearchParams(window.location.search).get('q');
    if (query && searchInput) {
      searchInput.value = query;
      applyCatalog();
    }
    updateFilterUi();

    const tastingDrawer = document.getElementById('rfqDrawer');
    const tastingToggle = document.getElementById('rfqToggle');
    const tastingBody = tastingDrawer && tastingDrawer.querySelector('.rfq-body');
    const tastingCount = document.getElementById('rfqCount');
    const cardInfo = function (card) {
      const name = card.querySelector('.wine-name');
      const origin = card.querySelector('.wine-origin');
      const cleanName = name ? name.textContent.trim().replace(/\s+/g, ' ') : 'Wine selection';
      return { id: normalizeText(cleanName).replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), name: cleanName, origin: origin ? origin.textContent.trim() : 'Wine Embassy selection' };
    };
    let tastingSelection = [];
    try { tastingSelection = JSON.parse(window.localStorage.getItem('we_tasting_selection') || '[]'); } catch (error) { tastingSelection = []; }
    if (!Array.isArray(tastingSelection) || !tastingSelection.length) {
      tastingSelection = Array.from(document.querySelectorAll('.wine-card .wine-cta-alt.added')).map(function (button) { return cardInfo(button.closest('.wine-card')); });
    }
    const saveTasting = function () {
      try { window.localStorage.setItem('we_tasting_selection', JSON.stringify(tastingSelection)); } catch (error) { /* storage can be unavailable in previews */ }
    };
    const syncTastingButtons = function () {
      document.querySelectorAll('.wine-card .wine-cta-alt').forEach(function (button) {
        const info = cardInfo(button.closest('.wine-card'));
        const selected = tastingSelection.some(function (item) { return item.id === info.id; });
        button.classList.toggle('added', selected);
        button.textContent = selected ? '✓' : '+';
        button.title = selected ? 'Đã thêm vào tasting list' : 'Thêm vào tasting list';
      });
    };
    const renderTasting = function () {
      if (!tastingBody) return;
      const items = tastingSelection.length ? tastingSelection.map(function (item, index) {
        return '<div class="rfq-item"><div class="rfq-item-img' + (index % 2 ? ' white' : '') + '"></div><div><div class="rfq-item-name">' + escapeHtml(item.name) + '</div><div class="rfq-item-meta">' + escapeHtml(item.origin) + '</div></div><button class="rfq-item-remove" type="button" data-id="' + escapeHtml(item.id) + '" title="Xóa">×</button></div>';
      }).join('') : '<div class="rfq-empty">Chọn các chai bạn muốn tasting.<br>Wine Embassy sẽ chuẩn bị một lịch thử riêng.</div>';
      tastingBody.innerHTML = items + '<button class="rfq-cta" type="button">Đặt lịch tasting <span>→</span></button><button class="rfq-secondary" type="button">Continue browsing</button>';
      if (tastingCount) tastingCount.textContent = String(tastingSelection.length);
      tastingBody.querySelectorAll('.rfq-item-remove').forEach(function (button) {
        button.addEventListener('click', function () {
          tastingSelection = tastingSelection.filter(function (item) { return item.id !== button.dataset.id; });
          saveTasting(); syncTastingButtons(); renderTasting();
        });
      });
      tastingBody.querySelector('.rfq-cta').addEventListener('click', function () {
        if (!tastingSelection.length) { siteToast('Hãy chọn ít nhất một chai để đặt lịch tasting.'); return; }
        saveTasting();
        window.location.href = 'services.html#consultation-form';
      });
      tastingBody.querySelector('.rfq-secondary').addEventListener('click', function () {
        tastingDrawer.classList.add('collapsed');
        if (tastingToggle) tastingToggle.textContent = '+';
        try { window.localStorage.setItem(PersistentTasting.stateKey, 'true'); } catch (error) { /* ignore */ }
      });
    };
    if (tastingToggle) tastingToggle.addEventListener('click', function () {
      tastingDrawer.classList.toggle('collapsed');
      tastingToggle.textContent = tastingDrawer.classList.contains('collapsed') ? '+' : '−';
    });
    document.querySelectorAll('.wine-card .wine-cta-alt').forEach(function (button) {
      button.addEventListener('click', function (event) {
        event.stopPropagation();
        const info = cardInfo(button.closest('.wine-card'));
        const exists = tastingSelection.some(function (item) { return item.id === info.id; });
        tastingSelection = exists ? tastingSelection.filter(function (item) { return item.id !== info.id; }) : tastingSelection.concat(info);
        saveTasting(); syncTastingButtons(); renderTasting();
      tastingDrawer.classList.remove('collapsed');
      tastingToggle.textContent = '−';
      try { window.localStorage.setItem(PersistentTasting.stateKey, 'false'); } catch (error) { /* ignore */ }
      });
    });
    document.querySelectorAll('.wine-card .wine-cta-main').forEach(function (button) {
      button.addEventListener('click', function () { document.getElementById('detail').scrollIntoView({ behavior: 'smooth' }); });
    });
    const detailAdd = document.querySelector('.tasting-detail-add');
    if (detailAdd && wineCards[0]) detailAdd.addEventListener('click', function () {
      const info = cardInfo(wineCards[0]);
      if (!tastingSelection.some(function (item) { return item.id === info.id; })) tastingSelection.push(info);
      saveTasting(); syncTastingButtons(); renderTasting();
      tastingDrawer.classList.remove('collapsed'); tastingToggle.textContent = '−';
    });
    saveTasting();
    syncTastingButtons();
    renderTasting();
  }

  if (path === 'services.html') {
    try {
      const tasting = JSON.parse(window.localStorage.getItem('we_tasting_selection') || '[]');
      const note = document.querySelector('#consultation-form textarea');
      if (note && Array.isArray(tasting) && tasting.length) note.value = 'Tôi muốn đặt lịch tasting cho: ' + tasting.map(function (item) { return item.name; }).join(', ') + '.';
    } catch (error) { /* ignore unavailable storage */ }
  }
})();
