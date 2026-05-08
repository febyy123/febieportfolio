// ===== DOM Content Loaded =====
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== 1. Set Active Navigation Link =====
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-container a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === '/' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // ===== 2. Back to Top Button =====
    const backToTop = document.createElement('a');
    backToTop.innerHTML = '↑';
    backToTop.classList.add('back-to-top');
    backToTop.setAttribute('href', '#');
    backToTop.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // ===== 3. Scroll Reveal Animation =====
    const revealElements = document.querySelectorAll('.info-card, .gallery-card, .hero');
    
    const revealOnScroll = () => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight - 100) {
                el.classList.add('revealed');
            }
        });
    };
    
    revealElements.forEach(el => {
        el.classList.add('scroll-reveal');
    });
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
    
    // ===== 4. Skill Bars Animation =====
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const animateSkillBars = () => {
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top < windowHeight - 50) {
                const width = bar.style.width;
                if (width && !bar.dataset.animated) {
                    bar.dataset.animated = 'true';
                    bar.style.transition = 'width 1s ease-out';
                }
            }
        });
    };
    
    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars();
    
    // ===== 5. Image Lightbox Modal for Gallery =====
    const galleryImages = document.querySelectorAll('.gallery-card img');
    
    if (galleryImages.length > 0) {
        const modal = document.createElement('div');
        modal.id = 'imageModal';
        modal.style.cssText = `
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.85);
            z-index: 1000;
            justify-content: center;
            align-items: center;
            cursor: pointer;
        `;
        
        const modalImg = document.createElement('img');
        modalImg.style.cssText = `
            max-width: 85%;
            max-height: 85%;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        `;
        
        const closeBtn = document.createElement('span');
        closeBtn.innerHTML = '✕';
        closeBtn.style.cssText = `
            position: absolute;
            top: 25px;
            right: 35px;
            color: white;
            font-size: 35px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.2s;
        `;
        closeBtn.onmouseover = () => closeBtn.style.transform = 'scale(1.2)';
        closeBtn.onmouseout = () => closeBtn.style.transform = 'scale(1)';
        
        modal.appendChild(modalImg);
        modal.appendChild(closeBtn);
        document.body.appendChild(modal);
        
        galleryImages.forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', (e) => {
                e.stopPropagation();
                modal.style.display = 'flex';
                modalImg.src = img.src;
                modalImg.alt = img.alt;
            });
        });
        
        modal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            modal.style.display = 'none';
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'flex') {
                modal.style.display = 'none';
            }
        });
    }
    
    // ===== 6. SAM MOVING BUTTERFLY ✨ =====
    function createButterfly() {
        const butterfly = document.createElement('div');
        butterfly.className = 'butterfly';
        
        // Butterfly SVG with wings animation
        butterfly.innerHTML = `
            <svg viewBox="0 0 100 80" class="butterfly-svg">
                <defs>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge> 
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
                <g class="wing-group" filter="url(#glow)">
                    <!-- Left upper wing -->
                    <ellipse cx="30" cy="25" rx="25" ry="20" fill="#f5a6c9" stroke="#e97bb2" stroke-width="1"/>
                    <!-- Left lower wing -->
                    <ellipse cx="30" cy="45" rx="20" ry="18" fill="#f8c8e9" stroke="#e97bb2" stroke-width="1"/>
                    <!-- Right upper wing -->
                    <ellipse cx="70" cy="25" rx="25" ry="20" fill="#f5a6c9" stroke="#e97bb2" stroke-width="1"/>
                    <!-- Right lower wing -->
                    <ellipse cx="70" cy="45" rx="20" ry="18" fill="#f8c8e9" stroke="#e97bb2" stroke-width="1"/>
                    <!-- Body -->
                    <ellipse cx="50" cy="40" rx="4" ry="12" fill="#d97a9e" stroke="#b55a7a" stroke-width="1"/>
                    <!-- Antennae -->
                    <path d="M45 25 Q47 20 50 25 M55 25 Q53 20 50 25" stroke="#d97a9e" stroke-width="2" stroke-linecap="round" fill="none"/>
                </g>
            </svg>
        `;
        
        // Random start position
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        
        butterfly.style.left = startX + 'px';
        butterfly.style.top = startY + 'px';
        
        document.body.appendChild(butterfly);
        
        // Animate butterfly flight
        let flightProgress = 0;
        const duration = 15000 + Math.random() * 10000; // 15-25 seconds
        
        function animateFlight() {
            flightProgress += 0.01;
            
            if (flightProgress >= 1) {
                butterfly.remove();
                return;
            }
            
            // Wavy flight path
            const wave = Math.sin(flightProgress * Math.PI * 4) * 30;
            const x = startX + (window.innerWidth * 0.8) * flightProgress;
            const y = startY + (window.innerHeight * 0.3) * flightProgress + wave;
            
            butterfly.style.left = x + 'px';
            butterfly.style.top = y + 'px';
            
            // Wing flap animation
            const wingFlap = Math.sin(flightProgress * Math.PI * 20) * 10;
            butterfly.querySelector('.wing-group').style.transform = 
                `rotate(${wingFlap}deg) scale(1.05)`;
            
            // Gentle floating effect
            butterfly.style.transform = `translateY(${Math.sin(flightProgress * Math.PI * 2) * 5}px)`;
            
            requestAnimationFrame(animateFlight);
        }
        
        animateFlight();
    }
    
    // Create butterflies periodically
    setInterval(createButterfly, 4000);
    createButterfly(); // Create first one immediately
    
    // ===== 7. Contact Button Toast Notification =====
    const contactBtn = document.getElementById('sendMessageBtn');
    if (contactBtn) {
        contactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('💌 Message sent! I\'ll get back to you soon! 🦋', '#e97bb2');
        });
    }
    
    // ===== 8. Toast Notification Function =====
    function showToast(message, bgColor) {
        const toast = document.createElement('div');
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: ${bgColor};
            color: white;
            padding: 12px 24px;
            border-radius: 50px;
            font-weight: 500;
            z-index: 1001;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            animation: slideUp 0.3s ease;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideUp {
                from { opacity: 0; transform: translateX(-50%) translateY(20px); }
                to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    // ===== 9. Butterfly CSS Styles =====
    const butterflyStyle = document.createElement('style');
    butterflyStyle.textContent = `
        .butterfly {
            position: fixed;
            width: 60px;
            height: 50px;
            pointer-events: none;
            z-index: 999;
            opacity: 0.85;
            transition: opacity 0.3s ease;
        }
        
        .butterfly:hover {
            opacity: 1;
            transform: scale(1.1);
        }
        
        .butterfly-svg {
            width: 100%;
            height: 100%;
            animation: gentleFloat 3s ease-in-out infinite;
        }
        
        @keyframes gentleFloat {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-3px) rotate(2deg); }
        }
        
        .wing-group {
            transform-origin: 50% 40%;
            transition: transform 0.1s ease;
        }
        
        /* Responsive butterfly size */
        @media (max-width: 768px) {
            .butterfly {
                width: 45px;
                height: 38px;
            }
        }
    `;
    document.head.appendChild(butterflyStyle);
    
    // ===== 10. Welcome Console Message =====
    console.log('%c🌸 Welcome to Sophia Chen\'s Pink Elegant Portfolio! 🌸', 'color: #e97bb2; font-size: 16px; font-weight: bold;');
    console.log('%c✨ Enjoy exploring with Sam the Butterfly! 🦋 ✨', 'color: #f5a6c9; font-size: 12px;');
});

  document.addEventListener('DOMContentLoaded', function() {
            // Loading screen
            const loading = document.getElementById('loading');
            setTimeout(() => {
                loading.style.opacity = '0';
                setTimeout(() => {
                    if (loading) loading.remove();
                }, 500);
            }, 1000);

            // Mobile menu toggle - FIXED
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('navMenu');
            
            if (hamburger && navMenu) {
                hamburger.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    navMenu.classList.toggle('active');
                    hamburger.classList.toggle('active');
                });
            }

            // Close mobile menu when clicking on a nav link
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    if (navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                        if (hamburger) hamburger.classList.remove('active');
                    }
                });
            });

            // Scroll animations with Intersection Observer
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);
            
            document.querySelectorAll('.fade-in-up').forEach(el => {
                observer.observe(el);
            });

            // Card click interaction
            document.querySelectorAll('.dream-card').forEach(card => {
                card.addEventListener('click', function() {
                    this.style.transform = 'scale(0.98) translateY(-5px)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                });
            });

            // Navbar scroll effect
            const nav = document.querySelector('.sticky-nav');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    nav.style.background = 'rgba(255, 255, 255, 0.98)';
                    nav.style.boxShadow = '0 10px 40px rgba(255, 105, 180, 0.3)';
                } else {
                    nav.style.background = 'rgba(255, 255, 255, 0.95)';
                    nav.style.boxShadow = '0 5px 20px rgba(255, 105, 180, 0.2)';
                }
            });

            // Console welcome
            console.log('%c🌸 Welcome to Sophia Chen\'s Dream Countries! 🌸', 'color: #e97bb2; font-size: 16px; font-weight: bold;');
            console.log('%c✨ Dream big, travel far! ✨', 'color: #f5a6c9; font-size: 12px;');
        });

         document.addEventListener('DOMContentLoaded', function() {
            // Loading screen
            const loading = document.getElementById('loading');
            setTimeout(() => {
                loading.style.opacity = '0';
                setTimeout(() => {
                    if (loading) loading.remove();
                }, 500);
            }, 1000);

            // Mobile menu toggle - FIXED
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('navMenu');
            
            if (hamburger && navMenu) {
                hamburger.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    navMenu.classList.toggle('active');
                    hamburger.classList.toggle('active');
                });
            }

            // Close mobile menu when clicking on a nav link
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    if (navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                        if (hamburger) hamburger.classList.remove('active');
                    }
                });
            });

            // Scroll animations with Intersection Observer
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);
            
            document.querySelectorAll('.fade-in-up').forEach(el => {
                observer.observe(el);
            });

            // Card click interaction
            document.querySelectorAll('.dream-card').forEach(card => {
                card.addEventListener('click', function() {
                    this.style.transform = 'scale(0.98) translateY(-5px)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                });
            });

            // Navbar scroll effect
            const nav = document.querySelector('.sticky-nav');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    nav.style.background = 'rgba(255, 255, 255, 0.98)';
                    nav.style.boxShadow = '0 10px 40px rgba(255, 105, 180, 0.3)';
                } else {
                    nav.style.background = 'rgba(255, 255, 255, 0.95)';
                    nav.style.boxShadow = '0 5px 20px rgba(255, 105, 180, 0.2)';
                }
            });

            // Console welcome
            console.log('%c🌸 Welcome to Sophia Chen\'s Dream Countries! 🌸', 'color: #e97bb2; font-size: 16px; font-weight: bold;');
            console.log('%c✨ Dream big, travel far! ✨', 'color: #f5a6c9; font-size: 12px;');
        });

        // Dream Countries Data
const dreamCountries = [
    {
        name: "Japan",
        flag: "🇯🇵",
        description: "Cherry blossoms in full bloom, ancient Shinto temples, futuristic Tokyo neon, and matcha tea ceremonies. The ultimate aesthetic paradise.",
        badges: ["🌸 Sakura Season", "#1 Dream"],
        image: "https://images.unsplash.com/photo-1571896349840-0d6bf1720e1f?w=500&h=300&fit=crop"
    },
    {
        name: "Italy",
        flag: "🇮🇹",
        description: "Romantic Venice canals, authentic pasta, Renaissance art masterpieces, and Tuscan vineyard sunsets. La dolce vita perfection!",
        badges: ["🍝 Food Heaven", "Art Capital"],
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=500&h=300&fit=crop"
    },
    {
        name: "France",
        flag: "🇫🇷",
        description: "Eiffel Tower magic, lavender fields of Provence, Parisian café culture, and world-class museums. Pure romance and elegance.",
        badges: ["🥐 Café Chic", "Fashion Mecca"],
        image: "https://images.unsplash.com/photo-1522032937801-e0ec93361a14?w=500&h=300&fit=crop"
    },
    {
        name: "South Korea",
        flag: "🇰🇷",
        description: "K-pop wonderland, hanbok fashion, Jeju Island beaches, skincare cafés, and cherry blossom picnics. Modern-traditional magic!",
        badges: ["💖 K-Beauty", "Culture Fusion"],
        image: "https://images.unsplash.com/photo-1585100320410-9aaca1b7b2a9?w=500&h=300&fit=crop"
    },
    {
        name: "Greece",
        flag: "🇬🇷",
        description: "Santorini's iconic white-blue architecture, crystal-clear Aegean waters, ancient mythology, and legendary sunsets.",
        badges: ["🌅 Sunset Paradise", "Mythical Beauty"],
        image: "https://images.unsplash.com/photo-1573670222678-9b7f6f2d32c0?w=500&h=300&fit=crop"
    },
    {
        name: "Switzerland",
        flag: "🇨🇭",
        description: "Majestic Alpine peaks, turquoise lakes, scenic Glacier Express trains, chocolate factories, and cozy mountain villages.",
        badges: ["🏔️ Alpine Wonder", "Chocolate Bliss"],
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop"
    },
    {
        name: "New Zealand",
        flag: "🇳🇿",
        description: "Real Hobbiton, dramatic fjords, glowworm caves, bungee jumping, and Māori cultural experiences. Middle-earth magic!",
        badges: ["🗡️ LOTR Land", "Adventure Capital"],
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop"
    },
    {
        name: "Thailand",
        flag: "🇹🇭",
        description: "Golden temples of Bangkok, island paradise beaches, floating markets, and world-famous street food adventures.",
        badges: ["🥭 Tropical Bliss", "Food Paradise"],
        image: "https://images.unsplash.com/photo-1572092298911-b1a397f1a2e9?w=500&h=300&fit=crop"
    }
];

// DOM Elements
let currentCardIndex = 0;
const cardsToShow = 8;

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.classList.add('hide');
            setTimeout(() => {
                if (loadingScreen) loadingScreen.remove();
            }, 600);
        }
    }, 1500);

    // Load dream cards
    loadDreamCards();
    
    // Start counter animation
    startCounterAnimation();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Setup scroll animations
    setupScrollAnimations();
    
    // Setup card interactions
    setupCardInteractions();
    
    // Console welcome
    console.log('%c🌸 Welcome to Sophia Chen\'s Dream Countries! 🌸', 'color: #ff69b4; font-size: 16px; font-weight: bold;');
    console.log('%c✨ 8 dream destinations | Pink aesthetic | Travel inspiration ✨', 'color: #ffb6c1; font-size: 12px;');
});

// Load Dream Cards into Grid
function loadDreamCards() {
    const dreamGrid = document.getElementById('dreamGrid');
    if (!dreamGrid) return;
    
    dreamGrid.innerHTML = '';
    
    dreamCountries.forEach((country, index) => {
        const card = document.createElement('div');
        card.className = `dream-card fade-in-up stagger-${(index % 4) + 1}`;
        card.setAttribute('data-country', country.name);
        
        card.innerHTML = `
            <div class="dream-image-wrapper">
                <img class="dream-image" src="${country.image}" alt="${country.name}" loading="lazy">
                <div class="image-overlay">
                    <div class="overlay-flag">${country.flag}</div>
                </div>
            </div>
            <div class="dream-content">
                <div class="dream-title">${country.name}</div>
                <p class="dream-description">${country.description}</p>
                <div class="dream-badges">
                    ${country.badges.map(badge => `<span class="dream-badge">${badge}</span>`).join('')}
                </div>
            </div>
        `;
        
        dreamGrid.appendChild(card);
    });
}

// Counter Animation for Stats
function startCounterAnimation() {
    const statCards = document.querySelectorAll('.stat-card');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const targetCount = parseInt(card.getAttribute('data-count'));
                const numberElement = card.querySelector('.stat-number');
                
                if (numberElement && !card.dataset.animated) {
                    card.dataset.animated = 'true';
                    animateNumber(numberElement, 0, targetCount, 2000);
                }
                observer.unobserve(card);
            }
        });
    }, observerOptions);
    
    statCards.forEach(card => observer.observe(card));
}

// Animate Number Counter
function animateNumber(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Mobile Menu Setup
function setupMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close menu when clicking nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// Scroll Animations with Intersection Observer
function setupScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in-up, .dream-card, .stat-card, .quote-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => observer.observe(el));
}

// Card Interactions
function setupCardInteractions() {
    const cards = document.querySelectorAll('.dream-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on badge
            if (e.target.classList.contains('dream-badge')) return;
            
            // Add click effect
            this.style.transform = 'scale(0.98) translateY(-5px)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Show toast message (optional)
            const countryName = this.querySelector('.dream-title')?.innerText || 'destination';
            showToast(`💕 Dreaming of ${countryName}! ✨`);
        });
    });
}

// Toast Notification
function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.dream-toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = 'dream-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #ff69b4, #ff1493);
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        font-weight: 500;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(255,105,180,0.4);
        animation: toastSlide 0.3s ease;
        font-family: 'Poppins', sans-serif;
    `;
    
    // Add animation style if not exists
    if (!document.querySelector('#toast-style')) {
        const style = document.createElement('style');
        style.id = 'toast-style';
        style.textContent = `
            @keyframes toastSlide {
                from { opacity: 0; transform: translateX(-50%) translateY(20px); }
                to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 30px rgba(255, 105, 180, 0.25)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.92)';
            navbar.style.boxShadow = '0 5px 30px rgba(255, 105, 180, 0.15)';
        }
    }
});

// Dream Countries Data
const dreamCountries = [
    {
        name: "Japan",
        flag: "🇯🇵",
        description: "Cherry blossoms in full bloom, ancient Shinto temples, futuristic Tokyo neon, and matcha tea ceremonies. The ultimate aesthetic paradise.",
        badges: ["🌸 Sakura Season", "#1 Dream"],
        image: "https://images.unsplash.com/photo-1571896349840-0d6bf1720e1f?w=500&h=300&fit=crop"
    },
    {
        name: "Italy",
        flag: "🇮🇹",
        description: "Romantic Venice canals, authentic pasta, Renaissance art masterpieces, and Tuscan vineyard sunsets. La dolce vita perfection!",
        badges: ["🍝 Food Heaven", "Art Capital"],
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=500&h=300&fit=crop"
    },
    {
        name: "France",
        flag: "🇫🇷",
        description: "Eiffel Tower magic, lavender fields of Provence, Parisian café culture, and world-class museums. Pure romance and elegance.",
        badges: ["🥐 Café Chic", "Fashion Mecca"],
        image: "https://images.unsplash.com/photo-1522032937801-e0ec93361a14?w=500&h=300&fit=crop"
    },
    {
        name: "South Korea",
        flag: "🇰🇷",
        description: "K-pop wonderland, hanbok fashion, Jeju Island beaches, skincare cafés, and cherry blossom picnics. Modern-traditional magic!",
        badges: ["💖 K-Beauty", "Culture Fusion"],
        image: "https://images.unsplash.com/photo-1585100320410-9aaca1b7b2a9?w=500&h=300&fit=crop"
    },
    {
        name: "Greece",
        flag: "🇬🇷",
        description: "Santorini's iconic white-blue architecture, crystal-clear Aegean waters, ancient mythology, and legendary sunsets.",
        badges: ["🌅 Sunset Paradise", "Mythical Beauty"],
        image: "https://images.unsplash.com/photo-1573670222678-9b7f6f2d32c0?w=500&h=300&fit=crop"
    },
    {
        name: "Switzerland",
        flag: "🇨🇭",
        description: "Majestic Alpine peaks, turquoise lakes, scenic Glacier Express trains, chocolate factories, and cozy mountain villages.",
        badges: ["🏔️ Alpine Wonder", "Chocolate Bliss"],
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop"
    },
    {
        name: "New Zealand",
        flag: "🇳🇿",
        description: "Real Hobbiton, dramatic fjords, glowworm caves, bungee jumping, and Māori cultural experiences. Middle-earth magic!",
        badges: ["🗡️ LOTR Land", "Adventure Capital"],
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=300&fit=crop"
    },
    {
        name: "Thailand",
        flag: "🇹🇭",
        description: "Golden temples of Bangkok, island paradise beaches, floating markets, and world-famous street food adventures.",
        badges: ["🥭 Tropical Bliss", "Food Paradise"],
        image: "https://images.unsplash.com/photo-1572092298911-b1a397f1a2e9?w=500&h=300&fit=crop"
    }
];

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hide');
            setTimeout(() => {
                if (loadingScreen) loadingScreen.remove();
            }, 600);
        }, 1500);
    }

    // Load dream cards
    loadDreamCards();
    
    // Start counter animation
    startCounterAnimation();
    
    // Setup scroll animations
    setupScrollAnimations();
    
    // Setup card interactions
    setupCardInteractions();
    
    // Console welcome
    console.log('%c🌸 Welcome to Febie Grace\'s Dream Countries! 🌸', 'color: #ff69b4; font-size: 16px; font-weight: bold;');
    console.log('%c✨ 8 dream destinations | Pink aesthetic | Travel inspiration ✨', 'color: #ffb6c1; font-size: 12px;');
});

// Load Dream Cards into Grid
function loadDreamCards() {
    const dreamGrid = document.getElementById('dreamGrid');
    if (!dreamGrid) return;
    
    dreamGrid.innerHTML = '';
    
    dreamCountries.forEach((country, index) => {
        const card = document.createElement('div');
        card.className = `dream-card fade-in-up stagger-${(index % 4) + 1}`;
        card.setAttribute('data-country', country.name);
        
        card.innerHTML = `
            <div class="dream-image-wrapper">
                <img class="dream-image" src="${country.image}" alt="${country.name}" loading="lazy">
                <div class="dream-image-overlay">
                    <div class="overlay-flag">${country.flag}</div>
                </div>
            </div>
            <div class="dream-content">
                <div class="dream-title">${country.name}</div>
                <p class="dream-description">${country.description}</p>
                <div class="dream-badges">
                    ${country.badges.map(badge => `<span class="dream-badge">${badge}</span>`).join('')}
                </div>
            </div>
        `;
        
        dreamGrid.appendChild(card);
    });
}

// Counter Animation for Stats
function startCounterAnimation() {
    const statCards = document.querySelectorAll('.dream-stat-card');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const targetCount = parseInt(card.getAttribute('data-count'));
                const numberElement = card.querySelector('.dream-stat-number');
                
                if (numberElement && !card.dataset.animated) {
                    card.dataset.animated = 'true';
                    animateNumber(numberElement, 0, targetCount, 2000);
                }
                observer.unobserve(card);
            }
        });
    }, observerOptions);
    
    statCards.forEach(card => observer.observe(card));
}

// Animate Number Counter
function animateNumber(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Scroll Animations with Intersection Observer
function setupScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in-up, .dream-card, .dream-stat-card, .dream-quote-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => observer.observe(el));
}

// Card Interactions
function setupCardInteractions() {
    const cards = document.querySelectorAll('.dream-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't trigger if clicking on badge
            if (e.target.classList.contains('dream-badge')) return;
            
            // Add click effect
            this.style.transform = 'scale(0.98) translateY(-5px)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
            
            // Show toast message
            const countryName = this.querySelector('.dream-title')?.innerText || 'destination';
            showDreamToast(`💕 Dreaming of ${countryName}! ✨`);
        });
    });
}

// Toast Notification
function showDreamToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.dream-toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = 'dream-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #ff69b4, #ff1493);
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        font-weight: 500;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(255,105,180,0.4);
        animation: dreamToastSlide 0.3s ease;
        font-family: 'Poppins', sans-serif;
    `;
    
    // Add animation style if not exists
    if (!document.querySelector('#dream-toast-style')) {
        const style = document.createElement('style');
        style.id = 'dream-toast-style';
        style.textContent = `
            @keyframes dreamToastSlide {
                from { opacity: 0; transform: translateX(-50%) translateY(20px); }
                to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Navbar scroll effect (using existing navbar from style.css)
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 30px rgba(255, 105, 180, 0.25)';
        } else {
            navbar.style.background = 'rgba(255, 245, 248, 0.92)';
            navbar.style.boxShadow = '0 2px 10px rgba(224, 122, 172, 0.1)';
        }
    }
});

// Testimonials Data
let testimonials = [
    {
        name: "Sarah Johnson",
        message: "Febie is absolutely amazing to work with! Her attention to detail and creative vision transformed my website into something beautiful. She truly cares about her clients and it shows in every project.",
        rating: 5,
        avatar: "👩‍💼",
        role: "Business Owner"
    },
    {
        name: "Michael Chen",
        message: "Working with Febie was a dream come true. She listened to all my ideas and brought them to life beautifully. Her pink aesthetic is so unique and elegant! Highly recommended.",
        rating: 5,
        avatar: "👨‍💻",
        role: "Creative Director"
    },
    {
        name: "Emma Rodriguez",
        message: "Febie's designs are not just beautiful - they're functional and user-friendly. She has an incredible eye for color and layout. I'm beyond happy with my portfolio!",
        rating: 5,
        avatar: "🎨",
        role: "Artist"
    },
    {
        name: "David Kim",
        message: "I was blown away by Febie's professionalism and creativity. She delivered everything on time and exceeded my expectations. Her pink-themed designs are absolutely gorgeous!",
        rating: 5,
        avatar: "📊",
        role: "Marketing Manager"
    },
    {
        name: "Jessica Taylor",
        message: "Febie has such a kind heart and amazing talent. She made the whole process fun and stress-free. The result is stunning - I get compliments on my website every day!",
        rating: 5,
        avatar: "💖",
        role: "Fashion Blogger"
    },
    {
        name: "Ryan Patel",
        message: "One of the best designers I've ever worked with. Febie's attention to detail is unmatched, and her pink aesthetic is so refreshing and unique. Will definitely work with her again!",
        rating: 5,
        avatar: "🚀",
        role: "Startup Founder"
    },
    {
        name: "Olivia White",
        message: "Febie understood my vision perfectly and brought it to life in ways I couldn't imagine. Her communication was excellent throughout. So grateful for her beautiful work!",
        rating: 5,
        avatar: "🌸",
        role: "Life Coach"
    },
    {
        name: "Daniel Lee",
        message: "Absolute pleasure to work with! Febie is creative, responsive, and truly cares about delivering quality. Her portfolio speaks for itself - highly talented!",
        rating: 5,
        avatar: "🎯",
        role: "Entrepreneur"
    }
];

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen
    const loadingScreen = document.getElementById('testimonialLoading');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hide');
            setTimeout(() => {
                if (loadingScreen) loadingScreen.remove();
            }, 600);
        }, 1500);
    }

    // Load testimonials
    loadTestimonials();
    
    // Start counter animation
    startCounterAnimation();
    
    // Setup scroll animations
    setupScrollAnimations();
    
    // Setup form submission
    setupFormSubmission();
    
    // Console welcome
    console.log('%c⭐ Welcome to Febie Grace\'s Testimonials Page! ⭐', 'color: #ff69b4; font-size: 16px; font-weight: bold;');
    console.log('%c💖 Thank you for your kind words! 💖', 'color: #ffb6c1; font-size: 12px;');
});

// Load Testimonials into Grid
function loadTestimonials() {
    const testimonialGrid = document.getElementById('testimonialGrid');
    if (!testimonialGrid) return;
    
    testimonialGrid.innerHTML = '';
    
    testimonials.forEach((testimonial, index) => {
        const card = document.createElement('div');
        card.className = `testimonial-card fade-in-up stagger-${(index % 4) + 1}`;
        
        // Generate stars HTML
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= testimonial.rating) {
                starsHTML += '<i class="fas fa-star"></i>';
            } else {
                starsHTML += '<i class="far fa-star"></i>';
            }
        }
        
        card.innerHTML = `
            <div class="testimonial-quote-icon">
                <i class="fas fa-quote-left"></i>
            </div>
            <div class="testimonial-stars">
                ${starsHTML}
            </div>
            <div class="testimonial-message">
                "${testimonial.message}"
            </div>
            <div class="testimonial-reviewer">
                <div class="testimonial-avatar">
                    ${testimonial.avatar}
                </div>
                <div class="testimonial-info">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.role}</p>
                </div>
            </div>
        `;
        
        testimonialGrid.appendChild(card);
    });
}

// Counter Animation for Stats
function startCounterAnimation() {
    const statCards = document.querySelectorAll('.testimonial-stat-card');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const targetCount = parseInt(card.getAttribute('data-count'));
                const numberElement = card.querySelector('.testimonial-stat-number');
                
                if (numberElement && !card.dataset.animated) {
                    card.dataset.animated = 'true';
                    animateNumber(numberElement, 0, targetCount, 2000);
                }
                observer.unobserve(card);
            }
        });
    }, observerOptions);
    
    statCards.forEach(card => observer.observe(card));
}

// Animate Number Counter
function animateNumber(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Scroll Animations
function setupScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in-up, .testimonial-card, .testimonial-stat-card, .add-testimonial-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => observer.observe(el));
}

// Form Submission
function setupFormSubmission() {
    const form = document.getElementById('testimonialForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('reviewerName').value.trim();
        const message = document.getElementById('reviewerMessage').value.trim();
        const rating = parseInt(document.getElementById('reviewerRating').value);
        
        // Validate
        if (!name || !message) {
            showTestimonialToast('💕 Please fill in both name and message!', '#ff69b4');
            return;
        }
        
        // Create new testimonial
        const newTestimonial = {
            name: name,
            message: message,
            rating: rating,
            avatar: getRandomAvatar(),
            role: "Amazing Person"
        };
        
        // Add to testimonials array
        testimonials.unshift(newTestimonial);
        
        // Reload testimonials
        loadTestimonials();
        
        // Clear form
        form.reset();
        
        // Show success message
        showTestimonialToast('💖 Thank you for your kind words! You\'re amazing! 💖', '#ff1493');
        
        // Update stat counter if needed
        const clientCount = document.querySelector('.testimonial-stat-card[data-count="25"] .testimonial-stat-number');
        if (clientCount && parseInt(clientCount.textContent) < testimonials.length) {
            animateNumber(clientCount, parseInt(clientCount.textContent), testimonials.length, 1000);
        }
    });
}

// Get Random Avatar
function getRandomAvatar() {
    const avatars = ['💖', '🌸', '✨', '⭐', '💕', '🎨', '💗', '🌟', '💫', '💝'];
    return avatars[Math.floor(Math.random() * avatars.length)];
}

// Toast Notification
function showTestimonialToast(message, color) {
    // Remove existing toast
    const existingToast = document.querySelector('.testimonial-toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = 'testimonial-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, ${color}, #ff1493);
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        font-weight: 500;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(255,105,180,0.4);
        animation: testimonialToastSlide 0.3s ease;
        font-family: 'Poppins', sans-serif;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 30px rgba(255, 105, 180, 0.25)';
        } else {
            navbar.style.background = 'rgba(255, 245, 248, 0.92)';
            navbar.style.boxShadow = '0 2px 10px rgba(224, 122, 172, 0.1)';
        }
    }
});

// Timeline Data
const timelineData = [
    {
        year: "2024",
        title: "Started My Journey",
        description: "Began learning web design and development, created my first portfolio website."
    },
    {
        year: "2025",
        title: "Skill Development",
        description: "Mastered HTML, CSS, JavaScript, and started learning React.js."
    },
    {
        year: "2026",
        title: "First Freelance Client",
        description: "Launched my freelance career and helped small businesses create beautiful websites."
    },
    {
        year: "2027",
        title: "Design Agency",
        description: "Plan to start my own creative design agency focused on pink aesthetic brands."
    },
    {
        year: "2028",
        title: "Global Impact",
        description: "Travel the world, teach design workshops, and inspire other creatives."
    }
];

// Goals Data
const goalsData = [
    {
        icon: "🎯",
        title: "Short Term Goals",
        goals: [
            "Complete 10+ web design projects",
            "Master React.js and Tailwind CSS",
            "Build a strong portfolio website",
            "Get certified in UI/UX design",
            "Collaborate with 5+ clients"
        ]
    },
    {
        icon: "🚀",
        title: "Long Term Goals",
        goals: [
            "Start my own creative agency",
            "Travel to 15+ countries",
            "Publish an online design course",
            "Mentor aspiring female designers",
            "Build a million-dollar brand"
        ]
    },
    {
        icon: "💖",
        title: "Personal Aspirations",
        goals: [
            "Practice daily gratitude & journaling",
            "Learn a new language (Japanese/Korean)",
            "Stay healthy and active",
            "Build meaningful relationships",
            "Spread kindness every day"
        ]
    }
];

// Affirmations List
const affirmations = [
    "I am capable of achieving anything I set my mind to.",
    "Every day, I am growing and becoming better.",
    "I deserve success, happiness, and love.",
    "My dreams are valid and within reach.",
    "I am grateful for everything I have and everything coming.",
    "I trust my journey, even when I don't understand it.",
    "I am strong, resilient, and unstoppable.",
    "I attract positive energy and wonderful opportunities.",
    "I believe in myself and my abilities.",
    "Today is full of possibilities and I am ready."
];

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen
    const loadingScreen = document.getElementById('goalsLoading');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hide');
            setTimeout(() => {
                if (loadingScreen) loadingScreen.remove();
            }, 600);
        }, 1500);
    }

    // Load goals grid
    loadGoalsGrid();
    
    // Load timeline
    loadTimeline();
    
    // Setup scroll animations
    setupScrollAnimations();
    
    // Setup tracker animations
    setupTrackerAnimation();
    
    // Setup timeline progress
    setupTimelineProgress();
    
    // Setup affirmation
    setupAffirmation();
    
    // Console welcome
    console.log('%c🌱 Welcome to Febie Grace\'s Goals & Aspirations! 🌱', 'color: #ff69b4; font-size: 16px; font-weight: bold;');
    console.log('%c✨ Dream big, work hard, stay kind! ✨', 'color: #ffb6c1; font-size: 12px;');
});

// Load Goals Grid
function loadGoalsGrid() {
    const goalsGrid = document.getElementById('goalsGrid');
    if (!goalsGrid) return;
    
    goalsGrid.innerHTML = '';
    
    goalsData.forEach((category, index) => {
        const card = document.createElement('div');
        card.className = `goal-category-card fade-in-up stagger-${(index % 3) + 1}`;
        
        let goalsHTML = '';
        category.goals.forEach(goal => {
            goalsHTML += `
                <li>
                    <i class="fas fa-heart"></i>
                    <span>${goal}</span>
                </li>
            `;
        });
        
        card.innerHTML = `
            <div class="category-icon">${category.icon}</div>
            <h3 class="category-title">${category.title}</h3>
            <ul class="goal-list">
                ${goalsHTML}
            </ul>
        `;
        
        goalsGrid.appendChild(card);
    });
}

// Load Timeline
function loadTimeline() {
    const timelineContainer = document.getElementById('timelineItems');
    if (!timelineContainer) return;
    
    timelineContainer.innerHTML = '';
    
    timelineData.forEach((item, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item fade-in-up stagger-${(index % 5) + 1}`;
        
        timelineItem.innerHTML = `
            <div class="timeline-dot">
                <i class="fas fa-star"></i>
            </div>
            <div class="timeline-content">
                <div class="timeline-year">${item.year}</div>
                <div class="timeline-title">${item.title}</div>
                <div class="timeline-desc">${item.description}</div>
            </div>
        `;
        
        timelineContainer.appendChild(timelineItem);
    });
}

// Scroll Animations
function setupScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in-up, .goal-category-card, .timeline-item, .vision-card, .tracker-card, .affirmations-card, .goals-quote-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => observer.observe(el));
}

// Tracker Animation
function setupTrackerAnimation() {
    const trackerBars = document.querySelectorAll('.tracker-bar-fill');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                if (!bar.dataset.animated) {
                    bar.dataset.animated = 'true';
                    const width = bar.style.width;
                    bar.style.transition = 'width 1s ease-out';
                }
                observer.unobserve(bar);
            }
        });
    }, observerOptions);
    
    trackerBars.forEach(bar => observer.observe(bar));
}
