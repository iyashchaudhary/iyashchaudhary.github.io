/* Detail routes for Voice Studio and the client-ready Automation Lab. */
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

  function safeExternalURL(value) {
    try {
      const url = new URL(String(value || ''));
      return url.protocol === 'https:' ? url.href : '';
    } catch (_) { return ''; }
  }

  function safeImageURL(value) {
    const raw = String(value || '').trim();
    if (/^https:\/\//i.test(raw)) return safeExternalURL(raw);
    if (/^(?:\/?assets\/)[a-z0-9._/-]+$/i.test(raw) && !raw.split('/').includes('..')) return raw;
    return '';
  }

  function makeNode(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = String(text);
    return node;
  }

  function renderAutomationProjects() {
    const grid = document.getElementById('automation-project-grid');
    if (!grid) return;
    const projects = Array.isArray(window.AUTOMATION_PROJECTS) ? window.AUTOMATION_PROJECTS : [];
    if (!projects.length) {
      grid.replaceChildren(makeNode('p', 'automation-empty', 'Automation blueprints will appear here as they are added in the Portfolio Manager.'));
      return;
    }

    const fragment = document.createDocumentFragment();
    projects.forEach((project, index) => {
      const card = makeNode('article', 'automation-project-card');
      const top = makeNode('div', 'automation-project-top');
      top.append(makeNode('span', 'automation-project-index', `BUILD / ${String(index + 1).padStart(2, '0')}`));
      top.append(makeNode('span', 'automation-project-status', project.status || 'Blueprint'));
      const title = makeNode('h3', '', project.title || project.category || 'Automation build');
      const flow = makeNode('ol', 'automation-flow');
      const flowParts = [
        ['TRIGGER', project.trigger],
        ['N8N / AI LOGIC', project.process],
        ['AUTOMATED OUTPUT', project.output]
      ];
      flowParts.forEach(([label, value], stepIndex) => {
        const step = makeNode('li', 'automation-flow-step');
        step.append(makeNode('span', 'automation-flow-label', label));
        step.append(makeNode('p', '', value || 'Add this workflow step in the admin manager.'));
        flow.appendChild(step);
      });
      const problem = makeNode('div', 'automation-project-problem');
      problem.append(makeNode('span', 'automation-detail-label', 'BUSINESS PROBLEM SOLVED'));
      problem.append(makeNode('p', '', project.problem || project.description || 'Describe the repetitive process this blueprint is designed to improve.'));
      const impact = makeNode('div', 'automation-project-impact');
      impact.append(makeNode('span', 'automation-detail-label', 'POTENTIAL IMPACT'));
      impact.append(makeNode('strong', '', project.impact || 'Scope impact with your team'));
      if (project.impactNote) impact.append(makeNode('small', '', project.impactNote));
      const tools = makeNode('div', 'automation-project-tools');
      tools.setAttribute('aria-label', 'Technology stack');
      (Array.isArray(project.tools) ? project.tools : []).forEach(tool => tools.appendChild(makeNode('span', '', tool)));
      const actions = makeNode('div', 'automation-project-actions');
      const image = safeImageURL(project.screenshot);
      const demo = safeExternalURL(project.demoUrl);
      if (image || demo) {
        const preview = makeNode('button', 'automation-preview-button', 'View Workflow / Demo ↗');
        preview.type = 'button';
        preview.dataset.automationPreview = String(index);
        actions.appendChild(preview);
      }
      const repo = safeExternalURL(project.repoUrl);
      if (repo) {
        const link = makeNode('a', 'automation-repo-link', 'View code ↗');
        link.href = repo;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        actions.appendChild(link);
      }
      card.append(top, title, flow, problem, impact, tools, actions);
      fragment.appendChild(card);
    });
    grid.replaceChildren(fragment);
  }

  function configureAutomationPreview() {
    const dialog = document.getElementById('automation-preview-dialog');
    if (!dialog) return;
    const title = document.getElementById('automation-preview-title');
    const body = document.getElementById('automation-preview-body');
    const close = dialog.querySelector('[data-close-automation-preview]');
    const projects = Array.isArray(window.AUTOMATION_PROJECTS) ? window.AUTOMATION_PROJECTS : [];
    document.getElementById('automation-project-grid')?.addEventListener('click', event => {
      const button = event.target.closest('[data-automation-preview]');
      if (!button) return;
      const project = projects[Number(button.dataset.automationPreview)];
      if (!project) return;
      title.textContent = project.title || 'Workflow preview';
      body.replaceChildren();
      const imageURL = safeImageURL(project.screenshot);
      if (imageURL) {
        const image = makeNode('img', 'automation-preview-image');
        image.src = imageURL;
        image.alt = project.screenshotAlt || `${project.title || 'Automation'} workflow screenshot`;
        image.loading = 'lazy';
        body.appendChild(image);
      }
      const demoURL = safeExternalURL(project.demoUrl);
      if (demoURL) {
        const link = makeNode('a', 'automation-preview-outbound', 'Open demo video / workflow ↗');
        link.href = demoURL;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        body.appendChild(link);
      }
      if (!imageURL && !demoURL) body.appendChild(makeNode('p', '', 'A preview has not been added yet.'));
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      close?.focus();
    });
    close?.addEventListener('click', () => dialog.close ? dialog.close() : dialog.removeAttribute('open'));
    dialog.addEventListener('click', event => {
      if (event.target === dialog && dialog.close) dialog.close();
    });
  }

  function setupAutomationInquiry() {
    const form = document.getElementById('automation-inquiry-form');
    if (!form) return;
    const status = document.getElementById('automation-inquiry-status');
    const fallback = document.getElementById('automation-inquiry-fallback');
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const values = new FormData(form);
      const message = [
        'Custom automation inquiry from yashchaudhary.xyz',
        `Name: ${values.get('name')}`,
        `WhatsApp / Email: ${values.get('replyTo')}`,
        `Workflow type: ${values.get('workflowType')}`,
        `Current tools: ${values.get('tools') || 'Not specified'}`,
        `Process to automate: ${values.get('process')}`
      ].join('\n');
      const destination = `https://wa.me/918709098425?text=${encodeURIComponent(message)}`;
      if (fallback) { fallback.href = destination; fallback.hidden = false; }
      const opened = window.open(destination, '_blank', 'noopener,noreferrer');
      if (status) status.textContent = opened
        ? 'WhatsApp opened with your automation brief ready. Review it and press Send to deliver.'
        : 'Your brief is ready. If WhatsApp did not open, use the link below to continue.';
    });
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
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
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

  configureAutomationPreview();
  setupAutomationInquiry();
  window.addEventListener('hashchange', renderRoute);
  renderRoute();
})();
