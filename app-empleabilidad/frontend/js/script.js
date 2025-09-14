document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('cv-form');
    const formSection = document.getElementById('form-section');
    const cvOptionsSection = document.getElementById('cv-options');
    const cvPreviewContainer = document.getElementById('cv-preview-container');
    const designSelect = document.getElementById('design-select');
    const downloadButton = document.getElementById('download-button');
    let currentCVData = {};

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // <-- ¡Esta línea es la más importante!

        // Validar campos obligatorios
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();

        if (!fullName || !email) {
            alert('Por favor, completa los campos obligatorios (Nombre y Email).');
            return;
        }

        // Recopilar todos los datos del formulario
        currentCVData = {
            fullName: fullName,
            email: email,
            phone: document.getElementById('phone').value.trim(),
            linkedin: document.getElementById('linkedin').value.trim(),
            dob: document.getElementById('dob').value.trim(),
            cuit: document.getElementById('cuit').value.trim(),
            availability: document.getElementById('availability').value,
            summary: document.getElementById('summary').value.trim(),
            experience: document.getElementById('experience').value.trim(),
            education: document.getElementById('education').value.trim()
        };

        // Ocultar el formulario y mostrar la sección de plantillas
        formSection.style.display = 'none';
        cvOptionsSection.style.display = 'block';

        // Generar y mostrar la previsualización del CV con el diseño por defecto
        renderCV(currentCVData, designSelect.value);
    });

    designSelect.addEventListener('change', () => {
        renderCV(currentCVData, designSelect.value);
    });

    downloadButton.addEventListener('click', () => {
        const cvToDownload = document.querySelector('.cv-template');
        
        if (cvToDownload) {
            const opt = {
                margin:       10,
                filename:     'mi-cv.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2 },
                jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };
            html2pdf().set(opt).from(cvToDownload).save();
        } else {
            alert('Por favor, genera un CV primero.');
        }
    });

    function renderCV(data, design) {
        let templateHTML = '';
        
        // Define el HTML de cada plantilla
        switch (design) {
            case 'moderno':
                templateHTML = `
                    <div class="cv-template moderno cv-text-darker">
                        <div class="header">
                            <h1>${data.fullName}</h1>
                            <p>${data.email} | ${data.phone}</p>
                            <p>Fecha de Nacimiento: ${data.dob} | CUIT: ${data.cuit}</p>
                            <p>Disponibilidad: ${data.availability}</p>
                        </div>
                        <div class="section">
                            <h3>Resumen</h3>
                            <p>${data.summary}</p>
                        </div>
                        <div class="section">
                            <h3>Experiencia</h3>
                            <p>${data.experience}</p>
                        </div>
                        <div class="section">
                            <h3>Educación</h3>
                            <p>${data.education}</p>
                        </div>
                    </div>
                `;
                break;
            case 'minimalista':
                templateHTML = `
                    <div class="cv-template minimalista cv-text-darker">
                        <h1>${data.fullName}</h1>
                        <p>${data.email} | ${data.phone}</p>
                        <p>Fecha de Nacimiento: ${data.dob} | Disponibilidad: ${data.availability}</p>
                        <hr>
                        <h3>Resumen</h3>
                        <p>${data.summary}</p>
                        <h3>Experiencia</h3>
                        <p>${data.experience}</p>
                        <h3>Educación</h3>
                        <p>${data.education}</p>
                    </div>
                `;
                break;
            case 'profesional':
                templateHTML = `
                    <div class="cv-template profesional cv-text-darker">
                        <header>
                            <h2>${data.fullName}</h2>
                            <p>${data.email} | ${data.phone}</p>
                            <p>Fecha de Nacimiento: ${data.dob} | CUIT: ${data.cuit}</p>
                            <p>Disponibilidad: ${data.availability}</p>
                        </header>
                        <section class="details">
                            <h4>Perfil Profesional</h4>
                            <p>${data.summary}</p>
                        </section>
                        <section class="details">
                            <h4>Historial Laboral</h4>
                            <p>${data.experience}</p>
                        </section>
                        <section class="details">
                            <h4>Formación Académica</h4>
                            <p>${data.education}</p>
                        </section>
                    </div>
                `;
                break;
        }

        cvPreviewContainer.innerHTML = templateHTML;
    }
});