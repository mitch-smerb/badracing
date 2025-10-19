# 🏎️ AUSTIN F1 GP 2025 - MITCH & BOWEN JACOBS

## Father-Son Race Weekend Website

A custom-built website styled after Formula 1's official design for your Austin Grand Prix trip!

---

## 🎯 Features

- **F1-Inspired Design**: Red, black, and white color scheme with dynamic animations
- **Live Countdown Timer**: Real-time countdown to race day (October 17, 2025)
- **Complete Trip Itinerary**: All flights, hotel, car rental, and event details
- **Circuit Information**: Stats and key sections of Circuit of The Americas
- **Photo Gallery**: Display memories from last year's trip
- **Responsive Design**: Looks great on desktop, tablet, and mobile
- **Interactive Animations**: Scroll-triggered effects and parallax scrolling

---

## 📂 File Structure

```
Austin FI/
├── index.html          # Main website file
├── styles.css          # F1-themed styling
├── script.js           # Interactive features & countdown
├── README.md          # This file
└── photos/            # Create this folder for your photos
```

---

## 🖼️ Adding Photos from Last Year's Trip

### Option 1: Manual Photo Addition

1. **Create a photos folder** in the same directory as the HTML file:
   ```
   mkdir photos
   ```

2. **Copy your 2024 Austin F1 photos** into this folder:
   ```
   photos/
   ├── austin2024-1.jpg
   ├── austin2024-2.jpg
   ├── austin2024-3.jpg
   └── ...
   ```

3. **Edit `script.js`** and add your photo filenames to the `photos` array:
   ```javascript
   const photos = [
       'photos/austin2024-1.jpg',
       'photos/austin2024-2.jpg',
       'photos/austin2024-3.jpg',
       // Add more photos here...
   ];
   ```

### Option 2: Automatic Photo Loading

Replace the photos array section in `script.js` with this code to automatically load all images from the photos folder (requires a local web server):

```javascript
// This works when running on a local web server
fetch('photos/')
    .then(response => response.text())
    .then(data => {
        // Parse directory listing and load images
        // Note: This requires directory listing enabled on your server
    });
```

---

## 🚀 How to View the Website

### Method 1: Double-Click (Simplest)
Just double-click `index.html` to open it in your default browser.

### Method 2: Local Web Server (Best for photos)
If you want to use automatic photo loading:

```bash
# Navigate to the directory
cd "/Users/mitchelljacobs/Desktop/Austin FI"

# Start a simple web server (Python 3)
python3 -m http.server 8000

# Open browser to: http://localhost:8000
```

### Method 3: Live Server (VS Code)
If you use VS Code:
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

---

## ✏️ Customization Tips

### Update Race Times
When official session times are announced, edit `index.html` and replace "TBA" with actual times:

```html
<div class="session-time">12:30 PM</div>
```

### Change Countdown Target
Edit `script.js` to change the countdown target time:

```javascript
const raceDate = new Date('2025-10-17T14:00:00-05:00').getTime();
```

### Add More Details
- Edit `index.html` to add restaurant recommendations
- Add a packing list section
- Include links to Circuit of The Americas website
- Add weather forecast information

---

## 🎨 Design Elements

- **Font**: Titillium Web (F1's official font family)
- **Colors**:
  - F1 Red: `#E10600`
  - Racing Black: `#15151E`
  - Pure White: `#FFFFFF`
  - Gold Accent: `#FFD700` (for special highlights)
- **Animations**: Scroll-triggered fade-ins, parallax effects, racing stripes

---

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with multi-column grids
- **Tablet**: 768px - Simplified grid layout
- **Mobile**: Single column layout, optimized touch targets

---

## 🏁 Trip Quick Reference

**Travelers**: Mitch & Bowen Jacobs

**Dates**: October 16-19, 2025

**Key Confirmations**:
- Flights: GPJOM5
- Hotel: 85700233
- Car Rental: 42581330US1
- F1 Tickets: 623242106

---

## 💡 Easter Eggs

Open the browser console (F12) to see a special message for Bowen! 🏎️

---

## 🎉 Enjoy Your Race Weekend!

This website is your digital companion for an unforgettable father-son F1 experience. Lights out and away we go! 🏁

---

*Built with speed and precision for the Jacobs Racing Team*
