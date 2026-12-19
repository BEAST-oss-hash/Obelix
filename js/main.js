    /* ========== NAVBAR SCROLL ========== */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });

    /* ========== BURGER MENU ========== */
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');

    burger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    /* ========== ACTIVE NAV LINK ========== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

    function updateActiveNav() {
      let current = '';
      sections.forEach(sec => {
        const top = sec.offsetTop - 100;
        if (window.scrollY >= top) current = sec.getAttribute('id');
      });
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    }
    window.addEventListener('scroll', updateActiveNav);

    /* ========== MENU TABS & FILTERS ========== */
    const tabs = document.querySelectorAll('.menu-tab');
    const cards = document.querySelectorAll('.food-card');
    const filterVeg = document.getElementById('filterVeg');
    const filterSpicy = document.getElementById('filterSpicy');
    let currentCat = 'all';

    function filterMenu() {
      const vegOnly = filterVeg.checked;
      const spicyOnly = filterSpicy.checked;

      cards.forEach(card => {
        const cat = card.dataset.cat;
        const isVeg = card.dataset.veg === '1';
        const isSpicy = card.dataset.spicy === '1';

        let show = (currentCat === 'all' || cat === currentCat);
        if (vegOnly && !isVeg) show = false;
        if (spicyOnly && !isSpicy) show = false;

        card.classList.toggle('hidden', !show);
      });
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCat = tab.dataset.cat;
        filterMenu();
      });
    });

    filterVeg.addEventListener('change', filterMenu);
    filterSpicy.addEventListener('change', filterMenu);

    /* ========== SCROLL REVEAL ========== */
    const revealEls = document.querySelectorAll('.reveal, .food-card, .gamer-card, .console-card, .event-card, .gallery-item, .extra-card');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), (i % 6) * 60);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));

    /* ========== RÉSERVATION FORM ========== */
    const form = document.getElementById('resaForm');
    const successMsg = document.getElementById('resaSuccess');

    // Date min = today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const fields = [
        { id: 'console', check: v => v !== '' },
        { id: 'date', check: v => v !== '' },
        { id: 'creneau', check: v => v !== '' },
        { id: 'joueurs', check: v => v !== '' },
        { id: 'nom', check: v => v.trim().length >= 2 },
        { id: 'tel', check: v => /^[0-9\s+\-.]{10,}$/.test(v.trim()) }
      ];

      fields.forEach(f => {
        const el = document.getElementById(f.id);
        const group = el.closest('.form-group');
        const ok = f.check(el.value);
        group.classList.toggle('invalid', !ok);
        if (!ok) valid = false;
      });

      if (valid) {
        successMsg.classList.add('show');
        form.querySelectorAll('input, select').forEach(el => el.disabled = true);
        form.querySelector('button[type="submit"]').style.display = 'none';
        // Scroll to success
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    // Clear error on input
    form.querySelectorAll('input, select').forEach(el => {
      el.addEventListener('input', () => {
        el.closest('.form-group').classList.remove('invalid');
      });
    });

    function scrollToResa(consoleVal) {
      document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' });
      if (consoleVal) {
        setTimeout(() => {
          document.getElementById('console').value = consoleVal;
        }, 400);
      }
    }

    /* ========== GALLERY LIGHTBOX ========== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    document.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const emoji = item.querySelector('.placeholder').textContent;
        lightboxImg.textContent = emoji;
        lightboxImg.style.background = getComputedStyle(item.querySelector('.placeholder')).background;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    /* ========== MODALS ========== */
    const modalOverlay = document.getElementById('modalOverlay');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.getElementById('modalClose');

    const modalContents = {
      order: {
        title: 'Commander',
        html: `
          <h3>Commander</h3>
          <p>Cette maquette simule le parcours. En production, ce bouton mènerait vers un panier ou un système de commande (Click & Collect / livraison).</p>
          <p style="margin-bottom:1.5rem;">Tu peux aussi passer commande directement sur place ou par téléphone au <strong>01 23 45 67 89</strong>.</p>
          <button class="btn btn-primary" style="width:100%;" onclick="closeModal()">Compris</button>
        `
      },
      event: {
        title: 'Inscription événement',
        html: '' // filled dynamically
      },
      fidelity: {
        title: 'Carte de fidélité',
        html: `
          <h3>Carte de fidélité OBÉLIX</h3>
          <p>Scanne le QR code en caisse ou crée ton compte en ligne.</p>
          <ul style="color:var(--text-muted);margin:1rem 0 1.5rem;padding-left:1.2rem;">
            <li>1 point = 1 € dépensé</li>
            <li>50 pts → 1h de jeu offerte</li>
            <li>100 pts → Menu Gamer offert</li>
            <li>Bonus anniversaire + double points le mercredi</li>
          </ul>
          <button class="btn btn-primary" style="width:100%;" onclick="closeModal()">Cool !</button>
        `
      },
      birthday: {
        title: 'Anniversaires',
        html: `
          <h3>Formules Anniversaire</h3>
          <p>On s’occupe de tout : salle, jeux, gâteau, déco et animateur si besoin.</p>
          <p style="margin-bottom:1.5rem;">Envoie-nous un message avec la date, le nombre d’invités et l’âge — on te renvoie un devis sous 24h.</p>
          <a href="mailto:contact@obelix-gaming.fr?subject=Devis%20anniversaire" class="btn btn-primary" style="width:100%;display:block;text-align:center;">Demander un devis</a>
        `
      },
      private: {
        title: 'Privatisation',
        html: `
          <h3>Privatiser OBÉLIX</h3>
          <p>Entreprise, association, team e-sport ou simple crew : on adapte l’espace, les consoles et le catering.</p>
          <p style="margin-bottom:1.5rem;">Contacte-nous pour un devis personnalisé.</p>
          <a href="mailto:contact@obelix-gaming.fr?subject=Demande%20de%20privatisation" class="btn btn-primary" style="width:100%;display:block;text-align:center;">Nous contacter</a>
        `
      }
    };

    function openModal(type, eventName) {
      let content = modalContents[type];
      if (type === 'event') {
        modalBody.innerHTML = `
          <h3>Inscription — ${eventName || 'Événement'}</h3>
          <p>Remplis tes infos pour t’inscrire. Confirmation par SMS (simulation).</p>
          <div class="form-group">
            <label>Pseudo / Nom</label>
            <input type="text" id="evtName" placeholder="Ton pseudo" style="width:100%;padding:0.8rem 1rem;background:var(--bg-elevated);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);font-size:0.95rem;" />
          </div>
          <div class="form-group">
            <label>Téléphone</label>
            <input type="tel" id="evtTel" placeholder="06 12 34 56 78" style="width:100%;padding:0.8rem 1rem;background:var(--bg-elevated);border:1px solid rgba(255,255,255,0.08);border-radius:8px;color:var(--text);font-size:0.95rem;" />
          </div>
          <button class="btn btn-primary" style="width:100%;margin-top:0.5rem;" onclick="submitEvent()">Valider l’inscription</button>
        `;
      } else {
        modalBody.innerHTML = content.html;
      }
      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function submitEvent() {
      const name = document.getElementById('evtName')?.value?.trim();
      const tel = document.getElementById('evtTel')?.value?.trim();
      if (!name || name.length < 2 || !tel || tel.length < 10) {
        alert('Merci de remplir correctement le pseudo et le téléphone.');
        return;
      }
      modalBody.innerHTML = `
        <h3>✅ Inscription confirmée</h3>
        <p>Merci ${name} ! Tu es inscrit(e). Un rappel arrivera avant l’événement.</p>
        <button class="btn btn-primary" style="width:100%;margin-top:1rem;" onclick="closeModal()">Fermer</button>
      `;
    }

    function closeModal() {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeLightbox();
      }
    });

    /* ========== CONSOLE CARDS CLICK ========== */
    document.querySelectorAll('.console-card').forEach(card => {
      card.addEventListener('click', () => {
        const val = card.dataset.console;
        if (val) scrollToResa(val);
      });
    });
