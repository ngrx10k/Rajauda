import { auth, onAuthStateChanged, signOut, ADMIN_EMAIL } from './auth.js';

// --- Translation Engine ---
const translations = {
    en: {
        subjects: "SUBJECTS",
        rajauda: "RAJAUDA",
        user: "USER",
        logout: "LOGOUT",
        admin_core: "ADMIN CORE",
        initialize: "INITIALIZE PROTOCOL",
        identity: "NETWORK IDENTITY (EMAIL)",
        access_key: "ACCESS KEY (PASSWORD)",
        authorize: "AUTHORIZE ACCESS",
        google_btn: "CONTINUE WITH RAJAUDA",
        sync_enabled: "AUTO-SYNC ENABLED: CREATES CORE IF NOT DETECTED",
        subject_english: "SUBJECT: ENGLISH",
        english_desc: "Linguistics, literature, and communication protocols.",
        language_switch: "नेपाली",
        essay_title: "PROBABLE ESSAY CORE",
        grammar_title: "GRAMMAR NEXUS",
        back_btn: "BACK"
    },
    ne: {
        subjects: "विषयहरू",
        rajauda: "राजौडा",
        user: "प्रयोगकर्ता",
        logout: "बाहिरिनुहोस्",
        admin_core: "प्रशासक कोर",
        initialize: "प्रोटोकल सुरु गर्नुहोस्",
        identity: "नेटवर्क पहिचान (इमेल)",
        access_key: "पहुँच कुञ्जी (पासवर्ड)",
        authorize: "पहुँच अनुमति दिनुहोस्",
        google_btn: "राजौडासँग जारी राख्नुहोस्",
        sync_enabled: "अटो-सिङ्क सक्षम: कोर नभेटिएमा सिर्जना गर्दछ",
        subject_english: "विषय: अंग्रेजी",
        english_desc: "भाषाविज्ञान, साहित्य, र संचार प्रोटोकलहरू।",
        language_switch: "English",
        essay_title: "सम्भावित निबन्ध कोर",
        grammar_title: "व्याकरण नेक्सस",
        back_btn: "फिर्ता"
    }
};

let currentLang = localStorage.getItem('rajauda_lang') || 'en';

function applyTranslations() {
    const texts = translations[currentLang];

    // Bottom Nav
    const navLinks = document.querySelectorAll('.nav-link span');
    if (navLinks.length >= 3) {
        navLinks[0].innerText = texts.subjects;
        navLinks[1].innerText = texts.rajauda;
        navLinks[2].innerText = texts.user;
    }

    // Header Logo & Admin Link
    const adminLink = document.querySelector('.admin-link');
    if (adminLink) adminLink.innerText = texts.admin_core;

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.innerText = texts.logout;

    // Subject English Header
    const englishHeader = document.querySelector('h2.subject-title');
    if (englishHeader) englishHeader.innerText = texts.subject_english;

    // Language Toggle Button Text
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) langBtn.innerText = texts.language_switch;

    // Data-translate attributes (if any)
    document.querySelectorAll('[data-t]').forEach(el => {
        const key = el.getAttribute('data-t');
        if (texts[key]) el.innerText = texts[key];
    });

    console.log(`GLOBALIZATION: Applied ${currentLang.toUpperCase()} protocols.`);
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ne' : 'en';
    localStorage.setItem('rajauda_lang', currentLang);
    applyTranslations();
}

function initCommon() {
    console.log("RAJAUDA_COMMON: Module synced.");

    // Auth Listener
    onAuthStateChanged(auth, (user) => {
        const isIndex = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');

        if (!user && !isIndex) {
            window.location.href = 'index.html';
            return;
        }

        if (user) {
            const headerActions = document.getElementById('auth-header-actions');
            if (headerActions) {
                headerActions.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <button id="lang-toggle-btn" class="glass-btn" style="font-size: 0.6rem; padding: 5px 10px;">${translations[currentLang].language_switch}</button>
                        ${user.email === ADMIN_EMAIL ? '<a href="admin.html" class="admin-link visible">ADMIN CORE</a>' : ''}
                        <button id="logout-btn" class="glass-btn" style="font-size: 0.6rem; padding: 5px 12px;">LOGOUT</button>
                    </div>
                `;

                document.getElementById('lang-toggle-btn').onclick = toggleLanguage;

                const logoutBtn = document.getElementById('logout-btn');
                if (logoutBtn) {
                    logoutBtn.onclick = () => signOut(auth);
                }
            }
        }
    });

    // Navigation State
    const currentPath = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPath) link.classList.add('active');
        else link.classList.remove('active');
    });

    applyTranslations();
}

// Global Rejection Handler
window.addEventListener('unhandledrejection', (event) => {
    console.error('CRITICAL_REJECTION:', event.reason);
});

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCommon);
} else {
    initCommon();
}
