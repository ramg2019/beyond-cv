// Authentication Guard - Beyond CV
// This script handles route protection and authentication checks

// Supabase Configuration (same as auth.js)
const SUPABASE_URL = 'https://ihqyjjbuqxrfjqneobfl.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlocXlqamJ1cXhyZmpxbmVvYmZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ3NzQ2MDMsImV4cCI6MjA3MDM1MDYwM30.zIio9UQ-gZQp1zHZBfBPxo1LWESOEcsGA0D9s6PJH3k';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Protected routes configuration
const PROTECTED_ROUTES = [
    'create-cv.html',
    'dashboard.html',
    'profile.html',
    'settings.html'
];

const PUBLIC_ROUTES = [
    'index.html',
    'auth.html',
    'about.html',
    'privacy.html',
    'terms.html'
];

// Current page detection
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

// Authentication state
let authState = {
    user: null,
    session: null,
    isAuthenticated: false,
    isLoading: true
};

// Initialize authentication guard
document.addEventListener('DOMContentLoaded', function() {
    initializeAuthGuard();
});

// Main authentication guard initialization
async function initializeAuthGuard() {
    try {
        // Show loading state for protected pages
        if (isProtectedRoute(currentPage)) {
            showPageLoading(true);
        }

        // Check current authentication status
        const { data: { user }, error } = await supabase.auth.getUser();
        
        if (error && error.message !== 'The user does not have an active session' && error.message !== 'Invalid JWT') {
            console.error('Auth error:', error);
        }

        // Update auth state
        authState.user = user;
        authState.isAuthenticated = !!user;
        authState.isLoading = false;

        // Handle route protection
        handleRouteProtection();

        // Setup auth state listener
        setupAuthStateListener();

        // Update UI based on auth state
        updateUIBasedOnAuth();

    } catch (error) {
        console.error('Auth guard initialization error:', error);
        authState.isLoading = false;
        handleRouteProtection();
    }
}

// Check if current route is protected
function isProtectedRoute(route) {
    return PROTECTED_ROUTES.includes(route);
}

// Check if current route is public
function isPublicRoute(route) {
    return PUBLIC_ROUTES.includes(route);
}

// Handle route protection logic
function handleRouteProtection() {
    const isProtected = isProtectedRoute(currentPage);
    const isAuthenticated = authState.isAuthenticated;

    if (isProtected && !isAuthenticated && !authState.isLoading) {
        // Redirect to auth page with return URL
        const returnUrl = encodeURIComponent(window.location.href);
        window.location.href = `auth.html?return_url=${returnUrl}`;
        return;
    }

    if (currentPage === 'auth.html' && isAuthenticated) {
        // User is already authenticated, redirect to CV creator or return URL
        const urlParams = new URLSearchParams(window.location.search);
        const returnUrl = urlParams.get('return_url');
        
        if (returnUrl) {
            window.location.href = decodeURIComponent(returnUrl);
        } else {
            window.location.href = 'create-cv.html';
        }
        return;
    }

    // Hide loading state
    if (isProtected) {
        showPageLoading(false);
    }

    // Initialize page-specific features
    initializePageFeatures();
}

// Setup authentication state listener
function setupAuthStateListener() {
    supabase.auth.onAuthStateChange(async (event, session) => {
        console.log('Auth state changed:', event, session?.user?.email);

        // Update auth state
        authState.user = session?.user || null;
        authState.session = session;
        authState.isAuthenticated = !!session?.user;

        // Handle different auth events
        switch (event) {
            case 'SIGNED_IN':
                handleSignIn(session);
                break;
            case 'SIGNED_OUT':
                handleSignOut();
                break;
            case 'TOKEN_REFRESHED':
                console.log('Token refreshed successfully');
                break;
            case 'USER_UPDATED':
                handleUserUpdate(session.user);
                break;
        }

        // Update UI
        updateUIBasedOnAuth();
    });
}

// Handle successful sign in
function handleSignIn(session) {
    console.log('User signed in:', session.user.email);
    
    // Store user data locally for quick access
    localStorage.setItem('beyondcv_user', JSON.stringify({
        id: session.user.id,
        email: session.user.email,
        name: session.user.user_metadata?.full_name,
        avatar: session.user.user_metadata?.avatar_url
    }));

    // Check if we're on auth page (more robust check)
    const isAuthPage = window.location.href.includes('auth.html') || 
                       window.location.pathname.includes('auth.html') ||
                       currentPage === 'auth.html';
    
    console.log('Current page check:', {
        currentPage,
        href: window.location.href,
        isAuthPage
    });
    
    // Redirect if on auth page
    if (isAuthPage) {
        const urlParams = new URLSearchParams(window.location.search);
        const returnUrl = urlParams.get('return_url');
        
        console.log('Redirecting after sign in...', { returnUrl });
        
        setTimeout(() => {
            if (returnUrl) {
                console.log('Redirecting to return URL:', returnUrl);
                window.location.replace(decodeURIComponent(returnUrl));
            } else {
                console.log('Redirecting to CV creator');
                window.location.replace('create-cv.html');
            }
        }, 500);
    }
}

// Handle sign out
function handleSignOut() {
    console.log('User signed out');
    
    // Clear local storage
    localStorage.removeItem('beyondcv_user');
    localStorage.removeItem('cvData');
    
    // Redirect to home if on protected page
    if (isProtectedRoute(currentPage)) {
        window.location.href = 'index.html';
    }
}

// Handle user update
function handleUserUpdate(user) {
    console.log('User data updated:', user.email);
    
    // Update stored user data
    const storedUser = JSON.parse(localStorage.getItem('beyondcv_user') || '{}');
    const updatedUser = {
        ...storedUser,
        email: user.email,
        name: user.user_metadata?.full_name || storedUser.name,
        avatar: user.user_metadata?.avatar_url || storedUser.avatar
    };
    
    localStorage.setItem('beyondcv_user', JSON.stringify(updatedUser));
}

// Update UI elements based on authentication state
function updateUIBasedOnAuth() {
    const isAuthenticated = authState.isAuthenticated;
    const user = authState.user;

    // Update navigation menu
    updateNavigationMenu(isAuthenticated, user);
    
    // Update page-specific UI
    updatePageSpecificUI(isAuthenticated, user);
}

// Update navigation menu
function updateNavigationMenu(isAuthenticated, user) {
    const loginBtn = document.querySelector('.btn-login');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!navMenu) return;

    if (isAuthenticated && user) {
        // Replace login button with user menu
        if (loginBtn) {
            const userMenu = createUserMenu(user);
            loginBtn.replaceWith(userMenu);
        }
    } else {
        // Show login button
        if (loginBtn) {
            loginBtn.style.display = 'flex';
        }
    }
}

// Create user menu dropdown
function createUserMenu(user) {
    const userMenu = document.createElement('div');
    userMenu.className = 'user-menu';
    
    const displayName = user.user_metadata?.full_name || user.email.split('@')[0];
    const avatar = user.user_metadata?.avatar_url;
    
    userMenu.innerHTML = `
        <button class="user-menu-toggle" onclick="toggleUserMenu()">
            ${avatar ? 
                `<img src="${avatar}" alt="Avatar" class="user-avatar">` : 
                `<div class="user-avatar-placeholder">${displayName.charAt(0).toUpperCase()}</div>`
            }
            <span class="user-name">${displayName}</span>
            <i class="fas fa-chevron-down"></i>
        </button>
        <div class="user-menu-dropdown" id="userMenuDropdown">
            <div class="user-menu-header">
                <div class="user-info">
                    <strong>${displayName}</strong>
                    <span class="user-email">${user.email}</span>
                </div>
            </div>
            <div class="user-menu-divider"></div>
            <a href="create-cv.html" class="user-menu-item">
                <i class="fas fa-file-alt"></i>
                Crear CV
            </a>
            <a href="dashboard.html" class="user-menu-item">
                <i class="fas fa-tachometer-alt"></i>
                Dashboard
            </a>
            <a href="profile.html" class="user-menu-item">
                <i class="fas fa-user"></i>
                Mi Perfil
            </a>
            <div class="user-menu-divider"></div>
            <button onclick="handleSignOut()" class="user-menu-item">
                <i class="fas fa-sign-out-alt"></i>
                Cerrar Sesión
            </button>
        </div>
    `;
    
    return userMenu;
}

// Toggle user menu dropdown
function toggleUserMenu() {
    const dropdown = document.getElementById('userMenuDropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

// Close user menu when clicking outside
document.addEventListener('click', function(event) {
    const userMenu = document.querySelector('.user-menu');
    const dropdown = document.getElementById('userMenuDropdown');
    
    if (userMenu && dropdown && !userMenu.contains(event.target)) {
        dropdown.classList.remove('active');
    }
});

// Update page-specific UI
function updatePageSpecificUI(isAuthenticated, user) {
    // Update page title with user name
    if (isAuthenticated && user) {
        updatePageTitle(user);
    }
    
    // Update any user-specific content
    updateUserSpecificContent(isAuthenticated, user);
}

// Update page title with user info
function updatePageTitle(user) {
    const currentTitle = document.title;
    const userName = user.user_metadata?.full_name || user.email.split('@')[0];
    
    if (!currentTitle.includes(userName)) {
        // Add user name to title for protected pages
        if (isProtectedRoute(currentPage)) {
            document.title = `${currentTitle} - ${userName}`;
        }
    }
}

// Update user-specific content
function updateUserSpecificContent(isAuthenticated, user) {
    // Update welcome messages
    const welcomeElements = document.querySelectorAll('.welcome-user');
    welcomeElements.forEach(element => {
        if (isAuthenticated && user) {
            const name = user.user_metadata?.full_name?.split(' ')[0] || user.email.split('@')[0];
            element.textContent = `¡Hola, ${name}!`;
            element.style.display = 'block';
        } else {
            element.style.display = 'none';
        }
    });
    
    // Update user avatars
    const avatarElements = document.querySelectorAll('.user-avatar-display');
    avatarElements.forEach(element => {
        if (isAuthenticated && user) {
            const avatarUrl = user.user_metadata?.avatar_url;
            if (avatarUrl) {
                element.innerHTML = `<img src="${avatarUrl}" alt="Avatar">`;
            } else {
                const initials = (user.user_metadata?.full_name || user.email)
                    .split(' ')
                    .map(n => n.charAt(0))
                    .join('')
                    .toUpperCase()
                    .slice(0, 2);
                element.innerHTML = `<div class="avatar-placeholder">${initials}</div>`;
            }
        }
    });
}

// Initialize page-specific features
function initializePageFeatures() {
    // Initialize features based on current page
    switch (currentPage) {
        case 'create-cv.html':
            initializeCVCreator();
            break;
        case 'dashboard.html':
            initializeDashboard();
            break;
        case 'profile.html':
            initializeProfile();
            break;
        default:
            // Initialize common features
            initializeCommonFeatures();
    }
}

// Initialize CV creator specific features
function initializeCVCreator() {
    // Load user's saved CVs
    loadUserCVs();
    
    // Setup auto-save
    setupAutoSave();
    
    // Load user profile data for pre-filling
    loadUserProfileData();
}

// Initialize dashboard
function initializeDashboard() {
    // Load user statistics
    loadUserStats();
    
    // Load recent CVs
    loadRecentCVs();
}

// Initialize profile page
function initializeProfile() {
    // Load and display user profile
    loadAndDisplayProfile();
}

// Initialize common features
function initializeCommonFeatures() {
    // Setup analytics
    setupAnalytics();
    
    // Setup help system
    setupHelpSystem();
}

// Show/hide page loading
function showPageLoading(show) {
    let loadingElement = document.getElementById('pageLoading');
    
    if (show) {
        if (!loadingElement) {
            loadingElement = document.createElement('div');
            loadingElement.id = 'pageLoading';
            loadingElement.innerHTML = `
                <div class="page-loading-overlay">
                    <div class="page-loading-content">
                        <div class="loading-spinner"></div>
                        <h3>Cargando...</h3>
                        <p>Preparando tu espacio de trabajo</p>
                    </div>
                </div>
            `;
            document.body.appendChild(loadingElement);
        }
        loadingElement.style.display = 'flex';
    } else {
        if (loadingElement) {
            loadingElement.style.display = 'none';
        }
    }
}

// Handle sign out
async function handleSignOut() {
    try {
        showPageLoading(true);
        
        const { error } = await supabase.auth.signOut();
        
        if (error) throw error;
        
        // Clear all local data
        localStorage.clear();
        sessionStorage.clear();
        
        // Redirect to home
        window.location.href = 'index.html';
        
    } catch (error) {
        console.error('Sign out error:', error);
        showNotification('Error al cerrar sesión', error.message, 'error');
    } finally {
        showPageLoading(false);
    }
}

// Get current user
function getCurrentUser() {
    return authState.user;
}

// Check if user is authenticated
function isAuthenticated() {
    return authState.isAuthenticated;
}

// Get user data from localStorage (faster access)
function getCachedUserData() {
    try {
        return JSON.parse(localStorage.getItem('beyondcv_user') || '{}');
    } catch {
        return {};
    }
}

// Placeholder functions for page-specific features
function loadUserCVs() {
    // Implementation for loading user's CVs
    console.log('Loading user CVs...');
}

function setupAutoSave() {
    // Implementation for auto-save functionality
    console.log('Setting up auto-save...');
}

function loadUserProfileData() {
    // Implementation for loading user profile data
    console.log('Loading user profile data...');
}

function loadUserStats() {
    // Implementation for loading user statistics
    console.log('Loading user stats...');
}

function loadRecentCVs() {
    // Implementation for loading recent CVs
    console.log('Loading recent CVs...');
}

function loadAndDisplayProfile() {
    // Implementation for loading and displaying profile
    console.log('Loading profile...');
}

function setupAnalytics() {
    // Implementation for analytics setup
    console.log('Setting up analytics...');
}

function setupHelpSystem() {
    // Implementation for help system
    console.log('Setting up help system...');
}

// Add CSS for user menu and loading
const style = document.createElement('style');
style.textContent = `
    .user-menu {
        position: relative;
        display: inline-block;
    }
    
    .user-menu-toggle {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        background: transparent;
        border: 2px solid var(--primary-blue, #4d70eb);
        border-radius: 8px;
        color: var(--primary-blue, #4d70eb);
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .user-menu-toggle:hover {
        background: var(--primary-blue, #4d70eb);
        color: white;
    }
    
    .user-avatar, .user-avatar-placeholder {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        object-fit: cover;
        background: var(--gradient-primary, linear-gradient(135deg, #4d70eb 0%, #764ba2 100%));
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 0.9rem;
    }
    
    .user-name {
        max-width: 120px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    
    .user-menu-dropdown {
        position: absolute;
        top: 100%;
        right: 0;
        background: white;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        border: 1px solid #e5e7eb;
        min-width: 250px;
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: all 0.3s ease;
        z-index: 1000;
        margin-top: 0.5rem;
    }
    
    .user-menu-dropdown.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
    
    .user-menu-header {
        padding: 1rem;
        border-bottom: 1px solid #e5e7eb;
    }
    
    .user-info strong {
        display: block;
        color: var(--dark-gray, #1f2937);
        font-weight: 600;
        margin-bottom: 0.25rem;
    }
    
    .user-email {
        color: var(--medium-gray, #6b7280);
        font-size: 0.9rem;
    }
    
    .user-menu-divider {
        height: 1px;
        background: #e5e7eb;
        margin: 0.5rem 0;
    }
    
    .user-menu-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem 1rem;
        color: var(--dark-gray, #1f2937);
        text-decoration: none;
        transition: all 0.3s ease;
        border: none;
        background: none;
        width: 100%;
        text-align: left;
        cursor: pointer;
        font-size: 0.95rem;
    }
    
    .user-menu-item:hover {
        background: var(--light-gray, #f8fafc);
        color: var(--primary-blue, #4d70eb);
    }
    
    .user-menu-item i {
        width: 16px;
        text-align: center;
        opacity: 0.7;
    }
    
    .page-loading-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        backdrop-filter: blur(4px);
    }
    
    .page-loading-content {
        text-align: center;
        color: var(--dark-gray, #1f2937);
    }
    
    .loading-spinner {
        width: 50px;
        height: 50px;
        border: 3px solid #e5e7eb;
        border-top: 3px solid var(--primary-blue, #4d70eb);
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 1.5rem;
    }
    
    .page-loading-content h3 {
        font-size: 1.5rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
    }
    
    .page-loading-content p {
        opacity: 0.7;
        font-size: 1rem;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    @media (max-width: 768px) {
        .user-menu-dropdown {
            right: -1rem;
            left: -1rem;
            min-width: auto;
        }
        
        .user-name {
            display: none;
        }
    }
`;
document.head.appendChild(style);

// Export functions for external use
window.BeyondCVAuth = {
    getCurrentUser,
    isAuthenticated,
    getCachedUserData,
    handleSignOut,
    showPageLoading
};

console.log('Beyond CV Authentication Guard loaded successfully! 🛡️');