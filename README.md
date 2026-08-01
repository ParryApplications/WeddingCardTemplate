# 🎊 Indian Digital Wedding Card

A beautiful, interactive, single-page wedding invitation application built with pure HTML5, CSS3, and JavaScript (ES6+). Features personalized content, 3D page-flip animations, and complete mobile responsiveness.

![Wedding Card Preview](https://img.shields.io/badge/Status-Ready-success)
![No Dependencies](https://img.shields.io/badge/Dependencies-None-blue)
![Mobile Responsive](https://img.shields.io/badge/Mobile-Responsive-green)

---

## ✨ Features

### 🔐 PIN-Based Authentication
- Secure guest access with unique PIN codes
- URL parameter support (`?pin=1001`)
- Elegant modal overlay for PIN entry
- Demo PIN: **9999**

### 📖 Interactive Page-Flip Book
- 5 beautifully designed pages
- Smooth 3D page-flip animations
- Next/Previous navigation buttons
- Keyboard navigation support (Arrow keys, Space, Home, End)
- Touch/swipe support for mobile devices

### 🎨 Indian Wedding Theme
- Traditional color palette (Maroon, Gold, Ivory)
- Decorative elements (Om symbol, Mandala patterns, Kalash icon)
- Sanskrit blessings and cultural motifs
- Royal typography (Cinzel, Great Vibes, Poppins)

### 📱 Fully Responsive
- **Mobile** (< 768px): Optimized single-page view
- **Tablet** (768px - 1024px): Dual-page spread
- **Desktop** (> 1024px): Full book experience with depth

### 🎵 Background Music
- Floating audio control button
- Play/Pause toggle
- Graceful error handling

### 💌 RSVP Integration
- WhatsApp RSVP with pre-filled message
- Email RSVP with formatted template
- Personalized with guest name

### 🎯 Dynamic Content
- Personalized greetings for each guest
- VIP badge for special guests
- Dynamic event itinerary
- Google Maps integration for venues

---

## 📂 Project Structure

```
WeddingCardSite/
├── index.html              # Main HTML structure
├── styles.css              # All styling and animations
├── app.js                  # JavaScript logic and data
├── plans/                  # Architecture documentation
│   └── wedding-card-architecture.md
└── README.md              # This file
```

---

## 🚀 Quick Start

### Option 1: Direct File Access
1. Download all files to a folder
2. Open `index.html` in any modern browser
3. Enter PIN **9999** for demo access

### Option 2: With URL Parameter
Open in browser with PIN parameter:
```
file:///path/to/index.html?pin=9999
```

### Option 3: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Then open: http://localhost:8000?pin=9999
```

---

## 🎯 Usage Guide

### For Guests

1. **Access the Invitation**
   - Open the link provided by the couple
   - Enter your unique PIN code
   - Or use demo PIN: **9999**

2. **Navigate the Card**
   - Click **Next/Previous** buttons
   - Use **Arrow keys** on keyboard
   - **Swipe left/right** on mobile
   - Press **Space** to go forward

3. **RSVP**
   - Navigate to the last page (5/5)
   - Click **WhatsApp RSVP** or **Email RSVP**
   - Confirm your attendance

4. **View Event Details**
   - Check page 4 for complete itinerary
   - Click **"View on Google Maps"** for directions

---

## 🛠️ Customization Guide

### Adding New Guests

Edit the `GUEST_DATA` object in [`app.js`](app.js:14):

```javascript
const GUEST_DATA = {
  "1001": {
    headOfFamily: "Mr. Ramesh Sharma & Family",
    personalizedMessage: "We cordially invite you to share in our joy...",
    vipAccess: true
  },
  "YOUR_PIN": {
    headOfFamily: "Guest Name",
    personalizedMessage: "Your personalized message here...",
    vipAccess: false  // Set to true for VIP badge
  }
};
```

### Updating Wedding Details

Edit the `WEDDING_CONFIG` object in [`app.js`](app.js:38):

```javascript
const WEDDING_CONFIG = {
  brideName: "Ananya",
  groomName: "Rohan",
  dates: "December 12th - 14th, 2026",
  events: [
    {
      name: "Event Name",
      time: "Date and Time",
      venueName: "Venue Name",
      mapUrl: "https://maps.google.com/?q=Location"
    }
    // Add more events as needed
  ]
};
```

### Changing Colors

Edit CSS variables in [`styles.css`](styles.css:8):

```css
:root {
    --color-maroon: #800020;    /* Primary color */
    --color-gold: #D4AF37;      /* Accent color */
    --color-ivory: #FFFFF0;     /* Background */
    /* Modify as needed */
}
```

### Updating RSVP Contact

In [`app.js`](app.js:285), update the phone number and email:

```javascript
// WhatsApp RSVP
const phone = "919999999999"; // Replace with actual number

// Email RSVP
const url = `mailto:wedding@example.com?...`; // Replace email
```

---

## 📋 Available PINs (Demo)

| PIN  | Guest Name                    | VIP Access |
|------|-------------------------------|------------|
| 1001 | Mr. Ramesh Sharma & Family    | ✅ Yes     |
| 1002 | Dr. Sunita Patel              | ❌ No      |
| 1003 | Mr. & Mrs. Agarwal Family     | ✅ Yes     |
| 9999 | Honored Guest (Demo)          | ❌ No      |

---

## 🎨 Page Overview

### Page 1: Cover
- Wedding invitation title
- Couple names (Ananya & Rohan)
- Wedding dates
- Om symbol and floral motifs

### Page 2: Personalized Greeting
- Namaste greeting
- Guest family name (dynamic)
- Personalized message (dynamic)
- Sanskrit blessing
- Parents' names

### Page 3: Couple Introduction
- Bride and Groom profiles
- Parent information
- Love story text
- Heart divider

### Page 4: Wedding Itinerary
- Complete event schedule
- Event times and dates
- Venue information
- Google Maps links

### Page 5: RSVP & Details
- Dress code information
- VIP badge (if applicable)
- RSVP buttons (WhatsApp & Email)
- Closing message
- Final blessings

---

## ⌨️ Keyboard Shortcuts

| Key                    | Action                |
|------------------------|-----------------------|
| `→` or `↓` or `Space`  | Next page            |
| `←` or `↑`             | Previous page        |
| `Home`                 | Go to first page     |
| `End`                  | Go to last page      |
| `Enter`                | Submit PIN (in modal)|

---

## 📱 Mobile Features

- **Touch Gestures**: Swipe left/right to navigate
- **Optimized Layout**: Single-page view on small screens
- **Larger Touch Targets**: Easy-to-tap buttons
- **Responsive Typography**: Readable text on all devices
- **Floating Controls**: Accessible audio and PIN switcher

---

## 🌐 Browser Support

| Browser         | Version      | Status |
|-----------------|--------------|--------|
| Chrome          | Latest 2     | ✅     |
| Firefox         | Latest 2     | ✅     |
| Safari          | Latest 2     | ✅     |
| Edge            | Latest 2     | ✅     |
| Mobile Safari   | iOS 12+      | ✅     |
| Chrome Mobile   | Latest       | ✅     |

---

## 🎯 Technical Highlights

### No External Dependencies
- Pure HTML5, CSS3, JavaScript
- Only external resource: Google Fonts
- Works offline after initial load
- No build process required

### Performance Optimized
- Smooth 60fps animations
- Efficient DOM manipulation
- Minimal reflows and repaints
- Optimized asset loading

### Accessibility Features
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- Reduced motion support
- Screen reader friendly

### Security
- No data collection
- No external API calls (except Google Fonts/Maps)
- Client-side only processing
- Safe external link handling (`rel="noopener"`)

---

## 🐛 Troubleshooting

### PIN Not Working
- Ensure PIN is exactly as provided (case-sensitive for letters)
- Try demo PIN: **9999**
- Check browser console for errors

### Pages Not Flipping
- Ensure JavaScript is enabled
- Try refreshing the page
- Check browser compatibility

### Audio Not Playing
- Click the audio button after page interaction
- Check browser audio permissions
- Some browsers block autoplay

### Mobile Display Issues
- Clear browser cache
- Ensure viewport meta tag is present
- Try landscape orientation for better view

---

## 📦 Deployment Options

### GitHub Pages
1. Create a GitHub repository
2. Upload all files
3. Enable GitHub Pages in settings
4. Share the URL with guests

### Netlify
1. Drag and drop folder to Netlify
2. Get instant deployment
3. Custom domain support

### Vercel
```bash
npm i -g vercel
vercel
```

### Any Web Server
- Upload files to any hosting
- No server-side processing needed
- Works with Apache, Nginx, etc.

---

## 🎨 Customization Examples

### Change Wedding Theme Color
```css
/* In styles.css */
:root {
    --color-maroon: #1a237e;  /* Change to blue theme */
    --color-gold: #ffd700;    /* Keep gold accent */
}
```

### Add More Pages
1. Add new page div in [`index.html`](index.html:55)
2. Update `totalPages` in [`app.js`](app.js:67)
3. Style the new page in [`styles.css`](styles.css)

### Custom Fonts
```html
<!-- In index.html <head> -->
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

```css
/* In styles.css */
:root {
    --font-heading: 'YourFont', serif;
}
```

---

## 📊 File Sizes

| File        | Size    | Description                    |
|-------------|---------|--------------------------------|
| index.html  | ~11 KB  | HTML structure                 |
| styles.css  | ~18 KB  | All styling and animations     |
| app.js      | ~12 KB  | JavaScript logic               |
| **Total**   | **~41 KB** | Entire application          |

*Excluding Google Fonts (loaded from CDN)*

---

## 🤝 Contributing

This is a template project. Feel free to:
- Fork and customize for your wedding
- Add new features
- Improve animations
- Enhance accessibility
- Share your improvements

---

## 📄 License

This project is free to use for personal wedding invitations. No attribution required.

---

## 💡 Tips for Best Experience

1. **Test Before Sharing**: Try all PINs and features
2. **Customize Messages**: Make each guest feel special
3. **Update Contact Info**: Ensure RSVP details are correct
4. **Test on Mobile**: Most guests will view on phones
5. **Provide Clear Instructions**: Include PIN in invitation message
6. **Set Realistic Dates**: Update wedding dates in config
7. **Verify Map Links**: Test all Google Maps URLs

---

## 🎉 Credits

**Design Inspiration**: Traditional Indian wedding cards  
**Fonts**: Google Fonts (Cinzel, Great Vibes, Poppins)  
**Icons**: Unicode symbols and SVG graphics  
**Color Palette**: Traditional Indian wedding colors

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the architecture document in `plans/`
3. Inspect browser console for errors
4. Verify all files are present

---

## 🌟 Features Roadmap (Optional Enhancements)

- [ ] Photo gallery page
- [ ] Countdown timer to wedding
- [ ] Gift registry links
- [ ] Downloadable calendar invite (.ics)
- [ ] Social media sharing
- [ ] Guest message board
- [ ] Multi-language support
- [ ] Admin panel for easy updates
- [ ] Analytics tracking
- [ ] Custom background music upload

---

## 📝 Version History

**v1.0.0** - Initial Release
- Complete 5-page wedding card
- PIN authentication
- 3D page-flip animations
- Mobile responsive design
- RSVP integration
- Dynamic content system

---

**Made with ❤️ for Ananya & Rohan's Wedding**

*May your union be blessed with love, joy, and prosperity!*

---

## 🔗 Quick Links

- [Architecture Documentation](plans/wedding-card-architecture.md)
- [HTML Structure](index.html)
- [CSS Styling](styles.css)
- [JavaScript Logic](app.js)

---

**Last Updated**: August 2026  
**Status**: Production Ready ✅
