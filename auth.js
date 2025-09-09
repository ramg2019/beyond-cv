// Authentication JavaScript - Beyond CV with Supabase

// Supabase Configuration
const SUPABASE_URL = 'https://ihqyjjbuqxrfjqneobfl.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlocXlqamJ1cXhyZmpxbmVvYmZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ3NzQ2MDMsImV4cCI6MjA3MDM1MDYwM30.zIio9UQ-gZQp1zHZBfBPxo1LWESOEcsGA0D9s6PJH3k';

// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Global variables
let currentForm = 'login';
let passwordStrengthScore = 0;

// Initialize authentication
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
    setupPasswordStrength();
    checkAuthStatus();
    
    // Add event listener to register button as backup
    const registerBtn = document.getElementById('registerBtn');
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            console.log('🔘 Register button clicked directly');
            const form = registerBtn.closest('form');
            if (form) {
                e.preventDefault();
                handleRegister(e);
            }
        });
    }
});

// Initialize authentication components
function initializeAuth() {
    // Setup form switching
    setupFormSwitching();
    
    // Setup password toggles
    setupPasswordToggles();
    
    // Setup form validation
    setupFormValidation();
    
    // Setup password strength checker
    setupPasswordStrength();
}

// Check if user is already authenticated
async function checkAuthStatus() {
    try {
        const { data: { user } } = await supabase.auth.getUser();
        
        if (user) {
            // User is already logged in - let auth-guard handle the redirection
            console.log('User already authenticated:', user.email);
            // Don't show toast or redirect here - auth-guard will handle it
        }
    } catch (error) {
        console.error('Error checking auth status:', error);
    }
}

// Form switching functions
function switchToLogin() {
    showForm('loginForm');
    currentForm = 'login';
}

function switchToRegister() {
    showForm('registerForm');
    currentForm = 'register';
}

function showForgotPassword() {
    showForm('forgotPasswordForm');
    currentForm = 'forgot';
}

function showForm(formId) {
    // Hide all forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.add('hidden');
    });
    
    // Show target form
    document.getElementById(formId).classList.remove('hidden');
}

// Setup form switching
function setupFormSwitching() {
    // Check if coming from landing page (new users should register)
    const urlParams = new URLSearchParams(window.location.search);
    const fromLanding = urlParams.get('from') === 'landing' || document.referrer.includes('index.html');
    
    if (fromLanding) {
        // Show register form for new users coming from landing page
        showForm('registerForm');
        currentForm = 'register';
        console.log('👋 New user from landing page - showing register form');
    } else {
        // Show login form by default for returning users
        showForm('loginForm');
        currentForm = 'login';
        console.log('🔄 Returning user - showing login form');
    }
}

// Setup password toggles
function setupPasswordToggles() {
    console.log('🔧 Setting up password toggles...');
    const toggleButtons = document.querySelectorAll('.toggle-password');
    console.log('Found toggle buttons:', toggleButtons.length);
    
    toggleButtons.forEach((button, index) => {
        console.log(`Setting up toggle button ${index + 1}`);
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('👁️ Password toggle clicked');
            
            const input = this.parentElement.querySelector('input[type="password"], input[type="text"]');
            const icon = this.querySelector('i');
            
            if (!input) {
                console.error('❌ Input not found for toggle button');
                return;
            }
            
            if (!icon) {
                console.error('❌ Icon not found for toggle button');
                return;
            }
            
            console.log('Current input type:', input.type);
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
                console.log('✅ Password shown');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
                console.log('✅ Password hidden');
            }
        });
    });
    
    console.log('✅ Password toggles setup complete');
}

// Setup form validation
function setupFormValidation() {
    // Real-time email validation
    document.getElementById('registerEmail')?.addEventListener('input', validateEmail);
    document.getElementById('loginEmail')?.addEventListener('input', validateEmail);
    
    // Password confirmation validation
    document.getElementById('confirmPassword')?.addEventListener('input', validatePasswordConfirmation);
    
    // Terms acceptance validation
    document.getElementById('acceptTerms')?.addEventListener('change', validateTerms);
}

// Email validation
function validateEmail(event) {
    const email = event.target.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);
    
    if (email && !isValid) {
        event.target.classList.add('error');
        showFieldError(event.target, 'Por favor ingresa un email válido');
    } else {
        event.target.classList.remove('error');
        hideFieldError(event.target);
    }
}

// Password confirmation validation
function validatePasswordConfirmation() {
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (confirmPassword && password !== confirmPassword) {
        document.getElementById('confirmPassword').classList.add('error');
        showFieldError(document.getElementById('confirmPassword'), 'Las contraseñas no coinciden');
    } else {
        document.getElementById('confirmPassword').classList.remove('error');
        hideFieldError(document.getElementById('confirmPassword'));
    }
}

// Terms validation
function validateTerms() {
    const termsCheckbox = document.getElementById('acceptTerms');
    const registerBtn = document.getElementById('registerBtn');
    
    if (termsCheckbox.checked) {
        registerBtn.disabled = false;
    } else {
        registerBtn.disabled = true;
    }
}

// Show field error
function showFieldError(field, message) {
    // Remove existing error
    const existingError = field.parentElement.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.style.cssText = 'color: #ef4444; font-size: 0.85rem; margin-top: 0.5rem;';
    errorDiv.textContent = message;
    field.parentElement.parentElement.appendChild(errorDiv);
}

// Hide field error
function hideFieldError(field) {
    const existingError = field.parentElement.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Password strength setup
function setupPasswordStrength() {
    const passwordInput = document.getElementById('registerPassword');
    if (!passwordInput) return;
    
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strength = calculatePasswordStrength(password);
        updatePasswordStrengthUI(strength);
    });
}

// Calculate password strength
function calculatePasswordStrength(password) {
    let score = 0;
    let feedback = [];
    
    if (password.length === 0) {
        return { score: 0, level: '', feedback: [] };
    }
    
    // Length check
    if (password.length >= 8) score += 25;
    else feedback.push('Mínimo 8 caracteres');
    
    // Lowercase check
    if (/[a-z]/.test(password)) score += 25;
    else feedback.push('Incluye minúsculas');
    
    // Uppercase check
    if (/[A-Z]/.test(password)) score += 25;
    else feedback.push('Incluye mayúsculas');
    
    // Number or symbol check
    if (/[\d\W]/.test(password)) score += 25;
    else feedback.push('Incluye números o símbolos');
    
    // Determine strength level
    let level = '';
    if (score <= 25) level = 'weak';
    else if (score <= 50) level = 'fair';
    else if (score <= 75) level = 'good';
    else level = 'strong';
    
    passwordStrengthScore = score;
    return { score, level, feedback };
}

// Update password strength UI
function updatePasswordStrengthUI(strength) {
    const strengthFill = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');
    
    if (!strengthFill || !strengthText) return;
    
    // Update progress bar
    strengthFill.style.width = strength.score + '%';
    strengthFill.className = `strength-fill ${strength.level}`;
    
    // Update text
    const strengthLabels = {
        weak: 'Débil',
        fair: 'Regular',
        good: 'Buena',
        strong: 'Fuerte'
    };
    
    strengthText.textContent = strength.level ? 
        `Seguridad: ${strengthLabels[strength.level]}` : 
        'Seguridad de la contraseña';
}

// Toggle password visibility (legacy function for manual use)
function togglePassword(inputId) {
    console.log('🔧 togglePassword called for:', inputId);
    const input = document.getElementById(inputId);
    
    if (!input) {
        console.error('❌ Input not found:', inputId);
        return;
    }
    
    const button = input.parentElement.querySelector('.toggle-password');
    const icon = button ? button.querySelector('i') : null;
    
    if (!button || !icon) {
        console.error('❌ Toggle button or icon not found for:', inputId);
        return;
    }
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
        console.log('✅ Password shown for:', inputId);
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
        console.log('✅ Password hidden for:', inputId);
    }
}

// Make togglePassword available globally for debugging
window.togglePassword = togglePassword;

// Handle login form submission
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validate inputs
    if (!email || !password) {
        showToast('Error', 'Por favor completa todos los campos', 'error');
        return;
    }
    
    // Show loading state
    setButtonLoading('loginBtn', true);
    
    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });
        
        if (error) throw error;
        
        // Store remember me preference
        if (rememberMe) {
            localStorage.setItem('rememberMe', 'true');
        }
        
        showToast('¡Bienvenido!', 'Iniciando sesión...', 'success');
        
        console.log('Login successful, redirecting to CV creator...');
        
        // Force redirect to CV creator after successful login
        setTimeout(() => {
            console.log('Executing redirect to create-cv.html');
            window.location.replace('create-cv.html');
        }, 1500);
        
    } catch (error) {
        console.error('Login error:', error);
        showToast('Error de inicio de sesión', getErrorMessage(error), 'error');
    } finally {
        setButtonLoading('loginBtn', false);
    }
}

// Handle register form submission
async function handleRegister(event) {
    try {
        event.preventDefault();
        console.log('🚀 Register form submitted');
        
        // Get form elements
        const firstNameEl = document.getElementById('firstName');
        const lastNameEl = document.getElementById('lastName');
        const emailEl = document.getElementById('registerEmail');
        const passwordEl = document.getElementById('registerPassword');
        const confirmPasswordEl = document.getElementById('confirmPassword');
        const acceptTermsEl = document.getElementById('acceptTerms');
        
        if (!firstNameEl || !lastNameEl || !emailEl || !passwordEl || !confirmPasswordEl || !acceptTermsEl) {
            console.error('❌ Missing form elements');
            alert('Error: Formulario no encontrado. Recarga la página.');
            return;
        }
        
        const firstName = firstNameEl.value.trim();
        const lastName = lastNameEl.value.trim();
        const email = emailEl.value.trim();
        const password = passwordEl.value;
        const confirmPassword = confirmPasswordEl.value;
        const acceptTerms = acceptTermsEl.checked;
        
        console.log('📋 Form data:', { firstName, lastName, email, acceptTerms, passwordStrengthScore });
        
        // Validate inputs
        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            showToast('Error', 'Por favor completa todos los campos', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showToast('Error', 'Las contraseñas no coinciden', 'error');
            return;
        }
        
        if (passwordStrengthScore < 30) {
            showToast('Contraseña débil', 'Tu contraseña debe ser más segura', 'warning');
            return;
        }
        
        if (!acceptTerms) {
            showToast('Error', 'Debes aceptar los términos y condiciones', 'error');
            return;
        }
        
        // Show loading state
        setButtonLoading('registerBtn', true);
        showLoadingOverlay(true);
        
        console.log('🔄 Starting registration process...');
        
        // Sign up user
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    first_name: firstName,
                    last_name: lastName,
                    full_name: `${firstName} ${lastName}`
                }
            }
        });
        
        if (error) throw error;
        
        console.log('Registration successful:', data);
        showToast('¡Registro exitoso!', 'Bienvenido a Beyond CV', 'success');
        
        // Always redirect to CV creator after successful registration
        console.log('Redirecting to CV creator...');
        
        // Force immediate redirect
        setTimeout(() => {
            console.log('Executing redirect to create-cv.html');
            window.location.replace('create-cv.html');
        }, 1500);
        
    } catch (error) {
        console.error('❌ Registration error:', error);
        alert('Error de registro: ' + (error.message || 'Error desconocido'));
        if (typeof showToast === 'function') {
            showToast('Error de registro', getErrorMessage(error), 'error');
        }
    } finally {
        if (typeof setButtonLoading === 'function') {
            setButtonLoading('registerBtn', false);
        }
        if (typeof showLoadingOverlay === 'function') {
            showLoadingOverlay(false);
        }
    }
}

// Handle forgot password form submission
async function handleForgotPassword(event) {
    event.preventDefault();
    
    const email = document.getElementById('forgotEmail').value;
    
    if (!email) {
        showToast('Error', 'Por favor ingresa tu email', 'error');
        return;
    }
    
    // Show loading state
    setButtonLoading('forgotBtn', true);
    
    try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin + '/reset-password.html'
        });
        
        if (error) throw error;
        
        showToast('¡Email enviado!', 'Revisa tu bandeja de entrada para restablecer tu contraseña', 'success');
        
        // Switch back to login after delay
        setTimeout(() => {
            switchToLogin();
        }, 3000);
        
    } catch (error) {
        console.error('Forgot password error:', error);
        showToast('Error', getErrorMessage(error), 'error');
    } finally {
        setButtonLoading('forgotBtn', false);
    }
}

// Social login functions
async function loginWithGoogle() {
    try {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin + '/create-cv.html'
            }
        });
        
        if (error) throw error;
        
    } catch (error) {
        console.error('Google login error:', error);
        showToast('Error', 'No se pudo iniciar sesión con Google', 'error');
    }
}

async function loginWithGithub() {
    try {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'github',
            options: {
                redirectTo: window.location.origin + '/create-cv.html'
            }
        });
        
        if (error) throw error;
        
    } catch (error) {
        console.error('GitHub login error:', error);
        showToast('Error', 'No se pudo iniciar sesión con GitHub', 'error');
    }
}

// Utility functions
function setButtonLoading(buttonId, loading) {
    const button = document.getElementById(buttonId);
    const spinner = button.querySelector('.btn-spinner');
    const text = button.querySelector('.btn-text');
    
    if (loading) {
        button.classList.add('loading');
        button.disabled = true;
        spinner.style.display = 'block';
    } else {
        button.classList.remove('loading');
        button.disabled = false;
        spinner.style.display = 'none';
    }
}

function showLoadingOverlay(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (show) {
        overlay.classList.add('active');
    } else {
        overlay.classList.remove('active');
    }
}

function getErrorMessage(error) {
    const errorMessages = {
        'Invalid login credentials': 'Email o contraseña incorrectos',
        'Email not confirmed': 'Por favor confirma tu email antes de iniciar sesión',
        'User already registered': 'Este email ya está registrado',
        'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres',
        'Signup requires a valid password': 'Contraseña inválida',
        'Invalid email': 'Email inválido',
        'Weak password': 'Contraseña muy débil'
    };
    
    return errorMessages[error.message] || error.message || 'Ha ocurrido un error inesperado';
}

// Toast notification system
function showToast(title, message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${icons[type]}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }
    }, 5000);
}

// Auth state change listener
supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN') {
        console.log('User signed in:', session.user);
        // Create or update user profile
        updateUserProfile(session.user);
    } else if (event === 'SIGNED_OUT') {
        console.log('User signed out');
        // Clear local storage
        localStorage.removeItem('rememberMe');
    }
});

// Update user profile in database
async function updateUserProfile(user) {
    try {
        const { data, error } = await supabase
            .from('profiles')
            .upsert({
                id: user.id,
                email: user.email,
                first_name: user.user_metadata.first_name,
                last_name: user.user_metadata.last_name,
                full_name: user.user_metadata.full_name,
                avatar_url: user.user_metadata.avatar_url,
                updated_at: new Date().toISOString()
            })
            .select();
        
        if (error) throw error;
        
        console.log('Profile updated:', data);
        
    } catch (error) {
        console.error('Error updating profile:', error);
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Enter key to submit current form
    if (event.key === 'Enter' && !event.shiftKey) {
        const activeForm = document.querySelector('.auth-form:not(.hidden)');
        const submitButton = activeForm.querySelector('button[type="submit"]');
        if (submitButton && !submitButton.disabled) {
            submitButton.click();
        }
    }
    
    // Escape key to clear errors
    if (event.key === 'Escape') {
        document.querySelectorAll('.error').forEach(element => {
            element.classList.remove('error');
        });
        document.querySelectorAll('.field-error').forEach(error => {
            error.remove();
        });
    }
});

// Initialize tooltips and help text
function initializeHelpSystem() {
    // Add help tooltips for complex fields
    const helpItems = [
        {
            selector: '#registerPassword',
            text: 'Usa al menos 8 caracteres con mayúsculas, minúsculas, números y símbolos'
        },
        {
            selector: '#acceptTerms',
            text: 'Al registrarte, aceptas nuestros términos de servicio y política de privacidad'
        }
    ];
    
    helpItems.forEach(item => {
        const element = document.querySelector(item.selector);
        if (element) {
            element.setAttribute('title', item.text);
        }
    });
}

// Performance optimization - lazy load non-critical features
window.addEventListener('load', function() {
    // Initialize help system after page load
    initializeHelpSystem();
    
    // Preload next page
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = 'create-cv.html';
    document.head.appendChild(link);
});

console.log('Beyond CV Authentication system loaded successfully! 🔐');