# Indian Digital Wedding Card - Architecture & Implementation Plan

## Project Overview
A single-page, highly responsive interactive Indian Digital Wedding Card application using plain HTML5, CSS3, and modern JavaScript (ES6+). The application features personalized content based on PIN authentication, 3D page-flip animations, and complete mobile responsiveness.

---

## 1. Project Structure

```
WeddingCardSite/
├── index.html          # Main HTML structure (✅ COMPLETED)
├── styles.css          # All styling and animations
├── app.js              # JavaScript logic and data
├── plans/              # Architecture documentation
│   └── wedding-card-architecture.md
└── README.md           # Usage documentation
```

---

## 2. HTML Structure Analysis (COMPLETED)

The [`index.html`](index.html) file contains:

### Key Components:
1. **PIN Entry Modal** - Authentication overlay for guest access
2. **Audio Toggle Button** - Background music control
3. **PIN Switcher Button** - Demo/testing functionality
4. **5-Page Wedding Card**:
   - Page 1: Cover with couple names and dates
   - Page 2: Personalized greeting with guest name
   - Page 3: Couple introduction/story
   - Page 4: Wedding itinerary with events
   - Page 5: RSVP and venue information
5. **Navigation Controls** - Previous/Next buttons with page indicator

### Dynamic Data Attributes:
- `data-dynamic="brideName|groomName|dates"` - Wedding config data
- `data-guest="headOfFamily|personalizedMessage|vipAccess"` - Guest-specific data

---

## 3. CSS Architecture Plan (styles.css)

### 3.1 Design System

#### Color Palette
```css
--color-maroon: #800020;        /* Primary - Deep Maroon */
--color-gold: #D4AF37;          /* Accent - Royal Gold */
--color-ivory: #FFFFF0;         /* Background - Ivory */
--color-peacock: #0F4C81;       /* Accent - Peacock Blue */
--color-emerald: #50C878;       /* Accent - Emerald */
--color-text-dark: #2C1810;     /* Text - Dark Brown */
--color-text-light: #F5F5DC;    /* Text - Light Beige */
```

#### Typography
```css
--font-heading: 'Cinzel', serif;        /* Royal headings */
--font-script: 'Great Vibes', cursive;  /* Decorative script */
--font-body: 'Poppins', sans-serif;     /* Body text */
```

### 3.2 CSS Module Breakdown

#### Module 1: Reset & Base Styles
- CSS reset/normalize
- Box-sizing, smooth scrolling
- Base typography and color variables

#### Module 2: Layout System
- Container and wrapper styles
- Flexbox/Grid layouts for responsive design
- Page structure and positioning

#### Module 3: PIN Modal Styling
- Modal overlay with backdrop blur
- Centered modal content
- Input field and button styling
- Error message styling
- Ganesh icon and decorative elements

#### Module 4: Book/Card Layout
- Book wrapper with perspective
- Page dimensions and positioning
- Decorative borders and corners
- Mandala corner patterns (CSS or SVG)

#### Module 5: 3D Page Flip Animations
```css
/* Key animation requirements: */
- transform-style: preserve-3d
- perspective: 1500px
- rotateY transitions for page turns
- Z-index management for page stacking
- Backface visibility handling
- Shadow effects for depth
```

#### Module 6: Page-Specific Styles
- Cover page with ornate design
- Greeting page with Kalash icon
- Couple intro with profile frames
- Itinerary with event cards
- RSVP page with buttons and badges

#### Module 7: Interactive Elements
- Navigation buttons (hover, active states)
- Audio toggle button (floating, animated)
- PIN switcher button
- RSVP buttons (WhatsApp green, Email blue)
- VIP badge styling

#### Module 8: Responsive Design
```css
/* Breakpoints: */
- Mobile: < 768px (single page, vertical scroll)
- Tablet: 768px - 1024px (optimized dual-page)
- Desktop: > 1024px (full book experience)
```

#### Module 9: Animations & Transitions
- Page flip animation (0.8s ease-in-out)
- Fade-in effects for content
- Hover effects on buttons
- Pulse animation for decorative elements
- Smooth transitions for all interactive elements

#### Module 10: Decorative Elements
- Floral motifs and dividers
- Mandala patterns
- Om symbol styling
- SVG icon styling
- Gradient overlays

---

## 4. JavaScript Architecture Plan (app.js)

### 4.1 Data Structures

#### Guest Data HashMap
```javascript
const GUEST_DATA = {
  "1001": {
    headOfFamily: "Mr. Ramesh Sharma & Family",
    personalizedMessage: "We cordially invite you to share in our joy...",
    vipAccess: true
  },
  "1002": {
    headOfFamily: "Dr. Sunita Patel",
    personalizedMessage: "We look forward to hosting you...",
    vipAccess: false
  },
  "9999": {
    headOfFamily: "Honored Guest",
    personalizedMessage: "We request the pleasure of your company...",
    vipAccess: false
  },
  "default": {
    headOfFamily: "Honored Guest",
    personalizedMessage: "We request the pleasure of your company...",
    vipAccess: false
  }
};
```

#### Wedding Configuration Object
```javascript
const WEDDING_CONFIG = {
  brideName: "Ananya",
  groomName: "Rohan",
  dates: "December 12th - 14th, 2026",
  events: [
    {
      name: "Haldi & Mehendi",
      time: "Dec 12, 10:00 AM",
      venueName: "The Royal Lawns, Hotel Oberoi",
      mapUrl: "https://maps.google.com/?q=Hotel+Oberoi"
    },
    {
      name: "Sangeet Night",
      time: "Dec 12, 7:00 PM",
      venueName: "Grand Ballroom, Hotel Oberoi",
      mapUrl: "https://maps.google.com/?q=Hotel+Oberoi"
    },
    {
      name: "Wedding Ceremony (Pheras)",
      time: "Dec 13, 7:00 PM",
      venueName: "Grand Palace Ballroom",
      mapUrl: "https://maps.google.com/?q=Grand+Palace"
    },
    {
      name: "Reception",
      time: "Dec 14, 6:00 PM",
      venueName: "Riverside Gardens",
      mapUrl: "https://maps.google.com/?q=Riverside+Gardens"
    }
  ]
};
```

### 4.2 JavaScript Module Breakdown

#### Module 1: Application State
```javascript
const AppState = {
  currentPage: 0,
  totalPages: 5,
  currentPin: null,
  guestData: null,
  isAudioPlaying: false
};
```

#### Module 2: URL & PIN Management
- Parse URL parameters (`?pin=1001`)
- Validate PIN against GUEST_DATA
- Show/hide PIN modal
- Store current PIN in state
- PIN switcher functionality

#### Module 3: Dynamic Content Injection
- Update all `[data-dynamic]` elements with WEDDING_CONFIG
- Update all `[data-guest]` elements with guest-specific data
- Render events dynamically in itinerary
- Show/hide VIP badge based on access level

#### Module 4: Page Navigation System
- Track current page index
- Next/Previous button handlers
- Update page indicator
- Disable buttons at boundaries
- Apply flip animations

#### Module 5: Page Flip Animation Controller
```javascript
function flipToPage(pageIndex) {
  // Calculate rotation angles
  // Apply 3D transforms
  // Manage z-index stacking
  // Update navigation state
}
```

#### Module 6: Touch/Swipe Support
- Detect touch start/move/end events
- Calculate swipe direction and distance
- Trigger page navigation on swipe
- Prevent default scroll behavior during swipe

#### Module 7: Audio Control
- Play/pause background music
- Toggle play/pause icons
- Handle audio loading errors
- Persist audio state

#### Module 8: RSVP Functionality
```javascript
function generateWhatsAppRSVP(guestName) {
  const message = `Hello! ${guestName} confirming attendance...`;
  const phone = "+919870154269"; // Wedding contact
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function generateEmailRSVP(guestName) {
  const subject = "Wedding RSVP - " + guestName;
  const body = "I am pleased to confirm my attendance...";
  return `mailto:parryapplications@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
```

#### Module 9: Event Listeners Setup
- DOMContentLoaded initialization
- Button click handlers
- Touch event handlers
- Keyboard navigation (arrow keys)
- Window resize handler for responsive adjustments

#### Module 10: Utility Functions
- DOM element selectors
- Animation helpers
- Data validation
- Error handling

---

## 5. Feature Implementation Details

### 5.1 3D Page Flip Animation

#### CSS Approach:
```css
.book {
  perspective: 1500px;
  transform-style: preserve-3d;
}

.page {
  position: absolute;
  transform-origin: left center;
  transition: transform 0.8s cubic-bezier(0.645, 0.045, 0.355, 1);
  backface-visibility: hidden;
}

.page.flipped {
  transform: rotateY(-180deg);
}
```

#### JavaScript Control:
- Calculate which pages should be flipped based on current index
- Apply/remove `.flipped` class
- Manage z-index to ensure proper stacking order
- Add shadow effects during transition

### 5.2 Responsive Behavior

#### Mobile (< 768px):
- Single page view (no dual-page spread)
- Vertical scroll alternative or simplified flip
- Larger touch targets for buttons
- Simplified decorative elements
- Stack navigation buttons vertically

#### Tablet (768px - 1024px):
- Optimized dual-page spread
- Medium-sized decorative elements
- Touch-friendly navigation

#### Desktop (> 1024px):
- Full book experience with realistic depth
- Hover effects on interactive elements
- Keyboard navigation support
- Rich decorative elements

### 5.3 PIN Authentication Flow

```mermaid
graph TD
    A[Page Load] --> B{URL has PIN?}
    B -->|Yes| C[Validate PIN]
    B -->|No| D[Show PIN Modal]
    C -->|Valid| E[Load Guest Data]
    C -->|Invalid| D
    D --> F[User Enters PIN]
    F --> G[Submit PIN]
    G --> C
    E --> H[Inject Dynamic Content]
    H --> I[Show Wedding Card]
```

### 5.4 Dynamic Content Update Flow

```mermaid
graph LR
    A[Guest Data Loaded] --> B[Find data-dynamic elements]
    A --> C[Find data-guest elements]
    B --> D[Update with WEDDING_CONFIG]
    C --> E[Update with GUEST_DATA]
    D --> F[Render Events]
    E --> G[Show/Hide VIP Badge]
    F --> H[Content Ready]
    G --> H
```

---

## 6. Implementation Checklist

### Phase 1: CSS Foundation
- [ ] Set up CSS variables and design system
- [ ] Create reset and base styles
- [ ] Build layout system and containers
- [ ] Style PIN modal and overlay
- [ ] Design book wrapper and page structure

### Phase 2: Page Styling
- [ ] Style cover page with decorative elements
- [ ] Style greeting page with Kalash icon
- [ ] Style couple introduction page
- [ ] Style itinerary page with event cards
- [ ] Style RSVP page with buttons and badges

### Phase 3: 3D Animations
- [ ] Implement 3D perspective and transforms
- [ ] Create page flip animation
- [ ] Add depth shadows and effects
- [ ] Test animation smoothness
- [ ] Optimize performance

### Phase 4: Responsive Design
- [ ] Create mobile breakpoint styles
- [ ] Create tablet breakpoint styles
- [ ] Create desktop breakpoint styles
- [ ] Test across different screen sizes
- [ ] Adjust touch targets for mobile

### Phase 5: JavaScript Core
- [ ] Set up data structures (GUEST_DATA, WEDDING_CONFIG)
- [ ] Implement application state management
- [ ] Create URL parameter parser
- [ ] Build PIN validation system
- [ ] Implement dynamic content injection

### Phase 6: Navigation & Interaction
- [ ] Build page navigation system
- [ ] Implement flip animation controller
- [ ] Add touch/swipe support
- [ ] Add keyboard navigation
- [ ] Update page indicators

### Phase 7: Features
- [ ] Implement audio controls
- [ ] Create RSVP functionality
- [ ] Add PIN switcher
- [ ] Render dynamic events
- [ ] Show/hide VIP badge

### Phase 8: Polish & Testing
- [ ] Test all interactions
- [ ] Test responsive behavior
- [ ] Test on different browsers
- [ ] Optimize performance
- [ ] Add error handling

### Phase 9: Documentation
- [ ] Create README with usage instructions
- [ ] Document how to add new guests
- [ ] Document how to update wedding details
- [ ] Add inline code comments
- [ ] Create demo PIN list

---

## 7. Technical Specifications

### Browser Support
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance Targets
- Initial load: < 2 seconds
- Page flip animation: 60fps
- Touch response: < 100ms
- No layout shifts during animations

### Accessibility Considerations
- ARIA labels on interactive elements
- Keyboard navigation support
- Sufficient color contrast
- Focus indicators on interactive elements
- Screen reader friendly content structure

---

## 8. Future Enhancements (Optional)

- [ ] Add photo gallery page
- [ ] Implement countdown timer to wedding
- [ ] Add gift registry links
- [ ] Create downloadable calendar invite
- [ ] Add social media sharing
- [ ] Implement guest message board
- [ ] Add multiple language support
- [ ] Create admin panel for easy updates

---

## 9. Testing Strategy

### Manual Testing
1. PIN authentication with valid/invalid PINs
2. Page navigation (buttons, swipes, keyboard)
3. Dynamic content updates for different guests
4. Audio controls
5. RSVP buttons (WhatsApp, Email)
6. Responsive behavior on different devices
7. VIP badge visibility

### Browser Testing
- Test on Chrome, Firefox, Safari, Edge
- Test on mobile devices (iOS, Android)
- Test on different screen sizes

### Performance Testing
- Check animation frame rates
- Monitor memory usage
- Test on slower devices
- Optimize asset loading

---

## 10. Deployment Notes

### Self-Contained Requirements
- All code in 3 files (HTML, CSS, JS)
- No external dependencies except Google Fonts
- No backend or database required
- Can be hosted on any static hosting service
- Works offline after initial load

### Hosting Options
- GitHub Pages
- Netlify
- Vercel
- Any web server (Apache, Nginx)
- Local file system (file://)

---

## Summary

This architecture provides a complete blueprint for building a professional, interactive Indian Digital Wedding Card. The implementation is broken down into manageable phases, each with clear deliverables and testing criteria.

**Next Steps:**
1. Review and approve this architecture plan
2. Begin Phase 1: CSS Foundation
3. Proceed through phases sequentially
4. Test thoroughly at each phase
5. Deploy and share with guests

