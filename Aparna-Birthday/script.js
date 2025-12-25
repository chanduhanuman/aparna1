document.addEventListener('DOMContentLoaded', function() {

    // Fade-in animation on scroll
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
        observer.observe(section);
    });

    // Interactive Reasons Cards
    const reasonCards = document.querySelectorAll('.reason-card');
    reasonCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('revealed');
        });
    });

    // Envelope interaction
    const envelope = document.getElementById('envelope');
    const letterReveal = document.getElementById('letterReveal');
    let isOpened = false;

    envelope.addEventListener('click', function() {
        if (!isOpened) {
            envelope.classList.add('opened');
            setTimeout(() => {
                letterReveal.classList.add('show');
                letterReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 800);
            isOpened = true;
        }
    });

    // Parallax hero effect
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-content');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / 800);
        }
    });

    // Reason card 3D hover effect
    reasonCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = (y - rect.height / 2) / 20;
            const rotateY = (rect.width / 2 - x) / 20;
            
            if (!card.classList.contains('revealed')) {
                card.style.transform = `translateY(-15px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('revealed')) {
                card.style.transform = 'none';
            }
        });
    });

    // Floating hearts
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.innerHTML = '♡';
        heart.style.position = 'absolute';
        heart.style.fontSize = Math.random() * 30 + 20 + 'px';
        heart.style.color = `rgba(255,255,255,0.4)`;
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-10%';
        heart.style.animation = `floatHearts ${Math.random() * 10 + 10}s linear forwards`;
        document.querySelector('.floating-hearts').appendChild(heart);
        setTimeout(() => heart.remove(), 20000);
    }

    setInterval(createFloatingHeart, 3000);

    // Letter text reveal animation
    const letterBody = document.querySelector('.letter-body');
    if (letterBody) {
        const paragraphs = letterBody.querySelectorAll('p');
        letterReveal.addEventListener('transitionend', () => {
            paragraphs.forEach((p, i) => {
                setTimeout(() => {
                    p.style.opacity = '1';
                    p.style.transform = 'translateY(0)';
                }, i * 200);
            });
        });
    }

    // Sparkle effect on scroll
    let sparkleTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(sparkleTimeout);
        sparkleTimeout = setTimeout(createSparkle, 100);
    });

    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = Math.random() * innerWidth + 'px';
        sparkle.style.top = Math.random() * innerHeight + 'px';
        sparkle.style.animation = 'sparkleAnimation 1s ease forwards';
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    }

    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes sparkleAnimation {
            0% { opacity: 0; transform: scale(0); }
            50% { opacity: 1; transform: scale(1.5); }
            100% { opacity: 0; transform: scale(0); }
        }
    `;
    document.head.appendChild(style);

    console.log('%c✨ Happy Birthday Aparna! ✨', 'font-size:24px;color:#667eea;font-weight:bold;');
});