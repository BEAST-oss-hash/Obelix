/* ==========================================================================
   DONNÉES OBÉLIX (CARTE, FORMULES, ATTRACTIONS, TOURNOIS, PHOTOS)
   Pour ajouter une vraie photo d'un plat ou de la salle :
   remplacez img: '' par le chemin du fichier, ex. img: 'images/smash.jpg'
   ========================================================================== */

const OBELIX_DATA = {
  contact: {
    name: 'OBÉLIX',
    address: 'Deux Lions, Lomé',
    phone: '90 55 63 22',
    phoneHref: 'tel:+22890556322',
    email: 'contact@obelix-lome.tg',
    hoursSummary: 'Lun–Jeu 12h–23h · Ven–Sam 12h–01h · Dim 14h–22h',
    hours: [
      { days: 'Lundi – Jeudi', time: '12h00 – 23h00' },
      { days: 'Vendredi – Samedi', time: '12h00 – 01h00' },
      { days: 'Dimanche', time: '14h00 – 22h00' }
    ]
  },

  menuItems: [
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
  ],

  formules: [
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
      paramType: 'console',
      paramValue: 'xbox'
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
      paramType: 'console',
      paramValue: 'ps5'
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
      paramType: 'attraction',
      paramValue: 'babyfoot'
    }
  ],

  attractions: [
    {
      num: '01',
      id: 'babyfoot',
      paramType: 'attraction',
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
      paramType: 'attraction',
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
      paramType: 'console',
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
      paramType: 'console',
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
      paramType: 'console',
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
      paramType: 'console',
      name: 'PS3',
      detail: 'Classiques et parties rétro',
      equipment: '2 postes',
      players: '1 à 2 joueurs',
      price: '1 500 FCFA / heure',
      tbc: false
    }
  ],

  consoleRates: [
    { label: '1 heure', price: '1 500 FCFA' },
    { label: '2 heures', price: '2 500 FCFA' },
    { label: 'Après-midi (4 heures)', price: '4 000 FCFA' },
    { label: 'Soirée (location pour un tournoi entre amis)', price: '10 000 FCFA' }
  ],

  events: [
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
  ],

  ranking: [
    { pos: '01', name: 'Koffi A.', pts: '1 240 pts' },
    { pos: '02', name: 'Amina K.', pts: '1 105 pts' },
    { pos: '03', name: 'Yao M.', pts: '980 pts' },
    { pos: '04', name: 'Fafa D.', pts: '875 pts' },
    { pos: '05', name: 'Sébastien T.', pts: '820 pts' }
  ],

  photos: [
    { num: '01', label: 'Photo : La salle principale et les tables de jeu', img: '' },
    { num: '02', label: 'Photo : Burger maison et frites', img: '' },
    { num: '03', label: 'Photo : Table de baby-foot', img: '' },
    { num: '04', label: 'Photo : Table d’air hockey', img: '' },
    { num: '05', label: 'Photo : Espace PlayStation et Xbox', img: '' },
    { num: '06', label: 'Photo : Tacos et boissons fraîches', img: '' },
    { num: '07', label: 'Photo : Soirée tournoi du vendredi', img: '' },
    { num: '08', label: 'Photo : Coin repas entre amis', img: '' }
  ]
};
