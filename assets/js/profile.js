// ====================================
// PROFILE PAGE FUNCTIONALITY - ADVANCED
// ====================================

let currentTab = 'dashboard';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Profile page initialized');
    
    // Setup tab navigation
    setupTabNavigation();
    
    // Load dashboard data
    loadDashboard();
    
    // Load my ads
    loadMyAds();
    
    // Load favorites
    loadFavorites();
    
    // Load messages
    loadMessages();
    
    // Load login history
    loadLoginHistory();
    
    // Setup avatar upload
    setupAvatarUpload();
    
    // Setup settings form
    setupSettingsForm();
    
    // Setup password form
    setupPasswordForm();
    
    // Setup ads filter
    setupAdsFilter();
    
    // Setup back to top button
    setupBackToTop();
    
    // Setup mobile menu
    setupMobileMenu();
});

// Tab Navigation
function setupTabNavigation() {
    const menuItems = document.querySelectorAll('.sidebar-menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const tab = item.dataset.tab;
            switchTab(tab);
        });
    });
}

function switchTab(tab) {
    currentTab = tab;
    
    // Update menu items
    document.querySelectorAll('.sidebar-menu-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    // Update tabs
    document.querySelectorAll('.profile-tab').forEach(t => {
        t.classList.remove('active');
    });
    document.getElementById(`${tab}-tab`).classList.add('active');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Load Dashboard
function loadDashboard() {
    console.log('Loading dashboard...');
    
    // Recent Activity
    const activities = [
        { icon: 'fa-plus', title: 'New ad posted: Toyota Camry 2022', time: '2 hours ago' },
        { icon: 'fa-eye', title: 'Your ad received 50 views', time: '5 hours ago' },
        { icon: 'fa-heart', title: 'Someone favorited your iPhone 15 Pro', time: '1 day ago' },
        { icon: 'fa-comment', title: 'New message from Sarah Johnson', time: '1 day ago' },
        { icon: 'fa-check', title: 'Ad approved: Modern Leather Sofa', time: '2 days ago' }
    ];
    
    const activityList = document.getElementById('activityList');
    if (activityList) {
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas ${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            </div>
        `).join('');
    }
    
    // Performance Stats
    const performance = [
        { label: 'Total Views This Week', value: '342' },
        { label: 'Total Clicks', value: '89' },
        { label: 'Messages Received', value: '23' },
        { label: 'Conversion Rate', value: '12.5%' }
    ];
    
    const performanceStats = document.getElementById('performanceStats');
    if (performanceStats) {
        performanceStats.innerHTML = performance.map(stat => `
            <div class="performance-item">
                <span class="performance-label">${stat.label}</span>
                <span class="performance-value">${stat.value}</span>
            </div>
        `).join('');
    }
}

// Load My Ads
function loadMyAds() {
    console.log('Loading my ads...');
    
    const myAds = [
        {
            id: 1,
            title: 'Toyota Camry 2022',
            price: 28500,
            location: 'Los Angeles, CA',
            views: 234,
            status: 'active',
            image: 'https://placehold.co/600x400/0d6efd/white?text=Toyota',
            date: 'Jan 15, 2025'
        },
        {
            id: 2,
            title: 'Modern 2BR Apartment',
            price: 450000,
            location: 'New York, NY',
            views: 456,
            status: 'active',
            image: 'https://placehold.co/600x400/198754/white?text=Apartment',
            date: 'Jan 14, 2025'
        },
        {
            id: 3,
            title: 'iPhone 15 Pro Max',
            price: 1199,
            location: 'San Francisco, CA',
            views: 189,
            status: 'pending',
            image: 'https://placehold.co/600x400/6c757d/white?text=iPhone',
            date: 'Jan 13, 2025'
        },
        {
            id: 4,
            title: 'Modern Leather Sofa',
            price: 850,
            location: 'Chicago, IL',
            views: 123,
            status: 'sold',
            image: 'https://placehold.co/600x400/fd7e14/white?text=Sofa',
            date: 'Jan 10, 2025'
        }
    ];
    
    const myAdsList = document.getElementById('myAdsList');
    if (myAdsList) {
        myAdsList.innerHTML = myAds.map(ad => `
            <div class="my-ad-item" data-status="${ad.status}">
                <img src="${ad.image}" alt="${ad.title}" class="my-ad-image">
                <div class="my-ad-content">
                    <div class="my-ad-title">${ad.title}</div>
                    <div class="my-ad-price">$${ad.price.toLocaleString()}</div>
                    <div class="my-ad-meta">
                        <span><i class="fas fa-map-marker-alt"></i> ${ad.location}</span>
                        <span><i class="fas fa-eye"></i> ${ad.views} views</span>
                        <span><i class="fas fa-calendar"></i> ${ad.date}</span>
                    </div>
                    <span class="ad-status-badge ${ad.status}">${ad.status}</span>
                    <div class="my-ad-actions">
                        <a href="ad-detail.html?id=${ad.id}" class="btn-view-ad">
                            <i class="fas fa-eye"></i> View
                        </a>
                        <button class="btn-edit-ad">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn-delete-ad" onclick="deleteAd(${ad.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Load Favorites
function loadFavorites() {
    console.log('Loading favorites...');
    
    const favorites = adsData.slice(0, 6);
    
    const favoritesGrid = document.getElementById('favoritesGrid');
    if (favoritesGrid) {
        favoritesGrid.innerHTML = favorites.map(ad => `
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
        `).join('');
    }
}

// Load Messages
function loadMessages() {
    console.log('Loading messages...');
    
    const messages = [
        {
            id: 1,
            sender: 'Sarah Johnson',
            avatar: 'https://placehold.co/100/0d6efd/white?text=SJ',
            preview: 'Hi, is the Toyota Camry still available? I\'m interested in viewing it.',
            time: '2 hours ago',
            unread: true
        },
        {
            id: 2,
            sender: 'Mike Wilson',
            avatar: 'https://placehold.co/100/198754/white?text=MW',
            preview: 'Would you consider $1000 for the sofa? I can pick it up tomorrow.',
            time: '5 hours ago',
            unread: true
        },
        {
            id: 3,
            sender: 'Emily Davis',
            avatar: 'https://placehold.co/100/ffc107/black?text=ED',
            preview: 'Thank you for the information! I\'ll think about it and get back to you.',
            time: '1 day ago',
            unread: true
        },
        {
            id: 4,
            sender: 'David Brown',
            avatar: 'https://placehold.co/100/6c757d/white?text=DB',
            preview: 'Great! Let\'s schedule a viewing for this weekend.',
            time: '2 days ago',
            unread: false
        }
    ];
    
    const messageThreads = document.getElementById('messageThreads');
    if (messageThreads) {
        messageThreads.innerHTML = messages.map(msg => `
            <div class="message-thread ${msg.unread ? 'unread' : ''}">
                <img src="${msg.avatar}" alt="${msg.sender}" class="message-avatar">
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-sender">${msg.sender}</span>
                        <span class="message-time">${msg.time}</span>
                    </div>
                    <div class="message-preview">${msg.preview}</div>
                </div>
            </div>
        `).join('');
    }
}

// Load Login History
function loadLoginHistory() {
    console.log('Loading login history...');
    
    const logins = [
        { device: 'Chrome on Windows', location: 'Los Angeles, CA', time: 'Today, 10:30 AM', current: true },
        { device: 'Safari on iPhone', location: 'Los Angeles, CA', time: 'Yesterday, 3:45 PM', current: false },
        { device: 'Firefox on Mac', location: 'San Francisco, CA', time: 'Jan 20, 2025', current: false },
        { device: 'Chrome on Android', location: 'Los Angeles, CA', time: 'Jan 18, 2025', current: false }
    ];
    
    const loginHistory = document.getElementById('loginHistory');
    if (loginHistory) {
        loginHistory.innerHTML = logins.map(login => `
            <div class="login-item">
                <div class="login-info">
                    <i class="fas fa-${login.device.includes('iPhone') ? 'mobile-alt' : login.device.includes('Android') ? 'mobile-alt' : 'desktop'}"></i>
                    <div class="login-details">
                        <span class="login-device">${login.device}</span>
                        <span class="login-time">${login.location} • ${login.time}</span>
                    </div>
                </div>
                ${login.current ? '<span class="login-badge">Current</span>' : ''}
            </div>
        `).join('');
    }
}

// Avatar Upload
function setupAvatarUpload() {
    const changeAvatarBtn = document.getElementById('changeAvatarBtn');
    const avatarInput = document.getElementById('avatarInput');
    
    changeAvatarBtn?.addEventListener('click', () => {
        avatarInput.click();
    });
    
    avatarInput?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                alert('Please upload an image file');
                return;
            }
            
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = (e) => {
                document.getElementById('profileAvatar').src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
}

// Settings Form
function setupSettingsForm() {
    const form = document.getElementById('settingsForm');
    
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success message
        const btn = form.querySelector('.btn-save');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Saved Successfully!';
            btn.style.background = '#10b981';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 2000);
        }, 1500);
    });
}

// Password Form
function setupPasswordForm() {
    const form = document.getElementById('passwordForm');
    const newPassword = document.getElementById('newPassword');
    
    newPassword?.addEventListener('input', (e) => {
        const password = e.target.value;
        const strength = checkPasswordStrength(password);
        updatePasswordStrength(strength);
    });
    
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const current = document.getElementById('currentPassword').value;
        const newPass = document.getElementById('newPassword').value;
        const confirm = document.getElementById('confirmPassword').value;
        
        if (newPass !== confirm) {
            alert('Passwords do not match!');
            return;
        }
        
        if (newPass.length < 8) {
            alert('Password must be at least 8 characters!');
            return;
        }
        
        const btn = form.querySelector('.btn-update-password');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i> Password Updated!';
            btn.style.background = '#10b981';
            
            setTimeout(() => {
                form.reset();
                updatePasswordStrength('');
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 2000);
        }, 1500);
    });
}

function checkPasswordStrength(password) {
    if (password.length === 0) return '';
    if (password.length < 8) return 'weak';
    
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*]/.test(password);
    
    if (hasUpper && hasLower && hasNumber && hasSpecial && password.length >= 12) {
        return 'strong';
    }
    
    return 'medium';
}

function updatePasswordStrength(strength) {
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (!strengthBar || !strengthText) return;
    
    strengthBar.className = 'strength-bar';
    
    if (strength === 'weak') {
        strengthBar.classList.add('weak');
        strengthText.textContent = 'Weak password';
        strengthText.style.color = '#ef4444';
    } else if (strength === 'medium') {
        strengthBar.classList.add('medium');
        strengthText.textContent = 'Medium strength';
        strengthText.style.color = '#f59e0b';
    } else if (strength === 'strong') {
        strengthBar.classList.add('strong');
        strengthText.textContent = 'Strong password';
        strengthText.style.color = '#10b981';
    } else {
        strengthText.textContent = '';
    }
}

// Toggle Password Visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Ads Filter
function setupAdsFilter() {
    const filterBtns = document.querySelectorAll('.ads-filter-bar .filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const status = btn.dataset.status;
            filterMyAds(status);
        });
    });
}

function filterMyAds(status) {
    const ads = document.querySelectorAll('.my-ad-item');
    
    ads.forEach(ad => {
        if (status === 'all' || ad.dataset.status === status) {
            ad.style.display = 'flex';
        } else {
            ad.style.display = 'none';
        }
    });
}

// Delete Ad
function deleteAd(adId) {
    if (confirm('Are you sure you want to delete this ad? This action cannot be undone.')) {
        console.log('Deleting ad:', adId);
        // Add your delete logic here
        alert('Ad deleted successfully!');
    }
}

// Back to Top
function setupBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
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

// Make functions globally accessible
window.togglePassword = togglePassword;
window.deleteAd = deleteAd;
