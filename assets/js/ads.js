// ====================================
// ADS PAGE FUNCTIONALITY - ADVANCED
// ====================================

let allAds = [...adsData];
let filteredAds = [...adsData];
let currentView = 'grid';
let currentPage = 1;
const adsPerPage = 6;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Ads page initialized');
    
    // Generate more ads for demo
    generateMoreAds();
    
    // Load ads
    loadAds();
    
    // Setup filters
    setupFilters();
    
    // Setup sorting
    setupSorting();
    
    // Setup view toggle
    setupViewToggle();
    
    // Setup search
    setupSearch();
    
    // Setup price range
    setupPriceRange();
    
    // Setup pagination
    updatePagination();
    
    // Mobile filters toggle
    setupMobileFilters();
});

// Generate More Ads for Demo
function generateMoreAds() {
    const additionalAds = [
        { id: 7, title: "Honda Civic 2021", price: 24500, location: "San Francisco, CA", category: "cars", image: "https://placehold.co/600x400/0d6efd/white?text=Honda", date: "2025-01-09", featured: false },
        { id: 8, title: "Luxury Villa with Pool", price: 850000, location: "Beverly Hills, CA", category: "property", image: "https://placehold.co/600x400/198754/white?text=Villa", date: "2025-01-08", featured: true },
        { id: 9, title: "Marketing Manager", price: 95000, location: "Chicago, IL", category: "jobs", image: "https://placehold.co/600x400/dc3545/white?text=Marketing", date: "2025-01-07", featured: false },
        { id: 10, title: "Samsung Galaxy S24", price: 999, location: "Seattle, WA", category: "electronics", image: "https://placehold.co/600x400/ffc107/black?text=Samsung", date: "2025-01-06", featured: false },
        { id: 11, title: "Dining Table Set", price: 650, location: "Boston, MA", category: "furniture", image: "https://placehold.co/600x400/0dcaf0/white?text=Table", date: "2025-01-05", featured: false },
        { id: 12, title: "House Cleaning Service", price: 120, location: "Denver, CO", category: "services", image: "https://placehold.co/600x400/6c757d/white?text=Cleaning", date: "2025-01-04", featured: false },
        { id: 13, title: "BMW X5 2023", price: 65000, location: "Miami, FL", category: "cars", image: "https://placehold.co/600x400/0d6efd/white?text=BMW", date: "2025-01-03", featured: true },
        { id: 14, title: "Studio Apartment", price: 280000, location: "Austin, TX", category: "property", image: "https://placehold.co/600x400/198754/white?text=Studio", date: "2025-01-02", featured: false },
        { id: 15, title: "Web Developer Position", price: 110000, location: "Remote", category: "jobs", image: "https://placehold.co/600x400/dc3545/white?text=Developer", date: "2025-01-01", featured: true },
        { id: 16, title: "MacBook Pro 16\"", price: 2499, location: "Portland, OR", category: "electronics", image: "https://placehold.co/600x400/ffc107/black?text=MacBook", date: "2024-12-31", featured: false },
        { id: 17, title: "Office Desk Chair", price: 350, location: "Phoenix, AZ", category: "furniture", image: "https://placehold.co/600x400/0dcaf0/white?text=Chair", date: "2024-12-30", featured: false },
        { id: 18, title: "Photography Service", price: 250, location: "Nashville, TN", category: "services", image: "https://placehold.co/600x400/6c757d/white?text=Photo", date: "2024-12-29", featured: false }
    ];
    
    allAds = [...allAds, ...additionalAds];
    filteredAds = [...allAds];
}

// Load Ads
function loadAds() {
    const container = document.getElementById('adsContainer');
    const emptyState = document.getElementById('emptyState');
    const totalAdsCount = document.getElementById('totalAdsCount');
    
    // Update count
    totalAdsCount.textContent = filteredAds.length;
    
    if (filteredAds.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        document.getElementById('pagination').style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    document.getElementById('pagination').style.display = 'flex';
    
    // Pagination
    const startIndex = (currentPage - 1) * adsPerPage;
    const endIndex = startIndex + adsPerPage;
    const adsToShow = filteredAds.slice(startIndex, endIndex);
    
    container.innerHTML = adsToShow.map(ad => createAdCard(ad)).join('');
    
    // Animate cards
    animateCards();
}

// Create Ad Card
function createAdCard(ad) {
    return `
        <div class="ad-card" data-id="${ad.id}">
            <div style="overflow: hidden;">
                <img src="${ad.image}" class="ad-img" alt="${ad.title}">
            </div>
            <div class="ad-content">
                <div class="ad-category-badge">${ad.category}</div>
                <a href="ad-detail.html?id=${ad.id}" class="ad-title">${ad.title}</a>
                <div class="ad-price">$${ad.price.toLocaleString()}</div>
                <div class="ad-location">
                    <i class="fas fa-map-marker-alt"></i> ${ad.location}
                </div>
                <div class="ad-footer">
                    <span class="ad-date">
                        <i class="fas fa-calendar"></i> ${formatDate(ad.date)}
                    </span>
                    <a href="ad-detail.html?id=${ad.id}" class="btn-view">
                        View Details <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
}

// Animate Cards
function animateCards() {
    const cards = document.querySelectorAll('.ad-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.05}s`;
    });
}

// Setup Filters
function setupFilters() {
    // Category filters
    const categoryCheckboxes = document.querySelectorAll('#categoryFilters input[type="checkbox"]');
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleCategoryFilter);
    });
    
    // Clear filters
    document.getElementById('clearFilters')?.addEventListener('click', clearAllFilters);
    
    // Apply filters
    document.getElementById('applyFilters')?.addEventListener('click', applyFilters);
}

// Handle Category Filter
function handleCategoryFilter(e) {
    const value = e.target.value;
    
    if (value === 'all') {
        // Uncheck all others
        document.querySelectorAll('#categoryFilters input[type="checkbox"]').forEach(cb => {
            if (cb.value !== 'all') cb.checked = false;
        });
    } else {
        // Uncheck "all"
        document.querySelector('#categoryFilters input[value="all"]').checked = false;
    }
}

// Apply Filters
function applyFilters() {
    const selectedCategories = Array.from(document.querySelectorAll('#categoryFilters input:checked'))
        .map(cb => cb.value)
        .filter(val => val !== 'all');
    
    const priceMin = parseInt(document.getElementById('priceMin').value) || 0;
    const priceMax = parseInt(document.getElementById('priceMax').value) || Infinity;
    const locationFilter = document.getElementById('locationFilter').value.toLowerCase();
    const searchTerm = document.getElementById('filterSearch').value.toLowerCase();
    
    filteredAds = allAds.filter(ad => {
        // Category filter
        if (selectedCategories.length > 0 && !selectedCategories.includes(ad.category)) {
            return false;
        }
        
        // Price filter
        if (ad.price < priceMin || ad.price > priceMax) {
            return false;
        }
        
        // Location filter
        if (locationFilter && !ad.location.toLowerCase().includes(locationFilter)) {
            return false;
        }
        
        // Search filter
        if (searchTerm && !ad.title.toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        return true;
    });
    
    currentPage = 1;
    loadAds();
    updatePagination();
    updateActiveFilters();
}

// Clear All Filters
function clearAllFilters() {
    document.querySelectorAll('#categoryFilters input[type="checkbox"]').forEach(cb => {
        cb.checked = cb.value === 'all';
    });
    
    document.getElementById('priceMin').value = '';
    document.getElementById('priceMax').value = '';
    document.getElementById('priceRange').value = 1000000;
    document.getElementById('priceRangeValue').textContent = '1,000,000';
    document.getElementById('locationFilter').value = '';
    document.getElementById('filterSearch').value = '';
    
    document.querySelectorAll('.condition-filter').forEach(cb => cb.checked = false);
    document.querySelector('input[name="dateFilter"][value="all"]').checked = true;
    
    filteredAds = [...allAds];
    currentPage = 1;
    loadAds();
    updatePagination();
    updateActiveFilters();
}

// Update Active Filters Display
function updateActiveFilters() {
    const activeFiltersDiv = document.getElementById('activeFilters');
    const activeFiltersList = document.getElementById('activeFiltersList');
    
    const activeFilters = [];
    
    // Check categories
    const selectedCategories = Array.from(document.querySelectorAll('#categoryFilters input:checked'))
        .map(cb => cb.value)
        .filter(val => val !== 'all');
    
    if (selectedCategories.length > 0) {
        activeFilters.push({
            label: `Categories: ${selectedCategories.join(', ')}`,
            clear: () => {
                document.querySelectorAll('#categoryFilters input[type="checkbox"]').forEach(cb => {
                    cb.checked = cb.value === 'all';
                });
                applyFilters();
            }
        });
    }
    
    // Check price
    const priceMin = document.getElementById('priceMin').value;
    const priceMax = document.getElementById('priceMax').value;
    if (priceMin || priceMax) {
        activeFilters.push({
            label: `Price: $${priceMin || 0} - $${priceMax || '∞'}`,
            clear: () => {
                document.getElementById('priceMin').value = '';
                document.getElementById('priceMax').value = '';
                applyFilters();
            }
        });
    }
    
    // Check location
    const location = document.getElementById('locationFilter').value;
    if (location) {
        activeFilters.push({
            label: `Location: ${location}`,
            clear: () => {
                document.getElementById('locationFilter').value = '';
                applyFilters();
            }
        });
    }
    
    if (activeFilters.length === 0) {
        activeFiltersDiv.style.display = 'none';
    } else {
        activeFiltersDiv.style.display = 'flex';
        activeFiltersList.innerHTML = activeFilters.map((filter, index) => `
            <div class="filter-tag">
                ${filter.label}
                <button onclick="clearFilter(${index})">×</button>
            </div>
        `).join('');
        
        // Store clear functions
        window.activeFilterFunctions = activeFilters.map(f => f.clear);
    }
}

// Clear Single Filter
function clearFilter(index) {
    if (window.activeFilterFunctions && window.activeFilterFunctions[index]) {
        window.activeFilterFunctions[index]();
    }
}

// Setup Sorting
function setupSorting() {
    const sortSelect = document.getElementById('sortSelect');
    sortSelect?.addEventListener('change', (e) => {
        const sortValue = e.target.value;
        
        switch(sortValue) {
            case 'newest':
                filteredAds.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
            case 'oldest':
                filteredAds.sort((a, b) => new Date(a.date) - new Date(b.date));
                break;
            case 'price-low':
                filteredAds.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filteredAds.sort((a, b) => b.price - a.price);
                break;
            case 'title-az':
                filteredAds.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'title-za':
                filteredAds.sort((a, b) => b.title.localeCompare(a.title));
                break;
        }
        
        currentPage = 1;
        loadAds();
        updatePagination();
    });
}

// Setup View Toggle
function setupViewToggle() {
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    const adsContainer = document.getElementById('adsContainer');
    
    gridViewBtn?.addEventListener('click', () => {
        currentView = 'grid';
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
        adsContainer.classList.remove('list-view');
    });
    
    listViewBtn?.addEventListener('click', () => {
        currentView = 'list';
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
        adsContainer.classList.add('list-view');
    });
}

// Setup Search
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    searchBtn?.addEventListener('click', () => {
        const query = searchInput.value.trim();
        if (query) {
            document.getElementById('filterSearch').value = query;
            applyFilters();
        }
    });
    
    searchInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
}

// Setup Price Range
function setupPriceRange() {
    const priceRange = document.getElementById('priceRange');
    const priceRangeValue = document.getElementById('priceRangeValue');
    
    priceRange?.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        priceRangeValue.textContent = value.toLocaleString();
        document.getElementById('priceMax').value = value;
    });
}

// Setup Pagination
function updatePagination() {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(filteredAds.length / adsPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">
            <i class="fas fa-chevron-left"></i>
        </button>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        paginationHTML += `
            <button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">
                ${i}
            </button>
        `;
    }
    
    // Next button
    paginationHTML += `
        <button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
            <i class="fas fa-chevron-right"></i>
        </button>
    `;
    
    pagination.innerHTML = paginationHTML;
}

// Change Page
function changePage(page) {
    const totalPages = Math.ceil(filteredAds.length / adsPerPage);
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    loadAds();
    updatePagination();
    
    // Scroll to top of ads
    document.querySelector('.ads-toolbar').scrollIntoView({ behavior: 'smooth' });
}

// Setup Mobile Filters
function setupMobileFilters() {
    const toggleBtn = document.getElementById('toggleFilters');
    const sidebar = document.getElementById('adsSidebar');
    
    toggleBtn?.addEventListener('click', () => {
        sidebar.classList.toggle('mobile-active');
        document.body.style.overflow = sidebar.classList.contains('mobile-active') ? 'hidden' : '';
    });
}

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays} days ago`;
    
    const options = { month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Reset Filters Button
document.getElementById('resetFilters')?.addEventListener('click', () => {
    clearAllFilters();
});

// Newsletter Form
document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing! 🎉');
    e.target.reset();
});

document.getElementById('footerNewsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing! 🎉');
    e.target.reset();
});
