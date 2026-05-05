document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('icms-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Form values
        const valorNota = parseFloat(document.getElementById('valorNota').value) || 0;
        const valorIcms = parseFloat(document.getElementById('valorIcms').value) || 0;

        // Lógica extraída do arquivo ANTECIPAÇÃO ICMS.jar
        const soma = (valorNota - valorIcms) / 0.82;
        const soma1 = soma * 0.18;
        let valorRecolher = soma1 - valorIcms;

        // Ensure we don't show negative values to pay
        if (valorRecolher < 0) valorRecolher = 0;

        // Display results
        const formatBRL = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        document.getElementById('resRecolher').innerText = formatBRL(valorRecolher);

        const resultsPanel = document.getElementById('results');
        resultsPanel.classList.remove('hidden');
        
        // Micro-animation trigger
        resultsPanel.style.transform = 'scale(0.95)';
        setTimeout(() => {
            resultsPanel.style.transform = 'scale(1)';
            resultsPanel.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        }, 10);
    });
});
