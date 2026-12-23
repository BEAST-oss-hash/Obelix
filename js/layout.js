/* ==========================================================================
   LAYOUT COMMUN (HEADER, NAVIGATION, FOOTER, AMBIANCE, LIGHTBOX, MODALE)
   Injecté par chaîne JS pour fonctionner aussi en ouverture directe (file://)
   ========================================================================== */

(function injectSharedLayout() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const current = path === '' ? 'index.html' : path.toLowerCase();

  const navItems = [
    { href: 'index.html', label: 'Accueil' },
    { href: 'fast-food.html', label: 'Fast-Food' },
    { href: 'jeux.html', label: 'Jeux' },
    { href: 'reservation.html', label: 'Réservation' },
    { href: 'infos.html', label: 'Infos' }
  ];

  const linksHtml = navItems
    .map(item => {
      const isActive = current === item.href ? ' class="active" aria-current="page"' : '';
      return `<a href="${item.href}"${isActive}>${item.label}</a>`;
    })
    .join('');

  const ambianceHtml = `
    <div class="ambiance-bg" aria-hidden="true">
      <span class="amb-spot amb-spot-3"></span>
      <span class="amb-spot amb-spot-4"></span>
    </div>
  `;

  const headerHtml = `
    <header class="navbar" id="navbar">
      <div class="container nav-inner">
        <a href="index.html" class="logo" aria-label="OBÉLIX - Accueil">
          <span class="logo-o logo-fluid" aria-hidden="true">
            <span class="logo-o-hole"></span>
          </span>
          <span>BÉLIX</span>
        </a>

        <nav class="nav-links" aria-label="Navigation principale">
          ${linksHtml}
          <a href="reservation.html" class="btn btn-primary btn-press nav-cta">Réserver</a>
        </nav>

        <button class="burger" id="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mobileMenu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>

    <nav class="mobile-menu" id="mobileMenu" aria-label="Navigation mobile">
      ${linksHtml}
      <a href="reservation.html" class="btn btn-primary btn-press mobile-cta">Réserver maintenant</a>
    </nav>
  `;

  const footerHtml = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="index.html" class="logo footer-logo" aria-label="OBÉLIX - Accueil">
              <span class="logo-o logo-fluid" aria-hidden="true">
                <span class="logo-o-hole footer-hole"></span>
              </span>
              <span>BÉLIX</span>
            </a>
            <p class="footer-tagline">Fast-food &amp; salle d’attractions à Lomé.<br>Burgers, tacos, baby-foot, air hockey et consoles.</p>
          </div>

          <div>
            <h4>Pages</h4>
            <a href="index.html">Accueil</a>
            <a href="fast-food.html">La carte &amp; formules</a>
            <a href="jeux.html">Jeux &amp; tournois</a>
            <a href="reservation.html">Réservation</a>
          </div>

          <div>
            <h4>Infos</h4>
            <a href="infos.html">Adresse &amp; horaires</a>
            <a href="infos.html#extras">Carte de fidélité</a>
            <a href="infos.html#extras">Anniversaires</a>
            <a href="infos.html#extras">Privatisation</a>
          </div>

          <div>
            <h4>Contact</h4>
            <p>Deux Lions, Lomé</p>
            <p><a href="tel:+22890556322">90 55 63 22</a></p>
            <p><a href="mailto:contact@obelix-lome.tg">contact@obelix-lome.tg</a></p>
          </div>
        </div>

        <div class="footer-bottom">
          <span>OBÉLIX Lomé — Deux Lions</span>
          <span>Lun–Jeu 12h–23h · Ven–Sam 12h–01h · Dim 14h–22h</span>
        </div>
      </div>
    </footer>

    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightboxCaption">
      <div class="lightbox-dialog">
        <button class="lightbox-close" id="lightboxClose" aria-label="Fermer l’aperçu">×</button>
        <div class="lightbox-frame" id="lightboxFrame">
          <span id="lightboxText">Photo</span>
        </div>
        <p class="lightbox-caption" id="lightboxCaption"></p>
      </div>
    </div>

    <div class="modal-overlay" id="modalOverlay">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button class="modal-close" id="modalClose" aria-label="Fermer la fenêtre">×</button>
        <div id="modalBody"></div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('afterbegin', ambianceHtml + headerHtml);
  document.body.insertAdjacentHTML('beforeend', footerHtml);
})();
