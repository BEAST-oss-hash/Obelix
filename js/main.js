/* ==========================================================================
   SCRIPT PRINCIPAL MULTI-PAGES OBÉLIX
   Dépend de js/data.js (OBELIX_DATA) et js/layout.js (header/footer/modals)
   ========================================================================== */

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
   CADRES PHOTO 4:3
   ========================================================================== */
function renderPhotoFrame(item, index) {
  const tiltClass = index % 2 === 0 ? 'tilt-left' : 'tilt-right';
  const altText = item.name || item.label || 'Photo OBÉLIX';
  const placeholder = item.name ? `Photo : ${item.name}` : item.label;

  return `
    <div class="photo-frame-outer ${tiltClass}">
      <div class="photo-frame">
        <span class="frame-logo-corner" aria-hidden="true"></span>
        ${item.img
          ? `<img src="${item.img}" alt="${altText}" loading="lazy" />`
          : `<span class="photo-placeholder-text">${placeholder}</span>`
        }
      </div>
    </div>
  `;
}

function initTouchPhotoFrames() {
  let activeFrame = null;

  document.querySelectorAll('.photo-frame-outer').forEach(frame => {
    frame.addEventListener('touchstart', () => {
      if (activeFrame && activeFrame !== frame) {
        activeFrame.classList.remove('is-touched');
      }
      frame.classList.add('is-touched');
      activeFrame = frame;
    }, { passive: true });
  });
}

/* ==========================================================================
   PAGE FAST-FOOD : CARTE & FORMULES
   ========================================================================== */
function renderMenu() {
  const container = document.getElementById('menuList');
  if (!container || typeof OBELIX_DATA === 'undefined') return;

  container.innerHTML = OBELIX_DATA.menuItems.map((item, idx) => `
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

function initMenuFilters() {
  const tabs = document.querySelectorAll('.menu-tab');
  const rows = document.querySelectorAll('.menu-row');
  if (!tabs.length || !rows.length) return;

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

function renderFormules() {
  const container = document.getElementById('formulesList');
  if (!container || typeof OBELIX_DATA === 'undefined') return;

  container.innerHTML = OBELIX_DATA.formules.map(f => `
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
        <a href="reservation.html?${f.paramType}=${encodeURIComponent(f.paramValue)}" class="btn btn-primary btn-press btn-sm">Choisir</a>
      </div>
    </article>
  `).join('');
}

/* ==========================================================================
   PAGE JEUX : ATTRACTIONS, TARIFS, TOURNOIS, CLASSEMENT & COMPTEUR
   ========================================================================== */
function renderAttractions() {
  const tbody = document.getElementById('attractionsBody');
  const ratesList = document.getElementById('consoleRatesList');
  if (typeof OBELIX_DATA === 'undefined') return;

  if (tbody) {
    tbody.innerHTML = OBELIX_DATA.attractions.map(a => `
      <tr>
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
          <a href="reservation.html?${a.paramType}=${encodeURIComponent(a.id)}" class="btn btn-secondary btn-press btn-sm">Réserver</a>
        </td>
      </tr>
    `).join('');
  }

  if (ratesList) {
    ratesList.innerHTML = OBELIX_DATA.consoleRates.map(r => `
      <div>
        <dt>${r.label}</dt>
        <dd>${r.price}</dd>
      </div>
    `).join('');
  }
}

function renderEvents() {
  const listEl = document.getElementById('eventList');
  const rankEl = document.getElementById('rankingList');
  if (typeof OBELIX_DATA === 'undefined') return;

  if (listEl) {
    listEl.innerHTML = OBELIX_DATA.events.map(ev => `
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
    rankEl.innerHTML = OBELIX_DATA.ranking.map(r => `
      <li class="rank-item">
        <span class="rank-pos">${r.pos}</span>
        <span class="rank-name">${r.name}</span>
        <span class="rank-pts">${r.pts}</span>
      </li>
    `).join('');
  }
}

function initDefiCounter() {
  const defiBtn = document.getElementById('defiBtn');
  const defiCounter = document.getElementById('defiCounter');
  if (!defiBtn || !defiCounter) return;

  let count = parseInt(defiCounter.textContent, 10) || 24;
  defiBtn.addEventListener('click', () => {
    count += 1;
    defiCounter.textContent = String(count);
  });
}

/* ==========================================================================
   PAGE ACCUEIL : GALERIE PHOTOS & LIGHTBOX
   ========================================================================== */
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid || typeof OBELIX_DATA === 'undefined') return;

  grid.innerHTML = OBELIX_DATA.photos.map((p, idx) => `
    <button type="button" class="gallery-card" data-label="${p.label}" data-img="${p.img}">
      ${renderPhotoFrame(p, idx)}
      <span class="gallery-caption">
        <span class="gallery-num">${p.num}</span>
        <span class="gallery-action">Agrandir</span>
      </span>
    </button>
  `).join('');
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxFrame = document.getElementById('lightboxFrame');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  if (!lightbox) return;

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
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window._closeLightbox = closeLightbox;
}

/* ==========================================================================
   PAGE RÉSERVATION : PRÉ-REMPLISSAGE URL & VALIDATION
   ========================================================================== */
function initReservationForm() {
  const form = document.getElementById('resaForm');
  const successMsg = document.getElementById('resaSuccess');
  const resaResetBtn = document.getElementById('resaResetBtn');
  const dateInput = document.getElementById('date');
  const selectEl = document.getElementById('console');
  if (!form) return;

  // Lecture des paramètres d'URL (?console=ps5, ?attraction=babyfoot)
  if (selectEl) {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('console') || params.get('attraction');
    if (requested) {
      const hasOption = Array.from(selectEl.options).some(opt => opt.value === requested);
      if (hasOption) {
        selectEl.value = requested;
      }
    }
  }

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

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

  if (resaResetBtn && successMsg) {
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
}

/* ==========================================================================
   NAVBAR & MENU BURGER COMMUNS
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    });
  }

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
}

/* ==========================================================================
   FENÊTRES MODALES
   ========================================================================== */
function openModal(type, detail) {
  const modalOverlay = document.getElementById('modalOverlay');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  if (!modalOverlay || !modalBody) return;

  if (type === 'order') {
    const itemNote = detail ? `<p>Article sélectionné : <strong>${detail}</strong></p>` : '';
    modalBody.innerHTML = `
      <h3 id="modalTitle">Commander à emporter ou sur place</h3>
      ${itemNote}
      <p>Cette maquette simule la commande. Pour commander dès maintenant, passez au comptoir à Deux Lions ou appelez le <strong>90 55 63 22</strong>.</p>
      <button type="button" class="btn btn-primary btn-press btn-full" onclick="closeModal()">Compris</button>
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
      <button type="button" class="btn btn-primary btn-press btn-full" onclick="submitEvent()">Valider l’inscription</button>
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
      <button type="button" class="btn btn-primary btn-press btn-full" onclick="closeModal()">Fermer</button>
    `;
  } else if (type === 'birthday') {
    modalBody.innerHTML = `
      <h3 id="modalTitle">Organiser un anniversaire</h3>
      <p>Nous préparons les tables, les repas, le gâteau et l’accès aux jeux (baby-foot, air hockey et consoles).</p>
      <p>Appelez le <strong>90 55 63 22</strong> ou écrivez-nous avec la date et le nombre d’invités.</p>
      <a href="mailto:contact@obelix-lome.tg?subject=Demande%20anniversaire" class="btn btn-primary btn-press btn-full">Envoyer un e-mail</a>
    `;
  } else if (type === 'private') {
    modalBody.innerHTML = `
      <h3 id="modalTitle">Privatiser la salle</h3>
      <p>Pour une sortie entre collègues, un tournoi d’entreprise ou une fête privée, contactez-nous pour réserver une partie ou toute la salle.</p>
      <p>Téléphone : <strong>90 55 63 22</strong></p>
      <a href="mailto:contact@obelix-lome.tg?subject=Demande%20privatisation" class="btn btn-primary btn-press btn-full">Nous écrire</a>
    `;
  }

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (modalClose) modalClose.focus();
}

function submitEvent() {
  const modalBody = document.getElementById('modalBody');
  const name = document.getElementById('evtName')?.value?.trim() || '';
  const tel = document.getElementById('evtTel')?.value?.trim() || '';
  const digits = tel.replace(/\D/g, '');

  if (name.length < 2 || digits.length < 8) {
    alert('Merci d’indiquer un nom (2 caractères min.) et un numéro de téléphone valide.');
    return;
  }

  if (modalBody) {
    modalBody.innerHTML = `
      <h3 id="modalTitle">Inscription enregistrée</h3>
      <p>Merci ${name}. Votre demande d’inscription est bien prise en compte (simulation).</p>
      <button type="button" class="btn btn-primary btn-press btn-full" onclick="closeModal()">Fermer</button>
    `;
  }
}

function closeModal() {
  const modalOverlay = document.getElementById('modalOverlay');
  if (modalOverlay) modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

function initModals() {
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      if (typeof window._closeLightbox === 'function') window._closeLightbox();
    }
  });
}

/* ==========================================================================
   INITIALISATION
   ========================================================================== */
initNavigation();
updateOpenStatus();
renderMenu();
initMenuFilters();
renderFormules();
renderAttractions();
renderEvents();
initDefiCounter();
renderGallery();
initLightbox();
initReservationForm();
initModals();
initTouchPhotoFrames();
