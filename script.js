// Login function
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Check for test account
    if (email === 'test@test.com' && password === 'test123') {
        // Store user data
        localStorage.setItem('userName', 'Ahmed Mohamed');
        localStorage.setItem('userEmail', 'test@test.com');
        localStorage.setItem('isLoggedIn', 'true');
        
        // Store user courses data
        const userData = {
            name: 'Ahmed Mohamed',
            email: 'test@test.com',
            courses: [
                { name: 'Web Design', progress: 75, icon: '💻' },
                { name: 'Python', progress: 50, icon: '🐍' },
                { name: 'Marketing', progress: 90, icon: '📈' },
                { name: 'Data Structures', progress: 40, icon: '🌳' },
                { name: 'Machine Learning', progress: 25, icon: '🤖' }
            ]
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        
        alert('Login successful! Welcome Ahmed Mohamed');
        window.location.href = 'Dashboard.html';
    } else if (email && password) {
        // For any other credentials
        localStorage.setItem('userName', 'Student');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('isLoggedIn', 'true');
        
        const userData = {
            name: 'Student',
            email: email,
            courses: [
                { name: 'Web Design', progress: 30, icon: '💻' },
                { name: 'Python', progress: 20, icon: '🐍' }
            ]
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        
        alert('Login successful! Welcome Student');
        window.location.href = 'Dashboard.html';
    } else {
        alert('Please fill in all fields');
    }
}

// Signup function
function signup() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    
    if (name && email && pass) {
        // Store user data
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('isLoggedIn', 'true');
        
        alert('Account created successfully!');
        window.location.href = 'Dashboard.html';
    } else {
        alert('Please fill in all fields');
    }
}

// Toggle password visibility
function toggle() {
    const passwordInput = document.getElementById('pass');
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
    } else {
        passwordInput.type = 'password';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'home.html';
}

// Toggle profile menu
function toggleProfileMenu() {
    const dropdown = document.getElementById('profileDropdown');
    if (dropdown.style.display === 'none' || dropdown.style.display === '') {
        dropdown.style.display = 'block';
    } else {
        dropdown.style.display = 'none';
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const profileIcon = document.getElementById('profileIcon');
    const dropdown = document.getElementById('profileDropdown');
    if (profileIcon && dropdown && !profileIcon.contains(event.target) && !dropdown.contains(event.target)) {
        dropdown.style.display = 'none';
    }
});

// Check login status
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPage = window.location.href;
    
    // If not logged in and trying to access Dashboard
    if (!isLoggedIn && currentPage.includes('Dashboard.html')) {
        window.location.href = 'sign-in.html';
    }
}

// Run on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
});

// Get user name for Dashboard
function getUserName() {
    return localStorage.getItem('userName') || 'Student';
}

function getUserEmail() {
    return localStorage.getItem('userEmail') || '';
}