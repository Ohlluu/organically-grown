// =============================================
// ORGANICALLY GROWN — Admin Dashboard Logic
// =============================================

// ---- Seed mock data if nothing exists ----
function seedData() {
    if (localStorage.getItem('og_seeded')) return;

    const mockBookings = [
        { id: 1001, client: 'Maya K.', email: 'maya.k@email.com', phone: '312-555-0101', service: 'Holistic Astrology Reading', date: '2026-04-22', time: '2:00 PM', status: 'confirmed', goals: 'Looking for clarity on my health and life path.', referral: 'Facebook (msIAMTHECURE)', createdAt: '2026-04-15T10:30:00Z' },
        { id: 1002, client: 'Tanya W.', email: 'tanyaw@email.com', phone: '312-555-0102', service: 'Monthly Juice Cleanse/Reset', date: '2026-04-24', time: '10:00 AM', status: 'pending', goals: '3-day cleanse to reset my system.', referral: 'Friend or family', createdAt: '2026-04-16T14:15:00Z' },
        { id: 1003, client: 'Regina L.', email: 'reginal@email.com', phone: '708-555-0103', service: 'BioScan Assessment', date: '2026-04-25', time: '11:00 AM', status: 'confirmed', goals: 'Want to understand what my body is missing.', referral: 'Google search', createdAt: '2026-04-17T09:00:00Z' },
        { id: 1004, client: 'Darnell H.', email: 'darnellh@email.com', phone: '773-555-0104', service: 'Coaching Session', date: '2026-04-23', time: '3:00 PM', status: 'confirmed', goals: 'Breaking cycles and building better habits.', referral: 'Facebook (JLHarrisPhD)', createdAt: '2026-04-17T11:20:00Z' },
        { id: 1005, client: 'Aaliyah M.', email: 'aaliyahm@email.com', phone: '312-555-0105', service: '1-Question Tarot Reading', date: '2026-04-26', time: '1:00 PM', status: 'pending', goals: 'Question about my career direction.', referral: 'Friend or family', createdAt: '2026-04-18T16:45:00Z' },
        { id: 1006, client: 'Carmen V.', email: 'carmenv@email.com', phone: '630-555-0106', service: 'Initial Holistic Wellness Consultation', date: '2026-04-21', time: '9:30 AM', status: 'completed', goals: 'New to holistic wellness, just getting started.', referral: 'Instagram', createdAt: '2026-04-10T08:30:00Z' },
        { id: 1007, client: 'Nadia T.', email: 'nadiat@email.com', phone: '708-555-0107', service: 'JUICED By Jocelyn Juice Plans', date: '2026-04-28', time: '10:00 AM', status: 'pending', goals: 'Weekly juice plan, 5 juices.', referral: 'Facebook (msIAMTHECURE)', createdAt: '2026-04-19T13:00:00Z' },
        { id: 1008, client: 'Brianna J.', email: 'briannoj@email.com', phone: '773-555-0108', service: 'Breaking Unhealthy Cycles', date: '2026-04-30', time: '4:00 PM', status: 'confirmed', goals: 'Need help with stress eating and sleep patterns.', referral: 'Google search', createdAt: '2026-04-19T15:30:00Z' },
    ];

    const mockSubscribers = [
        { name: 'Sarah M.', email: 'sarahm@email.com', date: '2026-04-01T09:00:00Z', discountUsed: true },
        { name: 'Jennifer B.', email: 'jenbrown@email.com', date: '2026-04-05T14:30:00Z', discountUsed: false },
        { name: 'Marcus T.', email: 'marcust@email.com', date: '2026-04-08T11:15:00Z', discountUsed: true },
        { name: 'Destiny P.', email: 'destinyp@email.com', date: '2026-04-10T16:20:00Z', discountUsed: false },
        { name: 'Latoya R.', email: 'latoyar@email.com', date: '2026-04-12T10:00:00Z', discountUsed: false },
        { name: 'Kevin W.', email: 'kevinw@email.com', date: '2026-04-14T08:45:00Z', discountUsed: false },
        { name: 'Monique S.', email: 'moniques@email.com', date: '2026-04-16T17:00:00Z', discountUsed: false },
        { name: 'Andre F.', email: 'andref@email.com', date: '2026-04-18T12:30:00Z', discountUsed: false },
    ];

    const mockMessages = [
        { name: 'Lisa D.', email: 'lisad@email.com', phone: '312-555-0200', service: 'BioScan Assessment', message: 'Hi Jocelyn! I saw your page on Facebook and I\'m really interested in the BioScan. Can you tell me more about how it works and what to expect?', date: '2026-04-17T10:30:00Z' },
        { name: 'Robert G.', email: 'robertg@email.com', phone: '', service: 'Monthly Juice Cleanse', message: 'Do you ship the juice cleanses or is it pickup only? I\'m in the Bolingbrook area. Also, do you have options for someone with diabetes?', date: '2026-04-18T14:00:00Z' },
        { name: 'Priya N.', email: 'priyan@email.com', phone: '630-555-0201', service: 'Holistic Astrology Reading', message: 'I\'ve never had an astrology reading before but I\'m curious. Is the session in person or can it be done virtually? And what information do you need from me?', date: '2026-04-19T09:15:00Z' },
    ];

    const mockNewsletters = [
        { subject: 'March Reset: Your Spring Cleanse Menu is Here 🌱', sentAt: '2026-03-01T10:00:00Z', recipients: 6 },
        { subject: 'February Juice Cleanse — Last Spots Available!', sentAt: '2026-02-15T10:00:00Z', recipients: 4 },
    ];

    localStorage.setItem('og_bookings', JSON.stringify(mockBookings));
    localStorage.setItem('og_subscribers', JSON.stringify(mockSubscribers));
    localStorage.setItem('og_messages', JSON.stringify(mockMessages));
    localStorage.setItem('og_newsletters', JSON.stringify(mockNewsletters));
    localStorage.setItem('og_seeded', '1');
}

// =============================================
// VIEWS
// =============================================
let currentView = 'dashboard';
let calYear, calMonth, selectedCalDate;

function showView(view, el) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sb-link').forEach(l => l.classList.remove('active'));
    document.getElementById(`view-${view}`).classList.add('active');
    if (el) el.classList.add('active');
    else document.querySelector(`[data-view="${view}"]`)?.classList.add('active');
    currentView = view;
    const titles = {
        dashboard: 'Overview', bookings: 'Bookings', calendar: 'Calendar',
        subscribers: 'Subscribers', newsletter: 'Newsletter',
        services: 'Services', messages: 'Messages'
    };
    document.getElementById('viewTitle').textContent = titles[view] || view;
    renderView(view);
    return false;
}

function renderView(view) {
    switch(view) {
        case 'dashboard': renderDashboard(); break;
        case 'bookings': renderBookings(); break;
        case 'calendar': renderCalendar(); break;
        case 'subscribers': renderSubscribers(); break;
        case 'newsletter': renderNewsletter(); break;
        case 'services': renderServices(); break;
        case 'messages': renderMessages(); break;
    }
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

// ---- Date in topbar ----
const now = new Date();
const topbarDateEl = document.getElementById('topbarDate');
if (topbarDateEl) {
    topbarDateEl.textContent = now.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' });
}

// =============================================
// DASHBOARD
// =============================================
function renderDashboard() {
    const bookings = getBookings();
    const subscribers = getSubscribers();
    const messages = getMessages();
    const pending = bookings.filter(b => b.status === 'pending');

    document.getElementById('totalBookings').textContent = bookings.length;
    document.getElementById('pendingBookings').textContent = pending.length;
    document.getElementById('totalSubscribers').textContent = subscribers.length;
    document.getElementById('totalMessages').textContent = messages.length;

    // Recent bookings
    const recentEl = document.getElementById('recentBookings');
    const recent = [...bookings].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0,5);
    recentEl.innerHTML = recent.length ? recent.map(b => `
        <div class="mini-booking-row">
            <div class="mbr-left">
                <div class="mbr-name">${b.client}</div>
                <div class="mbr-service">${b.service}</div>
            </div>
            <span class="mbr-date">${formatDate(b.date)}</span>
            <span class="status-badge status-${b.status}">${b.status}</span>
        </div>
    `).join('') : '<p style="color:var(--text-faint);font-size:0.875rem">No bookings yet.</p>';

    // Service breakdown
    const svcEl = document.getElementById('serviceBreakdown');
    const svcCounts = {};
    bookings.forEach(b => { svcCounts[b.service] = (svcCounts[b.service] || 0) + 1; });
    const maxCount = Math.max(...Object.values(svcCounts), 1);
    const sorted = Object.entries(svcCounts).sort((a,b) => b[1]-a[1]).slice(0,6);
    svcEl.innerHTML = sorted.length ? sorted.map(([svc, count]) => `
        <div class="service-bar-item">
            <span class="sbi-name">${svc.length > 28 ? svc.slice(0,28)+'…' : svc}</span>
            <div class="sbi-bar-wrap"><div class="sbi-bar" style="width:${(count/maxCount)*100}%"></div></div>
            <span class="sbi-count">${count}</span>
        </div>
    `).join('') : '<p style="color:var(--text-faint);font-size:0.875rem">No data yet.</p>';

    // Recent subscribers
    const subEl = document.getElementById('recentSubscribers');
    const recentSubs = [...subscribers].sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,5);
    subEl.innerHTML = recentSubs.length ? recentSubs.map(s => `
        <div class="mini-sub-row">
            <div>
                <div class="msr-name">${s.name}</div>
                <div class="msr-email">${s.email}</div>
            </div>
            <span class="msr-date">${formatDate(s.date)}</span>
        </div>
    `).join('') : '<p style="color:var(--text-faint);font-size:0.875rem">No subscribers yet.</p>';

    updateBadges();
}

function updateBadges() {
    const pending = getBookings().filter(b => b.status === 'pending').length;
    const msgCount = getMessages().length;
    const pb = document.getElementById('pendingBadge');
    const mb = document.getElementById('msgBadge');
    pb.textContent = pending;
    pb.classList.toggle('show', pending > 0);
    mb.textContent = msgCount;
    mb.classList.toggle('show', msgCount > 0);
}

// =============================================
// BOOKINGS
// =============================================
function renderBookings() {
    const search = (document.getElementById('bookingSearch')?.value || '').toLowerCase();
    const statusFilter = document.getElementById('statusFilter')?.value || '';
    let bookings = getBookings().filter(b => {
        const matchSearch = !search || b.client.toLowerCase().includes(search) || b.service.toLowerCase().includes(search) || b.email.toLowerCase().includes(search);
        const matchStatus = !statusFilter || b.status === statusFilter;
        return matchSearch && matchStatus;
    }).sort((a,b) => new Date(a.date+' '+a.time) - new Date(b.date+' '+b.time));

    const tbody = document.getElementById('bookingsTbody');
    const empty = document.getElementById('bookingsEmpty');
    if (!bookings.length) {
        tbody.innerHTML = '';
        empty.style.display = 'block';
        return;
    }
    empty.style.display = 'none';
    tbody.innerHTML = bookings.map(b => `
        <tr>
            <td>
                <div class="td-name">${b.client}</div>
                <div class="td-email">${b.email}</div>
            </td>
            <td class="td-service">${b.service}</td>
            <td>${formatDate(b.date)}</td>
            <td>${b.time || '—'}</td>
            <td><span class="status-badge status-${b.status}">${b.status}</span></td>
            <td>
                <div class="table-actions">
                    ${b.status === 'pending' ? `<button class="tbl-btn confirm" onclick="updateBookingStatus(${b.id}, 'confirmed')">Confirm</button>` : ''}
                    ${b.status !== 'completed' && b.status !== 'cancelled' ? `<button class="tbl-btn cancel" onclick="updateBookingStatus(${b.id}, 'cancelled')">Cancel</button>` : ''}
                    ${b.status === 'confirmed' ? `<button class="tbl-btn" onclick="updateBookingStatus(${b.id}, 'completed')">Done</button>` : ''}
                    <button class="tbl-btn delete" onclick="deleteBooking(${b.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function updateBookingStatus(id, status) {
    const bookings = getBookings();
    const i = bookings.findIndex(b => b.id === id);
    if (i !== -1) {
        bookings[i].status = status;
        saveBookings(bookings);
        renderBookings();
        renderDashboard();
    }
}

function deleteBooking(id) {
    if (!confirm('Delete this booking?')) return;
    const bookings = getBookings().filter(b => b.id !== id);
    saveBookings(bookings);
    renderBookings();
    renderDashboard();
}

let editingBookingId = null;

function openAddBooking(id) {
    editingBookingId = id || null;
    const modal = document.getElementById('addBookingModal');
    const serviceSelect = document.getElementById('abService');
    serviceSelect.innerHTML = SERVICES.map(s => `<option value="${s}">${s}</option>`).join('');

    if (id) {
        const b = getBookings().find(b => b.id === id);
        if (b) {
            document.getElementById('abClient').value = b.client;
            document.getElementById('abEmail').value = b.email;
            document.getElementById('abPhone').value = b.phone || '';
            document.getElementById('abService').value = b.service;
            document.getElementById('abDate').value = b.date;
            document.getElementById('abTime').value = b.time;
            document.getElementById('abStatus').value = b.status;
            document.getElementById('abNotes').value = b.goals || '';
            document.getElementById('bookingModalTitle').textContent = 'Edit Booking';
        }
    } else {
        document.getElementById('addBookingModal').querySelectorAll('input,select,textarea').forEach(el => el.value = '');
        document.getElementById('bookingModalTitle').textContent = 'Add Booking';
    }
    modal.classList.add('open');
}

function saveBooking() {
    const client = document.getElementById('abClient').value.trim();
    const email = document.getElementById('abEmail').value.trim();
    const service = document.getElementById('abService').value;
    const date = document.getElementById('abDate').value;
    if (!client || !email || !service || !date) {
        alert('Please fill in Client Name, Email, Service, and Date.');
        return;
    }
    const bookings = getBookings();
    if (editingBookingId) {
        const i = bookings.findIndex(b => b.id === editingBookingId);
        if (i !== -1) {
            bookings[i] = { ...bookings[i], client, email,
                phone: document.getElementById('abPhone').value.trim(),
                service, date,
                time: document.getElementById('abTime').value,
                status: document.getElementById('abStatus').value,
                goals: document.getElementById('abNotes').value.trim() };
        }
    } else {
        bookings.push({
            id: Date.now(), client, email,
            phone: document.getElementById('abPhone').value.trim(),
            service, date,
            time: document.getElementById('abTime').value,
            status: document.getElementById('abStatus').value,
            goals: document.getElementById('abNotes').value.trim(),
            createdAt: new Date().toISOString()
        });
    }
    saveBookings(bookings);
    closeAdminModal('addBookingModal');
    renderBookings();
    renderDashboard();
}

// =============================================
// CALENDAR
// =============================================
const SERVICES = [
    'Initial Holistic Wellness Consultation','30 Min Health & Wellness Consultation',
    'Coaching Session','Breaking Unhealthy Cycles','Call to Discuss Cleanse',
    'Monthly Juice Cleanse/Reset','JUICED By Jocelyn Juice Plans',
    'Holistic Astrology Reading','Holistic Astrology Experience Review',
    '1-Question Tarot Reading','BioScan Assessment'
];

function renderCalendar() {
    if (!calYear) { calYear = now.getFullYear(); calMonth = now.getMonth(); }
    const months = ['January','February','March','April','May','June',
        'July','August','September','October','November','December'];
    document.getElementById('calTitle').textContent = `${months[calMonth]} ${calYear}`;
    const grid = document.getElementById('calGrid');
    const bookings = getBookings();
    const first = new Date(calYear, calMonth, 1);
    const last = new Date(calYear, calMonth + 1, 0);
    const startDay = first.getDay();
    const days = [];
    for (let i = 0; i < startDay; i++) {
        const d = new Date(calYear, calMonth, -startDay + i + 1);
        days.push({ date: d, currentMonth: false });
    }
    for (let i = 1; i <= last.getDate(); i++) {
        days.push({ date: new Date(calYear, calMonth, i), currentMonth: true });
    }
    while (days.length % 7 !== 0) {
        const d = new Date(calYear, calMonth + 1, days.length - last.getDate() - startDay + 1);
        days.push({ date: d, currentMonth: false });
    }
    const todayStr = now.toISOString().split('T')[0];
    grid.innerHTML = days.map(({ date, currentMonth }) => {
        const ds = date.toISOString().split('T')[0];
        const dayBookings = bookings.filter(b => b.date === ds && b.status !== 'cancelled');
        const isToday = ds === todayStr;
        const isSelected = ds === selectedCalDate;
        return `
            <div class="cal-day${!currentMonth ? ' other-month' : ''}${isToday ? ' today' : ''}${isSelected ? ' selected' : ''}"
                onclick="selectCalDay('${ds}')">
                <span class="cal-day-num">${date.getDate()}</span>
                ${dayBookings.slice(0,2).map(b => `<span class="cal-event-dot">${b.time} ${b.client.split(' ')[0]}</span>`).join('')}
                ${dayBookings.length > 2 ? `<span class="cal-event-dot">+${dayBookings.length-2} more</span>` : ''}
            </div>
        `;
    }).join('');
}

function changeMonth(dir) {
    calMonth += dir;
    if (calMonth < 0) { calMonth = 11; calYear--; }
    if (calMonth > 11) { calMonth = 0; calYear++; }
    renderCalendar();
}

function selectCalDay(dateStr) {
    selectedCalDate = dateStr;
    renderCalendar();
    const bookings = getBookings().filter(b => b.date === dateStr && b.status !== 'cancelled')
        .sort((a,b) => a.time.localeCompare(b.time));
    const eventsEl = document.getElementById('calEvents');
    const d = new Date(dateStr + 'T12:00:00');
    const label = d.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' });
    eventsEl.innerHTML = `<h3>${label}</h3>` + (bookings.length ?
        bookings.map(b => `
            <div class="cal-event-item">
                <span class="cel-time">${b.time}</span>
                <div class="cel-info">
                    <strong>${b.client}</strong>
                    <span>${b.service}</span>
                </div>
                <span class="status-badge status-${b.status}">${b.status}</span>
            </div>
        `).join('') :
        '<p style="color:var(--text-faint);font-size:0.875rem;margin-top:0.5rem">No bookings on this day.</p>'
    );
}

// =============================================
// SUBSCRIBERS
// =============================================
function renderSubscribers() {
    const search = (document.getElementById('subSearch')?.value || '').toLowerCase();
    let subs = getSubscribers().filter(s =>
        !search || s.name.toLowerCase().includes(search) || s.email.toLowerCase().includes(search)
    ).sort((a,b) => new Date(b.date)-new Date(a.date));

    const tbody = document.getElementById('subsTbody');
    const empty = document.getElementById('subsEmpty');
    if (!subs.length) { tbody.innerHTML = ''; empty.style.display = 'block'; return; }
    empty.style.display = 'none';
    tbody.innerHTML = subs.map((s, i) => `
        <tr>
            <td class="td-name">${s.name}</td>
            <td>${s.email}</td>
            <td>${formatDate(s.date)}</td>
            <td><span class="status-badge ${s.discountUsed ? 'status-completed' : 'status-pending'}">${s.discountUsed ? 'Used' : 'Pending'}</span></td>
            <td>
                <div class="table-actions">
                    <button class="tbl-btn delete" onclick="removeSubscriber(${i})">Remove</button>
                </div>
            </td>
        </tr>
    `).join('');
    document.getElementById('nlTotalSubs') && (document.getElementById('nlTotalSubs').textContent = subs.length);
}

function removeSubscriber(index) {
    if (!confirm('Remove this subscriber?')) return;
    const subs = getSubscribers();
    subs.splice(index, 1);
    localStorage.setItem('og_subscribers', JSON.stringify(subs));
    renderSubscribers();
}

function exportSubscribers() {
    const subs = getSubscribers();
    const csv = 'Name,Email,Subscribed,Discount Used\n' +
        subs.map(s => `"${s.name}","${s.email}","${formatDate(s.date)}","${s.discountUsed ? 'Yes' : 'No'}"`).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'organically-grown-subscribers.csv';
    a.click();
    URL.revokeObjectURL(url);
}

// =============================================
// NEWSLETTER
// =============================================
function renderNewsletter() {
    const subs = getSubscribers();
    const nlEl = document.getElementById('nlTotalSubs');
    const nlActiveEl = document.getElementById('nlActiveSubs');
    if (nlEl) nlEl.textContent = subs.length;
    if (nlActiveEl) nlActiveEl.textContent = subs.length;

    const history = JSON.parse(localStorage.getItem('og_newsletters') || '[]');
    const histEl = document.getElementById('nlHistory');
    if (histEl) {
        histEl.innerHTML = history.length ? history.map(nl => `
            <div class="nl-history-item">
                <strong>${nl.subject}</strong>
                <span>Sent ${formatDate(nl.sentAt)} · ${nl.recipients} recipients</span>
            </div>
        `).join('') : '<p style="color:var(--text-faint);font-size:0.8rem">No newsletters sent yet.</p>';
    }
}

function sendNewsletter() {
    const subject = document.getElementById('nlSubject').value.trim();
    const body = document.getElementById('nlBody').value.trim();
    if (!subject || !body) { alert('Please add a subject and message.'); return; }
    const subs = getSubscribers();
    if (!subs.length) { alert('No subscribers to send to yet.'); return; }

    const history = JSON.parse(localStorage.getItem('og_newsletters') || '[]');
    history.unshift({ subject, body, sentAt: new Date().toISOString(), recipients: subs.length });
    localStorage.setItem('og_newsletters', JSON.stringify(history));

    const msgEl = document.getElementById('nlSentMsg');
    msgEl.className = 'nl-sent-msg success';
    msgEl.style.display = 'block';
    msgEl.innerHTML = `<i class="fas fa-check-circle"></i> Newsletter sent to <strong>${subs.length} subscribers</strong>! Love & Light 🌿`;
    document.getElementById('nlSubject').value = '';
    document.getElementById('nlBody').value = '';
    setTimeout(() => { msgEl.style.display = 'none'; }, 5000);
    renderNewsletter();
}

function saveDraft() {
    const subject = document.getElementById('nlSubject').value.trim();
    const body = document.getElementById('nlBody').value.trim();
    localStorage.setItem('og_nl_draft', JSON.stringify({ subject, body }));
    const msgEl = document.getElementById('nlSentMsg');
    msgEl.className = 'nl-sent-msg draft';
    msgEl.style.display = 'block';
    msgEl.innerHTML = '<i class="fas fa-save"></i> Draft saved successfully.';
    setTimeout(() => { msgEl.style.display = 'none'; }, 3000);
}

// =============================================
// SERVICES
// =============================================
const defaultServices = [
    { name: 'Initial Holistic Wellness Consultation', duration: '45 min', price: 'Free', category: 'Wellness Coaching', paused: false },
    { name: '30 Min Health & Wellness Consultation', duration: '30 min', price: '$45', category: 'Wellness Coaching', paused: false },
    { name: 'Coaching Session', duration: '60 min', price: '$85', category: 'Wellness Coaching', paused: false },
    { name: 'Breaking Unhealthy Cycles', duration: '45 min', price: '$65', category: 'Wellness Coaching', paused: false },
    { name: 'Call to Discuss Cleanse', duration: '20 min', price: 'Free', category: 'Juice Programs', paused: false },
    { name: 'Monthly Juice Cleanse/Reset', duration: 'Multi-day', price: 'From $75', category: 'Juice Programs', paused: false },
    { name: 'JUICED By Jocelyn Juice Plans', duration: 'Pickup', price: 'From $55', category: 'Juice Programs', paused: false },
    { name: 'Holistic Astrology Reading', duration: '60 min', price: '$95', category: 'Healing Arts', paused: false },
    { name: 'Holistic Astrology Experience Review', duration: '30 min', price: '$55', category: 'Healing Arts', paused: false },
    { name: '1-Question Tarot Reading', duration: 'Pre-recorded', price: '$35', category: 'Healing Arts', paused: false },
    { name: 'BioScan Assessment', duration: '60 min', price: '$120', category: 'Healing Arts', paused: false },
];

function getAdminServices() {
    return JSON.parse(localStorage.getItem('og_services') || JSON.stringify(defaultServices));
}

const catIcons = {
    'Wellness Coaching': 'fa-heart-pulse',
    'Juice Programs': 'fa-seedling',
    'Healing Arts': 'fa-star-and-crescent'
};

function renderServices() {
    const services = getAdminServices();
    const grid = document.getElementById('servicesAdmin');
    grid.innerHTML = services.map((s, i) => `
        <div class="sa-card${s.paused ? ' paused' : ''}">
            <div class="sa-icon"><i class="fas ${catIcons[s.category] || 'fa-leaf'}"></i></div>
            <div class="sa-info">
                <div class="sa-name">${s.name}</div>
                <div class="sa-meta">
                    <span class="sa-price">${s.price}</span>
                    <span class="sa-dur"><i class="fas fa-clock" style="font-size:0.65rem"></i> ${s.duration}</span>
                    <span class="sa-cat">${s.category}</span>
                </div>
                <div class="sa-actions">
                    <button class="sa-btn" onclick="editService(${i})"><i class="fas fa-pen"></i> Edit</button>
                    <button class="sa-btn pause" onclick="toggleServicePause(${i})">${s.paused ? '<i class="fas fa-play"></i> Activate' : '<i class="fas fa-pause"></i> Pause'}</button>
                    <button class="sa-btn" onclick="deleteService(${i})" style="color:var(--red)"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </div>
    `).join('');
}

function toggleServicePause(index) {
    const services = getAdminServices();
    services[index].paused = !services[index].paused;
    localStorage.setItem('og_services', JSON.stringify(services));
    renderServices();
}

function deleteService(index) {
    if (!confirm('Delete this service?')) return;
    const services = getAdminServices();
    services.splice(index, 1);
    localStorage.setItem('og_services', JSON.stringify(services));
    renderServices();
}

function editService(index) {
    const s = getAdminServices()[index];
    const newPrice = prompt('Edit price:', s.price);
    if (newPrice === null) return;
    const newDur = prompt('Edit duration:', s.duration);
    if (newDur === null) return;
    const services = getAdminServices();
    services[index].price = newPrice;
    services[index].duration = newDur;
    localStorage.setItem('og_services', JSON.stringify(services));
    renderServices();
}

function openAddService() {
    const name = prompt('Service name:');
    if (!name) return;
    const price = prompt('Price (e.g. $75 or Free):');
    if (!price) return;
    const duration = prompt('Duration (e.g. 60 min):');
    const category = prompt('Category (Wellness Coaching / Juice Programs / Healing Arts):') || 'Wellness Coaching';
    const services = getAdminServices();
    services.push({ name, price: price || 'Free', duration: duration || '—', category, paused: false });
    localStorage.setItem('og_services', JSON.stringify(services));
    renderServices();
}

// =============================================
// MESSAGES
// =============================================
function renderMessages() {
    const messages = getMessages();
    const listEl = document.getElementById('messagesList');
    const emptyEl = document.getElementById('messagesEmpty');
    if (!messages.length) { listEl.innerHTML = ''; emptyEl.style.display = 'block'; return; }
    emptyEl.style.display = 'none';
    listEl.innerHTML = messages.map((m, i) => `
        <div class="msg-card">
            <div class="msg-header">
                <div class="msg-sender">
                    <strong>${m.name}</strong>
                    <span>${m.email}${m.phone ? ' · ' + m.phone : ''}</span>
                </div>
                <span class="msg-date">${formatDateTime(m.date)}</span>
            </div>
            ${m.service ? `<span class="msg-service">${m.service}</span>` : ''}
            <p class="msg-body">${m.message}</p>
            <div class="msg-actions">
                <a href="mailto:${m.email}" class="tbl-btn confirm"><i class="fas fa-reply"></i> Reply</a>
                <button class="tbl-btn delete" onclick="deleteMessage(${i})"><i class="fas fa-trash"></i> Delete</button>
            </div>
        </div>
    `).join('');
}

function deleteMessage(index) {
    if (!confirm('Delete this message?')) return;
    const msgs = getMessages();
    msgs.splice(index, 1);
    localStorage.setItem('og_messages', JSON.stringify(msgs));
    renderMessages();
}

// =============================================
// MODAL HELPERS
// =============================================
function closeAdminModal(id) {
    document.getElementById(id).classList.remove('open');
}

// =============================================
// DATA HELPERS
// =============================================
function getBookings() { return JSON.parse(localStorage.getItem('og_bookings') || '[]'); }
function saveBookings(b) { localStorage.setItem('og_bookings', JSON.stringify(b)); }
function getSubscribers() { return JSON.parse(localStorage.getItem('og_subscribers') || '[]'); }
function getMessages() { return JSON.parse(localStorage.getItem('og_messages') || '[]'); }

function formatDate(str) {
    if (!str) return '—';
    const d = new Date(str.includes('T') ? str : str + 'T12:00:00');
    return d.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });
}
function formatDateTime(str) {
    if (!str) return '—';
    const d = new Date(str);
    return d.toLocaleDateString('en-US', { month:'short', day:'numeric' }) + ' · ' +
        d.toLocaleTimeString('en-US', { hour:'numeric', minute:'2-digit' });
}

// Draft restore
window.addEventListener('load', () => {
    const draft = localStorage.getItem('og_nl_draft');
    if (draft) {
        const { subject, body } = JSON.parse(draft);
        const subEl = document.getElementById('nlSubject');
        const bodyEl = document.getElementById('nlBody');
        if (subEl && subject) subEl.value = subject;
        if (bodyEl && body) bodyEl.value = body;
    }
});

// ---- INIT ----
seedData();
renderDashboard();
updateBadges();
