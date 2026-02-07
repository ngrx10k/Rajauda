const state = {
    currentTab: 'subjects',
    subjects: [
        { name: 'Physics', icon: '⚛️', color: 'cyan' },
        { name: 'Chemistry', icon: '🧪', color: 'magenta' },
        { name: 'Mathematics', icon: '📐', color: 'gold' },
        { name: 'Biology', icon: '🧬', color: 'green' },
        { name: 'Computer Science', icon: '💻', color: 'cyan' },
        { name: 'English', icon: '📖', color: 'magenta' }
    ],
    users: [
        { name: 'Rijan Dev', role: 'Developer', avatar: '👨‍💻' },
        { name: 'Class 11 Student', role: 'Explorer', avatar: '🎓' }
    ]
};

const dom = {
    contentArea: document.getElementById('content-area'),
    navItems: document.querySelectorAll('.nav-item'),
    indicator: document.querySelector('.nav-indicator')
};

function init() {
    setupNavigation();
    renderTab(state.currentTab);
    updateIndicator();
}

function setupNavigation() {
    dom.navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tab = item.dataset.tab;
            if (tab === state.currentTab) return;

            dom.navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            state.currentTab = tab;
            renderTab(tab);
            updateIndicator();
        });
    });
}

function updateIndicator() {
    const activeItem = document.querySelector('.nav-item.active');
    const navGlass = document.querySelector('.nav-glass');
    const rect = activeItem.getBoundingClientRect();
    const navRect = navGlass.getBoundingClientRect();

    dom.indicator.style.left = `${rect.left - navRect.left + (rect.width / 2) - 25}px`;
}

function renderTab(tab) {
    dom.contentArea.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'tab-content';

    if (tab === 'subjects') {
        renderSubjects(container);
    } else if (tab === 'rajauda') {
        renderRajauda(container);
    } else if (tab === 'users') {
        renderUsers(container);
    }

    dom.contentArea.appendChild(container);
}

function renderSubjects(container) {
    container.innerHTML = `
        <h2 style="margin-bottom: 20px; font-family: 'Orbitron'; font-size: 1.2rem;">Select Subject</h2>
        <div class="subject-grid">
            ${state.subjects.map(s => `
                <div class="subject-card">
                    <span class="icon">${s.icon}</span>
                    <h3>${s.name}</h3>
                </div>
            `).join('')}
        </div>
    `;
}

function renderUsers(container) {
    container.innerHTML = `
        <h2 style="margin-bottom: 20px; font-family: 'Orbitron'; font-size: 1.2rem;">User Profiles</h2>
        <div class="user-list" style="display: flex; flex-direction: column; gap: 15px;">
            ${state.users.map(u => `
                <div class="user-card" style="background: var(--glass-bg); border: 1px solid var(--glass-border); padding: 15px; border-radius: 15px; display: flex; align-items: center; gap: 15px;">
                    <span style="font-size: 2rem;">${u.avatar}</span>
                    <div>
                        <div style="font-family: 'Orbitron'; font-size: 0.9rem;">${u.name}</div>
                        <div style="font-size: 0.7rem; color: var(--neon-cyan);">${u.role}</div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderRajauda(container) {
    container.innerHTML = `
        <div class="chat-container">
            <div class="chat-messages" id="chat-messages">
                <div class="message bot">
                    Hello! I am Rajauda AI. How can I assist you with Class 11 today?
                </div>
            </div>
            <div class="chat-input-area">
                <input type="text" id="chat-input" class="chat-input" placeholder="Type a message..." autocomplete="off">
                <button id="send-btn" class="send-btn">➤</button>
            </div>
        </div>
    `;

    const input = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');

    sendBtn.addEventListener('click', () => handleChat());
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });
}

function handleChat() {
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');
    const text = input.value.trim();

    if (!text) return;

    // Add user message
    addMessage(text, 'user');
    input.value = '';

    // Simulate thinking
    const botMsg = addMessage('...', 'bot');

    // Call Gemini API
    if (window.geminiChat) {
        window.geminiChat(text, (response) => {
            botMsg.innerText = response;
            messages.scrollTop = messages.scrollHeight;
        });
    } else {
        setTimeout(() => {
            botMsg.innerText = "Gemini AI connection pending...";
        }, 1000);
    }
}

function addMessage(text, type) {
    const messages = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.className = `message ${type}`;
    div.innerText = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
}

window.addEventListener('resize', updateIndicator);
document.addEventListener('DOMContentLoaded', init);
