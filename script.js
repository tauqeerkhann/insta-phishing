/**
 * Instagram Login Page Interactions
 * FOR EDUCATIONAL PURPOSES ONLY
 * 
 * This script creates realistic Instagram login interactions
 * including URL spoofing, form validation, and security indicators
 */

// ============================================
// CONFIGURATION CONSTANTS
// ============================================

const CONFIG = {
    // Instagram URLs
    INSTAGRAM_LOGIN_URL: 'https://instagram.com/accounts/login',
    INSTAGRAM_HOME_URL: 'https://instagram.com/',
    FAKE_DOMAIN: 'instagram.com',
    
    // Page titles for rotation
    PAGE_TITLES: [
        'Login • Instagram',
        'Instagram • Log in',
        'Log in to Instagram'
    ],
    
    // Loading messages
    LOADING_MESSAGES: [
        'Checking credentials...',
        'Verifying security...',
        'Connecting to servers...',
        'Loading your profile...',
        'Setting up session...',
        'Almost done...'
    ],
    
    // Password strength messages
    PASSWORD_STRENGTH: {
        weak: { text: 'Weak', color: '#ed4956', width: '25%' },
        medium: { text: 'Medium', color: '#f59e0b', width: '50%' },
        strong: { text: 'Strong', color: '#1c7c16', width: '75%' },
        veryStrong: { text: 'Very strong', color: '#1c7c16', width: '100%' }
    },
    
    // Network simulation
    NETWORK_SPEEDS: ['4G', '5G', 'Wi-Fi'],
    NETWORK_DELAY: 1500, // ms
    PROCESSING_DELAY: 3000, // ms
    
    // Session simulation
    SESSION_TIMEOUT: 1800000, // 30 minutes
    AUTO_SAVE_INTERVAL: 30000 // 30 seconds
};

// ============================================
// DOM ELEMENTS
// ============================================

let elements = {
    // Form elements
    loginForm: null,
    usernameInput: null,
    passwordInput: null,
    loginButton: null,
    showPasswordBtn: null,
    
    // UI elements
    loadingOverlay: null,
    loadingText: null,
    progressBar: null,
    fakeSSLBadge: null,
    urlDisplay: null,
    
    // Password strength
    strengthMeter: null,
    strengthText: null,
    
    // Screen slides
    screenSlides: null,
    currentSlide: 0
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('%c⚠️ Instagram Security Simulation Loaded', 
        'color: #ed4956; font-size: 14px; font-weight: bold;');
    console.log('%cFOR EDUCATIONAL PURPOSES ONLY', 
        'color: #8e8e8e; font-size: 11px;');
    
    initializeElements();
    initializeForm();
    initializeSpoofing();
    initializeAnimations();
    initializeSession();
    
    // Set focus to password if username is pre-filled
    if (elements.usernameInput && elements.usernameInput.value.trim()) {
        elements.passwordInput.focus();
    }
});

/**
 * Initialize all DOM elements
 */
function initializeElements() {
    elements.loginForm = document.getElementById('loginForm');
    elements.usernameInput = document.getElementById('username');
    elements.passwordInput = document.getElementById('password');
    elements.loginButton = document.getElementById('loginButton');
    elements.showPasswordBtn = document.getElementById('showPassword');
    elements.loadingOverlay = document.getElementById('loadingOverlay');
    elements.loadingText = document.getElementById('loadingText');
    elements.progressBar = document.getElementById('progressBar');
    elements.strengthMeter = document.getElementById('strengthMeter');
    elements.strengthText = document.getElementById('strengthText');
    elements.screenSlides = document.querySelectorAll('.screen-slide');
    
    // Create fake SSL badge if it doesn't exist
    createFakeSSLBadge();
    
    // Create URL display if it doesn't exist
    createURLDisplay();
}

// ============================================
// URL SPOOFING & SECURITY INDICATORS
// ============================================

/**
 * Create fake SSL badge
 */
function createFakeSSLBadge() {
    if (document.getElementById('fakeSSL')) return;
    
    const sslBadge = document.createElement('div');
    sslBadge.id = 'fakeSSL';
    sslBadge.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12">
            <path fill="#ffffff" d="M14 7V6c0-2.2-1.8-4-4-4H6C3.8 2 2 3.8 2 6v1c0 2.2 1.8 4 4 4h4c2.2 0 4-1.8 4-4z"/>
            <path fill="#ffffff" d="M13 7c0 1.7-1.3 3-3 3H6c-1.7 0-3-1.3-3-3V6c0-1.7 1.3-3 3-3h4c1.7 0 3 1.3 3 3v1z"/>
            <path fill="#ffffff" d="M14 9v3c0 2.2-1.8 4-4 4H6c-2.2 0-4-1.8-4-4V9c0-2.2 1.8-4 4-4h4c2.2 0 4 1.8 4 4z"/>
            <path fill="#ffffff" d="M13 9c0 1.7-1.3 3-3 3H6c-1.7 0-3-1.3-3-3V8c0-1.7 1.3-3 3-3h4c1.7 0 3 1.3 3 3v1z"/>
        </svg>
        <span>Secure</span>
    `;
    
    // Apply styles
    Object.assign(sslBadge.style, {
        position: 'fixed',
        top: '0',
        right: '100px',
        background: '#1c7c16',
        color: 'white',
        padding: '4px 12px',
        borderRadius: '0 0 6px 6px',
        fontSize: '12px',
        fontWeight: '500',
        zIndex: '10000',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    });
    
    document.body.appendChild(sslBadge);
    elements.fakeSSLBadge = sslBadge;
}

/**
 * Create URL display
 */
function createURLDisplay() {
    if (document.getElementById('urlDisplay')) return;
    
    const urlDisplay = document.createElement('div');
    urlDisplay.id = 'urlDisplay';
    urlDisplay.textContent = CONFIG.INSTAGRAM_LOGIN_URL;
    
    // Apply styles
    Object.assign(urlDisplay.style, {
        position: 'fixed',
        top: '10px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(255, 255, 255, 0.95)',
        border: '1px solid #dbdbdb',
        borderRadius: '20px',
        padding: '6px 16px',
        fontSize: '12px',
        color: '#262626',
        zIndex: '9999',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        fontFamily: 'monospace',
        opacity: '0',
        transition: 'opacity 0.3s ease'
    });
    
    // Add lock icon
    const lockIcon = document.createElement('span');
    lockIcon.innerHTML = '🔒';
    lockIcon.style.fontSize = '10px';
    urlDisplay.prepend(lockIcon);
    
    document.body.appendChild(urlDisplay);
    elements.urlDisplay = urlDisplay;
    
    // Show URL on hover
    document.addEventListener('mousemove', function(e) {
        if (e.clientY < 50) { // Near top of screen
            urlDisplay.style.opacity = '1';
        } else {
            urlDisplay.style.opacity = '0';
        }
    });
}

/**
 * Initialize URL and history spoofing
 */
function initializeSpoofing() {
    // Spoof browser history
    window.history.replaceState(
        { page: 'instagram_login' },
        'Instagram Login',
        '/accounts/login'
    );
    
    // Update page title periodically
    let titleIndex = 0;
    setInterval(() => {
        document.title = CONFIG.PAGE_TITLES[titleIndex % CONFIG.PAGE_TITLES.length];
        titleIndex++;
    }, 3000);
    
    // Prevent right-click inspection
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        showTemporaryMessage('Instagram: Right-click is disabled for security', 'info');
        return false;
    });
    
    // Prevent F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
    document.addEventListener('keydown', function(e) {
        if (
            e.key === 'F12' ||
            (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
            (e.ctrlKey && e.key === 'U')
        ) {
            e.preventDefault();
            showTemporaryMessage('Instagram: Developer tools are restricted', 'warning');
            return false;
        }
    });
    
    // Simulate secure connection
    simulateSecureConnection();
}

/**
 * Simulate secure connection indicators
 */
function simulateSecureConnection() {
    // Add secure connection sound (muted)
    const connectionSound = new Audio();
    connectionSound.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==';
    connectionSound.volume = 0;
    
    // Simulate connection establishment
    setTimeout(() => {
        if (elements.fakeSSLBadge) {
            elements.fakeSSLBadge.style.background = '#1c7c16';
            elements.fakeSSLBadge.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12">
                    <path fill="#ffffff" d="M6.5 10.5L3 7l1.5-1.5L6.5 7.5l5-5L13 4l-6.5 6.5z"/>
                </svg>
                <span>Secure connection established</span>
            `;
            
            // Flash green briefly
            elements.fakeSSLBadge.style.transition = 'all 0.3s ease';
            setTimeout(() => {
                elements.fakeSSLBadge.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="12" height="12">
                        <path fill="#ffffff" d="M14 7V6c0-2.2-1.8-4-4-4H6C3.8 2 2 3.8 2 6v1c0 2.2 1.8 4 4 4h4c2.2 0 4-1.8 4-4z"/>
                        <path fill="#ffffff" d="M13 7c0 1.7-1.3 3-3 3H6c-1.7 0-3-1.3-3-3V6c0-1.7 1.3-3 3-3h4c1.7 0 3 1.3 3 3v1z"/>
                        <path fill="#ffffff" d="M14 9v3c0 2.2-1.8 4-4 4H6c-2.2 0-4-1.8-4-4V9c0-2.2 1.8-4 4-4h4c2.2 0 4 1.8 4 4z"/>
                        <path fill="#ffffff" d="M13 9c0 1.7-1.3 3-3 3H6c-1.7 0-3-1.3-3-3V8c0-1.7 1.3-3 3-3h4c1.7 0 3 1.3 3 3v1z"/>
                    </svg>
                    <span>Secure</span>
                `;
            }, 1000);
        }
    }, 1000);
}

// ============================================
// FORM HANDLING & VALIDATION
// ============================================

/**
 * Initialize form event listeners
 */
function initializeForm() {
    if (!elements.loginForm) return;
    
    // Form submission
    elements.loginForm.addEventListener('submit', handleFormSubmit);
    
    // Password visibility toggle
    if (elements.showPasswordBtn && elements.passwordInput) {
        elements.showPasswordBtn.addEventListener('click', togglePasswordVisibility);
    }
    
    // Real-time password strength check
    if (elements.passwordInput) {
        elements.passwordInput.addEventListener('input', checkPasswordStrength);
        elements.passwordInput.addEventListener('focus', showPasswordTips);
        elements.passwordInput.addEventListener('blur', hidePasswordTips);
    }
    
    // Username validation
    if (elements.usernameInput) {
        elements.usernameInput.addEventListener('blur', validateUsername);
        elements.usernameInput.addEventListener('input', clearUsernameError);
    }
    
    // Auto-save form data (simulated)
    setInterval(saveFormData, CONFIG.AUTO_SAVE_INTERVAL);
}

/**
 * Handle form submission
 */
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // Show loading state
    showLoadingState();
    
    // Disable form
    disableForm();
    
    // Simulate network request
    simulateNetworkRequest()
        .then(() => {
            // Form is actually submitted via normal POST
            // This just simulates the client-side part
            elements.loginForm.submit();
        })
        .catch(error => {
            console.error('Simulated network error:', error);
            showFormError('Network error. Please try again.');
            enableForm();
        });
}

/**
 * Validate entire form
 */
function validateForm() {
    const username = elements.usernameInput.value.trim();
    const password = elements.passwordInput.value;
    
    let isValid = true;
    
    // Validate username
    if (!username) {
        showInputError(elements.usernameInput, 'Please enter a username, email or phone number.');
        isValid = false;
    } else if (!isValidUsername(username)) {
        showInputError(elements.usernameInput, 'Please enter a valid username, email or phone number.');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showInputError(elements.passwordInput, 'Please enter your password.');
        isValid = false;
    } else if (password.length < 6) {
        showInputError(elements.passwordInput, 'Password must be at least 6 characters.');
        isValid = false;
    }
    
    return isValid;
}

/**
 * Validate username format
 */
function isValidUsername(username) {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Phone validation (simple)
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    
    // Username validation (Instagram rules)
    const usernameRegex = /^[a-zA-Z0-9._]{1,30}$/;
    
    return emailRegex.test(username) || 
           phoneRegex.test(username.replace(/\D/g, '')) || 
           usernameRegex.test(username);
}

/**
 * Validate username on blur
 */
function validateUsername() {
    const username = elements.usernameInput.value.trim();
    
    if (!username) {
        showInputError(elements.usernameInput, 'Username is required.');
        return false;
    }
    
    if (!isValidUsername(username)) {
        showInputError(elements.usernameInput, 'Please enter a valid username, email or phone number.');
        return false;
    }
    
    clearInputError(elements.usernameInput);
    return true;
}

/**
 * Clear username error on input
 */
function clearUsernameError() {
    clearInputError(elements.usernameInput);
}

// ============================================
// PASSWORD STRENGTH & VISIBILITY
// ============================================

/**
 * Toggle password visibility
 */
function togglePasswordVisibility() {
    if (!elements.passwordInput || !elements.showPasswordBtn) return;
    
    const isPassword = elements.passwordInput.type === 'password';
    
    elements.passwordInput.type = isPassword ? 'text' : 'password';
    elements.showPasswordBtn.textContent = isPassword ? 'Hide' : 'Show';
    
    // Add animation
    elements.showPasswordBtn.style.transform = 'scale(1.1)';
    setTimeout(() => {
        elements.showPasswordBtn.style.transform = 'scale(1)';
    }, 150);
}

/**
 * Check password strength in real-time
 */
function checkPasswordStrength() {
    if (!elements.passwordInput || !elements.strengthMeter || !elements.strengthText) return;
    
    const password = elements.passwordInput.value;
    let strength = calculatePasswordStrength(password);
    
    // Update strength meter
    elements.strengthMeter.style.width = strength.width;
    elements.strengthMeter.style.backgroundColor = strength.color;
    
    // Update strength text
    elements.strengthText.textContent = strength.text;
    elements.strengthText.style.color = strength.color;
    
    // Show/hide meter
    if (password.length === 0) {
        elements.strengthMeter.style.opacity = '0';
        elements.strengthText.style.opacity = '0';
    } else {
        elements.strengthMeter.style.opacity = '1';
        elements.strengthText.style.opacity = '1';
    }
}

/**
 * Calculate password strength
 */
function calculatePasswordStrength(password) {
    if (password.length === 0) {
        return CONFIG.PASSWORD_STRENGTH.weak;
    }
    
    let score = 0;
    
    // Length score
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    
    // Complexity score
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^a-zA-Z0-9]/.test(password)) score += 1;
    
    // Determine strength
    if (score <= 2) return CONFIG.PASSWORD_STRENGTH.weak;
    if (score <= 4) return CONFIG.PASSWORD_STRENGTH.medium;
    if (score <= 6) return CONFIG.PASSWORD_STRENGTH.strong;
    return CONFIG.PASSWORD_STRENGTH.veryStrong;
}

/**
 * Show password tips on focus
 */
function showPasswordTips() {
    if (!elements.passwordInput) return;
    
    const tipElement = document.getElementById('passwordTips') || createPasswordTips();
    tipElement.style.display = 'block';
    
    // Position near password field
    const rect = elements.passwordInput.getBoundingClientRect();
    tipElement.style.top = (rect.bottom + 10) + 'px';
    tipElement.style.left = rect.left + 'px';
}

/**
 * Create password tips element
 */
function createPasswordTips() {
    const tipElement = document.createElement('div');
    tipElement.id = 'passwordTips';
    tipElement.innerHTML = `
        <div style="padding: 10px; background: #fff; border: 1px solid #dbdbdb; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); font-size: 12px; max-width: 250px;">
            <strong>Password tips:</strong>
            <ul style="margin: 5px 0 0 15px; padding: 0;">
                <li>Use at least 6 characters</li>
                <li>Mix letters and numbers</li>
                <li>Add special characters</li>
                <li>Avoid common passwords</li>
            </ul>
        </div>
    `;
    
    Object.assign(tipElement.style, {
        position: 'absolute',
        display: 'none',
        zIndex: '1000'
    });
    
    document.body.appendChild(tipElement);
    return tipElement;
}

/**
 * Hide password tips
 */
function hidePasswordTips() {
    const tipElement = document.getElementById('passwordTips');
    if (tipElement) {
        setTimeout(() => {
            tipElement.style.display = 'none';
        }, 300);
    }
}

// ============================================
// LOADING STATES & ANIMATIONS
// ============================================

/**
 * Show loading state
 */
function showLoadingState() {
    if (!elements.loadingOverlay) return;
    
    // Show overlay
    elements.loadingOverlay.classList.add('active');
    
    // Update loading messages
    let messageIndex = 0;
    const messageInterval = setInterval(() => {
        if (elements.loadingText && messageIndex < CONFIG.LOADING_MESSAGES.length) {
            elements.loadingText.textContent = CONFIG.LOADING_MESSAGES[messageIndex];
            messageIndex++;
        }
    }, 500);
    
    // Update progress bar
    if (elements.progressBar) {
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 10;
            elements.progressBar.style.width = progress + '%';
            
            if (progress >= 100) {
                clearInterval(progressInterval);
            }
        }, 200);
    }
    
    // Simulate network activity
    simulateNetworkActivity();
}

/**
 * Disable form during submission
 */
function disableForm() {
    if (elements.loginButton) {
        elements.loginButton.disabled = true;
        elements.loginButton.innerHTML = '<span>Logging in...</span>';
    }
    
    if (elements.usernameInput) elements.usernameInput.disabled = true;
    if (elements.passwordInput) elements.passwordInput.disabled = true;
    if (elements.showPasswordBtn) elements.showPasswordBtn.disabled = true;
}

/**
 * Enable form after submission
 */
function enableForm() {
    if (elements.loginButton) {
        elements.loginButton.disabled = false;
        elements.loginButton.innerHTML = '<span>Log In</span>';
    }
    
    if (elements.usernameInput) elements.usernameInput.disabled = false;
    if (elements.passwordInput) elements.passwordInput.disabled = false;
    if (elements.showPasswordBtn) elements.showPasswordBtn.disabled = false;
    
    // Hide loading overlay
    if (elements.loadingOverlay) {
        elements.loadingOverlay.classList.remove('active');
    }
}

/**
 * Simulate network request
 */
async function simulateNetworkRequest() {
    return new Promise((resolve, reject) => {
        // Random success/failure for realism
        const successRate = 0.95; // 95% success rate
        
        setTimeout(() => {
            if (Math.random() < successRate) {
                resolve();
            } else {
                reject(new Error('Simulated network error'));
            }
        }, CONFIG.PROCESSING_DELAY);
    });
}

/**
 * Simulate network activity
 */
function simulateNetworkActivity() {
    // Simulate network speed display
    const networkSpeed = CONFIG.NETWORK_SPEEDS[Math.floor(Math.random() * CONFIG.NETWORK_SPEEDS.length)];
    const networkElement = document.getElementById('networkSpeed') || createNetworkDisplay();
    
    networkElement.textContent = `${networkSpeed} • ${Math.floor(Math.random() * 50) + 10} Mbps`;
    
    // Simulate packet loss
    setTimeout(() => {
        if (Math.random() < 0.1) { // 10% chance
            networkElement.textContent = `${networkSpeed} • Reconnecting...`;
            setTimeout(() => {
                networkElement.textContent = `${networkSpeed} • ${Math.floor(Math.random() * 50) + 10} Mbps`;
            }, 1000);
        }
    }, 1500);
}

/**
 * Create network display
 */
function createNetworkDisplay() {
    const networkElement = document.createElement('div');
    networkElement.id = 'networkSpeed';
    
    Object.assign(networkElement.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: '6px 12px',
        borderRadius: '4px',
        fontSize: '11px',
        fontFamily: 'monospace',
        zIndex: '9998'
    });
    
    document.body.appendChild(networkElement);
    return networkElement;
}

// ============================================
// ANIMATIONS & VISUAL EFFECTS
// ============================================

/**
 * Initialize animations
 */
function initializeAnimations() {
    // Screen slideshow
    if (elements.screenSlides && elements.screenSlides.length > 0) {
        startScreenSlideshow();
    }
    
    // Form entrance animation
    animateFormEntrance();
    
    // Subtle background animation
    createBackgroundAnimation();
}

/**
 * Start screen slideshow
 */
function startScreenSlideshow() {
    if (!elements.screenSlides || elements.screenSlides.length === 0) return;
    
    // Show first slide
    elements.screenSlides[0].classList.add('active');
    
    // Rotate slides
    setInterval(() => {
        elements.screenSlides[elements.currentSlide].classList.remove('active');
        elements.currentSlide = (elements.currentSlide + 1) % elements.screenSlides.length;
        elements.screenSlides[elements.currentSlide].classList.add('active');
    }, 4000);
}

/**
 * Animate form entrance
 */
function animateFormEntrance() {
    const formContainer = document.querySelector('.login-container');
    if (formContainer) {
        formContainer.style.opacity = '0';
        formContainer.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            formContainer.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            formContainer.style.opacity = '1';
            formContainer.style.transform = 'translateY(0)';
        }, 100);
    }
}

/**
 * Create background animation
 */
function createBackgroundAnimation() {
    // Add subtle Instagram gradient animation to background
    const style = document.createElement('style');
    style.textContent = `
        @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        
        body::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(-45deg, #fdf497, #fd5949, #d6249f, #285AEB);
            background-size: 400% 400%;
            animation: gradientShift 20s ease infinite;
            opacity: 0.03;
            z-index: -1;
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// SESSION MANAGEMENT
// ============================================

/**
 * Initialize session tracking
 */
function initializeSession() {
    // Generate session ID if not exists
    if (!sessionStorage.getItem('instagram_session_id')) {
        sessionStorage.setItem('instagram_session_id', generateSessionId());
    }
    
    // Track session start time
    if (!sessionStorage.getItem('session_start_time')) {
        sessionStorage.setItem('session_start_time', Date.now().toString());
    }
    
    // Track page views
    let pageViews = parseInt(sessionStorage.getItem('page_views') || '0');
    pageViews++;
    sessionStorage.setItem('page_views', pageViews.toString());
    
    // Set session timeout
    setTimeout(() => {
        showTemporaryMessage('Your session will expire soon. Please log in again.', 'warning');
    }, CONFIG.SESSION_TIMEOUT - 60000); // Warn 1 minute before
    
    setTimeout(() => {
        sessionStorage.clear();
        showTemporaryMessage('Session expired. Please refresh the page.', 'error');
    }, CONFIG.SESSION_TIMEOUT);
}

/**
 * Generate session ID
 */
function generateSessionId() {
    return 'instagram_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * Save form data to session (simulated)
 */
function saveFormData() {
    if (elements.usernameInput && elements.passwordInput) {
        const formData = {
            username: elements.usernameInput.value,
            timestamp: Date.now()
        };
        sessionStorage.setItem('auto_saved_form', JSON.stringify(formData));
    }
}

// ============================================
// ERROR HANDLING & MESSAGES
// ============================================

/**
 * Show input error
 */
function showInputError(inputElement, message) {
    // Add error class
    inputElement.classList.add('input-error');
    
    // Create or update error message
    let errorElement = inputElement.nextElementSibling;
    if (!errorElement || !errorElement.classList.contains('error-message')) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        inputElement.parentNode.insertBefore(errorElement, inputElement.nextSibling);
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    
    // Shake animation
    inputElement.style.animation = 'none';
    setTimeout(() => {
        inputElement.style.animation = 'shake 0.5s ease';
    }, 10);
}

/**
 * Clear input error
 */
function clearInputError(inputElement) {
    inputElement.classList.remove('input-error');
    
    const errorElement = inputElement.nextElementSibling;
    if (errorElement && errorElement.classList.contains('error-message')) {
        errorElement.style.display = 'none';
    }
}

/**
 * Show form error
 */
function showFormError(message) {
    // Create error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error-notification';
    errorDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #ed4956;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(237, 73, 86, 0.3);
            z-index: 10001;
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 14px;
        ">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
            ${message}
        </div>
    `;
    
    document.body.appendChild(errorDiv);
    
    // Remove after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

/**
 * Show temporary message
 */
function showTemporaryMessage(message, type = 'info') {
    const colors = {
        info: '#0095f6',
        warning: '#f59e0b',
        error: '#ed4956',
        success: '#1c7c16'
    };
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'temporary-message';
    
    Object.assign(messageDiv.style, {
        position: 'fixed',
        bottom: '60px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: colors[type],
        color: 'white',
        padding: '10px 20px',
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: '500',
        zIndex: '10001',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        whiteSpace: 'nowrap',
        opacity: '0',
        transition: 'opacity 0.3s ease'
    });
    
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    // Fade in
    setTimeout(() => {
        messageDiv.style.opacity = '1';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        messageDiv.style.opacity = '0';
        setTimeout(() => {
            messageDiv.remove();
        }, 300);
    }, 3000);
}

// ============================================
// SECURITY SIMULATION
// ============================================

/**
 * Simulate security checks
 */
function simulateSecurityChecks() {
    // Simulate malware scan
    setTimeout(() => {
        if (Math.random() < 0.7) { // 70% chance
            console.log('%c✅ Security scan: No threats detected', 'color: #1c7c16');
        } else {
            console.log('%c⚠️ Security scan: Suspicious activity detected', 'color: #f59e0b');
        }
    }, 2000);
    
    // Simulate bot detection
    setTimeout(() => {
        console.log('%c🤖 Bot detection: Human activity confirmed', 'color: #0095f6');
    }, 3500);
    
    // Simulate location verification
    setTimeout(() => {
        const locations = ['New York, US', 'London, UK', 'Tokyo, JP', 'Sydney, AU'];
        const location = locations[Math.floor(Math.random() * locations.length)];
        console.log(`%c📍 Location: ${location}`, 'color: #8e8e8e');
    }, 4500);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Add shake animation CSS
 */
function addShakeAnimation() {
    if (document.getElementById('shake-animation')) return;
    
    const style = document.createElement('style');
    style.id = 'shake-animation';
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        .input-error {
            border-color: #ed4956 !important;
            animation: shake 0.5s ease;
        }
        
        .error-message {
            color: #ed4956;
            font-size: 12px;
            margin-top: 4px;
            text-align: left;
            display: none;
        }
        
        .error-message.show {
            display: block;
        }
    `;
    document.head.appendChild(style);
}

// Initialize animations
addShakeAnimation();

// ============================================
// EVENT LISTENERS FOR REALISM
// ============================================

// Simulate typing sounds (muted)
document.addEventListener('keydown', function(e) {
    if (e.target.tagName === 'INPUT' && e.key.length === 1) {
        // Simulate keypress sound (muted)
        const keySound = new Audio();
        keySound.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==';
        keySound.volume = 0;
        keySound.play().catch(() => {});
    }
});

// Simulate network status changes
window.addEventListener('online', function() {
    showTemporaryMessage('Back online', 'success');
});

window.addEventListener('offline', function() {
    showTemporaryMessage('Connection lost. Attempting to reconnect...', 'warning');
});

// Simulate page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('%c👁️ Tab hidden - simulating background activity', 'color: #8e8e8e');
    } else {
        console.log('%c👁️ Tab active - resuming normal operation', 'color: #1c7c16');
    }
});

// ============================================
// INITIAL SECURITY SIMULATION
// ============================================

// Start security simulation after page loads
setTimeout(simulateSecurityChecks, 1000);

// Log initialization
console.log('%c🔒 Instagram Security Simulation Initialized', 
    'color: #0095f6; font-size: 12px; font-weight: bold;');
console.log('%cThis is an educational demonstration only', 
    'color: #8e8e8e; font-size: 10px;');

// Export for debugging (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CONFIG,
        elements,
        validateForm,
        checkPasswordStrength,
        simulateNetworkRequest
    };
}