/* Calculator, parallax and pointer-sheen enhancements. Respects the existing theme and scroll-progress implementation. */
(() => {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const formatDuration = words => {
    const seconds = Math.max(1, Math.round((words / 130) * 60));
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    if (!minutes) return `~${remainder} sec`;
    return `~${minutes} min${remainder ? ` ${remainder} sec` : ''}`;
  };

  const wordsRange = document.getElementById('voice-word-count');
  const wordsOutput = document.getElementById('voice-word-count-output');
  const durationOutput = document.getElementById('voice-duration-estimate');
  const turnaroundOutput = document.getElementById('voice-turnaround-estimate');
  const bookingButton = document.getElementById('voice-use-estimate');
  function updateVoiceEstimate() {
    if (!wordsRange) return;
    const words = Number(wordsRange.value);
    if (wordsOutput) wordsOutput.textContent = `${words.toLocaleString()} words`;
    if (durationOutput) durationOutput.textContent = formatDuration(words);
    if (turnaroundOutput) turnaroundOutput.textContent = 'Usually 24 Hours';
  }
  wordsRange?.addEventListener('input', updateVoiceEstimate);
  updateVoiceEstimate();
  bookingButton?.addEventListener('click', () => {
    const words = Number(wordsRange?.value || 250);
    const field = document.getElementById('voice-length');
    if (field) field.value = `${words} words (estimated read: ${formatDuration(words).replace(/^~/, '')})`;
    const form = document.getElementById('voice-inquiry-form-voice');
    form?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => field?.focus({ preventScroll: true }), reducedMotion ? 0 : 320);
  });

  const minutesRange = document.getElementById('automation-daily-minutes');
  const teamRange = document.getElementById('automation-team-size');
  const minutesOutput = document.getElementById('automation-daily-output');
  const teamOutput = document.getElementById('automation-team-output');
  const monthlyOutput = document.getElementById('automation-monthly-hours');
  const yearlyOutput = document.getElementById('automation-yearly-hours');
  function updateAutomationEstimate() {
    if (!minutesRange || !teamRange) return;
    const dailyMinutes = Number(minutesRange.value);
    const team = Number(teamRange.value);
    const monthly = dailyMinutes * team * 22 / 60;
    const yearly = monthly * 12;
    if (minutesOutput) minutesOutput.textContent = `${dailyMinutes} min / person`;
    if (teamOutput) teamOutput.textContent = `${team} ${team === 1 ? 'person' : 'people'}`;
    if (monthlyOutput) monthlyOutput.textContent = `${Number(monthly.toFixed(1))} h`;
    if (yearlyOutput) yearlyOutput.textContent = `${Number(yearly.toFixed(1))} h`;
  }
  minutesRange?.addEventListener('input', updateAutomationEstimate);
  teamRange?.addEventListener('input', updateAutomationEstimate);
  updateAutomationEstimate();
  document.getElementById('automation-request-estimate')?.addEventListener('click', () => {
    const form = document.getElementById('automation-inquiry-form');
    const process = document.getElementById('automation-process');
    const estimate = `${monthlyOutput?.textContent || '—'} / month; ${yearlyOutput?.textContent || '—'} / year (estimate, 22 workdays/month)`;
    if (process && !process.value.trim()) process.value = `Current manual workload estimate: ${estimate}.\n\nProcess to automate: `;
    form?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => (process || form?.querySelector('input,select,textarea'))?.focus({ preventScroll: true }), reducedMotion ? 0 : 320);
  });

  // Mouse parallax is deliberately small and uses CSS's additive translate property,
  // so the pre-existing Hero scroll-camera transforms stay untouched.
  const hero = document.getElementById('hello');
  const stage = document.getElementById('sen-stage');
  if (hero && stage && !reducedMotion) {
    let frame = 0;
    let nextX = 0;
    let nextY = 0;
    let isTiltListening = false;
    const commit = () => {
      frame = 0;
      stage.style.setProperty('--hero-parallax-x', `${nextX.toFixed(1)}px`);
      stage.style.setProperty('--hero-parallax-y', `${nextY.toFixed(1)}px`);
      hero.style.setProperty('--hero-parallax-x', `${nextX.toFixed(1)}px`);
      hero.style.setProperty('--hero-parallax-y', `${nextY.toFixed(1)}px`);
    };
    const schedule = (x, y) => {
      nextX = x;
      nextY = y;
      if (!frame) frame = requestAnimationFrame(commit);
    };
    const finePointer = window.matchMedia?.('(hover:hover) and (pointer:fine)');
    if (finePointer?.matches) {
      hero.addEventListener('pointermove', event => {
        const rect = hero.getBoundingClientRect();
        const px = (event.clientX - rect.left) / Math.max(1, rect.width) - .5;
        const py = (event.clientY - rect.top) / Math.max(1, rect.height) - .5;
        schedule(px * 15, py * 11);
      }, { passive: true });
      hero.addEventListener('pointerleave', () => schedule(0, 0), { passive: true });
    }
    const onOrientation = event => {
      if (typeof event.gamma !== 'number' || typeof event.beta !== 'number') return;
      schedule(Math.max(-1, Math.min(1, event.gamma / 28)) * 7, Math.max(-1, Math.min(1, (event.beta - 42) / 38)) * 5);
    };
    const startOrientation = async () => {
      if (isTiltListening || !('DeviceOrientationEvent' in window)) return;
      try {
        const Orientation = window.DeviceOrientationEvent;
        if (typeof Orientation.requestPermission === 'function') {
          const permission = await Orientation.requestPermission();
          if (permission !== 'granted') return;
        }
        window.addEventListener('deviceorientation', onOrientation, { passive: true });
        isTiltListening = true;
      } catch (_) {
        // Permission is optional; the Hero remains fully usable without sensor access.
      }
    };
    if ('DeviceOrientationEvent' in window) {
      hero.addEventListener('pointerdown', startOrientation, { once: true, passive: true });
      hero.addEventListener('touchstart', startOrientation, { once: true, passive: true });
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) schedule(0, 0);
    }, { passive: true });
  }

  if (!reducedMotion && window.matchMedia?.('(hover:hover) and (pointer:fine)')?.matches) {
    document.querySelectorAll('#main-content #skills .skill-card.skill-flip-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
        const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
        card.style.setProperty('--skill-pointer-x', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--skill-pointer-y', `${(y * 100).toFixed(1)}%`);
        card.style.setProperty('--skill-tilt-x', `${((.5 - y) * 4.5).toFixed(2)}deg`);
        card.style.setProperty('--skill-tilt-y', `${((x - .5) * 5.5).toFixed(2)}deg`);
        card.style.setProperty('--skill-glare', '.88');
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--skill-tilt-x', '0deg');
        card.style.setProperty('--skill-tilt-y', '0deg');
        card.style.setProperty('--skill-glare', '0');
      }, { passive: true });
    });
  }

  // Preserve the existing #scroll-progress bar and its site-owned updater; do not create a duplicate.
})();
