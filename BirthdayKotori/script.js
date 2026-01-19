document.addEventListener('DOMContentLoaded', () => {
    initializeGiftBox();
    initializeTicket();
    initializeParticles();
    initializeScrollAnimations();
    initializeConfetti();
    initializeParallax();
});

function initializeGiftBox() {
    const giftBox = document.getElementById('giftBox');
    const giftHint = document.querySelector('.gift-hint');
    const ticketInGift = document.getElementById('ticketInGift');

    giftBox.addEventListener('click', () => {
        openGift();
    });

    giftBox.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openGift();
        }
    });

    function openGift() {
        // 爆発エフェクト
        createExplosion(giftBox);
        
        // プレゼントを非表示
        giftBox.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        giftBox.style.transform = 'scale(0) rotate(180deg)';
        giftBox.style.opacity = '0';
        
        setTimeout(() => {
            giftBox.style.display = 'none';
            giftHint.style.display = 'none';
            ticketInGift.classList.add('visible');
            
            // 紙吹雪エフェクト
            launchConfetti();
        }, 600);
    }
}

function createExplosion(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.borderRadius = '50%';
        particle.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 30;
        const velocity = 100 + Math.random() * 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800 + Math.random() * 400,
            easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
        }).onfinish = () => particle.remove();
    }
}

function initializeTicket() {
    const ticketEl = document.getElementById('ticketElement');
    const ticketImage = document.querySelector('.ticket-image');

    ticketEl.addEventListener('click', () => {
        toggleTicketDetails();
        createSparkles(ticketEl);
    });

    ticketEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTicketDetails();
            createSparkles(ticketEl);
        }
    });

    setupDownloadFunctionality(ticketImage);
}

function toggleTicketDetails() {
    const ticketDetails = document.getElementById('ticketDetails');
    ticketDetails.classList.toggle('visible');
}

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
        sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.borderRadius = '50%';
        sparkle.style.background = '#FFD700';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.boxShadow = '0 0 10px #FFD700';
        
        document.body.appendChild(sparkle);
        
        sparkle.animate([
            { transform: 'translateY(0) scale(1)', opacity: 1 },
            { transform: `translateY(-${50 + Math.random() * 50}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 500,
            easing: 'ease-out'
        }).onfinish = () => sparkle.remove();
    }
}

function setupDownloadFunctionality(ticketImage) {
    const downloadBtn = document.getElementById('downloadBtn');
    const openBtn = document.getElementById('openBtn');

    downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        downloadTicketImage(ticketImage);
        createRipple(e);
    });

    openBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openTicketInNewTab(ticketImage);
        createRipple(e);
    });
}

function createRipple(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.position = 'absolute';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = size + 'px';
    ripple.style.height = size + 'px';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.pointerEvents = 'none';
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    ripple.animate([
        { transform: 'scale(0)', opacity: 1 },
        { transform: 'scale(4)', opacity: 0 }
    ], {
        duration: 600,
        easing: 'ease-out'
    }).onfinish = () => ripple.remove();
}

function downloadTicketImage(imgElement) {
    const imageSrc = imgElement.src;
    
    fetch(imageSrc)
        .then(response => response.blob())
        .then(blob => {
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'trip_ticket.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        })
        .catch(error => {
            console.error('Download error:', error);
            openTicketInNewTab(imgElement);
        });
}

function openTicketInNewTab(imgElement) {
    window.open(imgElement.src, '_blank');
}

function initializeParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.position = 'fixed';
    particleContainer.style.top = '0';
    particleContainer.style.left = '0';
    particleContainer.style.width = '100%';
    particleContainer.style.height = '100%';
    particleContainer.style.pointerEvents = 'none';
    particleContainer.style.zIndex = '1';
    particleContainer.style.overflow = 'hidden';
    document.body.appendChild(particleContainer);
    
    for (let i = 0; i < 20; i++) {
        createFloatingParticle(particleContainer);
    }
}

function createFloatingParticle(container) {
    const particle = document.createElement('div');
    const size = Math.random() * 8 + 4;
    particle.style.position = 'absolute';
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.borderRadius = '50%';
    particle.style.background = `rgba(255, 192, 203, ${Math.random() * 0.3 + 0.1})`;
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    container.appendChild(particle);
    
    const duration = 10000 + Math.random() * 20000;
    const tx = (Math.random() - 0.5) * 200;
    const ty = (Math.random() - 0.5) * 200;
    
    particle.animate([
        { transform: 'translate(0, 0)', opacity: 0 },
        { transform: `translate(${tx}px, ${ty}px)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${tx * 2}px, ${ty * 2}px)`, opacity: 0 }
    ], {
        duration: duration,
        iterations: Infinity,
        easing: 'ease-in-out'
    });
}

function initializeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.gift-section, .ticket-section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
}

function initializeConfetti() {
    // 紙吹雪の準備（クリック時に発火）
}

function launchConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6ab04c'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.opacity = '0.8';
            
            if (Math.random() > 0.5) {
                confetti.style.borderRadius = '50%';
            }
            
            document.body.appendChild(confetti);
            
            const tx = (Math.random() - 0.5) * 200;
            const rotation = Math.random() * 720;
            
            confetti.animate([
                { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 0.8 },
                { transform: `translateY(${window.innerHeight + 20}px) translateX(${tx}px) rotate(${rotation}deg)`, opacity: 0 }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => confetti.remove();
        }, i * 30);
    }
}

function initializeParallax() {
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const parallaxElements = document.querySelectorAll('.hero-content, .gift-box');
                
                parallaxElements.forEach(el => {
                    const speed = el.classList.contains('hero-content') ? 0.5 : 0.3;
                    const yPos = -(scrolled * speed);
                    el.style.transform = `translateY(${yPos}px)`;
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    });
}

document.querySelector('.scroll-hint').addEventListener('click', () => {
    document.querySelector('.gift-section').scrollIntoView({ behavior: 'smooth' });
    createSparkles(document.querySelector('.scroll-hint'));
});

// マウス追従エフェクト
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        const trail = document.createElement('div');
        trail.style.position = 'fixed';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        trail.style.width = '6px';
        trail.style.height = '6px';
        trail.style.borderRadius = '50%';
        trail.style.background = 'rgba(255, 192, 203, 0.5)';
        trail.style.pointerEvents = 'none';
        trail.style.zIndex = '9998';
        
        document.body.appendChild(trail);
        
        trail.animate([
            { transform: 'scale(1)', opacity: 0.5 },
            { transform: 'scale(0)', opacity: 0 }
        ], {
            duration: 800,
            easing: 'ease-out'
        }).onfinish = () => trail.remove();
    }
});