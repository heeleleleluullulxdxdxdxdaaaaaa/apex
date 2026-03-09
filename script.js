// Products data (inline to avoid fetch issues)
const productsData = {
    "products": [
        {
            "id": "shadow-bypass-vip",
            "name": "ApexServices Bypass VIP",
            "newPrice": "₺110.00",
            "oldPrice": "₺400.00",
            "discount": "%72",
            "stock": "Stokta Var",
            "subtitle": "PUBG Mobile Bypass",
            "link": "product-shadow-bypass.html",
            "badge": "discount",
            "image": "resources/image.png",
            "icon": "fas fa-shield-alt"
        }
    ]
};

// Load products from JSON and render them
function loadProducts() {
    try {
        const data = productsData;
        console.log('Products loaded:', data);

        const productsContainer = document.querySelector('.products-grid');

        if (!productsContainer) {
            console.error('Products container not found!');
            return;
        }

        if (!data.products || data.products.length === 0) {
            console.error('No products found!');
            return;
        }

        productsContainer.innerHTML = '';

        data.products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';

            let badgeHtml = '';
            if (product.badge && product.discount) {
                const badgeClass = product.badge === 'new' ? 'new' : 'discount';
                badgeHtml = `<div class="product-badge ${badgeClass}">${product.discount}</div>`;
            }

            let priceHtml = '';
            if (product.oldPrice && product.newPrice) {
                priceHtml = `
                    <div class="product-price">
                        <span class="price-old">${product.oldPrice}</span>
                        <span class="price-new">${product.newPrice}</span>
                    </div>
                `;
            } else if (product.newPrice) {
                priceHtml = `
                    <div class="product-price">
                        <span class="price-new">${product.newPrice}</span>
                    </div>
                `;
            }

            // Icon HTML
            let iconHtml = '';
            if (product.icon) {
                iconHtml = `<i class="${product.icon}"></i>`;
            }

            // Subtitle HTML
            let subtitleHtml = '';
            if (product.subtitle) {
                subtitleHtml = `<p class="product-subtitle">${product.subtitle}</p>`;
            }

            // Button text
            const buttonText = product.link && product.link !== '#' ? 'Detayları İncele' : 'Satın Al';

            // Image HTML
            let imgHtml = '';
            if (product.image) {
                imgHtml = `
                    <div class="product-image-container" style="margin-bottom: 1.5rem; overflow: hidden; border-radius: 10px; border: 1px solid rgba(0, 212, 255, 0.2);">
                        <img src="${product.image}" alt="${product.name}" style="width: 100%; height: auto; display: block; filter: brightness(0.8) contrast(1.2); transition: transform 0.3s ease;">
                    </div>
                `;
            }

            productCard.innerHTML = `
                ${badgeHtml}
                ${imgHtml}
                <div class="product-header">
                    ${iconHtml}
                    <h3>${product.name}</h3>
                </div>
                ${priceHtml}
                ${subtitleHtml}
                <div class="product-stock">
                    <span class="stock-label">Stok Durumu</span>
                    <span class="stock-value">${product.stock}</span>
                </div>
                <a href="${product.link}" class="btn btn-primary buy-btn" style="width: 100%; justify-content: center;">
                    <i class="fas fa-shopping-cart"></i> ${buttonText}
                </a>
            `;

            productsContainer.appendChild(productCard);
        });

        // Re-initialize animations for new product cards
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.product-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });

    } catch (error) {
        console.error('Ürünler yüklenirken hata oluştu:', error);
    }
}

// Load products when DOM is ready
(function () {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadProducts);
    } else {
        loadProducts();
    }

    // Fallback: also try on window load
    window.addEventListener('load', function () {
        const container = document.querySelector('.products-grid');
        if (container && container.children.length === 0) {
            console.log('Retrying to load products...');
            loadProducts();
        }
    });
})();

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (navMenu && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    }
});

// Statistics Counter Animation
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const hasPlus = target > 100; // Add plus sign for large numbers

    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + (hasPlus && start > 100 ? '+' : '');
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + (hasPlus ? '+' : '');
        }
    }

    updateCounter();
}

// Intersection Observer for Statistics
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber) {
                const target = parseInt(statNumber.getAttribute('data-target')) || 0;
                animateCounter(statNumber, target);
                entry.target.classList.add('animated');
            }
        }
    });
}, { threshold: 0.5 });

// Observe statistics section
document.addEventListener('DOMContentLoaded', () => {
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        statsObserver.observe(item);
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .product-card, .contact-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Paket seçiminden Shopier linkine yönlendirme (ürün detay sayfası)
document.addEventListener('DOMContentLoaded', () => {
    const buyButton = document.getElementById('buyButton');
    if (!buyButton) return; // Sadece product-shadow-bypass.html sayfasında çalışsın

    // TODO: Bu placeholder linkleri Shopier'deki gerçek ilan URL'lerinle değiştir
    const packageLinks = {
        'gunluk': 'https://www.shopier.com/apexservicess/45048974',
        'uc-gunluk': 'https://www.shopier.com/apexservicess/45049069',
        'haftalik': 'https://www.shopier.com/apexservicess/45049091',
        'aylik': 'https://www.shopier.com/apexservicess/45049123'
    };

    const packageRadios = document.querySelectorAll('input[name="package"]');
    let currentPackageLink = null;

    function updateBuyButtonLink() {
        const selected = document.querySelector('input[name="package"]:checked');
        if (!selected) return;

        const link = packageLinks[selected.value];
        if (link) {
            currentPackageLink = link;
            // Emniyet için href'i de güncelle
            buyButton.href = link;
            buyButton.target = '_blank';
        } else {
            currentPackageLink = null;
            buyButton.href = '#';
            buyButton.removeAttribute('target');
        }
    }

    packageRadios.forEach(radio => {
        radio.addEventListener('change', updateBuyButtonLink);
    });

    // Buton tıklandığında seçili paketin linkine git
    buyButton.addEventListener('click', (e) => {
        if (currentPackageLink) {
            // Bazı tarayıcılarda eski href davranışını engellemek için
            e.preventDefault();
            window.open(currentPackageLink, '_blank');
        }
    });

    // Sayfa ilk yüklendiğinde varsayılan seçili paket için linki ayarla
    updateBuyButtonLink();
});

// Scroll Progress Bar
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Initialize scroll progress
createScrollProgress();

// Button hover effects
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-3px)';
    });

    btn.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Product card hover effect
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Buy button functionality
document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        // If button has href attribute, let it work as a link
        if (this.href && this.href !== '#' && !this.href.includes('javascript:')) {
            // Link will work normally (no preventDefault)
            return;
        }

        e.preventDefault();
        // You can add purchase logic here
        const productName = this.closest('.product-card')?.querySelector('h3')?.textContent || 'Ürün';

        // Show a notification (you can replace this with actual purchase logic)
        showNotification(`${productName} için satın alma sayfasına yönlendiriliyorsunuz...`);

        // Simulate purchase redirect (replace with actual URL)
        setTimeout(() => {
            // window.location.href = 'https://your-purchase-url.com';
            console.log('Purchase initiated for:', productName);
        }, 1000);
    });
});

// Notification system
function showNotification(message, duration = 3000) {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(45deg, #00d4ff 0%, #090979 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        if (navMenu && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// Add focus styles for accessibility
document.querySelectorAll('a, button').forEach(element => {
    element.addEventListener('focus', function () {
        this.style.outline = '2px solid #00d4ff';
        this.style.outlineOffset = '2px';
    });

    element.addEventListener('blur', function () {
        this.style.outline = 'none';
    });
});

// Parallax effect for hero section (subtle)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
    }
});

// Add loading animation to page
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Fade in main content
    const mainContent = document.querySelector('.hero-content');
    if (mainContent) {
        mainContent.style.opacity = '0';
        mainContent.style.transition = 'opacity 0.6s ease';
        setTimeout(() => {
            mainContent.style.opacity = '1';
        }, 100);
    }
});

// Product stock warning (if stock is low)
document.querySelectorAll('.product-card').forEach(card => {
    const stockValue = card.querySelector('.stock-value');
    if (stockValue) {
        const stockText = stockValue.textContent;
        const stockNumber = parseInt(stockText.match(/\d+/)?.[0] || '0');

        if (stockNumber <= 5 && stockNumber > 0) {
            stockValue.style.color = '#ff6b6b';
            stockValue.style.fontWeight = '700';

            // Add low stock indicator
            const lowStockBadge = document.createElement('div');
            lowStockBadge.textContent = 'Son Stok!';
            lowStockBadge.style.cssText = `
                position: absolute;
                top: -12px;
                left: 20px;
                background: linear-gradient(45deg, #ff6b6b, #ee5a6f);
                color: white;
                padding: 4px 12px;
                border-radius: 15px;
                font-size: 0.75rem;
                font-weight: 700;
                z-index: 5;
            `;
            card.appendChild(lowStockBadge);
        }
    }
});

// Smooth reveal animation for sections
const revealElements = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// Lazy loading for images (if you add images in the future)
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

console.log('ApexServices website loaded successfully!');