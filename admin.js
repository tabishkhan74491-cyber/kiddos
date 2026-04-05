// --- Elements ---
const loginScreen = document.getElementById('loginScreen');
const dashboardScreen = document.getElementById('dashboardScreen');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const noticeForm = document.getElementById('noticeForm');
const adminNoticeList = document.getElementById('adminNoticeList');

// --- Auth Check ---
const checkAuth = () => {
    if (sessionStorage.getItem('kiddos_admin_logged_in') === 'true') {
        loginScreen.style.display = 'none';
        dashboardScreen.style.display = 'block';
        renderNotices();
    } else {
        loginScreen.style.display = 'flex';
        dashboardScreen.style.display = 'none';
    }
};

// --- Login Logic ---
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === 'principal@gmail.com' && password === '123456') {
        sessionStorage.setItem('kiddos_admin_logged_in', 'true');
        loginError.style.display = 'none';
        checkAuth();
    } else {
        loginError.style.display = 'block';
    }
});

// --- Logout Logic ---
const logout = () => {
    sessionStorage.removeItem('kiddos_admin_logged_in');
    checkAuth();
};

// --- Notice Board Management ---
const getNotices = () => JSON.parse(localStorage.getItem('kiddos_notices')) || [];

const saveNotices = (notices) => {
    localStorage.setItem('kiddos_notices', JSON.stringify(notices));
};

const renderNotices = () => {
    const notices = getNotices();
    if (notices.length === 0) {
        adminNoticeList.innerHTML = '<p style="color: #718096;">No notices published yet.</p>';
        return;
    }

    adminNoticeList.innerHTML = notices.map((notice, index) => `
        <div class="notice-item">
            <div>
                <strong>${notice.title}</strong>
                <p style="font-size: 0.85rem; color: #718096;">${new Date(notice.date).toLocaleDateString()}</p>
            </div>
            <button class="delete-btn" onclick="deleteNotice(${index})"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');
};

noticeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('n_title').value;
    const date = document.getElementById('n_date').value;
    const desc = document.getElementById('n_desc').value;

    const newNotice = { title, date, description: desc };
    
    const notices = getNotices();
    notices.unshift(newNotice); // Add to beginning
    saveNotices(notices);
    
    noticeForm.reset();
    renderNotices();
    alert('Notice published successfully! It will now appear on the main website.');
});

const deleteNotice = (index) => {
    if(confirm('Are you sure you want to delete this notice?')) {
        const notices = getNotices();
        notices.splice(index, 1);
        saveNotices(notices);
        renderNotices();
    }
};

// Initialize
checkAuth();
// Set today's date in form as default
document.getElementById('n_date').valueAsDate = new Date();