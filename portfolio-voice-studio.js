/* Voice Studio progressive enhancement: one shared HTMLAudioElement keeps playback mutually exclusive. */
(() => {
  const audio = document.getElementById('voice-audio');
  const grid = document.getElementById('voice-demo-grid');
  const mainPlay = document.getElementById('voice-main-play');
  const mute = document.getElementById('voice-mute');
  const seek = document.getElementById('voice-seek');
  const currentTimeEl = document.getElementById('voice-current-time');
  const durationEl = document.getElementById('voice-duration');
  const status = document.getElementById('voice-player-status');
  const titleEl = document.getElementById('voice-player-title');
  const descriptionEl = document.getElementById('voice-player-description');
  const kickerEl = document.getElementById('voice-player-kicker');
  const categoryEl = document.getElementById('voice-player-category');
  const languagesEl = document.getElementById('voice-player-languages');
  const wave = document.getElementById('voice-wave-bars');
  if (!audio || !grid || !mainPlay || !status) return;

  const demos = Array.isArray(window.voiceDemos) ? [...window.voiceDemos].sort((a,b) => (a.order || 0) - (b.order || 0)) : [];
  const featured = demos.find(demo => demo.isFeatured) || demos[0];
  let activeDemo = null;
  let unavailable = false;
  const formatTime = value => {
    if (!Number.isFinite(value) || value < 0) return '00:00';
    const mins = Math.floor(value / 60).toString().padStart(2, '0');
    const secs = Math.floor(value % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };
  const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const splitLanguages = value => Array.isArray(value) ? value : String(value || '').split(/[|,·]/).map(item => item.trim()).filter(Boolean);
  const languagePills = value => splitLanguages(value).map(language => `<span class="voice-language-pill">${safe(language)}</span>`).join('');

  const icons = {
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4m-4 0h8"/></svg>',
    wave: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10v4m4-8v12m4-15v18m4-12v6m4-10v14m3-10v6"/></svg>',
    headphones: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13v-1a9 9 0 0 1 18 0v1"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/><path d="M17 20a5 5 0 0 1-5 2"/></svg>',
    clapper: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18v12H3zM3 9l2-6 18 3-1 6M8 4l-2 5m8-4-2 5m8-4-2 5"/></svg>'
  };
  const iconFor = category => /story|audio/i.test(category) ? icons.headphones : /documentary|tech/i.test(category) ? icons.wave : /character/i.test(category) ? icons.clapper : icons.mic;

  function setStatus(message) { status.textContent = message; }
  function renderCards() {
    // The featured Master Reel is also the CMS-managed Character Dubbing sample.
    const cards = demos.filter(demo => !demo.isFeatured || /character/i.test(demo.category || ''));
    if (!cards.length) {
      grid.innerHTML = '<p class="voice-player-status">Voice demos will appear here when available.</p>';
      return;
    }
    grid.innerHTML = cards.map(demo => `
      <article class="voice-demo-card" data-demo-id="${safe(demo.id)}">
        <div class="voice-demo-card-top"><span class="voice-demo-icon">${iconFor(demo.category)}</span><span class="voice-category-pill">${safe(demo.category)}</span></div>
        <h4>${safe(demo.title)}</h4><p>${safe(demo.description)}</p>
        <div class="voice-demo-card-bottom"><div class="voice-language-pills">${languagePills(demo.language)}</div>
          <button class="voice-card-play" type="button" data-play-demo="${safe(demo.id)}" aria-label="Play ${safe(demo.title)}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Play demo</span></button>
        </div>
      </article>`).join('');
  }
  function setActiveDemo(demo) {
    activeDemo = demo;
    unavailable = false;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    audio.src = demo.audioUrl;
    titleEl.textContent = demo.title;
    descriptionEl.textContent = demo.description;
    if (kickerEl) kickerEl.textContent = demo.isFeatured ? 'FEATURED MASTER REEL' : 'SELECTED DEMO';
    if (categoryEl) categoryEl.textContent = demo.category || 'Voice Demo';
    languagesEl.innerHTML = languagePills(demo.language);
    currentTimeEl.textContent = '00:00';
    durationEl.textContent = '00:00';
    seek.value = '0';
    document.querySelectorAll('[data-play-demo]').forEach(button => {
      const selected = button.dataset.playDemo === demo.id;
      button.setAttribute('aria-pressed', String(selected));
      const text = button.querySelector('span');
      if (text) text.textContent = selected ? 'Selected' : 'Play demo';
    });
    mainPlay.setAttribute('aria-pressed', 'false');
    mainPlay.setAttribute('aria-label', `Play ${demo.title}`);
    mainPlay.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    setStatus('MP3 not uploaded yet. Add it to play.');
  }
  async function playActive() {
    if (!activeDemo) {
      if (!featured) { setStatus('No voice demos are configured yet.'); return; }
      setActiveDemo(featured);
    }
    if (unavailable) { setStatus('This audio file is not uploaded yet. Add the MP3 to its listed path to enable playback.'); return; }
    try {
      await audio.play();
      mainPlay.setAttribute('aria-pressed', 'true');
      mainPlay.setAttribute('aria-label', `Pause ${activeDemo.title}`);
      mainPlay.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM15 5h4v14h-4z"/></svg>';
      document.querySelectorAll('[data-play-demo]').forEach(button => { if (button.dataset.playDemo === activeDemo.id) { button.setAttribute('aria-pressed','true'); const label=button.querySelector('span'); if(label) label.textContent='Pause'; } });
      setStatus(`Playing ${activeDemo.title}.`);
    } catch (_) {
      if (!unavailable) setStatus('Playback could not start. Check your audio settings and try again.');
    }
  }
  function pauseActive() {
    audio.pause();
    mainPlay.setAttribute('aria-pressed', 'false');
    mainPlay.setAttribute('aria-label', activeDemo ? `Play ${activeDemo.title}` : 'Play featured master reel');
    mainPlay.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    document.querySelectorAll('[data-play-demo]').forEach(button => { if (button.dataset.playDemo === activeDemo?.id) { button.setAttribute('aria-pressed','false'); const label=button.querySelector('span'); if(label) label.textContent='Play demo'; } });
    setStatus(activeDemo ? `Paused ${activeDemo.title}.` : 'Select a demo to listen.');
  }
  function updateProgress() {
    const duration = audio.duration;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(duration);
    if (Number.isFinite(duration) && duration > 0) seek.value = String((audio.currentTime / duration) * 100);
  }

  renderCards();
  if (featured) setActiveDemo(featured);
  if (wave) {
    const frag = document.createDocumentFragment();
    for (let i=0;i<40;i++) {
      const bar = document.createElement('i');
      bar.style.setProperty('--bar-height', `${16 + Math.round((Math.sin(i*1.7)+1)*32)}%`);
      bar.style.setProperty('--bar-speed', `${420 + (i*73)%540}ms`);
      bar.style.setProperty('--bar-delay', `${(i*37)%470}ms`);
      frag.appendChild(bar);
    }
    wave.appendChild(frag);
  }

  grid.addEventListener('click', event => {
    const button = event.target.closest('[data-play-demo]');
    if (!button) return;
    const demo = demos.find(item => item.id === button.dataset.playDemo);
    if (!demo) return;
    if (activeDemo?.id === demo.id && !audio.paused) { pauseActive(); return; }
    setActiveDemo(demo);
    playActive();
  });
  mainPlay.addEventListener('click', () => audio.paused ? playActive() : pauseActive());
  mute?.addEventListener('click', () => {
    audio.muted = !audio.muted;
    mute.setAttribute('aria-pressed', String(audio.muted));
    mute.setAttribute('aria-label', audio.muted ? 'Unmute demo audio' : 'Mute demo audio');
  });
  seek?.addEventListener('input', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = audio.duration * Number(seek.value) / 100;
  });
  audio.addEventListener('timeupdate', updateProgress);
  audio.addEventListener('loadedmetadata', () => { updateProgress(); if (activeDemo) setStatus(`Ready to play ${activeDemo.title}.`); });
  audio.addEventListener('play', () => document.body.classList.add('voice-audio-playing'));
  audio.addEventListener('pause', () => { if (audio.ended || audio.paused) document.body.classList.remove('voice-audio-playing'); });
  audio.addEventListener('ended', () => { document.body.classList.remove('voice-audio-playing'); mainPlay.setAttribute('aria-pressed','false'); mainPlay.setAttribute('aria-label', `Play ${activeDemo?.title || 'featured master reel'}`); if (activeDemo) setStatus(`Finished ${activeDemo.title}.`); document.querySelectorAll('[data-play-demo]').forEach(button => { button.setAttribute('aria-pressed','false'); const label=button.querySelector('span'); if(label) label.textContent='Play demo'; }); });
  audio.addEventListener('error', () => {
    unavailable = true;
    document.body.classList.remove('voice-audio-playing');
    mainPlay.setAttribute('aria-pressed','false');
    setStatus('Audio sample is not available yet. The player is ready once its MP3 is added to the listed path.');
  });

  document.querySelectorAll('.js-voice-inquiry').forEach(form => {
    const formStatus = form.querySelector('.voice-inquiry-status');
    const fallbackLink = form.querySelector('.voice-inquiry-fallback');
    form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const message = [
      'Voice-over inquiry from yashchaudhary.xyz',
      `Name: ${values.get('name')}`,
      `WhatsApp / Email: ${values.get('replyTo')}`,
      `Voice category: ${values.get('category')}`,
      `Script length: ${values.get('length')}`,
      `Notes / script brief: ${values.get('notes') || 'Not provided'}`
    ].join('\n');
    const destination = `https://wa.me/918709098425?text=${encodeURIComponent(message)}`;
    if (fallbackLink) { fallbackLink.href = destination; fallbackLink.hidden = false; }
    const opened = window.open(destination, '_blank', 'noopener,noreferrer');
    if (formStatus) formStatus.textContent = opened ? 'WhatsApp opened with your inquiry ready. Review it and press Send to deliver.' : 'Your inquiry is ready. If WhatsApp did not open, use the link below to continue.';
    });
  });
})();
