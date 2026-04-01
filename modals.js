// ============================================
// SERVICE MODALS - Habitare Vallès
// Shared across all pages
// ============================================

(function () {
    const modals = {
        vender: {
            icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>',
            title: 'Vende tu piso con nosotros',
            subtitle: 'Cuéntanos sobre tu propiedad y te contactaremos con una valoración personalizada y sin compromiso.',
            fields: [
                { row: [
                    { id: 'nombre', label: 'Tu nombre *', type: 'text', placeholder: 'Ej: María García', required: true },
                    { id: 'telefono', label: 'Teléfono *', type: 'tel', placeholder: 'Ej: 612 345 678', required: true }
                ]},
                { id: 'direccion', label: 'Dirección o zona del piso *', type: 'text', placeholder: 'Ej: Calle Mayor 12, Terrassa', required: true },
                { row: [
                    { id: 'tipo', label: 'Tipo de propiedad', type: 'select', options: [
                        { value: 'piso', text: 'Piso' },
                        { value: 'casa', text: 'Casa / Chalet' },
                        { value: 'atico', text: 'Ático' },
                        { value: 'local', text: 'Local comercial' },
                        { value: 'otro', text: 'Otro' }
                    ]},
                    { id: 'metros', label: 'Metros aproximados', type: 'number', placeholder: 'Ej: 80' }
                ]},
                { id: 'momento', label: '¿Cuándo te gustaría vender?', type: 'select', options: [
                    { value: 'urgente', text: 'Lo antes posible' },
                    { value: '3meses', text: 'En los próximos 3 meses' },
                    { value: '6meses', text: 'En los próximos 6 meses' },
                    { value: 'explorando', text: 'Estoy explorando opciones', selected: true }
                ]},
            ],
            submit: 'Solicitar valoración gratuita',
            thanks: 'Hemos recibido tu solicitud. Un agente especializado en tu zona se pondrá en contacto contigo para ofrecerte una valoración personalizada y sin compromiso.'
        },
        alquilar: {
            icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a4 4 0 0 0-8 0v2"/></svg>',
            title: 'Alquila tu piso sin preocupaciones',
            subtitle: 'Nos encargamos de todo: inquilinos verificados, contratos y gestión mensual. Cuéntanos sobre tu propiedad.',
            fields: [
                { row: [
                    { id: 'nombre', label: 'Tu nombre *', type: 'text', placeholder: 'Ej: María García', required: true },
                    { id: 'telefono', label: 'Teléfono *', type: 'tel', placeholder: 'Ej: 612 345 678', required: true }
                ]},
                { id: 'direccion', label: 'Dirección o zona del piso *', type: 'text', placeholder: 'Ej: Calle Mayor 12, Terrassa', required: true },
                { row: [
                    { id: 'tipo', label: 'Tipo de propiedad', type: 'select', options: [
                        { value: 'piso', text: 'Piso' },
                        { value: 'casa', text: 'Casa / Chalet' },
                        { value: 'atico', text: 'Ático' },
                        { value: 'local', text: 'Local comercial' },
                        { value: 'otro', text: 'Otro' }
                    ]},
                    { id: 'metros', label: 'Metros aproximados', type: 'number', placeholder: 'Ej: 80' }
                ]},
                { id: 'amueblado', label: '¿Está amueblado?', type: 'select', options: [
                    { value: 'si', text: 'Sí, amueblado' },
                    { value: 'semi', text: 'Semi-amueblado' },
                    { value: 'no', text: 'Sin amueblar' }
                ]},
                { id: 'disponibilidad', label: '¿Cuándo estaría disponible?', type: 'select', options: [
                    { value: 'inmediata', text: 'Disponibilidad inmediata' },
                    { value: '1mes', text: 'En 1 mes' },
                    { value: '3meses', text: 'En 2-3 meses' },
                    { value: 'explorando', text: 'Estoy explorando opciones', selected: true }
                ]},
            ],
            submit: 'Solicitar gestión de alquiler',
            thanks: 'Hemos recibido tu solicitud. Un especialista en alquileres se pondrá en contacto contigo para explicarte nuestro servicio y visitar tu propiedad.'
        },
        gestion: {
            icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5H2v7l6.29 6.29a1 1 0 0 0 1.42 0l5.58-5.58a1 1 0 0 0 0-1.42L9 5z"/><circle cx="6" cy="9" r="1"/><path d="M15 5h2v7l-3 3"/></svg>',
            title: 'Gestión integral de tu patrimonio',
            subtitle: 'Nos encargamos de todo para que tú solo recibas la rentabilidad. Cuéntanos sobre tus propiedades.',
            fields: [
                { row: [
                    { id: 'nombre', label: 'Tu nombre *', type: 'text', placeholder: 'Ej: María García', required: true },
                    { id: 'telefono', label: 'Teléfono *', type: 'tel', placeholder: 'Ej: 612 345 678', required: true }
                ]},
                { id: 'email', label: 'Email', type: 'email', placeholder: 'Ej: maria@email.com' },
                { row: [
                    { id: 'numPropiedades', label: 'Nº de propiedades', type: 'select', options: [
                        { value: '1', text: '1 propiedad' },
                        { value: '2-3', text: '2-3 propiedades' },
                        { value: '4-10', text: '4-10 propiedades' },
                        { value: '10+', text: 'Más de 10' }
                    ]},
                    { id: 'situacion', label: 'Situación actual', type: 'select', options: [
                        { value: 'alquiladas', text: 'Ya alquiladas' },
                        { value: 'vacias', text: 'Vacías' },
                        { value: 'mixto', text: 'Algunas alquiladas, otras no' },
                        { value: 'nueva', text: 'Compra nueva, necesito gestión' }
                    ]}
                ]},
                { id: 'comentario', label: '¿Qué necesitas?', type: 'text', placeholder: 'Cuéntanos brevemente tu situación' },
            ],
            submit: 'Solicitar información de gestión',
            thanks: 'Hemos recibido tu solicitud. Un gestor patrimonial se pondrá en contacto contigo para analizar tu cartera de propiedades y ofrecerte la mejor solución.'
        },
        hipotecaria: {
            icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 10h20"/><path d="M6 16h4"/></svg>',
            title: 'Asesoría hipotecaria personalizada',
            subtitle: 'Te ayudamos a encontrar la mejor hipoteca para tu situación. Cuéntanos tu caso y te asesoramos sin compromiso.',
            fields: [
                { row: [
                    { id: 'nombre', label: 'Tu nombre *', type: 'text', placeholder: 'Ej: María García', required: true },
                    { id: 'telefono', label: 'Teléfono *', type: 'tel', placeholder: 'Ej: 612 345 678', required: true }
                ]},
                { row: [
                    { id: 'precio', label: 'Precio aprox. del inmueble', type: 'text', placeholder: 'Ej: 250.000 €' },
                    { id: 'ahorros', label: 'Ahorros disponibles', type: 'text', placeholder: 'Ej: 60.000 €' }
                ]},
                { id: 'situacionLaboral', label: 'Situación laboral', type: 'select', options: [
                    { value: 'indefinido', text: 'Contrato indefinido' },
                    { value: 'temporal', text: 'Contrato temporal' },
                    { value: 'autonomo', text: 'Autónomo' },
                    { value: 'funcionario', text: 'Funcionario' },
                    { value: 'otro', text: 'Otra situación' }
                ]},
                { id: 'plazo', label: '¿En qué momento estás?', type: 'select', options: [
                    { value: 'buscando', text: 'Ya estoy buscando piso' },
                    { value: 'encontrado', text: 'He encontrado un piso' },
                    { value: 'informarme', text: 'Solo quiero informarme', selected: true }
                ]},
            ],
            submit: 'Solicitar estudio hipotecario',
            thanks: 'Hemos recibido tu solicitud. Un asesor hipotecario se pondrá en contacto contigo para estudiar tu caso y encontrar las mejores condiciones del mercado.'
        },
        legal: {
            icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
            title: 'Asesoría legal inmobiliaria',
            subtitle: 'Nuestro equipo legal te acompaña en cualquier trámite o consulta relacionada con tu propiedad.',
            fields: [
                { row: [
                    { id: 'nombre', label: 'Tu nombre *', type: 'text', placeholder: 'Ej: María García', required: true },
                    { id: 'telefono', label: 'Teléfono *', type: 'tel', placeholder: 'Ej: 612 345 678', required: true }
                ]},
                { id: 'asunto', label: 'Tipo de consulta', type: 'select', options: [
                    { value: 'herencia', text: 'Herencia / Sucesión' },
                    { value: 'divorcio', text: 'Divorcio / Separación de bienes' },
                    { value: 'contrato', text: 'Revisión de contrato' },
                    { value: 'comunidad', text: 'Problemas con comunidad de vecinos' },
                    { value: 'impuestos', text: 'Fiscalidad inmobiliaria' },
                    { value: 'otro', text: 'Otra consulta legal' }
                ]},
                { id: 'descripcion', label: 'Describe brevemente tu caso', type: 'text', placeholder: 'Ej: He heredado un piso y quiero saber los pasos para venderlo' },
            ],
            submit: 'Solicitar consulta legal',
            thanks: 'Hemos recibido tu consulta. Un abogado especializado en derecho inmobiliario se pondrá en contacto contigo para asesorarte sobre tu caso.'
        },
        homestaging: {
            icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l9 4.5v9L12 21l-9-4.5v-9L12 3z"/><path d="M12 12l9-4.5"/><path d="M12 12v9"/><path d="M12 12L3 7.5"/></svg>',
            title: 'Home Staging para tu piso',
            subtitle: 'Transforma tu propiedad para venderla más rápido y a mejor precio. Cuéntanos sobre tu piso.',
            fields: [
                { row: [
                    { id: 'nombre', label: 'Tu nombre *', type: 'text', placeholder: 'Ej: María García', required: true },
                    { id: 'telefono', label: 'Teléfono *', type: 'tel', placeholder: 'Ej: 612 345 678', required: true }
                ]},
                { id: 'direccion', label: 'Dirección o zona del piso *', type: 'text', placeholder: 'Ej: Calle Mayor 12, Terrassa', required: true },
                { row: [
                    { id: 'metros', label: 'Metros aproximados', type: 'number', placeholder: 'Ej: 80' },
                    { id: 'estado', label: 'Estado del piso', type: 'select', options: [
                        { value: 'enventa', text: 'Ya en venta' },
                        { value: 'preventa', text: 'Preparándolo para vender' },
                        { value: 'alquiler', text: 'Para alquilar' },
                        { value: 'explorando', text: 'Explorando opciones' }
                    ]}
                ]},
                { id: 'necesidad', label: '¿Qué necesitas?', type: 'select', options: [
                    { value: 'virtual', text: 'Home Staging virtual (fotos)' },
                    { value: 'fisico', text: 'Home Staging físico (muebles reales)' },
                    { value: 'ambos', text: 'No estoy seguro, ambos me interesan' }
                ]},
            ],
            submit: 'Solicitar Home Staging',
            thanks: 'Hemos recibido tu solicitud. Un especialista en Home Staging se pondrá en contacto contigo para visitar tu propiedad y proponerte la mejor estrategia de presentación.'
        },
        reforma: {
            icon: '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
            title: 'Reforma Virtual con IA para tu piso',
            subtitle: 'Muestra a los compradores cómo quedaría tu piso reformado, sin obras ni gastos. Ideal para pisos heredados o por reformar.',
            fields: [
                { row: [
                    { id: 'nombre', label: 'Tu nombre *', type: 'text', placeholder: 'Ej: María García', required: true },
                    { id: 'telefono', label: 'Teléfono *', type: 'tel', placeholder: 'Ej: 612 345 678', required: true }
                ]},
                { id: 'direccion', label: 'Dirección o zona del piso *', type: 'text', placeholder: 'Ej: Calle Mayor 12, Terrassa', required: true },
                { row: [
                    { id: 'metros', label: 'Metros aproximados', type: 'number', placeholder: 'Ej: 80' },
                    { id: 'habitaciones', label: 'Habitaciones a reformar', type: 'select', options: [
                        { value: 'todo', text: 'Todo el piso' },
                        { value: 'cocina-bano', text: 'Cocina y baño' },
                        { value: 'salon', text: 'Salón / Comedor' },
                        { value: 'varias', text: 'Varias estancias' }
                    ]}
                ]},
                { id: 'situacion', label: '¿Cuál es tu situación?', type: 'select', options: [
                    { value: 'heredado', text: 'He heredado el piso' },
                    { value: 'vender', text: 'Quiero venderlo sin reformar' },
                    { value: 'alquilar', text: 'Quiero alquilarlo' },
                    { value: 'otro', text: 'Otra situación' }
                ]},
            ],
            submit: 'Solicitar reforma virtual',
            thanks: 'Hemos recibido tu solicitud. Un especialista en reforma virtual se pondrá en contacto contigo para analizar tu piso y mostrarte las posibilidades de transformación con IA.'
        }
    };

    function buildField(f, type) {
        const uid = 'svcModal_' + type + '_' + f.id;
        if (f.type === 'select') {
            const opts = f.options.map(o =>
                `<option value="${o.value}"${o.selected ? ' selected' : ''}>${o.text}</option>`
            ).join('');
            return `<div class="val-field"><label for="${uid}">${f.label}</label><select id="${uid}">${opts}</select></div>`;
        }
        const req = f.required ? ' required' : '';
        return `<div class="val-field"><label for="${uid}">${f.label}</label><input type="${f.type}" id="${uid}" placeholder="${f.placeholder || ''}"${req}></div>`;
    }

    function buildForm(type, cfg) {
        const fieldsHtml = cfg.fields.map(f => {
            if (f.row) {
                return '<div class="val-form-row">' + f.row.map(r => buildField(r, type)).join('') + '</div>';
            }
            return buildField(f, type);
        }).join('');

        return `
    <div class="val-modal" id="svcModal_${type}">
        <div class="val-overlay" onclick="closeServiceModal('${type}')"></div>
        <div class="val-content">
            <button class="val-close" onclick="closeServiceModal('${type}')">&times;</button>
            <div class="val-step active" id="svcStep1_${type}">
                <div class="val-header">
                    <div class="val-icon-circle">${cfg.icon}</div>
                    <h2>${cfg.title}</h2>
                    <p>${cfg.subtitle}</p>
                </div>
                <form id="svcForm_${type}" class="val-form">
                    <input type="hidden" name="servicio" value="${type}">
                    ${fieldsHtml}
                    <button type="submit" class="btn btn-primary btn-lg val-submit">${cfg.submit}</button>
                    <p class="val-note">Sin compromiso · Te respondemos en menos de 24h</p>
                </form>
            </div>
            <div class="val-step" id="svcStep2_${type}">
                <div class="val-thanks">
                    <div class="val-check-circle">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"/></svg>
                    </div>
                    <h2>Gracias por confiar en nosotros</h2>
                    <p>${cfg.thanks}</p>
                    <div class="val-thanks-info">
                        <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg> Te llamamos en menos de 24h</div>
                        <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.11 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Llamada personalizada, no un robot</div>
                        <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> Tus datos están seguros con nosotros</div>
                    </div>
                    <button class="btn btn-primary btn-lg" onclick="closeServiceModal('${type}', true)">Volver a la web</button>
                </div>
            </div>
        </div>
    </div>`;
    }

    // Inject all modals into the page
    const container = document.createElement('div');
    container.id = 'serviceModalsContainer';
    let html = '';
    for (const [type, cfg] of Object.entries(modals)) {
        html += buildForm(type, cfg);
    }
    container.innerHTML = html;
    document.body.appendChild(container);

    // Bind form submissions
    for (const type of Object.keys(modals)) {
        const form = document.getElementById('svcForm_' + type);
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                document.getElementById('svcStep1_' + type).classList.remove('active');
                document.getElementById('svcStep2_' + type).classList.add('active');
            });
        }
    }

    // Global functions
    window.openServiceModal = function (type) {
        const modal = document.getElementById('svcModal_' + type);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeServiceModal = function (type, reset) {
        const modal = document.getElementById('svcModal_' + type);
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            if (reset) {
                document.getElementById('svcStep1_' + type).classList.add('active');
                document.getElementById('svcStep2_' + type).classList.remove('active');
                var form = document.getElementById('svcForm_' + type);
                if (form) form.reset();
            }
        }
    };

    // Escape key closes any open modal
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            for (const type of Object.keys(modals)) {
                const modal = document.getElementById('svcModal_' + type);
                if (modal && modal.classList.contains('active')) {
                    closeServiceModal(type, true);
                }
            }
        }
    });
})();
