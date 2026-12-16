/* Small hash router for the two Skills-only portfolio detail views. */
(() => {
  const home = document.getElementById('main-content');
  const footer = document.querySelector('footer');
  const voiceView = document.getElementById('portfolio-voice-view');
  const automationView = document.getElementById('portfolio-automation-view');
  const homeTitle = document.title;
  let currentView = 'home';
  let githubReposPromise = null;
  if (!home || !voiceView || !automationView) return;

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  function renderAutomationProjects() {
    const grid = document.getElementById('automation-project-grid');
    if (!grid) return;
    const projects = Array.isArray(window.AUTOMATION_PROJECTS) ? window.AUTOMATION_PROJECTS : [];
    if (!projects.length) {
      grid.innerHTML = '<p class="automation-project-card">Featured workflow and AI-agent builds will appear here as they are added in the portfolio manager.</p>';
      return;
    }
    grid.innerHTML = projects.map((project, index) => {
      const tools = Array.isArray(project.tools) ? project.tools : [];
      return `<article class="automation-project-card">
        <div class="automation-project-top"><span class="automation-project-index">${String(index + 1).padStart(2, '0')}</span><span class="automation-project-status">${escapeHTML(project.status || 'In progress')}</span></div>
        <h3>${escapeHTML(project.title || project.category || 'Automation build')}</h3>
        <p>${escapeHTML(project.description || '')}</p>
        <div class="automation-project-tools" aria-label="Tools">${tools.map(tool => `<span>${escapeHTML(tool)}</span>`).join('')}</div>
      </article>`;
    }).join('');
  }

  function fetchGitHubRepos() {
    if (!githubReposPromise) {
      githubReposPromise = (async () => {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 12000);
        try {
          const response = await fetch('https://api.github.com/users/iyashchaudhary/repos?sort=updated', {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal
          });
          if (!response.ok) {
            const error = new Error(`GitHub returned HTTP ${response.status}`);
            error.status = response.status;
            error.rateLimitRemaining = response.headers.get('X-RateLimit-Remaining');
            throw error;
          }
          const repos = await response.json();
          if (!Array.isArray(repos)) throw new Error('GitHub returned an unexpected repository list.');
          return repos;
        } finally {
          window.clearTimeout(timeout);
        }
      })();
    }
    return githubReposPromise;
  }

  function safeRepositoryURL(repo) {
    try {
      const url = new URL(repo.html_url);
      if (url.protocol === 'https:' && url.hostname === 'github.com' && url.pathname.startsWith('/iyashchaudhary/')) {
        return url.href;
      }
    } catch (_) {
      // Fall through to a safe owner-scoped URL built from the repository name.
    }
    if (typeof repo.name === 'string' && repo.name.trim()) {
      return `https://github.com/iyashchaudhary/${encodeURIComponent(repo.name.trim())}`;
    }
    return 'https://github.com/iyashchaudhary';
  }

  function createGitHubRepoCard(repo) {
    const card = document.createElement('article');
    card.className = 'github-repo-card';

    const top = document.createElement('div');
    top.className = 'github-repo-top';
    const owner = document.createElement('span');
    owner.className = 'github-repo-owner';
    owner.textContent = 'PUBLIC REPOSITORY';
    const language = document.createElement('span');
    language.className = 'github-repo-language';
    language.textContent = typeof repo.language === 'string' && repo.language ? repo.language : 'Language not specified';
    top.append(owner, language);

    const name = document.createElement('a');
    name.className = 'github-repo-name';
    name.href = safeRepositoryURL(repo);
    name.target = '_blank';
    name.rel = 'noopener noreferrer';
    name.textContent = typeof repo.name === 'string' && repo.name ? repo.name : 'GitHub repository';

    const description = document.createElement('p');
    description.className = 'github-repo-description';
    description.textContent = typeof repo.description === 'string' && repo.description.trim()
      ? repo.description.trim()
      : 'No public description has been added yet.';

    const stack = document.createElement('div');
    stack.className = 'github-repo-stack';
    stack.setAttribute('aria-label', 'Primary language and repository topics');
    const topics = Array.isArray(repo.topics)
      ? repo.topics.filter(topic => typeof topic === 'string' && topic.trim()).slice(0, 8)
      : [];
    topics.forEach(topic => {
      const chip = document.createElement('span');
      chip.textContent = topic;
      stack.appendChild(chip);
    });
    if (!topics.length) {
      const chip = document.createElement('span');
      chip.textContent = 'Topics not listed';
      stack.appendChild(chip);
    }

    const footer = document.createElement('div');
    footer.className = 'github-repo-footer';
    const updatedLabel = document.createElement('span');
    updatedLabel.textContent = 'Last updated';
    const updated = document.createElement('time');
    updated.className = 'github-repo-updated';
    const updatedAt = typeof repo.updated_at === 'string' ? repo.updated_at : '';
    const timestamp = Date.parse(updatedAt);
    if (Number.isFinite(timestamp)) {
      updated.dateTime = updatedAt;
      updated.textContent = new Intl.DateTimeFormat(undefined, {
        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC', timeZoneName: 'short'
      }).format(new Date(timestamp));
    } else {
      updated.textContent = 'Timestamp unavailable';
    }
    footer.append(updatedLabel, updated);

    card.append(top, name, description, stack, footer);
    return card;
  }

  function renderLiveGitHubRepos() {
    const grid = document.getElementById('github-repo-grid');
    const status = document.getElementById('github-sync-status');
    if (!grid || !status || grid.dataset.initialized === 'true') return;
    grid.dataset.initialized = 'true';
    status.dataset.state = 'loading';
    status.textContent = 'Loading public repositories from GitHub…';

    fetchGitHubRepos().then(repos => {
      grid.replaceChildren();
      if (!repos.length) {
        status.dataset.state = 'empty';
        status.textContent = 'No public repositories were returned. Your featured builds remain available above.';
        return;
      }
      const fragment = document.createDocumentFragment();
      repos.forEach(repo => fragment.appendChild(createGitHubRepoCard(repo)));
      grid.appendChild(fragment);
      status.dataset.state = 'success';
      status.textContent = `${repos.length} public ${repos.length === 1 ? 'repository' : 'repositories'} synced · updated timestamps shown in UTC.`;
    }).catch(error => {
      grid.replaceChildren();
      status.dataset.state = 'error';
      const rateLimited = error && (error.status === 403 || error.status === 429);
      const timedOut = error && error.name === 'AbortError';
      const message = rateLimited
        ? 'GitHub API rate limit reached. Featured builds are still available above; try again later.'
        : timedOut
          ? 'GitHub sync timed out. Featured builds are still available above.'
          : 'GitHub sync is unavailable right now. Featured builds are still available above.';
      const retry = document.createElement('button');
      retry.className = 'github-sync-retry';
      retry.type = 'button';
      retry.textContent = 'Retry sync';
      retry.addEventListener('click', () => {
        githubReposPromise = null;
        grid.dataset.initialized = 'false';
        renderLiveGitHubRepos();
      }, { once: true });
      status.replaceChildren(document.createTextNode(message + ' '), retry);
      githubReposPromise = null;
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

    if (route === 'automation') {
      renderAutomationProjects();
      renderLiveGitHubRepos();
    }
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

  window.addEventListener('hashchange', renderRoute);
  renderRoute();
})();
