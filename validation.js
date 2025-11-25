// Simple form validation for PesaFlex
console.log("PesaFlex auth.js loaded!");

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    console.log("Page loaded, setting up forms...");
    
    // Handle Signup Form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Stop form from submitting normally
            
            if (validateSignupForm()) {
                // Show loading message
                const submitBtn = document.querySelector('button[type="submit"]');
                submitBtn.textContent = 'Creating Account...';
                submitBtn.disabled = true;
                
                // Simulate account creation (wait 2 seconds)
                setTimeout(function() {
                    alert('Account created successfully! Redirecting to dashboard...');
                    window.location.href = 'home.html';
                }, 2000);
            }
        });
    }
    
    // Handle Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            if (validateLoginForm()) {
                // Show loading message
                const submitBtn = document.querySelector('button[type="submit"]');
                submitBtn.textContent = 'Signing In...';
                submitBtn.disabled = true;
                
                // Simulate login process
                setTimeout(function() {
                    alert('Login successful! Welcome back!');
                    window.location.href = 'home.html';
                }, 2000);
            }
        });
    }
    
    // Handle Logout Button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                alert('Logged out successfully!');
                window.location.href = 'index.html';
            }
        });
    }
});

// Validate Signup Form
function validateSignupForm() {
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const gender = document.getElementById('gender').value;
    
    let isValid = true;
    
    // Check First Name
    if (firstName === '') {
        showError('firstNameError', 'First name is required');
        isValid = false;
    } else if (firstName.length < 2) {
        showError('firstNameError', 'First name must be at least 2 characters');
        isValid = false;
    } else {
        hideError('firstNameError');
    }
    
    // Check Last Name
    if (lastName === '') {
        showError('lastNameError', 'Last name is required');
        isValid = false;
    } else if (lastName.length < 2) {
        showError('lastNameError', 'Last name must be at least 2 characters');
        isValid = false;
    } else {
        hideError('lastNameError');
    }
    
    // Check Email
    if (email === '') {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    } else {
        hideError('emailError');
    }
    
    // Check Password
    if (password === '') {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError('passwordError', 'Password must be at least 6 characters');
        isValid = false;
    } else {
        hideError('passwordError');
    }
    
    // Check Gender
    if (gender === '') {
        showError('genderError', 'Please select your gender');
        isValid = false;
    } else {
        hideError('genderError');
    }
    
    return isValid;
}

// Validate Login Form
function validateLoginForm() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    let isValid = true;
    
    // Check Email
    if (email === '') {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    } else {
        hideError('emailError');
    }
    
    // Check Password
    if (password === '') {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else {
        hideError('passwordError');
    }
    
    return isValid;
}

// Check if email is valid
function isValidEmail(email) {
    // Simple email check - just looks for @ and .
    return email.includes('@') && email.includes('.');
}

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Hide error message
function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

// Simple real-time validation for signup form
document.addEventListener('DOMContentLoaded', function() {
    // Add real-time validation for email field
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.addEventListener('blur', function() {
            const email = this.value.trim();
            if (email !== '' && !isValidEmail(email)) {
                showError('emailError', 'Please enter a valid email address');
            } else {
                hideError('emailError');
            }
        });
    }
    
    // Add real-time validation for password field
    const passwordField = document.getElementById('password');
    if (passwordField) {
        passwordField.addEventListener('blur', function() {
            const password = this.value;
            if (password !== '' && password.length < 6) {
                showError('passwordError', 'Password must be at least 6 characters');
            } else {
                hideError('passwordError');
            }
        });
    }
});