'use strict';

// As âncoras, fotos e consultas do catálogo também funcionam sem este arquivo.
const header = document.querySelector('.masthead');
const menu = header.querySelector('.menu');
const nav = document.getElementById('nav');
const mobile = matchMedia('(max-width: 799px)');
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));

function setOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

function layoutMenu() {
  setOpen(false);
  menu.hidden = !mobile.matches;
}

menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setOpen(open);
  if (open) links[0].focus({ preventScroll: true });
});
header.addEventListener('click', event => {
  if (event.target.closest('a')) setOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setOpen(false);
    menu.focus();
  }
});
function dismiss(event) {
  if (!header.contains(event.target)) setOpen(false);
}
document.addEventListener('pointerdown', dismiss);
document.addEventListener('focusin', dismiss);
mobile.addEventListener('change', layoutMenu);
layoutMenu();
header.classList.add('enhanced');

let current;
function updateSection() {
  let index = 0;
  const trigger = Math.max(innerHeight * 0.3, header.offsetHeight + 10);
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= trigger) index = i;
  });
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) index = links.length - 1;
  if (current !== index) {
    links.forEach(link => link.removeAttribute('aria-current'));
    links[index].setAttribute('aria-current', 'location');
    current = index;
  }
}

const catalog = document.getElementById('equipamentos');
const track = document.getElementById('maquinas');
const products = Array.from(track.children);
const controls = catalog.querySelector('.controls');
const [previous, next] = controls.querySelectorAll('button');
const statusText = catalog.querySelector('#status');

function step() {
  return products[1].offsetLeft - products[0].offsetLeft;
}

function updateTrack() {
  const width = step();
  if (width <= 0) return; // O navegador ainda pode estar calculando o layout.
  const max = track.scrollWidth - track.clientWidth;
  controls.hidden = max < 2;
  previous.disabled = track.scrollLeft < 2;
  next.disabled = track.scrollLeft >= max - 2;
  const index = Math.min(products.length - 1, Math.max(0, Math.round(track.scrollLeft / width)));
  const title = products[index].querySelector('h3').textContent;
  if (statusText.textContent !== title) statusText.textContent = title;
}

function slide(by) {
  const width = step();
  if (width <= 0) return;
  const index = Math.round(track.scrollLeft / width);
  track.scrollTo({ left: (index + by) * width });
}
previous.addEventListener('click', () => slide(-1));
next.addEventListener('click', () => slide(1));
track.addEventListener('scroll', updateTrack, { passive: true });
track.addEventListener('keydown', event => {
  if (event.target !== track) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    slide(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
catalog.classList.add('enhanced');

function sync() {
  updateSection();
  updateTrack();
}
if ('ResizeObserver' in window) new ResizeObserver(updateTrack).observe(track);
addEventListener('resize', sync);
addEventListener('pageshow', sync);
addEventListener('scroll', updateSection, { passive: true });
sync();

// Um único diálogo mostra a foto ampliada e reutiliza o conteúdo do cartão.
const dialog = document.querySelector('dialog');
if (typeof dialog.showModal === 'function') {
  const preview = dialog.querySelector('.preview');
  const title = dialog.querySelector('h2');
  const description = dialog.querySelector('p');
  const inquiry = dialog.querySelector('a');
  const [before, after] = dialog.querySelectorAll('.controls button');
  let index = 0;

  function showProduct(n) {
    index = (n + products.length) % products.length;
    const card = products[index];
    const photo = card.querySelector('.photo');
    const image = photo.querySelector('img').cloneNode();
    // Conservar uma foto responsiva em conexões com economia de dados.
    image.loading = 'eager';
    image.sizes = '(max-width: 740px) 90vw, 470px';
    if (!navigator.connection?.saveData) {
      image.removeAttribute('srcset');
      image.src = photo.href;
    }
    preview.replaceChildren(image);
    title.textContent = card.querySelector('h3').textContent;
    description.textContent = card.querySelector('p').textContent;
    inquiry.href = card.querySelector('.inquiry').href;
  }

  products.forEach((card, i) => {
    const photo = card.querySelector('.photo');
    photo.setAttribute('aria-haspopup', 'dialog');
    photo.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showProduct(i);
      dialog.showModal();
    });
  });
  before.addEventListener('click', () => showProduct(index - 1));
  after.addEventListener('click', () => showProduct(index + 1));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') showProduct(index + 1);
    if (event.key === 'ArrowLeft') showProduct(index - 1);
  });
  let start;
  preview.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  preview.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      showProduct(index + (dx < 0 ? 1 : -1));
    }
    start = null;
  }, { passive: true });
}

function revealDetails() {
  if (location.hash === '#epis') document.getElementById('epis').open = true;
}
addEventListener('hashchange', revealDetails);
revealDetails();
