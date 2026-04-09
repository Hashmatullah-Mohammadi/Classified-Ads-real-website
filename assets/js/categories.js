// ====================================
// CATEGORIES PAGE FUNCTIONALITY
// ====================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Categories page initialized');
    
    // Load main categories
    loadMainCategories();
    
    // Load subcategories
    loadSubcategories();
    
    // Load featured ads by category
    loadFeaturedByCategory();
    
    // Load trending categories
    loadTrendingCategories();
    
    // Setup back to top
    setupBackToTop();
    
    // Setup mobile menu
    setupMobileMenu();
});

// Subcategories Data
const subcategoriesData = {
    cars: ['Sedans', 'SUVs', 'Trucks', 'Motorcycles', 'Electric Vehicles', 'Classic Cars', 'Luxury Cars', 'Sports Cars'],
    property: ['Apartments', 'Houses', 'Commercial', 'Land', 'Rentals', 'Shared', 'Vacation Homes', 'Office Space'],
    jobs: ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Remote', 'Temporary', 'Volunteer'],
    electronics: ['Phones', 'Laptops', 'Tablets', 'Cameras', 'Gaming', 'Audio', 'TV & Video', 'Wearables'],
    furniture: ['Living Room', 'Bedroom', 'Office', 'Dining', 'Outdoor', 'Storage', 'Lighting', 'Decor'],
    services: ['Home Repair', 'Cleaning', 'Tutoring', 'Photography', 'IT Support', 'Moving', 'Pet Care', 'Landscaping']
};

// Load Main Categories
function loadMainCategories() {
    const grid = document.getElementById('mainCategoriesGrid');
    if (!grid) return;
    
    const categoryDescriptions = {
        cars: 'Find your perfect vehicle from thousands of listings',
        property: 'Discover homes, apartments, and commercial spaces',
        jobs: 'Explore career opportunities and find your dream job',
        electronics: 'Shop for phones, laptops, cameras and more',
        furniture: 'Browse furniture for every room and style',
        services: 'Connect with professional service providers'
    };
    
    grid.innerHTML = categories.map(cat => `
        <a href="ads.html?category=${cat.slug}" class="category-card-large">
            <div class="category-icon-large">
                <i class="fas ${cat.icon}"></i>
            </div>
            <h3>${cat.name}</h3>
            <p>${categoryDescriptions[cat.slug] || 'Browse all listings'}</p>
            <span class="category-count">${cat.count}+ Active Ads</span>
        </a>
    `).join('');
}

// Load Subcategories
function loadSubcategories() {
    const tabsContainer = document.getElementById('subcategoryTabs');
    const contentContainer = document.getElementById('subcategoryContent');
    
    if (!tabsContainer || !contentContainer) return;
    
    // Create tabs
    tabsContainer.innerHTML = categories.map((cat, index) => `
        <button class="subcategory-tab ${index === 0 ? 'active' : ''}" data-category="${cat.slug}">
            <i class="fas ${cat.icon}"></i> ${cat.name}
        </button>
    `).join('');
    
    // Load first category
    loadSubcategoryContent(categories[0].slug);
    
    // Setup tab clicks
    tabsContainer.addEventListener('click', (e) => {
        const tab = e.target.closest('.subcategory-tab');
        if (!tab) return;
        
        // Update active tab
        tabsContainer.querySelectorAll('.subcategory-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Load content
        const category = tab.dataset.category;
        loadSubcategoryContent(category);
    });
}

function loadSubcategoryContent(categorySlug) {
    const contentContainer = document.getElementById('subcategoryContent');
    if (!contentContainer) return;
    
    const subs = subcategoriesData[categorySlug] || [];
    const category = categories.find(c => c.slug === categorySlug);
    
    contentContainer.innerHTML = subs.map(sub => `
        <a href="ads.html?category=${categorySlug}&subcategory=${sub.toLowerCase().replace(' ', '-')}" class="subcategory-item">
            <i class="fas ${category ? category.icon : 'fa-folder'}"></i>
            <span>${sub}</span>
        </a>
    `).join('');
}

// Load Featured Ads by Category
function loadFeaturedByCategory() {
    const showcase = document.getElementById('categoryShowcase');
    if (!showcase) return;
    
    showcase.innerHTML = categories.slice(0, 4).map(cat => {
        const categoryAds = adsData.filter(ad => ad.category === cat.slug).slice(0, 3);
        
        if (categoryAds.length === 0) return '';
        
        return `
            <div class="showcase-category">
                <div class="showcase-header">
                    <h3><i class="fas ${cat.icon}"></i> ${cat.name}</h3>
                    <a href="ads.html?category=${cat.slug}" class="view-all-link">
                        View All <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
                <div class="showcase-ads">
                    ${categoryAds.map(ad => `
                        <div class="ad-card">
                            <img src="${ad.image}" class="ad-img" alt="${ad.title}">
                            <div class="ad-content">
                                <div class="ad-title">${ad.title}</div>
                                <div class="ad-price">$${ad.price.toLocaleString()}</div>
                                <div class="ad-location">
                                    <i class="fas fa-map-marker-alt"></i> ${ad.location}
                                </div>
                                <div class="ad-footer">
                                    <span style="font-size:12px; color:#888;">
                                        <i class="fas fa-calendar"></i> ${ad.date}
                                    </span>
                                    <a href="ad-detail.html?id=${ad.id}" class="btn-view">
                                        View Details
                                    </a>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');
}

// Load Trending Categories
function loadTrendingCategories() {
    const grid = document.getElementById('trendingGrid');
    if (!grid) return;
    
    const trendingData = [
        { category: categories[0], growth: '+25%' },
        { category: categories[3], growth: '+18%' },
        { category: categories[1], growth: '+15%' },
        { category: categories[2], growth: '+12%' },
        { category: categories[4], growth: '+10%' },
        { category: categories[5], growth: '+8%' }
    ];
    
    grid.innerHTML = trendingData.map((item, index) => `
        <a href="ads.html?category=${item.category.slug}" class="trending-card">
            <div class="trending-rank">${index + 1}</div>
            <div class="trending-info">
                <h4><i class="fas ${item.category.icon}"></i> ${item.category.name}</h4>
                <p>${item.category.count}+ active listings</p>
                <span class="trending-badge"><i class="fas fa-arrow-up"></i> ${item.growth} this week</span>
            </div>
        </a>
    `).join('');
}

// Back to Top
function setupBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop?.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Mobile Menu
function setupMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    mobileMenuToggle?.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
}
