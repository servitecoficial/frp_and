document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.btn-download');

    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const fileName = e.target.parentElement.querySelector('h3').innerText;
            console.log(`%c[ALERTA]: Descargando paquete: ${fileName}`, 'color: #ff00ff; font-weight: bold;');
            
            // Efecto visual opcional: cambiar el texto del botón momentáneamente
            const originalText = btn.innerText;
            btn.innerText = "DESCARGANDO...";
            setTimeout(() => {
                btn.innerText = originalText;
            }, 2000);
        });
    });
});