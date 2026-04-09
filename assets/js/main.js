// Setup Filters
function setupFilters() {
    const filters = document.querySelectorAll('.filter-btn');
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');
            filters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (category === 'all') {
                window.location.href = 'pages/ads.html';
            } else {
                window.location.href = `pages/ads.html?category=${category}`;
            }
        });
    });
}

// Setup Search
function setupSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                window.location.href = `pages/ads.html?search=${encodeURIComponent(query)}`;
            }
        });
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    window.location.href = `pages/ads.html?search=${encodeURIComponent(query)}`;
                }
            }
        });
    }
}

// Mobile Menu
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobileMenuToggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const navMenu = document.getElementById('navMenu');
            if (navMenu) {
                navMenu.classList.toggle('active');
            }
        });
    }
}

// Initialize when DOM ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Page loaded - All data is embedded in HTML');
    
    setupFilters();
    console.log('✅ Filters setup');
    
    setupSearch();
    console.log('✅ Search setup');
    
    initMobileMenu();
    console.log('✅ Mobile menu setup');
    
    console.log('✅ All functions initialized!');
});






