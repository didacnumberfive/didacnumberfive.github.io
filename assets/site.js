/* Language preference only: no analytics, accounts, remote requests or cookies. */
(() => {
  const requested = new URLSearchParams(location.search).get('lang');
  let saved = '';
  try { saved = localStorage.getItem('site-language') || ''; } catch (_) {}
  const valid = value => value === 'es' || value === 'en';
  const language = valid(requested) ? requested : valid(saved) ? saved : (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
  const select = typeof window.setLanguage === 'function' ? window.setLanguage : typeof window.choose === 'function' ? window.choose : typeof window.setLang === 'function' ? window.setLang : null;
  if (select) select(language);
  document.addEventListener('click', event => {
    const languageButton = event.target.closest('button[aria-pressed]');
    if (languageButton) {
      try { localStorage.setItem('site-language', document.documentElement.lang); } catch (_) {}
    }
    const link = event.target.closest('a[data-site-link]');
    if (link) {
      const url = new URL(link.href, location.href);
      url.searchParams.set('lang', document.documentElement.lang === 'en' ? 'en' : 'es');
      link.href = url.href;
    }
  });
})();
