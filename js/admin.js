/* ============================================
   OLAMIDE PORTFOLIO - ADMIN DASHBOARD JS
   Complete Admin Functionality
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === CREDENTIALS (stored in localStorage, with defaults) ===
   // AFTER:
const DEFAULT_EMAIL = 'kabirolamide07043@gmail.com';
const DEFAULT_PASSWORD = 'Olamide12345@';

    function getCredentials() {
        return {
            email: localStorage.getItem('admin-email') || DEFAULT_EMAIL,
            password: localStorage.getItem('admin-password') || DEFAULT_PASSWORD
        };
    }

    // === LOGIN ===
    const loginScreen = document.getElementById('loginScreen');
    const adminDashboard = document.getElementById('adminDashboard');
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');
    const togglePassword = document.getElementById('togglePassword');

    // Check if already logged in
    if (sessionStorage.getItem('admin-logged-in') === 'true') {
        showDashboard();
    }

    // Toggle password visibility
    togglePassword.addEventListener('click', () => {
        const input = document.getElementById('loginPassword');
        const icon = togglePassword.querySelector('i');
        if (input.type === 'password') {
            input.type = 'text';
            icon.className = 'fas fa-eye-slash';
        } else {
            input.type = 'password';
            icon.className = 'fas fa-eye';
        }
    });

    // Login form submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const creds = getCredentials();

        if (email === creds.email && password === creds.password) {
            sessionStorage.setItem('admin-logged-in', 'true');
            loginError.textContent = '';
            showDashboard();
            showToast('success', 'Welcome Back!', 'You have successfully logged in.');
        } else {
            loginError.textContent = '❌ Invalid email or password. Please try again.';
            loginForm.classList.add('shake');
            setTimeout(() => loginForm.classList.remove('shake'), 600);
        }
    });

    function showDashboard() {
        loginScreen.style.display = 'none';
        adminDashboard.style.display = 'flex';
        loadDashboardData();
    }

    // === LOGOUT ===
    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('admin-logged-in');
        location.reload();
    });

    // === THEME TOGGLE ===
    const adminThemeToggle = document.getElementById('adminThemeToggle');
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateAdminThemeIcon(savedTheme);

    adminThemeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('portfolio-theme', next);
        updateAdminThemeIcon(next);
    });

    function updateAdminThemeIcon(theme) {
        const icon = adminThemeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // === SIDEBAR NAVIGATION ===
    const sidebarLinks = document.querySelectorAll('.sidebar-link[data-page]');

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            switchPage(page);
        });
    });

    window.switchPage = function(pageName) {
        // Update active link
        sidebarLinks.forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.sidebar-link[data-page="${pageName}"]`);
        if (activeLink) activeLink.classList.add('active');

        // Show page
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const page = document.getElementById(`page-${pageName}`);
        if (page) page.classList.add('active');

        // Refresh data
        if (pageName === 'projects') renderProjectsTable();
        if (pageName === 'messages') renderMessages();
        if (pageName === 'dashboard') loadDashboardData();

        // Close mobile sidebar
        document.getElementById('sidebar').classList.remove('open');
    };

    // === MOBILE SIDEBAR ===
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    const sidebarToggleBtn = document.getElementById('sidebarToggle');

    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    sidebarToggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024) {
            if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });

    // === PROJECTS MANAGEMENT ===
    const defaultProjects = [
        {
            id: 1,
            title: 'E-Commerce Platform',
            category: 'web',
            description: 'A modern e-commerce website with beautiful UI and seamless shopping experience.',
            tags: ['HTML', 'CSS', 'JavaScript', 'React'],
            image: '',
            link: '#'
        },
        {
            id: 2,
            title: 'Finance Dashboard',
            category: 'ui',
            description: 'Clean and intuitive financial dashboard with real-time data visualization.',
            tags: ['Figma', 'UI/UX', 'Prototyping'],
            image: '',
            link: '#'
        },
        {
            id: 3,
            title: 'Restaurant Brand Identity',
            category: 'branding',
            description: 'Complete brand identity design for a high-end restaurant chain.',
            tags: ['Branding', 'Logo Design', 'Print'],
            image: '',
            link: '#'
        },
        {
            id: 4,
            title: 'Fitness Tracking App',
            category: 'mobile',
            description: 'Mobile app design for fitness tracking with gamification elements.',
            tags: ['Mobile', 'UI/UX', 'App Design'],
            image: '',
            link: '#'
        },
        {
            id: 5,
            title: 'Corporate Website',
            category: 'web',
            description: 'Professional corporate website with modern design and animations.',
            tags: ['HTML', 'CSS', 'WordPress'],
            image: '',
            link: '#'
        },
        {
            id: 6,
            title: 'Social Media App UI',
            category: 'ui',
            description: 'Social media application interface design with dark and light themes.',
            tags: ['Figma', 'UI Design', 'Mobile'],
            image: '',
            link: '#'
        }
    ];

    function getProjects() {
        return JSON.parse(localStorage.getItem('portfolio-projects')) || defaultProjects;
    }

    function saveProjects(projects) {
        localStorage.setItem('portfolio-projects', JSON.stringify(projects));
    }

    // Render Projects Table
    function renderProjectsTable() {
        const projects = getProjects();
        const tbody = document.getElementById('projectsBody');

        if (projects.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4">
                        <div class="empty-state small">
                            <i class="fas fa-briefcase"></i>
                            <p>No projects yet. Add your first project!</p>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = projects.map(project => `
            <tr>
                <td>
                    <div class="project-cell">
                        <div class="project-thumb">
                            ${project.image ? 
                                `<img src="${project.image}" alt="${project.title}">` : 
                                `<i class="fas fa-image"></i>`
                            }
                        </div>
                        <div class="project-cell-info">
                            <h4>${project.title}</h4>
                            <p>${project.description}</p>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="category-badge ${project.category}">${project.category}</span>
                </td>
                <td>
                    <div class="tag-pills">
                        ${project.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join('')}
                    </div>
                </td>
                <td>
                    <div class="action-btns">
                        <button class="action-btn edit" onclick="editProject(${project.id})" title="Edit">
                            <i class="fas fa-pen"></i>
                        </button>
                        <button class="action-btn delete" onclick="deleteProject(${project.id})" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Add Project Button
    const addProjectBtn = document.getElementById('addProjectBtn');
    const projectFormModal = document.getElementById('projectFormModal');
    const projectForm = document.getElementById('projectForm');
    const closeProjectForm = document.getElementById('closeProjectForm');
    const cancelProject = document.getElementById('cancelProject');
    const imageUploadArea = document.getElementById('imageUploadArea');
    const projectImageFile = document.getElementById('projectImageFile');
    const imagePreview = document.getElementById('imagePreview');
    const uploadPlaceholder = document.getElementById('uploadPlaceholder');

    addProjectBtn.addEventListener('click', () => {
        document.getElementById('projectFormTitle').textContent = 'Add Project';
        projectForm.reset();
        document.getElementById('projectId').value = '';
        imagePreview.style.display = 'none';
        uploadPlaceholder.style.display = 'flex';
        projectFormModal.classList.add('active');
    });

    closeProjectForm.addEventListener('click', () => {
        projectFormModal.classList.remove('active');
    });

    cancelProject.addEventListener('click', () => {
        projectFormModal.classList.remove('active');
    });

    projectFormModal.addEventListener('click', (e) => {
        if (e.target === projectFormModal) projectFormModal.classList.remove('active');
    });

    // Image Upload
    imageUploadArea.addEventListener('click', () => {
        projectImageFile.click();
    });

    projectImageFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                showToast('error', 'File Too Large', 'Please select an image under 5MB.');
                return;
            }
            const reader = new FileReader();
            reader.onload = (event) => {
                imagePreview.src = event.target.result;
                imagePreview.style.display = 'block';
                uploadPlaceholder.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });

    // Save Project
    projectForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const projects = getProjects();
        const idField = document.getElementById('projectId').value;

        const projectData = {
            id: idField ? parseInt(idField) : Date.now(),
            title: document.getElementById('projectTitle').value,
            category: document.getElementById('projectCategory').value,
            description: document.getElementById('projectDescription').value,
            tags: document.getElementById('projectTags').value.split(',').map(t => t.trim()).filter(t => t),
            link: document.getElementById('projectLink').value || '#',
            image: imagePreview.style.display !== 'none' ? imagePreview.src : ''
        };

        if (idField) {
            // Edit existing
            const index = projects.findIndex(p => p.id === parseInt(idField));
            if (index !== -1) {
                // Keep existing image if no new one uploaded
                if (!projectData.image && projects[index].image) {
                    projectData.image = projects[index].image;
                }
                projects[index] = projectData;
            }
            showToast('success', 'Project Updated', 'Your project has been updated successfully.');
        } else {
            // Add new
            projects.push(projectData);
            showToast('success', 'Project Added', 'Your project has been added to the portfolio.');
        }

        saveProjects(projects);
        renderProjectsTable();
        projectFormModal.classList.remove('active');
        loadDashboardData();
    });

    // Edit Project
    window.editProject = function(id) {
        const projects = getProjects();
        const project = projects.find(p => p.id === id);
        if (!project) return;

        document.getElementById('projectFormTitle').textContent = 'Edit Project';
        document.getElementById('projectId').value = project.id;
        document.getElementById('projectTitle').value = project.title;
        document.getElementById('projectCategory').value = project.category;
        document.getElementById('projectDescription').value = project.description;
        document.getElementById('projectTags').value = project.tags.join(', ');
        document.getElementById('projectLink').value = project.link || '';

        if (project.image) {
            imagePreview.src = project.image;
            imagePreview.style.display = 'block';
            uploadPlaceholder.style.display = 'none';
        } else {
            imagePreview.style.display = 'none';
            uploadPlaceholder.style.display = 'flex';
        }

        projectFormModal.classList.add('active');
    };

    // Delete Project
    window.deleteProject = function(id) {
        if (!confirm('Are you sure you want to delete this project?')) return;

        let projects = getProjects();
        projects = projects.filter(p => p.id !== id);
        saveProjects(projects);
        renderProjectsTable();
        loadDashboardData();
        showToast('info', 'Project Deleted', 'The project has been removed from your portfolio.');
    };

    // === MESSAGES MANAGEMENT ===
    function getMessages() {
        return JSON.parse(localStorage.getItem('portfolio-messages')) || [];
    }

    function saveMessages(messages) {
        localStorage.setItem('portfolio-messages', JSON.stringify(messages));
    }

    function renderMessages() {
        const messages = getMessages();
        const messagesList = document.getElementById('messagesList');
        const msgBadge = document.getElementById('msgBadge');
        const notifDot = document.getElementById('notifDot');

        const unreadCount = messages.filter(m => !m.read).length;
        msgBadge.textContent = unreadCount;
        msgBadge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
        notifDot.classList.toggle('active', unreadCount > 0);

        if (messages.length === 0) {
            messagesList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <h3>No Messages</h3>
                    <p>Messages from your contact form will appear here.</p>
                </div>
            `;
            return;
        }

        messagesList.innerHTML = messages.map(msg => `
            <div class="message-item ${!msg.read ? 'unread' : ''}" onclick="viewMessage(${msg.id})">
                <div class="message-avatar">${msg.name.charAt(0).toUpperCase()}</div>
                <div class="message-content">
                    <h4>${msg.name}</h4>
                    <div class="message-subject">${msg.subject}</div>
                    <div class="message-excerpt">${msg.message}</div>
                </div>
                <div class="message-meta">
                    <span class="message-date">${formatDate(msg.date)}</span>
                    <button class="message-delete" onclick="event.stopPropagation(); deleteMessage(${msg.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    // View Message
    window.viewMessage = function(id) {
        const messages = getMessages();
        const msg = messages.find(m => m.id === id);
        if (!msg) return;

        // Mark as read
        msg.read = true;
        saveMessages(messages);
        renderMessages();

        const detailContent = document.getElementById('messageDetailContent');
        detailContent.innerHTML = `
            <div class="detail-header">
                <div class="detail-avatar">${msg.name.charAt(0).toUpperCase()}</div>
                <div class="detail-info">
                    <h4>${msg.name}</h4>
                    <p>${msg.email}</p>
                </div>
            </div>
            <div class="detail-subject">${msg.subject}</div>
            <div class="detail-body">${msg.message}</div>
            <div class="detail-date">Received: ${new Date(msg.date).toLocaleString()}</div>
            <a href="mailto:${msg.email}?subject=Re: ${msg.subject}" class="reply-btn">
                <i class="fas fa-reply"></i>
                <span>Reply via Email</span>
            </a>
        `;

        document.getElementById('messageDetailModal').classList.add('active');
    };

    document.getElementById('closeMessageDetail').addEventListener('click', () => {
        document.getElementById('messageDetailModal').classList.remove('active');
    });

    document.getElementById('messageDetailModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            document.getElementById('messageDetailModal').classList.remove('active');
        }
    });

    // Delete Message
    window.deleteMessage = function(id) {
        let messages = getMessages();
        messages = messages.filter(m => m.id !== id);
        saveMessages(messages);
        renderMessages();
        loadDashboardData();
        showToast('info', 'Message Deleted', 'The message has been removed.');
    };

    // Clear All Messages
    document.getElementById('clearMessagesBtn').addEventListener('click', () => {
        if (!confirm('Are you sure you want to delete all messages? This cannot be undone.')) return;
        localStorage.removeItem('portfolio-messages');
        renderMessages();
        loadDashboardData();
        showToast('info', 'Messages Cleared', 'All messages have been deleted.');
    });

       // === PROFILE FORM ===
    const profileForm = document.getElementById('profileForm');

    // Load saved profile into form
    function loadProfileForm() {
        const profile = JSON.parse(localStorage.getItem('portfolio-profile') || '{}');
        const map = {
            profileName: profile.name || '',
            profileTitle: profile.title || '',
            profileEmail: profile.email || '',
            profilePhone: profile.phone || '',
            profileLocation: profile.location || '',
            profileBio: profile.bio || '',
            profileGithub: profile.github || '',
            profileLinkedin: profile.linkedin || '',
            profileTwitter: profile.twitter || '',
            profileDribbble: profile.dribbble || ''
        };
        Object.keys(map).forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = map[id];
        });
    }

    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const profile = {
            name: document.getElementById('profileName')?.value || '',
            title: document.getElementById('profileTitle')?.value || '',
            email: document.getElementById('profileEmail')?.value || '',
            phone: document.getElementById('profilePhone')?.value || '',
            location: document.getElementById('profileLocation')?.value || '',
            bio: document.getElementById('profileBio')?.value || '',
            github: document.getElementById('profileGithub')?.value || '',
            linkedin: document.getElementById('profileLinkedin')?.value || '',
            twitter: document.getElementById('profileTwitter')?.value || '',
            dribbble: document.getElementById('profileDribbble')?.value || ''
        };

        localStorage.setItem('portfolio-profile', JSON.stringify(profile));
        loadDashboardData();
        showToast('success', 'Profile Saved', 'Your profile information has been updated.');
    });

    // === SETTINGS / CHANGE CREDENTIALS ===
    const settingsForm = document.getElementById('settingsForm');
    if (settingsForm) {
        settingsForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const currentPassword = document.getElementById('currentPassword')?.value || '';
            const newEmail = document.getElementById('newEmail')?.value || '';
            const newPassword = document.getElementById('newPassword')?.value || '';
            const confirmPassword = document.getElementById('confirmPassword')?.value || '';
            const creds = getCredentials();

            if (currentPassword !== creds.password) {
                showToast('error', 'Wrong Password', 'Current password is incorrect.');
                return;
            }

            if (newPassword && newPassword !== confirmPassword) {
                showToast('error', 'Mismatch', 'New password and confirmation do not match.');
                return;
            }

            if (newEmail) {
                localStorage.setItem('admin-email', newEmail);
            }
            if (newPassword) {
                localStorage.setItem('admin-password', newPassword);
            }

            settingsForm.reset();
            showToast('success', 'Settings Updated', 'Your login credentials have been changed.');
        });
    }

    // === DASHBOARD DATA ===
    function loadDashboardData() {
        const projects = getProjects();
        const messages = getMessages();
        const profile = JSON.parse(localStorage.getItem('portfolio-profile') || '{}');

        const totalProjects = document.getElementById('totalProjects');
        const totalMessages = document.getElementById('totalMessages');
        const unreadMessages = document.getElementById('unreadMessages');
        const profileNameDisplay = document.getElementById('dashProfileName');

        if (totalProjects) totalProjects.textContent = projects.length;
        if (totalMessages) totalMessages.textContent = messages.length;
        if (unreadMessages) unreadMessages.textContent = messages.filter(m => !m.read).length;
        if (profileNameDisplay) profileNameDisplay.textContent = profile.name || 'Olamide';

        // Recent messages preview on dashboard
        const recentContainer = document.getElementById('recentMessages');
        if (recentContainer) {
            const recent = [...messages].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
            if (recent.length === 0) {
                recentContainer.innerHTML = `
                    <div class="empty-state small">
                        <i class="fas fa-inbox"></i>
                        <p>No messages yet</p>
                    </div>
                `;
            } else {
                recentContainer.innerHTML = recent.map(msg => `
                    <div class="recent-msg ${!msg.read ? 'unread' : ''}" onclick="switchPage('messages'); viewMessage(${msg.id});">
                        <div class="message-avatar">${msg.name.charAt(0).toUpperCase()}</div>
                        <div>
                            <strong>${msg.name}</strong>
                            <p>${msg.subject}</p>
                        </div>
                        <span>${formatDate(msg.date)}</span>
                    </div>
                `).join('');
            }
        }

        // Recent projects preview
        const recentProjects = document.getElementById('recentProjects');
        if (recentProjects) {
            const list = projects.slice(0, 4);
            recentProjects.innerHTML = list.length ? list.map(p => `
                <div class="recent-project">
                    <div class="project-thumb">
                        ${p.image ? `<img src="${p.image}" alt="">` : `<i class="fas fa-image"></i>`}
                    </div>
                    <div>
                        <strong>${p.title}</strong>
                        <span class="category-badge ${p.category}">${p.category}</span>
                    </div>
                </div>
            `).join('') : `<p class="text-muted">No projects yet</p>`;
        }

        renderMessages();
    }

    // === HELPERS ===
    function formatDate(dateStr) {
        const d = new Date(dateStr);
        if (isNaN(d.getTime())) return '';
        const now = new Date();
        const diff = (now - d) / 1000;
        if (diff < 60) return 'Just now';
        if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
        if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
        if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
        return d.toLocaleDateString();
    }

    function showToast(type, title, message) {
        let container = document.getElementById('toastContainer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toastContainer';
            container.style.cssText = 'position:fixed;top:20px;right:20px;z-index:99999;display:flex;flex-direction:column;gap:10px;';
            document.body.appendChild(container);
        }

        const icons = {
            success: 'fa-check-circle',
            error: 'fa-times-circle',
            info: 'fa-info-circle'
        };

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.style.cssText = `
            min-width:280px;max-width:360px;padding:14px 18px;border-radius:12px;
            background:var(--card-bg,#1e1e2e);color:var(--text,#fff);
            box-shadow:0 8px 30px rgba(0,0,0,.25);display:flex;gap:12px;align-items:flex-start;
            animation:slideIn .3s ease;border-left:4px solid ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
        `;
        toast.innerHTML = `
            <i class="fas ${icons[type] || icons.info}" style="margin-top:2px;"></i>
            <div style="flex:1">
                <strong style="display:block;margin-bottom:2px;">${title}</strong>
                <span style="opacity:.85;font-size:.9em;">${message}</span>
            </div>
            <button style="background:none;border:none;color:inherit;cursor:pointer;opacity:.6;" aria-label="Close">&times;</button>
        `;
        toast.querySelector('button').onclick = () => toast.remove();
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity .3s';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // Inject toast animation once
    if (!document.getElementById('toastAnimStyle')) {
        const style = document.createElement('style');
        style.id = 'toastAnimStyle';
        style.textContent = `@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}`;
        document.head.appendChild(style);
    }

    // === INITIAL LOAD ===
    loadProfileForm();
    if (sessionStorage.getItem('admin-logged-in') === 'true') {
        loadDashboardData();
        renderProjectsTable();
    }
});