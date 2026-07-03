const menuButton = document.querySelector('.menu-button');
const menuDrawer = document.querySelector('.menu-drawer');

function closeMenu() {
  document.body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

menuDrawer.addEventListener('click', (event) => {
  if (event.target.matches('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -24px' });

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

const slider = document.querySelector('#project-slider');
const previousButton = document.querySelector('.slider-prev');
const nextButton = document.querySelector('.slider-next');

function slideProjects(direction) {
  const card = slider.querySelector('.project');
  const distance = card.getBoundingClientRect().width + 16;
  slider.scrollBy({ left: distance * direction, behavior: 'smooth' });
}

previousButton.addEventListener('click', () => slideProjects(-1));
nextButton.addEventListener('click', () => slideProjects(1));

const estimateForm = document.querySelector('#estimate-form');
const toast = document.querySelector('#form-toast');

estimateForm.addEventListener('submit', (event) => {
  event.preventDefault();
  estimateForm.reset();
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 5000);
});

document.querySelector('#year').textContent = new Date().getFullYear();
