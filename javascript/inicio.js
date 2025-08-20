// Espera o DOM estar completamente carregado
document.addEventListener('DOMContentLoaded', function() {
    // Controle do botão de acessibilidade
    const accessibilityBtn = document.getElementById('accessibilityBtn');
    const accessibilityPanel = document.getElementById('accessibilityPanel');
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.querySelector('.nav');

    // Verifica se os elementos existem antes de adicionar event listeners
    if (accessibilityBtn && accessibilityPanel) {
        // Alternar visibilidade do painel de acessibilidade
        accessibilityBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const isVisible = accessibilityPanel.style.display === 'block';
            accessibilityPanel.style.display = isVisible ? 'none' : 'block';
            
            // Adiciona/remove classe para feedback visual
            if (!isVisible) {
                this.classList.add('active');
            } else {
                this.classList.remove('active');
            }
        });

        // Fechar painel ao clicar fora
        document.addEventListener('click', function() {
            accessibilityPanel.style.display = 'none';
            accessibilityBtn.classList.remove('active');
        });

        // Prevenir que o clique no painel feche ele
        accessibilityPanel.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    // Menu mobile (se existir)
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
            this.classList.toggle('active');
        });

        // Fechar menu ao clicar fora
        document.addEventListener('click', function() {
            nav.style.display = 'none';
            menuBtn.classList.remove('active');
        });

        // Prevenir que o clique no menu feche ele
        nav.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    // Scroll suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Observador de interseção para animações ao rolar
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Elementos que devem ser animados ao aparecer
    document.querySelectorAll('.hero-content, .hero-image, .feature-card, .section-header').forEach(el => {
        observer.observe(el);
    });
});

// Funções de acessibilidade
function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
    localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
}

function increaseFontSize() {
    const body = document.body;
    if (body.classList.contains('font-size-larger')) {
        body.classList.remove('font-size-larger');
        body.classList.remove('font-size-large');
        localStorage.removeItem('fontSize');
    } else if (body.classList.contains('font-size-large')) {
        body.classList.add('font-size-larger');
        localStorage.setItem('fontSize', 'larger');
    } else {
        body.classList.add('font-size-large');
        localStorage.setItem('fontSize', 'large');
    }
}

function resetAccessibility() {
    document.body.classList.remove('high-contrast', 'font-size-large', 'font-size-larger');
    localStorage.removeItem('highContrast');
    localStorage.removeItem('fontSize');
}

// Aplicar preferências salvas ao carregar a página
window.addEventListener('load', function() {
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }
    
    const fontSize = localStorage.getItem('fontSize');
    if (fontSize === 'large') {
        document.body.classList.add('font-size-large');
    } else if (fontSize === 'larger') {
        document.body.classList.add('font-size-larger');
    }
});