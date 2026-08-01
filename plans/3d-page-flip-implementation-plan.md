# 3D Page Flip Effect - Implementation Plan

## 📋 Overview

This plan outlines the implementation of a smooth, visually appealing 3D page flip effect for the wedding invitation card. The effect will trigger when users press the Next or Previous navigation buttons, creating a book-like page-turning experience.

## 🎯 Objectives

- Create a realistic 3D page flip animation
- Ensure smooth performance on mobile devices
- Maintain accessibility and user experience
- Provide graceful fallbacks for older devices
- Keep the implementation lightweight and efficient

## 📊 Current State Analysis

### Existing Navigation System
- **Current Behavior**: Simple show/hide toggle using `.active` class
- **Pages**: 5 total pages (Cover, Greeting, Couple Intro, Itinerary, RSVP)
- **Navigation**: Fixed bottom navigation with Previous/Next buttons
- **Display Logic**: Only one page visible at a time (`display: none/block`)
- **Platform**: Mobile-first (desktop shows redirect message)

### Current Code Structure
```javascript
// Current page switching in app.js (lines 265-275)
function showMobilePage(pageIndex) {
  DOM.pages.forEach((page, index) => {
    page.classList.remove('active');
    if (index === pageIndex) {
      page.classList.add('active');
    }
  });
}
```

### Current CSS
```css
/* Current page display (styles.css lines 271-288) */
.page {
  display: none;  /* Hidden by default */
}
.page.active {
  display: block;  /* Show active page */
}
```

## 🎨 3D Flip Animation Design

### Animation Types Considered

#### Option 1: Horizontal Book Flip (RECOMMENDED)
**Description**: Pages flip horizontally like a real book, rotating around the Y-axis

**Pros**:
- Most natural for a book/card metaphor
- Familiar user experience
- Works well with portrait mobile orientation
- Smooth and elegant

**Cons**:
- Requires careful z-index management
- More complex CSS transforms

#### Option 2: Vertical Flip
**Description**: Pages flip vertically, rotating around the X-axis

**Pros**:
- Simpler implementation
- Good for scrolling metaphor

**Cons**:
- Less natural for a book
- May feel awkward on mobile

#### Option 3: Cube Rotation
**Description**: Pages arranged on cube faces

**Pros**:
- Very 3D effect
- Unique visual

**Cons**:
- Heavy performance impact
- Complex implementation
- May be disorienting

**SELECTED APPROACH**: **Option 1 - Horizontal Book Flip**

### Animation Specifications

#### Forward Navigation (Next Button)
```
Current Page → Flips away to the left (rotateY: 0deg → -180deg)
Next Page → Enters from the right (rotateY: 180deg → 0deg)
```

#### Backward Navigation (Previous Button)
```
Current Page → Flips away to the right (rotateY: 0deg → 180deg)
Previous Page → Enters from the left (rotateY: -180deg → 0deg)
```

#### Timing & Easing
- **Duration**: 800ms (smooth but not too slow)
- **Easing**: `cubic-bezier(0.645, 0.045, 0.355, 1)` (ease-in-out-cubic)
- **Delay**: 0ms (immediate response)
- **Transform Origin**: Center for natural rotation

#### Visual Enhancements
- **Perspective**: 1200px (depth perception)
- **Shadow**: Dynamic shadow that changes during flip
- **Backface**: Hidden to prevent seeing reverse side
- **Scale**: Slight scale effect (0.95) during mid-flip for depth

## 🏗️ Technical Architecture

### CSS Structure

```mermaid
graph TD
    A[.book-wrapper] -->|perspective: 1200px| B[.book]
    B -->|transform-style: preserve-3d| C[.page]
    C -->|Initial State| D[.page.active]
    C -->|Flipping Out| E[.page.flipping-out]
    C -->|Flipping In| F[.page.flipping-in]
    C -->|Hidden| G[.page.behind]
```

### CSS Classes & States

#### Page States
1. **`.page`** - Base state (hidden, positioned for 3D)
2. **`.page.active`** - Currently visible page (rotateY: 0deg)
3. **`.page.flipping-out`** - Page being flipped away
4. **`.page.flipping-in`** - Page being flipped in
5. **`.page.behind`** - Pages behind current (z-index management)

#### Animation Classes
1. **`.flip-forward-out`** - Flip current page to left
2. **`.flip-forward-in`** - Bring next page from right
3. **`.flip-backward-out`** - Flip current page to right
4. **`.flip-backward-in`** - Bring previous page from left

### JavaScript Flow

```mermaid
graph LR
    A[User Clicks Next/Prev] --> B[Disable Buttons]
    B --> C[Add Animation Classes]
    C --> D[Start CSS Transition]
    D --> E[Listen for transitionend]
    E --> F[Update AppState]
    F --> G[Clean Up Classes]
    G --> H[Enable Buttons]
```

### State Management

```javascript
AppState = {
  currentPage: 0,
  totalPages: 5,
  isAnimating: false,  // NEW: Prevent multiple clicks
  animationDirection: null  // NEW: 'forward' or 'backward'
}
```

## 📝 Implementation Steps

### Step 1: CSS Foundation
**File**: `styles.css`

Add 3D transform foundation:
- Set perspective on `.book-wrapper`
- Enable `transform-style: preserve-3d` on `.book`
- Position pages absolutely for stacking
- Create base transform states

### Step 2: Animation Keyframes
**File**: `styles.css`

Create CSS animations:
- `@keyframes flipForwardOut` - Current page flips left
- `@keyframes flipForwardIn` - Next page enters from right
- `@keyframes flipBackwardOut` - Current page flips right
- `@keyframes flipBackwardIn` - Previous page enters from left

### Step 3: Animation Classes
**File**: `styles.css`

Define animation trigger classes:
- `.flip-forward-out` - Apply forward-out animation
- `.flip-forward-in` - Apply forward-in animation
- `.flip-backward-out` - Apply backward-out animation
- `.flip-backward-in` - Apply backward-in animation

### Step 4: JavaScript Animation Controller
**File**: `app.js`

Create new functions:
- `animatePageFlip(direction)` - Main animation orchestrator
- `prepareFlipAnimation(currentIdx, nextIdx, direction)` - Setup
- `executeFlipAnimation(currentPage, nextPage, direction)` - Execute
- `cleanupFlipAnimation(currentPage, nextPage)` - Cleanup
- `handleAnimationEnd(event)` - Event listener for completion

### Step 5: Update Navigation Functions
**File**: `app.js`

Modify existing functions:
- `nextPage()` - Call `animatePageFlip('forward')`
- `prevPage()` - Call `animatePageFlip('backward')`
- Add animation state checks to prevent double-clicks

### Step 6: Performance Optimizations
**File**: `styles.css` & `app.js`

Implement optimizations:
- Use `will-change: transform` before animation
- Remove `will-change` after animation
- Use `transform` and `opacity` only (GPU-accelerated)
- Implement `requestAnimationFrame` for smooth timing

### Step 7: Accessibility & Fallbacks
**File**: `styles.css`

Add accessibility features:
- Respect `prefers-reduced-motion` media query
- Provide instant transition for reduced motion
- Maintain keyboard navigation support
- Ensure screen reader compatibility

### Step 8: Mobile Optimization
**File**: `styles.css`

Mobile-specific adjustments:
- Reduce perspective on smaller screens
- Adjust animation duration for touch devices
- Optimize for different screen sizes
- Test on various mobile browsers

## 🎨 Detailed CSS Implementation

### 3D Transform Setup

```css
/* Book wrapper - establish 3D context */
.book-wrapper {
    perspective: 1200px;
    perspective-origin: center center;
}

/* Book container - preserve 3D space */
.book {
    position: relative;
    transform-style: preserve-3d;
}

/* Page base - 3D positioning */
.page {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    backface-visibility: hidden;
    transform-style: preserve-3d;
    transition: none;
}

/* Active page - visible state */
.page.active {
    position: relative;
    z-index: 2;
    transform: rotateY(0deg) scale(1);
}
```

### Animation Keyframes

```css
/* Forward flip - current page exits left */
@keyframes flipForwardOut {
    0% {
        transform: rotateY(0deg) scale(1);
        opacity: 1;
    }
    50% {
        transform: rotateY(-90deg) scale(0.95);
        opacity: 0.8;
    }
    100% {
        transform: rotateY(-180deg) scale(1);
        opacity: 0;
    }
}

/* Forward flip - next page enters from right */
@keyframes flipForwardIn {
    0% {
        transform: rotateY(180deg) scale(1);
        opacity: 0;
    }
    50% {
        transform: rotateY(90deg) scale(0.95);
        opacity: 0.8;
    }
    100% {
        transform: rotateY(0deg) scale(1);
        opacity: 1;
    }
}

/* Backward flip - current page exits right */
@keyframes flipBackwardOut {
    0% {
        transform: rotateY(0deg) scale(1);
        opacity: 1;
    }
    50% {
        transform: rotateY(90deg) scale(0.95);
        opacity: 0.8;
    }
    100% {
        transform: rotateY(180deg) scale(1);
        opacity: 0;
    }
}

/* Backward flip - previous page enters from left */
@keyframes flipBackwardIn {
    0% {
        transform: rotateY(-180deg) scale(1);
        opacity: 0;
    }
    50% {
        transform: rotateY(-90deg) scale(0.95);
        opacity: 0.8;
    }
    100% {
        transform: rotateY(0deg) scale(1);
        opacity: 1;
    }
}
```

### Animation Classes

```css
/* Apply animations */
.flip-forward-out {
    animation: flipForwardOut 800ms cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
    z-index: 3;
}

.flip-forward-in {
    animation: flipForwardIn 800ms cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
    z-index: 2;
    display: block !important;
}

.flip-backward-out {
    animation: flipBackwardOut 800ms cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
    z-index: 3;
}

.flip-backward-in {
    animation: flipBackwardIn 800ms cubic-bezier(0.645, 0.045, 0.355, 1) forwards;
    z-index: 2;
    display: block !important;
}
```

### Dynamic Shadow Effect

```css
/* Shadow that changes during flip */
.page::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
        to right,
        rgba(0, 0, 0, 0.2) 0%,
        transparent 50%,
        rgba(0, 0, 0, 0.2) 100%
    );
    opacity: 0;
    pointer-events: none;
    transition: opacity 400ms ease;
}

.flip-forward-out::after,
.flip-backward-out::after {
    opacity: 0.3;
}
```

## 💻 Detailed JavaScript Implementation

### Animation Controller

```javascript
// Add to AppState
AppState.isAnimating = false;
AppState.animationDirection = null;

// Main animation function
function animatePageFlip(direction) {
    // Prevent multiple animations
    if (AppState.isAnimating) return;
    
    // Validate direction
    const currentIdx = AppState.currentPage;
    const nextIdx = direction === 'forward' 
        ? currentIdx + 1 
        : currentIdx - 1;
    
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
        executeFlipAnimation(currentPage, nextPage, direction);
    });
}

// Prepare pages for animation
function prepareFlipAnimation(currentPage, nextPage, direction) {
    // Enable GPU acceleration
    currentPage.style.willChange = 'transform, opacity';
    nextPage.style.willChange = 'transform, opacity';
    
    // Make next page visible but positioned for animation
    nextPage.style.display = 'block';
    nextPage.style.position = 'absolute';
}

// Execute the flip animation
function executeFlipAnimation(currentPage, nextPage, direction) {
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
        if (event.target === nextPage) {
            cleanupFlipAnimation(currentPage, nextPage, direction);
            nextPage.removeEventListener('animationend', handleAnimationEnd);
        }
    };
    
    nextPage.addEventListener('animationend', handleAnimationEnd);
}

// Cleanup after animation
function cleanupFlipAnimation(currentPage, nextPage, direction) {
    // Remove animation classes
    currentPage.classList.remove('flip-forward-out', 'flip-backward-out');
    nextPage.classList.remove('flip-forward-in', 'flip-backward-in');
    
    // Update page states
    currentPage.style.display = 'none';
    currentPage.style.position = 'relative';
    
    nextPage.classList.add('active');
    nextPage.style.position = 'relative';
    
    // Remove will-change
    currentPage.style.willChange = 'auto';
    nextPage.style.willChange = 'auto';
    
    // Update app state
    AppState.currentPage = direction === 'forward' 
        ? AppState.currentPage + 1 
        : AppState.currentPage - 1;
    
    AppState.isAnimating = false;
    AppState.animationDirection = null;
    
    // Update UI
    updatePageDisplay();
    
    // Re-enable navigation buttons
    DOM.prevBtn.disabled = AppState.currentPage === 0;
    DOM.nextBtn.disabled = AppState.currentPage === AppState.totalPages - 1;
}
```

### Updated Navigation Functions

```javascript
// Modified nextPage function
function nextPage() {
    if (AppState.currentPage < AppState.totalPages - 1 && !AppState.isAnimating) {
        animatePageFlip('forward');
    }
}

// Modified prevPage function
function prevPage() {
    if (AppState.currentPage > 0 && !AppState.isAnimating) {
        animatePageFlip('backward');
    }
}
```

## ⚡ Performance Optimizations

### GPU Acceleration
- Use `transform` and `opacity` only (GPU-accelerated properties)
- Apply `will-change: transform` before animation
- Remove `will-change` after animation to free resources

### Animation Optimization
- Use `requestAnimationFrame` for smooth timing
- Limit repaints/reflows during animation
- Use `backface-visibility: hidden` to reduce rendering

### Mobile-Specific
- Reduce perspective on smaller screens (800px vs 1200px)
- Shorter animation duration on slower devices (600ms vs 800ms)
- Disable complex shadows on low-end devices

### Memory Management
- Clean up event listeners after animation
- Reset inline styles after animation
- Use CSS classes instead of inline styles where possible

## ♿ Accessibility Considerations

### Reduced Motion Support

```css
/* Respect user preferences */
@media (prefers-reduced-motion: reduce) {
    .flip-forward-out,
    .flip-forward-in,
    .flip-backward-out,
    .flip-backward-in {
        animation-duration: 0.01ms !important;
    }
    
    .page {
        transition: opacity 0.2s ease !important;
    }
}
```

### Screen Reader Support
- Maintain semantic HTML structure
- Keep ARIA labels on navigation buttons
- Announce page changes to screen readers
- Don't hide content during animation from assistive tech

### Keyboard Navigation
- Maintain existing keyboard support
- Ensure focus management during animation
- Prevent keyboard spam during animation

## 🧪 Testing Strategy

### Device Testing
- [ ] iPhone (Safari iOS)
- [ ] Android (Chrome)
- [ ] iPad (Safari)
- [ ] Various screen sizes (320px - 768px)

### Browser Testing
- [ ] Safari Mobile
- [ ] Chrome Mobile
- [ ] Firefox Mobile
- [ ] Samsung Internet

### Performance Testing
- [ ] 60 FPS during animation
- [ ] No jank or stuttering
- [ ] Smooth on mid-range devices
- [ ] Battery impact minimal

### Accessibility Testing
- [ ] Screen reader compatibility
- [ ] Reduced motion preference
- [ ] Keyboard navigation
- [ ] Focus management

### Edge Cases
- [ ] Rapid button clicking
- [ ] Animation interruption
- [ ] Orientation change during animation
- [ ] Low battery mode

## 📊 Success Metrics

### Performance Targets
- **Animation FPS**: 60 FPS (smooth)
- **Animation Duration**: 800ms (optimal feel)
- **First Paint**: No delay
- **Memory**: No leaks after 50+ flips

### User Experience
- **Smoothness**: No visible jank
- **Responsiveness**: Immediate button feedback
- **Natural Feel**: Book-like page turning
- **Accessibility**: Full support for all users

## 🔄 Rollback Plan

If performance issues arise:
1. Reduce animation complexity (remove scale/shadow)
2. Shorten animation duration (600ms)
3. Simplify to fade transition
4. Revert to original show/hide if necessary

## 📚 Resources & References

### CSS 3D Transforms
- MDN: CSS Transforms
- MDN: Perspective
- CSS Tricks: 3D Transforms

### Animation Performance
- Google: Rendering Performance
- Paul Irish: requestAnimationFrame
- Jank Free: Animation Best Practices

### Mobile Optimization
- Google: Mobile Performance
- Apple: Safari Web Content Guide
- Android: Web Performance

## 🎯 Next Steps

After reviewing this plan:
1. Get approval on the animation approach
2. Confirm performance requirements
3. Validate accessibility needs
4. Begin implementation in Code mode

---

**Plan Status**: Ready for Review
**Estimated Complexity**: Medium
**Implementation Mode**: Code Mode
