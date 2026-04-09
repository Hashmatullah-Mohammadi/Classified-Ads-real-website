// ====================================
// AD DETAIL PAGE FUNCTIONALITY
// ====================================

let currentAd = null;
let currentImageIndex = 0;
let adImages = [];

// Get Ad ID from URL
function getAdId() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id')) || 1;
}

// Load Ad Details
function loadAdDetails() {
    const adId = getAdId();
    currentAd = adsData.find(ad => ad.id === adId);
    
    if (!currentAd) {
        console.error('Ad not found!');
        document.querySelector('.ad-detail-section').innerHTML = `
            <div class="container">
                <div style="text-align: center; padding: 60px 20px;">
                    <i class="fas fa-exclamation-triangle" style="font-size: 64px; color: #ffc107; margin-bottom: 20px;"></i>
                    <h2>Ad Not Found</h2>
                    <p style="color: #666; margin: 20px 0;">The ad you're looking for doesn't exist or has been removed.</p>
                    <a href="ads.html" class="btn-post-ad" style="display: inline-flex; margin-top: 20px;">
                        <i class="fas fa-arrow-left"></i> Browse All Ads
                    </a>
                </div>
            </div>
        `;
        return;
    }
    
    console.log('Loading ad details:', currentAd);
    
    // Update page title
    document.title = `${currentAd.title} | ClassiFind`;
    
    // Update breadcrumb
    document.getElementById('breadcrumbTitle').textContent = currentAd.title;
    
    // Generate multiple images for gallery (using same image for demo)
    adImages = [
        currentAd.image,
        currentAd.image,
        currentAd.image,
        currentAd.image
    ];
    
    // Load gallery
    loadGallery();
    
    // Load ad info
    document.getElementById('adTitle').textContent = currentAd.title;
    document.getElementById('adCategory').innerHTML = `<i class="fas fa-tag"></i> ${currentAd.category.charAt(0).toUpperCase() + currentAd.category.slice(1)}`;
    document.getElementById('adLocation').textContent = currentAd.location;
    document.getElementById('adDate').textContent = formatDate(currentAd.date);
    document.getElementById('adViews').textContent = Math.floor(Math.random() * 500) + 50;
    document.getElementById('adPrice').textContent = `$${currentAd.price.toLocaleString()}`;
    document.getElementById('sidebarPrice').textContent = `$${currentAd.price.toLocaleString()}`;
    
    // Load description
    loadDescription();
    
    // Load features
    loadFeatures();
    
    // Load seller info
    loadSellerInfo();
    
    // Load ad details
    loadAdDetailsList();
    
    // Load location
    loadLocation();
    
    // Load related ads
    loadRelatedAds();
    
    // Load recently viewed
    loadRecentlyViewed();
}

// Load Image Gallery
function loadGallery() {
    const mainImage = document.getElementById('mainImage');
    const thumbsContainer = document.getElementById('galleryThumbs');
    const imageCount = document.getElementById('imageCount');
    
    mainImage.src = adImages[0];
    imageCount.textContent = adImages.length;
    
    thumbsContainer.innerHTML = adImages.map((img, index) => `
        <img src="${img}" alt="Thumbnail ${index + 1}" 
             class="${index === 0 ? 'active' : ''}" 
             onclick="changeImage(${index})">
    `).join('');
}

// Change Main Image
function changeImage(index) {
    currentImageIndex = index;
    const mainImage = document.getElementById('mainImage');
    const thumbs = document.querySelectorAll('.ad-gallery-thumbs img');
    
    mainImage.src = adImages[index];
    thumbs.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

// Previous Image
document.getElementById('prevImage')?.addEventListener('click', () => {
    const newIndex = currentImageIndex > 0 ? currentImageIndex - 1 : adImages.length - 1;
    changeImage(newIndex);
});

// Next Image
document.getElementById('nextImage')?.addEventListener('click', () => {
    const newIndex = currentImageIndex < adImages.length - 1 ? currentImageIndex + 1 : 0;
    changeImage(newIndex);
});

// Load Description
function loadDescription() {
    const descriptions = {
        cars: "This vehicle is in excellent condition with low mileage. Regular maintenance has been performed on schedule. All features are in working order including AC, power windows, and entertainment system. Clean title with no accidents. Perfect for daily commuting or family trips.",
        property: "Beautiful property located in a prime area with excellent amenities nearby. Features modern architecture, spacious rooms, natural lighting, and high-quality finishes. Close to schools, shopping centers, and public transportation. Great investment opportunity.",
        jobs: "Exciting opportunity to join a dynamic team in a fast-paced environment. We're looking for talented individuals who are passionate about their work. Competitive salary, excellent benefits, and opportunities for career growth. Apply now to be part of our success story.",
        electronics: "This electronic device is in perfect working condition with all original accessories included. Recently purchased and barely used. Comes with manufacturer warranty. Perfect for anyone looking for quality electronics at a great price.",
        furniture: "High-quality furniture piece made from premium materials. Excellent craftsmanship and modern design. Very comfortable and durable. Perfect condition with no scratches or damage. Will complement any room beautifully.",
        services: "Professional service offered by experienced specialists. We guarantee quality work and customer satisfaction. Competitive pricing with flexible scheduling. Contact us today to discuss your requirements and get a free quote."
    };
    
    document.getElementById('adDescription').textContent = descriptions[currentAd.category] || "Great item for sale. Contact seller for more details.";
}

// Load Features
function loadFeatures() {
    const featuresContainer = document.getElementById('adFeatures');
    
    const featuresMap = {
        cars: [
            { icon: "fa-calendar", text: "Year: 2022" },
            { icon: "fa-tachometer-alt", text: "Mileage: 15,000 miles" },
            { icon: "fa-gas-pump", text: "Fuel: Gasoline" },
            { icon: "fa-cog", text: "Transmission: Automatic" },
            { icon: "fa-palette", text: "Color: Silver" },
            { icon: "fa-check-circle", text: "Condition: Excellent" }
        ],
        property: [
            { icon: "fa-bed", text: "Bedrooms: 2" },
            { icon: "fa-bath", text: "Bathrooms: 1" },
            { icon: "fa-ruler-combined", text: "Area: 1,200 sq ft" },
            { icon: "fa-building", text: "Type: Apartment" },
            { icon: "fa-layer-group", text: "Floor: 5th" },
            { icon: "fa-check-circle", text: "Furnished: Yes" }
        ],
        jobs: [
            { icon: "fa-briefcase", text: "Type: Full-time" },
            { icon: "fa-clock", text: "Experience: 3+ years" },
            { icon: "fa-graduation-cap", text: "Education: Bachelor's" },
            { icon: "fa-map-marker-alt", text: "Location: Remote" },
            { icon: "fa-dollar-sign", text: "Salary: $120,000/year" },
            { icon: "fa-check-circle", text: "Benefits: Included" }
        ],
        electronics: [
            { icon: "fa-mobile-alt", text: "Brand: Latest Model" },
            { icon: "fa-memory", text: "Storage: 256GB" },
            { icon: "fa-microchip", text: "Processor: Latest Gen" },
            { icon: "fa-battery-full", text: "Battery: Excellent" },
            { icon: "fa-shield-alt", text: "Warranty: Yes" },
            { icon: "fa-check-circle", text: "Condition: Like New" }
        ],
        furniture: [
            { icon: "fa-couch", text: "Type: Modern" },
            { icon: "fa-palette", text: "Color: Brown" },
            { icon: "fa-layer-group", text: "Material: Leather" },
            { icon: "fa-ruler", text: "Size: Large" },
            { icon: "fa-box", text: "Assembly: Required" },
            { icon: "fa-check-circle", text: "Condition: New" }
        ],
        services: [
            { icon: "fa-user-tie", text: "Experience: 10+ years" },
            { icon: "fa-star", text: "Rating: 5 Stars" },
            { icon: "fa-clock", text: "Availability: 24/7" },
            { icon: "fa-map-marker-alt", text: "Coverage: City-wide" },
            { icon: "fa-certificate", text: "Licensed: Yes" },
            { icon: "fa-check-circle", text: "Insurance: Included" }
        ]
    };
    
    const features = featuresMap[currentAd.category] || [];
    
    featuresContainer.innerHTML = features.map(feature => `
        <div class="feature-item">
            <i class="fas ${feature.icon}"></i>
            <span>${feature.text}</span>
        </div>
    `).join('');
}

// Load Seller Info
function loadSellerInfo() {
    const sellerNames = ["John Smith", "Sarah Johnson", "Mike Wilson", "Emily Davis", "David Brown"];
    const sellerName = sellerNames[currentAd.id % sellerNames.length];
    
    document.getElementById('sellerImage').src = `https://placehold.co/100/0d6efd/white?text=${sellerName.split(' ').map(n => n[0]).join('')}`;
    document.getElementById('sellerName').textContent = sellerName;
    document.getElementById('sellerAdsCount').textContent = Math.floor(Math.random() * 20) + 5;
    document.getElementById('sellerResponseRate').textContent = `${Math.floor(Math.random() * 20) + 80}%`;
}

// Load Ad Details List
function loadAdDetailsList() {
    const detailsContainer = document.getElementById('adDetailsList');
    
    const details = [
        { label: "Category", value: currentAd.category.charAt(0).toUpperCase() + currentAd.category.slice(1) },
        { label: "Posted", value: formatDate(currentAd.date) },
        { label: "Location", value: currentAd.location },
        { label: "Condition", value: "Excellent" },
        { label: "Ad ID", value: `#${currentAd.id.toString().padStart(6, '0')}` }
    ];
    
    detailsContainer.innerHTML = details.map(detail => `
        <div class="detail-item">
            <span class="detail-label">${detail.label}</span>
            <span class="detail-value">${detail.value}</span>
        </div>
    `).join('');
}

// Load Location
function loadLocation() {
    document.getElementById('mapLocation').textContent = currentAd.location;
    document.getElementById('locationInfo').innerHTML = `
        <i class="fas fa-location-arrow"></i>
        <span>${currentAd.location}</span>
    `;
}

// Load Related Ads
function loadRelatedAds() {
    const container = document.getElementById('relatedAdsContainer');
    const relatedAds = adsData
        .filter(ad => ad.category === currentAd.category && ad.id !== currentAd.id)
        .slice(0, 4);
    
    if (relatedAds.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: #666;">No related ads found</p>';
        return;
    }
    
    container.innerHTML = relatedAds.map(ad => createAdCard(ad)).join('');
}

// Load Recently Viewed
function loadRecentlyViewed() {
    const container = document.getElementById('recentlyViewedContainer');
    
    // Get from localStorage or use random ads
    let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    
    if (recentlyViewed.length === 0) {
        recentlyViewed = adsData.filter(ad => ad.id !== currentAd.id).slice(0, 4);
    }
    
    container.innerHTML = recentlyViewed.map(ad => createAdCard(ad)).join('');
}

// Create Ad Card HTML
function createAdCard(ad) {
    return `
        <div class="ad-card">
            <img src="${ad.image}" class="ad-img" alt="${ad.title}">
            <div class="ad-content">
                <div class="ad-title">${ad.title}</div>
                <div class="ad-price">$${ad.price.toLocaleString()}</div>
                <div class="ad-location"><i class="fas fa-map-marker-alt"></i> ${ad.location}</div>
                <div class="ad-footer">
                    <span style="font-size:12px; color:#888;"><i class="fas fa-calendar"></i> ${ad.date}</span>
                    <a href="ad-detail.html?id=${ad.id}" class="btn-view">View Details →</a>
                </div>
            </div>
        </div>
    `;
}

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Add to Recently Viewed
function addToRecentlyViewed() {
    let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    
    // Remove current ad if exists
    recentlyViewed = recentlyViewed.filter(ad => ad.id !== currentAd.id);
    
    // Add current ad to beginning
    recentlyViewed.unshift(currentAd);
    
    // Keep only last 8
    recentlyViewed = recentlyViewed.slice(0, 8);
    
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Load ad details
    loadAdDetails();
    
    // Add to recently viewed
    if (currentAd) {
        addToRecentlyViewed();
    }
    
    // Favorite button
    const favoriteBtn = document.getElementById('favoriteBtn');
    favoriteBtn?.addEventListener('click', () => {
        favoriteBtn.classList.toggle('active');
        const icon = favoriteBtn.querySelector('i');
        if (favoriteBtn.classList.contains('active')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            alert('Added to favorites! ❤️');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            alert('Removed from favorites');
        }
    });
    
    // Share button
    const shareBtn = document.getElementById('shareBtn');
    const shareModal = document.getElementById('shareModal');
    shareBtn?.addEventListener('click', () => {
        shareModal.classList.add('active');
        document.getElementById('shareLink').value = window.location.href;
    });
    
    document.getElementById('closeShareModal')?.addEventListener('click', () => {
        shareModal.classList.remove('active');
    });
    
    // Copy share link
    document.getElementById('copyShareLink')?.addEventListener('click', () => {
        const linkInput = document.getElementById('shareLink');
        linkInput.select();
        document.execCommand('copy');
        alert('Link copied to clipboard! 📋');
    });
    
    // Make Offer button
    const makeOfferBtn = document.getElementById('makeOfferBtn');
    const offerModal = document.getElementById('offerModal');
    makeOfferBtn?.addEventListener('click', () => {
        offerModal.classList.add('active');
    });
    
    document.getElementById('closeOfferModal')?.addEventListener('click', () => {
        offerModal.classList.remove('active');
    });
    
    // Offer form submit
    document.getElementById('offerForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Your offer has been sent to the seller! 💰');
        offerModal.classList.remove('active');
        e.target.reset();
    });
    
    // Call seller
    document.getElementById('callSellerBtn')?.addEventListener('click', () => {
        alert('Calling seller... 📞');
    });
    
    // Chat with seller
    document.getElementById('chatBtn')?.addEventListener('click', () => {
        alert('Opening chat... 💬');
    });
    
    // View seller profile
    document.getElementById('viewProfileBtn')?.addEventListener('click', () => {
        alert('Opening seller profile... 👤');
    });
    
    // Report button
    document.getElementById('reportBtn')?.addEventListener('click', () => {
        if (confirm('Do you want to report this ad?')) {
            alert('Thank you! Your report has been submitted. 🚩');
        }
    });
    
    // Comment form
    document.getElementById('commentForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('commentName').value;
        const comment = document.getElementById('commentText').value;
        
        // Add comment to list
        const commentsList = document.getElementById('commentsList');
        const noComments = commentsList.querySelector('.no-comments');
        if (noComments) {
            noComments.remove();
        }
        
        const commentHTML = `
            <div class="comment-item">
                <div class="comment-header">
                    <span class="comment-author"><i class="fas fa-user-circle"></i> ${name}</span>
                    <span class="comment-date">Just now</span>
                </div>
                <div class="comment-text">${comment}</div>
            </div>
        `;
        
        commentsList.insertAdjacentHTML('afterbegin', commentHTML);
        
        // Update count
        const count = commentsList.querySelectorAll('.comment-item').length;
        document.getElementById('commentsCount').textContent = `(${count})`;
        
        // Reset form
        e.target.reset();
        alert('Comment posted successfully! 💬');
    });
    
    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });
    
    // Newsletter form
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing! 🎉');
        e.target.reset();
    });
});
