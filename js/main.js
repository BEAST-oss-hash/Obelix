/* ==========================================================================
   DONNÉES FACILES À MODIFIER (CARTE, FORMULES, ATTRACTIONS, TOURNOIS, PHOTOS)
   Pour ajouter une vraie photo d'un plat ou de la salle :
   remplacez img: '' par le chemin du fichier, ex. img: 'images/smash.jpg'
   ========================================================================== */

const MENU_ITEMS = [
  {
    name: 'Obélix Smash',
    cat: 'burgers',
    catLabel: 'Burger',
    desc: 'Double steak haché, cheddar, oignons caramélisés et sauce maison.',
    price: '2 000 FCFA',
    veg: false,
    spicy: false,
    img: ''
  },
  {
    name: 'Poulet Pimenté',
    cat: 'burgers',
    catLabel: 'Burger',
    desc: 'Poulet pané croustillant, sauce pimentée, pickles et salade de chou.',
    price: '4 000 FCFA',
    veg: false,
    spicy: true,
    img: ''
  },
  {
    name: 'Burger Végé',
    cat: 'burgers',
    catLabel: 'Burger',
    desc: 'Galette végétale, avocat, tomate, salade et sauce citronnée.',
    price: '2 500 FCFA',
    veg: true,
    spicy: false,
    img: ''
  },
  {
    name: 'Tacos Classique',
    cat: 'tacos',
    catLabel: 'Tacos',
    desc: 'Viande au choix, frites, sauce fromagère et crudités.',
    price: '3 000 FCFA',
    veg: false,
    spicy: false,
    img: ''
  },
  {
    name: 'Tacos Piquant',
    cat: 'tacos',
    catLabel: 'Tacos',
    desc: 'Poulet pané, sauce harissa, cheddar et oignons frits.',
    price: '3 500 FCFA',
    veg: false,
    spicy: true,
    img: ''
  },
  {
    name: 'Tacos Végétarien',
    cat: 'tacos',
    catLabel: 'Tacos',
    desc: 'Falafels, houmous, crudités et sauce yaourt.',
    price: '1 500 FCFA',
    veg: true,
    spicy: false,
    img: ''
  },
  {
    name: 'Soda Maison',
    cat: 'boissons',
    catLabel: 'Boisson',
    desc: 'Cola, orange, citron ou bissap frais. Verre 50 cl.',
    price: '700 FCFA',
    veg: true,
    spicy: false,
    img: ''
  },
  {
    name: 'Milkshake',
    cat: 'boissons',
    catLabel: 'Boisson',
    desc: 'Vanille, chocolat ou fraise, servi bien frais.',
    price: '1 000 FCFA',
    veg: true,
    spicy: false,
    img: ''
  },
  {
    name: 'Cookie Chocolat',
    cat: 'desserts',
    catLabel: 'Dessert',
    desc: 'Grand cookie tiède aux pépites de chocolat et noix.',
    price: '1 500 FCFA',
    veg: true,
    spicy: false,
    img: ''
  },
  {
    name: 'Coupe Glacée',
    cat: 'desserts',
    catLabel: 'Dessert',
    desc: 'Glace vanille, coulis de chocolat et chantilly.',
    price: '1 500 FCFA',
    veg: true,
    spicy: false,
    img: ''
  }
];

const FORMULES_DATA = [
  {
    num: '01',
    name: 'Formule Solo',
    subtitle: 'Pour une personne',
    items: [
      '1 burger ou tacos au choix',
      '1 boisson 33 cl',
      '1 heure de jeu (console ou tables)'
    ],
    price: '3 000 FCFA',
    defaultTarget: 'xbox'
  },
  {
    num: '02',
    name: 'Formule Duo',
    subtitle: 'Pour deux personnes',
    items: [
      '2 burgers ou tacos au choix',
      '2 boissons',
      '2 heures de jeu à partager (PS5, Xbox, baby-foot ou air hockey)'
    ],
    price: '5 000 FCFA',
    defaultTarget: 'ps5'
  },
  {
    num: '03',
    name: 'Formule Groupe',
    subtitle: 'Jusqu’à 4 personnes',
    items: [
      '4 menus complets avec boissons',
      '3 heures de jeu en salle (consoles + tables)',
      'Assiette de frites et snacks offerts'
    ],
    price: '10 000 FCFA',
    defaultTarget: 'babyfoot'
  }
];

const ATTRACTIONS_DATA = [
  {
    num: '01',
    id: 'babyfoot',
    name: 'Baby-foot',
    detail: 'Parties rapides entre amis ou en double',
    equipment: '2 tables',
    players: '2 à 4 joueurs',
    price: '500 FCFA / partie',
    tbc: true
  },
  {
    num: '02',
    id: 'airhockey',
    name: 'Air hockey',
    detail: 'Table à palet glissant sur coussin d’air',
    equipment: '2 tables',
    players: '2 joueurs',
    price: '500 FCFA / partie',
    tbc: true
  },
  {
    num: '03',
    id: 'ps5',
    name: 'PlayStation 5',
    detail: 'Postes standards + 2 postes PS5 Pro',
    equipment: '6 postes (+ 2 PS5 Pro)',
    players: '1 à 4 joueurs',
    price: '1 500 FCFA / heure',
    tbc: false
  },
  {
    num: '04',
    id: 'xbox',
    name: 'Xbox Series X',
    detail: 'Catalogue Game Pass inclus',
    equipment: '4 postes',
    players: '1 à 4 joueurs',
    price: '1 500 FCFA / heure',
    tbc: false
  },
  {
    num: '05',
    id: 'ps4',
    name: 'PS4 / PS4 Pro',
    detail: 'Matchs de foot et jeux de combat',
    equipment: '4 postes',
    players: '1 à 4 joueurs',
    price: '1 500 FCFA / heure',
    tbc: false
  },
  {
    num: '06',
    id: 'ps3',
    name: 'PS3',
    detail: 'Classiques et parties rétro',
    equipment: '2 postes',
    players: '1 à 2 joueurs',
    price: '1 500 FCFA / heure',
    tbc: false
  }
];

const EVENTS_DATA = [
  {
    day: '20',
    month: 'Déc',
    title: 'Tournoi de Baby-foot en double',
    desc: 'Équipes de 2 · Matchs à élimination directe · Menus offerts aux finalistes',
    modalLabel: 'Tournoi de Baby-foot'
  },
  {
    day: '27',
    month: 'Déc',
    title: 'Soirée Air Hockey',
    desc: '1 contre 1 en 7 points · Ouvert à tous · Boissons offertes au podium',
    modalLabel: 'Soirée Air Hockey'
  },
  {
    day: '03',
    month: 'Jan',
    title: 'Coupe FC 25 sur PlayStation',
    desc: '16 joueurs · Élimination directe · Récompense 50 000 FCFA (à confirmer)',
    modalLabel: 'Coupe FC 25'
  },
  {
    day: '10',
    month: 'Jan',
    title: 'Tournoi Tekken 8',
    desc: '1 contre 1 · Tableau ouvert · Bons repas et heures de jeu à gagner',
    modalLabel: 'Tournoi Tekken 8'
  }
];

const RANKING_DATA = [
  { pos: '01', name: 'Koffi A.', pts: '1 240 pts' },
  { pos: '02', name: 'Amina K.', pts: '1 105 pts' },
  { pos: '03', name: 'Yao M.', pts: '980 pts' },
  { pos: '04', name: 'Fafa D.', pts: '875 pts' },
  { pos: '05', name: 'Sébastien T.', pts: '820 pts' }
];

const PHOTOS_DATA = [
  { num: '01', label: 'Photo : La salle principale et les tables de jeu', img: '' },
  { num: '02', label: 'Photo : Burger maison et frites', img: '' },
  { num: '03', label: 'Photo : Table de baby-foot', img: '' },
  { num: '04', label: 'Photo : Table d’air hockey', img: '' },
  { num: '05', label: 'Photo : Espace PlayStation et Xbox', img: '' },
  { num: '06', label: 'Photo : Tacos et boissons fraîches', img: '' },
  { num: '07', label: 'Photo : Soirée tournoi du vendredi', img: '' },
  { num: '08', label: 'Photo : Coin repas entre amis', img: '' }
];

/* ==========================================================================
   INDICATEUR OUVERT / FERMÉ
   ========================================================================== */
function updateOpenStatus() {
  const badge = document.getElementById('openStatus');
  const textEl = document.getElementById('openStatusText');
  if (!badge || !textEl) return;

  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;

  let isOpen = false;

  if (day >= 1 && day <= 4) {
    isOpen = hour >= 12 && hour < 23;
  } else if (day === 5 || day === 6) {
    isOpen = hour >= 12 || hour < 1;
  } else if (day === 0) {
    isOpen = hour < 1 || (hour >= 14 && hour < 22);
  }

  badge.classList.toggle('is-open', isOpen);
  badge.classList.toggle('is-closed', !isOpen);
  textEl.textContent = isOpen ? 'Ouvert maintenant' : 'Fermé actuellement';
}

/* ==========================================================================
   RENDU DES LISTES DE DONNÉES
   ========================================================================== */
function renderPhotoFrame(item, index) {
  const tiltClass = index % 2 === 0 ? 'tilt-left' : 'tilt-right';
  const altText = item.name || item.label || 'Photo OBÉLIX';
  const placeholder = item.name ? `Photo : ${item.name}` : item.label;

  return `
    <div class="photo-frame ${tiltClass}">
      <span class="frame-logo-corner" aria-hidden="true"></span>
      ${item.img
        ? `<img src="${item.img}" alt="${altText}" loading="lazy" />`
        : `<span class="photo-placeholder-text">${placeholder}</span>`
      }
    </div>
  `;
}

function renderMenu() {
  const container = document.getElementById('menuList');
  if (!container) return;

  container.innerHTML = MENU_ITEMS.map((item, idx) => `
    <article class="menu-row" data-cat="${item.cat}" data-veg="${item.veg ? '1' : '0'}" data-spicy="${item.spicy ? '1' : '0'}">
      ${renderPhotoFrame(item, idx)}
      <div class="menu-row-main">
        <div class="menu-row-title">
          <h3>${item.name}</h3>
          <span class="menu-cat-label">${item.catLabel}</span>
          ${item.veg ? '<span class="menu-tag">Végétarien</span>' : ''}
          ${item.spicy ? '<span class="menu-tag menu-tag-spicy">Épicé</span>' : ''}
        </div>
        <p class="menu-row-desc">${item.desc}</p>
      </div>
      <div class="menu-row-price">${item.price}</div>
      <div class="menu-row-action">
        <button type="button" class="btn btn-outline-red btn-press btn-sm" onclick="openModal('order', '${item.name.replace(/'/g, "\\'")}')">Commander</button>
      </div>
    </article>
  `).join('') + '<p class="menu-empty hidden" id="menuEmpty">Aucun plat ne correspond à ces filtres.</p>';
}

function renderFormules() {
  const container = document.getElementById('formulesList');
  if (!container) return;

  container.innerHTML = FORMULES_DATA.map(f => `
    <article class="formule-row">
      <div class="formule-num" aria-hidden="true">${f.num}</div>
      <div class="formule-title">
        <h3>${f.name}</h3>
        <p>${f.subtitle}</p>
      </div>
      <ul class="formule-items">
        ${f.items.map(line => `<li>${line}</li>`).join('')}
      </ul>
      <div class="formule-price">${f.price}</div>
      <div class="formule-action">
        <button type="button" class="btn btn-primary btn-press btn-sm" onclick="scrollToResa('${f.defaultTarget}')">Choisir</button>
      </div>
    </article>
  `).join('');
}

function renderAttractions() {
  const tbody = document.getElementById('attractionsBody');
  if (!tbody) return;

  tbody.innerHTML = ATTRACTIONS_DATA.map(a => `
    <tr data-attraction="${a.id}">
      <td>
        <span class="row-num">${a.num}</span>
        <span class="attraction-name">${a.name}</span>
        <span class="attraction-sub">${a.detail}</span>
      </td>
      <td>
        ${a.equipment}${a.tbc ? ' <span class="tbc-note">(à confirmer)</span>' : ''}
      </td>
      <td>${a.players}</td>
      <td>
        <strong>${a.price}</strong>${a.tbc ? ' <span class="tbc-note">(à confirmer)</span>' : ''}
      </td>
      <td class="col-action">
        <button type="button" class="btn btn-secondary btn-press btn-sm" onclick="selectAttraction('${a.id}')">Réserver</button>
      </td>
    </tr>
  `).join('');
}

function selectAttraction(id) {
  document.querySelectorAll('#attractionsBody tr').forEach(tr => {
    tr.classList.toggle('is-highlighted', tr.dataset.attraction === id);
  });
  scrollToResa(id);
}

function renderEvents() {
  const listEl = document.getElementById('eventList');
  const rankEl = document.getElementById('rankingList');

  if (listEl) {
    listEl.innerHTML = EVENTS_DATA.map(ev => `
      <article class="event-row">
        <div class="event-date">
          <span class="day">${ev.day}</span>
          <span class="month">${ev.month}</span>
        </div>
        <div class="event-body">
          <h4>${ev.title}</h4>
          <p>${ev.desc}</p>
        </div>
        <div class="event-action">
          <button type="button" class="btn btn-primary btn-press btn-sm" onclick="openModal('event', '${ev.modalLabel.replace(/'/g, "\\'")}')">S’inscrire</button>
        </div>
      </article>
    `).join('');
  }

  if (rankEl) {
    rankEl.innerHTML = RANKING_DATA.map(r => `
      <li class="rank-item">
        <span class="rank-pos">${r.pos}</span>
        <span class="rank-name">${r.name}</span>
        <span class="rank-pts">${r.pts}</span>
      </li>
    `).join('');
  }
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  grid.innerHTML = PHOTOS_DATA.map((p, idx) => `
    <button type="button" class="gallery-card" data-label="${p.label}" data-img="${p.img}">
      ${renderPhotoFrame(p, idx)}
      <span class="gallery-caption">
        <span class="gallery-num">${p.num}</span>
        <span class="gallery-action">Agrandir</span>
      </span>
    </button>
  `).join('');
}

/* ==========================================================================
   COMPTEUR FUN INTERACTIF (ZONE JEUX)
   ========================================================================== */
const defiBtn = document.getElementById('defiBtn');
const defiCounter = document.getElementById('defiCounter');

if (defiBtn && defiCounter) {
  let count = parseInt(defiCounter.textContent, 10) || 24;
  defiBtn.addEventListener('click', () => {
    count += 1;
    defiCounter.textContent = String(count);
  });
}

/* ==========================================================================
   NAVBAR & MENU BURGER
   ========================================================================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 30);
});

const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

if (burger && mobileMenu) {
  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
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
}

/* ==========================================================================
   LIEN ACTIF AU SCROLL
   ========================================================================== */
const trackedSections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

function updateActiveNav() {
  let current = '';
  trackedSections.forEach(sec => {
    const top = sec.offsetTop - 110;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', updateActiveNav);

/* ==========================================================================
   FILTRES DE LA CARTE
   ========================================================================== */
function initMenuFilters() {
  const tabs = document.querySelectorAll('.menu-tab');
  const rows = document.querySelectorAll('.menu-row');
  const filterVeg = document.getElementById('filterVeg');
  const filterSpicy = document.getElementById('filterSpicy');
  const emptyMsg = document.getElementById('menuEmpty');
  let currentCat = 'all';

  function filterMenu() {
    const vegOnly = filterVeg?.checked || false;
    const spicyOnly = filterSpicy?.checked || false;
    let visibleCount = 0;

    rows.forEach(row => {
      const cat = row.dataset.cat;
      const isVeg = row.dataset.veg === '1';
      const isSpicy = row.dataset.spicy === '1';

      let show = currentCat === 'all' || cat === currentCat;
      if (vegOnly && !isVeg) show = false;
      if (spicyOnly && !isSpicy) show = false;

      row.classList.toggle('hidden', !show);
      if (show) visibleCount += 1;
    });

    if (emptyMsg) {
      emptyMsg.classList.toggle('hidden', visibleCount > 0);
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      currentCat = tab.dataset.cat;
      filterMenu();
    });
  });

  if (filterVeg) filterVeg.addEventListener('change', filterMenu);
  if (filterSpicy) filterSpicy.addEventListener('change', filterMenu);
}

/* ==========================================================================
   FORMULAIRE DE RÉSERVATION
   ========================================================================== */
const form = document.getElementById('resaForm');
const successMsg = document.getElementById('resaSuccess');
const resaResetBtn = document.getElementById('resaResetBtn');
const dateInput = document.getElementById('date');

if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'console', check: v => v !== '' },
      { id: 'date', check: v => v !== '' },
      { id: 'creneau', check: v => v !== '' },
      { id: 'joueurs', check: v => v !== '' },
      { id: 'nom', check: v => v.trim().length >= 2 },
      { id: 'tel', check: v => v.replace(/\D/g, '').length >= 8 }
    ];

    fields.forEach(f => {
      const el = document.getElementById(f.id);
      const group = el?.closest('.form-group');
      if (!el || !group) return;
      const ok = f.check(el.value);
      group.classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });

    if (valid && successMsg) {
      successMsg.classList.add('show');
      form.querySelectorAll('input, select').forEach(el => {
        el.disabled = true;
      });
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.style.display = 'none';
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  form.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', () => {
      const group = el.closest('.form-group');
      if (group) group.classList.remove('invalid');
    });
  });
}

if (resaResetBtn && form && successMsg) {
  resaResetBtn.addEventListener('click', () => {
    form.reset();
    form.querySelectorAll('input, select').forEach(el => {
      el.disabled = false;
    });
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.style.display = '';
    successMsg.classList.remove('show');
  });
}

function scrollToResa(choiceVal) {
  const resaSection = document.getElementById('reservation');
  const selectEl = document.getElementById('console');
  if (resaSection) resaSection.scrollIntoView({ behavior: 'smooth' });
  if (choiceVal && selectEl) {
    setTimeout(() => {
      selectEl.value = choiceVal;
      selectEl.focus({ preventScroll: true });
    }, 350);
  }
}

/* ==========================================================================
   LIGHTBOX PHOTOS
   ========================================================================== */
const lightbox = document.getElementById('lightbox');
const lightboxFrame = document.getElementById('lightboxFrame');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function initLightbox() {
  document.querySelectorAll('.gallery-card').forEach(card => {
    card.addEventListener('click', () => {
      const label = card.dataset.label || 'Photo OBÉLIX';
      const img = card.dataset.img || '';
      if (lightboxFrame) {
        lightboxFrame.innerHTML = `
          <span class="frame-logo-corner" aria-hidden="true"></span>
          ${img
            ? `<img src="${img}" alt="${label}" />`
            : `<span id="lightboxText">${label}</span>`
          }
        `;
      }
      if (lightboxCaption) {
        lightboxCaption.textContent = img ? label : 'Emplacement réservé pour la vraie photo.';
      }
      if (lightbox) {
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (lightboxClose) lightboxClose.focus();
      }
    });
  });
}

function closeLightbox() {
  if (lightbox) lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}

/* ==========================================================================
   FENÊTRES MODALES
   ========================================================================== */
const modalOverlay = document.getElementById('modalOverlay');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

function openModal(type, detail) {
  if (!modalOverlay || !modalBody) return;

  if (type === 'order') {
    const itemNote = detail ? `<p>Article sélectionné : <strong>${detail}</strong></p>` : '';
    modalBody.innerHTML = `
      <h3 id="modalTitle">Commander à emporter ou sur place</h3>
      ${itemNote}
      <p>Cette maquette simule la commande. Pour commander dès maintenant, passez au comptoir à Deux Lions ou appelez le <strong>90 55 63 22</strong>.</p>
      <button type="button" class="btn btn-primary btn-full" onclick="closeModal()">Compris</button>
    `;
  } else if (type === 'event') {
    const eventName = detail || 'Tournoi OBÉLIX';
    modalBody.innerHTML = `
      <h3 id="modalTitle">Inscription — ${eventName}</h3>
      <p>Laissez votre nom et votre numéro pour réserver votre place.</p>
      <div class="form-group">
        <label for="evtName">Nom ou prénom</label>
        <input type="text" id="evtName" placeholder="Ex. Koffi" />
      </div>
      <div class="form-group">
        <label for="evtTel">Téléphone</label>
        <input type="tel" id="evtTel" placeholder="90 55 63 22" />
      </div>
      <button type="button" class="btn btn-primary btn-full" onclick="submitEvent()">Valider l’inscription</button>
    `;
  } else if (type === 'fidelity') {
    modalBody.innerHTML = `
      <h3 id="modalTitle">Carte de fidélité OBÉLIX</h3>
      <p>Demandez votre carte au comptoir lors de votre passage.</p>
      <ul class="modal-list">
        <li>1 point par tranche de 500 FCFA dépensés</li>
        <li>50 points = 1 heure de jeu offerte</li>
        <li>100 points = 1 formule repas + jeu offerte</li>
      </ul>
      <button type="button" class="btn btn-primary btn-full" onclick="closeModal()">Fermer</button>
    `;
  } else if (type === 'birthday') {
    modalBody.innerHTML = `
      <h3 id="modalTitle">Organiser un anniversaire</h3>
      <p>Nous préparons les tables, les repas, le gâteau et l’accès aux jeux (baby-foot, air hockey et consoles).</p>
      <p>Appelez le <strong>90 55 63 22</strong> ou écrivez-nous avec la date et le nombre d’invités.</p>
      <a href="mailto:contact@obelix-lome.tg?subject=Demande%20anniversaire" class="btn btn-primary btn-full">Envoyer un e-mail</a>
    `;
  } else if (type === 'private') {
    modalBody.innerHTML = `
      <h3 id="modalTitle">Privatiser la salle</h3>
      <p>Pour une sortie entre collègues, un tournoi d’entreprise ou une fête privée, contactez-nous pour réserver une partie ou toute la salle.</p>
      <p>Téléphone : <strong>90 55 63 22</strong></p>
      <a href="mailto:contact@obelix-lome.tg?subject=Demande%20privatisation" class="btn btn-primary btn-full">Nous écrire</a>
    `;
  }

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (modalClose) modalClose.focus();
}

function submitEvent() {
  const name = document.getElementById('evtName')?.value?.trim() || '';
  const tel = document.getElementById('evtTel')?.value?.trim() || '';
  const digits = tel.replace(/\D/g, '');

  if (name.length < 2 || digits.length < 8) {
    alert('Merci d’indiquer un nom (2 caractères min.) et un numéro de téléphone valide.');
    return;
  }

  modalBody.innerHTML = `
    <h3 id="modalTitle">Inscription enregistrée</h3>
    <p>Merci ${name}. Votre demande d’inscription est bien prise en compte (simulation).</p>
    <button type="button" class="btn btn-primary btn-full" onclick="closeModal()">Fermer</button>
  `;
}

function closeModal() {
  if (modalOverlay) modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeLightbox();
  }
});

/* ==========================================================================
   INITIALISATION
   ========================================================================== */
updateOpenStatus();
renderMenu();
renderFormules();
renderAttractions();
renderEvents();
renderGallery();
initMenuFilters();
initLightbox();
