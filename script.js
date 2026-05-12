const revealEls = document.querySelectorAll('.reveal');

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.18 });

revealEls.forEach(el => io.observe(el));

const counts = document.querySelectorAll('.count');
const animateCount = (el) => {
  const target = Number(el.dataset.target);
  const duration = 1200;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.floor(progress * target);
    el.textContent = value + (target === 38 || target === 99 ? '%' : '+');
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = 'true';
      animateCount(entry.target);
    }
  });
}, { threshold: 0.5 });

counts.forEach(c => statObserver.observe(c));

document.getElementById('demoBtn').addEventListener('click', () => {
  document.querySelector('.glass-card').animate([
    { transform: 'translateY(0px) scale(1)' },
    { transform: 'translateY(-8px) scale(1.02)' },
    { transform: 'translateY(0px) scale(1)' }
  ], {
    duration: 600,
    easing: 'ease-out'
  });
});
