import { auth, onAuthStateChanged, signOut, ADMIN_EMAIL } from './auth.js';

function initCommon() {
    console.log("RAJAUDA_COMMON: Module synced.");

    // Auth Listener
    onAuthStateChanged(auth, (user) => {
        const isIndex = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');

        if (!user && !isIndex) {
            console.warn("NO_SESSION: Redirecting to Index Protocol...");
            window.location.href = 'index.html';
            return;
        }

        if (user) {
            console.log(`SESSION_ACTIVE: Logged in as ${user.email}`);

            // Handle Header Actions (Admin Link, Logout)
            const headerActions = document.getElementById('auth-header-actions');
            if (headerActions) {
                headerActions.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 15px;">
                        ${user.email === ADMIN_EMAIL ? '<a href="admin.html" class="admin-link visible">ADMIN CORE</a>' : ''}
                        <button id="logout-btn" style="background: none; border: 1px solid var(--glass-border); color: #fff; font-family: 'Orbitron'; font-size: 0.6rem; padding: 5px 12px; border-radius: 8px; cursor: pointer; transition: 0.3s; letter-spacing: 1px;">LOGOUT</button>
                    </div>
                `;

                const logoutBtn = document.getElementById('logout-btn');
                if (logoutBtn) {
                    logoutBtn.onclick = () => {
                        console.log("TERMINATING_SESSION...");
                        signOut(auth);
                    };
                }
            }
        }
    });

    // Handle Active Navigation State
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Mobile/Laptop responsive log
    if (window.innerWidth <= 768) {
        console.log("MOBILE_ADAPTIVE: HUD adjusted for android.");
    } else {
        console.log("DESKTOP_ADAPTIVE: HUD adjusted for laptop.");
    }
}

// Global Rejection Handler
window.addEventListener('unhandledrejection', (event) => {
    console.error('CRITICAL_REJECTION:', event.reason);
});

// Run Init
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCommon);
} else {
    initCommon();
}
