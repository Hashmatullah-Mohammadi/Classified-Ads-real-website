// ====================================
// REGISTER PAGE FUNCTIONALITY
// ====================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Register page initialized');
    
    // Setup register form
    setupRegisterForm();
    
    // Setup password strength checker
    setupPasswordStrength();
});

// Setup Password Strength Checker
function setupPasswordStrength() {
    const passwordInput = document.getElementById('password');
    
    if (passwordInput) {
        passwordInput.addEventListener('input', (e) => {
            const password = e.target.value;
            const strength = checkPasswordStrength(password);
            updatePasswordStrength(strength);
        });
    }
}

// Check Password Strength
function checkPasswordStrength(password) {
    if (password.length === 0) return '';
    if (password.length < 6) return 'weak';
    
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    const strengthScore = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
    
    if (strengthScore >= 3 && password.length >= 10) {
        return 'strong';
    } else if (strengthScore >= 2) {
        return 'medium';
    } else {
        return 'weak';
    }
}

// Update Password Strength Display
function updatePasswordStrength(strength) {
    const strengthMeter = document.getElementById('passwordStrength');
    if (!strengthMeter) return;
    
    const bar = strengthMeter.querySelector('.strength-bar');
    const text = strengthMeter.querySelector('.strength-text');
    
    // Reset classes
    bar.className = 'strength-bar';
    
    if (strength === 'weak') {
        bar.classList.add('weak');
        text.textContent = 'Weak password - Add uppercase, numbers, or symbols';
        text.style.color = '#ef4444';
    } else if (strength === 'medium') {
        bar.classList.add('medium');
        text.textContent = 'Medium strength - Good, but could be stronger';
        text.style.color = '#f59e0b';
    } else if (strength === 'strong') {
        bar.classList.add('strong');
        text.textContent = 'Strong password - Excellent!';
        text.style.color = '#10b981';
    } else {
        text.textContent = '';
    }
}

// Setup Register Form
function setupRegisterForm() {
    const form = document.getElementById('registerForm');
    
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Get form data
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;
        
        // Validate
        let hasError = false;
        
        // First Name
        if (!firstName) {
            showError('firstNameError', 'First name is required');
            hasError = true;
        } else if (firstName.length < 2) {
            showError('firstNameError', 'First name must be at least 2 characters');
            hasError = true;
        }
        
        // Last Name
        if (!lastName) {
            showError('lastNameError', 'Last name is required');
            hasError = true;
        } else if (lastName.length < 2) {
            showError('lastNameError', 'Last name must be at least 2 characters');
            hasError = true;
        }
        
        // Email
        if (!email) {
            showError('emailError', 'Email is required');
            hasError = true;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'Please enter a valid email');
            hasError = true;
        }
        
        // Phone
        if (!phone) {
            showError('phoneError', 'Phone number is required');
            hasError = true;
        } else if (phone.length < 10) {
            showError('phoneError', 'Please enter a valid phone number');
            hasError = true;
        }
        
        // Password
        if (!password) {
            showError('passwordError', 'Password is required');
            hasError = true;
        } else if (password.length < 6) {
            showError('passwordError', 'Password must be at least 6 characters');
            hasError = true;
        }
        
        // Confirm Password
        if (!confirmPassword) {
            showError('confirmPasswordError', 'Please confirm your password');
            hasError = true;
        } else if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Passwords do not match');
            hasError = true;
        }
        
        // Terms Agreement
        if (!agreeTerms) {
            showError('termsError', 'You must agree to the terms and conditions');
            hasError = true;
        }
        
        if (hasError) return;
        
        // Show loading state
        const registerBtn = document.getElementById('registerBtn');
        const originalText = registerBtn.innerHTML;
        registerBtn.classList.add('loading');
        registerBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
        registerBtn.disabled = true;
        
        // Simulate API call
        try {
            await simulateRegister({ firstName, lastName, email, phone, password });
            
            // Show success
            showAlert('success', 'Account created successfully! Redirecting to login...');
            
            // Redirect to login page
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
            
        } catch (error) {
            showAlert('error', error.message);
            registerBtn.classList.remove('loading');
            registerBtn.innerHTML = originalText;
            registerBtn.disabled = false;
        }
    });
}

// Simulate Register API
function simulateRegister(userData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Demo: accept any valid data
            if (userData.email && userData.password.length >= 6) {
                resolve({
                    success: true,
                    user: {
                        firstName: userData.firstName,
                        lastName: userData.lastName,
                        email: userData.email
                    }
                });
            } else {
                reject(new Error('Registration failed. Please try again.'));
            }
        }, 2000);
    });
}

// Show Error
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Clear All Errors
function clearErrors() {
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });
    
    const alertMessage = document.getElementById('alertMessage');
    if (alertMessage) {
        alertMessage.classList.remove('show');
    }
}

// Show Alert
function showAlert(type, message) {
    const alertMessage = document.getElementById('alertMessage');
    const alertText = document.getElementById('alertText');
    
    if (!alertMessage || !alertText) return;
    
    alertText.textContent = message;
    
    if (type === 'success') {
        alertMessage.style.background = '#d4edda';
        alertMessage.style.borderColor = '#c3e6cb';
        alertMessage.style.color = '#155724';
    } else {
        alertMessage.style.background = '#fee';
        alertMessage.style.borderColor = '#fcc';
        alertMessage.style.color = '#c00';
    }
    
    alertMessage.classList.add('show');
}

// Validate Email
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
