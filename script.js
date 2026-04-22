// Data Default Owner
const OWNER_USER = "ZRex";
const OWNER_PASS = "zans6284@gmail.com";

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(pageId).style.display = 'flex';
    
    if(pageId === 'menu-page') loadMenuData();
}

function handleRegister() {
    const u = document.getElementById('reg-user').value;
    const p = document.getElementById('reg-pass').value;
    if(u && p) {
        localStorage.setItem(`user_${u}`, p);
        alert("Register Berhasil!");
        showPage('login-page');
    }
}

function handleLogin() {
    const u = document.getElementById('login-user').value;
    const p = document.getElementById('login-pass').value;

    if (u === OWNER_USER && p === OWNER_PASS) {
        sessionStorage.setItem('currentUser', u);
        sessionStorage.setItem('role', 'Owner+');
        showPage('main-page');
    } else {
        const savedPass = localStorage.getItem(`user_${u}`);
        if (savedPass && savedPass === p) {
            sessionStorage.setItem('currentUser', u);
            sessionStorage.setItem('role', 'ORANG biasa');
            showPage('main-page');
        } else {
            alert("Username atau Password Salah!");
        }
    }
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('active');
}

function execSearch() {
    const query = document.getElementById('search-input').value;
    // Menggunakan Google Search via Iframe (Catatan: Beberapa web memblokir iframe)
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}&igu=1`;
    document.getElementById('google-frame').src = url;
}

function loadMenuData() {
    const user = sessionStorage.getItem('currentUser');
    const role = sessionStorage.getItem('role');
    
    document.getElementById('display-user').innerText = user;
    document.getElementById('display-role').innerText = role;
    
    if(role === 'Owner+') {
        document.getElementById('owner-menu').style.display = 'block';
    } else {
        document.getElementById('owner-menu').style.display = 'none';
    }

    // Simulasi data bot dari LocalStorage
    document.getElementById('lust-val').innerText = localStorage.getItem('lust') || "0";
    document.getElementById('love-val').innerText = localStorage.getItem('love') || "0";
}

function processMenu() {
    const choice = document.getElementById('menu-choice').value;
    if(choice === "1") {
        alert("Memulai Cerita Rp...");
    } else if(choice === "2" && sessionStorage.getItem('role') === 'Owner+') {
        alert("Membuka Setting Bot...");
    } else {
        alert("Pilihan tidak tersedia atau Anda bukan Owner.");
    }
}
