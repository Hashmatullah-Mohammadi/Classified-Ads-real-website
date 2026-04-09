// ====================================
// AUTH PAGES (LOGIN/REGISTER) FUNCTIONALITY
// ====================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Auth page initialized');
    
    // Setup login form
    setupLoginForm();
});

// Toggle Password Visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling.nextElementSibling?.querySelector('i') || 
                 input.parentElement.querySelector('.toggle-password i');
    
    if (input.type === 'password') {
        input.type = 'text';
        if (icon) {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    } else {
        input.type = 'password';
        if (icon) {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }
}

// Setup Login Form
function setupLoginForm() {
    const form = document.getElementById('loginForm');
    
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Get form data
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('rememberMe').checked;
        
        // Validate
        let hasError = false;
        
        if (!email) {
            showError('emailError', 'Email is required');
            hasError = true;
        } else if (!isValidEmail(email)) {
            showError('emailError', 'Please enter a valid email');
            hasError = true;
        }
        
        if (!password) {
            showError('passwordError', 'Password is required');
            hasError = true;
        } else if (password.length < 6) {
            showError('passwordError', 'Password must be at least 6 characters');
            hasError = true;
        }
        
        if (hasError) return;
        
        // Show loading state
        const loginBtn = document.getElementById('loginBtn');
        const originalText = loginBtn.innerHTML;
        loginBtn.classList.add('loading');
        loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
        loginBtn.disabled = true;
        
        // Simulate API call
        try {
            await simulateLogin(email, password);
            
            // Show success
            showAlert('success', 'Login successful! Redirecting...');
            
            // Redirect to profile page
            setTimeout(() => {
                window.location.href = 'profile.html';
            }, 1500);
            
        } catch (error) {
            showAlert('error', error.message);
            loginBtn.classList.remove('loading');
            loginBtn.innerHTML = originalText;
            loginBtn.disabled = false;
        }
    });
}

// Simulate Login API
function simulateLogin(email, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Demo: accept any valid email/password
            if (email && password.length >= 6) {
                resolve({
                    success: true,
                    user: {
                        email: email,
                        name: email.split('@')[0]
                    }
                });
            } else {
                reject(new Error('Invalid email or password'));
            }
        }, 1500);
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

// Make functions globally accessible
window.togglePassword = togglePassword;
