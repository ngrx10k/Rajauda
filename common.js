import { auth, onAuthStateChanged, signOut, ADMIN_EMAIL } from './auth.js';

function initCommon() {
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            window.location.href = 'index.html';
            return;
        }

        // Handle Header
        const headerActions = document.getElementById('auth-header-actions');
        if (headerActions) {
            headerActions.innerHTML = `
                <div style="display: flex; align-items: center; gap: 15px;">
                    ${user.email === ADMIN_EMAIL ? '<a href="admin.html" class="admin-link visible">ADMIN CORE</a>' : ''}
                    <span style="font-size: 0.7rem; opacity: 0.6; display: none;" class="laptop-only">${user.email}</span>
                    <button id="logout-btn" style="background: none; border: 1px solid var(--glass-border); color: #fff; font-family: var(--font-hud); font-size: 0.6rem; padding: 5px 10px; border-radius: 5px; cursor: pointer;">LOGOUT</button>
                </div>
            `;

            document.getElementById('logout-btn').onclick = () => signOut(auth);
        }
    });

    // Handle Active Nav
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

document.addEventListener('DOMContentLoaded', initCommon);
