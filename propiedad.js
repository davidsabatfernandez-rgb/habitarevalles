// ============================================
// PROPERTY DETAIL PAGE - JavaScript
// ============================================

// --- Property database ---
const PROPERTIES = {
    'HV-001': {
        ref: 'HV-001',
        title: 'Piso reformado cerca de la Rambla',
        type: 'venta',
        subtype: 'Piso',
        price: '185.000 €',
        priceNum: 185000,
        oldPrice: '199.000 €',
        zone: 'Terrassa Centro',
        rooms: 3,
        baths: 1,
        area: 75,
        floor: '3ª planta',
        status: 'Reformado',
        energy: 'E',
        energyConsumption: '210 kWh/m² año',
        description: `<p>Fantástico piso completamente reformado en pleno centro de Terrassa, a pocos pasos de la Rambla d'Ègara. La reforma, realizada en 2023, incluye cocina nueva, baño completo, suelos de parquet, carpintería de aluminio con doble acristalamiento y aire acondicionado por conductos.</p>
        <p>Distribuido en 3 habitaciones (una de ellas suite), salón-comedor luminoso con balcón a la calle, cocina independiente equipada y baño con plato de ducha. Orientación sur-este que le proporciona luz natural durante todo el día.</p>
        <p>Finca con ascensor, portería automática y buena comunidad de vecinos. Gastos de comunidad aproximados de 65€/mes.</p>`,
        extras: ['Ascensor', 'Aire acondicionado', 'Balcón', 'Parquet', 'Cocina equipada', 'Doble acristalamiento', 'Portero automático', 'Armarios empotrados', 'Trastero'],
        communityFees: 65,
        estimatedRent: 800,
        demandViews: 14,
        barrioScores: { transport: 9.2, schools: 8.5, shops: 9.5, green: 7.0 },
        neighborhood: {
            transport: 'FGC Terrassa Rambla a 3 min. Bus líneas 1, 4, 7',
            schools: 'Escola Lanaspa-Giralt a 5 min. Institut Terrassa a 8 min.',
            shops: 'Mercado Municipal a 2 min. Centre comercial Parc Vallès a 10 min.',
            health: 'CAP Terrassa Nord a 4 min. Hospital de Terrassa a 12 min.'
        },
        images: [
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=800&fit=crop&q=80',
            'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=600&fit=crop&q=80'
        ]
    },
    'HV-002': {
        ref: 'HV-002',
        title: 'Piso luminoso junto al Parc Catalunya',
        type: 'alquiler',
        subtype: 'Apartamento',
        price: '950 €/mes',
        priceNum: 950,
        zone: 'Sabadell',
        rooms: 2,
        baths: 1,
        area: 65,
        floor: '4ª planta',
        status: 'Buen estado',
        energy: 'D',
        energyConsumption: '175 kWh/m² año',
        description: `<p>Bonito apartamento muy luminoso situado junto al Parc de Catalunya en Sabadell. Ideal para parejas o personas que buscan un piso acogedor y bien comunicado.</p>
        <p>Dispone de 2 habitaciones (doble + individual), salón amplio con acceso a balcón, cocina americana reformada y baño completo. Excelente orientación sur que garantiza luz todo el día.</p>
        <p>Zona tranquila y residencial con todos los servicios a mano. Disponible para entrar a vivir. Se requiere nómina y fianza de 2 meses.</p>`,
        extras: ['Balcón', 'Cocina americana', 'Luz natural', 'Ascensor', 'Parquet', 'Persianas motorizadas'],
        communityFees: 55,
        estimatedRent: 950,
        demandViews: 22,
        barrioScores: { transport: 8.8, schools: 8.0, shops: 9.0, green: 8.5 },
        neighborhood: {
            transport: 'Rodalies Sabadell Centre a 8 min. Bus urbano frecuente',
            schools: 'Escola Samuntada a 5 min. Institut Arraona a 7 min.',
            shops: 'ECI Gran Via a 10 min. Supermercados a 2 min.',
            health: 'CAP Creu Alta a 6 min. Hospital Parc Taulí a 10 min.'
        },
        images: [
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=800&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600573472556-e636c2acda9e?w=800&h=600&fit=crop&q=80'
        ]
    },
    'HV-003': {
        ref: 'HV-003',
        title: 'Piso con jardín comunitario',
        type: 'venta',
        subtype: 'Piso',
        price: '155.000 €',
        priceNum: 155000,
        oldPrice: '170.000 €',
        zone: 'Castellar del Vallès',
        rooms: 3,
        baths: 2,
        area: 88,
        floor: '1ª planta',
        status: 'Para reformar parcialmente',
        energy: 'E',
        energyConsumption: '220 kWh/m² año',
        description: `<p>Amplio piso de 88 m² en Castellar del Vallès con acceso a jardín comunitario, ideal para familias. Situado en una zona residencial muy tranquila con excelentes vecinos.</p>
        <p>Distribuido en 3 habitaciones (principal con armario empotrado), 2 baños (uno en suite), salón-comedor grande, cocina independiente y lavadero. La propiedad necesita actualizar cocina y baños pero la estructura y distribución son excelentes.</p>
        <p>Finca con jardín comunitario, zona de juegos infantil y plaza de parking incluida en el precio. Comunidad bien gestionada con cuota de 80€/mes.</p>`,
        extras: ['Parking incluido', 'Jardín comunitario', 'Zona infantil', 'Lavadero', 'Armarios empotrados', 'Ascensor', 'Trastero', 'Orientación sur'],
        communityFees: 80,
        estimatedRent: 750,
        demandViews: 9,
        barrioScores: { transport: 6.5, schools: 8.0, shops: 7.5, green: 9.2 },
        neighborhood: {
            transport: 'Bus interurbano a Terrassa y Sabadell. Acceso C-1413 rápido',
            schools: 'CEIP El Casal a 3 min. Institut Castellar a 10 min.',
            shops: 'Centre del pueblo a 5 min. Supermercado Mercadona a 3 min.',
            health: 'CAP Castellar del Vallès a 5 min. Hospital Terrassa a 15 min.'
        },
        images: [
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1560448075-bb485b067938?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&h=600&fit=crop&q=80'
        ]
    },
    'HV-004': {
        ref: 'HV-004',
        title: 'Ático con vistas a Montserrat',
        type: 'alquiler',
        subtype: 'Ático',
        price: '1.100 €/mes',
        priceNum: 1100,
        zone: 'Sant Cugat del Vallès',
        rooms: 2,
        baths: 1,
        area: 70,
        floor: '5ª planta (último)',
        status: 'Muy buen estado',
        energy: 'C',
        energyConsumption: '120 kWh/m² año',
        description: `<p>Espectacular ático en Sant Cugat del Vallès con terraza de 20 m² y vistas panorámicas a Montserrat y la sierra de Collserola. Un piso único para disfrutar de la luz y el aire libre.</p>
        <p>Dispone de 2 habitaciones amplias, 1 baño completo reformado, salón-comedor diáfano con salida directa a la terraza y cocina equipada con electrodomésticos de alta gama.</p>
        <p>Finca de obra nueva (2019) con ascensor, parking comunitario y piscina. Zona muy bien comunicada con FGC y acceso rápido a Barcelona por túneles de Vallvidrera.</p>`,
        extras: ['Terraza 20 m²', 'Vistas a Montserrat', 'Piscina comunitaria', 'Parking comunitario', 'Ascensor', 'Aire acondicionado', 'Electrodomésticos gama alta', 'Obra nueva 2019'],
        communityFees: 90,
        estimatedRent: 1100,
        demandViews: 18,
        barrioScores: { transport: 8.5, schools: 9.0, shops: 8.0, green: 9.5 },
        neighborhood: {
            transport: 'FGC Sant Cugat a 7 min. Acceso túneles Vallvidrera a 5 min.',
            schools: 'CEIP Pins del Vallès a 6 min. Diversos colegios internacionales',
            shops: 'Sant Cugat Comerç a 5 min. Supermercat a 2 min.',
            health: 'Hospital General de Catalunya a 8 min. CAP a 5 min.'
        },
        images: [
            'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&h=800&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&h=600&fit=crop&q=80'
        ]
    },
    'HV-005': {
        ref: 'HV-005',
        title: 'Piso con terraza y parking',
        type: 'venta',
        subtype: 'Piso',
        price: '210.000 €',
        priceNum: 210000,
        zone: 'Rubí',
        rooms: 4,
        baths: 2,
        area: 95,
        floor: '2ª planta',
        status: 'Reformado 2022',
        energy: 'D',
        energyConsumption: '160 kWh/m² año',
        description: `<p>Magnífico piso de 4 habitaciones en Rubí, completamente reformado en 2022. Ideal para familias que buscan espacio y calidad de vida a precio razonable.</p>
        <p>La reforma ha sido integral: nueva instalación eléctrica y fontanería, cocina de diseño con isla, 2 baños completos, suelos de tarima flotante y ventanas oscilobatientes con rotura de puente térmico.</p>
        <p>Dispone de terraza de 12 m², plaza de parking y trastero en el mismo edificio. Finca con ascensor y buena comunidad.</p>`,
        extras: ['Terraza 12 m²', 'Parking', 'Trastero', 'Cocina con isla', 'Ascensor', 'Reformado integral 2022', 'Aire acondicionado', 'Tarima flotante', 'Doble acristalamiento'],
        communityFees: 70,
        estimatedRent: 900,
        demandViews: 11,
        barrioScores: { transport: 7.5, schools: 8.5, shops: 8.0, green: 7.8 },
        neighborhood: {
            transport: 'FGC Rubí a 10 min. Bus a Barcelona directo. Acceso AP-7 y B-30',
            schools: 'CEIP Rivo Rubeo a 4 min. Institut Duc de Montblanc a 8 min.',
            shops: 'Centre Comercial Gran Via a 10 min. Mercat Municipal a 6 min.',
            health: 'CAP Anton de Borja a 7 min. Hospital Mútua Terrassa a 12 min.'
        },
        images: [
            'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&h=800&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop&q=80'
        ]
    },
    'HV-006': {
        ref: 'HV-006',
        title: 'Estudio moderno recién reformado',
        type: 'alquiler',
        subtype: 'Estudio',
        price: '800 €/mes',
        priceNum: 800,
        zone: 'Barberà del Vallès',
        rooms: 1,
        baths: 1,
        area: 45,
        floor: '2ª planta',
        status: 'A estrenar',
        energy: 'C',
        energyConsumption: '115 kWh/m² año',
        description: `<p>Estudio totalmente reformado y amueblado, listo para entrar a vivir. Perfecto para una persona o pareja que busca un primer piso moderno y funcional.</p>
        <p>Espacio diáfano con zona de estar-dormitorio, cocina americana equipada con electrodomésticos nuevos (nevera, vitro, horno, lavadora), baño completo con plato de ducha y buena ventilación.</p>
        <p>Se entrega completamente amueblado: cama 150cm, sofá, mesa comedor, escritorio y armario. Solo tienes que traer tus cosas.</p>`,
        extras: ['Amueblado completo', 'Electrodomésticos nuevos', 'Cocina americana', 'Aire acondicionado', 'A estrenar', 'Lavadora incluida'],
        communityFees: 45,
        estimatedRent: 800,
        demandViews: 27,
        barrioScores: { transport: 8.0, schools: 7.5, shops: 7.0, green: 6.8 },
        neighborhood: {
            transport: 'Rodalies Barberà a 5 min. Bus a Barcelona y UAB',
            schools: 'Cerca de la UAB (5 min en bus). Escuelas públicas a 4 min.',
            shops: 'Baricentro a 8 min. Supermercados a 2 min.',
            health: 'CAP Barberà a 5 min. Hospital Parc Taulí a 12 min.'
        },
        images: [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&h=600&fit=crop&q=80',
            'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&h=600&fit=crop&q=80'
        ]
    }
};

// --- Get property ref from URL ---
function getRefFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('ref');
}

// --- Escape HTML ---
function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// --- Format number ---
function formatNum(n) {
    return n.toLocaleString('es-ES');
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    const ref = getRefFromURL();
    const prop = PROPERTIES[ref];

    if (!prop) {
        document.querySelector('.detail-main').innerHTML = `
            <div style="text-align:center; padding:60px 0;">
                <h2 style="margin-bottom:12px;">Propiedad no encontrada</h2>
                <p style="color:var(--gray-500); margin-bottom:24px;">La referencia "${escapeHtml(ref || '')}" no existe.</p>
                <a href="index.html#propiedades" class="btn btn-primary">Ver propiedades</a>
            </div>`;
        return;
    }

    // Page title
    document.getElementById('pageTitle').textContent = `${prop.title} | Habitare Vallès`;
    document.getElementById('breadcrumbTitle').textContent = prop.title;

    // Gallery
    renderGallery(prop.images);

    // Header
    const badge = document.getElementById('detailBadge');
    badge.textContent = prop.type === 'venta' ? 'En Venta' : 'Alquiler';
    if (prop.type === 'alquiler') badge.classList.add('rent');
    document.getElementById('detailRef').textContent = `Ref: ${prop.ref}`;
    document.getElementById('detailTitle').textContent = prop.title;
    document.getElementById('detailLocation').querySelector('span').textContent = `${prop.zone}, Barcelona`;
    document.getElementById('detailPrice').textContent = prop.price;

    // Old price (strikethrough)
    if (prop.oldPrice) {
        const oldPriceEl = document.getElementById('detailPriceOld');
        oldPriceEl.textContent = prop.oldPrice;
        oldPriceEl.style.display = 'inline';
    }

    if (prop.type === 'venta' && prop.area > 0) {
        const priceM2 = Math.round(prop.priceNum / prop.area);
        document.getElementById('detailPriceM2').textContent = `${formatNum(priceM2)} €/m²`;
    }

    // Media tabs
    setupMediaTabs();

    // Features
    document.getElementById('featRooms').textContent = prop.rooms;
    document.getElementById('featBaths').textContent = prop.baths;
    document.getElementById('featArea').textContent = prop.area + ' m²';
    document.getElementById('featFloor').textContent = prop.floor || '-';
    document.getElementById('featType').textContent = prop.subtype;
    document.getElementById('featStatus').textContent = prop.status;

    // Description
    document.getElementById('detailDescription').innerHTML = prop.description;

    // Amenities
    const amenitiesEl = document.getElementById('amenitiesGrid');
    amenitiesEl.innerHTML = prop.extras.map(e => `
        <div class="amenity-tag">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            ${escapeHtml(e)}
        </div>
    `).join('');

    // Neighborhood
    const nb = prop.neighborhood;
    document.getElementById('neighborhoodInfo').innerHTML = `
        <div class="neighborhood-item">
            <div class="neighborhood-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            </div>
            <div class="neighborhood-info">
                <h4>Transporte</h4>
                <p>${escapeHtml(nb.transport)}</p>
            </div>
        </div>
        <div class="neighborhood-item">
            <div class="neighborhood-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            </div>
            <div class="neighborhood-info">
                <h4>Colegios</h4>
                <p>${escapeHtml(nb.schools)}</p>
            </div>
        </div>
        <div class="neighborhood-item">
            <div class="neighborhood-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            </div>
            <div class="neighborhood-info">
                <h4>Comercios</h4>
                <p>${escapeHtml(nb.shops)}</p>
            </div>
        </div>
        <div class="neighborhood-item">
            <div class="neighborhood-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            </div>
            <div class="neighborhood-info">
                <h4>Salud</h4>
                <p>${escapeHtml(nb.health)}</p>
            </div>
        </div>
    `;

    // Energy certificate
    document.querySelectorAll('.energy-bar').forEach(bar => bar.classList.remove('active'));
    const energyClass = '.energy-' + prop.energy.toLowerCase();
    const activeBar = document.querySelector(energyClass);
    if (activeBar) activeBar.classList.add('active');
    document.getElementById('energyConsumption').textContent = prop.energyConsumption;

    // Map
    document.getElementById('mapLocation').textContent = `${prop.zone}, Barcelona`;

    // Contact form ref
    document.getElementById('contactRef').value = prop.ref;
    document.getElementById('contactMessage').placeholder = `Me interesa el piso ${prop.ref} (${prop.title}). ¿Podríamos concertar una visita?`;

    // Demand banner
    setupDemandBanner(prop);

    // Barrio scores
    renderBarrioScores(prop.barrioScores);

    // Mortgage / Rental costs + Total cost / Real monthly cost
    if (prop.type === 'venta') {
        document.getElementById('sidebarMortgage').style.display = '';
        document.getElementById('sidebarRental').style.display = 'none';
        document.getElementById('sidebarTotalCost').style.display = '';
        document.getElementById('sidebarRealCost').style.display = 'none';
        document.getElementById('sidebarYield').style.display = '';
        setupMortgage(prop.priceNum);
        setupTotalCost(prop.priceNum);
        setupYield(prop);
    } else {
        document.getElementById('sidebarMortgage').style.display = 'none';
        document.getElementById('sidebarRental').style.display = '';
        document.getElementById('sidebarTotalCost').style.display = 'none';
        document.getElementById('sidebarRealCost').style.display = '';
        document.getElementById('sidebarYield').style.display = 'none';
        setupRentalCosts(prop.priceNum);
        setupRealMonthlyCost(prop);
    }

    // Similar properties
    renderSimilar(prop);

    // Share buttons
    setupShare(prop);

    // Contact form
    setupContactForm(prop);

    // Mobile menu
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('open');
        });
    }

    // Header scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
});

// --- Gallery ---
function renderGallery(images) {
    const grid = document.getElementById('galleryGrid');
    const showCount = Math.min(images.length, 3);

    grid.innerHTML = images.slice(0, showCount).map((img, i) => {
        const isLast = i === showCount - 1 && images.length > showCount;
        return `
            <div class="gallery-item" data-index="${i}">
                <img src="${img}" alt="Foto ${i + 1}" loading="${i === 0 ? 'eager' : 'lazy'}">
                ${isLast ? `<div class="gallery-more">+${images.length - showCount} fotos más</div>` : ''}
            </div>
        `;
    }).join('');

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCounter = document.getElementById('lightboxCounter');
    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        lightboxImg.src = images[currentIndex];
        lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    grid.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => openLightbox(parseInt(item.dataset.index)));
    });

    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

    document.getElementById('lightboxPrev').addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentIndex];
        lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
    });

    document.getElementById('lightboxNext').addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % images.length;
        lightboxImg.src = images[currentIndex];
        lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
        if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
    });
}

// --- Mortgage Calculator ---
function setupMortgage(priceNum) {
    const down = Math.round(priceNum * 0.2);
    const loan = priceNum - down;

    document.getElementById('mortPrice').textContent = formatNum(priceNum) + ' €';
    document.getElementById('mortDown').textContent = formatNum(down) + ' €';
    document.getElementById('mortLoan').textContent = formatNum(loan) + ' €';

    function calculate() {
        const years = parseInt(document.getElementById('mortYears').value);
        const rate = parseFloat(document.getElementById('mortRate').value) / 100;
        const months = years * 12;
        const monthlyRate = rate / 12;
        const monthly = loan * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
        document.getElementById('mortMonthly').textContent = formatNum(Math.round(monthly)) + ' €/mes';
    }

    calculate();
    document.getElementById('mortYears').addEventListener('change', calculate);
    document.getElementById('mortRate').addEventListener('input', calculate);
}

// --- Rental Costs ---
function setupRentalCosts(monthlyPrice) {
    const deposit = monthlyPrice * 2;
    const fees = monthlyPrice;
    const total = monthlyPrice + deposit + fees;

    document.getElementById('rentalPrice').textContent = formatNum(monthlyPrice) + ' €';
    document.getElementById('rentalDeposit').textContent = formatNum(deposit) + ' €';
    document.getElementById('rentalFees').textContent = formatNum(fees) + ' €';
    document.getElementById('rentalTotal').textContent = formatNum(total) + ' €';
}

// --- Similar Properties ---
function renderSimilar(currentProp) {
    const similar = Object.values(PROPERTIES)
        .filter(p => p.ref !== currentProp.ref && p.type === currentProp.type)
        .slice(0, 3);

    const list = document.getElementById('similarList');
    if (similar.length === 0) {
        list.innerHTML = '<p style="font-size:0.85rem;color:var(--gray-400);">No hay propiedades similares</p>';
        return;
    }

    list.innerHTML = similar.map(p => `
        <a href="propiedad.html?ref=${p.ref}" class="similar-item">
            <img src="${p.images[0]}" alt="${escapeHtml(p.title)}" class="similar-img" loading="lazy">
            <div class="similar-info">
                <div class="similar-title">${escapeHtml(p.title)}</div>
                <div class="similar-meta">${escapeHtml(p.zone)} · ${p.rooms} hab. · ${p.area} m²</div>
                <div class="similar-price">${escapeHtml(p.price)}</div>
            </div>
        </a>
    `).join('');
}

// --- Share ---
function setupShare(prop) {
    const url = window.location.href;
    const text = `${prop.title} - ${prop.price} en ${prop.zone}`;

    document.getElementById('shareCopy').addEventListener('click', () => {
        navigator.clipboard.writeText(url).then(() => {
            const btn = document.getElementById('shareCopy');
            btn.textContent = 'Enlace copiado';
            setTimeout(() => { btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copiar enlace'; }, 2000);
        });
    });

    document.getElementById('shareWhatsapp').addEventListener('click', () => {
        window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank');
    });

    document.getElementById('shareEmail').addEventListener('click', () => {
        window.location.href = 'mailto:?subject=' + encodeURIComponent(text) + '&body=' + encodeURIComponent('Mira esta propiedad: ' + url);
    });
}

// --- Contact Form ---
function setupContactForm(prop) {
    const form = document.getElementById('propertyContactForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const original = btn.textContent;
        btn.textContent = 'Enviando...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = 'Solicitud enviada';
            btn.style.background = 'var(--green)';
            btn.style.borderColor = 'var(--green)';
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.disabled = false;
                form.reset();
                document.getElementById('contactMessage').placeholder = `Me interesa el piso ${prop.ref} (${prop.title}). ¿Podríamos concertar una visita?`;
            }, 3000);
        }, 1000);
    });
}

// --- Demand Banner ---
function setupDemandBanner(prop) {
    const views = prop.demandViews || Math.floor(Math.random() * 15) + 8;
    let text = '';
    if (views >= 20) {
        text = `Muy alta demanda: ${views} personas han visto este piso esta semana`;
    } else if (views >= 10) {
        text = `Alta demanda: ${views} personas han visto este piso esta semana`;
    } else {
        text = `${views} personas han visto este piso esta semana`;
    }
    document.getElementById('demandText').textContent = text;
}

// --- Barrio Scores ---
function renderBarrioScores(scores) {
    if (!scores) return;
    const circumference = 2 * Math.PI * 20; // r=20

    const items = [
        { key: 'transport', label: 'Transporte', desc: 'Acceso a metro, tren y bus' },
        { key: 'schools', label: 'Colegios', desc: 'Escuelas y centros educativos' },
        { key: 'shops', label: 'Comercios', desc: 'Tiendas, supermercados, ocio' },
        { key: 'green', label: 'Zonas verdes', desc: 'Parques y espacios al aire libre' }
    ];

    const container = document.getElementById('barrioScores');
    container.innerHTML = items.map(item => {
        const score = scores[item.key] || 0;
        const percent = score / 10;
        const offset = circumference * (1 - percent);
        const color = score >= 8 ? '#2d8a4e' : score >= 6 ? '#c8923e' : '#f15a22';
        return `
            <div class="barrio-score-item">
                <div class="barrio-score-ring">
                    <svg viewBox="0 0 48 48">
                        <circle class="ring-bg" cx="24" cy="24" r="20"/>
                        <circle class="ring-fill" cx="24" cy="24" r="20" style="stroke: ${color}; stroke-dasharray: ${circumference}; stroke-dashoffset: ${offset};"/>
                    </svg>
                    <span class="barrio-score-number">${score}</span>
                </div>
                <div class="barrio-score-info">
                    <h4>${item.label}</h4>
                    <p>${item.desc}</p>
                </div>
            </div>
        `;
    }).join('');
}

// --- Total Cost of Purchase ---
function setupTotalCost(priceNum) {
    const itp = Math.round(priceNum * 0.10);
    const notary = Math.round(priceNum * 0.003 + 300);
    const registry = Math.round(priceNum * 0.002 + 200);
    const gestoria = 400;
    const tasacion = 350;
    const total = priceNum + itp + notary + registry + gestoria + tasacion;

    document.getElementById('tcPrice').textContent = formatNum(priceNum) + ' €';
    document.getElementById('tcITP').textContent = formatNum(itp) + ' €';
    document.getElementById('tcNotary').textContent = formatNum(notary) + ' €';
    document.getElementById('tcRegistry').textContent = formatNum(registry) + ' €';
    document.getElementById('tcGestoria').textContent = formatNum(gestoria) + ' €';
    document.getElementById('tcTasacion').textContent = formatNum(tasacion) + ' €';
    document.getElementById('tcTotal').textContent = formatNum(total) + ' €';
}

// --- Real Monthly Cost (rental) ---
function setupRealMonthlyCost(prop) {
    const rent = prop.priceNum;
    const community = prop.communityFees || 60;
    const utilities = Math.round(prop.area * 1.8);
    const insurance = 25;
    const total = rent + community + utilities + insurance;

    document.getElementById('rcRent').textContent = formatNum(rent) + ' €';
    document.getElementById('rcCommunity').textContent = formatNum(community) + ' €';
    document.getElementById('rcUtilities').textContent = formatNum(utilities) + ' €';
    document.getElementById('rcInsurance').textContent = formatNum(insurance) + ' €';
    document.getElementById('rcTotal').textContent = formatNum(total) + ' €';
}

// --- Investment Yield ---
function setupYield(prop) {
    const estimatedRent = prop.estimatedRent || 0;
    const annualIncome = estimatedRent * 12;
    const yieldPercent = ((annualIncome / prop.priceNum) * 100).toFixed(1);

    document.getElementById('yieldRent').textContent = formatNum(estimatedRent) + ' €/mes';
    document.getElementById('yieldAnnual').textContent = formatNum(annualIncome) + ' €';
    document.getElementById('yieldPercent').textContent = yieldPercent + '%';
    document.getElementById('yieldBadge').textContent = yieldPercent + '%';
}

// --- Media Tabs ---
function setupMediaTabs() {
    const tabs = document.querySelectorAll('.media-tab');
    const panels = {
        fotos: document.getElementById('panelFotos'),
        videos: document.getElementById('panelVideos'),
        tour360: document.getElementById('panelTour360')
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            Object.values(panels).forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            panels[tab.dataset.media].classList.add('active');
        });
    });
}
