// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(r => obs.observe(r));

// Counter animation
function animateCounter(el, target) {
  let start = 0;
  const dur = 1500;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / dur, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target) + (progress === 1 ? '+' : '');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target.querySelector('[data-count]');
      if (el) { animateCounter(el, parseInt(el.dataset.count)); statObs.unobserve(e.target); }
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat').forEach(s => statObs.observe(s));

// Form submit
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = '✓ Enquiry Sent!';
  btn.style.background = '#00aa44';
  setTimeout(() => {
    btn.textContent = 'Send Enquiry →';
    btn.style.background = '';
  }, 3000);
}
