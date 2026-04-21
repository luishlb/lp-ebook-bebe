/* =====================
   PRIMEIROS MESES DO BEBÊ
   main.js
   ===================== */

document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initScrollAnimations();
  initContadores();
  initFaq();
});

/* Garante scroll suave em todos os links âncora */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* Revela elementos .anim quando entram no viewport */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('anim--visivel');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('#hero .anim').forEach(el => {
    el.classList.add('anim--visivel');
  });

  document.querySelectorAll('.anim:not(#hero .anim)').forEach(el => observer.observe(el));
}

/* Contadores animados na seção Stats */
function initContadores() {
  const nums = document.querySelectorAll('.stats__num');
  if (!nums.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      const duration = 1400;
      const step = target / (duration / 16);
      let current = 0;

      const tick = () => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current);
        if (current < target) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  nums.forEach(el => observer.observe(el));
}

/* Accordion do FAQ */
function initFaq() {
  document.querySelectorAll('.faq__pergunta').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq__item');
      const isAberto = item.classList.contains('faq__item--aberto');

      document.querySelectorAll('.faq__item--aberto').forEach(aberto => {
        aberto.classList.remove('faq__item--aberto');
        aberto.querySelector('.faq__pergunta').setAttribute('aria-expanded', 'false');
      });

      if (!isAberto) {
        item.classList.add('faq__item--aberto');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}
