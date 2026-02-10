/**
 * SIDEBAR NAVIGATION CONTROLLER
 * Handles mobile menu toggle, overlay interactions, and link navigation
 * Features: Smooth animations, touch support, accessibility focus
 */

// ============================================
// DOM ELEMENT REFERENCES
// ============================================
// Cache DOM elements for better performance
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const sidebar = document.getElementById('sidebar-menu');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const navLinks = document.querySelectorAll('.nav-link');

// ============================================
// INITIALIZATION
// Initialize event listeners and set up interactions
// ============================================

/**
 * Initialize all event listeners and setup
 * Called on DOM ready
 */
function initSidebar() {
    // Mobile menu button: toggle sidebar open/close
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleSidebar);
    }

    // Overlay click: close sidebar
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', closeSidebar);
    }

    // Navigation links: close sidebar on link click (mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavLinkClick);
    });

    // Keyboard: close sidebar on Escape key
    document.addEventListener('keydown', handleEscapeKey);

    // Set active link based on current page
    setActiveLinkFromLocation();
}

// ============================================
// SIDEBAR TOGGLE & STATE MANAGEMENT
// ============================================

/**
 * Toggle sidebar open/close state
 * Adds/removes 'active' class from sidebar and overlay
 * Animates menu button hamburger icon
 */
function toggleSidebar() {
    const isOpen = sidebar.classList.contains('active');
    
    if (isOpen) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

/**
 * Open sidebar
 * Shows sidebar with slide-in animation
 * Displays overlay and locks body scroll
 */
function openSidebar() {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
    mobileMenuBtn.classList.add('active');
    
    // Prevent body scroll when sidebar is open (mobile)
    if (window.innerWidth < 768) {
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close sidebar
 * Hides sidebar with slide-out animation
 * Removes overlay and restores body scroll
 */
function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    mobileMenuBtn.classList.remove('active');
    
    // Restore body scroll
    document.body.style.overflow = '';
}

// ============================================
// NAVIGATION & LINK HANDLING
// ============================================

/**
 * Handle navigation link clicks
 * Closes sidebar on mobile and updates active state
 * @param {Event} e - Click event
 */
function handleNavLinkClick(e) {
    // Update active link styling
    navLinks.forEach(link => link.classList.remove('active'));
    this.classList.add('active');

    // Close sidebar on mobile after link click
    if (window.innerWidth < 768) {
        closeSidebar();
    }

    // Optional: Store clicked link in session storage for page reload persistence
    const linkLabel = this.querySelector('.nav-label')?.textContent || '';
    if (linkLabel) {
        sessionStorage.setItem('lastActiveLinkLabel', linkLabel);
    }
}

/**
 * Set active link based on current page URL or stored preference
 * Useful for highlighting the current section after page reload
 */
function setActiveLinkFromLocation() {
    const lastActiveLabel = sessionStorage.getItem('lastActiveLinkLabel');
    
    if (lastActiveLabel) {
        navLinks.forEach(link => {
            const label = link.querySelector('.nav-label')?.textContent;
            if (label === lastActiveLabel) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    } else {
        // Default: set first link as active
        if (navLinks.length > 0) {
            navLinks[0].classList.add('active');
        }
    }
}

// ============================================
// KEYBOARD & ACCESSIBILITY
// ============================================

/**
 * Close sidebar when Escape key is pressed
 * Improves accessibility for keyboard users
 * @param {KeyboardEvent} e - Keyboard event
 */
function handleEscapeKey(e) {
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
        closeSidebar();
        mobileMenuBtn.focus(); // Return focus to menu button
    }
}

// ============================================
// RESPONSIVE BEHAVIOR
// ============================================

/**
 * Handle window resize events
 * Close mobile drawer when resizing to desktop
 * Prevents drawer from being stuck open on orientation change
 */
window.addEventListener('resize', () => {
    // Close sidebar when resizing to desktop size
    if (window.innerWidth >= 768 && sidebar.classList.contains('active')) {
        closeSidebar();
    }
});

// ============================================
// INITIALIZATION
// Start when DOM is ready
// ============================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSidebar);
} else {
    initSidebar();
}