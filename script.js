// Zirve Çözüm - Theme System

// Theme Management
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // Set initial theme
        this.setTheme(this.currentTheme);
        
        // Add event listener
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });

        // Add keyboard shortcut (Ctrl/Cmd + T)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 't') {
                e.preventDefault();
                this.toggleTheme();
            }
        });

        console.log('Zirve Çözüm websitesi yüklendi! Tema sistemi aktif.');
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.currentTheme = theme;
        
        // Update button aria-label for accessibility
        this.themeToggle.setAttribute('aria-label', 
            theme === 'dark' ? 'Gündüz moduna geç' : 'Gece moduna geç'
        );
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
        
        // Add animation class
        this.themeToggle.classList.add('theme-switching');
        setTimeout(() => {
            this.themeToggle.classList.remove('theme-switching');
        }, 300);

        // Show notification
        this.showThemeNotification(newTheme);
    }

    showThemeNotification(theme) {
        // Remove existing notification
        const existingNotification = document.querySelector('.theme-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = 'theme-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${theme === 'dark' ? 'moon' : 'sun'}"></i>
                <span>${theme === 'dark' ? 'Gece' : 'Gündüz'} moduna geçildi</span>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${theme === 'dark' ? '#1a1a1a' : '#ffffff'};
            color: ${theme === 'dark' ? '#ffffff' : '#333333'};
            padding: 12px 20px;
            border-radius: 25px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-size: 14px;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 8px;
            border: 1px solid ${theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Contact Button Functionality
class ContactManager {
    constructor() {
        this.contactBtn = document.querySelector('.contact-btn');
        this.init();
    }

    init() {
        this.contactBtn.addEventListener('click', () => {
            this.showContactModal();
        });
    }

    showContactModal() {
        // Remove existing modal
        const existingModal = document.querySelector('.contact-modal');
        if (existingModal) {
            existingModal.remove();
        }

        // Create modal
        const modal = document.createElement('div');
        modal.className = 'contact-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>İletişim</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="contact-info">
                            <div class="contact-item">
                                <i class="fas fa-phone"></i>
                                <span>0552 780 40 93</span>
                            </div>
                            <div class="contact-item">
                                <i class="fas fa-envelope"></i>
                                <span>info@zirvecozum.com</span>
                            </div>
                            <div class="contact-item">
                                <i class="fas fa-clock"></i>
                                <span>Pazartesi - Cuma: 09:00 - 18:00</span>
                            </div>
                        </div>
                        <div class="contact-form">
                            <input type="text" placeholder="Adınız" class="form-input">
                            <input type="email" placeholder="E-posta" class="form-input">
                            <textarea placeholder="Mesajınız" class="form-textarea"></textarea>
                            <button class="form-submit">Gönder</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add modal styles
        const style = document.createElement('style');
        style.textContent = `
            .contact-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(5px);
            }
            
            .modal-content {
                background: var(--bg-primary);
                border-radius: 20px;
                padding: 30px;
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                position: relative;
                z-index: 1;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                border: 1px solid var(--navbar-border);
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
                padding-bottom: 15px;
                border-bottom: 1px solid var(--navbar-border);
            }
            
            .modal-header h3 {
                color: var(--text-primary);
                margin: 0;
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: var(--text-secondary);
                padding: 5px;
                border-radius: 50%;
                transition: all 0.3s ease;
            }
            
            .modal-close:hover {
                background: var(--navbar-border);
                color: var(--text-primary);
            }
            
            .contact-info {
                margin-bottom: 20px;
            }
            
            .contact-item {
                display: flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 15px;
                color: var(--text-primary);
            }
            
            .contact-item i {
                width: 20px;
                color: var(--text-secondary);
            }
            
            .form-input, .form-textarea {
                width: 100%;
                padding: 12px;
                margin-bottom: 15px;
                border: 1px solid var(--navbar-border);
                border-radius: 8px;
                background: var(--bg-secondary);
                color: var(--text-primary);
                font-size: 14px;
            }
            
            .form-textarea {
                height: 100px;
                resize: vertical;
            }
            
            .form-submit {
                width: 100%;
                padding: 12px;
                background: var(--gradient);
                color: white;
                border: none;
                border-radius: 8px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            
            .form-submit:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(modal);

        // Close functionality
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');

        function closeModal() {
            modal.style.opacity = '0';
            setTimeout(() => modal.remove(), 300);
        }

        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });

        // Form submission
        const form = modal.querySelector('.contact-form');
        const submitBtn = modal.querySelector('.form-submit');

        submitBtn.addEventListener('click', () => {
            const inputs = form.querySelectorAll('input, textarea');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ff4444';
                } else {
                    input.style.borderColor = '';
                }
            });

            if (isValid) {
                submitBtn.textContent = 'Gönderiliyor...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    closeModal();
                    // Show success message
                    const successNotification = document.createElement('div');
                    successNotification.style.cssText = `
                        position: fixed;
                        top: 20px;
                        right: 20px;
                        background: #28a745;
                        color: white;
                        padding: 12px 20px;
                        border-radius: 25px;
                        z-index: 10000;
                        font-size: 14px;
                    `;
                    successNotification.textContent = 'Mesajınız başarıyla gönderildi!';
                    document.body.appendChild(successNotification);
                    
                    setTimeout(() => {
                        successNotification.remove();
                    }, 3000);
                }, 1500);
            }
        });
    }
}

// Smooth Scroll Functionality
class ScrollManager {
    constructor() {
        this.scrollIndicator = document.querySelector('.scroll-arrow');
        this.init();
    }

    init() {
        if (this.scrollIndicator) {
            this.scrollIndicator.addEventListener('click', () => {
                this.scrollToServices();
            });
        }
    }

    scrollToServices() {
        const servicesSection = document.querySelector('.services-section');
        if (servicesSection) {
            servicesSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}

// FAQ Functionality
class FAQManager {
    constructor() {
        this.faqQuestions = document.querySelectorAll('.faq-question');
        this.init();
    }

    init() {
        this.faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                this.toggleFAQ(question);
            });
        });
    }

    toggleFAQ(clickedQuestion) {
        const faqItem = clickedQuestion.closest('.faq-item');
        const answer = faqItem.querySelector('.faq-answer');
        const isActive = clickedQuestion.classList.contains('active');

        // Close all other FAQ items
        this.faqQuestions.forEach(question => {
            const item = question.closest('.faq-item');
            const itemAnswer = item.querySelector('.faq-answer');
            
            if (item !== faqItem) {
                question.classList.remove('active');
                itemAnswer.classList.remove('active');
            }
        });

        // Toggle current FAQ item
        if (isActive) {
            clickedQuestion.classList.remove('active');
            answer.classList.remove('active');
        } else {
            clickedQuestion.classList.add('active');
            answer.classList.add('active');
        }
    }
}

// Dropdown Menu Functionality
class DropdownManager {
    constructor() {
        this.dropdowns = document.querySelectorAll('.nav-dropdown');
        this.init();
    }

    init() {
        this.dropdowns.forEach(dropdown => {
            const toggle = dropdown.querySelector('.dropdown-toggle');
            const menu = dropdown.querySelector('.dropdown-menu');
            
            // Hover events for desktop
            dropdown.addEventListener('mouseenter', () => {
                this.openDropdown(dropdown);
            });
            
            dropdown.addEventListener('mouseleave', () => {
                this.closeDropdown(dropdown);
            });
            
            // Click events for mobile
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleDropdown(dropdown);
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!dropdown.contains(e.target)) {
                    this.closeDropdown(dropdown);
                }
            });
        });
    }

    openDropdown(dropdown) {
        const menu = dropdown.querySelector('.dropdown-menu');
        const toggle = dropdown.querySelector('.dropdown-toggle i');
        
        menu.style.opacity = '1';
        menu.style.visibility = 'visible';
        menu.style.transform = 'translateX(-50%) translateY(0)';
        toggle.style.transform = 'rotate(180deg)';
    }

    closeDropdown(dropdown) {
        const menu = dropdown.querySelector('.dropdown-menu');
        const toggle = dropdown.querySelector('.dropdown-toggle i');
        
        menu.style.opacity = '0';
        menu.style.visibility = 'hidden';
        menu.style.transform = 'translateX(-50%) translateY(-10px)';
        toggle.style.transform = 'rotate(0deg)';
    }

    toggleDropdown(dropdown) {
        const menu = dropdown.querySelector('.dropdown-menu');
        const isOpen = menu.style.opacity === '1';
        
        if (isOpen) {
            this.closeDropdown(dropdown);
        } else {
            this.openDropdown(dropdown);
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new ThemeManager();
    new ContactManager();
    new ScrollManager();
    new FAQManager();
    new DropdownManager();
    // Highlight active nav link by current path
    (function highlightActiveNav() {
        try {
            const currentPath = window.location.pathname.split('/').pop() || 'index.html';
            const links = document.querySelectorAll('.nav-links a.nav-link');
            links.forEach(link => {
                const href = link.getAttribute('href');
                // consider hash-only or placeholder links as non-active
                if (!href || href === '#' || href.startsWith('#')) return;
                const linkPath = href.split('/').pop();
                if (linkPath === currentPath) {
                    link.classList.add('active');
                }
            });
        } catch (_) {}
    })();
}); 