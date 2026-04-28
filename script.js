// Função simples para interceptar o envio do formulário e mostrar um alerta
document.getElementById('contactForm')?.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede a página de recarregar
    
    const nome = document.getElementById('nome').value;
    alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi enviada (simulação). 🍿`);
    
    this.reset(); // Limpa o formulário
});
