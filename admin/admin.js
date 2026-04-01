// ============================================
// ADMIN PANEL - JavaScript v2
// ============================================

// --- Default credentials ---
const DEFAULT_USER = 'admin';
const DEFAULT_PASS = 'habitare2026';

// --- Storage keys ---
const STORAGE_KEYS = {
    auth: 'hv_admin_auth',
    properties: 'hv_properties',
    settings: 'hv_settings',
    credentials: 'hv_credentials',
    consultas: 'hv_consultas',
    blog: 'hv_blog',
    testimonios: 'hv_testimonios',
    alquileres: 'hv_alquileres'
};

// --- Service labels ---
const SERVICE_LABELS = {
    vender: 'Vender',
    alquilar: 'Alquilar',
    gestion: 'Gestión integral',
    hipotecaria: 'Asesoría hipotecaria',
    legal: 'Asesoría legal',
    homestaging: 'Home Staging',
    reforma: 'Reforma Virtual',
    contacto: 'Contacto general'
};

const ESTADO_LABELS = {
    nueva: 'Nueva',
    contactada: 'Contactada',
    en_proceso: 'En proceso',
    cerrada: 'Cerrada'
};

// --- Utility ---
function getStorage(key, fallback) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch { return fallback; }
}

function setStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

function showToast(message, type) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = 'toast show ' + (type || '');
    setTimeout(function() { toast.className = 'toast'; }, 3000);
}

function escapeHtml(str) {
    if (!str) return '';
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatDateTime(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }) + ' ' + d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

function timeAgo(iso) {
    if (!iso) return '';
    var diff = Date.now() - new Date(iso).getTime();
    var mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Ahora';
    if (mins < 60) return 'Hace ' + mins + ' min';
    var hours = Math.floor(mins / 60);
    if (hours < 24) return 'Hace ' + hours + 'h';
    var days = Math.floor(hours / 24);
    if (days < 7) return 'Hace ' + days + 'd';
    return formatDate(iso);
}

// --- Default data ---
function getDefaultProperties() {
    return [
        { id: generateId(), ref: 'HV-001', title: 'Piso reformado en el centro', type: 'venta', subtype: 'Piso', price: '185.000 €', zone: 'Terrassa', rooms: 3, baths: 1, area: 75, floor: '3ª', extras: 'Ascensor, Balcón', description: 'Piso completamente reformado en el centro de Terrassa. Luminoso y bien comunicado.', image: '', address: '', status: 'activo', created: new Date(Date.now() - 86400000 * 2).toISOString() },
        { id: generateId(), ref: 'HV-002', title: 'Apartamento luminoso cerca del parc', type: 'alquiler', subtype: 'Apartamento', price: '950 €/mes', zone: 'Sabadell', rooms: 2, baths: 1, area: 60, floor: '1ª', extras: 'Balcón', description: '', image: '', address: '', status: 'activo', created: new Date(Date.now() - 86400000 * 5).toISOString() },
        { id: generateId(), ref: 'HV-003', title: 'Piso con terraza y vistas', type: 'venta', subtype: 'Piso', price: '220.000 €', zone: 'Rubí', rooms: 3, baths: 2, area: 85, floor: '5ª', extras: 'Terraza, Parking', description: '', image: '', address: '', status: 'activo', created: new Date(Date.now() - 86400000 * 8).toISOString() },
        { id: generateId(), ref: 'HV-004', title: 'Ático con vistas a la montaña', type: 'alquiler', subtype: 'Ático', price: '1.100 €/mes', zone: 'Sant Cugat del Vallès', rooms: 2, baths: 1, area: 70, floor: '6ª', extras: 'Parking, Terraza', description: '', image: '', address: '', status: 'activo', created: new Date(Date.now() - 86400000 * 12).toISOString() },
        { id: generateId(), ref: 'HV-005', title: 'Piso céntrico bien comunicado', type: 'venta', subtype: 'Piso', price: '165.000 €', zone: 'Cerdanyola del Vallès', rooms: 4, baths: 1, area: 90, floor: '2ª', extras: 'Trastero', description: '', image: '', address: '', status: 'activo', created: new Date(Date.now() - 86400000 * 15).toISOString() },
        { id: generateId(), ref: 'HV-006', title: 'Estudio moderno recién reformado', type: 'alquiler', subtype: 'Apartamento', price: '850 €/mes', zone: 'Barberà del Vallès', rooms: 1, baths: 1, area: 45, floor: '1ª', extras: 'Amueblado', description: '', image: '', address: '', status: 'activo', created: new Date(Date.now() - 86400000 * 20).toISOString() }
    ];
}

function getDefaultConsultas() {
    return [
        { id: generateId(), nombre: 'María García', telefono: '612 345 678', email: 'maria@email.com', servicio: 'vender', direccion: 'Calle Mayor 12, Terrassa', estado: 'nueva', notas: 'Quiere vender piso de 3 habitaciones. Disponible para visita por las tardes.', created: new Date(Date.now() - 3600000 * 2).toISOString() },
        { id: generateId(), nombre: 'Joan Martínez', telefono: '633 456 789', email: 'joan.m@email.com', servicio: 'hipotecaria', direccion: '', estado: 'contactada', notas: 'Busca hipoteca para primera vivienda. Contrato indefinido. Ahorros: 40.000€.', created: new Date(Date.now() - 86400000).toISOString() },
        { id: generateId(), nombre: 'Laura Pérez', telefono: '655 789 012', email: '', servicio: 'homestaging', direccion: 'Av. Barcelona 45, Sabadell', estado: 'nueva', notas: 'Piso en venta hace 3 meses sin visitas. Quiere Home Staging virtual.', created: new Date(Date.now() - 86400000 * 3).toISOString() }
    ];
}

function getDefaultBlog() {
    return [
        { id: generateId(), titulo: '5 errores que bajan el precio de tu piso (y cómo evitarlos)', categoria: 'Compraventa', estado: 'publicado', resumen: 'Una cocina sin despersonalizar, fotos con el móvil o no tener la documentación lista pueden costarte miles de euros en la venta.', contenido: '', imagen: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop', created: new Date(Date.now() - 86400000 * 5).toISOString() },
        { id: generateId(), titulo: 'Zonas tensionadas en el Vallès Occidental: qué significa para tu alquiler en 2026', categoria: 'Legislación', estado: 'publicado', resumen: 'Terrassa, Sabadell, Rubí y Sant Cugat son zona tensionada hasta 2027. La renta no puede superar la del contrato anterior.', contenido: '', imagen: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&h=400&fit=crop', created: new Date(Date.now() - 86400000 * 12).toISOString() },
        { id: generateId(), titulo: 'Home staging: cómo vender tu piso un 30% más rápido', categoria: 'Home Staging', estado: 'publicado', resumen: 'Despersonalizar, mejorar la iluminación y crear ambientes neutros son las claves para que los compradores se enamoren.', contenido: '', imagen: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop', created: new Date(Date.now() - 86400000 * 20).toISOString() }
    ];
}

function getDefaultTestimonios() {
    return [
        { id: generateId(), nombre: 'María y Joan García', servicio: 'compraventa', zona: 'Terrassa', rating: 5, texto: 'Vendimos nuestro piso en Terrassa en solo 38 días y por encima del precio que esperábamos. La fotografía profesional y el filtrado de visitas marcaron la diferencia.', visible: 'si', created: new Date(Date.now() - 86400000 * 30).toISOString() },
        { id: generateId(), nombre: 'Familia López', servicio: 'compraventa', zona: 'Sabadell', rating: 5, texto: 'Nos ayudaron a encontrar el piso perfecto para nuestra familia. Proceso transparente de principio a fin.', visible: 'si', created: new Date(Date.now() - 86400000 * 45).toISOString() },
        { id: generateId(), nombre: 'Anna L.', servicio: 'hipotecaria', zona: 'Terrassa', rating: 5, texto: 'La asesoría hipotecaria me ahorró 200 euros al mes de cuota respecto a lo que me ofrecía mi banco. En 30 años eso son más de 70.000 euros.', visible: 'si', created: new Date(Date.now() - 86400000 * 60).toISOString() }
    ];
}

function getDefaultAlquileres() {
    var now = Date.now();
    var day = 86400000;
    return [
        { id: generateId(), direccion: 'Calle Mayor 12, 3º 2ª', zona: 'Terrassa', ref: 'HV-002', propietario: 'Juan Pérez García', propTelefono: '612 345 678', propEmail: 'juan.perez@email.com', inquilino: 'María López Fernández', inqTelefono: '633 456 789', fechaInicio: new Date(now - day * 365).toISOString().split('T')[0], fechaFin: new Date(now + day * 60).toISOString().split('T')[0], renta: 950, fianza: 950, ultimoIPC: new Date(now - day * 380).toISOString().split('T')[0], ultimoContacto: new Date(now - day * 100).toISOString().split('T')[0], estado: 'activo', recordatorio: 90, notas: 'Inquilina puntual. Renovación pendiente de confirmar.', created: new Date(now - day * 365).toISOString() },
        { id: generateId(), direccion: 'Av. Barcelona 45, 1º 1ª', zona: 'Sabadell', ref: 'HV-004', propietario: 'Ana Martínez Ruiz', propTelefono: '655 789 012', propEmail: 'ana.martinez@email.com', inquilino: 'Carlos Sánchez Gil', inqTelefono: '644 567 890', fechaInicio: new Date(now - day * 200).toISOString().split('T')[0], fechaFin: new Date(now + day * 530).toISOString().split('T')[0], renta: 1100, fianza: 1100, ultimoIPC: new Date(now - day * 200).toISOString().split('T')[0], ultimoContacto: new Date(now - day * 45).toISOString().split('T')[0], estado: 'activo', recordatorio: 90, notas: '', created: new Date(now - day * 200).toISOString() },
        { id: generateId(), direccion: 'Plaça Nova 8, 4º 3ª', zona: 'Rubí', ref: 'HV-008', propietario: 'Pedro Gómez López', propTelefono: '677 890 123', propEmail: '', inquilino: 'Laura Díaz Moreno', inqTelefono: '688 901 234', fechaInicio: new Date(now - day * 700).toISOString().split('T')[0], fechaFin: new Date(now - day * 5).toISOString().split('T')[0], renta: 850, fianza: 850, ultimoIPC: new Date(now - day * 400).toISOString().split('T')[0], ultimoContacto: new Date(now - day * 200).toISOString().split('T')[0], estado: 'activo', recordatorio: 90, notas: 'Contrato vencido, pendiente renovación o finalización.', created: new Date(now - day * 700).toISOString() }
    ];
}

// ============================================
// LOGIN PAGE
// ============================================
var loginForm = document.getElementById('loginForm');
if (loginForm) {
    if (getStorage(STORAGE_KEYS.auth, false)) {
        window.location.href = 'panel.html';
    }

    var togglePassword = document.getElementById('togglePassword');
    var passwordInput = document.getElementById('password');
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            var isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            togglePassword.querySelector('.eye-open').style.display = isPassword ? 'none' : 'block';
            togglePassword.querySelector('.eye-closed').style.display = isPassword ? 'block' : 'none';
        });
    }

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var username = document.getElementById('username').value.trim();
        var password = document.getElementById('password').value;
        var errorEl = document.getElementById('loginError');
        var creds = getStorage(STORAGE_KEYS.credentials, { user: DEFAULT_USER, pass: DEFAULT_PASS });

        if (username === creds.user && password === creds.pass) {
            setStorage(STORAGE_KEYS.auth, true);
            if (!localStorage.getItem(STORAGE_KEYS.properties)) setStorage(STORAGE_KEYS.properties, getDefaultProperties());
            if (!localStorage.getItem(STORAGE_KEYS.consultas)) setStorage(STORAGE_KEYS.consultas, getDefaultConsultas());
            if (!localStorage.getItem(STORAGE_KEYS.blog)) setStorage(STORAGE_KEYS.blog, getDefaultBlog());
            if (!localStorage.getItem(STORAGE_KEYS.testimonios)) setStorage(STORAGE_KEYS.testimonios, getDefaultTestimonios());
            if (!localStorage.getItem(STORAGE_KEYS.alquileres)) setStorage(STORAGE_KEYS.alquileres, getDefaultAlquileres());
            window.location.href = 'panel.html';
        } else {
            errorEl.textContent = 'Usuario o contraseña incorrectos';
            document.getElementById('password').value = '';
            document.getElementById('password').focus();
        }
    });
}

// ============================================
// PANEL PAGE
// ============================================
var panelPage = document.querySelector('.panel-page');
if (panelPage) {
    if (!getStorage(STORAGE_KEYS.auth, false)) {
        window.location.href = 'login.html';
    }

    // Initialize storage
    if (!localStorage.getItem(STORAGE_KEYS.properties)) setStorage(STORAGE_KEYS.properties, getDefaultProperties());
    if (!localStorage.getItem(STORAGE_KEYS.consultas)) setStorage(STORAGE_KEYS.consultas, getDefaultConsultas());
    if (!localStorage.getItem(STORAGE_KEYS.blog)) setStorage(STORAGE_KEYS.blog, getDefaultBlog());
    if (!localStorage.getItem(STORAGE_KEYS.testimonios)) setStorage(STORAGE_KEYS.testimonios, getDefaultTestimonios());
    if (!localStorage.getItem(STORAGE_KEYS.alquileres)) setStorage(STORAGE_KEYS.alquileres, getDefaultAlquileres());

    // --- Sidebar Navigation ---
    var sidebarLinks = document.querySelectorAll('.sidebar-link[data-section]');
    var sections = document.querySelectorAll('.panel-section');
    var topbarTitle = document.getElementById('topbarTitle');
    var sectionNames = {
        dashboard: 'Dashboard',
        propiedades: 'Propiedades',
        consultas: 'Consultas',
        blog: 'Blog',
        testimonios: 'Testimonios',
        alquileres: 'Gestión Alquileres',
        estadisticas: 'Estadísticas',
        ajustes: 'Ajustes Web'
    };

    function navigateTo(sectionId) {
        sidebarLinks.forEach(function(l) { l.classList.toggle('active', l.dataset.section === sectionId); });
        sections.forEach(function(s) { s.classList.toggle('active', s.id === 'section-' + sectionId); });
        topbarTitle.textContent = sectionNames[sectionId] || sectionId;

        if (sectionId === 'dashboard') updateDashboard();
        if (sectionId === 'propiedades') renderPropertiesTable();
        if (sectionId === 'consultas') renderConsultas();
        if (sectionId === 'blog') renderBlog();
        if (sectionId === 'testimonios') renderTestimonios();
        if (sectionId === 'alquileres') renderAlquileres();
        if (sectionId === 'estadisticas') renderEstadisticas();
        if (sectionId === 'ajustes') loadSettings();

        document.getElementById('sidebar').classList.remove('open');
    }

    sidebarLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navigateTo(link.dataset.section);
        });
    });

    // Dashboard goto links
    document.querySelectorAll('[data-goto]').forEach(function(el) {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            navigateTo(el.dataset.goto);
        });
    });

    // Sidebar toggle (mobile)
    var sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            document.getElementById('sidebar').classList.toggle('open');
        });
    }

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        setStorage(STORAGE_KEYS.auth, false);
        window.location.href = 'login.html';
    });

    // --- Update consultas badge ---
    function updateConsultasBadge() {
        var consultas = getStorage(STORAGE_KEYS.consultas, []);
        var nuevas = consultas.filter(function(c) { return c.estado === 'nueva'; }).length;
        var badge = document.getElementById('consultasBadge');
        if (badge) {
            badge.textContent = nuevas;
            badge.classList.toggle('show', nuevas > 0);
        }
    }

    // ============================================
    // DASHBOARD
    // ============================================
    function updateDashboard() {
        var properties = getStorage(STORAGE_KEYS.properties, []);
        var consultas = getStorage(STORAGE_KEYS.consultas, []);

        document.getElementById('statTotal').textContent = properties.length;
        document.getElementById('statConsultas').textContent = consultas.filter(function(c) { return c.estado === 'nueva'; }).length;
        document.getElementById('statVenta').textContent = properties.filter(function(p) { return p.type === 'venta' && p.status === 'activo'; }).length;
        document.getElementById('statAlquiler').textContent = properties.filter(function(p) { return p.type === 'alquiler' && p.status === 'activo'; }).length;

        document.getElementById('statActivas').textContent = properties.filter(function(p) { return p.status === 'activo'; }).length;
        document.getElementById('statReservadas').textContent = properties.filter(function(p) { return p.status === 'reservado'; }).length;
        document.getElementById('statVendidas').textContent = properties.filter(function(p) { return p.status === 'vendido'; }).length;

        // Recent consultas
        var recentC = consultas.slice().sort(function(a, b) { return new Date(b.created) - new Date(a.created); }).slice(0, 4);
        var dashConsultas = document.getElementById('dashRecentConsultas');
        if (recentC.length === 0) {
            dashConsultas.innerHTML = '<p style="color:var(--gray-400);text-align:center;padding:20px;">Sin consultas</p>';
        } else {
            dashConsultas.innerHTML = recentC.map(function(c) {
                return '<div class="dash-recent-item"><div class="dash-recent-item-info"><span class="dash-recent-item-title">' + escapeHtml(c.nombre) + '</span><span class="dash-recent-item-meta">' + (SERVICE_LABELS[c.servicio] || c.servicio) + ' · ' + timeAgo(c.created) + '</span></div><div class="dash-recent-item-badge"><span class="badge badge-' + c.estado + '">' + (ESTADO_LABELS[c.estado] || c.estado) + '</span></div></div>';
            }).join('');
        }

        // Recent properties
        var recentP = properties.slice().sort(function(a, b) { return new Date(b.created) - new Date(a.created); }).slice(0, 4);
        var dashProps = document.getElementById('dashRecentProperties');
        if (recentP.length === 0) {
            dashProps.innerHTML = '<p style="color:var(--gray-400);text-align:center;padding:20px;">Sin propiedades</p>';
        } else {
            dashProps.innerHTML = recentP.map(function(p) {
                return '<div class="dash-recent-item"><div class="dash-recent-item-info"><span class="dash-recent-item-title">' + escapeHtml(p.title) + '</span><span class="dash-recent-item-meta">' + escapeHtml(p.ref) + ' · ' + escapeHtml(p.zone) + '</span></div><span class="dash-recent-item-price">' + escapeHtml(p.price) + '</span></div>';
            }).join('');
        }

        updateConsultasBadge();
        updateAlquileresBadge();
    }

    // ============================================
    // PROPIEDADES
    // ============================================
    function renderPropertiesTable() {
        var properties = getStorage(STORAGE_KEYS.properties, []);
        var search = (document.getElementById('searchProperties').value || '').toLowerCase();
        var filterType = document.getElementById('filterType').value;
        var filterStatus = document.getElementById('filterStatus').value;

        var filtered = properties.filter(function(p) {
            var matchSearch = !search || p.title.toLowerCase().includes(search) || p.ref.toLowerCase().includes(search) || (p.zone || '').toLowerCase().includes(search);
            var matchType = !filterType || p.type === filterType;
            var matchStatus = !filterStatus || p.status === filterStatus;
            return matchSearch && matchType && matchStatus;
        });

        var tbody = document.getElementById('propertiesTableBody');
        var emptyState = document.getElementById('emptyState');
        var table = document.querySelector('.properties-table');

        if (filtered.length === 0) {
            table.style.display = 'none';
            emptyState.style.display = 'flex';
        } else {
            table.style.display = '';
            emptyState.style.display = 'none';
            tbody.innerHTML = filtered.map(function(p) {
                return '<tr>' +
                    '<td class="ref-cell">' + escapeHtml(p.ref) + '</td>' +
                    '<td>' + escapeHtml(p.title) + '</td>' +
                    '<td><span class="badge badge-' + p.type + '">' + (p.type === 'venta' ? 'Venta' : 'Alquiler') + '</span></td>' +
                    '<td class="price-cell">' + escapeHtml(p.price) + '</td>' +
                    '<td>' + escapeHtml(p.zone) + '</td>' +
                    '<td>' + (p.rooms || '-') + '</td>' +
                    '<td>' + (p.area ? p.area + ' m²' : '-') + '</td>' +
                    '<td><span class="badge badge-' + p.status + '">' + capitalizeFirst(p.status) + '</span></td>' +
                    '<td><div class="action-btns">' +
                    '<button class="action-btn edit-btn" data-id="' + p.id + '" title="Editar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
                    '<button class="action-btn delete delete-btn" data-id="' + p.id + '" data-title="' + escapeHtml(p.title) + '" data-type="property" title="Eliminar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
                    '</div></td></tr>';
            }).join('');
        }

        bindPropertyActions();
    }

    function bindPropertyActions() {
        document.querySelectorAll('.edit-btn').forEach(function(btn) {
            btn.addEventListener('click', function() { openEditPropertyModal(btn.dataset.id); });
        });
        document.querySelectorAll('.delete-btn[data-type="property"]').forEach(function(btn) {
            btn.addEventListener('click', function() { openDeleteModal(btn.dataset.id, btn.dataset.title, 'property'); });
        });
    }

    document.getElementById('searchProperties').addEventListener('input', renderPropertiesTable);
    document.getElementById('filterType').addEventListener('change', renderPropertiesTable);
    document.getElementById('filterStatus').addEventListener('change', renderPropertiesTable);

    // Property Modal
    var propertyModal = document.getElementById('propertyModal');
    var propertyForm = document.getElementById('propertyForm');

    function openAddPropertyModal() {
        window.location.href = 'propiedad-editor.html';
    }

    function openEditPropertyModal(id) {
        window.location.href = 'propiedad-editor.html?id=' + id;
    }

    function closePropertyModal() {
        var propertyModal = document.getElementById('propertyModal');
        if (propertyModal) propertyModal.classList.remove('active');
    }

    document.getElementById('btnAddProperty').addEventListener('click', openAddPropertyModal);
    document.getElementById('btnAddPropertyEmpty').addEventListener('click', openAddPropertyModal);
    document.getElementById('modalClose').addEventListener('click', closePropertyModal);
    document.getElementById('modalCancel').addEventListener('click', closePropertyModal);
    propertyModal.addEventListener('click', function(e) { if (e.target === propertyModal) closePropertyModal(); });

    propertyForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var properties = getStorage(STORAGE_KEYS.properties, []);
        var id = document.getElementById('propId').value;
        var propData = {
            ref: document.getElementById('propRef').value.trim(),
            title: document.getElementById('propTitle').value.trim(),
            type: document.getElementById('propType').value,
            price: document.getElementById('propPrice').value.trim(),
            zone: document.getElementById('propZone').value,
            subtype: document.getElementById('propSubtype').value,
            status: document.getElementById('propStatus').value,
            rooms: parseInt(document.getElementById('propRooms').value) || 0,
            baths: parseInt(document.getElementById('propBaths').value) || 0,
            area: parseInt(document.getElementById('propArea').value) || 0,
            floor: document.getElementById('propFloor').value.trim(),
            extras: document.getElementById('propExtras').value.trim(),
            address: document.getElementById('propAddress').value.trim(),
            description: document.getElementById('propDescription').value.trim(),
            image: document.getElementById('propImage').value.trim()
        };

        if (id) {
            var idx = properties.findIndex(function(p) { return p.id === id; });
            if (idx !== -1) properties[idx] = Object.assign({}, properties[idx], propData);
            showToast('Propiedad actualizada', 'success');
        } else {
            propData.id = generateId();
            propData.created = new Date().toISOString();
            properties.push(propData);
            showToast('Propiedad creada', 'success');
        }

        setStorage(STORAGE_KEYS.properties, properties);
        closePropertyModal();
        renderPropertiesTable();
    });

    // ============================================
    // CONSULTAS
    // ============================================
    function renderConsultas() {
        var consultas = getStorage(STORAGE_KEYS.consultas, []);
        var search = (document.getElementById('searchConsultas').value || '').toLowerCase();
        var filterServicio = document.getElementById('filterServicio').value;
        var filterEstado = document.getElementById('filterEstado').value;

        var filtered = consultas.filter(function(c) {
            var matchSearch = !search || (c.nombre || '').toLowerCase().includes(search) || (c.telefono || '').includes(search) || (c.email || '').toLowerCase().includes(search);
            var matchServicio = !filterServicio || c.servicio === filterServicio;
            var matchEstado = !filterEstado || c.estado === filterEstado;
            return matchSearch && matchServicio && matchEstado;
        }).sort(function(a, b) { return new Date(b.created) - new Date(a.created); });

        var list = document.getElementById('consultasList');
        var emptyEl = document.getElementById('emptyConsultas');

        if (filtered.length === 0) {
            list.innerHTML = '';
            emptyEl.style.display = 'flex';
        } else {
            emptyEl.style.display = 'none';
            list.innerHTML = filtered.map(function(c) {
                var serviceColor = { vender: '#c8923e', alquilar: '#2d8a4e', gestion: '#8b5cf6', hipotecaria: '#2563eb', legal: '#4a4a4a', homestaging: '#f59e0b', reforma: '#dc3545', contacto: '#717171' };
                var bgColor = serviceColor[c.servicio] || '#c8923e';
                return '<div class="consulta-card estado-' + c.estado + '" data-id="' + c.id + '">' +
                    '<div class="consulta-icon" style="background:' + bgColor + '22;color:' + bgColor + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>' +
                    '<div class="consulta-body">' +
                    '<div class="consulta-top"><span class="consulta-name">' + escapeHtml(c.nombre) + '</span><span class="consulta-date">' + timeAgo(c.created) + '</span></div>' +
                    '<div class="consulta-meta"><span>' + (SERVICE_LABELS[c.servicio] || c.servicio) + '</span><span>' + escapeHtml(c.telefono) + '</span>' + (c.email ? '<span>' + escapeHtml(c.email) + '</span>' : '') + '</div>' +
                    (c.notas ? '<div class="consulta-preview">' + escapeHtml(c.notas) + '</div>' : '') +
                    '</div>' +
                    '<div class="consulta-actions">' +
                    '<span class="badge badge-' + c.estado + '">' + (ESTADO_LABELS[c.estado] || c.estado) + '</span>' +
                    '<button class="action-btn edit-consulta-btn" data-id="' + c.id + '" title="Editar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
                    '<button class="action-btn delete delete-consulta-btn" data-id="' + c.id + '" data-title="' + escapeHtml(c.nombre) + '" title="Eliminar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
                    '</div></div>';
            }).join('');

            // Bind click to view detail
            list.querySelectorAll('.consulta-card').forEach(function(card) {
                card.addEventListener('click', function(e) {
                    if (e.target.closest('.action-btn')) return;
                    viewConsultaDetail(card.dataset.id);
                });
            });

            list.querySelectorAll('.edit-consulta-btn').forEach(function(btn) {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    openEditConsultaModal(btn.dataset.id);
                });
            });

            list.querySelectorAll('.delete-consulta-btn').forEach(function(btn) {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    openDeleteModal(btn.dataset.id, btn.dataset.title, 'consulta');
                });
            });
        }

        updateConsultasBadge();
    }

    function viewConsultaDetail(id) {
        var consultas = getStorage(STORAGE_KEYS.consultas, []);
        var c = consultas.find(function(x) { return x.id === id; });
        if (!c) return;

        var body = document.getElementById('consultaDetailBody');
        body.innerHTML = '<div class="detail-grid">' +
            '<div class="detail-field"><label>Nombre</label><p>' + escapeHtml(c.nombre) + '</p></div>' +
            '<div class="detail-field"><label>Teléfono</label><p><a href="tel:' + escapeHtml(c.telefono) + '">' + escapeHtml(c.telefono) + '</a></p></div>' +
            '<div class="detail-field"><label>Email</label><p>' + (c.email ? '<a href="mailto:' + escapeHtml(c.email) + '">' + escapeHtml(c.email) + '</a>' : '-') + '</p></div>' +
            '<div class="detail-field"><label>Servicio</label><p><span class="badge badge-' + c.servicio + '">' + (SERVICE_LABELS[c.servicio] || c.servicio) + '</span></p></div>' +
            '<div class="detail-field"><label>Dirección</label><p>' + (escapeHtml(c.direccion) || '-') + '</p></div>' +
            '<div class="detail-field"><label>Estado</label><p><span class="badge badge-' + c.estado + '">' + (ESTADO_LABELS[c.estado] || c.estado) + '</span></p></div>' +
            '<div class="detail-field"><label>Fecha</label><p>' + formatDateTime(c.created) + '</p></div>' +
            '</div>' +
            (c.notas ? '<div class="detail-field" style="margin-bottom:20px;"><label>Notas</label><p>' + escapeHtml(c.notas) + '</p></div>' : '') +
            '<div class="modal-actions"><button class="btn-cancel" onclick="document.getElementById(\'consultaDetailModal\').classList.remove(\'active\')">Cerrar</button><button class="btn-save" onclick="document.getElementById(\'consultaDetailModal\').classList.remove(\'active\');openEditConsultaModal(\'' + c.id + '\')">Editar</button></div>';

        document.getElementById('consultaDetailModal').classList.add('active');
    }
    window.viewConsultaDetail = viewConsultaDetail;

    // Consulta Modal
    var consultaModal = document.getElementById('consultaModal');
    var consultaForm = document.getElementById('consultaForm');

    function openAddConsultaModal() {
        document.getElementById('consultaModalTitle').textContent = 'Nueva consulta';
        consultaForm.reset();
        document.getElementById('consultaId').value = '';
        consultaModal.classList.add('active');
    }

    function openEditConsultaModal(id) {
        var consultas = getStorage(STORAGE_KEYS.consultas, []);
        var c = consultas.find(function(x) { return x.id === id; });
        if (!c) return;

        document.getElementById('consultaModalTitle').textContent = 'Editar consulta';
        document.getElementById('consultaId').value = c.id;
        document.getElementById('consultaNombre').value = c.nombre;
        document.getElementById('consultaTelefono').value = c.telefono;
        document.getElementById('consultaEmail').value = c.email || '';
        document.getElementById('consultaServicio').value = c.servicio;
        document.getElementById('consultaDireccion').value = c.direccion || '';
        document.getElementById('consultaEstadoField').value = c.estado;
        document.getElementById('consultaNotas').value = c.notas || '';
        consultaModal.classList.add('active');
    }
    window.openEditConsultaModal = openEditConsultaModal;

    document.getElementById('btnAddConsulta').addEventListener('click', openAddConsultaModal);
    consultaModal.addEventListener('click', function(e) { if (e.target === consultaModal) consultaModal.classList.remove('active'); });

    consultaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var consultas = getStorage(STORAGE_KEYS.consultas, []);
        var id = document.getElementById('consultaId').value;
        var data = {
            nombre: document.getElementById('consultaNombre').value.trim(),
            telefono: document.getElementById('consultaTelefono').value.trim(),
            email: document.getElementById('consultaEmail').value.trim(),
            servicio: document.getElementById('consultaServicio').value,
            direccion: document.getElementById('consultaDireccion').value.trim(),
            estado: document.getElementById('consultaEstadoField').value,
            notas: document.getElementById('consultaNotas').value.trim()
        };

        if (id) {
            var idx = consultas.findIndex(function(c) { return c.id === id; });
            if (idx !== -1) consultas[idx] = Object.assign({}, consultas[idx], data);
            showToast('Consulta actualizada', 'success');
        } else {
            data.id = generateId();
            data.created = new Date().toISOString();
            consultas.push(data);
            showToast('Consulta creada', 'success');
        }

        setStorage(STORAGE_KEYS.consultas, consultas);
        consultaModal.classList.remove('active');
        renderConsultas();
    });

    document.getElementById('searchConsultas').addEventListener('input', renderConsultas);
    document.getElementById('filterServicio').addEventListener('change', renderConsultas);
    document.getElementById('filterEstado').addEventListener('change', renderConsultas);

    // ============================================
    // BLOG
    // ============================================
    function renderBlog() {
        var articles = getStorage(STORAGE_KEYS.blog, []);
        var search = (document.getElementById('searchBlog').value || '').toLowerCase();
        var filterCat = document.getElementById('filterCategoria').value;

        var filtered = articles.filter(function(a) {
            var matchSearch = !search || (a.titulo || '').toLowerCase().includes(search);
            var matchCat = !filterCat || a.categoria === filterCat;
            return matchSearch && matchCat;
        }).sort(function(a, b) { return new Date(b.created) - new Date(a.created); });

        var grid = document.getElementById('blogGrid');
        var emptyEl = document.getElementById('emptyBlog');

        if (filtered.length === 0) {
            grid.innerHTML = '';
            emptyEl.style.display = 'flex';
        } else {
            emptyEl.style.display = 'none';
            grid.innerHTML = filtered.map(function(a) {
                var img = a.imagen ? '<img src="' + escapeHtml(a.imagen) + '" class="blog-admin-img" alt="">' : '<div class="blog-admin-img" style="display:flex;align-items:center;justify-content:center;color:var(--gray-300);"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/></svg></div>';
                return '<div class="blog-admin-card">' + img +
                    '<div class="blog-admin-body">' +
                    '<div class="blog-admin-meta"><span class="badge badge-' + a.estado + '">' + capitalizeFirst(a.estado) + '</span><span class="badge" style="background:var(--gray-100);color:var(--gray-600);">' + escapeHtml(a.categoria) + '</span></div>' +
                    '<h4>' + escapeHtml(a.titulo) + '</h4>' +
                    '<p>' + escapeHtml(a.resumen) + '</p>' +
                    '<div class="blog-admin-footer"><span class="blog-admin-date">' + formatDate(a.created) + '</span><div class="action-btns">' +
                    '<button class="action-btn edit-blog-btn" data-id="' + a.id + '" title="Editar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
                    '<button class="action-btn delete delete-blog-btn" data-id="' + a.id + '" data-title="' + escapeHtml(a.titulo) + '" title="Eliminar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
                    '</div></div></div></div>';
            }).join('');

            grid.querySelectorAll('.edit-blog-btn').forEach(function(btn) {
                btn.addEventListener('click', function() { openEditBlogModal(btn.dataset.id); });
            });
            grid.querySelectorAll('.delete-blog-btn').forEach(function(btn) {
                btn.addEventListener('click', function() { openDeleteModal(btn.dataset.id, btn.dataset.title, 'blog'); });
            });
        }
    }

    // Blog Modal
    var blogModal = document.getElementById('blogModal');
    var blogForm = document.getElementById('blogForm');

    function openAddBlogModal() {
        document.getElementById('blogModalTitle').textContent = 'Nuevo artículo';
        blogForm.reset();
        document.getElementById('blogId').value = '';
        blogModal.classList.add('active');
    }

    function openEditBlogModal(id) {
        var articles = getStorage(STORAGE_KEYS.blog, []);
        var a = articles.find(function(x) { return x.id === id; });
        if (!a) return;

        document.getElementById('blogModalTitle').textContent = 'Editar artículo';
        document.getElementById('blogId').value = a.id;
        document.getElementById('blogTitulo').value = a.titulo;
        document.getElementById('blogCategoria').value = a.categoria;
        document.getElementById('blogEstado').value = a.estado;
        document.getElementById('blogResumen').value = a.resumen || '';
        document.getElementById('blogContenido').value = a.contenido || '';
        document.getElementById('blogImagen').value = a.imagen || '';
        blogModal.classList.add('active');
    }

    document.getElementById('btnAddBlog').addEventListener('click', openAddBlogModal);
    var btnAddBlogEmpty = document.getElementById('btnAddBlogEmpty');
    if (btnAddBlogEmpty) btnAddBlogEmpty.addEventListener('click', openAddBlogModal);
    blogModal.addEventListener('click', function(e) { if (e.target === blogModal) blogModal.classList.remove('active'); });

    blogForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var articles = getStorage(STORAGE_KEYS.blog, []);
        var id = document.getElementById('blogId').value;
        var data = {
            titulo: document.getElementById('blogTitulo').value.trim(),
            categoria: document.getElementById('blogCategoria').value,
            estado: document.getElementById('blogEstado').value,
            resumen: document.getElementById('blogResumen').value.trim(),
            contenido: document.getElementById('blogContenido').value.trim(),
            imagen: document.getElementById('blogImagen').value.trim()
        };

        if (id) {
            var idx = articles.findIndex(function(a) { return a.id === id; });
            if (idx !== -1) articles[idx] = Object.assign({}, articles[idx], data);
            showToast('Artículo actualizado', 'success');
        } else {
            data.id = generateId();
            data.created = new Date().toISOString();
            articles.push(data);
            showToast('Artículo creado', 'success');
        }

        setStorage(STORAGE_KEYS.blog, articles);
        blogModal.classList.remove('active');
        renderBlog();
    });

    document.getElementById('searchBlog').addEventListener('input', renderBlog);
    document.getElementById('filterCategoria').addEventListener('change', renderBlog);

    // ============================================
    // TESTIMONIOS
    // ============================================
    function renderTestimonios() {
        var testimonios = getStorage(STORAGE_KEYS.testimonios, []);
        var list = document.getElementById('testimoniosList');
        var emptyEl = document.getElementById('emptyTestimonios');

        if (testimonios.length === 0) {
            list.innerHTML = '';
            emptyEl.style.display = 'flex';
        } else {
            emptyEl.style.display = 'none';
            list.innerHTML = testimonios.sort(function(a, b) { return new Date(b.created) - new Date(a.created); }).map(function(t) {
                var stars = '';
                for (var i = 0; i < (t.rating || 5); i++) stars += '\u2605';
                return '<div class="testimonio-card">' +
                    '<div class="testimonio-header"><span class="testimonio-stars">' + stars + '</span>' +
                    '<div class="action-btns"><button class="action-btn edit-testimonio-btn" data-id="' + t.id + '" title="Editar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button><button class="action-btn delete delete-testimonio-btn" data-id="' + t.id + '" data-title="' + escapeHtml(t.nombre) + '" title="Eliminar"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button></div></div>' +
                    '<p class="testimonio-text">"' + escapeHtml(t.texto) + '"</p>' +
                    '<span class="testimonio-author">' + escapeHtml(t.nombre) + (t.zona ? ' — ' + escapeHtml(t.zona) : '') + '</span>' +
                    '<div class="testimonio-footer"><span class="testimonio-service">' + (SERVICE_LABELS[t.servicio] || t.servicio) + '</span><span class="badge badge-' + (t.visible === 'si' ? 'activo' : 'borrador') + '">' + (t.visible === 'si' ? 'Visible' : 'Oculto') + '</span></div>' +
                    '</div>';
            }).join('');

            list.querySelectorAll('.edit-testimonio-btn').forEach(function(btn) {
                btn.addEventListener('click', function() { openEditTestimonioModal(btn.dataset.id); });
            });
            list.querySelectorAll('.delete-testimonio-btn').forEach(function(btn) {
                btn.addEventListener('click', function() { openDeleteModal(btn.dataset.id, btn.dataset.title, 'testimonio'); });
            });
        }
    }

    // Testimonio Modal
    var testimonioModal = document.getElementById('testimonioModal');
    var testimonioForm = document.getElementById('testimonioForm');

    function openAddTestimonioModal() {
        document.getElementById('testimonioModalTitle').textContent = 'Nuevo testimonio';
        testimonioForm.reset();
        document.getElementById('testimonioId').value = '';
        testimonioModal.classList.add('active');
    }

    function openEditTestimonioModal(id) {
        var testimonios = getStorage(STORAGE_KEYS.testimonios, []);
        var t = testimonios.find(function(x) { return x.id === id; });
        if (!t) return;

        document.getElementById('testimonioModalTitle').textContent = 'Editar testimonio';
        document.getElementById('testimonioId').value = t.id;
        document.getElementById('testimonioNombre').value = t.nombre;
        document.getElementById('testimonioServicio').value = t.servicio;
        document.getElementById('testimonioZona').value = t.zona || '';
        document.getElementById('testimonioRating').value = t.rating || 5;
        document.getElementById('testimonioTexto').value = t.texto;
        document.getElementById('testimonioVisible').value = t.visible || 'si';
        testimonioModal.classList.add('active');
    }

    document.getElementById('btnAddTestimonio').addEventListener('click', openAddTestimonioModal);
    var btnAddTestimonioEmpty = document.getElementById('btnAddTestimonioEmpty');
    if (btnAddTestimonioEmpty) btnAddTestimonioEmpty.addEventListener('click', openAddTestimonioModal);
    testimonioModal.addEventListener('click', function(e) { if (e.target === testimonioModal) testimonioModal.classList.remove('active'); });

    testimonioForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var testimonios = getStorage(STORAGE_KEYS.testimonios, []);
        var id = document.getElementById('testimonioId').value;
        var data = {
            nombre: document.getElementById('testimonioNombre').value.trim(),
            servicio: document.getElementById('testimonioServicio').value,
            zona: document.getElementById('testimonioZona').value.trim(),
            rating: parseInt(document.getElementById('testimonioRating').value),
            texto: document.getElementById('testimonioTexto').value.trim(),
            visible: document.getElementById('testimonioVisible').value
        };

        if (id) {
            var idx = testimonios.findIndex(function(t) { return t.id === id; });
            if (idx !== -1) testimonios[idx] = Object.assign({}, testimonios[idx], data);
            showToast('Testimonio actualizado', 'success');
        } else {
            data.id = generateId();
            data.created = new Date().toISOString();
            testimonios.push(data);
            showToast('Testimonio creado', 'success');
        }

        setStorage(STORAGE_KEYS.testimonios, testimonios);
        testimonioModal.classList.remove('active');
        renderTestimonios();
    });

    // ============================================
    // ESTADÍSTICAS
    // ============================================
    function renderEstadisticas() {
        var properties = getStorage(STORAGE_KEYS.properties, []);
        var consultas = getStorage(STORAGE_KEYS.consultas, []);

        // Properties by type/status
        var propStats = [
            { label: 'En venta (activos)', count: properties.filter(function(p) { return p.type === 'venta' && p.status === 'activo'; }).length, color: '' },
            { label: 'En alquiler (activos)', count: properties.filter(function(p) { return p.type === 'alquiler' && p.status === 'activo'; }).length, color: 'green' },
            { label: 'Reservados', count: properties.filter(function(p) { return p.status === 'reservado'; }).length, color: 'blue' },
            { label: 'Vendidos / Alquilados', count: properties.filter(function(p) { return p.status === 'vendido'; }).length, color: 'purple' },
            { label: 'Borradores', count: properties.filter(function(p) { return p.status === 'borrador'; }).length, color: 'orange' }
        ];
        var maxProp = Math.max.apply(null, propStats.map(function(s) { return s.count; })) || 1;
        document.getElementById('statsBarsProperties').innerHTML = propStats.map(function(s) {
            return '<div class="stats-bar-item"><div class="stats-bar-label"><span>' + s.label + '</span><strong>' + s.count + '</strong></div><div class="stats-bar-track"><div class="stats-bar-fill ' + s.color + '" style="width:' + (s.count / maxProp * 100) + '%"></div></div></div>';
        }).join('');

        // Consultas by service
        var serviceKeys = Object.keys(SERVICE_LABELS);
        var colors = ['', 'green', 'purple', 'blue', '', 'orange', 'red', ''];
        var consultaStats = serviceKeys.map(function(key, i) {
            return { label: SERVICE_LABELS[key], count: consultas.filter(function(c) { return c.servicio === key; }).length, color: colors[i] || '' };
        }).filter(function(s) { return s.count > 0; });
        var maxConsulta = Math.max.apply(null, consultaStats.map(function(s) { return s.count; })) || 1;
        document.getElementById('statsBarsConsultas').innerHTML = consultaStats.length === 0 ? '<p style="color:var(--gray-400);text-align:center;padding:20px;">Sin datos</p>' :
            consultaStats.map(function(s) {
                return '<div class="stats-bar-item"><div class="stats-bar-label"><span>' + s.label + '</span><strong>' + s.count + '</strong></div><div class="stats-bar-track"><div class="stats-bar-fill ' + s.color + '" style="width:' + (s.count / maxConsulta * 100) + '%"></div></div></div>';
            }).join('');

        // Properties by zone
        var zoneCounts = {};
        properties.forEach(function(p) {
            if (p.zone) zoneCounts[p.zone] = (zoneCounts[p.zone] || 0) + 1;
        });
        var zoneStats = Object.entries(zoneCounts).sort(function(a, b) { return b[1] - a[1]; });
        var maxZone = zoneStats.length > 0 ? zoneStats[0][1] : 1;
        var zoneColors = ['', 'green', 'blue', 'purple', 'orange', 'red'];
        document.getElementById('statsBarsZonas').innerHTML = zoneStats.length === 0 ? '<p style="color:var(--gray-400);text-align:center;padding:20px;">Sin datos</p>' :
            zoneStats.map(function(z, i) {
                return '<div class="stats-bar-item"><div class="stats-bar-label"><span>' + escapeHtml(z[0]) + '</span><strong>' + z[1] + '</strong></div><div class="stats-bar-track"><div class="stats-bar-fill ' + (zoneColors[i % zoneColors.length]) + '" style="width:' + (z[1] / maxZone * 100) + '%"></div></div></div>';
            }).join('');

        // Activity timeline
        var activities = [];
        properties.forEach(function(p) { activities.push({ text: 'Propiedad añadida: ' + p.title, date: p.created, type: 'property' }); });
        consultas.forEach(function(c) { activities.push({ text: 'Consulta de ' + c.nombre + ' (' + (SERVICE_LABELS[c.servicio] || c.servicio) + ')', date: c.created, type: 'consulta' }); });
        activities.sort(function(a, b) { return new Date(b.date) - new Date(a.date); });
        var recentActivities = activities.slice(0, 8);

        document.getElementById('statsTimeline').innerHTML = recentActivities.length === 0 ? '<p style="color:var(--gray-400);text-align:center;padding:20px;">Sin actividad</p>' :
            recentActivities.map(function(a) {
                var dotColor = a.type === 'consulta' ? 'var(--green)' : 'var(--amber)';
                return '<div class="stats-timeline-item"><div class="stats-timeline-dot" style="background:' + dotColor + '"></div><div class="stats-timeline-info"><div class="stats-timeline-text">' + escapeHtml(a.text) + '</div><div class="stats-timeline-date">' + timeAgo(a.date) + '</div></div></div>';
            }).join('');
    }

    // ============================================
    // GESTIÓN ALQUILERES
    // ============================================
    function daysUntil(dateStr) {
        if (!dateStr) return Infinity;
        return Math.ceil((new Date(dateStr).getTime() - Date.now()) / 86400000);
    }

    function daysSince(dateStr) {
        if (!dateStr) return Infinity;
        return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
    }

    function needsIPC(contract) {
        if (!contract.ultimoIPC) return true;
        return daysSince(contract.ultimoIPC) >= 365;
    }

    function needsOwnerContact(contract) {
        if (!contract.ultimoContacto) return true;
        var interval = parseInt(contract.recordatorio) || 90;
        return daysSince(contract.ultimoContacto) >= interval;
    }

    function getContractAlerts(c) {
        var alerts = [];
        var daysToEnd = daysUntil(c.fechaFin);

        if (c.estado === 'finalizado') return alerts;

        if (daysToEnd <= 0) {
            alerts.push({ type: 'vencimiento', level: 'urgente', text: 'Contrato vencido hace ' + Math.abs(daysToEnd) + ' días' });
        } else if (daysToEnd <= 30) {
            alerts.push({ type: 'vencimiento', level: 'urgente', text: 'Vence en ' + daysToEnd + ' días' });
        } else if (daysToEnd <= 90) {
            alerts.push({ type: 'vencimiento', level: 'aviso', text: 'Vence en ' + daysToEnd + ' días' });
        }

        if (needsIPC(c)) {
            var ipcDays = c.ultimoIPC ? daysSince(c.ultimoIPC) : null;
            alerts.push({ type: 'ipc', level: 'info', text: ipcDays ? 'IPC sin actualizar (' + ipcDays + ' días)' : 'IPC nunca actualizado' });
        }

        if (needsOwnerContact(c)) {
            var contactDays = c.ultimoContacto ? daysSince(c.ultimoContacto) : null;
            alerts.push({ type: 'contacto', level: 'info', text: contactDays ? 'Sin contactar propietario (' + contactDays + ' días)' : 'Nunca contactado' });
        }

        return alerts;
    }

    function updateAlquileresBadge() {
        var contracts = getStorage(STORAGE_KEYS.alquileres, []);
        var alertCount = 0;
        contracts.forEach(function(c) {
            if (c.estado !== 'finalizado') {
                alertCount += getContractAlerts(c).filter(function(a) { return a.level === 'urgente'; }).length;
            }
        });
        var badge = document.getElementById('alquileresBadge');
        if (badge) {
            badge.textContent = alertCount;
            badge.classList.toggle('show', alertCount > 0);
        }
    }

    function renderAlquileres() {
        var contracts = getStorage(STORAGE_KEYS.alquileres, []);
        var search = (document.getElementById('searchAlquileres').value || '').toLowerCase();
        var filterEstado = document.getElementById('filterAlqEstado').value;

        // Generate all alerts for notification bar
        var allAlerts = [];
        contracts.forEach(function(c) {
            if (c.estado === 'finalizado') return;
            getContractAlerts(c).forEach(function(alert) {
                allAlerts.push({ contract: c, alert: alert });
            });
        });

        // Render notifications
        var notifEl = document.getElementById('alqNotifications');
        var urgentAlerts = allAlerts.filter(function(a) { return a.alert.level === 'urgente'; });
        var warningAlerts = allAlerts.filter(function(a) { return a.alert.level === 'aviso'; });
        var infoAlerts = allAlerts.filter(function(a) { return a.alert.level === 'info'; });

        var notifHtml = '';
        urgentAlerts.forEach(function(a) {
            var icon = a.alert.type === 'vencimiento' ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>' : '';
            notifHtml += '<div class="alq-notif urgente"><div class="alq-notif-icon">' + icon + '</div><div class="alq-notif-body"><strong>' + escapeHtml(a.contract.direccion) + '</strong><span>' + a.alert.text + ' — Inquilino: ' + escapeHtml(a.contract.inquilino) + '</span></div><button class="alq-notif-action" onclick="openEditAlquilerModal(\'' + a.contract.id + '\')">Ver contrato</button></div>';
        });
        warningAlerts.forEach(function(a) {
            notifHtml += '<div class="alq-notif aviso"><div class="alq-notif-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div><div class="alq-notif-body"><strong>' + escapeHtml(a.contract.direccion) + '</strong><span>' + a.alert.text + '</span></div><button class="alq-notif-action" onclick="openEditAlquilerModal(\'' + a.contract.id + '\')">Gestionar</button></div>';
        });

        var ipcAlerts = infoAlerts.filter(function(a) { return a.alert.type === 'ipc'; });
        var contactAlerts = infoAlerts.filter(function(a) { return a.alert.type === 'contacto'; });

        if (ipcAlerts.length > 0) {
            var ipcNames = ipcAlerts.map(function(a) { return escapeHtml(a.contract.direccion); }).join(', ');
            notifHtml += '<div class="alq-notif info"><div class="alq-notif-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div><div class="alq-notif-body"><strong>' + ipcAlerts.length + ' contrato' + (ipcAlerts.length > 1 ? 's' : '') + ' pendiente' + (ipcAlerts.length > 1 ? 's' : '') + ' de actualización IPC</strong><span>' + ipcNames + '</span></div></div>';
        }

        if (contactAlerts.length > 0) {
            var contactNames = contactAlerts.map(function(a) { return escapeHtml(a.contract.propietario); }).join(', ');
            notifHtml += '<div class="alq-notif info"><div class="alq-notif-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div><div class="alq-notif-body"><strong>' + contactAlerts.length + ' propietario' + (contactAlerts.length > 1 ? 's' : '') + ' pendiente' + (contactAlerts.length > 1 ? 's' : '') + ' de contactar</strong><span>' + contactNames + '</span></div></div>';
        }

        notifEl.innerHTML = notifHtml;

        // Stats
        var activos = contracts.filter(function(c) { return c.estado !== 'finalizado'; });
        document.getElementById('alqTotal').textContent = activos.length;
        document.getElementById('alqVencen').textContent = activos.filter(function(c) { return daysUntil(c.fechaFin) <= 90; }).length;
        document.getElementById('alqIPC').textContent = activos.filter(function(c) { return needsIPC(c); }).length;
        document.getElementById('alqContacto').textContent = activos.filter(function(c) { return needsOwnerContact(c); }).length;

        // Filter
        var filtered = contracts.filter(function(c) {
            var matchSearch = !search ||
                (c.direccion || '').toLowerCase().includes(search) ||
                (c.propietario || '').toLowerCase().includes(search) ||
                (c.inquilino || '').toLowerCase().includes(search) ||
                (c.ref || '').toLowerCase().includes(search);

            if (!filterEstado) return matchSearch;
            if (filterEstado === 'por_vencer') return matchSearch && c.estado !== 'finalizado' && daysUntil(c.fechaFin) <= 90 && daysUntil(c.fechaFin) > 0;
            if (filterEstado === 'vencido') return matchSearch && c.estado !== 'finalizado' && daysUntil(c.fechaFin) <= 0;
            return matchSearch && c.estado === filterEstado;
        }).sort(function(a, b) {
            // Urgents first
            var aUrgent = daysUntil(a.fechaFin);
            var bUrgent = daysUntil(b.fechaFin);
            if (a.estado === 'finalizado') aUrgent = 99999;
            if (b.estado === 'finalizado') bUrgent = 99999;
            return aUrgent - bUrgent;
        });

        var list = document.getElementById('alqList');
        var emptyEl = document.getElementById('emptyAlquileres');

        if (filtered.length === 0) {
            list.innerHTML = '';
            emptyEl.style.display = 'flex';
        } else {
            emptyEl.style.display = 'none';
            list.innerHTML = filtered.map(function(c) {
                var alerts = getContractAlerts(c);
                var daysEnd = daysUntil(c.fechaFin);
                var statusColor = 'verde';
                if (c.estado === 'finalizado') statusColor = 'gris';
                else if (daysEnd <= 0) statusColor = 'rojo';
                else if (daysEnd <= 90) statusColor = 'naranja';

                var alertChips = alerts.map(function(a) {
                    var cls = 'alerta-' + a.type;
                    return '<span class="alq-alert-chip ' + cls + '">' + a.text + '</span>';
                }).join('');

                return '<div class="alq-card"><div class="alq-card-top"><div class="alq-card-status ' + statusColor + '"></div><div class="alq-card-body">' +
                    '<div class="alq-card-header"><div class="alq-card-title">' + escapeHtml(c.direccion) + '<small>' + escapeHtml(c.zona) + (c.ref ? ' · ' + escapeHtml(c.ref) : '') + '</small></div><div class="alq-card-badges"><span class="badge badge-' + c.estado + '">' + capitalizeFirst(c.estado === 'por_vencer' ? 'Por vencer' : c.estado) + '</span></div></div>' +
                    (alertChips ? '<div class="alq-card-alerts">' + alertChips + '</div>' : '') +
                    '<div class="alq-card-grid">' +
                    '<div class="alq-card-field"><span class="alq-card-field-label">Propietario</span><span class="alq-card-field-value">' + escapeHtml(c.propietario) + (c.propTelefono ? ' · <a href="tel:' + escapeHtml(c.propTelefono) + '">' + escapeHtml(c.propTelefono) + '</a>' : '') + '</span></div>' +
                    '<div class="alq-card-field"><span class="alq-card-field-label">Inquilino</span><span class="alq-card-field-value">' + escapeHtml(c.inquilino) + (c.inqTelefono ? ' · <a href="tel:' + escapeHtml(c.inqTelefono) + '">' + escapeHtml(c.inqTelefono) + '</a>' : '') + '</span></div>' +
                    '<div class="alq-card-field"><span class="alq-card-field-label">Contrato</span><span class="alq-card-field-value">' + escapeHtml(c.fechaInicio) + ' → ' + escapeHtml(c.fechaFin) + '</span></div>' +
                    '<div class="alq-card-field"><span class="alq-card-field-label">Último IPC</span><span class="alq-card-field-value">' + (c.ultimoIPC || 'Nunca') + '</span></div>' +
                    '<div class="alq-card-field"><span class="alq-card-field-label">Último contacto prop.</span><span class="alq-card-field-value">' + (c.ultimoContacto || 'Nunca') + '</span></div>' +
                    '</div>' +
                    '<div class="alq-card-footer"><span class="alq-card-renta">' + c.renta + ' €/mes</span><div class="action-btns">' +
                    '<button class="action-btn" onclick="markIPCUpdated(\'' + c.id + '\')" title="Marcar IPC actualizado"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></button>' +
                    '<button class="action-btn" onclick="markOwnerContacted(\'' + c.id + '\')" title="Marcar propietario contactado"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.11 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg></button>' +
                    '<button class="action-btn" onclick="openEditAlquilerModal(\'' + c.id + '\')" title="Editar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>' +
                    '<button class="action-btn delete" onclick="openDeleteModal(\'' + c.id + '\',\'' + escapeHtml(c.direccion).replace(/'/g, "\\'") + '\',\'alquiler\')" title="Eliminar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>' +
                    '</div></div></div></div></div>';
            }).join('');
        }

        updateAlquileresBadge();
    }

    // Quick actions
    window.markIPCUpdated = function(id) {
        var contracts = getStorage(STORAGE_KEYS.alquileres, []);
        var idx = contracts.findIndex(function(c) { return c.id === id; });
        if (idx !== -1) {
            contracts[idx].ultimoIPC = new Date().toISOString().split('T')[0];
            setStorage(STORAGE_KEYS.alquileres, contracts);
            renderAlquileres();
            showToast('IPC marcado como actualizado', 'success');
        }
    };

    window.markOwnerContacted = function(id) {
        var contracts = getStorage(STORAGE_KEYS.alquileres, []);
        var idx = contracts.findIndex(function(c) { return c.id === id; });
        if (idx !== -1) {
            contracts[idx].ultimoContacto = new Date().toISOString().split('T')[0];
            setStorage(STORAGE_KEYS.alquileres, contracts);
            renderAlquileres();
            showToast('Contacto con propietario registrado', 'success');
        }
    };

    // Alquiler Modal
    var alquilerModal = document.getElementById('alquilerModal');
    var alquilerForm = document.getElementById('alquilerForm');

    function openAddAlquilerModal() {
        document.getElementById('alquilerModalTitle').textContent = 'Nuevo contrato de alquiler';
        alquilerForm.reset();
        document.getElementById('alqId').value = '';
        alquilerModal.classList.add('active');
    }

    window.openEditAlquilerModal = function(id) {
        var contracts = getStorage(STORAGE_KEYS.alquileres, []);
        var c = contracts.find(function(x) { return x.id === id; });
        if (!c) return;

        document.getElementById('alquilerModalTitle').textContent = 'Editar contrato';
        document.getElementById('alqId').value = c.id;
        document.getElementById('alqDireccion').value = c.direccion;
        document.getElementById('alqZona').value = c.zona || 'Terrassa';
        document.getElementById('alqRef').value = c.ref || '';
        document.getElementById('alqPropietario').value = c.propietario;
        document.getElementById('alqPropTelefono').value = c.propTelefono || '';
        document.getElementById('alqPropEmail').value = c.propEmail || '';
        document.getElementById('alqInquilino').value = c.inquilino;
        document.getElementById('alqInqTelefono').value = c.inqTelefono || '';
        document.getElementById('alqFechaInicio').value = c.fechaInicio || '';
        document.getElementById('alqFechaFin').value = c.fechaFin || '';
        document.getElementById('alqRenta').value = c.renta || '';
        document.getElementById('alqFianza').value = c.fianza || '';
        document.getElementById('alqUltimoIPC').value = c.ultimoIPC || '';
        document.getElementById('alqUltimoContacto').value = c.ultimoContacto || '';
        document.getElementById('alqEstado').value = c.estado || 'activo';
        document.getElementById('alqRecordatorio').value = c.recordatorio || 90;
        document.getElementById('alqNotas').value = c.notas || '';
        alquilerModal.classList.add('active');
    };

    document.getElementById('btnAddAlquiler').addEventListener('click', openAddAlquilerModal);
    var btnAddAlquilerEmpty = document.getElementById('btnAddAlquilerEmpty');
    if (btnAddAlquilerEmpty) btnAddAlquilerEmpty.addEventListener('click', openAddAlquilerModal);
    alquilerModal.addEventListener('click', function(e) { if (e.target === alquilerModal) alquilerModal.classList.remove('active'); });

    alquilerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var contracts = getStorage(STORAGE_KEYS.alquileres, []);
        var id = document.getElementById('alqId').value;
        var data = {
            direccion: document.getElementById('alqDireccion').value.trim(),
            zona: document.getElementById('alqZona').value,
            ref: document.getElementById('alqRef').value.trim(),
            propietario: document.getElementById('alqPropietario').value.trim(),
            propTelefono: document.getElementById('alqPropTelefono').value.trim(),
            propEmail: document.getElementById('alqPropEmail').value.trim(),
            inquilino: document.getElementById('alqInquilino').value.trim(),
            inqTelefono: document.getElementById('alqInqTelefono').value.trim(),
            fechaInicio: document.getElementById('alqFechaInicio').value,
            fechaFin: document.getElementById('alqFechaFin').value,
            renta: parseFloat(document.getElementById('alqRenta').value) || 0,
            fianza: parseFloat(document.getElementById('alqFianza').value) || 0,
            ultimoIPC: document.getElementById('alqUltimoIPC').value,
            ultimoContacto: document.getElementById('alqUltimoContacto').value,
            estado: document.getElementById('alqEstado').value,
            recordatorio: parseInt(document.getElementById('alqRecordatorio').value) || 90,
            notas: document.getElementById('alqNotas').value.trim()
        };

        if (id) {
            var idx = contracts.findIndex(function(c) { return c.id === id; });
            if (idx !== -1) contracts[idx] = Object.assign({}, contracts[idx], data);
            showToast('Contrato actualizado', 'success');
        } else {
            data.id = generateId();
            data.created = new Date().toISOString();
            contracts.push(data);
            showToast('Contrato creado', 'success');
        }

        setStorage(STORAGE_KEYS.alquileres, contracts);
        alquilerModal.classList.remove('active');
        renderAlquileres();
    });

    document.getElementById('searchAlquileres').addEventListener('input', renderAlquileres);
    document.getElementById('filterAlqEstado').addEventListener('change', renderAlquileres);

    // ============================================
    // DELETE MODAL (shared)
    // ============================================
    var deleteModal = document.getElementById('deleteModal');
    var deleteTargetId = null;
    var deleteTargetType = null;

    window.openDeleteModal = function(id, title, type) {
        deleteTargetId = id;
        deleteTargetType = type;
        document.getElementById('deleteItemName').textContent = title;
        deleteModal.classList.add('active');
    }

    function closeDeleteModal() {
        deleteModal.classList.remove('active');
        deleteTargetId = null;
        deleteTargetType = null;
    }

    document.getElementById('deleteModalClose').addEventListener('click', closeDeleteModal);
    document.getElementById('deleteCancelBtn').addEventListener('click', closeDeleteModal);
    deleteModal.addEventListener('click', function(e) { if (e.target === deleteModal) closeDeleteModal(); });

    document.getElementById('deleteConfirmBtn').addEventListener('click', function() {
        if (!deleteTargetId || !deleteTargetType) return;

        var keyMap = { property: STORAGE_KEYS.properties, consulta: STORAGE_KEYS.consultas, blog: STORAGE_KEYS.blog, testimonio: STORAGE_KEYS.testimonios, alquiler: STORAGE_KEYS.alquileres };
        var key = keyMap[deleteTargetType];
        if (key) {
            var items = getStorage(key, []);
            items = items.filter(function(item) { return item.id !== deleteTargetId; });
            setStorage(key, items);
        }

        closeDeleteModal();

        if (deleteTargetType === 'property') renderPropertiesTable();
        if (deleteTargetType === 'consulta') renderConsultas();
        if (deleteTargetType === 'blog') renderBlog();
        if (deleteTargetType === 'testimonio') renderTestimonios();
        if (deleteTargetType === 'alquiler') renderAlquileres();

        showToast('Eliminado correctamente', 'success');
    });

    // ============================================
    // SETTINGS
    // ============================================
    function loadSettings() {
        var settings = getStorage(STORAGE_KEYS.settings, {});
        if (settings.companyName) document.getElementById('setCompanyName').value = settings.companyName;
        if (settings.phone) document.getElementById('setPhone').value = settings.phone;
        if (settings.email) document.getElementById('setEmail').value = settings.email;
        if (settings.address) document.getElementById('setAddress').value = settings.address;
        if (settings.schedule) document.getElementById('setSchedule').value = settings.schedule;
        if (settings.whatsapp) document.getElementById('setWhatsapp').value = settings.whatsapp;
        if (settings.api) document.getElementById('setApi').value = settings.api;
        if (settings.facebook) document.getElementById('setFacebook').value = settings.facebook;
        if (settings.instagram) document.getElementById('setInstagram').value = settings.instagram;
        if (settings.linkedin) document.getElementById('setLinkedin').value = settings.linkedin;
        if (settings.googleMaps) document.getElementById('setGoogleMaps').value = settings.googleMaps;
    }

    document.getElementById('settingsForm').addEventListener('submit', function(e) {
        e.preventDefault();
        var settings = getStorage(STORAGE_KEYS.settings, {});
        settings.companyName = document.getElementById('setCompanyName').value;
        settings.phone = document.getElementById('setPhone').value;
        settings.email = document.getElementById('setEmail').value;
        settings.address = document.getElementById('setAddress').value;
        settings.schedule = document.getElementById('setSchedule').value;
        settings.whatsapp = document.getElementById('setWhatsapp').value;
        settings.api = document.getElementById('setApi').value;
        settings.facebook = document.getElementById('setFacebook').value;
        settings.instagram = document.getElementById('setInstagram').value;
        settings.linkedin = document.getElementById('setLinkedin').value;
        settings.googleMaps = document.getElementById('setGoogleMaps').value;
        setStorage(STORAGE_KEYS.settings, settings);
        showToast('Ajustes guardados', 'success');
    });

    document.getElementById('changePasswordForm').addEventListener('submit', function(e) {
        e.preventDefault();
        var newPass = document.getElementById('newPassword').value;
        var confirmPass = document.getElementById('confirmPassword').value;

        if (newPass.length < 6) {
            showToast('La contraseña debe tener al menos 6 caracteres', 'error');
            return;
        }
        if (newPass !== confirmPass) {
            showToast('Las contraseñas no coinciden', 'error');
            return;
        }

        var creds = getStorage(STORAGE_KEYS.credentials, { user: DEFAULT_USER, pass: DEFAULT_PASS });
        creds.pass = newPass;
        setStorage(STORAGE_KEYS.credentials, creds);
        document.getElementById('newPassword').value = '';
        document.getElementById('confirmPassword').value = '';
        showToast('Contraseña cambiada correctamente', 'success');
    });

    // --- Escape to close modals ---
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.active').forEach(function(m) {
                m.classList.remove('active');
            });
        }
    });

    // --- Init ---
    navigateTo('dashboard');
}
