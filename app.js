// =============================================
// ORGANICALLY GROWN — App Logic
// =============================================

const SERVICES = [
    { name: 'Initial Holistic Wellness Consultation', duration: '45 min', price: 'Free', category: 'Wellness Coaching' },
    { name: '30 Min Health & Wellness Consultation', duration: '30 min', price: '$45', category: 'Wellness Coaching' },
    { name: 'Coaching Session', duration: '60 min', price: '$85', category: 'Wellness Coaching' },
    { name: 'Breaking Unhealthy Cycles', duration: '45 min', price: '$65', category: 'Wellness Coaching' },
    { name: 'Call to Discuss Cleanse', duration: '20 min', price: 'Free', category: 'Juice Programs' },
    { name: 'Monthly Juice Cleanse/Reset', duration: 'Multi-day', price: 'From $75', category: 'Juice Programs' },
    { name: 'JUICED By Jocelyn Juice Plans', duration: 'Pickup', price: 'From $55', category: 'Juice Programs' },
    { name: 'Holistic Astrology Reading', duration: '60 min', price: '$95', category: 'Healing Arts' },
    { name: 'Holistic Astrology Experience Review', duration: '30 min', price: '$55', category: 'Healing Arts' },
    { name: '1-Question Tarot Reading', duration: 'Pre-recorded', price: '$35', category: 'Healing Arts' },
    { name: 'BioScan Assessment', duration: '60 min', price: '$120', category: 'Healing Arts' },
];

const TIME_SLOTS = ['9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM',
    '12:00 PM','1:00 PM','1:30 PM','2:00 PM','2:30 PM','3:00 PM',
    '3:30 PM','4:00 PM','4:30 PM','5:00 PM'];

let currentStep = 1;
let selectedService = null;
let selectedDate = null;
let selectedTime = null;

// ---- Navbar ----
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ---- Scroll behavior ----
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

window.addEventListener('scroll', () => {
    navbar.style.boxShadow = window.scrollY > 60 ? '0 2px 24px rgba(0,0,0,0.4)' : 'none';
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
}, { passive: true });

// ---- Smooth scrolling ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) window.scrollTo({ top: target.offsetTop - 76, behavior: 'smooth' });
    });
});

// ---- Scroll reveal ----
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const siblings = [...(entry.target.parentElement?.children || [])].filter(el => el.classList.contains('reveal'));
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 80}ms`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
    });
}, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- Hero bg parallax subtle ----
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        heroBg.style.transform = `scale(1.03) translateY(${y * 0.2}px)`;
    }, { passive: true });
}

// ---- Set current month on juice menu ----
const months = ['January','February','March','April','May','June',
    'July','August','September','October','November','December'];
const el = document.getElementById('currentMonth');
if (el) el.textContent = months[new Date().getMonth()] + ' ' + new Date().getFullYear();

// =============================================
// BOOKING MODAL
// =============================================
function openBooking(serviceName) {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderServiceList();
    goToStep(1);
    if (serviceName) {
        const match = SERVICES.find(s => s.name === serviceName);
        if (match) selectService(match.name);
    }
    const today = new Date();
    today.setDate(today.getDate() + 1);
    document.getElementById('bookingDate').min = today.toISOString().split('T')[0];
}

function closeBooking() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('open');
    document.body.style.overflow = '';
    selectedService = null;
    selectedDate = null;
    selectedTime = null;
    currentStep = 1;
}

function handleBackdropClick(e) {
    if (e.target === document.getElementById('bookingModal')) closeBooking();
}

function renderServiceList() {
    const list = document.getElementById('modalServiceList');
    const categories = [...new Set(SERVICES.map(s => s.category))];
    list.innerHTML = categories.map(cat => `
        <div style="margin-bottom:0.5rem">
            <p style="font-size:0.68rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--text-faint);margin-bottom:0.4rem;padding-left:0.25rem">${cat}</p>
            ${SERVICES.filter(s => s.category === cat).map(s => `
                <div class="msl-item ${selectedService === s.name ? 'selected' : ''}" onclick="selectService('${s.name.replace(/'/g,"\\'")}')">
                    <div class="msl-info">
                        <h5>${s.name}</h5>
                        <span>${s.duration}</span>
                    </div>
                    <span class="msl-price">${s.price}</span>
                </div>
            `).join('')}
        </div>
    `).join('');
}

function selectService(name) {
    selectedService = name;
    document.querySelectorAll('.msl-item').forEach(item => item.classList.remove('selected'));
    event?.target?.closest('.msl-item')?.classList.add('selected');
    renderServiceList();
    document.getElementById('nextBtn1').disabled = false;
}

function loadTimeSlots() {
    const dateInput = document.getElementById('bookingDate');
    selectedDate = dateInput.value;
    selectedTime = null;
    document.getElementById('nextBtn2').disabled = true;

    const d = new Date(selectedDate + 'T12:00:00');
    const day = d.getDay();
    const slots = day === 0 ? [] : day === 6 ?
        TIME_SLOTS.slice(0, 6) : TIME_SLOTS;

    const container = document.getElementById('timeSlots');
    if (!slots.length) {
        container.innerHTML = '<p class="ts-placeholder">Jocelyn is unavailable on Sundays. Please select another day.</p>';
        return;
    }
    const available = slots.filter((_, i) => i % 3 !== 1 || Math.random() > 0.2);
    container.innerHTML = available.map(t => `
        <div class="time-slot" onclick="selectTime(this, '${t}')">${t}</div>
    `).join('');
}

function selectTime(el, time) {
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
    el.classList.add('selected');
    selectedTime = time;
    document.getElementById('nextBtn2').disabled = false;
}

function goToStep(step) {
    document.querySelectorAll('.modal-step').forEach(s => s.classList.remove('active'));
    document.getElementById(`mstep-${step}`).classList.add('active');
    document.querySelectorAll('.msb-item').forEach((item, i) => {
        item.classList.remove('active', 'done');
        if (i + 1 === step) item.classList.add('active');
        if (i + 1 < step) item.classList.add('done');
    });
    currentStep = step;
    document.getElementById('modalBox').scrollTo({ top: 0, behavior: 'smooth' });
}

function confirmBooking() {
    const firstName = document.getElementById('bFirstName').value.trim();
    const lastName = document.getElementById('bLastName').value.trim();
    const email = document.getElementById('bEmail').value.trim();
    if (!firstName || !lastName || !email) {
        alert('Please fill in your first name, last name, and email to continue.');
        return;
    }
    const booking = {
        id: Date.now(),
        client: `${firstName} ${lastName}`,
        email,
        phone: document.getElementById('bPhone').value.trim(),
        service: selectedService,
        date: selectedDate,
        time: selectedTime,
        goals: document.getElementById('bGoals').value.trim(),
        referral: document.getElementById('bReferral').value,
        status: 'pending',
        createdAt: new Date().toISOString(),
    };
    const bookings = JSON.parse(localStorage.getItem('og_bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('og_bookings', JSON.stringify(bookings));

    document.getElementById('confirmedName').textContent = firstName;
    const d = new Date(selectedDate + 'T12:00:00');
    document.getElementById('bookingSummary').innerHTML = `
        <p><strong>Service:</strong> ${selectedService}</p>
        <p><strong>Date:</strong> ${d.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' })}</p>
        <p><strong>Time:</strong> ${selectedTime}</p>
        <p><strong>Email:</strong> ${email}</p>
    `;
    goToStep(4);
}

// =============================================
// NEWSLETTER
// =============================================
function subscribeNewsletter(e) {
    e.preventDefault();
    const name = document.getElementById('nlName').value.trim();
    const email = document.getElementById('nlEmail').value.trim();
    if (!name || !email) return;

    const subscribers = JSON.parse(localStorage.getItem('og_subscribers') || '[]');
    if (!subscribers.find(s => s.email === email)) {
        subscribers.push({ name, email, date: new Date().toISOString(), discountUsed: false });
        localStorage.setItem('og_subscribers', JSON.stringify(subscribers));
    }
    document.getElementById('newsletterForm').style.display = 'none';
    document.getElementById('nlSuccess').style.display = 'block';
}

// =============================================
// CONTACT FORM
// =============================================
function submitContact(e) {
    e.preventDefault();
    const msg = {
        name: document.getElementById('cName').value.trim(),
        email: document.getElementById('cEmail').value.trim(),
        phone: document.getElementById('cPhone').value.trim(),
        service: document.getElementById('cService').value,
        message: document.getElementById('cMessage').value.trim(),
        date: new Date().toISOString(),
    };
    const messages = JSON.parse(localStorage.getItem('og_messages') || '[]');
    messages.push(msg);
    localStorage.setItem('og_messages', JSON.stringify(messages));

    document.getElementById('cSuccess').style.display = 'block';
    e.target.reset();
    setTimeout(() => { document.getElementById('cSuccess').style.display = 'none'; }, 5000);
}

// ---- Page fade-in ----
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.4s ease';
        document.body.style.opacity = '1';
    }, 30);
});

// ---- Keyboard close ----
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeBooking();
});
