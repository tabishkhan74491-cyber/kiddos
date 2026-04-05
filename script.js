// --- Loading Animation ---
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 500); // Simulate minimal loading for effect
});

// --- Sticky Header & Scroll To Top ---
const header = document.getElementById('header');
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
        scrollToTopBtn.style.display = 'flex';
    } else {
        header.classList.remove('scrolled');
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Mobile Menu Toggle ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// --- Scroll Animations (Intersection Observer) ---
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => revealObserver.observe(el));

// --- Notice Board Data Fetching ---
const loadNotices = () => {
    const noticeContainer = document.getElementById('noticeContainer');
    const notices = JSON.parse(localStorage.getItem('kiddos_notices')) || [];

    if (notices.length === 0) {
        noticeContainer.innerHTML = '<p style="color:var(--text-light); grid-column: 1/-1; text-align: center;">No new notices at the moment.</p>';
        return;
    }

    noticeContainer.innerHTML = notices.map(notice => `
        <div class="notice-card">
            <div class="notice-date">${new Date(notice.date).toLocaleDateString('en-US', {day: 'numeric', month: 'short', year: 'numeric'})}</div>
            <h3 style="margin-bottom: 0.5rem; font-size: 1.2rem;">${notice.title}</h3>
            <p style="font-size: 0.95rem; color: var(--text-light);">${notice.description}</p>
        </div>
    `).join('');
};

document.addEventListener('DOMContentLoaded', loadNotices);

// --- Popup Modal Logic ---
const modal = document.getElementById('enquiryModal');

const openPopup = () => {
    modal.classList.add('show');
};

const closePopup = () => {
    modal.classList.remove('show');
};

// Auto open popup after 3 seconds
setTimeout(() => {
    if(!sessionStorage.getItem('popupShown')) {
        openPopup();
        sessionStorage.setItem('popupShown', 'true');
    }
}, 3000);

// Close on outside click
window.onclick = (event) => {
    if (event.target == modal) {
        closePopup();
    }
};

// --- Form Submissions ---
document.getElementById('popupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('p_name').value;
    console.log(`Enquiry Submitted: ${name}`);
    alert('Thank you! Our admission counselor will contact you shortly.');
    closePopup();
    e.target.reset();
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    console.log('Contact form submitted');
    alert('Message sent successfully!');
    e.target.reset();
});