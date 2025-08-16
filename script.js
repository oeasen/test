document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('age-verification-overlay');
    const confirmButton = document.getElementById('age-confirm-button');
    const animatedElements = document.querySelectorAll('.animation-reveal');

    // --- Age Verification Logic ---
    if (overlay && confirmButton) {
        confirmButton.addEventListener('click', () => {
            overlay.classList.add('hidden');
            
            setTimeout(() => {
                animatedElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.classList.add('visible');
                    }, index * 150);
                });
            }, 500);
        });
    }

    // --- Load Dynamic Content ---
    loadContent();
});

async function loadContent() {
    try {
        const response = await fetch('kaszik.cfg');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const configData = await response.json();
        
        // Populate page title
        if (configData.profile && configData.profile.name) {
            document.getElementById('page-title').textContent = configData.profile.name;
        }

        // Populate about me
        if (configData.profile && configData.profile.aboutMe) {
            document.getElementById('about-me-content').textContent = configData.profile.aboutMe;
        }

        // Populate subtitle
        if (configData.pageSubtitle) {
            document.querySelector('.subtitle').textContent = configData.pageSubtitle;
        }

        // Set Profile Picture Size from config
        if (configData.profilePicture && configData.profilePicture.size) {
            const pfpElement = document.querySelector('.pfp');
            if (pfpElement) {
                pfpElement.style.width = configData.profilePicture.size;
                pfpElement.style.height = configData.profilePicture.size;
            }
        }

        // Create and append social buttons
        const socialButtons = configData.socialLinks || [];
        const socialContainer = document.querySelector('.social-buttons-container');
        socialContainer.innerHTML = ''; // Clear existing content

        socialButtons.forEach(link => {
            const button = document.createElement('a');
            button.href = link.url;
            button.target = '_blank';
            button.rel = 'noopener noreferrer';
            button.className = 'social-button';
            button.innerHTML = `
                <img src="${link.icon}" alt="${link.name} Icon" class="social-icon">
                <span>${link.name}</span>
            `;
            socialContainer.appendChild(button);
        });

        // Create and append casino cards
        const casinos = configData.casinos || [];
        const container = document.querySelector('.card-container');
        container.innerHTML = ''; // Clear existing content

        casinos.forEach(casino => {
            const card = document.createElement('div');
            card.className = 'card';
            
            if (casino.color) {
                card.style.setProperty('--card-accent-color', casino.color);
            }

            if (casino.backgroundImage) {
                card.style.setProperty('--card-background-image', `url('${casino.backgroundImage}')`);
            }

            const headerContent = casino.image 
                ? `<img src="${casino.image}" class="casino-logo" alt="Casino Logo">`
                : '';

            card.innerHTML = `
                <div class="card-header">
                    ${headerContent}
                </div>
                <div class="card-body">
                    <p>${casino.description}</p>
                    <a href="${casino.url}" target="_blank" rel="noopener noreferrer" class="card-cta">Visit Site</a>
                </div>
            `;
            
            container.appendChild(card);
        });

        // Staggered animation for newly created cards
        const cards = document.querySelectorAll('.card');
        const cardContainer = document.querySelector('.card-container');

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                        card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                    }, 150 * index);
                });
                observer.unobserve(cardContainer);
            }
        }, { threshold: 0.1 });

        if (cardContainer) {
            observer.observe(cardContainer);
        }

        // Populate contact info
        const contact = configData.contact || {};
        const contactContainer = document.querySelector('.contact-info');
        contactContainer.innerHTML = '';
        if (contact.email) {
            const email = document.createElement('p');
            email.innerHTML = `Business Email: <a href="mailto:${contact.email}">${contact.email}</a>`;
            contactContainer.appendChild(email);
        }
        if (contact.telegram) {
            const telegram = document.createElement('p');
            telegram.innerHTML = `Business Telegram: <a href="${contact.telegram.url}" target="_blank" rel="noopener noreferrer">${contact.telegram.username}</a>`;
            contactContainer.appendChild(telegram);
        }

    } catch (error) {
        console.error("Could not load page data:", error);
        const container = document.querySelector('.card-container');
        container.innerHTML = "<p style='color: var(--accent-gold);'>Failed to load content.</p>";
    }
}

// --- MODIFICATION: Disable Copying and Shortcuts ---

// Disable right-click context menu
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Disable specific key combinations
document.addEventListener('keydown', (e) => {
    // MODIFICATION: Disable F12
    if (e.key === 'F12') {
        e.preventDefault();
    }
    // Disable Ctrl+A (Select All)
    if (e.ctrlKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
    }
    // Disable Ctrl+C (Copy)
    if (e.ctrlKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
    }
    // Disable Ctrl+U (View Source)
    if (e.ctrlKey && (e.key === 'u' || e.key === 'U')) {
        e.preventDefault();
    }
    // MODIFICATION: Disable Ctrl+Shift+I (Developer Tools)
    if (e.ctrlKey && e.shiftKey && (e.key === 'i' || e.key === 'I')) {
        e.preventDefault();
    }
    // MODIFICATION: Disable Ctrl+Shift+J (Developer Tools Console)
    if (e.ctrlKey && e.shiftKey && (e.key === 'j' || e.key === 'J')) {
        e.preventDefault();
    }
});

// Disable drag and drop for all elements
document.addEventListener('dragstart', (e) => {
    e.preventDefault();
});