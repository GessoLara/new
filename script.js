document.addEventListener('DOMContentLoaded', function() {
    // Simulação de envio de formulário (mantida para a simulação)
    const form = document.querySelector('.contato-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            form.reset();
        });
    }

    // Inicialização do SimpleLightbox para o portfólio
    const portfolioGrid = document.querySelector('.portfolio-grid');
    if (portfolioGrid) {
        // Inicializa o Lightbox para o item Forro Drywall Liso
        new SimpleLightbox('.portfolio-grid a', {
            selector: 'a[data-lightbox="forro-liso"]',
            navText: ['<', '>'],
            captionDelay: 250,
            captionSelector: 'img',
            captionType: 'attr',
            captionsData: 'alt',
            customClass: 'forro-liso'
        });

        // Inicializa o Lightbox para o item Móveis em Drywall
        new SimpleLightbox('.portfolio-grid a', {
            selector: 'a[data-lightbox="moveis-drywall"]',
            navText: ['<', '>'],
            captionDelay: 250,
            captionSelector: 'img',
            captionType: 'attr',
            captionsData: 'alt',
            customClass: 'moveis-drywall'
        });
    }
});
