/* Language detection is local. Only a deliberate change is remembered. */
(() => {
  const pageLang = document.documentElement.lang === 'en' ? 'en' : 'de';
  const key = 'xotec-language';
  const url = new URL(location.href);
  const supported = value => value === 'de' || value === 'en';
  let saved = null;
  try { saved = localStorage.getItem(key); } catch {}
  const explicit = url.searchParams.get('lang');
  const preferred = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  const detected = /^de(?:[-_]|$)/i.test(preferred) ? 'de' : 'en';
  const desired = supported(explicit) ? explicit : supported(saved) ? saved : detected;
  if (supported(explicit)) {
    try { localStorage.setItem(key, explicit); } catch {}
  }
  if (desired !== pageLang) {
    const file = url.pathname.split('/').pop() || 'index.html';
    const base = file.replace(/(?:-en)?\.html$/, '');
    const target = new URL(base + (desired === 'en' ? '-en' : '') + '.html', url);
    target.search = url.search;
    target.hash = url.hash;
    // Explicit overrides are retained if browser storage is disabled.
    location.replace(target.href);
    return;
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-language]').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
        event.preventDefault();
        const language = link.dataset.language;
        try { localStorage.setItem(key, language); } catch {}
        const dest = new URL(link.href, location.href);
        dest.hash = location.hash;
        location.assign(dest.href);
      });
    });
    // Preserve the chosen language even when local storage is unavailable.
    if (supported(explicit)) {
      document.querySelectorAll('a[href]').forEach(link => {
        if (link.hasAttribute('data-language')) return;
        const href = link.getAttribute('href');
        if (/^(?:index|impressum|datenschutz)(?:-en)?\.html(?:#.*)?$/.test(href)) {
          const dest = new URL(href, location.href);
          dest.searchParams.set('lang', desired);
          link.href = dest.href;
        }
      });
    }
  });
})();
