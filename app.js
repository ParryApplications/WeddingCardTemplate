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
  touchEndX: 0,
  audioFadeInterval: null,
  isAnimating: false,  // NEW: Prevent multiple animations
  animationDirection: null  // NEW: Track animation direction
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
    
    // Auto-play music after successful PIN entry
    setTimeout(() => {
      autoPlayMusic();
    }, 500); // Small delay to ensure modal is hidden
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
// 6. Page Navigation System with 3D Flip Animation
// ============================================

function updatePageDisplay() {
  DOM.currentPageSpan.textContent = AppState.currentPage + 1;
  DOM.totalPagesSpan.textContent = AppState.totalPages;
  
  // Update button states
  DOM.prevBtn.disabled = AppState.currentPage === 0 || AppState.isAnimating;
  DOM.nextBtn.disabled = AppState.currentPage === AppState.totalPages - 1 || AppState.isAnimating;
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
  
  // No height manipulation needed - CSS flow handles it automatically
}

// ============================================
// 3D Page Flip Animation Controller
// ============================================

function animatePageFlip(direction) {
  // Prevent multiple animations
  if (AppState.isAnimating) return;
  
  // Validate direction
  const currentIdx = AppState.currentPage;
  const nextIdx = direction === 'forward' ? currentIdx + 1 : currentIdx - 1;
  
  // Boundary check
  if (nextIdx < 0 || nextIdx >= AppState.totalPages) return;
  
  // Set animation state
  AppState.isAnimating = true;
  AppState.animationDirection = direction;
  
  // Disable navigation buttons
  DOM.prevBtn.disabled = true;
  DOM.nextBtn.disabled = true;
  
  // Get page elements
  const currentPage = DOM.pages[currentIdx];
  const nextPage = DOM.pages[nextIdx];
  
  // Prepare animation
  prepareFlipAnimation(currentPage, nextPage, direction);
  
  // Execute animation
  requestAnimationFrame(() => {
    executeFlipAnimation(currentPage, nextPage, direction, currentIdx, nextIdx);
  });
}

function prepareFlipAnimation(currentPage, nextPage, direction) {
  // Enable GPU acceleration
  currentPage.style.willChange = 'transform, opacity';
  nextPage.style.willChange = 'transform, opacity';
  
  // Flow-based positioning setup:
  // - currentPage stays position: relative (keeps .book sized correctly)
  // - nextPage becomes position: absolute (overlays for visual flip)
  // CSS animation classes will handle display and positioning
}

function executeFlipAnimation(currentPage, nextPage, direction, currentIdx, nextIdx) {
  // Remove active class from current
  currentPage.classList.remove('active');
  
  // Add animation classes
  if (direction === 'forward') {
    currentPage.classList.add('flip-forward-out');
    nextPage.classList.add('flip-forward-in');
  } else {
    currentPage.classList.add('flip-backward-out');
    nextPage.classList.add('flip-backward-in');
  }
  
  // Listen for animation end
  const handleAnimationEnd = (event) => {
    // Check for page flip animation names
    const isPageFlipAnimation = [
      'pageFlipForwardOut', 'pageFlipForwardIn',
      'pageFlipBackwardOut', 'pageFlipBackwardIn'
    ].includes(event.animationName);
    
    if (event.target === nextPage && isPageFlipAnimation) {
      cleanupFlipAnimation(currentPage, nextPage, direction, nextIdx);
      nextPage.removeEventListener('animationend', handleAnimationEnd);
    }
  };
  
  nextPage.addEventListener('animationend', handleAnimationEnd);
  
  // Fallback timeout in case animationend doesn't fire (1000ms for 800ms animation + buffer)
  setTimeout(() => {
    if (AppState.isAnimating) {
      cleanupFlipAnimation(currentPage, nextPage, direction, nextIdx);
    }
  }, 1000);
}

function cleanupFlipAnimation(currentPage, nextPage, direction, nextIdx) {
  // Remove animation classes
  currentPage.classList.remove('flip-forward-out', 'flip-backward-out');
  nextPage.classList.remove('flip-forward-in', 'flip-backward-in');
  
  // Update page states - remove active from old, add to new
  currentPage.classList.remove('active');
  nextPage.classList.add('active');
  
  // Remove will-change
  currentPage.style.willChange = 'auto';
  nextPage.style.willChange = 'auto';
  
  // Update app state FIRST before updating UI
  AppState.currentPage = nextIdx;
  AppState.isAnimating = false;
  AppState.animationDirection = null;
  
  // Update UI (this will now use the correct currentPage value)
  updatePageDisplay();
  
  // Scroll to top of the new page
  // 1. Scroll window to top
  window.scrollTo({ top: 0, behavior: 'instant' });
  
  // 2. Scroll page content to top
  const pageContent = nextPage.querySelector('.page-content');
  if (pageContent) {
    pageContent.scrollTop = 0;
  }
  
  // 3. Scroll events container to top (if exists on this page)
  const eventsContainer = nextPage.querySelector('.events-container');
  if (eventsContainer) {
    eventsContainer.scrollTop = 0;
  }
  
  // No height manipulation needed - CSS flow handles it automatically
  // The active page (position: relative) naturally sizes .book
}

function nextPage() {
  if (AppState.currentPage < AppState.totalPages - 1 && !AppState.isAnimating) {
    animatePageFlip('forward');
  }
}

function prevPage() {
  if (AppState.currentPage > 0 && !AppState.isAnimating) {
    animatePageFlip('backward');
  }
}

// ============================================
// 7. Touch/Swipe Support (DISABLED)
// ============================================
// Navigation is restricted to Next/Previous buttons only
// Touch/swipe gestures are disabled per requirements

// function handleTouchStart(e) {
//   AppState.touchStartX = e.changedTouches[0].screenX;
// }

// function handleTouchEnd(e) {
//   AppState.touchEndX = e.changedTouches[0].screenX;
//   handleSwipe();
// }

// function handleSwipe() {
//   const swipeThreshold = 30; // Optimized for mobile
//   const diff = AppState.touchStartX - AppState.touchEndX;
//
//   if (Math.abs(diff) > swipeThreshold) {
//     if (diff > 0) {
//       // Swipe left - next page
//       nextPage();
//     } else {
//       // Swipe right - previous page
//       prevPage();
//     }
//   }
// }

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

// Audio fade effect functions
function fadeIn(audio, duration = 1000) {
  audio.volume = 0;
  const step = 0.05;
  const stepTime = duration / (1 / step);
  
  const fadeInterval = setInterval(() => {
    if (audio.volume < 0.95) {
      audio.volume = Math.min(audio.volume + step, 1);
    } else {
      audio.volume = 1;
      clearInterval(fadeInterval);
    }
  }, stepTime);
}

function fadeOut(audio, duration = 2000) {
  const step = 0.05;
  const stepTime = duration / (audio.volume / step);
  
  if (AppState.audioFadeInterval) {
    clearInterval(AppState.audioFadeInterval);
  }
  
  AppState.audioFadeInterval = setInterval(() => {
    if (audio.volume > step) {
      audio.volume = Math.max(audio.volume - step, 0);
    } else {
      audio.volume = 0;
      clearInterval(AppState.audioFadeInterval);
      AppState.audioFadeInterval = null;
    }
  }, stepTime);
}

function setupAudioFadeLoop() {
  let hasStartedFadeOut = false;
  
  // Listen for when audio is about to end
  DOM.bgMusic.addEventListener('timeupdate', () => {
    if (!AppState.isAudioPlaying) return;
    
    const fadeOutDuration = 2; // Start fade out 2 seconds before end
    const timeLeft = DOM.bgMusic.duration - DOM.bgMusic.currentTime;
    
    // Start fade out near the end
    if (timeLeft <= fadeOutDuration && timeLeft > fadeOutDuration - 0.1 && !hasStartedFadeOut) {
      hasStartedFadeOut = true;
      fadeOut(DOM.bgMusic, 2000);
    }
    
    // Reset fade out flag when track restarts
    if (DOM.bgMusic.currentTime < 1) {
      hasStartedFadeOut = false;
    }
  });
  
  // When audio loops back to start, fade back in
  DOM.bgMusic.addEventListener('ended', () => {
    if (AppState.isAudioPlaying) {
      // Reset volume and restart with fade in
      setTimeout(() => {
        DOM.bgMusic.currentTime = 0;
        fadeIn(DOM.bgMusic, 1000);
        hasStartedFadeOut = false;
      }, 100);
    }
  });
}

function autoPlayMusic() {
  // Auto-play music after PIN entry
  if (!AppState.isAudioPlaying) {
    DOM.bgMusic.load();
    DOM.bgMusic.volume = 0; // Start at 0 for fade in
    
    const playPromise = DOM.bgMusic.play();
    
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Audio started playing successfully
          AppState.isAudioPlaying = true;
          DOM.playIcon.classList.add('hidden');
          DOM.pauseIcon.classList.remove('hidden');
          fadeIn(DOM.bgMusic, 1000); // Fade in over 1 second
        })
        .catch(err => {
          console.error('Auto-play failed:', err);
          // Silently fail - user can manually click play button
          AppState.isAudioPlaying = false;
          DOM.playIcon.classList.remove('hidden');
          DOM.pauseIcon.classList.add('hidden');
        });
    }
  }
}

function toggleAudio() {
  if (AppState.isAudioPlaying) {
    DOM.bgMusic.pause();
    AppState.isAudioPlaying = false;
    DOM.playIcon.classList.remove('hidden');
    DOM.pauseIcon.classList.add('hidden');
    if (AppState.audioFadeInterval) {
      clearInterval(AppState.audioFadeInterval);
      AppState.audioFadeInterval = null;
    }
  } else {
    // Ensure audio is loaded before playing
    DOM.bgMusic.load();
    DOM.bgMusic.volume = 0; // Start at 0 for fade in
    
    const playPromise = DOM.bgMusic.play();
    
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Audio started playing successfully
          AppState.isAudioPlaying = true;
          DOM.playIcon.classList.add('hidden');
          DOM.pauseIcon.classList.remove('hidden');
          fadeIn(DOM.bgMusic, 1000); // Fade in over 1 second
        })
        .catch(err => {
          console.error('Audio playback failed:', err);
          // Reset UI state on failure
          AppState.isAudioPlaying = false;
          DOM.playIcon.classList.remove('hidden');
          DOM.pauseIcon.classList.add('hidden');
          
          // Show user-friendly error
          alert('Unable to play audio. Please check your internet connection or try again.');
        });
    }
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
// 10. Keyboard Navigation (DISABLED)
// ============================================
// Navigation is restricted to Next/Previous buttons only
// Keyboard navigation is disabled per requirements

// function handleKeyPress(e) {
//   // Don't handle keyboard events when modal is open or input is focused
//   if (!DOM.pinModal.classList.contains('hidden') || document.activeElement === DOM.pinInput) {
//     return;
//   }
//
//   switch(e.key) {
//     case 'ArrowLeft':
//     case 'ArrowUp':
//       prevPage();
//       break;
//     case 'ArrowRight':
//     case 'ArrowDown':
//     case ' ':
//       e.preventDefault();
//       nextPage();
//       break;
//     case 'Home':
//       AppState.currentPage = 0;
//       updatePageDisplay();
//       break;
//     case 'End':
//       AppState.currentPage = AppState.totalPages - 1;
//       updatePageDisplay();
//       break;
//   }
// }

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
  
  // Navigation events - ONLY Next/Previous buttons are enabled
  DOM.prevBtn.addEventListener('click', prevPage);
  DOM.nextBtn.addEventListener('click', nextPage);
  
  // Touch events for swipe - DISABLED per requirements
  // DOM.book.addEventListener('touchstart', handleTouchStart, { passive: true });
  // DOM.book.addEventListener('touchend', handleTouchEnd, { passive: true });
  
  // Keyboard navigation - DISABLED per requirements
  // document.addEventListener('keydown', handleKeyPress);
  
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
  
  // Setup audio fade loop
  setupAudioFadeLoop();
  
  // Initialize PIN and load guest data
  initializePIN();
  
  // Initialize page display - show first page immediately
  if (DOM.pages && DOM.pages.length > 0) {
    DOM.pages[0].classList.add('active');
  }
  updatePageDisplay();
  // No updateBookHeight() call - CSS flow handles sizing automatically
  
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
