const ICONS = {
  play: 'https://shared-assets.lumaris.fr.eu.org/icons/play.svg',
  home: 'https://shared-assets.lumaris.fr.eu.org/icons/home.svg',
  grid: 'https://shared-assets.lumaris.fr.eu.org/icons/grid.svg',
  sparkles: 'https://shared-assets.lumaris.fr.eu.org/icons/sparkles.svg',
  all: 'https://shared-assets.lumaris.fr.eu.org/icons/all.svg',
  web: 'https://shared-assets.lumaris.fr.eu.org/icons/web.svg',
  files: 'https://shared-assets.lumaris.fr.eu.org/icons/database.svg',
  tools: 'https://shared-assets.lumaris.fr.eu.org/icons/wrench.svg',
  settings: 'https://shared-assets.lumaris.fr.eu.org/icons/settings.svg',
  refresh: 'https://shared-assets.lumaris.fr.eu.org/icons/refresh.svg',
  logout: 'https://shared-assets.lumaris.fr.eu.org/icons/logout.svg',
  more: 'https://shared-assets.lumaris.fr.eu.org/icons/more.svg',
  route: 'https://shared-assets.lumaris.fr.eu.org/icons/route.svg',
  team: 'https://shared-assets.lumaris.fr.eu.org/icons/team.svg',
  shield: 'https://shared-assets.lumaris.fr.eu.org/icons/shield.svg',
  user: 'https://shared-assets.lumaris.fr.eu.org/icons/user.svg',
  notes: 'https://shared-assets.lumaris.fr.eu.org/icons/notes.svg',
  calendar: 'https://shared-assets.lumaris.fr.eu.org/icons/calendar.svg',
  luma: 'https://shared-assets.lumaris.fr.eu.org/icons/luma.svg',
};

const NAVBAR_STYLE = `
  :host { position: fixed; inset: 10px 14px auto; z-index: 1200; display: block; box-sizing: border-box; color: #edf5f2; pointer-events: none; }
  .bar { position: relative; min-height: 42px; padding: 6px 12px; overflow: hidden; border: 1px solid rgba(255, 255, 255, .09); border-radius: 24px; corner-shape: squircle; background: rgba(13, 17, 32, .95); pointer-events: auto; }
  .inner { position: relative; z-index: 1; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 8px; }
  .brand, .feature, .quick, .cta { display: inline-flex; align-items: center; border: 1px solid transparent; border-radius: 999px; background: transparent; color: inherit; cursor: pointer; text-decoration: none; transition: transform 180ms ease, color 180ms ease, background 180ms ease; }
  .brand { grid-column: 1; padding: 4px 0; }
  .brand-icon-wrap { display: inline-grid; place-items: center; width: 60px; height: 44px; overflow: hidden; border-radius: 999px; }
  .brand-icon { width: 52px; height: 44px; object-fit: contain; border-radius: 999px; }
  .center { grid-column: 2; min-width: 0; overflow: hidden; }
  .center-scroll { overflow-x: auto; scrollbar-width: none; }
  .center-scroll::-webkit-scrollbar { display: none; }
  .feature-list { display: flex; gap: 8px; width: max-content; }
  .feature { position: relative; z-index: 1; gap: 10px; padding: 8px 12px; color: rgba(237, 245, 242, .82); white-space: nowrap; }
  .feature[data-active="true"] { color: #a3e0f0; }
  .feature-icon, .action-icon { display: inline-grid; place-items: center; flex: 0 0 auto; width: 32px; height: 32px; overflow: hidden; border-radius: 999px; }
  .action-icon-sm { width: 20px; height: 20px; }
  .action-icon-sm svg { width: 16px !important; height: 16px !important; }
  .feature-icon svg, .action-icon svg { width: 20px; height: 20px; stroke: currentColor; }
  .feature-label, .cta { font-size: .85rem; }
  .right { grid-column: 3; display: flex; align-items: center; gap: 8px; justify-content: flex-end; min-width: 42px; }
  .quick { justify-content: center; padding: 8px 10px; color: rgba(237, 245, 242, .82); }
  .cta { gap: 5px; padding: 9px 16px; background: #a3e0f0; color: #071123; font-weight: 660; white-space: nowrap; }
  .cta .action-icon { color: inherit; }
  @media (min-width: 881px) { .cta .action-icon-sm { display: none; } }
  .brand:hover, .feature:hover, .quick:hover, .cta:hover { color: #f4fbf8; background: rgba(255, 255, 255, .05); }
  .cta:hover { color: #071123; background: #d3f1f9; }
  .brand:active, .feature:active, .quick:active, .cta:active { transform: translateY(1px); }
  .nav-indicator { position: absolute; top: 0; left: 0; z-index: 0; width: 0; height: 0; border-radius: 999px; background: rgba(163, 224, 240, .13); opacity: 0; pointer-events: none; transform: translate3d(0, 0, 0); transition: transform 360ms cubic-bezier(.22, 1, .36, 1), width 360ms cubic-bezier(.22, 1, .36, 1), height 360ms cubic-bezier(.22, 1, .36, 1), opacity 180ms ease; }
  .nav-indicator[data-hovering="true"], .nav-indicator[data-hovering="false"] { opacity: 1; }
  @media (max-aspect-ratio: 3/5) { .bar { min-height: 38px; padding: 5px 10px; } .brand-icon-wrap { width: 50px; height: 36px; } .brand-icon { width: 44px; height: 36px; } .feature-icon, .action-icon { width: 28px; height: 28px; } .feature-icon svg, .action-icon svg { width: 17px; height: 17px; } .feature-label, .cta { font-size: .78rem; } .feature { gap: 8px; padding: 7px 10px; } .cta { padding: 8px 13px; } }
  .more { display: none; }
  :is(a,button):focus-visible { outline: 2px solid #a3e0f0; outline-offset: -2px; }
  .cta:focus-visible { outline-color: #071123; outline-offset: -4px; }
  @media (max-width: 880px) {
    :host { inset: 8px 10px auto; }
    .bar { padding: 6px; border-radius: 20px; overflow: visible; background: #0d1120; }
    .feature-label { display: none; }
    .feature[data-route="luma"] { gap: 5px; padding-right: 7px; padding-left: 7px; }
    .feature[data-route="luma"] .feature-label { display: inline; font-size: .8rem; }
    .feature, .quick { padding: 5px; justify-content: center; min-width: 42px; min-height: 42px; box-sizing: border-box; }
    .feature-list { gap: 4px; }
    .brand-icon-wrap { width: 42px; height: 34px; }
    .brand-icon { width: 38px; height: 34px; }
    .more { display: inline-flex; grid-column: 3; }
    .more + .right { display: none; position: absolute; top: calc(100% + 15px); right: 0;
      flex-direction: column; align-items: stretch; gap: 2px; padding: 6px; background: #1a2036;
      border: 1px solid rgba(255,255,255,.1); border-radius: 18px; box-shadow: 0 16px 42px #05081d66; }
    .more[aria-expanded=true] + .right { display: flex; }
    .right .quick { justify-content: start; gap: 8px; padding: 6px 16px 6px 8px; font: inherit; font-size: 15px; }
    .right .quick::after { content: attr(aria-label); }
  }
  .mobile-link { display:none }
  /* Tabs that do not fit are moved to the menu by fitNav(). */
  .feature[hidden] { display:none }
  .bar.tight .feature-label { display:none }
  .bar.tight .feature { padding:8px }
  @media (max-width:430px) {
    :host([site="parents"]) .feature { padding:5px }
    :host([site="parents"]) .feature .feature-label { display:none }
  }
  @media (min-width:881px) and (max-width:1260px) {
    :host([site="main-website"]) .feature { gap:3px; padding:7px 6px }
    :host([site="main-website"]) .feature-list { gap:2px }
  }
  @media (min-width:881px) and (max-width:1100px) {
    :host([site="main-website"]) .feature-label { display:none }
    :host([site="main-website"]) .feature { padding:8px 12px }
  }
  @media (max-width:880px) {
    :host([site="main-website"]) .feature:nth-child(n+4):not([data-route="luma"]) { display:none }
    .more + .right { width:max-content; max-width:calc(100vw - 36px); max-height:calc(100dvh - 96px); overflow:auto; overscroll-behavior:contain }
    .right > * { flex-shrink:0; overflow-wrap:anywhere; white-space:normal }
    .right .extra-link.last-extra { margin-bottom:4px; box-shadow:0 1px 0 rgba(255,255,255,.1); border-radius:14px 14px 0 0 }
    :host([site="main-website"]) .right .mobile-link { display:flex }
    :host([site="main-website"]) .right a[aria-current] { background:#a3e0f023; color:#a3e0f0 }
    :host([site="main-website"]) .right .cta { padding:10px 12px; font-size:15px; gap:13px }
  }
  @media (max-width:290px) {
    :host { inset:6px 4px auto }
    .inner, .feature-list { gap:2px }
    .feature, .more { min-width:36px; padding:2px }
    .brand-icon-wrap, .brand-icon { width:32px }
  }
  @media (max-height:540px) {
    :host([site="main-website"]) { top:4px }
    :host([site="main-website"]) .bar { padding-block:2px }
    :host([site="main-website"]) .brand { padding:0 }
  }
  /* Laptops: give the height back to the page. */
  @media (min-width:881px) and (max-height:920px) {
    :host { top:6px }
    .bar { min-height:34px; padding:2px 10px; border-radius:18px }
    .brand { padding:0 }
    .brand-icon-wrap { width:48px; height:34px }
    .brand-icon { width:42px; height:32px }
    .feature-icon, .action-icon { width:24px; height:24px }
    .feature-icon svg, .action-icon svg { width:17px; height:17px }
    .feature, :host([site="main-website"]) .feature { padding-block:4px }
    .quick { padding:4px 8px }
    .cta { padding:6px 14px }
  }
  @media (min-width:881px) and (max-height:760px) {
    :host { top:4px }
    .bar { min-height:30px; padding:1px 8px; border-radius:16px }
    .brand-icon-wrap { width:42px; height:28px }
    .brand-icon { width:36px; height:26px }
    .feature-icon, .action-icon { width:20px; height:20px }
    .feature-icon svg, .action-icon svg { width:15px; height:15px }
    .feature, :host([site="main-website"]) .feature { gap:6px; padding-block:2px }
    .quick { padding:2px 6px }
    .cta { padding:4px 12px; font-size:.8rem }
  }
  @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
`;

function accountBase() {
  return window.__ACCOUNT_BASE_PATH__ || '';
}

function appHref(path) {
  return `${accountBase()}${path}`;
}

const APP_NAVBAR_SETTING = 'site.navbar.order';
const APP_NAV_ITEMS = [
  ['workspace', 'Workspace', '/pages/workspace', 'grid'],
  ['all', 'Tout', '/pages/all', 'all'],
  ['home', 'Accueil', '/pages/home', 'home'],
  ['luma', 'Luma', '/pages/luma', 'luma'],
  ['ai', 'Intelligence', '/pages/ai', 'sparkles'],
  ['files', 'Fichiers', '/pages/files', 'files'],
  ['tools', 'Outils', '/pages/tools', 'tools'],
  ['websites', 'Websites', '/pages/websites', 'web'],
];
const REQUIRED_APP_NAV_ITEMS = ['workspace', 'all'];
const DEFAULT_APP_NAV_ORDER = ['workspace', 'all', 'luma'];
const APP_NAV_ITEMS_BY_ID = new Map(APP_NAV_ITEMS.map((item) => [item[0], item]));

function normalizedAppNavOrder(order) {
  const requested = Array.isArray(order) ? order : DEFAULT_APP_NAV_ORDER;
  const ids = [...new Set(requested.filter((id) => typeof id === 'string' && APP_NAV_ITEMS_BY_ID.has(id)))];
  for (const required of REQUIRED_APP_NAV_ITEMS) {
    if (!ids.includes(required)) ids.push(required);
  }
  return ids;
}

function appNavItems(order) {
  return normalizedAppNavOrder(order).map((id) => {
    const [slug, label, path, icon] = APP_NAV_ITEMS_BY_ID.get(id);
    return [slug, label, appHref(path), icon];
  });
}

function cachedAppNavOrder() {
  try {
    const key = `lumaris-navbar:${window.location.origin}${accountBase()}`;
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return Array.isArray(value) ? normalizedAppNavOrder(value) : DEFAULT_APP_NAV_ORDER;
  } catch { return DEFAULT_APP_NAV_ORDER; }
}

function cacheAppNavOrder(order) {
  try {
    const key = `lumaris-navbar:${window.location.origin}${accountBase()}`;
    localStorage.setItem(key, JSON.stringify(normalizedAppNavOrder(order)));
  } catch { /* private browsing */ }
}

function navbar(site) {
  const isApp = site === 'client-worker';
  if (isApp) {
    return {
      items: appNavItems(cachedAppNavOrder()),
      action: 'app',
    };
  }
  if (site === 'parents') {
    return {
      items: [
        ['home', 'Accueil', '#home', 'home'],
        ['timetable', 'Planning', '#timetable', 'calendar'],
        ['notes', 'Notes', '#notes', 'notes'],
        ['luma', 'Luma', '#luma', 'luma'],
        ['possibilites', 'Ce qu’ils peuvent faire', '#possibilites', 'grid'],
      ],
      action: 'parents',
    };
  }
  if (site === 'main-website') {
    return {
      items: [
        ['home', 'Accueil', '/', 'home'],
        ['demo', 'Démo', '/demo', 'play'],
        ['guide', 'Guide', '/how-it-works', 'grid'],
        ['luma', 'Luma', '/luma', 'luma'],
        ['lumaquiz', 'LumaQuiz', '/lumaquiz', 'sparkles'],
        ['pro', 'Lumaris Pro', '/pro', 'sparkles'],
        ['about-us', 'À propos', '/about-us', 'team'],
        ['security', 'Sécurité', '/security', 'shield'],
      ],
      action: 'site',
    };
  }
  return {
    items: [
      ['top', 'Accueil', '#top', 'home'],
      ['platform', 'Plateforme', '#platform', 'grid'],
      ['intelligence', 'Intelligence', '#intelligence', 'sparkles'],
      ['workspace', 'Workspace', '#workspace', 'files'],
      ['focus', 'Focus', '#focus', 'tools'],
    ],
    action: 'landing',
  };
}

function templateFor(config) {
  const items = config.items.map(([slug, label, href, icon]) => `
    <a class="feature" data-route="${slug}" title="${label}" aria-label="${label}" href="${href}">
      <span class="feature-icon" data-icon="${ICONS[icon]}"></span><span class="feature-label">${label}</span>
    </a>`).join('');
  const mobileLinks = config.action === 'site' ? config.items.slice(3).map(([slug, label, href, icon]) => `
    <a class="quick mobile-link" data-mobile-route="${slug}" aria-label="${label}" href="${href}">
      <span class="action-icon" data-icon="${ICONS[icon]}"></span>
    </a>`).join('') : '';
  const action = config.action === 'app'
     ? `<button class="quick" data-action="refresh" aria-label="Actualiser la page"><span class="action-icon" data-icon="${ICONS.refresh}"></span></button>
       <a class="quick" href="${appHref('/pages/account')}" data-route="account" aria-label="Ouvrir le compte"><span class="action-icon" data-icon="${ICONS.user}"></span></a>
       <a class="quick" href="${appHref('/pages/settings')}" data-route="settings" aria-label="Ouvrir les paramètres"><span class="action-icon" data-icon="${ICONS.settings}"></span></a>
       <button class="quick" data-action="logout" aria-label="Se déconnecter"><span class="action-icon" data-icon="${ICONS.logout}"></span></button>`
    : config.action === 'parents'
     ? `<button class="quick" data-action="refresh" aria-label="Actualiser la page"><span class="action-icon" data-icon="${ICONS.refresh}"></span></button>
       <button class="quick" data-action="logout" aria-label="Se déconnecter"><span class="action-icon" data-icon="${ICONS.logout}"></span></button>`
    : config.action === 'site'
      ? `${mobileLinks}<a class="cta" href="/sign-in" data-route="sign-in"><span class="action-icon action-icon-sm" data-icon="${ICONS.user}"></span><span>Se connecter</span></a>`
      : '<a class="cta" href="#platform">Explorer <span aria-hidden="true">↗</span></a>';
  const brandHref = config.action === 'app' ? appHref('/pages/home') : config.action === 'parents' ? '#home' : config.action === 'site' ? '/' : '#top';
  return `<div class="bar"><div class="inner">
    <a class="brand" href="${brandHref}" aria-label="Lumaris, accueil"><span class="brand-icon-wrap"><img class="brand-icon" src="https://shared-assets.lumaris.fr.eu.org/logo/logo.png" alt="Lumaris"></span></a>
    <div class="center" role="navigation" aria-label="Navigation principale"><div class="center-scroll" tabindex="0"><div class="feature-list">${items}</div></div></div>
    ${['app','parents','site'].includes(config.action) ? `<button class="quick more" aria-label="${config.action === 'site' ? 'Menu du site' : config.action === 'parents' ? 'Menu parents' : 'Menu du compte'}" aria-expanded="false" aria-controls="actions"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>` : ''}
    <div class="right" id="actions">${action}</div>
  </div><span class="nav-indicator" data-hovering="false" aria-hidden="true"></span></div>`;
}

class SiteNavbar extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const config = navbar(this.getAttribute('site'));
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${NAVBAR_STYLE}</style>${templateFor(config)}`;
    this.loadIcons();
    this.setupIndicator();
    const menu = this.shadowRoot.querySelector('.more');
    if (menu) {
      const close = () => menu.setAttribute('aria-expanded', 'false');
      if (config.action === 'site') {
        document.addEventListener('pointerdown', event => {
          if (!event.composedPath().includes(this)) close();
        });
        window.addEventListener('pageshow', close);
      }
      menu.addEventListener('click', () => {
        menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
      });
      this.shadowRoot.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
          close();
          menu.focus();
        }
      });
      this.shadowRoot.addEventListener('focusout', event => {
        if (!this.shadowRoot.contains(event.relatedTarget)) close();
      });
      this.shadowRoot.addEventListener('click', event => {
        if (!menu.contains(event.target)) close();
      });
    }
    const dispatch = (name, detail) => {
      window.dispatchEvent(new CustomEvent(name, { detail }));
      document.dispatchEvent(new CustomEvent(name, { detail }));
    };
    this.shadowRoot.querySelector('[data-action="refresh"]')?.addEventListener('click', () => {
      const pending = [];
      const detail = {
        current: window.location.pathname.split('/').filter(Boolean).pop() || 'home',
        waitUntil: (promise) => { if (promise) pending.push(Promise.resolve(promise)); },
      };
      dispatch('site-navbar:refresh', detail);
      if (pending.length === 0) {
        // No page-specific refresh handler registered — fall back to reload.
        window.location.reload();
        return;
      }
      Promise.allSettled(pending).then(() => dispatch('site-navbar:refresh-done', detail));
    });
    this.shadowRoot.querySelector('[data-action="logout"]')?.addEventListener('click', () => {
      dispatch('site-navbar:logout', {});
    });
    if (config.action === 'app') {
      this._onNavbarOrderUpdate = (event) => this.applyAppNavOrder(event.detail?.order);
      window.addEventListener('lumaris:navbar-order-updated', this._onNavbarOrderUpdate);
      this.loadAppNavOrder();
    }
  }

  disconnectedCallback() {
    if (this._onNavbarOrderUpdate) window.removeEventListener('lumaris:navbar-order-updated', this._onNavbarOrderUpdate);
  }

  applyAppNavOrder(order) {
    const list = this.shadowRoot?.querySelector('.feature-list');
    if (!list) return;
    list.innerHTML = appNavItems(order).map(([slug, label, href, icon]) => `
      <a class="feature" data-route="${slug}" title="${label}" aria-label="${label}" href="${href}">
        <span class="feature-icon" data-icon="${ICONS[icon]}"></span><span class="feature-label">${label}</span>
      </a>`).join('');
    this.loadIcons();
    this.refreshNavIndicator?.();
  }

  // Signed-in navbars can hold up to eight tabs. Instead of a strip that
  // scrolls out of sight, a phone shows the tabs that fit (the current one
  // always does) and the menu button lists the others.
  fitNav() {
    if (!['client-worker', 'parents'].includes(this.getAttribute('site'))) return;
    const root = this.shadowRoot;
    const bar = root.querySelector('.bar');
    const center = root.querySelector('.center');
    const list = root.querySelector('.feature-list');
    const actions = root.querySelector('#actions');
    const tabs = [...list.querySelectorAll('.feature')];
    bar.classList.remove('tight');
    actions.querySelectorAll('.extra-link').forEach(link => link.remove());
    tabs.forEach(tab => { tab.hidden = false; });
    const available = center.clientWidth;
    if (!available) return;
    if (!window.matchMedia('(max-width: 880px)').matches) {
      if (list.offsetWidth > available + 1) bar.classList.add('tight');
      return;
    }
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const widths = tabs.map(tab => tab.offsetWidth);
    if (widths.reduce((sum, width) => sum + width + gap, -gap) <= available) return;
    const current = tabs.findIndex(tab => tab.getAttribute('aria-current') === 'page');
    let used = current >= 0 ? widths[current] + gap : 0;
    const extras = [];
    tabs.forEach((tab, index) => {
      if (index === current) return;
      if (!extras.length && used + widths[index] <= available) { used += widths[index] + gap; return; }
      extras.push(tab);
    });
    const fragment = document.createDocumentFragment();
    extras.forEach((tab, index) => {
      tab.hidden = true;
      const link = document.createElement('a');
      link.className = `quick extra-link${index === extras.length - 1 ? ' last-extra' : ''}`;
      link.href = tab.getAttribute('href');
      link.setAttribute('aria-label', tab.getAttribute('aria-label'));
      const icon = document.createElement('span');
      icon.className = 'action-icon';
      icon.dataset.icon = tab.querySelector('.feature-icon').dataset.icon;
      link.append(icon);
      fragment.append(link);
    });
    actions.prepend(fragment);
    this.loadIcons();
  }

  async loadAppNavOrder() {
    try {
      const { authedFetch } = await import('/lib/auth.js');
      const response = await authedFetch('/api/settings/workspace', { method: 'GET' });
      const payload = await response.json().catch(() => ({}));
      const data = payload?.resp ?? payload;
      if (!response.ok || data?.error) return;
      const order = data?.prefs?.[APP_NAVBAR_SETTING]?.value;
      if (!Array.isArray(order)) return;
      const normalized = normalizedAppNavOrder(order);
      cacheAppNavOrder(normalized);
      this.applyAppNavOrder(normalized);
    } catch { /* Cached/default order remains available if settings are offline. */ }
  }

  async loadIcons() {
    const icons = [...this.shadowRoot.querySelectorAll('[data-icon]')].filter((icon) => !icon.hasChildNodes());
    await Promise.all([...icons].map(async (icon) => {
      try {
        // Public builds can embed this component's SVGs for offline rendering.
        if (typeof LUMARIS_NAV_ICONS !== 'undefined') {
          icon.innerHTML = LUMARIS_NAV_ICONS[icon.dataset.icon];
          return;
        }
        const response = await fetch(icon.dataset.icon);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        icon.innerHTML = await response.text();
      } catch (error) {
        try {
          console.error(JSON.stringify({ w: "web", lvl: "error", ev: "navbar.icon_failed", icon: icon.dataset.icon, error: String(error?.message || error) }));
        } catch { /* noop */ }
      }
    }));
  }

  setupIndicator() {
    const root = this.shadowRoot;
    const bar = root.querySelector('.bar');
    const indicator = root.querySelector('.nav-indicator');
    const links = () => [...root.querySelectorAll('[data-route]')];
    const isPublic = this.getAttribute('site') === 'main-website';
    const move = (link, hovering) => {
      if (!link) return;
      // Target hidden (e.g. quick actions collapsed under ".more" on mobile)
      // -> park the bubble on the menu button when it is visible.
      if (!link.getClientRects().length) {
        const menu = root.querySelector('.more');
        if (menu?.getClientRects().length) link = menu;
      }
      if (!link?.getClientRects().length) return;
      const barRect = bar.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      indicator.dataset.hovering = String(hovering);
      indicator.style.width = `${linkRect.width}px`;
      indicator.style.height = `${linkRect.height}px`;
      indicator.style.transform = `translate3d(${linkRect.left - barRect.left}px, ${linkRect.top - barRect.top}px, 0)`;
    };
    const active = () => {
      const segments = window.location.pathname.split('/').filter(Boolean);
      const pagesIdx = segments.indexOf('pages');
      const page = pagesIdx >= 0 ? segments[pagesIdx + 1] : '';
      let key = page === 'parents' ? (window.location.hash.slice(1) || 'home')
        : page === 'wsx' ? 'workspace' : page || window.location.hash.slice(1);
      if (!key) {
        if (pagesIdx >= 0 && segments[pagesIdx + 1]) {
          key = segments[pagesIdx + 1];
        } else if (segments[0] === 'account' && segments.length <= 2) {
          key = 'home'; // bare /account/<user>/ serves the home page
        } else {
          key = segments[segments.length - 1] || 'home';
        }
      }
      if (isPublic) {
        key = this.getAttribute('current') || segments[0] || 'home';
        if (key === 'sign-up') key = 'sign-in';
        if (key === 'how-it-works') key = 'guide';
        root.querySelectorAll('[data-mobile-route]').forEach(item => {
          if (item.dataset.mobileRoute === key) item.setAttribute('aria-current','page');
          else item.removeAttribute('aria-current');
        });
      }
      // Page not represented in the navbar -> highlight "Tout" (all) when the
      // app navbar offers it, otherwise fall back to the first item.
      const currentLinks = links();
      const fallback = currentLinks.find((link) => link.dataset.route === 'all') || currentLinks[0];
      const selected = currentLinks.find((link) => link.dataset.route === key) || fallback;
      currentLinks.forEach(link => {
        link.dataset.active = String(link === selected);
        if (link === selected) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      move(selected, false);
    };
    // The current tab must be known before choosing the visible ones, and the
    // bubble placed once they are.
    const layout = () => { active(); this.fitNav(); active(); };
    this.refreshNavIndicator = layout;
    bar.addEventListener('pointerover', (event) => {
      const link = event.target.closest?.('[data-route]');
      if (link && bar.contains(link)) move(link, true);
    });
    bar.addEventListener('focusin', (event) => {
      const link = event.target.closest?.('[data-route]');
      if (link && bar.contains(link)) move(link, true);
    });
    if (isPublic) {
      new MutationObserver(active).observe(this, {attributes:true, attributeFilter:['current']});
      bar.addEventListener('focusout', active);
      document.fonts.ready.then(active);
      new ResizeObserver(active).observe(bar);
    }
    bar.addEventListener('pointerleave', active);
    window.addEventListener('hashchange', layout);
    window.addEventListener('resize', layout);
    requestAnimationFrame(layout);
    if (!isPublic) document.fonts?.ready.then(layout);
  }
}

if (!customElements.get('site-navbar')) customElements.define('site-navbar', SiteNavbar);
