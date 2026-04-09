// Mobile Menu
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const closeBtn = document.getElementById('closeMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('mobileOverlay');
    
    if (!toggleBtn) return;
    
    toggleBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    const closeMenu = () => {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };
    
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);
}

// Mobile Dropdown
function initMobileDropdown() {
    const dropdownToggle = document.querySelector('.dropdown-toggle-mobile');
    if (!dropdownToggle) return;
    
    dropdownToggle.addEventListener('click', (e) => {
        e.preventDefault();
        dropdownToggle.classList.toggle('active');
        const submenu = document.querySelector('.mobile-submenu');
        if (submenu) submenu.classList.toggle('active');
    });
}

// Search
function initSearch() {
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            const searchInput = document.getElementById('mainSearch');
            if (searchInput && !searchInput.value.trim()) {
                e.preventDefault();
            }
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initMobileDropdown();
    initSearch();
});