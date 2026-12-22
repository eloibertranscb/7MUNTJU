import type { MountainData } from '../../types/mountain';

export const canigo: MountainData = {
  nom: 'Canigó',
  slug: 'canigo',
  altitud: '2.784 m',
  altitudNum: 2784,
  altitudNote: 'IGN / Cartografia pirinenca · Pica del Canigó',
  massis: 'Massís del Canigó · Pirineu Oriental',
  comarca: 'Conflent i Vallespir (Catalunya del Nord)',
  municipis: 'Taurinyà, Vernet i Castell de Vernet',
  coordenades: {
    lat: 42.518902,
    lon: 2.45656,
    dms: '42° 31′ 08″ N · 2° 27′ 24″ E',
    utm: '31T 455370 E · 4707537 N',
    datum: 'ETRS89',
  },
  prominencia: '550 m (Wikidata / cartografia oficial)',
  caracteristiques:
    'Massís emblemàtic i avançat sobre la plana del Rosselló i la Mediterrània, amb un desnivell visual espectacular i una forta càrrega històrica i literària.',
  metaDescription:
    'Guia alpina digital del Canigó (2.784 m), entre el Conflent i el Vallespir. Història, Jacint Verdaguer, la Flama del Canigó, perfil topogràfic real i ruta circular des del refugi de Cortalets.',

  introduccio: {
    lead: 'Pocs cims del Pirineu s’alcen amb tanta presència sobre la plana i el mar. El Canigó trenca l’horitzó del Rosselló com una proa gegant de roca i neu, visible des del mar Mediterrani fins a les comarques interiors de Catalunya.',
    paragraphs: [
      'Aquesta prominència visual sobre les valls del Tet i del Tec va fer creure durant segles que era la muntanya més alta dels Pirineus. Avui sabem que els 2.784 metres de la Pica del Canigó queden per sota d’altres cims pirinencs, però pocs igualen el seu magnetisme cultural i paisatgístic.',
      'Des del refugi de Cortalets, al vessant nord, l’ascensió per l’Estanyol, la Font de la Perdiu i la Portella ofereix una jornada alpina clàssica entre pinedes de pi negre, prats d’alta muntanya i cresta granítica.',
    ],
  },

  fotografiaPrincipal: {
    src: '/images/canigo/hero.jpg',
    alt: 'El massís nevat del Canigó alçant-se sobre la plana del Conflent i el Rosselló',
    caption:
      'El massís del Canigó (2.784 m) vist des de Vinçà, amb les crestes nevades dominant la plana i les valls del Conflent.',
    credit: 'Robert66 · Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Vin%C3%A7a,_la_retenue_d%27eau_et_le_Canigou.jpg',
    license: 'Domini públic',
  },

  perfilSvgFile: 'public/topo/canigo-profile.svg',
  perfilCaption: 'Secció real del relleu (O–E) · DEM Terrarium / SRTM',

  contornsSvgFile: 'public/topo/canigo-contours.svg',
  contornsCaption:
    'Fragment topogràfic elaborat sobre dades d’elevació DEM (SRTM/Terrarium), mostrant el relleu abrupte entre la Pica del Canigó (2.784 m) i el refugi de Cortalets al vessant del Conflent.',

  fitxaNota:
    'Com que el massís es troba a la Catalunya del Nord, el perfil i les corbes de nivell s’han generat amb dades d’elevació DEM globals (Terrarium/SRTM) fora de l’àmbit de cobertura del MDE de l’ICGC.',

  historia: {
    origenNom:
      'El nom «Canigó» apareix documentat ja a l’alta edat mitjana (Canigone / Canigó) i el seu origen etimològic es vincula habitualment a arrels llatines o preromanes relacionades amb crestes rocoses o punxes muntanyoses.',
    relat: [
      'La primera ascensió històrica documentada es remunta al 1285, quan les cròniques —com la de fra Salimbene de Adam— atribueixen al rei Pere el Gran haver coronat el cim del Canigó després de la retirada de les tropes franceses al coll de Panissars. Durant segles, el massís va acollir també importants monestirs romànics als seus peus: Sant Martí del Canigó i Sant Miquel de Cuixà.',
      'A finals del segle XIX, Mossèn Jacint Verdaguer va recórrer el massís entre 1880 i 1883 per documentar-se i inspirar-se en el seu poema èpic Canigó (1886), obra cabdal de la Renaixença que va convertir la muntanya en un símbol literari i identitari de primer ordre.',
    ],
    tradicions: [
      'L’any 1955, inspirat pel poema de Verdaguer, Francesc Pujades va iniciar la tradició de pujar foc des del Canigó per encendre les fogueres de la revetlla de Sant Joan. Des del 1966, la Flama del Canigó es renova cada 22 de juny dalt la creu i la piràmide del cim i baixa en relleus cap a centenars de poblacions d’arreu dels Països Catalans.',
    ],
    plaques: [],
  },

  ruta: {
    statusLabel: 'Ruta de referència',
    statusNote:
      'Les dades d’aquest itinerari corresponen a la proposta base del projecte i resten pendents de validació definitiva sobre el terreny abans de publicar el track GPX oficial.',
    startPoint: 'Refugi de Cortalets (2.084 m)',
    distance: '7,8 km',
    elevationGain: '+620 m',
    elevationLoss: '−620 m',
    duration: '4 h 30 min',
    difficulty: 'Moderada',
    summary:
      'Itinerari circular clàssic d’alta muntanya des del refugi de Cortalets passant per l’Estanyol, la Font de la Perdiu i el coll de la Portella abans d’atacar la cresta cimera.',
    paragraphs: [
      'Des del refugi de Cortalets, situat al vessant nord a més de dos mil metres d’altitud, el sender s’enfila suaument cap a l’Estanyol (o Pla dels Estanyols), una antiga cubeta glacial de prats alpins i aigua. Poc després s’arriba a la Font de la Perdiu, envoltada de nerets i pins negres.',
      'Superada la font, el camí pren un caràcter més rocós i alpí resseguint les faldes del Pic Jofre fins a la Portella, des d’on es guanyen els últims metres de cresta fins als 2.784 m de la Pica del Canigó, amb la taula d’orientació i la creu de ferro forjat al capdamunt.',
    ],
    waypoints: [
      {
        name: 'Refugi de Cortalets',
        description: 'Punt d’inici i final de la ruta circular al vessant nord del massís.',
        kind: 'inici',
        lat: 42.53432,
        lon: 2.46503,
        altM: 2150,
      },
      {
        name: 'L’Estanyol i Font de la Perdiu',
        description: 'Cubeta glacial de prats alpins i font tradicional de l’aproximació abans de guanyar la cresta.',
        kind: 'aigua',
        lat: 42.5286,
        lon: 2.4602,
        altM: 2320,
      },
      {
        name: 'La Portella',
        description: 'Pas rocós d’alta muntanya que obre el tram final cap a la cresta nord-est del cim.',
        kind: 'natura',
        lat: 42.5215,
        lon: 2.4581,
        altM: 2630,
      },
      {
        name: 'Canigó (Pica del Canigó)',
        description: 'Cim principal del massís amb vistes espectaculars sobre el Rosselló, la Mediterrània i el Pirineu.',
        kind: 'cim',
        lat: 42.518902,
        lon: 2.45656,
        altM: 2784,
      },
    ],
    refugesAndLakes:
      'El refugi guardat de Cortalets (CAF) és la base principal de la ruta i ofereix acollida en temporada. A l’itinerari també es passa per l’Estanyol i la Font de la Perdiu.',
    gpxStatusNote:
      'El fitxer GPX descarregable es publicarà aquí quan el traçat definitiu del projecte estigui comprovat sobre el terreny.',
    mapCenter: [42.526, 2.460],
    mapZoom: 13,
    mapDefaultLayer: 'opentopo',
  },

  entorn: {
    lead: 'Aïllat a l’extrem oriental del Pirineu, el Canigó domina les valls del Conflent al nord i del Vallespir al sud, caient en pocs quilòmetres cap a la plana del Rosselló i la mar.',
    paragraphs: [
      'Aquesta proximitat al mar crea un gradient climàtic i botànic extraordinari: en una mateixa muntanya s’hi troben alzinars i castanyedes als fondals, fagedes humides, boscos de pi negre i prats alpins batuts pel vent a les carenes superiors.',
      'Als contraforts del massís s’amaguen joies del romànic català com Sant Martí del Canigó, penjada sobre un esperó rocós, i l’abadia de Sant Miquel de Cuixà.',
    ],
    panoramica: [
      'Plana del Rosselló',
      'Mar Mediterrània',
      'Golf de Roses i Empordà',
      'Puigmal',
      'Carlit',
      'Massís de les Alberes',
    ],
  },

  curiositats: [
    {
      label: 'Òptica i geografia',
      title: 'Visible des de Marsella dos cops l’any',
      text: 'Per un fenomen de refracció atmosfèrica a l’alba i a la posta de sol al voltant dels equinoccis, la silueta retallada del Canigó es pot arribar a observar des de Marsella (a més de 250 km de distància) sobre l’horitzó marí.',
    },
    {
      label: 'Literatura',
      title: 'El vol de Gentil i Flordeneu',
      text: 'Al cant IV del poema Canigó, Jacint Verdaguer fa sobrevolar el Pirineu a Gentil i la fada Flordeneu en una carroça tirada per isards i àligues, convertint la geografia real de les valls en mite literari.',
    },
    {
      label: 'Tradicions',
      title: 'El foc viu de Sant Joan',
      text: 'La Flama del Canigó es conserva encesa tot l’any al Castellet de Perpinyà i cada 22 de juny és pujada al cim per renovar el foc que encendrà les fogueres de la nit de Sant Joan.',
    },
    {
      label: 'Geologia',
      title: 'Un horst de gneis i granit',
      text: 'El nucli del massís és format per roques cristal·lines molt antigues (gneis i esquists) aixecades com un bloc aïllat per falles recents, fet que explica el seu desnivell espectacular respecte a la plana del Rosselló.',
    },
  ],

  fonts: [
    {
      title: 'Canigó (Q6650) — Dades geogràfiques i història',
      publisher: 'Viquipèdia en català · Wikidata',
      url: 'https://ca.wikipedia.org/wiki/Canig%C3%B3',
      note: 'Altitud (2.784 m), prominència (550 m), coordenades i referències històriques.',
    },
    {
      title: 'Refuge des Cortalets',
      publisher: 'Club Alpin Français (FFCAM)',
      url: 'https://www.ffcam.fr',
      note: 'Ubicació del refugi i dades d’accés al vessant nord.',
    },
    {
      title: 'La Flama del Canigó',
      publisher: 'Òmnium Cultural',
      url: 'https://www.omnium.cat',
      note: 'Història de la tradició iniciada el 1955 per Francesc Pujades.',
    },
    {
      title: "Vinça, la retenue d'eau et le Canigou.jpg (Domini públic)",
      publisher: 'Robert66 · Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Vin%C3%A7a,_la_retenue_d%27eau_et_le_Canigou.jpg',
      note: 'Fotografia principal del massís.',
    },
  ],
};
