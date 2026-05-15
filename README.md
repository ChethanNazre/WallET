# Wallet – SaaS Landing Page

A modern, responsive SaaS landing page built with React, Vite, and Recharts. Converted from Figma designs with complete dashboard mockup and interactive charts.

## 📋 Project Structure

```
wallet-app/
├── index.html                 # HTML entry point
├── package.json              # Dependencies & scripts
├── vite.config.js           # Vite configuration
├── src/
│   ├── main.jsx             # React entry point
│   ├── App.jsx              # Main app component
│   ├── App.css              # App layout styles
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Hero.jsx         # Hero section with dashboard
│   │   ├── Logos.jsx        # Trusted brands section
│   │   ├── Showcase.jsx     # Full dashboard mockup
│   │   ├── Features.jsx     # Feature cards (3 columns)
│   │   ├── Testimonial.jsx  # Customer testimonial
│   │   ├── CTA.jsx          # Call-to-action section
│   │   ├── Footer.jsx       # Footer with newsletter
│   │   ├── DonutChart.jsx   # Monthly plan donut chart
│   │   ├── SpendingChart.jsx # Spending frequency line chart
│   │   └── WeeklyChart.jsx   # Weekly plan area chart
│   └── styles/
│       ├── global.css       # Global variables & animations
│       ├── Navbar.css       # Navbar styles
│       ├── Hero.css         # Hero section styles
│       └── Sections.css     # All other section styles
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd wallet-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - The app will be available at `http://localhost:5173`
   - Hot module reload enabled (changes reflect instantly)

### Building for Production

```bash
npm run build
```

This generates an optimized build in the `dist/` folder.

To preview the build:
```bash
npm run preview
```

## 📦 Dependencies

- **React** 18.3.1 – UI library
- **React-DOM** 18.3.1 – DOM rendering
- **Recharts** 2.12.7 – Interactive charts
  - Donut chart (Monthly plan)
  - Line chart (Spending frequency)
  - Area chart (Weekly plan)
- **Vite** 5.4.2 – Build tool & dev server
- **@vitejs/plugin-react** – React support in Vite

## 🎨 Design Features

### Color System
All colors are CSS variables defined in `src/styles/global.css`:
- **Primary**: Dark theme (#2a2a2a background)
- **Accents**: Purple (#a890e8), Yellow (#f0c84a), Teal (#48d8c8)
- **Chart Colors**: Blue, Teal, Orange, Yellow gradients

### Typography
- **Display Font**: Syne (bold, headings)
- **Body Font**: DM Sans (regular, content)
- Imported from Google Fonts

### Animations
- Fade-in on scroll
- Floating effect on dashboard card
- Smooth transitions on buttons
- Hover effects on interactive elements

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px, 1024px
- Flexbox & CSS Grid layouts
- Mobile-optimized navbar & sections

## 📊 Chart Components

### DonutChart (Monthly Plan)
- 4 segments with distinct colors
- Shows expense breakdown
- Located in Hero and Showcase sections

### SpendingChart (Spending Frequency)
- 6-day line chart (Mon-Sat)
- Yellow accent line
- Tooltip on hover
- Daily data visualization

### WeeklyChart (Weekly Plan)
- Dual-area chart (gray & gold)
- 6-day date range display
- Smooth gradient fills
- Date labels with emphasis

## 🔧 Customization

### Change Colors
Edit CSS variables in `src/styles/global.css`:
```css
:root {
  --accent-yellow: #f0c84a;  /* Change this */
  --accent-purple: #a890e8;  /* Or this */
  /* ... etc */
}
```

### Update Content
- Hero title & subtitle: `src/components/Hero.jsx`
- Features: `src/components/Features.jsx`
- Footer links: `src/components/Footer.jsx`

### Modify Chart Data
- **DonutChart**: `src/components/DonutChart.jsx` line 3
- **SpendingChart**: `src/components/SpendingChart.jsx` line 3
- **WeeklyChart**: `src/components/WeeklyChart.jsx` line 3

## 📱 Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Key Sections

1. **Navbar** – Fixed, scrollable with backdrop blur
2. **Hero** – Large title + dashboard preview
3. **Logos** – Trusted brands section
4. **Showcase** – Full dashboard mockup (sidebar + main app)
5. **Features** – 3-column grid (customizable, no fees, all-in-one)
6. **Testimonial** – Customer quote in purple card
7. **CTA** – "Questions? Let's talk" + wallet visual
8. **Footer** – Links + newsletter signup

## 🔗 External Resources

To add missing assets:
1. **Company Logos**: Download from official websites or use Figma assets
2. **Icons**: Use icon libraries like:
   - [Heroicons](https://heroicons.com/)
   - [Feather Icons](https://feathericons.com/)
   - [Font Awesome](https://fontawesome.com/)
3. **Fonts**: Already imported from Google Fonts

## 🐛 Troubleshooting

**Issue**: Port 5173 already in use
```bash
npm run dev -- --port 3000
```

**Issue**: Charts not rendering
- Ensure `recharts` is installed: `npm install recharts`
- Check browser console for errors

**Issue**: Styles not loading
- Clear browser cache (Ctrl+Shift+R)
- Restart dev server

## 📄 License

Free to use and modify for your projects.

## 🤝 Contributing

Feel free to customize colors, fonts, content, and layout to match your brand!

---

**Made with ❤️ from Figma Design**