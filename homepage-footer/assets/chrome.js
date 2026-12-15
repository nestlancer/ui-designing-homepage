(() => {
  const root = document.documentElement;
  const params = new URLSearchParams(location.search);
  let saved = null;
  try { saved = localStorage.getItem('nestlancer-theme'); } catch (_) {}
  const theme = params.get('theme') || saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = theme === 'dark' ? 'dark' : 'light';
  const syncTheme = () => document.querySelectorAll('[data-theme-toggle]').forEach(button => {
    const dark = root.dataset.theme === 'dark';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  });
  syncTheme();
  document.querySelectorAll('[data-theme-toggle]').forEach(button => button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('nestlancer-theme', root.dataset.theme); } catch (_) {}
    syncTheme();
  }));

  document.querySelectorAll('[data-menu-controller]').forEach(controller => {
    const panel = document.getElementById(controller.getAttribute('aria-controls'));
    if (!panel) return;
    const closeButton = panel.querySelector('[data-menu-close]');
    let returnFocus = controller;
    const focusables = () => [...panel.querySelectorAll('a[href],button:not([disabled])')].filter(el => el.getClientRects().length);
    const close = () => {
      panel.hidden = true;
      controller.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
      returnFocus.focus({preventScroll:true});
    };
    controller.addEventListener('click', () => {
      returnFocus = controller;
      panel.hidden = false;
      controller.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
      closeButton?.focus({preventScroll:true});
    });
    closeButton?.addEventListener('click', close);
    panel.addEventListener('click', event => { if (event.target === panel) close(); });
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape') { event.preventDefault(); close(); return; }
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    panel.querySelectorAll('a[href]').forEach(link => link.addEventListener('click', () => {
      // Keep normal link navigation; the browser unloads the preview on destination.
    }));
  });
})();
