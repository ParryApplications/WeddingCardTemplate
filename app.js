/* ============================================
   Indian Digital Wedding Card - JavaScript
   ============================================ */

// ============================================
// 1. Data Structures
// ============================================

const GUEST_DATA = {
  "1001": {
    headOfFamily: "Mr. Ramesh Sharma & Family",
    personalizedMessage: "We cordially invite you to share in our joy as we celebrate the sacred union of our children. Your presence will make this occasion even more special and memorable.",
    vipAccess: true
  },
  "1002": {
    headOfFamily: "Dr. Sunita Patel",
    personalizedMessage: "We look forward to hosting you at our special celebration. Your blessings and presence would mean the world to us as we embark on this beautiful journey.",
    vipAccess: false
  },
  "1003": {
    headOfFamily: "Mr. & Mrs. Agarwal Family",
    personalizedMessage: "It would be an honor to have you join us in celebrating this auspicious occasion. We eagerly await your gracious presence.",
    vipAccess: true
  },
  "9999": {
    headOfFamily: "Honored Guest",
    personalizedMessage: "We request the pleasure of your company as we celebrate the sacred union of our children in the bonds of matrimony. Your presence and blessings will add joy to our celebration.",
    vipAccess: false
  },
  "default": {
    headOfFamily: "Honored Guest",
    personalizedMessage: "We request the pleasure of your company as we celebrate the sacred union of our children in the bonds of matrimony.",
    vipAccess: false
  }
};

const WEDDING_CONFIG = {
  brideName: "Ananya",
  groomName: "Rohan",
  dates: "December 12th - 14th, 2026",
  events: [
    {
      name: "Haldi & Mehendi Ceremony",
      time: "December 12, 2026 at 10:00 AM",
      venueName: "The Royal Lawns, Hotel Oberoi",
      mapUrl: "https://maps.google.com/?q=Hotel+Oberoi+Mumbai"
    },
    {
      name: "Sangeet Night",
      time: "December 12, 2026 at 7:00 PM",
      venueName: "Grand Ballroom, Hotel Oberoi",
      mapUrl: "https://maps.google.com/?q=Hotel+Oberoi+Mumbai"
    },
    {
      name: "Wedding Ceremony (Pheras)",
      time: "December 13, 2026 at 7:00 PM",
      venueName: "Grand Palace Ballroom, Taj Palace",
      mapUrl: "https://maps.google.com/?q=Taj+Palace+Mumbai"
    },
    {
      name: "Reception",
      time: "December 14, 2026 at 6:00 PM",
      venueName: "Riverside Gardens & Banquet Hall",
      mapUrl: "https://maps.google.com/?q=Riverside+Gardens+Mumbai"
    }
  ]
};

// ============================================
// 2. Application State
// ============================================

const AppState = {
  currentPage: 0,
  totalPages: 5,
  currentPin: null,
  guestData: null,
  isAudioPlaying: false,
  touchStartX: 0,
  touchEndX: 0
};

// ============================================
// 3. DOM Elements
// ============================================

let DOM = {};

function initializeDOM() {
  DOM = {
    // Modal elements
    pinModal: document.getElementById('pinModal'),
    pinInput: document.getElementById('pinInput'),
    pinSubmit: document.getElementById('pinSubmit'),
    pinError: document.getElementById('pinError'),
    pinSwitcher: document.getElementById('pinSwitcher'),
    
    // Navigation elements
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    currentPageSpan: document.getElementById('currentPage'),
    totalPagesSpan: document.getElementById('totalPages'),
    
    // Audio elements
    audioToggle: document.getElementById('audioToggle'),
    bgMusic: document.getElementById('bgMusic'),
    playIcon: document.querySelector('.play-icon'),
    pauseIcon: document.querySelector('.pause-icon'),
    
    // RSVP elements
    rsvpWhatsApp: document.getElementById('rsvpWhatsApp'),
    rsvpEmail: document.getElementById('rsvpEmail'),
    
    // Content containers
    book: document.getElementById('book'),
    pages: document.querySelectorAll('.page'),
    eventsContainer: document.getElementById('eventsContainer')
  };
}

// ============================================
// 4. URL Parameter & PIN Management
// ============================================

function getURLParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

function validatePIN(pin) {
  return GUEST_DATA.hasOwnProperty(pin);
}

function loadGuestData(pin) {
  if (validatePIN(pin)) {
    AppState.currentPin = pin;
    AppState.guestData = GUEST_DATA[pin];
    return true;
  }
  return false;
}

function showPINModal() {
  DOM.pinModal.classList.remove('hidden');
  DOM.pinInput.value = '';
  DOM.pinError.textContent = '';
  DOM.pinInput.focus();
}

function hidePINModal() {
  DOM.pinModal.classList.add('hidden');
}

function handlePINSubmit() {
  const pin = DOM.pinInput.value.trim();
  
  if (!pin) {
    DOM.pinError.textContent = 'Please enter a PIN';
    return;
  }
  
  if (loadGuestData(pin)) {
    hidePINModal();
    updateDynamicContent();
    DOM.pinError.textContent = '';
  } else {
    DOM.pinError.textContent = 'Invalid PIN. Please try again or use 9999 for demo.';
    DOM.pinInput.value = '';
    DOM.pinInput.focus();
  }
}

function initializePIN() {
  const urlPin = getURLParameter('pin');
  
  if (urlPin && loadGuestData(urlPin)) {
    hidePINModal();
    updateDynamicContent();
  } else {
    showPINModal();
  }
}

// ============================================
// 5. Dynamic Content Injection
// ============================================

function updateDynamicContent() {
  // Update wedding config data
  document.querySelectorAll('[data-dynamic]').forEach(element => {
    const key = element.getAttribute('data-dynamic');
    if (WEDDING_CONFIG[key]) {
      element.textContent = WEDDING_CONFIG[key];
    }
  });
  
  // Update guest-specific data
  if (AppState.guestData) {
    document.querySelectorAll('[data-guest]').forEach(element => {
      const key = element.getAttribute('data-guest');
      
      if (key === 'vipAccess') {
        // Show/hide VIP badge based on access
        if (AppState.guestData.vipAccess) {
          element.style.display = 'block';
        } else {
          element.style.display = 'none';
        }
      } else if (key === 'personalizedMessage') {
        element.innerHTML = `<p>${AppState.guestData[key]}</p>`;
      } else if (AppState.guestData[key]) {
        element.textContent = AppState.guestData[key];
      }
    });
  }
  
  // Render events
  renderEvents();
}

function renderEvents() {
  if (!DOM.eventsContainer) return;
  
  DOM.eventsContainer.innerHTML = '';
  
  WEDDING_CONFIG.events.forEach(event => {
    const eventCard = document.createElement('div');
    eventCard.className = 'event-card';
    
    eventCard.innerHTML = `
      <h3 class="event-name">${event.name}</h3>
      <p class="event-time">${event.time}</p>
      <p class="event-venue">${event.venueName}</p>
      <a href="${event.mapUrl}" target="_blank" rel="noopener noreferrer" class="event-map-link">
        📍 View on Google Maps
      </a>
    `;
    
    DOM.eventsContainer.appendChild(eventCard);
  });
}

// ============================================
// 6. Page Navigation System (Mobile-Only)
// ============================================

function updatePageDisplay() {
  DOM.currentPageSpan.textContent = AppState.currentPage + 1;
  DOM.totalPagesSpan.textContent = AppState.totalPages;
  
  // Update button states
  DOM.prevBtn.disabled = AppState.currentPage === 0;
  DOM.nextBtn.disabled = AppState.currentPage === AppState.totalPages - 1;
  
  // Mobile-only: Show only active page
  showMobilePage(AppState.currentPage);
}

function showMobilePage(pageIndex) {
  DOM.pages.forEach((page, index) => {
    // Remove active class from all pages
    page.classList.remove('active');
    
    // Add active class only to current page
    if (index === pageIndex) {
      page.classList.add('active');
    }
  });
}

function nextPage() {
  if (AppState.currentPage < AppState.totalPages - 1) {
    AppState.currentPage++;
    updatePageDisplay();
  }
}

function prevPage() {
  if (AppState.currentPage > 0) {
    AppState.currentPage--;
    updatePageDisplay();
  }
}

// ============================================
// 7. Touch/Swipe Support
// ============================================

function handleTouchStart(e) {
  AppState.touchStartX = e.changedTouches[0].screenX;
}

function handleTouchEnd(e) {
  AppState.touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
}

function handleSwipe() {
  const swipeThreshold = 30; // Optimized for mobile
  const diff = AppState.touchStartX - AppState.touchEndX;
  
  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swipe left - next page
      nextPage();
    } else {
      // Swipe right - previous page
      prevPage();
    }
  }
}

// ============================================
// Handle Window Resize (Orientation Changes)
// ============================================

let resizeTimeout;
function handleResize() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Refresh display on orientation change
        updatePageDisplay();
    }, 250);
}

// ============================================
// 8. Audio Control
// ============================================

function toggleAudio() {
  if (AppState.isAudioPlaying) {
    DOM.bgMusic.pause();
    AppState.isAudioPlaying = false;
    DOM.playIcon.classList.remove('hidden');
    DOM.pauseIcon.classList.add('hidden');
  } else {
    DOM.bgMusic.play().catch(err => {
      console.log('Audio playback failed:', err);
    });
    AppState.isAudioPlaying = true;
    DOM.playIcon.classList.add('hidden');
    DOM.pauseIcon.classList.remove('hidden');
  }
}

// ============================================
// 9. RSVP Functionality
// ============================================

function generateWhatsAppRSVP() {
  const guestName = AppState.guestData ? AppState.guestData.headOfFamily : 'Guest';
  const message = `Namaste! ${guestName} confirming attendance for the wedding of ${WEDDING_CONFIG.brideName} & ${WEDDING_CONFIG.groomName} on ${WEDDING_CONFIG.dates}. Looking forward to celebrating with you!`;
  const phone = "919999999999"; // Replace with actual wedding contact number
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function generateEmailRSVP() {
  const guestName = AppState.guestData ? AppState.guestData.headOfFamily : 'Guest';
  const subject = `Wedding RSVP - ${guestName}`;
  const body = `Dear Mehta & Kapoor Families,

${guestName} is pleased to confirm attendance for the wedding celebration of ${WEDDING_CONFIG.brideName} and ${WEDDING_CONFIG.groomName}.

Wedding Dates: ${WEDDING_CONFIG.dates}

We look forward to celebrating this joyous occasion with you.

With warm regards,
${guestName}`;
  
  const url = `mailto:wedding@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = url;
}

// ============================================
// 10. Keyboard Navigation
// ============================================

function handleKeyPress(e) {
  // Don't handle keyboard events when modal is open or input is focused
  if (!DOM.pinModal.classList.contains('hidden') || document.activeElement === DOM.pinInput) {
    return;
  }
  
  switch(e.key) {
    case 'ArrowLeft':
    case 'ArrowUp':
      prevPage();
      break;
    case 'ArrowRight':
    case 'ArrowDown':
    case ' ':
      e.preventDefault();
      nextPage();
      break;
    case 'Home':
      AppState.currentPage = 0;
      updatePageDisplay();
      break;
    case 'End':
      AppState.currentPage = AppState.totalPages - 1;
      updatePageDisplay();
      break;
  }
}

// ============================================
// 11. Event Listeners Setup
// ============================================

function setupEventListeners() {
  // PIN Modal events
  DOM.pinSubmit.addEventListener('click', handlePINSubmit);
  DOM.pinInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handlePINSubmit();
    }
  });
  
  DOM.pinSwitcher.addEventListener('click', () => {
    showPINModal();
  });
  
  // Navigation events
  DOM.prevBtn.addEventListener('click', prevPage);
  DOM.nextBtn.addEventListener('click', nextPage);
  
  // Touch events for swipe
  DOM.book.addEventListener('touchstart', handleTouchStart, { passive: true });
  DOM.book.addEventListener('touchend', handleTouchEnd, { passive: true });
  
  // Keyboard navigation
  document.addEventListener('keydown', handleKeyPress);
  
  // Audio control
  DOM.audioToggle.addEventListener('click', toggleAudio);
  
  // RSVP buttons
  DOM.rsvpWhatsApp.addEventListener('click', generateWhatsAppRSVP);
  DOM.rsvpEmail.addEventListener('click', generateEmailRSVP);
  
  // Handle audio errors gracefully
  DOM.bgMusic.addEventListener('error', () => {
    console.log('Audio file not available');
  });
  
  // Window resize handler for responsive adjustments
  window.addEventListener('resize', handleResize);
}

// ============================================
// 12. Initialization
// ============================================

function init() {
  // Initialize DOM references
  initializeDOM();
  
  // Set total pages
  DOM.totalPagesSpan.textContent = AppState.totalPages;
  
  // Setup event listeners
  setupEventListeners();
  
  // Initialize PIN and load guest data
  initializePIN();
  
  // Initialize page display
  updatePageDisplay();
  
  // Add entrance animation
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
}

// ============================================
// 13. Start Application
// ============================================

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ============================================
// 14. Utility Functions
// ============================================

// Prevent default touch behavior on book to avoid scrolling issues
document.addEventListener('DOMContentLoaded', () => {
  const book = document.getElementById('book');
  if (book) {
    book.addEventListener('touchmove', (e) => {
      // Allow scrolling within page content but prevent on book wrapper
      if (e.target.closest('.page-content')) {
        return;
      }
      e.preventDefault();
    }, { passive: false });
  }
});

// Add smooth fade-in on page load
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// Export for debugging (optional)
if (typeof window !== 'undefined') {
  window.WeddingCard = {
    AppState,
    GUEST_DATA,
    WEDDING_CONFIG,
    goToPage: (index) => {
      if (index >= 0 && index < AppState.totalPages) {
        AppState.currentPage = index;
        updatePageDisplay();
      }
    },
    loadGuest: (pin) => {
      if (loadGuestData(pin)) {
        updateDynamicContent();
        hidePINModal();
        return true;
      }
      return false;
    }
  };
}
