// Admin Authentication System - Secure Password Protection

// IMPORTANT: Change this password! This is a SHA-256 hash
// To generate a new hash: 
// 1. Go to https://www.sha256online.com/
// 2. Type your new password
// 3. Copy the hash and paste it below
const ADMIN_PASSWORD_HASH = '60cc2ea893627a541ee8508bf43b28cf85c696beed1e36e725fc587a14c9984f'; // Your secure password hash

// Get current password hash (supports dynamic updates)
function getCurrentPasswordHash() {
    return localStorage.getItem('admin_password_hash') || ADMIN_PASSWORD_HASH;
}

// Session settings
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes
const SESSION_KEY = 'gitonga_admin_session';
const SESSION_TOKEN_KEY = 'gitonga_admin_token';

// Track failed login attempts for rate limiting
let failedAttempts = 0;
const MAX_ATTEMPTS = 5;
const LOCKOUT_TIME = 5 * 60 * 1000; // 5 minutes
let lockoutTime = 0;

// Hash password using SHA-256 (make it globally available)
window.hashPassword = async function(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

// Hash password using SHA-256
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

// Generate a random session token
function generateSessionToken() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Check if user is currently logged in
function isLoggedIn() {
    const session = localStorage.getItem(SESSION_KEY);
    const token = localStorage.getItem(SESSION_TOKEN_KEY);
    
    if (!session || !token) {
        return false;
    }
    
    try {
        const sessionData = JSON.parse(session);
        
        // Check if session has expired
        if (Date.now() - sessionData.loginTime > SESSION_TIMEOUT) {
            logout();
            return false;
        }
        
        // Verify token matches
        if (sessionData.token !== token) {
            logout();
            return false;
        }
        
        return true;
    } catch (error) {
        console.error('Error checking session:', error);
        logout();
        return false;
    }
}

// Create a new session
function createSession(token) {
    const sessionData = {
        token: token,
        loginTime: Date.now(),
        userAgent: navigator.userAgent
    };
    
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
    localStorage.setItem(SESSION_TOKEN_KEY, token);
    
    // Set up auto-logout on inactivity
    setupInactivityLogout();
}

// Setup auto-logout on inactivity
function setupInactivityLogout() {
    if (window.inactivityTimeout) {
        clearTimeout(window.inactivityTimeout);
    }
    
    window.inactivityTimeout = setTimeout(() => {
        if (isLoggedIn()) {
            alert('Your session has expired due to inactivity. Please log in again.');
            logout();
        }
    }, SESSION_TIMEOUT);
    
    // Reset timer on user activity
    document.addEventListener('mousemove', resetInactivityTimer);
    document.addEventListener('keypress', resetInactivityTimer);
    document.addEventListener('click', resetInactivityTimer);
}

// Reset inactivity timer
let lastActivityTime = Date.now();
function resetInactivityTimer() {
    if (Date.now() - lastActivityTime > 10000) { // Only reset if last activity was more than 10 seconds ago
        lastActivityTime = Date.now();
        if (window.inactivityTimeout) {
            clearTimeout(window.inactivityTimeout);
        }
        setupInactivityLogout();
    }
}

// Handle login form submission
async function handleLogin(event) {
    event.preventDefault();
    
    // Check if locked out due to too many failed attempts
    if (failedAttempts >= MAX_ATTEMPTS && Date.now() - lockoutTime < LOCKOUT_TIME) {
        const remainingTime = Math.ceil((LOCKOUT_TIME - (Date.now() - lockoutTime)) / 1000);
        showLoginAlert(`Too many failed attempts. Try again in ${remainingTime} seconds.`, 'error');
        return;
    }
    
    const passwordInput = document.getElementById('admin-password');
    const password = passwordInput.value;
    
    if (!password) {
        showLoginAlert('Please enter a password', 'error');
        return;
    }
    
    try {
        // Show loading state
        const btn = event.target.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';
        btn.disabled = true;
        
        // Hash the entered password
        const enteredHash = await hashPassword(password);
        
        // Compare with stored hash (supports dynamic updates)
        if (enteredHash === getCurrentPasswordHash()) {
            // Correct password
            failedAttempts = 0;
            lockoutTime = 0;
            
            // Generate session token
            const token = generateSessionToken();
            createSession(token);
            
            showLoginAlert('Login successful! Redirecting...', 'success');
            
            // Hide login screen and show admin panel
            setTimeout(() => {
                document.getElementById('login-screen').style.display = 'none';
                document.getElementById('admin-content').style.display = 'block';
                
                // Reinitialize admin panel
                if (typeof adminPanel !== 'undefined') {
                    adminPanel.requests = adminPanel.loadRequests();
                    adminPanel.updateStats();
                    adminPanel.displayRequests();
                    adminPanel.updateRequestCount();
                    adminPanel.updateUndoneCount();
                }
            }, 1000);
        } else {
            // Wrong password
            failedAttempts++;
            
            if (failedAttempts >= MAX_ATTEMPTS) {
                lockoutTime = Date.now();
                showLoginAlert(`Too many failed attempts. Account locked for ${Math.ceil(LOCKOUT_TIME / 1000)} seconds.`, 'error');
            } else {
                const remaining = MAX_ATTEMPTS - failedAttempts;
                showLoginAlert(`Invalid password. ${remaining} attempts remaining.`, 'error');
            }
        }
    } catch (error) {
        console.error('Login error:', error);
        showLoginAlert('An error occurred. Please try again.', 'error');
    } finally {
        const btn = event.target.querySelector('button');
        btn.innerHTML = '<i class="fas fa-lock"></i> Access Admin Panel';
        btn.disabled = false;
    }
    
    // Clear password input
    passwordInput.value = '';
}

// Show login alert message
function showLoginAlert(message, type) {
    const alertBox = document.getElementById('login-alert');
    alertBox.textContent = message;
    alertBox.className = `login-alert ${type}`;
    alertBox.style.display = 'block';
    
    // Auto-hide success messages after 2 seconds
    if (type === 'success') {
        setTimeout(() => {
            alertBox.style.display = 'none';
        }, 2000);
    }
}

// Logout function
function logout() {
    // Show logout notification
    if (typeof showToast === 'function') {
        showToast('Logged Out', 'You have been successfully logged out', 'info');
    }
    
    setTimeout(() => {
        // Clear session data
        localStorage.removeItem(SESSION_KEY);
        localStorage.removeItem(SESSION_TOKEN_KEY);
        
        // Clear inactivity timer
        if (window.inactivityTimeout) {
            clearTimeout(window.inactivityTimeout);
        }
        
        // Remove activity listeners
        document.removeEventListener('mousemove', resetInactivityTimer);
        document.removeEventListener('keypress', resetInactivityTimer);
        document.removeEventListener('click', resetInactivityTimer);
        
        // Show login screen
        document.getElementById('admin-content').style.display = 'none';
        document.getElementById('login-screen').style.display = 'flex';
        document.getElementById('admin-password').value = '';
        
        // Reset failed attempts
        failedAttempts = 0;
        lockoutTime = 0;
        
        console.log('Logged out successfully');
    }, 1500);
}

// Initialize auth on page load
window.addEventListener('DOMContentLoaded', () => {
    if (isLoggedIn()) {
        // User is already logged in, show admin panel
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('admin-content').style.display = 'block';
        setupInactivityLogout();
    } else {
        // Show login screen
        document.getElementById('login-screen').style.display = 'flex';
        document.getElementById('admin-content').style.display = 'none';
    }
    
    // Focus password input
    const passwordInput = document.getElementById('admin-password');
    if (passwordInput) {
        passwordInput.focus();
    }
});

console.log('Admin authentication system loaded');
