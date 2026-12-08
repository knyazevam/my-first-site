"use strict";

// В ПР № 3 сложные компоненты еще не программируются.
// Скрипт только подтверждает подключение и проверяет разметку будущих компонентов.
const preparedComponents = document.querySelectorAll("[data-js]");
const status = document.querySelector("[data-js-status]");

console.log(`Подготовлено компонентов: ${preparedComponents.length}`);

if (status) {
  status.textContent = `JavaScript подключен, найдено компонентов: ${preparedComponents.length}`;
  status.classList.add("status--ready");
}



const COOKIE_KEY = 'inkhouse_cookie_consent';
const cookieBanner = document.getElementById('cookieBanner');
const cookieForm = document.getElementById('cookieForm');

const form = document.querySelector('.form_1');
const formButton = document.querySelector('.info');
const overlay = document.querySelector('[data-js=overlay]');
const tags = document.querySelectorAll('.tag');
const cards = document.querySelectorAll('.card_art');











/*Форма в hero Ознакомиться*/ 

function openForm(){
  form.classList.add('is-open');
  form.hidden = false;
  overlay.hidden = false;
  document.body.classList.add('no-scroll');
}

function closeForm(){
  form.classList.remove('is-open');
  form.hidden = true;
  overlay.hidden = true;
  document.body.classList.remove('no-scroll');
}

formButton.addEventListener('click', function () {
  if (form.classList.contains('is-open')) {
    closeForm();
  } else {
    openForm();
  }
    
});


overlay.addEventListener('click', closeForm)






/*Переключение Карточек */


function filterCards(category) {
  const target = String(category).trim().toLowerCase();
  cards.forEach(card => {
    const cardCat = String(card.dataset.category || '').trim().toLowerCase();
    card.hidden = cardCat !== target;
  });
};

const initialTag = document.querySelector('.tag.is-active') || tags[0];
if (initialTag) {
  filterCards(initialTag.dataset.tab);
}

tags.forEach(tag => {
  tag.addEventListener('click', () => {
    tags.forEach(t => t.classList.remove('is-active'));
    tag.classList.add('is-active');
    const category = tag.dataset.tab;
    cards.forEach(card => {
      card.hidden = card.dataset.category !== category;
    });
  });
  
});



// COOKIE


if (cookieBanner && !localStorage.getItem(COOKIE_KEY)) {
  cookieBanner.hidden = false;
}


if (cookieForm) {
  cookieForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(cookieForm);  
    const consent = {
      necessary: true,
      analytics: formData.has('analytics'),
      marketing: formData.has('marketing'),
      date: new Date().toISOString()            
    };

    localStorage.setItem(COOKIE_KEY, JSON.stringify(consent));
    cookieBanner.hidden = true;

    if (consent.analytics) {
      console.log('Аналитика разрешена — можно подключать счётчики');
    }
    if (consent.marketing) {
      console.log('Маркетинг разрешён — можно подключать рекламу');
    }
  });
}


// Burger 320

const burger = document.querySelector('[data-js="burger"]');
const nav320 = document.querySelector('[data-js="nav_320"]');
const nav320Close = nav320 ? nav320.querySelector('img') : null;
// const reproduction = document.querySelector('[data-js="reproduction"]')

// stage.widthProperty().addEventListener((obs, oldVal,newVal) -> {
//   boolen isWideEnough = newVal.doubleValue() <= 500;
//   reproduction.setVisible(isWideEnough);
//   reproduction.setManaged(isWideEnough);
// });

if (burger && nav320) {
  // Открыть по бургеру в шапке
  burger.addEventListener('click', function () {
    nav320.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
  });

  // Закрыть по крестику 
  if (nav320Close) {
    nav320Close.style.cursor = 'pointer'; // чтобы было видно, что кликабельно
    nav320Close.addEventListener('click', function () {
      nav320.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  }

  // Закрыть при клике по ссылке (по желанию)
  nav320.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav320.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}





// Кнопки "В корзину" ->  "Добавлено"
const cartButtons = document.querySelectorAll('.cart');

cartButtons.forEach(button => {
  button.addEventListener('click', function () {
    if (button.textContent.trim() === 'В корзину') {
      button.textContent = 'Добавлено';
      button.classList.add('is-added');
    } else {
      button.textContent = 'В корзину';
      button.classList.remove('is-added');
    }
  });
});




const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));




// Кнопка "Ознакомиться" в promo
const promoButton = document.querySelector('.promo_button');
const promoExtra = document.querySelector('[data-js="promo_extra"]');

if (promoButton && promoExtra) {
  promoButton.addEventListener('click', function () {
    const isOpen = !promoExtra.hidden;

    if (isOpen) {
      promoExtra.hidden = true;
      promoButton.textContent = 'Ознакомиться';
    } else {
      promoExtra.hidden = false;
      promoButton.textContent = 'Закрыть';
    }
  });
}








function initAccordion() {
  const root = $('[data-js="accordion"]');
  if (!root) return;

  const items = $$('[data-js="accordion-item"]', root);

  items.forEach(item => {
    const trigger = $('[data-js="accordion-trigger"]', item);
    const panel   = $('[data-js="accordion-panel"]', item);
    if (!trigger || !panel) return;

    const panelId = panel.id || `accordion-panel-${Math.random().toString(36).slice(2, 8)}`;
    panel.id = panelId;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', panelId);
    panel.hidden = true;

    trigger.addEventListener('click', () => {
      const willOpen = panel.hidden;

      // Закрыть все пункты
      items.forEach(other => {
        const t = $('[data-js="accordion-trigger"]', other);
        const p = $('[data-js="accordion-panel"]', other);
        if (!t || !p) return;
        p.hidden = true;
        t.setAttribute('aria-expanded', 'false');
        other.classList.remove('is-open');
      });

      // Открыть текущий, если он был закрыт
      if (willOpen) {
        panel.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
        item.classList.add('is-open');
      }
    });
  });
}


function initSlider() {
  const root = $('[data-js="slider"]');
  if (!root) return;

  const slides  = $$('[data-js="slide"]', root);
  const prevBtn = $('[data-js="slider-prev"]', root);
  const nextBtn = $('[data-js="slider-next"]', root);
  const counter = $('[data-js="slider-counter"]', root);
  if (!slides.length) return;

  let index = 0;

  const render = () => {
    slides.forEach((s, i) => {
      const active = i === index;
      s.hidden = !active;
      s.setAttribute('aria-hidden', String(!active));
    });
    if (counter) counter.textContent = `${index + 1} / ${slides.length}`;
  };

  const go = (delta) => {
    index = (index + delta + slides.length) % slides.length;
    render();
  };

  prevBtn?.addEventListener('click', () => go(-1));
  nextBtn?.addEventListener('click', () => go(1));

  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  go(-1);
    if (e.key === 'ArrowRight') go(1);
  });

  render();
}








document.addEventListener('DOMContentLoaded', () => {
  initAccordion();
  initSlider();
});











