/* Lightweight hash SPA router for the public portfolio. Existing sections remain intact for CMS/data compatibility. */
(() => {
  const routes = {
    home: { ids: ['hello', 'home-hub'], title: 'Yash Chaudhary — Home' },
    voice: { ids: ['voice-studio', 'contact'], title: 'Yash Chaudhary — Voice Studio', intro: ['VOICE STUDIO', 'Voice Studio', 'Deep-voice narration, dubbing and performance work.'] },
    automation: { ids: ['experience', 'focus'], title: 'Yash Chaudhary — Automation Lab', intro: ['AUTOMATION LAB', 'AI Automation', 'Practical n8n workflows, AI agents and useful tools—built as the learning continues.'] },
    finance: { ids: ['focus', 'credentials', 'skills'], title: 'Yash Chaudhary — Finance & Consulting', intro: ['FINANCE & CONSULTING', 'Finance & Consulting', 'B.Com (Hons.) at ARSD College, valuation fundamentals and Excel-led analysis.'] },
    journey: { ids: ['journey', 'experience', 'credentials'], title: 'Yash Chaudhary — Journey & Experience', intro: ['JOURNEY & EXPERIENCE', 'The Journey', 'The real 2025 and 2026 chapters, experience, credentials and Unfiltered logs.'] }
  };
  const allManaged = ['hello','home-hub','yash-os','voice-studio','journey','experience','focus','credentials','skills','contact'];
  try { window.history.scrollRestoration = 'manual'; } catch (_) {}
  const routeFromHash = () => {
    const match = String(window.location.hash || '').match(/^#\/(home|voice|automation|finance|journey)\/?$/i);
    return match ? match[1].toLowerCase() : 'home';
  };
  const safe = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function addViewChrome(route) {
    document.querySelectorAll('.spa-back,.spa-view-intro').forEach(node => node.remove());
    if (route === 'home') return;
    const config = routes[route];
    const first = document.getElementById(config.ids[0]);
    const wrap = first?.querySelector('.wrap');
    if (!wrap) return;
    const back = document.createElement('a');
    back.className = 'spa-back'; back.href = '#/home'; back.textContent = '← Back to Home';
    wrap.prepend(back);
    const intro = document.createElement('div');
    intro.className = 'spa-view-intro';
    intro.innerHTML = `<span>${safe(config.intro[0])}</span><h1>${safe(config.intro[1])}</h1><p>${safe(config.intro[2])}</p>`;
    wrap.insertBefore(intro, wrap.children[1] || null);
  }
  function render() {
    const route = routeFromHash();
    document.documentElement.dataset.portfolioView = route;
    Object.values(routes).forEach(config => config.ids.forEach(id => document.getElementById(id)?.removeAttribute('data-spa-active')));
    allManaged.forEach(id => { const node = document.getElementById(id); if (node) node.dataset.spaActive = routes[route].ids.includes(id) ? 'true' : 'false'; });
    document.querySelectorAll('.hub-tabs a').forEach(link => link.removeAttribute('aria-current'));
    document.querySelector(`.hub-tabs a[href="#/${route}"]`)?.setAttribute('aria-current', 'page');
    addViewChrome(route);
    document.title = routes[route].title;
    window.scrollTo(0, 0);
    requestAnimationFrame(() => window.scrollTo(0, 0));
    setTimeout(() => window.scrollTo(0, 0), 40);
    window.dispatchEvent(new CustomEvent('portfolio:viewchange', { detail: { route } }));
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#/"]');
    if (!link) return;
    const target = link.getAttribute('href');
    if (!/^#\/(home|voice|automation|finance|journey)\/?$/i.test(target)) return;
    event.preventDefault();
    if (window.location.hash === target) render();
    else window.location.hash = target;
  });
  window.addEventListener('hashchange', render);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, { once: true });
  else render();
})();
