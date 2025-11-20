import '../scss/main.scss';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';

// Общая логика открытия/закрытия выезжающего aside на мобильных устройствах
(function () {
  const burger = document.querySelector('.main-header__burger');
  const sidebar = document.querySelector('.sidebar');
  const MAX_OVERLAY_WIDTH = 1365;

  let overlay = null;
  function ensureOverlay() {
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', closeSidebar);
    }
    return overlay;
  }

  function shouldUseOverlay() {
    return window.innerWidth <= MAX_OVERLAY_WIDTH;
  }

  function openSidebar(event) {
    if (!shouldUseOverlay() || !sidebar) return;
    if (event) event.preventDefault();
    const overlayEl = ensureOverlay();
    sidebar.classList.add('sidebar--open');
    overlayEl.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove('sidebar--open');
    overlay?.classList.remove('active');
    document.body.style.overflow = '';
  }

  burger?.addEventListener('click', openSidebar);
  
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeSidebar();
    }
  });

  window.addEventListener('resize', () => {
    if (!shouldUseOverlay()) {
      closeSidebar();
    }
  });
})();

// Тогглеры "Показать все" / "Скрыть" для блоков брендов и устройств
function setupShowAllToggles() {
  document.querySelectorAll('.brands__toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const brandsSection = btn.closest('.brands');
      if (!brandsSection) return;
      const expanded = brandsSection.classList.toggle('brands--expanded');
      btn.classList.toggle('toggle--active', expanded);
      btn.textContent = expanded ? 'Скрыть' : 'Показать все';
    });
  });

  document.querySelectorAll('.devices__toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const devicesSection = btn.closest('.devices');
      if (!devicesSection) return;
      const expanded = devicesSection.classList.toggle('devices--expanded');
      btn.classList.toggle('toggle--active', expanded);
      btn.textContent = expanded ? 'Скрыть' : 'Показать все';
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupShowAllToggles);
} else {
  setupShowAllToggles();
}

(function () {
  const MOBILE_MEDIA_QUERY = window.matchMedia('(max-width: 767px)');
  const moreLink = document.querySelector('.main-info__more');
  const mainInfo = document.querySelector('.main-info__text');

  function setupReadMore() {
    if (!moreLink || !mainInfo) return;

    moreLink.addEventListener('click', (e) => {
      e.preventDefault();
      const isExpanded = mainInfo.classList.toggle('main-info--expanded');
      moreLink.textContent = isExpanded ? 'Скрыть' : 'читать далее';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupReadMore);
  } else {
    setupReadMore();
  }
})();

// Инициализация слайдеров Swiper только для мобильной версии
(function () {
  const MOBILE_MEDIA_QUERY = window.matchMedia('(max-width: 767px)');
  const swiperInstances = {};

  Swiper.use([Pagination]);

  const swiperConfigs = [
    {
      selector: '.logos__swiper',
      instanceKey: 'logos',
      options: {
        slidesPerView: 1.2,
        spaceBetween: 16,
        pagination: {
          el: '.logos__pagination',
          clickable: true,
        },
        watchOverflow: true,
      },
    },
    {
      selector: '.info__swiper',
      instanceKey: 'info',
      options: {
        slidesPerView: 1.2,
        spaceBetween: 16,
        pagination: {
          el: '.info__pagination',
          clickable: true,
        },
        watchOverflow: true,
      },
    },
    {
      selector: '.prices__swiper',
      instanceKey: 'prices',
      options: {
        slidesPerView: 1,
        spaceBetween: 16,
        pagination: {
          el: '.prices__pagination',
          clickable: true,
        },
        autoHeight: true,
        watchOverflow: true,
      },
    },
  ];

  function initSwipersIfNeeded() {
    if (typeof Swiper === 'undefined') {
      return;
    }

    if (MOBILE_MEDIA_QUERY.matches) {
      swiperConfigs.forEach(({ selector, instanceKey, options }) => {
        if (!swiperInstances[instanceKey] && document.querySelector(selector)) {
          swiperInstances[instanceKey] = new Swiper(selector, options);
        }
      });
    } else {
      Object.keys(swiperInstances).forEach((key) => {
        swiperInstances[key]?.destroy(true, true);
        delete swiperInstances[key];
      });
    }
  }

  const initOnDomReady = () => initSwipersIfNeeded();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOnDomReady);
  } else {
    initOnDomReady();
  }

  MOBILE_MEDIA_QUERY.addEventListener('change', initSwipersIfNeeded);
})();
