// View Navigation Logic
function navigateTo(view) {
    // Hide all views
    document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
    
    // Show requested view
    document.getElementById(`view-${view}`).classList.remove('hidden');
    
    // Re-initialize icons if entering dashboard
    if (view === 'dashboard') {
        lucide.createIcons();
        showModule('Overview');
    }
}

function handleLogin(e) {
    e.preventDefault();
    // Simple simulation of login
    navigateTo('dashboard');
}

function showModule(moduleName) {
    const title = document.getElementById('module-title');
    const desc = document.getElementById('module-desc');
    const grid = document.getElementById('overview-grid');
    const mgmt = document.getElementById('management-view');
    const sidebar = document.querySelector('aside');
    const header = document.querySelector('.portal-header');

    if (moduleName === 'Overview') {
        title.innerText = "System Portal";
        desc.innerText = "Select a dedicated workspace to begin.";
        grid.classList.remove('hidden');
        mgmt.classList.add('hidden');
        sidebar.classList.add('hidden');
        header.classList.remove('hidden');
    } else if (moduleName === 'Management') {
        title.innerText = "Module Management";
        desc.innerText = "Configure access control and visibility.";
        grid.classList.add('hidden');
        mgmt.classList.remove('hidden');
        sidebar.classList.add('hidden');
        header.classList.remove('hidden');
        lucide.createIcons();
    } else {
        mgmt.classList.add('hidden');
        title.innerText = moduleName;
        grid.classList.add('hidden');
        sidebar.classList.remove('hidden');
        lucide.createIcons();
        desc.innerHTML = `
            <div class="mt-8 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-lg">
                <div class="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 class="font-bold text-slate-800 italic">${moduleName} Active Records</h3>
                    <button class="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm">+ Add Entry</button>
                </div>
                <div class="p-12 text-center text-slate-400 bg-slate-50/50">
                    <div class="text-5xl mb-4">📂</div>
                    <p class="text-lg">Database synchronization in progress for <strong>${moduleName}</strong>...</p>
                    <p class="text-xs mt-2 uppercase tracking-tighter">API Endpoint: /v1/mgmt/${moduleName.toLowerCase().replace(' ', '-')}</p>
                </div>
            </div>
        `;
    }
}

// Scroll Reveal Logic
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

function initScrollReveal() {
    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });
}

// Initialize icons for the landing page
lucide.createIcons();
initScrollReveal();