import type { MountainData } from '../../types/mountain';

export const tosaDalp: MountainData = {
  nom: "Tosa d'Alp",
  slug: 'tosa-dalp',
  altitud: '2.536 m',
  altitudNum: 2536.4,
  altitudNote: 'ICGC · Serra del Moixeró',
  massis: 'Serra del Moixeró · Parc Natural del Cadí-Moixeró',
  comarca: 'Cerdanya i Berguedà',
  municipis: 'Alp, Urús, Das (Cerdanya) i Bagà (Berguedà)',
  coordenades: {
    lat: 42.320589,
    lon: 1.892665,
    dms: '42° 19′ 14″ N · 1° 53′ 34″ E',
    utm: '31T 408754 E · 4685966 N',
    datum: 'ETRS89',
  },
  prominencia: '806 m (Wikidata / cartografia oficial)',
  caracteristiques:
    'Muntanya de perfil ample i arrodonit al sector oriental del Moixeró, famosa pel refugi Niu de l’Àliga i les seves vistes de 360 graus sobre la Cerdanya i el Berguedà.',
  metaDescription:
    "Guia alpina digital de la Tosa d'Alp (2.536 m), a la serra del Moixeró (Cerdanya i Berguedà). Història del refugi Niu de l'Àliga, perfil topogràfic real ICGC i ruta circular des de Coll de Pal.",

  introduccio: {
    lead: 'Una talaia ampla i lluminosa que separa la plana verdosa de la Cerdanya dels boscos profunds del Berguedà. La Tosa d’Alp combina l’accessibilitat d’una muntanya amable amb un horitzó que sembla no acabar-se mai.',
    paragraphs: [
      'A diferència d’altres cims més esmolats del Pirineu, el seu perfil suau i pelat a les cotes altes li dona exactament el nom de «tosa». Al seu capdamunt convergeixen quatre municipis —Alp, Urús, Das i Bagà— i s’alça el refugi Niu de l’Àliga, el refugi guardat més alt del Pirineu oriental.',
      'Aquesta guia correspon exclusivament a la Tosa d’Alp (2.536 m, serra del Moixeró, Cerdanya i Berguedà). No s’ha de confondre amb el Pedró dels Quatre Batlles (2.386 m), situat al massís del Port del Comte (Solsonès i Alt Urgell), malgrat que en algunes fonts antigues o mapes s’hi hagi produït una coincidència de nomenclatura.',
    ],
  },

  fotografiaPrincipal: {
    src: '/images/tosa-dalp/hero.jpg',
    alt: "La Tosa d'Alp nevada vistada des de la plana verda de la Cerdanya",
    caption:
      "La silueta ampla i nevada de la Tosa d’Alp (2.536 m) alçant-se sobre la plana de la Cerdanya, a la serra del Moixeró.",
    credit: 'Vriullop · Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:La_Tosa_Ger_1.JPG',
    license: 'CC BY-SA 3.0',
  },

  perfilSvgFile: 'public/topo/tosa-dalp-profile.svg',
  perfilCaption: 'Secció real del relleu (ONO–ESE) · MDE 2 m ICGC',

  contornsSvgFile: 'public/topo/tosa-dalp-contours.svg',
  contornsCaption:
    "Fragment topogràfic elaborat sobre el MDE de 2 metres de l’ICGC, mostrant la carena ampla de la Tosa d’Alp, el sector de Comabella, el pas de Coll de Pal i el torrent de Set Fonts.",

  fitxaNota:
    "Altitud oficial de 2.536,4 m (ICGC). Distinció geogràfica: aquesta és la Tosa d'Alp (Moixeró, Cerdanya–Berguedà), totalment independent del Pedró dels Quatre Batlles (Port del Comte, Solsonès–Alt Urgell).",

  historia: {
    origenNom:
      'En la geografia pirinenca, una «tosa» designa una muntanya de cim pla, arrodonit i nu de vegetació arbòria. L’afegit «d’Alp» la vincula al municipi cerdà d’Alp, que ocupa bona part del seu vessant nord.',
    relat: [
      'A mitjans del segle XX, les pales amples de la Tosa d’Alp van esdevenir un dels bressols de l’esquí a Catalunya amb el desenvolupament de les estacions de la Molina (cara est) i Masella (cara nord). Històricament, però, aquests prats alpins ja eren freqüentats per ramats i també havien registrat antigues prospeccions mineres.',
      'El refugi Niu de l’Àliga va néixer com a mirador privilegiat damunt del buit: inaugurat el 10 de desembre de 1966 per iniciativa de la família Rigat en paral·lel al primer telecabina des de la Molina, va viure una etapa d’abandonament a finals dels setanta fins a ser recuperat i reinaugurat l’octubre de 1985.',
    ],
    tradicions: [
      'Avui la Tosa d’Alp és punt de pas obligat de la travessa Cavalls del Vent, que uneix vuit refugis guardats del Parc Natural del Cadí-Moixeró. El Niu de l’Àliga hi ofereix una de les postes de sol més recordades de tota la ruta.',
    ],
    plaques: [],
  },

  ruta: {
    statusLabel: 'Ruta de referència',
    statusNote:
      'Les dades d’aquest itinerari corresponen a la proposta base del projecte i resten pendents de validació definitiva sobre el terreny abans de publicar el track GPX oficial.',
    startPoint: 'Coll de Pal',
    distance: '8 km',
    elevationGain: '+590 m',
    elevationLoss: '−590 m',
    duration: '3 h',
    difficulty: 'Moderada',
    summary:
      'Ruta circular panoràmica des de Coll de Pal que remunta els rasos de Comabella fins al refugi Niu de l’Àliga i el cim, amb retorn per l’entorn del torrent de Set Fonts.',
    paragraphs: [
      'L’excursió arrenca al pas elevat de Coll de Pal (accessible per la carretera BV-4024 des de Bagà), un mirador natural situat entre el Puigllançada i la Tosa d’Alp. Des d’aquí el camí s’enfila cap al sector de Comabella, entre prats alpins i afloraments antics de pissarra i roca calcària.',
      'A mesura que es guanya alçada, la plana de la Cerdanya s’obre espectacularment cap al nord fins a arribar al refugi Niu de l’Àliga i al cim de la Tosa d’Alp (2.536 m). El descens proposat ressegueix l’entorn fresc de Set Fonts abans de tornar de nou a l’aparcament de Coll de Pal.',
    ],
    waypoints: [
      {
        name: 'Coll de Pal',
        description: 'Pas de muntanya històric entre el Berguedà i els rasos alts, punt de partida de la circular.',
        kind: 'inici',
        lat: 42.30384,
        lon: 1.92254,
        altM: 2070,
      },
      {
        name: 'Comabella',
        description: 'Altiplà de pastures obertes al vessant meridional, amb grans vistes cap al Berguedà.',
        kind: 'natura',
        lat: 42.32212,
        lon: 1.91704,
        altM: 2230,
      },
      {
        name: "Refugi Niu de l'Àliga",
        description: 'Refugi guardat situat pràcticament al cim, inaugurat el 1966 i reinaugurat el 1985.',
        kind: 'patrimoni',
        lat: 42.3195,
        lon: 1.89328,
        altM: 2520,
      },
      {
        name: "Tosa d'Alp",
        description: 'Cim arrodonit on conflueixen quatre municipis (Alp, Urús, Das i Bagà).',
        kind: 'cim',
        lat: 42.320589,
        lon: 1.892665,
        altM: 2536,
      },
      {
        name: 'Entorn de Set Fonts',
        description: 'Sector del descens marcat pels torrents i deus que alimenten la conca de muntanya.',
        kind: 'aigua',
        lat: 42.32645,
        lon: 1.91407,
        altM: 2140,
      },
    ],
    refugesAndLakes:
      'El refugi guardat Niu de l’Àliga (2.520 m), ubicat pràcticament al cim, ofereix servei de restauració i allotjament en temporada. L’entorn del torrent de Set Fonts destaca per la seva riquesa de brolladors.',
    gpxStatusNote:
      'El fitxer GPX descarregable es publicarà aquí quan el traçat definitiu del projecte estigui comprovat sobre el terreny.',
    mapCenter: [42.316, 1.908],
    mapZoom: 13,
    mapDefaultLayer: 'icgc-topo',
  },

  entorn: {
    lead: 'Des de la Tosa d’Alp, l’espai s’obre en totes direccions: la plana agrícola de la Cerdanya al nord, la cresta calcària del Moixeró i el Cadí a ponent, i les valls del Berguedà al sud.',
    paragraphs: [
      'A tocar del Coll de Pal s’alça el Puigllançada (2.409 m), un altre mirador clàssic molt accessible. Cap a l’oest, la carena continua cap al Coll de Jou i les Penyes Altes del Moixeró.',
      'En dies clars, la mirada arriba des de les muntanyes andorranes i el Carlit fins al Puigmal, el Pedraforca, Montserrat i fins i tot el Montseny.',
    ],
    panoramica: [
      'Puigmal',
      'Carlit',
      'Plana de la Cerdanya',
      'Pedraforca',
      'Serra del Cadí',
      'Puigllançada',
    ],
  },

  curiositats: [
    {
      label: 'Aclariment geogràfic',
      title: 'No confondre amb el Port del Comte',
      text: 'En algunes fonts s’ha produït una coincidència de nom amb el sector del Pedró dels Quatre Batlles (Port del Comte, Solsonès). La Tosa d’Alp d’aquesta guia és el cim de 2.536 m de la serra del Moixeró (Cerdanya i Berguedà), coronat pel refugi Niu de l’Àliga.',
    },
    {
      label: 'Geologia',
      title: 'Materials paleozoics i encavalcaments',
      text: 'Al sector de Comabella i la Tosa afloren roques molt antigues del Devonià i del Carbonífer aixecades pels grans mantells d’encavalcament del Cadí, contrastant amb les calcàries més clares d’altres trams de la serra.',
    },
    {
      label: 'Territori',
      title: 'Una cruïlla de quatre municipis',
      text: 'La carena cimera reuneix els límits administratius d’Alp, Urús, Das i Bagà, un fet que també explica el seu paper històric com a muntanya compartida entre la Cerdanya i el Berguedà.',
    },
    {
      label: 'Refugi històric',
      title: 'El primer «teleou» cap al cel',
      text: 'El refugi Niu de l’Àliga va néixer lligat al primer telecabina de la Molina, conegut popularment com a «teleou». El seu nom descriu amb precisió la sensació d’estar suspès sobre les valls com el niu d’una àguila.',
    },
  ],

  fonts: [
    {
      title: "Vissir i Geocodificador oficial — «la Tosa d'Alp» i MDE 2 m",
      publisher: 'Institut Cartogràfic i Geològic de Catalunya (ICGC)',
      url: 'https://www.icgc.cat',
      note: 'Altitud oficial (2.536,4 m), coordenades ETRS89, perfil topogràfic i corbes de nivell.',
    },
    {
      title: "Refugi Niu de l'Àliga — Cavalls del Vent",
      publisher: 'Parc Natural del Cadí-Moixeró · Cavalls del Vent',
      url: 'https://www.cavallsdelvent.com',
      note: 'Història del refugi i paper en la travessa del Cadí-Moixeró.',
    },
    {
      title: "Tosa d'Alp (Q3776656)",
      publisher: 'Viquipèdia en català · Wikidata',
      url: "https://ca.wikipedia.org/wiki/Tosa_d'Alp",
      note: 'Prominència (806 m), límits municipals i història de les estacions.',
    },
    {
      title: 'La Tosa Ger 1.JPG (CC BY-SA 3.0)',
      publisher: 'Vriullop · Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:La_Tosa_Ger_1.JPG',
      note: 'Fotografia principal des de la Cerdanya.',
    },
  ],
};
