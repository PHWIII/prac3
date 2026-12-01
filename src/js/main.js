import 'normalize.css/normalize.css'
import 'swiper/css'
import 'swiper/css/pagination'
import '../styles/main.scss'

import burgerHoverIcon from '../assets/burger 1.svg'
import callHoverIcon from '../assets/call 1.svg'
import chatHoverIcon from '../assets/chat 1.svg'
import profileHoverIcon from '../assets/profile 1.svg'
import repairHoverIcon from '../assets/repair 1.svg'
import checkstatusHoverIcon from '../assets/checkstatus 1.svg'

import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'

const body = document.body
const overlay = document.querySelector('.page-overlay')
const burger = document.querySelector('.header__button--type--burger')
const menuClose = document.querySelector('.sidebar__close')

const openMenu = () => {
  body.classList.add('menu-open')
  burger?.setAttribute('aria-expanded', 'true')
}

const closeMenu = () => {
  body.classList.remove('menu-open')
  burger?.setAttribute('aria-expanded', 'false')
}

burger?.addEventListener('click', () => {
  body.classList.contains('menu-open') ? closeMenu() : openMenu()
})
menuClose?.addEventListener('click', closeMenu)

const hoverIcons = {
  burger: burgerHoverIcon,
  call: callHoverIcon,
  chat: chatHoverIcon,
  profile: profileHoverIcon,
  repair: repairHoverIcon,
  checkstatus: checkstatusHoverIcon,
}

document.querySelectorAll('img[data-hover-icon]').forEach((icon) => {
  const defaultSrc = icon.getAttribute('src')
  const hoverSrc = hoverIcons[icon.dataset.hoverIcon]
  const target = icon.closest('a, button') || icon

  if (!defaultSrc || !hoverSrc) return

  target.addEventListener('mouseenter', () => icon.setAttribute('src', hoverSrc))
  target.addEventListener('mouseleave', () => icon.setAttribute('src', defaultSrc))
  target.addEventListener('focusin', () => icon.setAttribute('src', hoverSrc))
  target.addEventListener('focusout', () => icon.setAttribute('src', defaultSrc))
})

document.querySelectorAll('.sidebar__link').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelector('.sidebar__link.is-active')?.classList.remove('is-active')
    link.classList.add('is-active')

    document.querySelectorAll('.sidebar__link').forEach((item) => item.removeAttribute('aria-current'))
    link.setAttribute('aria-current', 'page')
    closeMenu()
  })
})

document.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelector('.nav__link.nav__link--active')?.classList.remove('nav__link--active')
    link.classList.add('nav__link--active')
  })
})

document.querySelectorAll('.sidebar__language').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.sidebar__language').forEach((item) => item.setAttribute('aria-pressed', 'false'))
    button.setAttribute('aria-pressed', 'true')
  })
})

// Expandable intro text
const cardText = document.querySelector('.card__text')
const cardMore = document.querySelector('.card__more')
const cardMoreText = document.querySelector('.card__more-text')

cardMore?.addEventListener('click', () => {
  const expanded = cardMore.getAttribute('aria-expanded') === 'true'
  cardMore.setAttribute('aria-expanded', String(!expanded))
  cardText?.classList.toggle('is-expanded', !expanded)
  if (cardMoreText) cardMoreText.textContent = expanded ? 'Читать далее' : 'Скрыть'
})

// Side panels
const modals = {
  callback: document.querySelector('#modal-callback'),
  feedback: document.querySelector('#modal-feedback'),
}

let activeModal = null
let lastFocusedElement = null

const closeModal = () => {
  if (!activeModal) return

  activeModal.classList.remove('modal--open')
  activeModal.setAttribute('aria-hidden', 'true')
  body.classList.remove('modal-open')
  activeModal = null
  lastFocusedElement?.focus({ preventScroll: true })
}

const openModal = (name, trigger) => {
  const modal = modals[name]
  if (!modal) return

  closeMenu()
  closeModal()

  lastFocusedElement = trigger || document.activeElement
  activeModal = modal
  modal.classList.add('modal--open')
  modal.setAttribute('aria-hidden', 'false')
  body.classList.add('modal-open')
  modal.querySelector('input, textarea')?.focus({ preventScroll: true })
}

document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault()
    openModal(trigger.dataset.modalOpen, trigger)
  })
})

Object.values(modals).forEach((modal) => {
  modal?.querySelector('.modal__close')?.addEventListener('click', closeModal)
  modal?.querySelector('.modal__form')?.addEventListener('submit', (event) => {
    event.preventDefault()
    event.currentTarget.reset()
    closeModal()
  })
})

overlay?.addEventListener('click', () => {
  closeMenu()
  closeModal()
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu()
    closeModal()
  }
})

// Show-more grids on tablet and desktop
const BREAKPOINT_TABLET = 768
const BREAKPOINT_DESKTOP = 1120

const initShowMore = (block, tabletCount, desktopCount) => {
  const section = document.querySelector(`.${block}`)
  const items = section ? [...section.querySelectorAll(`.${block}__item`)] : []
  const button = section?.querySelector(`.${block}__more`)
  const buttonText = section?.querySelector(`.${block}__more-text`)

  if (!section || !items.length || !button) return

  const update = () => {
    const expanded = button.getAttribute('aria-expanded') === 'true'
    const width = window.innerWidth
    const limit = width >= BREAKPOINT_DESKTOP ? desktopCount : tabletCount
    const shouldCollapse = width >= BREAKPOINT_TABLET && !expanded

    items.forEach((item, index) => {
      item.classList.toggle(`${block}__item--hidden`, shouldCollapse && index >= limit)
    })

    button.hidden = width < BREAKPOINT_TABLET
  }

  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true'
    button.setAttribute('aria-expanded', String(!expanded))
    section.classList.toggle(`${block}--expanded`, !expanded)
    if (buttonText) buttonText.textContent = expanded ? 'Показать все' : 'Скрыть'
    update()
  })

  window.addEventListener('resize', update)
  update()
}

initShowMore('brands', 6, 8)
initShowMore('types', 3, 4)

// Swiper exists only on mobile. No autoplay: the user controls every slide.
const mobileQuery = window.matchMedia(`(max-width: ${BREAKPOINT_TABLET - 1}px)`)
const sliderConfigs = [
  ['.brands__slider', '.brands__pagination'],
  ['.types__slider', '.types__pagination'],
  ['.prices__slider', '.prices__pagination'],
]
let mobileSliders = []

const enableMobileSliders = () => {
  if (mobileSliders.length) return
  mobileSliders = sliderConfigs
    .filter(([selector]) => document.querySelector(selector))
    .map(([selector, pagination]) => new Swiper(selector, {
      modules: [Pagination],
      slidesPerView: 'auto',
      centeredSlides: true,
      spaceBetween: 16,
      loop: true,
      speed: 300,
      allowTouchMove: true,
      pagination: {
        el: pagination,
        clickable: true,
      },
    }))
}

const disableMobileSliders = () => {
  mobileSliders.forEach((slider) => slider.destroy(true, true))
  mobileSliders = []
}

const syncSliders = () => {
  if (mobileQuery.matches) enableMobileSliders()
  else disableMobileSliders()
}

syncSliders()
mobileQuery.addEventListener('change', syncSliders)
