(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#primary-navigation');
  if (toggle && nav) {
    const label = toggle.querySelector('.screen-reader-text');
    const setMenuOpen = (opened) => {
      toggle.setAttribute('aria-expanded', String(opened));
      nav.classList.toggle('is-open', opened);
      if (label) label.textContent = opened ? 'Закрыть меню' : 'Открыть меню';
    };
    toggle.addEventListener('click', () => {
      setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggle.focus();
      }
    });
  }

  const bindEstimate = (form) => {
    const output = form.parentElement.querySelector('[data-estimate-output]') || document.querySelector('[data-estimate-output]');
    if (!output) return;
    const render = () => {
      const data = new FormData(form);
      const area = Math.min(500, Math.max(30, Number(data.get('area')) || 0));
      const finish = Number(data.get('finish')) || 1;
      const price = Number(window.ymasterData?.basePrice) || 45000;
      const total = Math.round((area * price * finish) / 10000) * 10000;
      output.textContent = total.toLocaleString('ru-RU') + ' ' + (window.ymasterData?.currency || '₽');
    };
    form.addEventListener('submit', (event) => { event.preventDefault(); render(); });
    form.addEventListener('input', render);
    render();
  };
  document.querySelectorAll('[data-estimate-form]').forEach(bindEstimate);
})();
