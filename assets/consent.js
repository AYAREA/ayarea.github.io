// Cookie consent for Google Tag Manager (GTM-TTD2QFGG).
// GTM only loads after the visitor accepts analytics cookies.
(() => {
  const GTM_ID = 'GTM-TTD2QFGG';
  const KEY = 'ayarea-consent';
  const texts = {
    es: {
      message: 'Usamos cookies de analítica de Google para saber cómo se usa esta web. Solo se activan si las aceptas.',
      accept: 'Aceptar',
      reject: 'Rechazar',
      more: 'Más información'
    },
    en: {
      message: 'We use Google analytics cookies to understand how this site is used. They are only set if you accept them.',
      accept: 'Accept',
      reject: 'Reject',
      more: 'More information'
    }
  };

  function readChoice() {
    try { return localStorage.getItem(KEY); } catch (_) { return null; }
  }

  function saveChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (_) { /* Choice lasts for this visit only. */ }
  }

  function language() {
    try {
      const saved = localStorage.getItem('ayarea-language');
      if (saved === 'es' || saved === 'en') return saved;
    } catch (_) { /* Fall back to the page language. */ }
    return document.documentElement.lang === 'en' ? 'en' : 'es';
  }

  let loaded = false;
  function loadTagManager() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);
  }

  function clearAnalyticsCookies() {
    document.cookie.split(';').map(c => c.split('=')[0].trim())
      .filter(name => name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name === '_gat')
      .forEach(name => {
        const domains = ['', location.hostname, `.${location.hostname.replace(/^www\./, '')}`];
        domains.forEach(domain => {
          document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
        });
      });
  }

  let banner;
  function showBanner() {
    if (banner) { banner.hidden = false; return; }
    const t = texts[language()];
    const legalUrl = document.body.dataset.legalUrl || 'legal.html#cookies';
    banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookies');
    banner.innerHTML = `
      <p>${t.message} <a href="${legalUrl}">${t.more}</a></p>
      <div class="cookie-actions">
        <button type="button" data-consent="denied">${t.reject}</button>
        <button type="button" data-consent="granted">${t.accept}</button>
      </div>`;
    banner.addEventListener('click', event => {
      const button = event.target.closest('[data-consent]');
      if (!button) return;
      const choice = button.dataset.consent;
      saveChoice(choice);
      banner.hidden = true;
      if (choice === 'granted') loadTagManager();
      else if (loaded) { clearAnalyticsCookies(); location.reload(); }
      else clearAnalyticsCookies();
    });
    document.body.appendChild(banner);
  }

  document.addEventListener('click', event => {
    if (event.target.closest('[data-cookie-settings]')) {
      event.preventDefault();
      showBanner();
    }
  });

  const choice = readChoice();
  if (choice === 'granted') loadTagManager();
  else if (choice !== 'denied') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner);
    else showBanner();
  }
})();
