// Basic DOM helpers
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

// Init AOS (scroll animations) while respecting reduced motion
document.addEventListener('DOMContentLoaded', () => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    AOS.init({duration:600, once:true});
  }
  // particles background
  if (window.particlesJS) {
    particlesJS('particles-js', {
      "particles": {"number":{"value":80},"size":{"value":2},"color":{"value":"#ffffff"},"line_linked":{"enable":false},"move":{"speed":0.6}},
      "interactivity": {"events":{"onhover":{"enable":false}}},
      "retina_detect":true
    });
  }

  // Year in footer
  $$('#year, #year2, #year3').forEach(el => { el.textContent = new Date().getFullYear(); });

  // Nav toggle for small screens
  const navToggle = $$('.nav-toggle');
  navToggle.forEach(btn => {
    btn.addEventListener('click', e => {
      const nav = document.getElementById('nav-list');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if (nav) nav.style.display = expanded ? 'none' : 'flex';
    });
  });

  // Collapsible planet details
  $$('[data-planet]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-planet');
      const target = document.getElementById(id + '-more');
      if (!target) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if (expanded) target.hidden = true; else target.hidden = false;
    });
  });

  // Mars audio button
  const marsAudioBtn = document.getElementById('mars-audio-btn');
  if (marsAudioBtn) {
    let playing = false;
    const audio = new Audio('assets/audio/space-sound.mp3');
    marsAudioBtn.addEventListener('click', () => {
      playing ? audio.pause() : audio.play();
      playing = !playing;
      marsAudioBtn.setAttribute('aria-pressed', String(playing));
    });
  }

  // Simple carousel controls
  const cards = $$('#carousel .card');
  let current = cards.findIndex(c => c.classList.contains('active')) || 0;
  function showCard(index) {
    cards.forEach((c,i)=> c.classList.toggle('active', i===index));
    cards[index].focus();
  }
  $('#prevBtn')?.addEventListener('click', ()=> { current = (current - 1 + cards.length) % cards.length; showCard(current); });
  $('#nextBtn')?.addEventListener('click', ()=> { current = (current + 1) % cards.length; showCard(current); });

  // Allow arrow keys to navigate carousel
  document.addEventListener('keydown', (e) => {
    if (['ArrowLeft','ArrowRight'].includes(e.key)) {
      if (document.activeElement && document.activeElement.closest('#carousel')) {
        e.preventDefault();
        current = (e.key === 'ArrowRight') ? (current+1)%cards.length : (current-1+cards.length)%cards.length;
        showCard(current);
      }
    }
  });

  // Model placeholder accessible action
  $$('.model-placeholder').forEach(mp => {
    mp.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { mp.classList.toggle('active'); }
    });
    mp.addEventListener('click', ()=> mp.classList.toggle('active'));
  });
});
