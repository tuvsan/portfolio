document.documentElement.classList.add('js');

const revealEls = document.querySelectorAll('.reveal:not(.hero-stage)');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

const video = document.querySelector('.phone-video');
const toggle = document.querySelector('.phone-play-toggle');
const phoneFrame = document.querySelector('.phone-frame');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (video && toggle && phoneFrame) {
  let userPaused = false;

  const syncUi = () => {
    const isPaused = video.paused;
    toggle.textContent = isPaused ? '▶' : '❚❚';
    toggle.setAttribute('aria-label', isPaused ? 'Spela video' : 'Pausa video');
    phoneFrame.classList.toggle('is-paused', isPaused);
  };

  const play = () => video.play().catch(() => {});

  const userToggle = () => {
    if (video.paused) {
      userPaused = false;
      play();
    } else {
      userPaused = true;
      video.pause();
    }
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    userToggle();
  });

  phoneFrame.addEventListener('click', userToggle);

  video.addEventListener('play', syncUi);
  video.addEventListener('pause', syncUi);
  syncUi();

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!userPaused) play();
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.5 });
    videoObserver.observe(video);
  }
}


// Liten textmeny dyker upp när man scrollat förbi toppen
(function () {
  const lateNav = document.querySelector('.top-nav--late');
  if (!lateNav) return;
  function onScroll() {
    lateNav.classList.toggle('is-shown', window.scrollY > window.innerHeight * 0.7);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();

// Skrivmaskinseffekt för "Portfolio" under namnet
(function () {
  const el = document.querySelector('.tw-text');
  const caret = document.querySelector('.tw-caret');
  if (!el) return;
  const text = el.dataset.text || '';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = text;
    if (caret) caret.classList.add('is-done');
    return;
  }
  let i = 0;
  function type() {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) {
      setTimeout(type, 110 + Math.random() * 70);
    } else if (caret) {
      setTimeout(() => caret.classList.add('is-done'), 2200);
    }
  }
  setTimeout(type, 700);
})();
