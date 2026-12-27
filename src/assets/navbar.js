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
};

const NAVBAR_STYLE = `
  :host { position: fixed; inset: 10px 14px auto; z-index: 1200; display: block; box-sizing: border-box; color: #edf5f2; pointer-events: none; }
  .bar { position: relative; min-height: 42px; padding: 6px 12px; overflow: hidden; border: 1px solid transparent; border-radius: 24px; corner-shape: squircle; background: rgba(8, 9, 18, .28); box-shadow: 0 10px 40px rgba(0, 0, 0, .18), 0 0 34px rgba(146, 116, 255, .08), inset 0 0 0 1px rgba(255, 255, 255, .04), inset 0 1px 0 rgba(255, 255, 255, .08); backdrop-filter: blur(22px) saturate(1.15); -webkit-backdrop-filter: blur(22px) saturate(1.15); pointer-events: auto; }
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
  .feature[data-active="true"] { color: #f4fbf8; }
  .feature-icon, .action-icon { display: inline-grid; place-items: center; flex: 0 0 auto; width: 32px; height: 32px; overflow: hidden; border-radius: 999px; }
  .action-icon-sm { width: 20px; height: 20px; }
  .action-icon-sm svg { width: 16px !important; height: 16px !important; }
  .feature-icon svg, .action-icon svg { width: 20px; height: 20px; stroke: currentColor; }
  .feature-label, .cta { font-size: .85rem; }
  .right { grid-column: 3; display: flex; align-items: center; gap: 8px; justify-content: flex-end; min-width: 42px; }
  .quick { justify-content: center; padding: 8px 10px; color: rgba(237, 245, 242, .82); }
  .cta { gap: 5px; padding: 6px 7px; color: rgba(237, 245, 242, .9); white-space: nowrap; }
  .cta .action-icon { color: #8cecff; }
  .brand:hover, .feature:hover, .quick:hover, .cta:hover { color: #f4fbf8; background: rgba(255, 255, 255, .05); }
  .brand:active, .feature:active, .quick:active, .cta:active { transform: translateY(1px); }
  .nav-indicator { position: absolute; top: 0; left: 0; z-index: 0; width: 0; height: 0; border-radius: 999px; background: rgba(140, 236, 255, .16); box-shadow: 0 0 26px rgba(140, 236, 255, .14), inset 0 0 0 1px rgba(140, 236, 255, .04); opacity: 0; pointer-events: none; transform: translate3d(0, 0, 0); transition: transform 360ms cubic-bezier(.22, 1, .36, 1), width 360ms cubic-bezier(.22, 1, .36, 1), height 360ms cubic-bezier(.22, 1, .36, 1), opacity 180ms ease; }
  .nav-indicator[data-hovering="true"], .nav-indicator[data-hovering="false"] { opacity: 1; }
  @media (max-aspect-ratio: 3/5) { .bar { min-height: 38px; padding: 5px 10px; } .brand-icon-wrap { width: 50px; height: 36px; } .brand-icon { width: 44px; height: 36px; } .feature-icon, .action-icon { width: 28px; height: 28px; } .feature-icon svg, .action-icon svg { width: 17px; height: 17px; } .feature-label, .cta { font-size: .78rem; } .feature { gap: 8px; padding: 7px 10px; } .cta { padding: 5px 6px; } }
  .more { display: none; }
  :is(a,button):focus-visible { outline: 2px solid #8cecff; outline-offset: -2px; }
  @media (max-width: 880px) {
    :host { inset: 8px 10px auto; }
    .bar { padding: 6px; border-radius: 20px; overflow: visible; background: rgba(10,14,32,.88); }
    .feature-label { display: none; }
    .feature, .quick { padding: 5px; justify-content: center; min-width: 42px; min-height: 42px; box-sizing: border-box; }
    .feature-list { gap: 4px; }
    .brand-icon-wrap { width: 42px; height: 34px; }
    .brand-icon { width: 38px; height: 34px; }
    .more { display: inline-flex; grid-column: 3; }
    .more + .right { display: none; position: absolute; top: calc(100% + 15px); right: 0;
      flex-direction: column; align-items: stretch; gap: 2px; padding: 6px; background: #11172d;
      border: 1px solid #343953; border-radius: 18px; box-shadow: 0 16px 42px #05081d66; }
    .more[aria-expanded=true] + .right { display: flex; }
    .right .quick { justify-content: start; gap: 8px; padding: 6px 16px 6px 8px; font: inherit; font-size: 15px; }
    .right .quick::after { content: attr(aria-label); }
  }
  .mobile-link { display:none }
  @media (min-width:881px) and (max-width:1260px) {
    :host([site="main-website"]) .feature { gap:3px; padding:7px 6px }
    :host([site="main-website"]) .feature-list { gap:2px }
  }
  @media (min-width:881px) and (max-width:1100px) {
    :host([site="main-website"]) .feature-label { display:none }
    :host([site="main-website"]) .feature { padding:8px 12px }
  }
  @media (max-width:880px) {
    :host([site="main-website"]) .feature:nth-child(n+5) { display:none }
    .more + .right { width:max-content; max-width:calc(100vw - 36px); max-height:calc(100dvh - 96px); overflow:auto; overscroll-behavior:contain }
    .right > * { flex-shrink:0; overflow-wrap:anywhere; white-space:normal }
    :host([site="main-website"]) .right .mobile-link { display:flex }
    :host([site="main-website"]) .right a[aria-current] { background:#8cecff23; color:#8cecff }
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
  @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
`;

function accountBase() {
  return window.__ACCOUNT_BASE_PATH__ || '';
}

function appHref(path) {
  return `${accountBase()}${path}`;
}

function navbar(site) {
  const isApp = site === 'client-worker';
  if (isApp) {
    return {
      items: [
        ['home', 'Accueil', appHref('/pages/home'), 'home'],
        ['workspace', 'Workspace', appHref('/pages/workspace'), 'grid'],
        ['all', 'Tout', appHref('/pages/all'), 'all'],
      ],
      action: 'app',
    };
  }
  if (site === 'parents') {
    return {
      items: [
        ['tasks', 'Tâches', '#tasks', 'grid'],
        ['notes', 'Notes', '#notes', 'notes'],
      ],
      action: 'parents',
    };
  }
  if (site === 'main-website') {
    return {
      items: [
        ['home', 'Accueil', '/', 'home'],
        ['demo', 'Démo', '/#demo', 'play'],
        ['guide', 'Fonctionnalités', '/how-it-works#fonctionnalites', 'grid'],
        ['how-it-works', 'Comment ça marche', '/how-it-works', 'route'],
        ['lumaquiz', 'LumaQuiz', '/lumaquiz', 'sparkles'],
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
  const brandHref = config.action === 'app' ? appHref('/pages/home') : config.action === 'parents' ? '#tasks' : config.action === 'site' ? '/' : '#top';
  return `<div class="bar"><div class="inner">
    <a class="brand" href="${brandHref}" aria-label="Lumaris, accueil"><span class="brand-icon-wrap"><img class="brand-icon" src="https://shared-assets.lumaris.fr.eu.org/logo/logo.png" alt="Lumaris"></span></a>
    <div class="center" role="navigation" aria-label="Navigation principale"><div class="center-scroll" tabindex="0"><div class="feature-list">${items}</div></div></div>
    ${['app','parents','site'].includes(config.action) ? `<button class="quick more" aria-label="${config.action === 'site' ? 'Menu du site' : 'Menu du compte'}" aria-expanded="false" aria-controls="actions"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>` : ''}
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
  }

  async loadIcons() {
    const icons = this.shadowRoot.querySelectorAll('[data-icon]');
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
    const links = [...root.querySelectorAll('[data-route]')];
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
      let key = page === 'parents' ? (window.location.hash.slice(1) || 'tasks')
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
        root.querySelectorAll('[data-mobile-route]').forEach(item => {
          if (item.dataset.mobileRoute === key) item.setAttribute('aria-current','page');
          else item.removeAttribute('aria-current');
        });
      }
      // Page not represented in the navbar -> highlight "Tout" (all) when the
      // app navbar offers it, otherwise fall back to the first item.
      const fallback = links.find((link) => link.dataset.route === 'all') || links[0];
      const selected = links.find((link) => link.dataset.route === key) || fallback;
      links.forEach(link => {
        link.dataset.active = String(link === selected);
        if (link === selected) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      move(selected, false);
    };
    links.forEach((link) => link.addEventListener('pointerenter', () => move(link, true)));
    if (isPublic) {
      new MutationObserver(active).observe(this, {attributes:true, attributeFilter:['current']});
      links.forEach(link => link.addEventListener('focus', () => move(link, true)));
      bar.addEventListener('focusout', active);
      document.fonts.ready.then(active);
      new ResizeObserver(active).observe(bar);
    }
    bar.addEventListener('pointerleave', active);
    window.addEventListener('hashchange', active);
    window.addEventListener('resize', active);
    requestAnimationFrame(active);
  }
}

if (!customElements.get('site-navbar')) customElements.define('site-navbar', SiteNavbar);
// ---------------------------------------------------------------------------
// Cookie consent — Lumaris utilise des cookies (session « rester connecté »,
// redirect post-login, Turnstile). Bannière auto-contenue : style injecté,
// choix persisté en localStorage. Catégories « nécessaires » toujours actives.
// ---------------------------------------------------------------------------
(function lumarisCookieConsent() {
  const CONSENT_KEY = "lumaris_cookie_consent_v1";
  try {
    if (localStorage.getItem(CONSENT_KEY)) return;
  } catch { /* stockage indisponible → on affiche quand même */ }

  const css = `
#lumaris-consent{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;width:min(560px,calc(100vw - 24px));font-family:Manrope,system-ui,-apple-system,sans-serif;color:#eef2ff}
#lumaris-consent .lc-card{background:rgba(10,12,26,.92);backdrop-filter:blur(18px) saturate(1.3);-webkit-backdrop-filter:blur(18px) saturate(1.3);border:1px solid rgba(140,236,255,.16);border-radius:20px;padding:18px 20px;box-shadow:0 24px 60px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.03) inset;animation:lc-in .45s cubic-bezier(.22,1,.36,1)}
@keyframes lc-in{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}
#lumaris-consent .lc-head{display:flex;align-items:center;gap:10px;margin-bottom:8px}
#lumaris-consent .lc-icon{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:rgba(140,236,255,.12);border:1px solid rgba(140,236,255,.2);color:#8ce8ff;flex:none}
#lumaris-consent .lc-icon svg{width:18px;height:18px}
#lumaris-consent h2{margin:0;font-size:.95rem;font-weight:700;letter-spacing:-.01em}
#lumaris-consent p{margin:0 0 14px;font-size:.82rem;line-height:1.55;color:rgba(238,242,255,.68)}
#lumaris-consent .lc-actions{display:flex;gap:8px;flex-wrap:wrap}
#lumaris-consent button{font:inherit;font-size:.82rem;font-weight:600;border-radius:12px;padding:9px 16px;cursor:pointer;border:1px solid transparent;transition:transform .15s ease,background .15s ease,border-color .15s ease}
#lumaris-consent button:active{transform:scale(.97)}
#lumaris-consent .lc-accept{background:#8ce8ff;color:#0a0c1a}
#lumaris-consent .lc-accept:hover{background:#a5f0ff}
#lumaris-consent .lc-refuse{background:rgba(255,255,255,.06);color:#eef2ff;border-color:rgba(255,255,255,.12)}
#lumaris-consent .lc-refuse:hover{background:rgba(255,255,255,.1)}
#lumaris-consent .lc-custom{background:transparent;color:#8ce8ff;border-color:rgba(140,236,255,.3)}
#lumaris-consent .lc-custom:hover{background:rgba(140,236,255,.08)}
#lumaris-consent .lc-panel{display:none;margin-top:14px;border-top:1px solid rgba(255,255,255,.08);padding-top:14px}
#lumaris-consent .lc-panel.open{display:block;animation:lc-in .3s ease}
#lumaris-consent .lc-cat{display:flex;align-items:flex-start;gap:10px;padding:10px 0}
#lumaris-consent .lc-cat + .lc-cat{border-top:1px solid rgba(255,255,255,.05)}
#lumaris-consent .lc-cat input{margin-top:3px;accent-color:#8ce8ff;width:15px;height:15px;flex:none}
#lumaris-consent .lc-cat input:disabled{opacity:.45;cursor:not-allowed}
#lumaris-consent .lc-cat b{display:block;font-size:.8rem;font-weight:700;color:#eef2ff}
#lumaris-consent .lc-cat span{display:block;font-size:.74rem;line-height:1.5;color:rgba(238,242,255,.55);margin-top:2px}
#lumaris-consent .lc-note{font-size:.72rem;color:rgba(238,242,255,.4);margin-top:10px;line-height:1.5}
#lumaris-consent .lc-save{margin-top:12px;width:100%;background:#8ce8ff;color:#0a0c1a}
@media(max-width:520px){#lumaris-consent{bottom:calc(10px + env(safe-area-inset-bottom));width:calc(100vw - 16px)}#lumaris-consent .lc-card{padding:14px 16px;border-radius:16px}}`;

  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01M16 16v.01M12 12v.01M11 17v.01M7 14v.01"/></svg>';

  const root = document.createElement("div");
  root.id = "lumaris-consent";
  root.innerHTML = `
    <div class="lc-card" role="dialog" aria-modal="false" aria-labelledby="lc-title">
      <div class="lc-head">
        <span class="lc-icon">${ICON}</span>
        <h2 id="lc-title">Cookies &amp; données</h2>
      </div>
      <p>Lumaris utilise des cookies pour faire fonctionner le service : garder votre session active (« rester connecté »), vous rediriger après la connexion et vous protéger (vérification anti-robot). Aucun cookie publicitaire ou de pistage n'est déposé.</p>
      <div class="lc-actions">
        <button type="button" class="lc-accept" data-choice="all">Tout accepter</button>
        <button type="button" class="lc-refuse" data-choice="necessary">Refuser</button>
        <button type="button" class="lc-custom" data-toggle>Personnaliser</button>
      </div>
      <div class="lc-panel">
        <div class="lc-cat">
          <input type="checkbox" checked disabled aria-label="Cookies nécessaires">
          <div><b>Nécessaires</b><span>Session et sécurité — indispensable pour vous connecter et naviguer. Toujours actifs.</span></div>
        </div>
        <div class="lc-cat">
          <input type="checkbox" id="lc-pref" aria-label="Préférences">
          <div><b>Préférences</b><span>Mémoriser vos choix d'affichage (thème, langue) directement sur cet appareil.</span></div>
        </div>
        <p class="lc-note">Les préférences sont conservées localement sur votre appareil et ne sont jamais envoyées à des tiers.</p>
        <button type="button" class="lc-save" data-choice="custom">Enregistrer mes choix</button>
      </div>
    </div>`;

  const save = (value) => {
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...value, at: Date.now() })); } catch {}
    root.remove();
  };

  root.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.hasAttribute("data-toggle")) {
      root.querySelector(".lc-panel").classList.toggle("open");
      btn.textContent = root.querySelector(".lc-panel").classList.contains("open") ? "Fermer" : "Personnaliser";
      return;
    }
    const choice = btn.dataset.choice;
    if (choice === "custom") {
      save({ necessary: true, preferences: !!root.querySelector("#lc-pref")?.checked, custom: true });
    } else {
      save({ necessary: true, preferences: choice === "all", custom: false });
    }
  });

  const mount = () => document.body.appendChild(root);
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount, { once: true });
})();
