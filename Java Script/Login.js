const username = document.querySelector('#username');
const password = document.querySelector('#password');
const loginBtn = document.querySelector('#login-btn');

const users = [
    { username: "santhosh", password: "nani" },
    { username: "mahidhar", password: "Mahi@2006" },
    { username: "tester", password: "testgo" },
    { username: "admin", password: "access" }
];

if (!localStorage.getItem('expiryTime')) {
    localStorage.setItem('expiryTime', Date.now() + 180000);
}

function isAlreadyLoggedIn() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const expiryTime = localStorage.getItem('expiryTime');
    return isLoggedIn && Date.now() < expiryTime;
}

function checkSession() {
    const expiryTime = localStorage.getItem('expiryTime');
    if (Date.now() > expiryTime) {
        localStorage.setItem('isLoggedIn', 'false');
        localStorage.removeItem('expiryTime');
        alert('Session expired. Please log in again.');
        window.location.href = 'index.html';
    }
}
setInterval(checkSession, 1000);

function redirectIfLoggedIn() {
    if (isAlreadyLoggedIn() && (window.location.pathname.includes('index.html') || window.location.pathname === '/')) {
        alert('You are already logged in. Redirecting to home page...');
        window.location.href = 'home.html';
    }
}

setInterval(redirectIfLoggedIn, 10000);
redirectIfLoggedIn();

function checkAuthAndShowPage(pageClass) {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (isLoggedIn !== 'true') {
        alert('You are not logged in. Redirecting to login page...');
        window.location.href = 'index.html';
    } else {
        const currentPage = document.querySelector(`.${pageClass}`);
        currentPage.style.display = 'block';
        document.querySelector('.login').style.display = 'none';
    }
}

const pageMapping = {
    '/home.html': 'home',
    '/home': 'home',
    '/gallery.html': 'gallery',
    '/Gallery.html': 'gallery',
    '/gallery': 'gallery',
    '/about.html': 'about',
    '/About.html': 'about',
    '/about': 'about',
    '/samyak.html': 'samyak',
    '/samyak': 'samyak',
    '/Samyak.html': 'samyak',
    '/surabhi-1.html': 'surabhi-1',
    '/surabhi-1': 'surabhi-1',
    '/Surabhi-1.html': 'surabhi-1',
    '/surabhi-2.html': 'surabhi-2',
    '/surabhi-2': 'surabhi-2',
    '/Surabhi-2.html': 'surabhi-2',
    '/normal.html': 'normal',
    '/normal': 'normal',
    '/Normal.html': 'normal',
};


const currentPath = window.location.pathname;
const pageClass = pageMapping[currentPath];
if (pageClass) {
    checkAuthAndShowPage(pageClass);
}

let login = () => {
    const user = username.value.trim();
    const pass = password.value.trim();

    const foundUser  = users.find(u => u.username === user && u.password === pass);

    if (foundUser ) {
        alert('Login successful! Redirecting to home page...');
        localStorage.setItem('isLoggedIn', 'true');
        window.location.href = 'home.html';
    } else {
        alert('Invalid username or password. Please try again.');
    }
};

loginBtn.addEventListener("click", login);
