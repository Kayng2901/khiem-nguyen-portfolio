// Navigation and Smooth Scrolling
class PortfolioApp {
    constructor() {
        this.currentSection = 'home';
        this.isScrolling = false;
        this.init();
    }

    init() {
        this.setupSmoothNavigation();
        this.setupMobileMenu();
        this.setupScrollSpy();
        this.setupSkillBars();
        this.setupContactForm();
        this.setupResumeActions();
        this.setupScrollAnimations();
        this.updateActiveNavLink();
    }

    setupSmoothNavigation() {
        // Get all navigation links
        const navLinks = document.querySelectorAll('.nav-link, .hero-btn');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Check if it's an anchor link
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetSection = document.getElementById(targetId);
                    
                    if (targetSection) {
                        // Close mobile menu if open
                        const navMenu = document.querySelector('.nav-menu');
                        const navToggle = document.querySelector('.nav-toggle');
                        if (navMenu && navToggle) {
                            navMenu.classList.remove('active');
                            navToggle.classList.remove('active');
                        }
                        
                        // Smooth scroll to section
                        this.scrollToSection(targetSection);
                    }
                }
            });
        });
    }

    scrollToSection(targetSection) {
        if (this.isScrolling) return;
        
        this.isScrolling = true;
        const offsetTop = targetSection.offsetTop - 70; // Account for fixed header
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Reset scrolling flag after animation
        setTimeout(() => {
            this.isScrolling = false;
            this.updateActiveNavLink();
        }, 1000);
    }

    setupMobileMenu() {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }
    }

    setupScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        
        const observerOptions = {
            rootMargin: '-70px 0px -70% 0px',
            threshold: 0
        };
        
        const observer = new IntersectionObserver((entries) => {
            if (this.isScrolling) return;
            
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.currentSection = entry.target.id;
                    this.updateActiveNavLink();
                }
            });
        }, observerOptions);
        
        sections.forEach(section => {
            observer.observe(section);
        });
    }

    updateActiveNavLink() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${this.currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    setupSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        const animateSkillBar = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillBar = entry.target;
                    const percentage = skillBar.getAttribute('data-skill');
                    skillBar.style.width = percentage + '%';
                }
            });
        };

        const observer = new IntersectionObserver(animateSkillBar, {
            threshold: 0.5
        });

        skillBars.forEach(bar => {
            observer.observe(bar);
        });
    }

    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(contactForm);
                const name = formData.get('name');
                const email = formData.get('email');
                const subject = formData.get('subject');
                const message = formData.get('message');
                
                // Simple validation
                if (!name || !email || !subject || !message) {
                    this.showNotification('Please fill in all fields', 'error');
                    return;
                }
                
                // Email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    this.showNotification('Please enter a valid email address', 'error');
                    return;
                }
                
                // Create mailto link and open email client
                const subject = encodeURIComponent(subject);
                const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
                const mailtoLink = `mailto:nguyengiakhiem2901@gmail.com?subject=${subject}&body=${body}`;
                
                window.location.href = mailtoLink;
                
                this.showNotification('Opening your email client...', 'success');
                contactForm.reset();
            });
        }
    }

    setupResumeActions() {
        // Download Resume Button
        const downloadBtn = document.querySelector('button[onclick="downloadResume()"]');
        if (downloadBtn) {
            downloadBtn.onclick = null; // Remove inline onclick
            downloadBtn.addEventListener('click', () => {
                this.showNotification('Resume download would start here (PDF not available in demo)', 'info');
            });
        }

        // View Fullscreen Button
        const viewBtn = document.querySelector('button[onclick="viewFullscreen()"]');
        if (viewBtn) {
            viewBtn.onclick = null; // Remove inline onclick
            viewBtn.addEventListener('click', () => {
                this.showNotification('Fullscreen view would open here (PDF not available in demo)', 'info');
            });
        }
    }

    setupScrollAnimations() {
        const animateElements = document.querySelectorAll('.section-header, .project-card, .skill-category, .about-text, .contact-method');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });

        animateElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 90px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            z-index: 10000;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after delay
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
    }
}

// Initialize the portfolio app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});

// Global functions for backward compatibility
function downloadResume() {
    console.log('Resume download functionality would be implemented here');
}

function viewFullscreen() {
    console.log('Fullscreen view functionality would be implemented here');
}