// ============================================
// SITE-WIDE AUTH GATE (temporary)
// ============================================
(function() {
    if (sessionStorage.getItem('hv_site_auth') === 'ok') return;

    // Don't block the admin login page itself
    if (window.location.pathname.includes('/admin/login.html')) return;

    document.documentElement.style.display = 'none';

    var u = prompt('Usuario:');
    var p = prompt('Contraseña:');

    if (u === 'Pumuka' && p === 'Pumuka14') {
        sessionStorage.setItem('hv_site_auth', 'ok');
        document.documentElement.style.display = '';
    } else {
        document.body.innerHTML = '<h1 style="text-align:center;margin-top:20vh;font-family:sans-serif;">Acceso denegado</h1>';
        document.documentElement.style.display = '';
    }
})();
