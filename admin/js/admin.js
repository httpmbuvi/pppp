// admin/js/admin.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Authentication Check
    // If not on the login page, check if the user is logged in
    const isLoginPage = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('admin/') || window.location.pathname.endsWith('admin');
    
    if (!isLoginPage) {
        if (sessionStorage.getItem('admin_logged_in') !== 'true') {
            window.location.href = 'index.html';
        }
    }

    // 2. Sidebar Toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('show');
        });
    }

    // 3. Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('admin_logged_in');
            window.location.href = 'index.html';
        });
    }

    // 4. Highlight active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname.split('/').pop();
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
});

// Login Form Handling
function handleLogin(event) {
    event.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const err = document.getElementById('errorMsg');

    if (user === 'admin' && pass === 'admin123') {
        sessionStorage.setItem('admin_logged_in', 'true');
        window.location.href = 'dashboard.html';
    } else {
        err.textContent = 'Invalid username or password.';
        err.classList.remove('d-none');
    }
}
