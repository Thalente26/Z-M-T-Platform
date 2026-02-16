const menuToggle = document.getElementById('menu-toggle');
const fullMenu = document.getElementById('full-menu');
const menuLinks = document.querySelectorAll('.m-link');

// Toggle Menu with locking scroll
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    fullMenu.classList.toggle('active');
    document.body.style.overflow = fullMenu.classList.contains('active') ? 'hidden' : 'auto';
});

// Close menu on link click
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        fullMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Refined Smooth Scroll
function scrollToSec(id) {
    const element = document.getElementById(id);
    const offset = 80; // Account for fixed nav
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

// Fade-in effect on scroll
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.v-section').forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "all 0.8s ease-out";
    observer.observe(section);
});S



const exchangeContent = document.getElementById('exchange-content');

const platformData = {
    vendor: [
        { label: "Your Listing", title: "Premium Shea Butter", meta: "$4,200/Ton", sub: "12 Pending Bids", status: "Active" },
        { label: "Logistics", title: "Lagos Port - Transit", meta: "ETA: 4 Days", sub: "Ref: OX-9920", status: "In Route" },
        { label: "Payouts", title: "PayPal Settlement", meta: "$12,450.00", sub: "Available", status: "Ready" }
    ],
    buyer: [
        { label: "Live Auction", title: "Grade A Coffee Beans", meta: "$2,100/Ton", sub: "Ethiopia Origin", status: "Bid Now" },
        { label: "Verified Source", title: "Raw Cashew Nuts", meta: "$1,150/Ton", sub: "Ivory Coast", status: "Buy Now" },
        { label: "Shipment", title: "Vessel 'Echo-1'", meta: "Indian Ocean", sub: "Tracking Enabled", status: "On Map" }
    ]
};

function switchPlatform(type) {
    // Update Buttons
    document.getElementById('btn-vendor').classList.toggle('active', type === 'vendor');
    document.getElementById('btn-buyer').classList.toggle('active', type === 'buyer');

    // Update Content
    const data = platformData[type];
    exchangeContent.innerHTML = data.map(item => `
        <div class="data-row">
            <div class="data-info">
                <span>${item.label}</span>
                <h4>${item.title}</h4>
                <small style="color: #a0a0a0">${item.sub}</small>
            </div>
            <div class="data-meta">
                <span class="price">${item.meta}</span>
                <span class="stock">${item.status}</span>
            </div>
        </div>
    `).join('');
}

// Initialize with Vendor View
switchPlatform('vendor');