document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('icms-form');
    const tipoCalculo = document.getElementById('tipoCalculo');
    const mvaGroup = document.getElementById('mva-group');
    const mvaInput = document.getElementById('mva');
    
    // Toggle MVA field visibility based on type of calculation
    tipoCalculo.addEventListener('change', (e) => {
        if (e.target.value === 'st') {
            mvaGroup.style.display = 'flex';
            mvaInput.required = true;
        } else {
            mvaGroup.style.display = 'none';
            mvaInput.required = false;
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Form values
        const isST = tipoCalculo.value === 'st';
        const valorProduto = parseFloat(document.getElementById('valorProduto').value) || 0;
        const frete = parseFloat(document.getElementById('frete').value) || 0;
        const aliqInter = parseFloat(document.getElementById('aliqInterestadual').value) || 0;
        const aliqInt = parseFloat(document.getElementById('aliqInterna').value) || 0;
        const mva = parseFloat(mvaInput.value) || 0;

        // Logic (Placeholder since antecipacao-icms.jar was not found)
        let baseCalculo = 0;
        let icmsInterestadual = 0;
        let icmsInterno = 0;
        let valorRecolher = 0;

        if (isST) {
            // Antecipação com Substituição Tributária
            const baseOriginal = valorProduto + frete;
            icmsInterestadual = baseOriginal * (aliqInter / 100);
            
            // Base da ST inclui a MVA
            baseCalculo = baseOriginal * (1 + (mva / 100));
            icmsInterno = baseCalculo * (aliqInt / 100);
            
            valorRecolher = icmsInterno - icmsInterestadual;
        } else {
            // Antecipação normal (Diferencial de Alíquotas)
            baseCalculo = valorProduto + frete;
            icmsInterestadual = baseCalculo * (aliqInter / 100);
            icmsInterno = baseCalculo * (aliqInt / 100);
            
            valorRecolher = icmsInterno - icmsInterestadual;
        }

        // Ensure we don't show negative values to pay
        if (valorRecolher < 0) valorRecolher = 0;

        // Display results
        const formatBRL = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        document.getElementById('resBaseCalc').innerText = formatBRL(baseCalculo);
        document.getElementById('resIcmsInter').innerText = formatBRL(icmsInterestadual);
        document.getElementById('resIcmsInt').innerText = formatBRL(icmsInterno);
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
