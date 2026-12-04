// Handle password visibility toggle
const passwordInput = document.getElementById('password');
const togglePassword = document.querySelector('.password-toggle');

togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    togglePassword.classList.toggle('fa-eye');
    togglePassword.classList.toggle('fa-eye-slash');
});

// Default admin credentials
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// Handle login form submission
const loginForm = document.getElementById('adminLoginForm');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
        // Check credentials
        if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
            // Create a simple token (in a real app, this would be more secure)
            const token = btoa(username + ':' + new Date().getTime());
            localStorage.setItem('adminToken', token);
            showNotification('Login successful!', 'success');
            window.location.href = 'admin-panel.html';
        } else {
            throw new Error('Invalid username or password');
        }
    } catch (error) {
        showNotification(error.message, 'error');
    }
});

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
} 