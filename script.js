document.addEventListener('DOMContentLoaded', () => {
    // Set current date
    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('es-ES', dateOptions);
    
    document.getElementById('current-date').textContent = today;
    document.getElementById('footer-date').textContent = today;

    // PDF Download functionality
    const downloadBtn = document.getElementById('downloadBtn');
    
    downloadBtn.addEventListener('click', () => {
        const element = document.getElementById('contract-content');
        
        // Options for html2pdf
        const opt = {
            margin:       [10, 10, 10, 10], // top, left, bottom, right in mm
            filename:     'Contrato_Aprendizaje_S202.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        // Generate PDF
        // We temporarily hide the button or apply print styles if needed, 
        // but html2pdf takes the element, so it won't capture the button if we select 'contract-content'
        
        // Add a loading state
        const originalText = downloadBtn.innerHTML;
        downloadBtn.innerHTML = 'Generando PDF...';
        downloadBtn.disabled = true;

        html2pdf().set(opt).from(element).save().then(() => {
            downloadBtn.innerHTML = originalText;
            downloadBtn.disabled = false;
        }).catch(err => {
            console.error('Error generating PDF:', err);
            downloadBtn.innerHTML = 'Error';
            setTimeout(() => {
                downloadBtn.innerHTML = originalText;
                downloadBtn.disabled = false;
            }, 2000);
        });
    });
});
