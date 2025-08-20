// Função para mostrar/ocultar conteúdo
function showInfo(id) {
    // Esconde todas as divs de conteúdo primeiro
    document.querySelectorAll('.info-content').forEach(div => {
        div.style.display = 'none';
    });
    
    // Mostra apenas a div clicada
    const div = document.getElementById(id);
    if (div) {
        div.style.display = 'block';
        
        // Rolagem suave até o conteúdo
        div.scrollIntoView({ behavior: 'smooth' });
    }
}

// Função para alternar FAQ
function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    const icon = element.querySelector('span');
    
    if (answer.style.display === 'block') {
        answer.style.display = 'none';
        icon.textContent = '+';
    } else {
        answer.style.display = 'block';
        icon.textContent = '-';
    }
}

// Mostra os tutoriais por padrão
document.addEventListener('DOMContentLoaded', function() {
    showInfo('tutoriais');
    
    // Configura o formulário de denúncia
    document.getElementById('form-denuncia').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Denúncia enviada com sucesso! Nossa equipe irá analisar o caso. Obrigado por ajudar a manter a plataforma segura.');
        this.reset();
    });
});