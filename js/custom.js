/* ===================================
   INHALTSVERZEICHNIS
   ===================================
   1. Globale Variablen & Observer
   2. Überschriften-Animation (Glow)
   3. Banner-Management
   4. Theme-System
   5. Hauptinitialisierung
   6. Formular-System
   7. Dynamisches Content-Laden
   8. Scroll-Funktionen
   9. Responsive Utilities
   10. Event Handlers
=================================== */

/* ===================================
   1. Globale Variablen & Observer
=================================== */
const glowObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('glow');
            setTimeout(() => entry.target.classList.remove('glow'), 1000);
        }
    });
}, { threshold: 0.7 });

/* ===================================
   2. Überschriften-Animation (Glow)
=================================== */
function observeHeadings(root = document) {
    const headings = root.querySelectorAll('h1, h2, h3');
    headings.forEach(h => glowObserver.observe(h));
}

/* ===================================
   3. Banner-Management
=================================== */
function setBannerImage(theme) {
    const bannerImg = document.getElementById("theme-banner");
    if (!bannerImg) return;

    const bannerPath = theme === "light"
        ? "./img/baeumli_banner_light.svg"
        : "./img/baeumli_banner_dark.svg";

    const newImg = new Image();
    newImg.onload = function() {
        bannerImg.src = this.src;
        console.log("Banner loaded:", this.src);
    };
    newImg.onerror = function() {
        console.error("Banner load error:", this.src);
        if (theme === "light") {
            bannerImg.src = "./img/baeumli_banner_dark.svg";
        }
    };
    newImg.src = bannerPath;
}

/* ===================================
   4. Theme-System
=================================== */
function getCurrentTheme() {
    const savedTheme = localStorage.getItem("theme");
    const htmlTheme = document.documentElement.getAttribute("data-theme");
    return savedTheme || htmlTheme || "dark";
}

// Sofortige Theme-Initialisierung
(function() {
    const savedTheme = getCurrentTheme();
    document.documentElement.setAttribute("data-theme", savedTheme);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setBannerImage(savedTheme));
    } else {
        setBannerImage(savedTheme);
    }
})();

/* ===================================
   5. Hauptinitialisierung
=================================== */
document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initImpressum();
    initContactForm();
    initIntersectionObserver();
    observeHeadings();
    initHomeLink();
});

function initThemeToggle() {
    const toggleButton = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const themeLabel = document.getElementById("theme-label");
    const currentTheme = getCurrentTheme();

    setBannerImage(currentTheme);

    if (toggleButton) {
        toggleButton.checked = currentTheme === "dark";
        toggleButton.addEventListener("change", () => {
            const newTheme = toggleButton.checked ? "dark" : "light";
            applyThemeWithTransition(newTheme);
            updateThemeIcon(newTheme);
        });
    }

    updateThemeIcon(currentTheme);

    function applyThemeWithTransition(theme) {
        // Artistischer Übergangs-Effekt
        document.body.classList.add('theme-transition');

        // Sanfter Theme-Wechsel mit Verzögerung
        setTimeout(() => {
            document.documentElement.setAttribute("data-theme", theme);
            localStorage.setItem("theme", theme);
            if (themeLabel) themeLabel.textContent = theme === "light" ? "dark" : "light";

            // Banner-Bild mit Fade-Effekt wechseln
            setBannerImageWithFade(theme);
        }, 50);

        // Übergangs-Effekt nach Animation entfernen
        setTimeout(() => {
            document.body.classList.remove('theme-transition');
        }, 1000);
    }

    function setBannerImageWithFade(theme) {
        const bannerImg = document.getElementById("theme-banner");
        if (!bannerImg) return;

        const bannerPath = theme === "light"
            ? "./img/baeumli_banner_light.svg"
            : "./img/baeumli_banner_dark.svg";

        // Fade-Out Effekt
        bannerImg.style.opacity = '0.3';

        const newImg = new Image();
        newImg.onload = function() {
            setTimeout(() => {
                bannerImg.src = this.src;
                // Fade-In Effekt
                bannerImg.style.opacity = '1';
                console.log("Banner loaded with fade:", this.src);
            }, 200);
        };
        newImg.onerror = function() {
            console.error("Banner load error:", this.src);
            bannerImg.style.opacity = '1';
            if (theme === "light") {
                bannerImg.src = "./img/baeumli_banner_dark.svg";
            }
        };
        newImg.src = bannerPath;
    }

    function updateThemeIcon(theme) {
        if (!themeIcon) return;
        themeIcon.textContent = theme === "light" ? "🌙" : "☀️";
    }
}

function initImpressum() {
    const impressumItems = document.querySelectorAll('.impressum-item');

    impressumItems.forEach(item => {
        const header = item.querySelector('.impressum-header');

        header.addEventListener('click', (e) => {
            e.preventDefault();
            item.classList.toggle('active');
        });

        header.addEventListener('touchstart', (e) => {
            e.preventDefault();
            item.classList.toggle('active');
        });
    });
}

/* ===================================
   6. Formular-System
=================================== */
function initContactForm() {
    initCharacterCounter();
    initInputEffects();
    initFormSubmission();
    initButtonRipple();
}

function initCharacterCounter() {
    const nachricht = document.getElementById("nachricht");
    const charCount = document.getElementById("char-count");
    const charProgress = document.querySelector(".char-progress");

    if (nachricht && charCount) {
        nachricht.addEventListener("input", () => {
            const currentLength = nachricht.value.length;
            const maxLength = nachricht.getAttribute("maxlength") || 1500;
            const percentage = (currentLength / maxLength) * 100;

            charCount.textContent = currentLength;

            if (charProgress) {
                charProgress.style.setProperty('--char-percent', percentage);
            }

            const charCounter = document.querySelector('.char-counter');
            if (percentage > 90) {
                charCounter.style.color = '#ff4444';
            } else if (percentage > 75) {
                charCounter.style.color = '#ff8800';
            } else {
                charCounter.style.color = 'var(--form-label-color)';
            }
        });
    }
}

function initInputEffects() {
    const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');

    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            const inputGroup = input.closest('.input-group');
            if (inputGroup) {
                inputGroup.classList.add('focused');
            }
        });

        input.addEventListener('blur', () => {
            const inputGroup = input.closest('.input-group');
            if (inputGroup) {
                inputGroup.classList.remove('focused');
            }
        });

        input.addEventListener('input', () => {
            const inputGroup = input.closest('.input-group');
            if (inputGroup) {
                inputGroup.classList.remove('error');

                if (input.value.trim()) {
                    inputGroup.classList.add('filled');
                } else {
                    inputGroup.classList.remove('filled');
                }
            }
        });
    });
}

function initFormSubmission() {
    const form = document.getElementById("kontakt-form");
    const fields = document.getElementById("form-fields");

    if (form && fields) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Wird gesendet...';
            submitButton.disabled = true;
            submitButton.style.opacity = '0.7';

            let isValid = true;
            const requiredInputs = form.querySelectorAll('[required]');

            requiredInputs.forEach(input => {
                const inputGroup = input.closest('.input-group');
                if (!input.value.trim()) {
                    inputGroup.classList.add('error');
                    isValid = false;
                } else {
                    inputGroup.classList.remove('error');
                }
            });

            if (!isValid) {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
                submitButton.style.opacity = '1';

                const firstError = form.querySelector('.input-group.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }

            const data = new FormData(form);

            fetch("https://formsubmit.co/f611168344495b520fb85584025ef257", {
                method: "POST",
                body: data
            }).then(response => {
                if (response.ok) {
                    fields.innerHTML = `
                      <div class="form-success">
                        <p>Ihre Nachricht wurde erfolgreich versendet.<br>Herzlichen Dank!</p>
                      </div>
                    `;
                } else {
                    throw new Error('Network error');
                }
            }).catch(error => {
                submitButton.textContent = 'Fehler - Erneut versuchen';
                submitButton.disabled = false;
                submitButton.style.opacity = '1';
                submitButton.style.background = '#ff4444';

                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.style.background = '';
                }, 3000);

                console.error('Form error:', error);
            });
        });
    }
}

function initButtonRipple() {
    const submitButton = document.querySelector('.contact-form button[type="submit"]');
    if (submitButton) {
        submitButton.addEventListener('click', function(e) {
            if (!this.disabled) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');

                this.appendChild(ripple);

                setTimeout(() => {
                    ripple.remove();
                }, 600);
            }
        });
    }
}

/* ===================================
   7. Dynamisches Content-Laden
=================================== */
document.querySelectorAll('[data-import]').forEach(el => {
    const url = el.getAttribute('data-import');

    fetch(url)
        .then(response => response.text())
        .then(data => {
            el.innerHTML = data;
            observeHeadings(el);
        })
        .catch(error => {
            el.innerHTML = "<p>Inhalt konnte nicht geladen werden.</p>";
            console.error("Import error:", url, error);
        });
});

/* ===================================
   8. Scroll-Funktionen
=================================== */
function initHomeLink() {
    const homeLink = document.getElementById('home-link');
    if (homeLink) {
        homeLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

/* ===================================
   9. Responsive Utilities
=================================== */
function initIntersectionObserver() {
    const isMobile = window.innerWidth <= 700;
    const scrollElements = document.querySelectorAll('.about-box, .contact-form');
    const thresholdValue = isMobile ? 0.1 : 0.35;

    const scrollObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (isMobile) {
                    entry.target.classList.add('mobile-visible');
                }
            } else {
                if (!isMobile) {
                    entry.target.classList.remove('active');
                }
            }
        });
    }, { threshold: thresholdValue });

    scrollElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // Prüfen welche Boxen beim Laden bereits im Viewport sind
    setTimeout(() => {
        scrollElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

            if (isVisible) {
                el.classList.add('active');
                if (isMobile) {
                    el.classList.add('mobile-visible');
                }
            }
        });
    }, 100);

    window.addEventListener('resize', () => {
        const nowMobile = window.innerWidth <= 700;
        if (nowMobile) {
            scrollElements.forEach(el => {
                el.classList.add('active', 'mobile-visible');
            });
        }
    });
}

/* ===================================
   10. Event Handlers
=================================== */
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        const currentTheme = getCurrentTheme();
        setTimeout(() => setBannerImage(currentTheme), 100);
    }
});

window.addEventListener('load', function() {
    const currentTheme = getCurrentTheme();
    setBannerImage(currentTheme);
});

// CSS für Formular-Animationen
const additionalCSS = `
    .input-group.error input,
    .input-group.error textarea {
        border-color: #ff4444 !important;
        box-shadow: 0 0 0 3px rgba(255, 68, 68, 0.1) !important;
        animation: shake 0.5s ease-in-out;
    }

    .input-group.error label {
        color: #ff4444 !important;
    }

    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }

    .input-group.focused label {
        color: var(--form-input-focus);
        transform: translateY(-2px);
    }

    .input-group.filled input,
    .input-group.filled textarea {
        background: var(--form-input-bg);
        border-color: var(--form-input-focus);
    }

    .contact-form button {
        overflow: hidden;
        position: relative;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }

    .input-group:hover input:not(:focus),
    .input-group:hover textarea:not(:focus) {
        border-color: var(--form-input-focus);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .char-progress::after {
        transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .form-success {
        animation: successSlideIn 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }

    @keyframes successSlideIn {
        from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }

    #theme-banner {
        transition: opacity 0.3s ease;
    }

    #theme-banner[src=""] {
        opacity: 0;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalCSS;
document.head.appendChild(styleSheet);