// 1. Navigation Logic
const views = {
    splash: document.getElementById('view-splash'),
    notice: document.getElementById('view-notice')
};

function showView(viewId) {
    // Hide all views
    Object.values(views).forEach(view => view.classList.remove('active'));
    // Show selected view
    document.getElementById(viewId).classList.add('active');
}

// Event Listeners for Navigation
document.getElementById('enter-btn').addEventListener('click', () => showView('view-notice'));
document.getElementById('view-splash').addEventListener('click', () => showView('view-notice'));

// 2. Language Toggle Logic
function setLang(lang) {
    // Update Buttons
    document.getElementById('lang-en').classList.toggle('active', lang === 'en');
    document.getElementById('lang-fil').classList.toggle('active', lang === 'fil');

    // Update Text Elements
    const elements = document.querySelectorAll('[data-en]');
    elements.forEach(el => {
        el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-fil');
    });
}

// 3. Status Bar Clock
function updateClock() {
    const now = new Date();
    const time = now.getHours().toString().padStart(2, '0') + ":" +
                 now.getMinutes().toString().padStart(2, '0');
    document.getElementById('status-time').textContent = time;
}
setInterval(updateClock, 1000);
updateClock();