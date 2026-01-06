// ============================================================
// CONSTANTS & UTILITIES
// ============================================================
const MOBILE_BREAKPOINT = 440;
const MENU_HIDE_DELAY = 200;
const PANEL_PADDING = 20;

const isMobile = () => window.innerWidth <= MOBILE_BREAKPOINT;
const isDesktop = () => window.innerWidth > MOBILE_BREAKPOINT;

// ============================================================
// HAMBURGER MENU (MOBILE)
// ============================================================
const initHamburgerMenu = () => {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const menuItems = document.querySelectorAll('.menu-item');

  if (!hamburger || !navMenu) return;

  const closeMenu = () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('show');
    menuItems.forEach(item => item.classList.remove('active'));
  };

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('show');
  });

  menuItems.forEach(item => {
    const navLink = item.querySelector('.nav-link');
    if (!navLink) return;

    navLink.addEventListener('click', (e) => {
      if (!isMobile()) return;

      e.preventDefault();
      e.stopPropagation();

      menuItems.forEach(otherItem => {
        if (otherItem !== item) otherItem.classList.remove('active');
      });

      item.classList.toggle('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (isMobile() && !e.target.closest('.main-nav')) {
      closeMenu();
    }
  });

  // Reset menu on resize
  window.addEventListener('resize', () => {
    if (isDesktop()) closeMenu();
  });

  // Prevent menu close on internal clicks
  navMenu.addEventListener('click', (e) => {
    if (e.target === navMenu) e.stopPropagation();
  });

  document.querySelectorAll('.mega-menu').forEach(menu => {
    menu.addEventListener('click', (e) => e.stopPropagation());
  });
};

// ============================================================
// TOUR BUTTON DROPDOWN (MOBILE)
// ============================================================
const initTourButtons = () => {
  const tourColumns = document.querySelectorAll('.tour-column');

  tourColumns.forEach(column => {
    const tourBtn = column.querySelector('.tour-btn');
    if (!tourBtn) return;

    tourBtn.addEventListener('click', (e) => {
      if (!isMobile()) return;

      e.preventDefault();
      e.stopPropagation();

      tourColumns.forEach(otherColumn => {
        if (otherColumn !== column) otherColumn.classList.remove('active');
      });

      column.classList.toggle('active');
    });
  });
};

// ============================================================
// DESKTOP MEGA MENU (HOVER)
// ============================================================
const initMegaMenu = () => {
  const menuItems = document.querySelectorAll('.menu-item');

  menuItems.forEach(item => {
    const navLink = item.querySelector('.nav-link');
    const megaMenu = item.querySelector('.mega-menu');
    if (!navLink || !megaMenu) return;

    let hideTimeout;

    const showMenu = () => {
      if (!isDesktop()) return;

      document.querySelectorAll('.mega-menu.show').forEach(menu => {
        if (menu !== megaMenu) menu.classList.remove('show');
      });

      clearTimeout(hideTimeout);
      megaMenu.classList.add('show');
    };

    const hideMenu = () => {
      if (!isDesktop()) return;
      hideTimeout = setTimeout(() => megaMenu.classList.remove('show'), MENU_HIDE_DELAY);
    };

    navLink.addEventListener('mouseenter', showMenu);
    navLink.addEventListener('mouseleave', hideMenu);
    megaMenu.addEventListener('mouseenter', showMenu);
    megaMenu.addEventListener('mouseleave', hideMenu);
  });
};

// ============================================================
// TRIP FINDER & FAST ENQUIRY TABS
// ============================================================
const initTabs = () => {
  const tripTab = document.querySelector('.tab:nth-child(1)');
  const enquiryTab = document.querySelector('.tab:nth-child(2)');
  const tripForm = document.querySelector('.search-box .search-form');
  const enquiryForm = document.querySelector('.enquiry-form');

  if (!tripForm || !enquiryForm) return;

  const showForm = (formToShow, formToHide, activeTab, inactiveTab) => {
    formToShow.classList.toggle('show');
    formToHide.classList.remove('show');
    activeTab.classList.add('active');
    if (inactiveTab) inactiveTab.classList.remove('active');
  };

  tripForm.classList.remove('show');
  enquiryForm.classList.remove('show');

  if (tripTab) {
    tripTab.addEventListener('click', () =>
      showForm(tripForm, enquiryForm, tripTab, enquiryTab)
    );
  }

  if (enquiryTab) {
    enquiryTab.addEventListener('click', () =>
      showForm(enquiryForm, tripForm, enquiryTab, tripTab)
    );
  }
};

// ============================================================
// CUSTOM SELECT
// ============================================================
const initCustomSelect = () => {
  const selects = document.querySelectorAll('.custom-select');

  selects.forEach(select => {
    const selected = select.querySelector('.selected');
    const options = select.querySelector('.options');
    if (!selected || !options) return;

    selected.addEventListener('click', (e) => {
      e.stopPropagation();
      select.classList.toggle('open');
    });

    options.querySelectorAll('li').forEach(option => {
      option.addEventListener('click', (e) => {
        e.stopPropagation();
        selected.childNodes[0].nodeValue = option.textContent + ' ';
        selected.classList.add('selected-active');
        select.classList.remove('open');
      });
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.custom-select.open').forEach(sel =>
      sel.classList.remove('open')
    );
  });
};

// ============================================================
// CUSTOM SELECTS (ALTERNATIVE)
// ============================================================
const initCustomSelects = () => {
  const customSelects = document.querySelectorAll('.custom-selects');

  customSelects.forEach(select => {
    const trigger = select.querySelector('.custom-selects-trigger');
    const options = select.querySelectorAll('.custom-selects-option');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      customSelects.forEach(s => {
        if (s !== select) s.classList.remove('open');
      });
      select.classList.toggle('open');
    });

    options.forEach(option => {
      option.addEventListener('click', () => {
        const text = option.textContent;
        const triggerSpan = trigger.querySelector('span');

        if (triggerSpan) triggerSpan.textContent = text;

        options.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        select.classList.remove('open');
      });
    });
  });

  document.addEventListener('click', () => {
    customSelects.forEach(select => select.classList.remove('open'));
  });
};

// ============================================================
// DESTINATION CARDS
// ============================================================
const initDestinationCards = () => {
  const main = document.querySelector('.destination-main');
  const cards = document.querySelectorAll('.destination-card');

  if (!main || cards.length === 0) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      if (card.classList.contains('active')) return;

      main.classList.add('shrink');
      cards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });

  main.addEventListener('click', () => {
    if (main.classList.contains('shrink')) {
      main.classList.remove('shrink');
      cards.forEach(c => c.classList.remove('active'));
    }
  });
};

// ============================================================
// IMAGE GALLERY (TRAVEL & ITINERARY)
// ============================================================
const initImageGallery = () => {
  const containers = document.querySelectorAll('.travle-image, .itinerary-image');

  containers.forEach(container => {
    const items = container.querySelectorAll('.item');

    items.forEach((item, index) => {
      item.addEventListener('click', () => {
        container.className = container.className.replace(/\bactive-\d+\b/g, '');
        container.classList.add(`active-${index + 1}`);
      });
    });
  });
};

// ============================================================
// ACCORDION
// ============================================================
const initAccordion = () => {
  const accordions = document.querySelectorAll('.accordion');

  accordions.forEach(accordion => {
    accordion.addEventListener('click', function () {
      this.classList.toggle('active');

      const panel = this.nextElementSibling;
      if (!panel) return;

      if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
        panel.style.paddingTop = null;
        panel.style.paddingBottom = null;
      } else {
        panel.style.paddingTop = `${PANEL_PADDING}px`;
        panel.style.paddingBottom = `${PANEL_PADDING}px`;
        panel.style.maxHeight = `${panel.scrollHeight + PANEL_PADDING * 2}px`;
      }
    });
  });
};

// ============================================================
// ACCORDION HEADERS
// ============================================================
const initAccordionHeaders = () => {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', function () {
      const item = this.parentElement;
      const wasActive = item.classList.contains('active');

      document.querySelectorAll('.accordion-item').forEach(i =>
        i.classList.remove('active')
      );

      if (!wasActive) item.classList.add('active');
    });
  });
};

// ============================================================
// REVIEW MODAL
// ============================================================
const initReviewModal = () => {
  window.openModal = () => {
    const modal = document.getElementById('reviewModal');
    if (!modal) return;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeModal = (event) => {
    if (!event || event.target.id === 'reviewModal' ||
      event.target.classList.contains('close-btn')) {
      const modal = document.getElementById('reviewModal');
      if (!modal) return;

      modal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') window.closeModal();
  });
};

// ============================================================
// REVIEW TABS
// ============================================================
const initReviewTabs = () => {
  const tabButtons = document.querySelectorAll('.review-tabs button');

  tabButtons.forEach(button => {
    button.addEventListener('click', function () {
      tabButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
    });
  });
};

// ============================================================
// PAGINATION
// ============================================================
const initPagination = () => {
  const paginationButtons = document.querySelectorAll('.pagination button');

  paginationButtons.forEach(button => {
    button.addEventListener('click', function () {
      if (this.textContent.match(/\d/)) {
        paginationButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
};

// ============================================================
// IMAGE SWAP FUNCTION
// ============================================================
window.swapImage = (smallImg) => {
  const mainImg = document.getElementById('mainImage');
  if (!mainImg) return;

  const oldMainSrc = mainImg.src;
  const oldMainAlt = mainImg.alt;

  const oldSmallSrc = smallImg.src;
  const oldSmallAlt = smallImg.alt;

  mainImg.style.opacity = 0;

  setTimeout(() => {
    mainImg.src = oldSmallSrc;
    mainImg.alt = oldSmallAlt;

    smallImg.src = oldMainSrc;
    smallImg.alt = oldMainAlt;

    mainImg.style.opacity = 1;
  }, 150);
};

// ============================================================
// SCROLL TO SECTION (5 BUTTONS)
// ============================================================
const initScrollButtons = () => {
  const buttons = document.querySelectorAll('.nam-nut .btn-1');

  // Mapping button text to section selector
  const sectionMap = {
    'Overview': '.overview',
    'Itinerary': '.itinerary-map',
    'Price & Policy': '.price-policy',
    'Terms & Conditions': '.term-conditions',
    'Personalize this tour': '.personalize-section',
    'Travel Ideas': '.ideas-map',
    'When to Go': '.when-go',
    'Where to Go': '.where-go',
    'Cuisine': '.cuisine',
    'Travel Tips': '.tips'
  };

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const buttonText = button.textContent.trim();
      const sectionSelector = sectionMap[buttonText];

      if (sectionSelector) {
        const section = document.querySelector(sectionSelector);
        if (section) {
          // Scroll with smooth behavior
          section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });

          // Optional: Add active class to clicked button
          buttons.forEach(btn => btn.classList.remove('active'));
          button.classList.add('active');
        }
      }
    });
  });
};

// ============================================================
// NEW CUSTOM SELECT
// ============================================================
const initNewCustomSelect = () => {
  document.querySelectorAll('.custom-select-container').forEach(container => {
    const trigger = container.querySelector('.custom-select-trigger');
    const options = container.querySelectorAll('.custom-option');
    const hiddenInput = container.querySelector('input[type="hidden"]');
    
    if (!trigger) return; // Bảo vệ nếu không tìm thấy trigger

    const labelText = trigger.querySelector('span');

    trigger.addEventListener('click', (e) => {
      e.stopPropagation(); // Ngăn sự kiện click lan ra window
      document.querySelectorAll('.custom-select-container').forEach(other => {
        if (other !== container) other.classList.remove('open');
      });
      container.classList.toggle('open');
    });

    options.forEach(option => {
      option.addEventListener('click', () => {
        const value = option.getAttribute('data-value');
        const text = option.textContent;

        if (labelText) {
            labelText.textContent = text;
            labelText.style.color = "#333";
        }
        if (hiddenInput) hiddenInput.value = value;

        container.classList.remove('open');
        options.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
      });
    });
  });

  // Đóng khi click ra ngoài
  window.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select-container')) {
      document.querySelectorAll('.custom-select-container').forEach(c => c.classList.remove('open'));
    }
  });
};

// ============================================================
// INITIALIZE ALL
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initHamburgerMenu();
  initTourButtons();
  initMegaMenu();
  initTabs();
  initCustomSelect();
  initCustomSelects();
  initDestinationCards();
  initImageGallery();
  initAccordion();
  initAccordionHeaders();
  initReviewModal();
  initReviewTabs();
  initPagination();
  initScrollButtons(); // Add scroll functionality
  initNewCustomSelect();
});