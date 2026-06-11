// Aguarda o carregamento total do DOM
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. ROLAGEM SUAVE (SMOOTH SCROLL) PARA OS LINKS DO MENU
    const linksDoMenu = document.querySelectorAll('nav ul li a[href^="#"]');
    
    linksDoMenu.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Evita o comportamento padrão de clique rápido
            
            const idDestino = this.getAttribute('href');
            const secaoDestino = document.querySelector(idDestino);
            
            if (secaoDestino) {
                // Calcula a altura do cabeçalho para não cobrir o título da seção
                const alturaHeader = document.querySelector('header').offsetHeight;
                const posicaoDestino = secaoDestino.offsetTop - alturaHeader;
                
                window.scrollTo({
                    top: posicaoDestino,
                    behavior: 'smooth' // Faz o efeito de rolagem suave
                });
            }
        });
    });

    // 2. ANIMAÇÃO DE REVELAÇÃO (FADE-IN) AO ROLAR A PÁGINA
    // Seleciona os cards e elementos que vão aparecer com a rolagem
    const elementosParaAnimar = document.querySelectorAll('.card, .about-content');

    const dispararAnimacaoAoRolar = () => {
        const alturaDoGatilho = (window.innerHeight / 5) * 4; // 80% da tela do usuário

        elementosParaAnimar.forEach(elemento => {
            const topoDoElemento = elemento.getBoundingClientRect().top;

            // Se o elemento chegou na área visível da página
            if (topoDoElemento < alturaDoGatilho) {
                elemento.classList.add('elemento-visivel');
            }
        });
    };

    // Executa uma vez ao carregar para o caso de elementos já estarem na tela
    dispararAnimacaoAoRolar();

    // Vincula a função ao evento de rolagem (scroll) do navegador
    window.addEventListener('scroll', dispararAnimacaoAoRolar);
});