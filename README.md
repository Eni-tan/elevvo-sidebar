# Elevvo Sidebar Navigation Component

A modern, responsive sidebar navigation component with smooth animations, built for desktop, tablet, and mobile devices.

## Features

✨ **Modern Design**
- Clean, minimal aesthetic with professional appearance
- Soft shadows and rounded edges
- Dark navy navbar with yellow accent border
- Smooth color transitions

🎨 **Smooth Animations**
- Hover effects with slide animation on links
- Icon scale transformation on interaction
- Hamburger menu animation (transforms to X)
- Sidebar slide-in/out transitions
- Overlay fade effects

📱 **Fully Responsive**
- **Desktop (768px+)**: Full sidebar with text labels always visible
- **Mobile (below 768px)**: Hamburger menu with slide-in drawer
- **Touch-friendly**: Large touch targets and optimized spacing
- Automatic sidebar close on orientation change

♿ **Accessibility**
- Semantic HTML structure
- Keyboard navigation support (Escape key to close)
- Focus management for keyboard users
- ARIA labels for screen readers
- Proper color contrast ratios

⚡ **Performance Optimized**
- Minimal dependencies (vanilla JavaScript)
- CSS transitions for smooth 60fps animations
- Efficient event delegation
- Lazy icon scaling

## Project Structure

```
elevvo-sidebar/
├── sidebar.html          # HTML structure with semantic markup
├── sidebar.css           # Complete styling with responsive breakpoints
├── sideBar.js            # JavaScript functionality and interactivity
├── asset/                # Icons and logo
│   ├── elevvo-logo.svg
│   ├── home.png
│   ├── dashboard.png
│   ├── profile.png
│   ├── settings-sliders.png
│   ├── user-pen.png
│   └── close-window.png
└── README.md             # This file
```

## Installation

1. **Clone the repository**
```bash
git clone https://github.com/Eni-tan/elevvo-sidebar.git
cd elevvo-sidebar
```

2. **Open in browser**
```bash
# Simply open the HTML file
open sidebar.html
# or
start sidebar.html
```

No build process or dependencies required!

## Usage

### Basic Integration

Include the three files in your project:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your App</title>
    <link rel="stylesheet" href="sidebar.css">
</head>
<body>
    <!-- Sidebar HTML -->
    <button class="mobile-menu-toggle" id="mobile-menu-btn">...</button>
    <nav class="sidebar" id="sidebar-menu">...</nav>
    <div class="sidebar-overlay" id="sidebar-overlay"></div>
    
    <!-- Your content here -->
    <main>Your page content</main>
    
    <script src="sideBar.js"></script>
</body>
</html>
```

### Adding Navigation Links

Edit the `.nav-menu` in `sidebar.html`:

```html
<ul class="nav-menu">
    <li class="nav-item">
        <a href="#home" class="nav-link">
            <img class="nav-icon" src="asset/home.png" alt="">
            <span class="nav-label">Home</span>
        </a>
    </li>
    <!-- Add more items -->
</ul>
```

## Customization

### Colors

Edit the CSS variables in `sidebar.css`:

```css
:root {
    --color-primary: #ffc107;           /* Yellow accent */
    --color-primary-dark: #ffb300;      /* Darker yellow */
    --color-text-dark: #1a1a1a;         /* Dark text */
    --color-text-light: #ffffff;        /* Light text */
    --color-bg-light: #f5f7fa;          /* Light background */
}
```

### Navbar Color

Change the navbar background in `sidebar.css`:

```css
.sidebar-header {
    background-color: #1e293b;  /* Change this */
}

.top-navbar {
    background-color: #1e293b;  /* Change this */
}
```

### Sidebar Width

Adjust the sidebar width:

```css
.sidebar {
    width: 280px;  /* Change to desired width */
}
```

### Animation Speed

Modify transition timings:

```css
:root {
    --transition-fast: 150ms ease-in-out;
    --transition-normal: 300ms ease-in-out;
    --transition-slow: 450ms ease-in-out;
}
```

### Breakpoints

Edit responsive breakpoints in media queries:

```css
@media (min-width: 768px) {
    /* Tablet and desktop styles */
}

@media (max-width: 767px) {
    /* Mobile styles */
}
```

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome  | ✅ Full |
| Firefox | ✅ Full |
| Safari  | ✅ Full |
| Edge    | ✅ Full |
| IE 11   | ⚠️ Partial (CSS Grid issues) |

## Features Breakdown

### Desktop View (768px+)
- Sidebar always visible (280px width)
- Full text labels displayed
- Hover effects with slide animation
- Active state indicator on left side

### Tablet View (Same as Desktop)
- Maintains full sidebar display
- All features identical to desktop
- Responsive to screen width

### Mobile View (Below 768px)
- Hamburger menu button in navbar
- Sidebar slides in from left
- Semi-transparent overlay backdrop
- Closes on link click or overlay click
- Escape key support
- Body scroll locked when open

## JavaScript Functions

### Core Functions

- `initSidebar()` - Initialize all event listeners
- `toggleSidebar()` - Toggle sidebar open/close
- `openSidebar()` - Open sidebar with animation
- `closeSidebar()` - Close sidebar with animation
- `handleNavLinkClick(e)` - Handle navigation link clicks
- `handleEscapeKey(e)` - Handle Escape key press
- `setActiveLinkFromLocation()` - Set active link state

### Storage

Active link state is stored in `sessionStorage` to persist across page reloads.

## Accessibility Features

- Keyboard navigation: Press `Escape` to close sidebar
- Focus management: Focus returns to menu button
- ARIA labels on interactive elements
- Semantic HTML structure
- High contrast colors for readability

## Performance Tips

1. **Lazy load images** in production
2. **Minify CSS and JavaScript** for production
3. **Use SVG icons** for scalability (logo already is)
4. **Cache static assets** on the server
5. **Enable gzip compression** on server

## Known Limitations

- Uses `sessionStorage` (cleared per browser tab)
- Mobile-first approach (desktop view via media query)
- No animation preferences for reduced-motion users
- Images use fixed sizes (no srcset for responsive images)

## Future Enhancements

- [ ] Add `prefers-reduced-motion` media query support
- [ ] Implement smooth scroll behavior
- [ ] Add sidebar collapse animation
- [ ] Support for nested menu items
- [ ] Dark mode toggle
- [ ] Search functionality in sidebar
- [ ] User profile section in header

## License

MIT License - feel free to use in your projects!

## Contributing

Found a bug or have a suggestion? Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Author

**Elevvo Team**
- GitHub: [@Eni-tan](https://github.com/Eni-tan)

## Support

For questions or issues, please open an issue on GitHub.

---

**Made with ❤️ for modern web design**
