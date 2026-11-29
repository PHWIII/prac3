import "normalize.css/normalize.css";
import "../styles/main.scss";

import burgerHoverIcon from "../assets/burger 1.svg";
import callHoverIcon from "../assets/call 1.svg";
import chatHoverIcon from "../assets/chat 1.svg";
import profileHoverIcon from "../assets/profile 1.svg";
import repairHoverIcon from "../assets/repair 1.svg";
import checkstatusHoverIcon from "../assets/checkstatus 1.svg";

import Swiper from 'swiper';
import { Pagination, Autoplay, FreeMode } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

const body = document.body;
const overlay = document.querySelector(".page-overlay");
const burger = document.querySelector(".header__button--type--burger");
const closeButton = document.querySelector(".sidebar__close");

const openMenu = () => {
  body.classList.add("menu-open");
  burger?.setAttribute("aria-expanded", "true");
};

const closeMenu = () => {
  body.classList.remove("menu-open");
  burger?.setAttribute("aria-expanded", "false");
};

burger?.addEventListener("click", openMenu);
closeButton?.addEventListener("click", closeMenu);
overlay?.addEventListener("click", closeMenu);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

const hoverIcons = {
  burger: burgerHoverIcon,
  call: callHoverIcon,
  chat: chatHoverIcon,
  profile: profileHoverIcon,
  repair: repairHoverIcon,
  checkstatus: checkstatusHoverIcon,
};

document.querySelectorAll("img[data-hover-icon]").forEach((icon) => {
  const defaultSrc = icon.getAttribute("src");
  const hoverSrc = hoverIcons[icon.dataset.hoverIcon];
  const target = icon.closest("a, button") || icon;

  if (!hoverSrc || !defaultSrc) return;

  const showHover = () => {
    icon.setAttribute("src", hoverSrc);
  };

  const showDefault = () => {
    icon.setAttribute("src", defaultSrc);
  };

  target.addEventListener("mouseenter", showHover);
  target.addEventListener("mouseleave", showDefault);
  target.addEventListener("focusin", showHover);
  target.addEventListener("focusout", showDefault);
});

document.querySelectorAll(".sidebar__link").forEach((link) => {
  link.addEventListener("click", () => {
    document
      .querySelector(".sidebar__link.is-active")
      ?.classList.remove("is-active");

    link.classList.add("is-active");

    document.querySelectorAll(".sidebar__link").forEach((item) => {
      item.removeAttribute("aria-current");
    });

    link.setAttribute("aria-current", "page");

    closeMenu();
  });
});

document.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    document
      .querySelector(".nav__link.nav__link--active")
      ?.classList.remove("nav__link--active");

    link.classList.add("nav__link--active");
  });
});

document.querySelectorAll(".sidebar__language").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".sidebar__language").forEach((item) => {
      item.setAttribute("aria-pressed", "false");
    });

    button.setAttribute("aria-pressed", "true");
  });
});

const cardText = document.querySelector('.card__text');
const cardMore = document.querySelector('.card__more');
const cardMoreText = document.querySelector('.card__more-text');

cardMore?.addEventListener('click', () => {
  const isExpanded = cardMore.getAttribute('aria-expanded') === 'true';

  cardMore.setAttribute('aria-expanded', String(!isExpanded));
  cardText?.classList.toggle('is-expanded', !isExpanded);

  if (cardMoreText) {
    cardMoreText.textContent = isExpanded
      ? 'Читать далее'
      : 'Скрыть';
  }
});


const brands = document.querySelector('.brands');
const brandItems = document.querySelectorAll('.brands__item');
const brandsMore = document.querySelector('.brands__more');
const brandsMoreText = document.querySelector('.brands__more-text');

const tabletWidth = 768;
const desktopWidth = 1120;

const getVisibleBrandsCount = () => {
  if (window.innerWidth >= desktopWidth) {
    return 8;
  }

  if (window.innerWidth >= tabletWidth) {
    return 6;
  }

  return brandItems.length;
};

const updateBrands = () => {
  const isExpanded = brands?.classList.contains('brands--expanded');
  const visibleCount = getVisibleBrandsCount();

  brandItems.forEach((item, index) => {
    item.classList.toggle(
      'is-hidden',
      window.innerWidth >= tabletWidth &&
      !isExpanded &&
      index >= visibleCount
    );
  });
};

updateBrands();

brandsMore?.addEventListener('click', () => {
  const isExpanded = brandsMore.getAttribute('aria-expanded') === 'true';

  brandsMore.setAttribute('aria-expanded', String(!isExpanded));
  brands?.classList.toggle('brands--expanded', !isExpanded);

  if (brandsMoreText) {
    brandsMoreText.textContent = isExpanded
      ? 'Показать все'
      : 'Скрыть';
  }

  updateBrands();
});

window.addEventListener('resize', updateBrands);

let brandsSwiper = null;

const mobileSwiper = window.matchMedia('(max-width: 529px)');

const updateBrandsSlider = () => {
  if (mobileSwiper.matches) {
    if (!brandsSwiper) {
      brandsSwiper = new Swiper('.brands__slider', {
        modules: [Pagination, Autoplay, FreeMode],

        slidesPerView: 'auto',
        spaceBetween: 16,

        loop: true,
        speed: 6000,

        freeMode: true,
        freeModeMomentum: false,

        autoplay: {
          delay: 0,
          disableOnInteraction: false,
        },

        pagination: {
          el: '.brands__pagination',
          clickable: true,
          type: 'bullets',
        },
      });
    }
  } else if (brandsSwiper) {
    brandsSwiper.destroy(true, true);
    brandsSwiper = null;

    const slider = document.querySelector('.brands__slider');
    const wrapper = slider?.querySelector('.brands__list');

    slider?.classList.remove('swiper-initialized', 'swiper-horizontal');
    wrapper?.removeAttribute('style');

    brandItems.forEach((item) => {
      item.removeAttribute('style');
      item.classList.remove('swiper-slide-active', 'swiper-slide-next', 'swiper-slide-prev');
    });
  }

  updateBrands();
};

updateBrandsSlider();

mobileSwiper.addEventListener('change', updateBrandsSlider);
