// Accessibility toggles and helpers
document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const contrastBtn = document.getElementById('contrastToggle');
    const inc = document.getElementById('textInc');
    const dec = document.getElementById('textDec');
  
    // Toggle high contrast
    if (contrastBtn) {
      contrastBtn.addEventListener('click', () => {
        const state = document.body.classList.toggle('high-contrast');
        contrastBtn.setAttribute('aria-pressed', String(state));
        localStorage.setItem('bp_high_contrast', state ? '1' : '0');
      });
      // restore
      if (localStorage.getItem('bp_high_contrast') === '1') {
        document.body.classList.add('high-contrast');
        contrastBtn.setAttribute('aria-pressed','true');
      }
    }
  
    // Text size controls
    const setTextSize = (mode) => {
      root.classList.remove('large-text','small-text');
      if (mode === 'large') root.classList.add('large-text');
      if (mode === 'small') root.classList.add('small-text');
      localStorage.setItem('bp_text_size', mode || '');
    }
    inc?.addEventListener('click', () => setTextSize('large'));
    dec?.addEventListener('click', () => setTextSize('small'));
    // restore text size
    const saved = localStorage.getItem('bp_text_size');
    if (saved) setTextSize(saved);
  
    function handleFirstTab(e) {
      if (e.key === 'Tab') document.body.classList.add('user-is-tabbing');
      window.removeEventListener('keydown', handleFirstTab);
    }
    window.addEventListener('keydown', handleFirstTab);
  
    // Reduced motion users
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('reduced-motion');
    }
  });
  