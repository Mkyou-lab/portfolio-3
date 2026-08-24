/* ============================================
   OLAMIDE PORTFOLIO - MAIN JAVASCRIPT
   Smooth Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === PRELOADER ===
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1500);
    });

    // Fallback - hide preloader after 4 seconds
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 4000);

    // === CUSTOM CURSOR ===
    const cursorDot = document.getElementById('cursorDot');
    const cursorOutline = document.getElementById('cursorOutline');

    if (cursorDot && cursorOutline) {
        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX - 4 + 'px';
            cursorDot.style.top = mouseY - 4 + 'px';
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;
            cursorOutline.style.left = outlineX - 20 + 'px';
            cursorOutline.style.top = outlineY - 20 + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effect on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .skill-card, .service-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.style.transform = 'scale(2)';
                cursorOutline.style.width = '60px';
                cursorOutline.style.height = '60px';
                cursorOutline.style.opacity = '0.3';
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.style.transform = 'scale(1)';
                cursorOutline.style.width = '40px';
                cursorOutline.style.height = '40px';
                cursorOutline.style.opacity = '0.5';
            });
        });
    }

    // === THEME TOGGLE ===
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('portfolio-theme', next);
        updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // === NAVBAR ===
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    });

    // === TYPEWRITER EFFECT ===
    const typewriterEl = document.getElementById('typewriter');
    const roles = [
        'Creative Designer',
        'Web Developer',
        'UI/UX Expert',
        'Brand Strategist',
        'Problem Solver'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeWriter() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typewriterEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typewriterEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500; // Pause before next word
        }

        setTimeout(typeWriter, typeSpeed);
    }
    typeWriter();

    // === COUNTER ANIMATION ===
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            function updateCounter() {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }
            updateCounter();
        });
    }

    // === SCROLL ANIMATIONS ===
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, parseInt(delay));

                // Trigger counters when hero stats become visible
                if (entry.target.closest('.hero-stats') || entry.target.classList.contains('hero-stats')) {
                    animateCounters();
                }

                // Trigger skill bar animations
                const skillBars = entry.target.querySelectorAll('.skill-progress');
                skillBars.forEach(bar => {
                    const progress = bar.getAttribute('data-progress');
                    setTimeout(() => {
                        bar.style.width = progress + '%';
                    }, 300);
                });

                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        scrollObserver.observe(el);
    });

    // Also observe skill cards individually for skill bars
    document.querySelectorAll('.skill-card').forEach(card => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target.querySelector('.skill-progress');
                    if (bar) {
                        const progress = bar.getAttribute('data-progress');
                        setTimeout(() => {
                            bar.style.width = progress + '%';
                        }, 500);
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(card);
    });

    // === PORTFOLIO ===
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

    // Load projects from localStorage or use defaults
    let projects = JSON.parse(localStorage.getItem('portfolio-projects')) || defaultProjects;
    const portfolioGrid = document.getElementById('portfolioGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderProjects(filter = 'all') {
        const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
        
        portfolioGrid.innerHTML = filtered.map((project, index) => `
            <div class="portfolio-item animate-on-scroll animated" data-category="${project.category}" data-delay="${index * 100}" onclick="openProjectModal(${project.id})">
                <div class="portfolio-image">
                    ${project.image ? 
                        `<img src="${project.image}" alt="${project.title}">` : 
                        `<div class="image-placeholder">
                            <i class="fas fa-image"></i>
                            <span>${project.title}</span>
                        </div>`
                    }
                    <div class="portfolio-overlay">
                        <div class="overlay-btn"><i class="fas fa-eye"></i></div>
                        <div class="overlay-btn"><i class="fas fa-link"></i></div>
                    </div>
                </div>
                <div class="portfolio-info">
                    <span class="portfolio-category">${project.category}</span>
                    <h3 class="portfolio-title">${project.title}</h3>
                    <p class="portfolio-desc">${project.description}</p>
                </div>
            </div>
        `).join('');
    }

    renderProjects();

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.getAttribute('data-filter'));
        });
    });

    // Project Modal
    window.openProjectModal = function(id) {
        const project = projects.find(p => p.id === id);
        if (!project) return;

        const modal = document.getElementById('projectModal');
        const modalImage = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const modalTags = document.getElementById('modalTags');
        const modalLink = document.getElementById('modalLink');

        modalImage.innerHTML = project.image ? 
            `<img src="${project.image}" alt="${project.title}">` :
            `<div class="image-placeholder" style="height:100%"><i class="fas fa-image" style="font-size:3rem"></i><span>${project.title}</span></div>`;
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalTags.innerHTML = project.tags.map(tag => `<span class="modal-tag">${tag}</span>`).join('');
        modalLink.href = project.link || '#';

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('projectModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });

    function closeModal() {
        document.getElementById('projectModal').classList.remove('active');
        document.body.style.overflow = '';
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // === TESTIMONIALS SLIDER ===
    const track = document.getElementById('testimonialTrack');
    const cards = track ? track.querySelectorAll('.testimonial-card') : [];
    const dotsContainer = document.getElementById('testDots');
    const prevBtn = document.getElementById('testPrev');
    const nextBtn = document.getElementById('testNext');
    let currentSlide = 0;

    if (cards.length > 0) {
        // Create dots
        cards.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = `test-dot ${i === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        });

        function goToSlide(index) {
            currentSlide = index;
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            document.querySelectorAll('.test-dot').forEach((d, i) => {
                d.classList.toggle('active', i === currentSlide);
            });
        }

        prevBtn.addEventListener('click', () => {
            goToSlide(currentSlide === 0 ? cards.length - 1 : currentSlide - 1);
        });

        nextBtn.addEventListener('click', () => {
            goToSlide(currentSlide === cards.length - 1 ? 0 : currentSlide + 1);
        });

        // Auto-play
        setInterval(() => {
            goToSlide(currentSlide === cards.length - 1 ? 0 : currentSlide + 1);
        }, 5000);
    }

    // === CONTACT FORM ===
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            date: new Date().toISOString(),
            read: false,
            id: Date.now()
        };

        // Save to localStorage (messages for admin)
        let messages = JSON.parse(localStorage.getItem('portfolio-messages')) || [];
        messages.unshift(formData);
        localStorage.setItem('portfolio-messages', JSON.stringify(messages));

        // Show success message
        formStatus.textContent = '✅ Message sent successfully! I\'ll get back to you soon.';
        formStatus.className = 'form-status success';

        contactForm.reset();

        setTimeout(() => {
            formStatus.className = 'form-status';
        }, 5000);
    });

    // === BACK TO TOP ===
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // === SMOOTH SCROLL FOR ALL ANCHOR LINKS ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // === PARALLAX EFFECT ON FLOATING SHAPES ===
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        document.querySelectorAll('.floating-shape').forEach((shape, i) => {
            const speed = (i + 1) * 0.03;
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

});