/**
 * DEOSAI EXPEDITIONS - Master Interactive Engine
 * Cumulative Implementation for All 4 Members:
 * 1. GoWander Arched Curved Destination Carousel & Dual-Currency Switcher
 * 2. Destinations Search/Filter & Yellow Quick View Sticky Note Popup
 * 3. Skardu Travel Modes, Swat Seasonal Tabs & Fairy Meadows 4-State Trek Planner
 * 4. Traveler Reviews System (Filter, Helpful Votes, Star Modal & Bottom CTA)
 * 5. Member 3 (Ali Abbas): Chitral Permit Modal, Tour Packages Search/Range/Save, & 5-State Custom Trip Planner
 * 6. Member 4 (M. Nuaman Nazir): Blog Search/Load More, Travel Tips Safety FAQ, & 4-State Contact/Booking Form
 */

document.addEventListener('DOMContentLoaded', () => {
  initArchedHeroCarousel();
  initCurrencySwitcher();
  initTripCalculator();
  initNavbarScroll();
  initTourFilters();
  initDestinationFilter();
  initBookingPage();
  initPlannerForm();
  initReviewForm();
  initSkarduTravelModes();
  initSwatSeasonTabs();
  initFairyMeadowsPacking();
  initTrekPlanner();
  initChitralPermitModal();
  initBlogStories();
});

/* ==========================================================================
   1. The GoWander-Style Arched Curved Carousel Engine
   ========================================================================== */
const DESTINATIONS = [
  {
    id: 0,
    title: "Passu Cones",
    subtitle: "Cathedral peaks towering over the ancient Silk Road, Attabad Lake, and apricot orchards.",
    location: "Hunza Valley, Gilgit-Baltistan",
    rating: "★ 4.98 (340+ Reviews)",
    link: "pages/hunza.html",
    bg: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80",
    thumb: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80",
    elevation: "2,500m"
  },
  {
    id: 1,
    title: "Deosai Plains",
    subtitle: "The Land of Giants. Earth's second-highest plateau of wildflowers, Sheosar Lake, and brown bears.",
    location: "Skardu & Baltistan",
    rating: "★ 4.96 (280+ Reviews)",
    link: "pages/skardu.html",
    bg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80",
    thumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    elevation: "4,114m"
  },
  {
    id: 2,
    title: "Fairy Meadows",
    subtitle: "Cliffside jeep tracks climbing to pine-scented meadows beneath the 8,126m ice wall of Nanga Parbat.",
    location: "Diamer District, Gilgit-Baltistan",
    rating: "★ 4.99 (410+ Reviews)",
    link: "pages/fairy-meadows.html",
    bg: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
    thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80",
    elevation: "3,300m"
  },
  {
    id: 3,
    title: "Chitral & Kalash",
    subtitle: "Ancient Kalash valleys, vibrant seasonal festivals, Shandur Polo Pass, and the shadow of Tirich Mir.",
    location: "Hindu Kush, Khyber Pakhtunkhwa",
    rating: "★ 4.95 (220+ Reviews)",
    link: "pages/chitral.html",
    bg: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80",
    thumb: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&q=80",
    elevation: "3,700m"
  },
  {
    id: 4,
    title: "Swat & Kalam",
    subtitle: "The Switzerland of the East. Crystal alpine lakes, cedar forests, Malam Jabba ski slopes, and Buddhist relics.",
    location: "Khyber Pakhtunkhwa",
    rating: "★ 4.92 (310+ Reviews)",
    link: "pages/swat.html",
    bg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80",
    thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
    elevation: "2,000m"
  }
];

let activeIndex = 0;
const TOTAL = DESTINATIONS.length;

function initArchedHeroCarousel() {
  const cards = document.querySelectorAll('.curved-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const targetIndex = parseInt(card.dataset.index, 10);
      if (targetIndex === activeIndex) {
        const dest = DESTINATIONS[targetIndex];
        if (dest && dest.link) window.location.href = dest.link;
      } else {
        setActiveDestination(targetIndex);
      }
    });
  });

  const prevBtn = document.querySelector('.carousel-nav-btn.prev-btn');
  const nextBtn = document.querySelector('.carousel-nav-btn.next-btn');
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setActiveDestination((activeIndex - 1 + TOTAL) % TOTAL);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setActiveDestination((activeIndex + 1) % TOTAL);
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') setActiveDestination((activeIndex + 1) % TOTAL);
    else if (e.key === 'ArrowLeft') setActiveDestination((activeIndex - 1 + TOTAL) % TOTAL);
  });

  const track = document.querySelector('.arched-carousel-wrapper');
  if (track) {
    let touchStartX = 0;
    let touchStartTime = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartTime = Date.now();
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      const timeDiff = Date.now() - touchStartTime;
      if (Math.abs(diff) > 35 && timeDiff < 600) {
        setActiveDestination(diff > 0 ? (activeIndex + 1) % TOTAL : (activeIndex - 1 + TOTAL) % TOTAL);
      }
    });
  }

  setActiveDestination(0);
}

function setActiveDestination(newIndex) {
  activeIndex = newIndex;
  const cards = document.querySelectorAll('.curved-card');
  const bgLayers = document.querySelectorAll('.hero-bg-layer');
  const titleEl = document.getElementById('hero-title');
  const descEl = document.getElementById('hero-desc');
  const ctaBtn = document.getElementById('hero-cta');
  const locEl = document.getElementById('hero-location');
  const ratingEl = document.getElementById('hero-rating');

  const data = DESTINATIONS[newIndex];
  if (!data) return;

  cards.forEach(card => {
    const cardIndex = parseInt(card.dataset.index, 10);
    let delta = (cardIndex - activeIndex + TOTAL) % TOTAL;
    if (delta > 2) delta -= TOTAL;

    card.className = 'curved-card';
    if (delta === 0) card.classList.add('slot-center');
    else if (delta === -1) card.classList.add('slot-left');
    else if (delta === -2) card.classList.add('slot-far-left');
    else if (delta === 1) card.classList.add('slot-right');
    else if (delta === 2) card.classList.add('slot-far-right');
    else card.classList.add('slot-hidden');
  });

  bgLayers.forEach((layer, i) => layer.classList.toggle('is-active', i === newIndex));

  if (titleEl && descEl && ctaBtn) {
    titleEl.style.opacity = '0';
    titleEl.style.transform = 'translateY(15px)';
    setTimeout(() => {
      titleEl.textContent = data.title;
      descEl.textContent = data.subtitle;
      ctaBtn.href = data.link;
      ctaBtn.textContent = `Explore ${data.title} →`;
      titleEl.style.opacity = '1';
      titleEl.style.transform = 'translateY(0)';
    }, 200);
  }

  if (locEl && ratingEl) {
    locEl.textContent = data.location;
    ratingEl.textContent = data.rating;
  }
}

/* ==========================================================================
   2. Dual Currency Switcher (PKR ₨ ⇄ USD $)
   ========================================================================== */
let currentCurrency = 'PKR';
const PKR_RATE = 280;

function initCurrencySwitcher() {
  const btnPKR = document.getElementById('curr-pkr');
  const btnUSD = document.getElementById('curr-usd');
  if (!btnPKR || !btnUSD) return;

  btnPKR.addEventListener('click', () => setCurrency('PKR'));
  btnUSD.addEventListener('click', () => setCurrency('USD'));
}

function setCurrency(curr) {
  currentCurrency = curr;
  const btnPKR = document.getElementById('curr-pkr');
  const btnUSD = document.getElementById('curr-usd');
  if (btnPKR && btnUSD) {
    btnPKR.classList.toggle('active', curr === 'PKR');
    btnUSD.classList.toggle('active', curr === 'USD');
  }

  document.querySelectorAll('[data-pkr]').forEach(el => {
    const pkr = parseInt(el.dataset.pkr, 10);
    if (curr === 'PKR') {
      el.textContent = `₨ ${pkr.toLocaleString('en-PK')}`;
    } else {
      const usd = Math.round(pkr / PKR_RATE);
      el.textContent = `$${usd.toLocaleString('en-US')}`;
    }
  });

  if (typeof recalcEstimator === 'function') recalcEstimator();
}

/* ==========================================================================
   3. Home Trip Cost Estimator
   ========================================================================== */
let estState = { days: 7, guests: 4, vehicle: 'prado', tier: 'boutique' };
const VEHICLE_PRICES = { corolla: 14000, prado: 26000, hiace: 22000 };
const HOTEL_PRICES = { alpine: 6500, boutique: 14500, luxury: 28000 };

function initTripCalculator() {
  const daysSlider = document.getElementById('est-days-slider');
  const guestsSlider = document.getElementById('est-guests-slider');
  const daysLabel = document.getElementById('est-days-label');
  const guestsLabel = document.getElementById('est-guests-label');
  if (!daysSlider || !guestsSlider) return;

  daysSlider.addEventListener('input', (e) => {
    estState.days = parseInt(e.target.value, 10);
    if (daysLabel) daysLabel.textContent = `${estState.days} Days`;
    recalcEstimator();
  });

  guestsSlider.addEventListener('input', (e) => {
    estState.guests = parseInt(e.target.value, 10);
    if (guestsLabel) guestsLabel.textContent = `${estState.guests} Guests`;
    recalcEstimator();
  });

  document.querySelectorAll('[data-opt-vehicle]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-opt-vehicle]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      estState.vehicle = btn.dataset.optVehicle;
      recalcEstimator();
    });
  });

  document.querySelectorAll('[data-opt-tier]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-opt-tier]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      estState.tier = btn.dataset.optTier;
      recalcEstimator();
    });
  });

  recalcEstimator();
}

function recalcEstimator() {
  const vehicleCost = estState.days * VEHICLE_PRICES[estState.vehicle];
  const hotelCost = estState.days * estState.guests * HOTEL_PRICES[estState.tier];
  const logistics = estState.days * 4500;
  const totalPKR = vehicleCost + hotelCost + logistics;
  const perPersonPKR = Math.round(totalPKR / estState.guests);

  const totalDisplay = document.getElementById('est-total-out');
  const perPersonDisplay = document.getElementById('est-perperson-out');
  const waBtn = document.getElementById('est-whatsapp-btn');

  if (totalDisplay && perPersonDisplay) {
    if (currentCurrency === 'PKR') {
      totalDisplay.innerHTML = `<span>₨</span> ${totalPKR.toLocaleString('en-PK')}`;
      perPersonDisplay.textContent = `Approx. ₨ ${perPersonPKR.toLocaleString('en-PK')} / person`;
    } else {
      const totalUSD = Math.round(totalPKR / PKR_RATE);
      const perPersonUSD = Math.round(totalUSD / estState.guests);
      totalDisplay.innerHTML = `<span>$</span> ${totalUSD.toLocaleString('en-US')}`;
      perPersonDisplay.textContent = `Approx. $${perPersonUSD.toLocaleString('en-US')} / person`;
    }
  }

  if (waBtn) {
    const vNames = { corolla: 'Sedan Corolla', prado: 'Toyota Prado 4x4', hiace: 'Grand Cabin HiAce' };
    const tNames = { alpine: 'Standard Lodges', boutique: 'Boutique Resorts', luxury: 'Heritage Forts' };
    const text = encodeURIComponent(
      `Salam DEOSAI Expeditions! I configured this trip on your website:\n\n` +
      `• Duration: ${estState.days} Days\n` +
      `• Travelers: ${estState.guests} Guests\n` +
      `• Dedicated 4x4: ${vNames[estState.vehicle]}\n` +
      `• Hotel Tier: ${tNames[estState.tier]}\n` +
      `• Estimated Investment: ₨ ${totalPKR.toLocaleString('en-PK')}\n\n` +
      `Please send me the complete day-by-day itinerary schedule!`
    );
    waBtn.href = `https://wa.me/923000000000?text=${text}`;
  }
}

function initNavbarScroll() {
  const nav = document.querySelector('.navbar-alpine');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ==========================================================================
   4. Tour Packages Search, Filter, Range & Saved Packages (Member 3)
   ========================================================================== */
function initTourFilters() {
  const items = document.querySelectorAll('.tour-filter-item');
  if (!items.length) return;

  const searchInput = document.getElementById('pkg-search-input');
  const categorySelect = document.getElementById('pkg-category-select');
  const rangeSelect = document.getElementById('pkg-range-select');
  const pills = document.querySelectorAll('.tour-filter-pill');
  const countEl = document.getElementById('pkg-results-count');
  const emptyEl = document.getElementById('pkg-empty-state');
  const savedListEl = document.getElementById('saved-packages-list');
  const savedCountEl = document.getElementById('saved-packages-count');
  const clearSavedBtn = document.getElementById('clear-saved-pkgs-btn');

  let activeCategory = 'all';

  function getSavedPackages() {
    try {
      return JSON.parse(localStorage.getItem('deosai_saved_packages') || '[]');
    } catch {
      return [];
    }
  }

  function renderSavedPackages() {
    const saved = getSavedPackages();
    if (savedCountEl) savedCountEl.textContent = saved.length;
    document.querySelectorAll('.save-pkg-btn').forEach(btn => {
      const isSaved = saved.some(p => p.id === btn.dataset.pkgId);
      btn.classList.toggle('saved', isSaved);
      btn.innerHTML = isSaved ? '<i class="bi bi-bookmark-fill"></i>' : '<i class="bi bi-bookmark"></i>';
    });

    if (!savedListEl) return;
    if (saved.length === 0) {
      savedListEl.innerHTML = '<span class="small text-muted">No packages saved yet. Click the bookmark icon on any tour card to save it here.</span>';
      if (clearSavedBtn) clearSavedBtn.classList.add('d-none');
      return;
    }

    if (clearSavedBtn) clearSavedBtn.classList.remove('d-none');
    savedListEl.innerHTML = saved.map(p => `
      <div class="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill bg-light border">
        <span class="small fw-bold text-dark">${escapeHTML(p.title)}</span>
        <span class="font-mono small text-pine fw-bold">₨ ${Number(p.price).toLocaleString('en-PK')}</span>
        <a href="contact.html?tour=${encodeURIComponent(p.title)}" class="btn btn-pine btn-sm py-0 px-2">Book</a>
      </div>
    `).join('');
  }

  function filterPackages() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const range = rangeSelect?.value || 'all';
    let visible = 0;

    items.forEach(item => {
      const title = (item.dataset.title || item.textContent || '').toLowerCase();
      const cat = (item.dataset.category || '').toLowerCase();
      const price = parseInt(item.dataset.price || '0', 10);

      const matchCat = activeCategory === 'all' || cat === activeCategory;
      const matchQuery = !query || title.includes(query) || cat.includes(query);
      let matchRange = true;
      if (range === 'under60') matchRange = price < 60000;
      else if (range === '60to100') matchRange = price >= 60000 && price <= 100000;
      else if (range === 'over100') matchRange = price > 100000;

      const show = matchCat && matchQuery && matchRange;
      item.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    if (countEl) countEl.textContent = `Showing ${visible} ${visible === 1 ? 'package' : 'packages'}`;
    if (emptyEl) emptyEl.classList.toggle('d-none', visible > 0);
  }

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      activeCategory = pill.dataset.filter || 'all';
      pills.forEach(p => {
        p.classList.remove('active', 'btn-pine');
        p.classList.add('btn-pine-outline');
      });
      pill.classList.add('active', 'btn-pine');
      pill.classList.remove('btn-pine-outline');
      if (categorySelect) categorySelect.value = activeCategory;
      filterPackages();
    });
  });

  if (categorySelect) {
    categorySelect.addEventListener('change', () => {
      activeCategory = categorySelect.value;
      pills.forEach(p => {
        const isMatch = p.dataset.filter === activeCategory;
        p.classList.toggle('active', isMatch);
        p.classList.toggle('btn-pine', isMatch);
        p.classList.toggle('btn-pine-outline', !isMatch);
      });
      filterPackages();
    });
  }

  if (searchInput) searchInput.addEventListener('input', filterPackages);
  if (rangeSelect) rangeSelect.addEventListener('change', filterPackages);

  document.querySelectorAll('.save-pkg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const saved = getSavedPackages();
      const idx = saved.findIndex(p => p.id === btn.dataset.pkgId);
      if (idx >= 0) {
        saved.splice(idx, 1);
      } else {
        saved.push({
          id: btn.dataset.pkgId,
          title: btn.dataset.pkgTitle,
          price: btn.dataset.pkgPrice
        });
      }
      localStorage.setItem('deosai_saved_packages', JSON.stringify(saved));
      renderSavedPackages();
    });
  });

  if (clearSavedBtn) {
    clearSavedBtn.addEventListener('click', () => {
      localStorage.removeItem('deosai_saved_packages');
      renderSavedPackages();
    });
  }

  renderSavedPackages();
  filterPackages();
}

/* ==========================================================================
   5. Contact & Booking 4-State Functional Form (Member 4)
   ========================================================================== */
function initBookingPage() {
  const form = document.getElementById('booking-inquiry-form');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const tour = params.get('tour');
  const plan = params.get('plan');

  const banner = document.getElementById('selected-tour-banner');
  const bannerTitle = document.getElementById('selected-tour-name');
  const nameInput = document.getElementById('booking-name');
  const phoneInput = document.getElementById('booking-phone');
  const phoneError = document.getElementById('booking-phone-error');
  const destSelect = document.getElementById('booking-destination');
  const guestsInput = document.getElementById('booking-travellers');
  const daysInput = document.getElementById('booking-days');
  const liveCostEl = document.getElementById('booking-live-cost');
  const formCard = document.getElementById('booking-form-card');
  const successCard = document.getElementById('booking-success-card');
  const successWaBtn = document.getElementById('booking-success-wa');
  const sendAnotherBtn = document.getElementById('booking-reset-btn');
  const topWaBtn = document.getElementById('whatsapp-booking-btn');

  const DEST_BASE_RATES = {
    'Hunza Valley': 42500,
    'Skardu & Baltistan': 52000,
    'Fairy Meadows': 38000,
    'Swat & Kalam': 29000,
    'Chitral & Kalash': 44000
  };

  if (tour && banner && bannerTitle) {
    bannerTitle.textContent = tour;
    banner.classList.remove('d-none');
    if (destSelect) {
      Array.from(destSelect.options).forEach(opt => {
        if (tour.toLowerCase().includes(opt.value.toLowerCase().split(' ')[0])) {
          opt.selected = true;
        }
      });
    }
  }

  function updateBookingEstimate() {
    const dest = destSelect?.value || 'Hunza Valley';
    const travellers = Math.max(1, parseInt(guestsInput?.value || '2', 10));
    const days = Math.max(1, parseInt(daysInput?.value || '5', 10));
    const basePerPerson = DEST_BASE_RATES[dest] || 42500;
    const totalPKR = Math.round(basePerPerson * travellers * (days / 5));

    if (liveCostEl) {
      liveCostEl.textContent = `PKR ${totalPKR.toLocaleString('en-PK')}`;
    }
    return { dest, travellers, days, totalPKR };
  }

  if (destSelect) destSelect.addEventListener('change', updateBookingEstimate);
  if (guestsInput) guestsInput.addEventListener('input', updateBookingEstimate);
  if (daysInput) daysInput.addEventListener('input', updateBookingEstimate);
  updateBookingEstimate();

  if (topWaBtn && tour) {
    topWaBtn.href = `https://wa.me/923000000000?text=${encodeURIComponent(`Salam DEOSAI Expeditions! I want to inquire about: ${tour}${plan ? '\n\n' + plan : ''}`)}`;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const nameVal = (nameInput?.value || '').trim();
    const phoneRaw = (phoneInput?.value || '').trim();
    const digitsOnly = phoneRaw.replace(/\D/g, '');
    const destVal = (destSelect?.value || '').trim();

    if (!nameVal) {
      nameInput.classList.add('is-invalid');
      isValid = false;
    } else {
      nameInput.classList.remove('is-invalid');
    }

    // State 2: Error if phone number doesn't have at least 10-11 digits
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      phoneInput.classList.add('is-invalid');
      if (phoneError) phoneError.style.display = 'block';
      isValid = false;
    } else {
      phoneInput.classList.remove('is-invalid');
      if (phoneError) phoneError.style.display = 'none';
    }

    if (!destVal) {
      destSelect.classList.add('is-invalid');
      isValid = false;
    } else {
      destSelect.classList.remove('is-invalid');
    }

    if (!isValid) return;

    const est = updateBookingEstimate();
    const waText = encodeURIComponent(
      `Salam DEOSAI Expeditions!\n\n` +
      `• Full Name: ${nameVal}\n` +
      `• Phone: ${phoneRaw}\n` +
      `• Destination: ${est.dest}\n` +
      `• Travellers: ${est.travellers} (${est.days} Days)\n` +
      `• Estimated Cost: PKR ${est.totalPKR.toLocaleString('en-PK')}` +
      (plan ? `\n• Custom Plan:\n${plan}` : '')
    );

    if (successWaBtn) successWaBtn.href = `https://wa.me/923000000000?text=${waText}`;
    if (formCard && successCard) {
      formCard.classList.add('d-none');
      successCard.classList.remove('d-none');
      successCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', () => {
      form.reset();
      updateBookingEstimate();
      if (successCard && formCard) {
        successCard.classList.add('d-none');
        formCard.classList.remove('d-none');
      }
    });
  }
}

/* ==========================================================================
   6. Custom Trip Planner — 5-State Vertical Prototype (Member 3: Ali Abbas)
   States: 1. Empty Form -> 2. Active Selection & Live Calc -> 3. Error ->
           4. Confirmation Popup -> 5. Saved Status (After Reload)
   ========================================================================== */
function initPlannerForm() {
  const form = document.getElementById('custom-planner-form');
  if (!form) return;

  const valleyCheckboxes = form.querySelectorAll('input[name="valleys"]');
  const monthSelect = document.getElementById('plan-month');
  const durationSelect = document.getElementById('plan-duration');
  const guestsInput = document.getElementById('plan-guests');
  const vehicleSelect = document.getElementById('plan-vehicle');
  const tierSelect = document.getElementById('plan-tier');
  const notesInput = document.getElementById('plan-notes');

  const liveCostDisplay = document.getElementById('planner-live-cost');
  const liveMetaDisplay = document.getElementById('planner-live-meta');
  const detailsModalBtn = document.getElementById('planner-details-btn');
  const breakdownBody = document.getElementById('planner-breakdown-body');

  const stateErrorBox = document.getElementById('planner-state-error');
  const errorMsgEl = document.getElementById('planner-error-msg');
  const tryAgainBtn = document.getElementById('planner-try-again-btn');

  const confirmBackdrop = document.getElementById('planner-confirm-backdrop');
  const confirmCostEl = document.getElementById('planner-confirm-cost');
  const confirmSummaryEl = document.getElementById('planner-confirm-summary');
  const confirmWaBtn = document.getElementById('planner-confirm-wa');
  const confirmCloseBtn = document.getElementById('planner-confirm-close');

  const savedBanner = document.getElementById('planner-saved-status-banner');
  const savedBannerText = document.getElementById('planner-saved-status-text');
  const clearSavedPlanBtn = document.getElementById('planner-clear-saved-btn');

  const V_RATES = { 'Toyota Prado 4x4': 26000, 'Sedan Corolla': 14000, 'Grand Cabin HiAce': 22000 };
  const T_RATES = { 'Boutique Resorts': 14500, 'Standard Lodges': 6500, 'Heritage Forts': 28000 };

  function computePlannerCost() {
    const selectedValleys = Array.from(valleyCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
    const daysMatch = (durationSelect?.value || '7 Days').match(/\d+/);
    const days = daysMatch ? parseInt(daysMatch[0], 10) : 7;
    const guests = Math.max(1, parseInt(guestsInput?.value || '2', 10));
    const vehicle = vehicleSelect?.value || 'Toyota Prado 4x4';
    const tier = tierSelect?.value || 'Boutique Resorts';

    const vDaily = V_RATES[vehicle] || 26000;
    const tDaily = T_RATES[tier] || 14500;
    const transportTotal = days * vDaily;
    const stayTotal = days * guests * tDaily;
    const permitsAndGuide = days * 4500 + (selectedValleys.length * 2500);
    const totalPKR = transportTotal + stayTotal + permitsAndGuide;

    if (liveCostDisplay) {
      liveCostDisplay.textContent = `PKR ${totalPKR.toLocaleString('en-PK')}`;
    }
    if (liveMetaDisplay) {
      const vText = selectedValleys.length ? selectedValleys.join(', ') : 'Select at least 1 valley';
      liveMetaDisplay.textContent = `${days} Days • ${guests} Guests • ${vText}`;
    }
    if (breakdownBody) {
      breakdownBody.innerHTML = `
        <div class="d-flex justify-content-between py-2 border-bottom">
          <span>Transport (${vehicle} × ${days}d)</span>
          <strong class="font-mono">PKR ${transportTotal.toLocaleString('en-PK')}</strong>
        </div>
        <div class="d-flex justify-content-between py-2 border-bottom">
          <span>Accommodation (${tier} × ${guests} guests)</span>
          <strong class="font-mono">PKR ${stayTotal.toLocaleString('en-PK')}</strong>
        </div>
        <div class="d-flex justify-content-between py-2 border-bottom">
          <span>Permits, Fuel & Local Guide</span>
          <strong class="font-mono">PKR ${permitsAndGuide.toLocaleString('en-PK')}</strong>
        </div>
        <div class="d-flex justify-content-between pt-3 fs-5">
          <strong>Total Estimate</strong>
          <strong class="font-mono text-pine">PKR ${totalPKR.toLocaleString('en-PK')}</strong>
        </div>
      `;
    }

    return { selectedValleys, days, guests, vehicle, tier, totalPKR };
  }

  // State 5: Saved Status (After Reload) from localStorage
  function checkSavedPlanOnLoad() {
    try {
      const savedRaw = localStorage.getItem('deosai_saved_trip_plan');
      if (!savedRaw || !savedBanner) return;
      const saved = JSON.parse(savedRaw);
      savedBanner.classList.remove('d-none');
      if (savedBannerText) {
        savedBannerText.textContent = `Saved Trip Request: ${saved.valleys} (${saved.duration}, ${saved.guests} Guests, ${saved.month}) — Estimated Cost: PKR ${Number(saved.totalPKR).toLocaleString('en-PK')}`;
      }
    } catch {
      // ignore storage errors
    }
  }

  valleyCheckboxes.forEach(cb => cb.addEventListener('change', computePlannerCost));
  if (durationSelect) durationSelect.addEventListener('change', computePlannerCost);
  if (guestsInput) guestsInput.addEventListener('input', computePlannerCost);
  if (vehicleSelect) vehicleSelect.addEventListener('change', computePlannerCost);
  if (tierSelect) tierSelect.addEventListener('change', computePlannerCost);

  if (detailsModalBtn) {
    detailsModalBtn.addEventListener('click', () => {
      computePlannerCost();
      const modalEl = document.getElementById('plannerDetailsModal');
      if (modalEl && typeof bootstrap !== 'undefined') {
        bootstrap.Modal.getOrCreateInstance(modalEl).show();
      }
    });
  }

  if (tryAgainBtn) {
    tryAgainBtn.addEventListener('click', () => {
      if (stateErrorBox) stateErrorBox.classList.add('d-none');
      if (monthSelect) monthSelect.focus();
    });
  }

  if (clearSavedPlanBtn) {
    clearSavedPlanBtn.addEventListener('click', () => {
      localStorage.removeItem('deosai_saved_trip_plan');
      if (savedBanner) savedBanner.classList.add('d-none');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const calc = computePlannerCost();
    const month = (monthSelect?.value || '').trim();

    // State 3: Validation Error State
    if (calc.selectedValleys.length === 0 || !month || calc.guests < 1) {
      if (stateErrorBox) {
        stateErrorBox.classList.remove('d-none');
        if (errorMsgEl) {
          errorMsgEl.textContent = calc.selectedValleys.length === 0
            ? 'Please select at least one destination valley before submitting.'
            : 'Please select your travel month and number of guests.';
        }
        stateErrorBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    if (stateErrorBox) stateErrorBox.classList.add('d-none');

    const savedPayload = {
      valleys: calc.selectedValleys.join(', '),
      month,
      duration: durationSelect?.value || `${calc.days} Days`,
      guests: calc.guests,
      vehicle: calc.vehicle,
      tier: calc.tier,
      notes: (notesInput?.value || '').trim(),
      totalPKR: calc.totalPKR,
      savedAt: new Date().toISOString()
    };

    localStorage.setItem('deosai_saved_trip_plan', JSON.stringify(savedPayload));
    checkSavedPlanOnLoad();

    // State 4: Confirmation / Success Popup
    if (confirmCostEl) {
      confirmCostEl.textContent = `PKR ${calc.totalPKR.toLocaleString('en-PK')}`;
    }
    if (confirmSummaryEl) {
      confirmSummaryEl.textContent = `${savedPayload.valleys} • ${savedPayload.duration} • ${savedPayload.guests} Guests (${savedPayload.month})`;
    }
    if (confirmWaBtn) {
      const waMsg = encodeURIComponent(
        `Salam DEOSAI Expeditions! I submitted a Custom Trip Request:\n` +
        `• Valleys: ${savedPayload.valleys}\n` +
        `• Month: ${savedPayload.month}\n` +
        `• Duration: ${savedPayload.duration}\n` +
        `• Guests: ${savedPayload.guests}\n` +
        `• Vehicle: ${savedPayload.vehicle}\n` +
        `• Hotel Tier: ${savedPayload.tier}\n` +
        `• Estimated Cost: PKR ${calc.totalPKR.toLocaleString('en-PK')}`
      );
      confirmWaBtn.href = `https://wa.me/923000000000?text=${waMsg}`;
    }
    if (confirmBackdrop) confirmBackdrop.classList.remove('d-none');
  });

  if (confirmCloseBtn && confirmBackdrop) {
    confirmCloseBtn.addEventListener('click', () => confirmBackdrop.classList.add('d-none'));
    confirmBackdrop.addEventListener('click', (e) => {
      if (e.target === confirmBackdrop) confirmBackdrop.classList.add('d-none');
    });
  }

  computePlannerCost();
  checkSavedPlanOnLoad();
}

/* ==========================================================================
   7. Destinations Filter & Quick View Sticky Note Popup (Member 1)
   ========================================================================== */
function initDestinationFilter() {
  const searchInput = document.getElementById('dest-search-input');
  const clearBtn = document.getElementById('dest-search-clear');
  const chips = document.querySelectorAll('.dest-chip');
  const cards = document.querySelectorAll('.dest-card-col');
  const resultsCount = document.getElementById('dest-results-count');
  const emptyState = document.getElementById('dest-no-results');
  const emptyMsg = document.getElementById('dest-no-results-msg');
  const resetBtn = document.getElementById('dest-reset-btn');
  const suggestBtns = document.querySelectorAll('.quick-suggest-btn');

  const modalBackdrop = document.getElementById('dest-quickview-backdrop');
  const closeModalBtn = document.getElementById('qv-close-btn');
  const qvTitle = document.getElementById('qv-title');
  const qvElevation = document.getElementById('qv-elevation');
  const qvSeason = document.getElementById('qv-season');
  const qvDuration = document.getElementById('qv-duration');
  const qvHighlights = document.getElementById('qv-highlights');
  const qvSummary = document.getElementById('qv-summary');
  const qvViewPageBtn = document.getElementById('qv-view-page-btn');

  if (!searchInput || !cards.length) return;

  let activeCategory = 'all';
  let lastTriggerEl = null;

  function applyFilters() {
    const rawQuery = searchInput.value;
    const query = rawQuery.trim().toLowerCase().replace(/\s+/g, ' ');
    clearBtn.classList.toggle('d-none', rawQuery.length === 0);

    let visibleCount = 0;

    cards.forEach((col) => {
      const title = (col.dataset.title || '').toLowerCase();
      const summary = (col.dataset.summary || '').toLowerCase();
      const highlights = (col.dataset.highlights || '').toLowerCase();
      const categories = (col.dataset.categories || '').toLowerCase().split(',');

      const matchesCategory = activeCategory === 'all' || categories.includes(activeCategory);
      const matchesSearch =
        query === '' ||
        title.includes(query) ||
        summary.includes(query) ||
        highlights.includes(query);

      const isMatch = matchesCategory && matchesSearch;
      col.classList.toggle('d-none', !isMatch);
      if (isMatch) visibleCount++;
    });

    cards.forEach((col) => {
      if (col.dataset.title === 'Chitral & Kalash') {
        col.classList.toggle('col-lg-12', visibleCount === 5 || visibleCount === 1);
        col.classList.toggle('col-lg-6', visibleCount > 1 && visibleCount < 5);
      }
    });

    if (visibleCount === 0) {
      emptyState.classList.remove('d-none');
      resultsCount.textContent = '0 results found';
      const escapedQuery = rawQuery.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
      emptyMsg.innerHTML = escapedQuery
        ? `No destinations found for "<strong>${escapedQuery}</strong>". Try <strong>Hunza</strong> or <strong>Skardu</strong>.`
        : `No destinations found in this category. Try <strong>Hunza</strong> or <strong>Skardu</strong>.`;
    } else {
      emptyState.classList.add('d-none');
      resultsCount.textContent = activeCategory === 'all' && query === ''
        ? `Showing all ${visibleCount} destinations`
        : `${visibleCount} ${visibleCount === 1 ? 'result' : 'results'} found`;
    }
  }

  function openQuickView(col, triggerEl) {
    lastTriggerEl = triggerEl;
    qvTitle.textContent = col.dataset.title || '';
    qvElevation.innerHTML = `<i class="bi bi-geo-alt-fill text-danger me-1"></i> ${col.dataset.elevation || ''}`;
    qvSeason.textContent = col.dataset.season || '';
    qvDuration.textContent = col.dataset.duration || '';
    qvHighlights.textContent = col.dataset.highlights || '';
    qvSummary.textContent = col.dataset.summary || '';
    qvViewPageBtn.href = col.dataset.link || '#';

    modalBackdrop.classList.remove('d-none');
    document.body.style.overflow = 'hidden';
    closeModalBtn.focus();
  }

  function closeQuickView() {
    modalBackdrop.classList.add('d-none');
    document.body.style.overflow = '';
    if (lastTriggerEl) lastTriggerEl.focus();
  }

  searchInput.addEventListener('input', applyFilters);
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    applyFilters();
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.dataset.category;
      applyFilters();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      searchInput.value = '';
      activeCategory = 'all';
      chips.forEach((c) => c.classList.toggle('active', c.dataset.category === 'all'));
      applyFilters();
    });
  }

  suggestBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = 'all';
      chips.forEach((c) => c.classList.toggle('active', c.dataset.category === 'all'));
      searchInput.value = btn.dataset.suggest || '';
      applyFilters();
    });
  });

  cards.forEach((col) => {
    const card = col.querySelector('.dest-interactive-card');
    if (!card) return;

    card.addEventListener('click', (e) => {
      if (e.target.closest('.card-direct-link')) return;
      openQuickView(col, card);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('.card-direct-link')) return;
        e.preventDefault();
        openQuickView(col, card);
      }
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeQuickView);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeQuickView();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && !modalBackdrop.classList.contains('d-none')) {
      closeQuickView();
    }
  });
}

/* ==========================================================================
   8. Interactive Traveler Reviews System (pages/reviews.html)
   ========================================================================== */
const DEFAULT_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Zainab & Tariq Mahmood',
    valley: 'Hunza Valley',
    rating: 5,
    comment: 'Our 7-day Hunza & Passu Cones expedition was seamless from Islamabad pickup to Khunjerab Pass. Our Prado driver knew every mountain turn and the boutique stays overlooking Rakaposhi were unforgettable.',
    date: '2026-09-18T10:00:00.000Z',
    helpful: 14
  },
  {
    id: 'rev-2',
    name: 'Daniel Henderson',
    valley: 'Skardu & Baltistan',
    rating: 5,
    comment: 'Crossing Deosai Plains in a well-maintained 4x4 with a licensed local Balti guide was the highlight of my year. We spotted golden marmots near Sheosar Lake and stayed at Shigar Fort.',
    date: '2026-08-29T14:30:00.000Z',
    helpful: 11
  },
  {
    id: 'rev-3',
    name: 'Ayesha Siddiqui',
    valley: 'Fairy Meadows',
    rating: 5,
    comment: 'The Raikot jeep transfer and 3-hour pine trail to Fairy Meadows were super well organized. Waking up to Nanga Parbat glowing at sunrise right outside our wooden cabin was surreal.',
    date: '2026-07-12T09:15:00.000Z',
    helpful: 9
  },
  {
    id: 'rev-4',
    name: 'Hamza & Family',
    valley: 'Swat & Kalam',
    rating: 4,
    comment: 'Great family trip to Kalam, Ushu Forest, and Mahodand Lake. Clean hotel rooms, punctual driver, and fresh trout by the river. Highly recommend DEOSAI for stress-free family tours.',
    date: '2026-06-21T16:45:00.000Z',
    helpful: 6
  }
];

let activeRatingFilter = 'all';

function getStoredReviews() {
  const saved = localStorage.getItem('deosai_reviews_v2');
  if (!saved) {
    localStorage.setItem('deosai_reviews_v2', JSON.stringify(DEFAULT_REVIEWS));
    return [...DEFAULT_REVIEWS];
  }
  try {
    return JSON.parse(saved);
  } catch {
    return [...DEFAULT_REVIEWS];
  }
}

function initReviewForm() {
  const container = document.getElementById('reviews-list');
  if (!container) return;

  const form = document.getElementById('review-form');
  const nameInput = document.getElementById('review-name');
  const valleyInput = document.getElementById('review-valley');
  const ratingStars = document.querySelectorAll('#rating-stars .star');
  const ratingLabel = document.getElementById('rating-label-text');
  const commentInput = document.getElementById('review-comment');
  const ratingError = document.getElementById('rating-error');
  const filterChips = document.querySelectorAll('.review-filter-chip');
  const openModalTriggers = document.querySelectorAll('[data-open-review-modal]');
  const toastEl = document.getElementById('review-success-toast');

  const STAR_LABELS = {
    1: '1 Star — Needs Improvement',
    2: '2 Stars — Fair',
    3: '3 Stars — Good Experience',
    4: '4 Stars — Great Expedition',
    5: '5 Stars — Extraordinary Journey!'
  };

  let selectedRating = 0;

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeRatingFilter = chip.dataset.ratingFilter || 'all';
      renderReviews();
    });
  });

  ratingStars.forEach(star => {
    const val = parseInt(star.dataset.value, 10);

    star.addEventListener('mouseenter', () => {
      ratingStars.forEach(s => {
        const sVal = parseInt(s.dataset.value, 10);
        s.classList.toggle('hovered', sVal <= val);
        s.textContent = sVal <= Math.max(val, selectedRating) ? '\u2605' : '\u2606';
      });
      if (ratingLabel) ratingLabel.textContent = STAR_LABELS[val] || '';
    });

    star.addEventListener('mouseleave', () => {
      ratingStars.forEach(s => s.classList.remove('hovered'));
      updateStars(selectedRating);
      if (ratingLabel) {
        ratingLabel.textContent = selectedRating ? STAR_LABELS[selectedRating] : 'Tap a star to rate';
      }
    });

    star.addEventListener('click', () => {
      selectedRating = val;
      updateStars(selectedRating);
      if (ratingLabel) ratingLabel.textContent = STAR_LABELS[selectedRating] || '';
      if (ratingError) ratingError.style.display = 'none';
    });
  });

  openModalTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const modalEl = document.getElementById('addReviewModal');
      if (modalEl && typeof bootstrap !== 'undefined') {
        bootstrap.Modal.getOrCreateInstance(modalEl).show();
      }
    });
  });

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      if (!nameInput.value.trim()) {
        nameInput.classList.add('is-invalid');
        valid = false;
      } else {
        nameInput.classList.remove('is-invalid');
      }

      if (selectedRating === 0) {
        if (ratingError) ratingError.style.display = 'block';
        valid = false;
      }

      if (!commentInput.value.trim()) {
        commentInput.classList.add('is-invalid');
        valid = false;
      } else {
        commentInput.classList.remove('is-invalid');
      }

      if (!valid) return;

      const newReview = {
        id: 'rev-' + Date.now(),
        name: nameInput.value.trim(),
        valley: valleyInput ? valleyInput.value : 'Northern Pakistan',
        rating: selectedRating,
        comment: commentInput.value.trim(),
        date: new Date().toISOString(),
        helpful: 1
      };

      const reviews = getStoredReviews();
      reviews.unshift(newReview);
      localStorage.setItem('deosai_reviews_v2', JSON.stringify(reviews));

      activeRatingFilter = 'all';
      filterChips.forEach(c => c.classList.toggle('active', c.dataset.ratingFilter === 'all'));
      renderReviews();

      form.reset();
      selectedRating = 0;
      updateStars(0);
      if (ratingLabel) ratingLabel.textContent = 'Tap a star to rate';

      const modalEl = document.getElementById('addReviewModal');
      if (modalEl && typeof bootstrap !== 'undefined') {
        const modalInstance = bootstrap.Modal.getInstance(modalEl);
        if (modalInstance) modalInstance.hide();
      }

      if (toastEl) {
        toastEl.classList.remove('d-none');
        toastEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(() => toastEl.classList.add('d-none'), 5000);
      }
    });
  }

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.review-helpful-btn');
    if (!btn) return;
    const revId = btn.dataset.reviewId;
    const reviews = getStoredReviews();
    const target = reviews.find(r => r.id === revId);
    if (!target || btn.classList.contains('voted')) return;

    target.helpful = (target.helpful || 0) + 1;
    localStorage.setItem('deosai_reviews_v2', JSON.stringify(reviews));
    btn.classList.add('voted');
    btn.innerHTML = `<i class="bi bi-hand-thumbs-up-fill"></i> Helpful (${target.helpful})`;
  });

  renderReviews();
}

function updateStars(rating) {
  const stars = document.querySelectorAll('#rating-stars .star');
  stars.forEach(star => {
    const val = parseInt(star.dataset.value, 10);
    star.classList.toggle('active', val <= rating);
    star.textContent = val <= rating ? '\u2605' : '\u2606';
  });
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderReviews() {
  const container = document.getElementById('reviews-list');
  if (!container) return;

  const allReviews = getStoredReviews();
  const totalCountEl = document.getElementById('reviews-total-count');
  const avgScoreEl = document.getElementById('reviews-avg-score');

  if (totalCountEl) {
    totalCountEl.textContent = `${allReviews.length} Verified ${allReviews.length === 1 ? 'Review' : 'Reviews'}`;
  }
  if (avgScoreEl && allReviews.length > 0) {
    const sum = allReviews.reduce((acc, r) => acc + Number(r.rating || 5), 0);
    avgScoreEl.textContent = (sum / allReviews.length).toFixed(2);
  }

  const filtered = allReviews.filter(r => {
    if (activeRatingFilter === 'all') return true;
    if (activeRatingFilter === '5') return Number(r.rating) === 5;
    if (activeRatingFilter === '4') return Number(r.rating) === 4;
    if (activeRatingFilter === '3') return Number(r.rating) <= 3;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="clean-white-card p-5 text-center">
        <i class="bi bi-chat-square-text fs-2 text-muted d-block mb-2"></i>
        <h5 class="fw-bold mb-1">No reviews in this star filter yet</h5>
        <p class="small text-muted mb-0">Switch back to <strong>All Reviews</strong> or share your expedition story below!</p>
      </div>`;
    return;
  }

  const cardsHtml = filtered.map(r => {
    const ratingNum = Math.min(5, Math.max(1, Number(r.rating) || 5));
    const stars = '\u2605'.repeat(ratingNum) + '\u2606'.repeat(5 - ratingNum);
    const dateStr = new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const safeName = escapeHTML(r.name);
    const safeValley = escapeHTML(r.valley || 'Northern Pakistan');
    const safeComment = escapeHTML(r.comment);
    const helpfulCount = r.helpful || 0;

    return `
      <div class="col-md-6">
        <div class="clean-white-card h-100 p-4 d-flex flex-column justify-content-between">
          <div>
            <div class="d-flex justify-content-between align-items-center mb-2">
              <div class="text-warning fs-5" aria-label="${ratingNum} out of 5 stars">${stars}</div>
              <span class="badge bg-success bg-opacity-10 text-pine font-mono small px-2 py-1">
                <i class="bi bi-geo-alt-fill me-1"></i>${safeValley}
              </span>
            </div>
            <p class="small mb-3" style="color: var(--text-body);">${safeComment}</p>
          </div>
          <div class="d-flex align-items-center justify-content-between pt-3 border-top">
            <div class="d-flex align-items-center gap-3">
              <div class="rounded-circle bg-success bg-opacity-25 d-flex align-items-center justify-content-center text-pine fw-bold" style="width: 42px; height: 42px; flex-shrink: 0;">
                ${safeName.charAt(0).toUpperCase()}
              </div>
              <div>
                <h6 class="mb-0 fw-bold">${safeName}</h6>
                <span class="text-muted small"><i class="bi bi-patch-check-fill text-pine me-1"></i>Verified &bull; ${dateStr}</span>
              </div>
            </div>
            <button type="button" class="review-helpful-btn" data-review-id="${escapeHTML(r.id)}">
              <i class="bi bi-hand-thumbs-up"></i> Helpful (${helpfulCount})
            </button>
          </div>
        </div>
      </div>`;
  }).join('');

  container.innerHTML = `<div class="row g-4">${cardsHtml}</div>`;
}

/* ==========================================================================
   9. Skardu Travel Mode, Swat Seasonal Tabs & Fairy Meadows Trek Planner
   ========================================================================== */
function initSkarduTravelModes() {
  const btns = document.querySelectorAll('.travel-mode-btn');
  const flightPanel = document.getElementById('mode-panel-flight');
  const roadPanel = document.getElementById('mode-panel-road');
  if (!btns.length || !flightPanel || !roadPanel) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const isFlight = btn.dataset.mode === 'flight';
      flightPanel.classList.toggle('d-none', !isFlight);
      roadPanel.classList.toggle('d-none', isFlight);
    });
  });
}

function initSwatSeasonTabs() {
  const btns = document.querySelectorAll('.swat-season-btn');
  const titleEl = document.getElementById('swat-season-title');
  const tempEl = document.getElementById('swat-season-temp');
  const descEl = document.getElementById('swat-season-desc');
  if (!btns.length || !titleEl) return;

  const SEASONS = {
    spring: {
      title: 'Spring (March – May)',
      temp: '12°C – 22°C',
      badge: 'bg-success',
      desc: 'Orchards burst into white and pink blossoms across Mingora and Bahrain while snowmelt swells the Swat River and Ushu waterfalls.'
    },
    summer: {
      title: 'Summer (June – August)',
      temp: '18°C – 28°C',
      badge: 'bg-primary',
      desc: 'Ideal alpine escape. Roads to Mahodand Lake, Kundol Lake, and Ushu Forest are fully open with lush green pastures and cool nights.'
    },
    autumn: {
      title: 'Autumn (September – November)',
      temp: '8°C – 19°C',
      badge: 'bg-warning text-dark',
      desc: 'Golden chinar and walnut foliage blankets Kalam Valley with crisp skies, clear river waters, and peaceful trails.'
    },
    winter: {
      title: 'Winter (December – February)',
      temp: '-4°C – 8°C',
      badge: 'bg-info text-dark',
      desc: 'Deep powder snow transforms Malam Jabba and Kalam into a winter wonderland for skiing, snowboarding, and fireside retreats.'
    }
  };

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const data = SEASONS[btn.dataset.season];
      if (!data) return;
      titleEl.textContent = data.title;
      tempEl.textContent = data.temp;
      tempEl.className = `badge ${data.badge}`;
      descEl.textContent = data.desc;
    });
  });
}

function initFairyMeadowsPacking() {
  const items = document.querySelectorAll('#fm-pack-list .checklist-item');
  const progressEl = document.getElementById('pack-progress');
  if (!items.length) return;

  function updatePackCount() {
    const checked = document.querySelectorAll('#fm-pack-list .checklist-item.checked').length;
    if (progressEl) progressEl.textContent = `${checked} / ${items.length} Packed`;
  }

  items.forEach(item => {
    const toggleItem = () => {
      const isChecked = item.classList.toggle('checked');
      item.setAttribute('aria-checked', isChecked ? 'true' : 'false');
      const icon = item.querySelector('.pack-check-icon');
      if (icon) {
        icon.classList.toggle('bi-square', !isChecked);
        icon.classList.toggle('bi-check-square-fill', isChecked);
      }
      updatePackCount();
    };

    item.addEventListener('click', toggleItem);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleItem();
      }
    });
  });
}

function initTrekPlanner() {
  const monthSelect = document.getElementById('trek-month-select');
  const checkBtn = document.getElementById('check-trek-btn');
  const stateStart = document.getElementById('trek-state-start');
  const stateError = document.getElementById('trek-state-error');
  const stateOpen = document.getElementById('trek-state-open');
  const stateClosed = document.getElementById('trek-state-closed');

  const openMonthEl = document.getElementById('trek-open-month');
  const openHeadlineEl = document.getElementById('trek-open-headline');
  const openNoteEl = document.getElementById('trek-open-note');
  const openBookBtn = document.getElementById('trek-open-book-btn');

  const closedMonthEl = document.getElementById('trek-closed-month');
  const closedMonthInlineEl = document.getElementById('trek-closed-month-inline');
  const quickMonthBtns = document.querySelectorAll('.quick-month-btn');

  if (!monthSelect || !checkBtn) return;

  const PEAK_OPEN = ['June', 'July', 'August', 'September'];
  const SHOULDER_OPEN = ['May', 'October'];

  function hideAllStates() {
    stateStart.classList.add('d-none');
    stateError.classList.add('d-none');
    stateOpen.classList.add('d-none');
    stateClosed.classList.add('d-none');
  }

  function evaluateTrekMonth() {
    const month = monthSelect.value;
    hideAllStates();

    if (!month) {
      stateError.classList.remove('d-none');
      monthSelect.focus();
      return;
    }

    if (PEAK_OPEN.includes(month) || SHOULDER_OPEN.includes(month)) {
      const isPeak = PEAK_OPEN.includes(month);
      openMonthEl.textContent = month;
      openHeadlineEl.textContent = isPeak ? 'Ideal Conditions' : 'Open (Shoulder Season)';
      openNoteEl.innerHTML = isPeak
        ? '<i class="bi bi-sun text-warning me-2"></i>Clear Nanga Parbat views & open pine trails.'
        : '<i class="bi bi-thermometer-half text-info me-2"></i>Trail open; pack extra thermal layers for crisp nights.';
      openBookBtn.href = `contact.html?tour=${encodeURIComponent('Fairy Meadows Trek (' + month + ')')}`;
      openBookBtn.innerHTML = `Reserve ${month} Dates &rarr;`;
      stateOpen.classList.remove('d-none');
      return;
    }

    closedMonthEl.textContent = month;
    closedMonthInlineEl.textContent = month;
    stateClosed.classList.remove('d-none');
  }

  checkBtn.addEventListener('click', evaluateTrekMonth);

  quickMonthBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      monthSelect.value = btn.dataset.month;
      evaluateTrekMonth();
    });
  });
}

/* ==========================================================================
   10. Chitral Travel Permit Modal (Member 3: Ali Abbas)
   ========================================================================== */
function initChitralPermitModal() {
  const openBtn = document.getElementById('open-chitral-permit-btn');
  const backdrop = document.getElementById('chitral-permit-backdrop');
  const closeBtn = document.getElementById('close-chitral-permit-btn');
  if (!openBtn || !backdrop) return;

  openBtn.addEventListener('click', () => backdrop.classList.remove('d-none'));
  if (closeBtn) closeBtn.addEventListener('click', () => backdrop.classList.add('d-none'));
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.add('d-none');
  });
}

/* ==========================================================================
   11. Blog & Travel Stories Filter + Load More + Reader Modal (Member 4)
   ========================================================================== */
function initBlogStories() {
  const searchInput = document.getElementById('blog-search-input');
  const chips = document.querySelectorAll('.blog-cat-chip');
  const cards = document.querySelectorAll('.blog-story-col');
  const loadMoreBtn = document.getElementById('blog-load-more-btn');
  const modalBackdrop = document.getElementById('blog-reader-backdrop');
  const closeReaderBtn = document.getElementById('blog-reader-close');
  const readerTitle = document.getElementById('blog-reader-title');
  const readerMeta = document.getElementById('blog-reader-meta');
  const readerBody = document.getElementById('blog-reader-body');

  if (!cards.length) return;

  let activeCat = 'all';
  let expandedMore = false;

  function filterStories() {
    const query = (searchInput?.value || '').trim().toLowerCase();

    cards.forEach(col => {
      const isExtra = col.dataset.extra === 'true';
      const title = (col.dataset.title || '').toLowerCase();
      const cat = (col.dataset.category || '').toLowerCase();
      const body = (col.dataset.content || '').toLowerCase();

      const matchCat = activeCat === 'all' || cat === activeCat;
      const matchQuery = !query || title.includes(query) || body.includes(query) || cat.includes(query);
      const allowedByLoadMore = !isExtra || expandedMore || query.length > 0 || activeCat !== 'all';

      col.classList.toggle('d-none', !(matchCat && matchQuery && allowedByLoadMore));
    });

    if (loadMoreBtn) {
      loadMoreBtn.classList.toggle('d-none', expandedMore || query.length > 0 || activeCat !== 'all');
    }
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeCat = chip.dataset.category || 'all';
      filterStories();
    });
  });

  if (searchInput) searchInput.addEventListener('input', filterStories);

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      expandedMore = true;
      filterStories();
    });
  }

  document.querySelectorAll('.blog-read-more-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const col = btn.closest('.blog-story-col');
      if (!col || !modalBackdrop) return;
      if (readerTitle) readerTitle.textContent = col.dataset.title || '';
      if (readerMeta) readerMeta.textContent = `${col.dataset.category || ''} • ${col.dataset.date || ''}`;
      if (readerBody) readerBody.textContent = col.dataset.content || '';
      modalBackdrop.classList.remove('d-none');
    });
  });

  if (closeReaderBtn && modalBackdrop) {
    closeReaderBtn.addEventListener('click', () => modalBackdrop.classList.add('d-none'));
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) modalBackdrop.classList.add('d-none');
    });
  }

  filterStories();
}