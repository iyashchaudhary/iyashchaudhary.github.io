/* Small hash router for the two Skills-only portfolio detail views. */
(() => {
  const home = document.getElementById('main-content');
  const footer = document.querySelector('footer');
  const voiceView = document.getElementById('portfolio-voice-view');
  const automationView = document.getElementById('portfolio-automation-view');
  const homeTitle = document.title;
  let currentView = 'home';
  if (!home || !voiceView || !automationView) return;

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  function renderAutomationProjects() {
    const grid = document.getElementById('automation-project-grid');
    if (!grid) return;
    const projects = Array.isArray(window.AUTOMATION_PROJECTS) ? window.AUTOMATION_PROJECTS : [];
    if (!projects.length) {
      grid.innerHTML = '<p class="automation-project-card">Automation notes will appear here as they are added.</p>';
      return;
    }
    grid.innerHTML = projects.map((project, index) => {
      const tools = Array.isArray(project.tools) ? project.tools : [];
      return `<article class="automation-project-card">
        <div class="automation-project-top"><span class="automation-project-index">${String(index + 1).padStart(2, '0')}</span><span class="automation-project-status">${escapeHTML(project.status || 'In progress')}</span></div>
        <h2>${escapeHTML(project.title || project.category || 'Automation build')}</h2>
        <p>${escapeHTML(project.description || '')}</p>
        <div class="automation-project-tools" aria-label="Tools">${tools.map(tool => `<span>${escapeHTML(tool)}</span>`).join('')}</div>
      </article>`;
    }).join('');
  }

  function renderRoute() {
    const rawHash = window.location.hash.replace(/^#/, '');
    const route = rawHash === '/voice' ? 'voice' : rawHash === '/automation' ? 'automation' : 'home';
    const wasDetail = currentView !== 'home';
    const isDetail = route !== 'home';

    home.hidden = isDetail;
    if (footer) footer.hidden = isDetail;
    voiceView.hidden = route !== 'voice';
    automationView.hidden = route !== 'automation';
    document.body.classList.toggle('portfolio-detail-mode', isDetail);
    document.body.dataset.portfolioRoute = route;

    if (route === 'voice') document.title = 'Voice Studio — Yash Chaudhary';
    else if (route === 'automation') document.title = 'AI & Automation — Yash Chaudhary';
    else document.title = homeTitle;

    if (route === 'automation') renderAutomationProjects();
    if (isDetail) {
      window.scrollTo(0, 0);
    } else if (wasDetail) {
      const id = rawHash.replace(/^\//, '');
      requestAnimationFrame(() => {
        const target = id && document.getElementById(id);
        if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
        else window.scrollTo(0, 0);
      });
    }
    currentView = route;
  }

  window.addEventListener('hashchange', renderRoute);
  renderRoute();
})();
