// ====================================
// Login Page JavaScript
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ====================================
    // DOM Elements
    // ====================================
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const passwordToggle = document.getElementById('passwordToggle');
    const toggleIcon = document.getElementById('toggleIcon');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    const googleLoginBtn = document.getElementById('googleLogin');
    const appleLoginBtn = document.getElementById('appleLogin');
    const rememberMeCheckbox = document.getElementById('rememberMe');

    // ====================================
    // Password Toggle Functionality
    // ====================================
    passwordToggle.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle icon
        if (type === 'text') {
            toggleIcon.classList.remove('ph-eye');
            toggleIcon.classList.add('ph-eye-slash');
        } else {
            toggleIcon.classList.remove('ph-eye-slash');
            toggleIcon.classList.add('ph-eye');
        }
    });

    // ====================================
    // Email Validation
    // ====================================
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // ====================================
    // Password Validation
    // ====================================
    function validatePassword(password) {
        // Require at least 6 characters
        return password.length >= 6;
    }

    // ====================================
    // Clear Error Messages
    // ====================================
    function clearErrors() {
        emailError.textContent = '';
        passwordError.textContent = '';
        emailInput.classList.remove('error');
        passwordInput.classList.remove('error');
        successMessage.classList.remove('show');
        errorMessage.classList.remove('show');
    }

    // ====================================
    // Real-time Validation on Input
    // ====================================
    emailInput.addEventListener('blur', function() {
        if (emailInput.value.trim() === '') {
            return;
        }
        
        if (!validateEmail(emailInput.value)) {
            emailError.textContent = 'Please enter a valid email address';
            emailInput.classList.add('error');
        } else {
            emailError.textContent = '';
            emailInput.classList.remove('error');
        }
    });

    emailInput.addEventListener('input', function() {
        if (emailInput.classList.contains('error')) {
            if (validateEmail(emailInput.value)) {
                emailError.textContent = '';
                emailInput.classList.remove('error');
            }
        }
    });

    passwordInput.addEventListener('blur', function() {
        if (passwordInput.value.trim() === '') {
            return;
        }
        
        if (!validatePassword(passwordInput.value)) {
            passwordError.textContent = 'Password must be at least 6 characters';
            passwordInput.classList.add('error');
        } else {
            passwordError.textContent = '';
            passwordInput.classList.remove('error');
        }
    });

    passwordInput.addEventListener('input', function() {
        if (passwordInput.classList.contains('error')) {
            if (validatePassword(passwordInput.value)) {
                passwordError.textContent = '';
                passwordInput.classList.remove('error');
            }
        }
    });

    // ====================================
    // Form Submission
    // ====================================
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        clearErrors();

        let isValid = true;

        // Validate Email
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Email is required';
            emailInput.classList.add('error');
            isValid = false;
        } else if (!validateEmail(emailInput.value)) {
            emailError.textContent = 'Please enter a valid email address';
            emailInput.classList.add('error');
            isValid = false;
        }

        // Validate Password
        if (passwordInput.value.trim() === '') {
            passwordError.textContent = 'Password is required';
            passwordInput.classList.add('error');
            isValid = false;
        } else if (!validatePassword(passwordInput.value)) {
            passwordError.textContent = 'Password must be at least 6 characters';
            passwordInput.classList.add('error');
            isValid = false;
        }

        // If validation passes
        if (isValid) {
            handleLogin();
        }
    });

    // ====================================
    // Handle Login (Demo)
    // ====================================
    function handleLogin() {
        // Show loading state (optional)
        const submitBtn = loginForm.querySelector('.btn-login');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Signing in...';
        submitBtn.disabled = true;

        // Simulate API call with setTimeout
        setTimeout(function() {
            // Demo: Check if email contains "test" to simulate successful login
            if (emailInput.value.toLowerCase().includes('test')) {
                // Success
                successMessage.classList.add('show');
                
                // Store remember me preference
                if (rememberMeCheckbox.checked) {
                    console.log('Remember me is checked - would store credentials securely');
                }

                // Redirect after 2 seconds
                setTimeout(function() {
                    window.location.href = 'index.html';
                }, 2000);
            } else {
                // Error
                errorText.textContent = 'Invalid credentials. Please try again.';
                errorMessage.classList.add('show');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        }, 1000);
    }

    // ====================================
    // Social Login Handlers
    // ====================================
    googleLoginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Google login clicked');
        
        // Simulate social login
        successMessage.classList.add('show');
        setTimeout(function() {
            window.location.href = 'index.html';
        }, 1500);
    });

    appleLoginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Apple login clicked');
        
        // Simulate social login
        successMessage.classList.add('show');
        setTimeout(function() {
            window.location.href = 'index.html';
        }, 1500);
    });

    // ====================================
    // Remember Me Functionality
    // ====================================
    rememberMeCheckbox.addEventListener('change', function() {
        if (this.checked) {
            console.log('Remember me enabled');
        } else {
            console.log('Remember me disabled');
        }
    });

    // ====================================
    // Add smooth focus animations
    // ====================================
    const formInputs = document.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.01)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
});
