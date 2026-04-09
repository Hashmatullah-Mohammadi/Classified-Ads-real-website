// ====================================
// POST AD PAGE FUNCTIONALITY
// ====================================

let currentStep = 1;
const totalSteps = 5;
let uploadedImages = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Post Ad page initialized');
    
    // Setup character counters
    setupCharCounters();
    
    // Setup subcategory dropdown
    setupSubcategories();
    
    // Setup file upload
    setupFileUpload();
    
    // Setup form validation
    setupFormValidation();
    
    // Setup form submission
    setupFormSubmission();
});

// Setup Character Counters
function setupCharCounters() {
    const titleInput = document.getElementById('adTitle');
    const descInput = document.getElementById('adDescription');
    
    titleInput?.addEventListener('input', (e) => {
        document.getElementById('titleCount').textContent = e.target.value.length;
    });
    
    descInput?.addEventListener('input', (e) => {
        document.getElementById('descCount').textContent = e.target.value.length;
    });
}

// Setup Subcategories
function setupSubcategories() {
    const categorySelect = document.getElementById('adCategory');
    const subcategorySelect = document.getElementById('adSubcategory');
    
    const subcategories = {
        cars: ['Sedans', 'SUVs', 'Trucks', 'Motorcycles', 'Electric Vehicles', 'Classic Cars'],
        property: ['Apartments', 'Houses', 'Commercial', 'Land', 'Rentals', 'Shared'],
        jobs: ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Remote'],
        electronics: ['Phones', 'Laptops', 'Tablets', 'Cameras', 'Gaming', 'Audio'],
        furniture: ['Living Room', 'Bedroom', 'Office', 'Dining', 'Outdoor', 'Storage'],
        services: ['Home Repair', 'Cleaning', 'Tutoring', 'Photography', 'IT Support', 'Moving']
    };
    
    categorySelect?.addEventListener('change', (e) => {
        const category = e.target.value;
        subcategorySelect.innerHTML = '<option value="">Select Subcategory</option>';
        
        if (subcategories[category]) {
            subcategories[category].forEach(sub => {
                const option = document.createElement('option');
                option.value = sub.toLowerCase().replace(' ', '-');
                option.textContent = sub;
                subcategorySelect.appendChild(option);
            });
        }
    });
}

// Setup File Upload
function setupFileUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    const browseBtn = document.getElementById('browseBtn');
    
    browseBtn?.addEventListener('click', () => {
        fileInput.click();
    });
    
    uploadArea?.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileInput?.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });
    
    // Drag and drop
    uploadArea?.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea?.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea?.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        handleFiles(e.dataTransfer.files);
    });
}

// Handle Files
function handleFiles(files) {
    const remainingSlots = 10 - uploadedImages.length;
    const filesToProcess = Array.from(files).slice(0, remainingSlots);
    
    filesToProcess.forEach(file => {
        if (!file.type.startsWith('image/')) {
            alert('Please upload only image files');
            return;
        }
        
        if (file.size > 5 * 1024 * 1024) {
            alert(`${file.name} is too large. Max size is 5MB`);
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            uploadedImages.push({
                name: file.name,
                data: e.target.result
            });
            updateImagePreview();
        };
        reader.readAsDataURL(file);
    });
    
    if (files.length > remainingSlots) {
        alert(`You can only upload ${10 - uploadedImages.length} more images`);
    }
}

// Update Image Preview
function updateImagePreview() {
    const grid = document.getElementById('imagePreviewGrid');
    grid.innerHTML = uploadedImages.map((img, index) => `
        <div class="image-preview">
            <img src="${img.data}" alt="${img.name}">
            <button type="button" class="remove-image" onclick="removeImage(${index})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

// Remove Image
function removeImage(index) {
    uploadedImages.splice(index, 1);
    updateImagePreview();
}

// Navigation
function nextStep() {
    if (!validateStep(currentStep)) {
        return;
    }
    
    if (currentStep < totalSteps) {
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('active');
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('completed');
        
        currentStep++;
        
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('active');
        
        if (currentStep === totalSteps) {
            generateReview();
        }
        
        window.scrollTo({ top: 200, behavior: 'smooth' });
    }
}

function prevStep() {
    if (currentStep > 1) {
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('active');
        
        currentStep--;
        
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.remove('completed');
        document.querySelector(`.progress-step[data-step="${currentStep}"]`).classList.add('active');
        
        window.scrollTo({ top: 200, behavior: 'smooth' });
    }
}

// Validation
function validateStep(step) {
    let isValid = true;
    
    if (step === 1) {
        const title = document.getElementById('adTitle');
        const category = document.getElementById('adCategory');
        const description = document.getElementById('adDescription');
        const condition = document.querySelector('input[name="condition"]:checked');
        
        if (!title.value.trim()) {
            showError('titleError', 'Please enter a title');
            isValid = false;
        } else if (title.value.length < 10) {
            showError('titleError', 'Title must be at least 10 characters');
            isValid = false;
        } else {
            hideError('titleError');
        }
        
        if (!category.value) {
            showError('categoryError', 'Please select a category');
            isValid = false;
        } else {
            hideError('categoryError');
        }
        
        if (!description.value.trim()) {
            showError('descriptionError', 'Please enter a description');
            isValid = false;
        } else if (description.value.length < 50) {
            showError('descriptionError', 'Description must be at least 50 characters');
            isValid = false;
        } else {
            hideError('descriptionError');
        }
        
        if (!condition) {
            alert('Please select a condition');
            isValid = false;
        }
    }
    
    if (step === 2) {
        const price = document.getElementById('adPrice');
        const location = document.getElementById('adLocation');
        
        if (!price.value || price.value <= 0) {
            showError('priceError', 'Please enter a valid price');
            isValid = false;
        } else {
            hideError('priceError');
        }
        
        if (!location.value.trim()) {
            showError('locationError', 'Please enter a location');
            isValid = false;
        } else {
            hideError('locationError');
        }
    }
    
    if (step === 4) {
        const name = document.getElementById('contactName');
        const email = document.getElementById('contactEmail');
        const phone = document.getElementById('contactPhone');
        
        if (!name.value.trim()) {
            showError('nameError', 'Please enter your name');
            isValid = false;
        } else {
            hideError('nameError');
        }
        
        if (!email.value || !isValidEmail(email.value)) {
            showError('emailError', 'Please enter a valid email');
            isValid = false;
        } else {
            hideError('emailError');
        }
        
        if (!phone.value.trim()) {
            showError('phoneError', 'Please enter your phone number');
            isValid = false;
        } else {
            hideError('phoneError');
        }
    }
    
    return isValid;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Generate Review
function generateReview() {
    const formData = new FormData(document.getElementById('postAdForm'));
    
    const reviewHTML = `
        <div class="review-card">
            <h3><i class="fas fa-info-circle"></i> Basic Information</h3>
            <div class="review-item">
                <span class="review-label">Title</span>
                <span class="review-value">${formData.get('title')}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Category</span>
                <span class="review-value">${formData.get('category')?.charAt(0).toUpperCase() + formData.get('category')?.slice(1)}</span>
            </div>
            ${formData.get('subcategory') ? `
            <div class="review-item">
                <span class="review-label">Subcategory</span>
                <span class="review-value">${formData.get('subcategory')?.charAt(0).toUpperCase() + formData.get('subcategory')?.slice(1)}</span>
            </div>
            ` : ''}
            <div class="review-item">
                <span class="review-label">Condition</span>
                <span class="review-value">${formData.get('condition')?.charAt(0).toUpperCase() + formData.get('condition')?.slice(1)}</span>
            </div>
        </div>
        
        <div class="review-card">
            <h3><i class="fas fa-dollar-sign"></i> Pricing & Location</h3>
            <div class="review-item">
                <span class="review-label">Price</span>
                <span class="review-value">$${parseInt(formData.get('price')).toLocaleString()}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Price Type</span>
                <span class="review-value">${formData.get('priceType')?.charAt(0).toUpperCase() + formData.get('priceType')?.slice(1)}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Location</span>
                <span class="review-value">${formData.get('location')}</span>
            </div>
        </div>
        
        <div class="review-card">
            <h3><i class="fas fa-align-left"></i> Description</h3>
            <p style="color: var(--gray-700); line-height: 1.6;">${formData.get('description')}</p>
        </div>
        
        ${uploadedImages.length > 0 ? `
        <div class="review-card">
            <h3><i class="fas fa-camera"></i> Photos (${uploadedImages.length})</h3>
            <div class="image-preview-grid" style="margin-top: 15px;">
                ${uploadedImages.map(img => `
                    <div class="image-preview">
                        <img src="${img.data}" alt="${img.name}">
                    </div>
                `).join('')}
            </div>
        </div>
        ` : ''}
        
        <div class="review-card">
            <h3><i class="fas fa-user-circle"></i> Contact Information</h3>
            <div class="review-item">
                <span class="review-label">Name</span>
                <span class="review-value">${formData.get('contactName')}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Email</span>
                <span class="review-value">${formData.get('email')}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Phone</span>
                <span class="review-value">${formData.get('phone')}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Preferred Contact</span>
                <span class="review-value">${formData.get('contactMethod')?.charAt(0).toUpperCase() + formData.get('contactMethod')?.slice(1)}</span>
            </div>
        </div>
    `;
    
    document.getElementById('reviewSection').innerHTML = reviewHTML;
}

// Form Submission
function setupFormSubmission() {
    const form = document.getElementById('postAdForm');
    
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const agreeTerms = document.getElementById('agreeTerms');
        
        if (!agreeTerms.checked) {
            showError('termsError', 'You must agree to the terms');
            return;
        }
        
        hideError('termsError');
        
        // Show loading state
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Publishing...';
        
        // Simulate API call
        setTimeout(() => {
            // Show success modal
            document.getElementById('successModal').classList.add('active');
            
            // Reset form
            form.reset();
            currentStep = 1;
            uploadedImages = [];
            updateImagePreview();
            
            // Reset progress
            document.querySelectorAll('.progress-step').forEach((step, index) => {
                step.classList.remove('active', 'completed');
                if (index === 0) step.classList.add('active');
            });
            
            document.querySelectorAll('.form-step').forEach((step, index) => {
                step.classList.remove('active');
                if (index === 0) step.classList.add('active');
            });
            
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Publish Ad';
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 2000);
    });
}

// Make functions globally accessible
window.nextStep = nextStep;
window.prevStep = prevStep;
window.removeImage = removeImage;
