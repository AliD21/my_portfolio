// ===== LOADER =====
window.addEventListener('load', () => {
    document.getElementById('loader').classList.add('hide');
});

// ===== AOS =====
AOS.init({
    duration: 700,
    once: true,
    offset: 40,
    easing: 'ease-out-cubic'
});

// ===== SCROLL PROGRESS =====
const progress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progressWidth = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progress.style.width = progressWidth + '%';
});

// ===== NAV SCROLL EFFECT =====
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== BACK TO TOP =====
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backBtn.classList.toggle('visible', window.scrollY > 400);
});
backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== ANIMATED STATISTICS =====
const statNumbers = document.querySelectorAll('.number[data-count]');
const animateStats = () => {
    statNumbers.forEach(el => {
        const target = parseInt(el.dataset.count, 10);
        if (target === 0) return;
        let current = 0;
        const increment = Math.ceil(target / 50);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = current;
            }
        }, 30);
    });
};

// Trigger stats on scroll with IntersectionObserver
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            statsObserver.disconnect();
        }
    });
}, { threshold: 0.3 });
const statContainer = document.querySelector('.stat-card');
if (statContainer) statsObserver.observe(statContainer.closest('.row'));

// ===== SKILL BARS =====
const skillFills = document.querySelectorAll('.skill-card .fill');
const animateBars = () => {
    skillFills.forEach(bar => {
        const width = parseInt(bar.dataset.width, 10) || 0;
        bar.style.width = width + '%';
    });
};

const barsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateBars();
            barsObserver.disconnect();
        }
    });
}, { threshold: 0.2 });
const skillSection = document.getElementById('skills');
if (skillSection) barsObserver.observe(skillSection);

// ===== PROFILE IMAGE FALLBACK =====
// Falls back to a generated avatar if images/profile.jpg hasn't been added yet.
const profileImg = document.getElementById('profileImage');
if (profileImg) {
    profileImg.addEventListener('error', function handleImgError() {
        this.removeEventListener('error', handleImgError);
        this.src = 'https://ui-avatars.com/api/?name=Ali+Darwish&size=320&background=6c63ff&color=fff&bold=true&font-size=0.5';
    }, { once: true });
}

// Falls back to placeholder graphics for project screenshots not yet added.
document.querySelectorAll('.project-card .card-img-top').forEach((img, i) => {
    img.addEventListener('error', function handleImgError() {
        this.removeEventListener('error', handleImgError);
        this.src = `https://placehold.co/600x400/11142b/6c63ff?text=Project+${i + 1}`;
    }, { once: true });
});

// ===== DOWNLOAD CV =====
document.getElementById('downloadCV').addEventListener('click', (e) => {
    // If assets/cv.pdf hasn't been added yet, let the user know instead of a broken download.
    fetch('assets/cv.pdf', { method: 'HEAD' }).then(res => {
        if (!res.ok) {
            e.preventDefault();
            alert('📄 CV not found yet.\n\nAdd your PDF at "assets/cv.pdf" to enable this download.');
        }
    }).catch(() => {
        e.preventDefault();
        alert('📄 CV not found yet.\n\nAdd your PDF at "assets/cv.pdf" to enable this download.');
    });
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('✅ Thank you for your message! I\'ll get back to you soon.');
    this.reset();
});

console.log('🚀 Ali AlKarrar Darwish Portfolio — Built with ❤️');
