import type { MountainData } from '../../types/mountain';

export const penyesAltesDelMoixero: MountainData = {
  nom: 'Penyes Altes del Moixeró',
  slug: 'penyes-altes-del-moixero',
  altitud: '2.276 m',
  altitudNum: 2275.9,
  altitudNote: 'ICGC · Serra de Moixeró',
  massis: 'Serra de Moixeró · Parc Natural del Cadí-Moixeró',
  comarca: 'Berguedà i Cerdanya',
  municipis: 'Guardiola de Berguedà, Urús i Riu de Cerdanya',
  coordenades: {
    lat: 42.306293,
    lon: 1.842473,
    dms: '42° 18′ 23″ N · 1° 50′ 33″ E',
    utm: '31T 404597 E · 4684433 N',
    datum: 'ETRS89',
  },
  prominencia: '255 m (Wikidata / cartografia oficial)',
  caracteristiques:
    'Castell de roca calcària i canals dretes al cor del Moixeró. Al seu cim es troben les tres demarcacions de Barcelona, Girona i Lleida.',
  metaDescription:
    'Guia alpina digital de les Penyes Altes del Moixeró (2.276 m). Història del Coll de Jou, perfil topogràfic real ICGC, ruta circular des de Gréixer per la Canal de la Serp i geologia.',

  introduccio: {
    lead: 'Una fortalesa de pedra pàl·lida que s’alça sobtadament sobre el petit veïnat de Gréixer. Les Penyes Altes del Moixeró no presumeixen d’alçada extrema, però sí de caràcter: canals costerudes, passos històrics de traginers i una vista espectacular sobre el Pedraforca.',
    paragraphs: [
      'A la vessant sud, la muntanya es trenca en agulles, cingleres verticals i tarteres encaixades com la cèlebre Canal de la Serp. A la cara nord, en canvi, els pendents baixen més suavitzats cap als boscos de Riu de Cerdanya i Urús.',
      'A més, aquest cim guarda una curiositat geogràfica única: a la seva cresta convergeixen els límits històrics i administratius de Barcelona, Girona i Lleida, tot dins del Parc Natural del Cadí-Moixeró.',
    ],
  },

  fotografiaPrincipal: {
    src: '/images/penyes-altes-del-moixero/hero.jpg',
    alt: 'Muralla rocosa i agulles calcàries de les Penyes Altes del Moixeró sobre el Berguedà',
    caption:
      'El vessant meridional rocós de les Penyes Altes del Moixeró (2.276 m), dominant els boscos de Guardiola de Berguedà.',
    credit: 'Francdubtes · Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Penyes_Altes_del_Moixero_IMG_1853.jpg',
    license: 'CC BY-SA 3.0',
  },

  perfilSvgFile: 'public/topo/penyes-altes-del-moixero-profile.svg',
  perfilCaption: 'Secció real del relleu (O–E) · MDE 2 m ICGC',

  contornsSvgFile: 'public/topo/penyes-altes-del-moixero-contours.svg',
  contornsCaption:
    'Fragment topogràfic elaborat sobre el MDE de 2 metres de l’ICGC, mostrant el relleu abrupte de la Canal de la Serp i la carena que enllaça les Penyes Altes del Moixeró amb el pas històric del Coll de Jou i Roca-sança.',

  fitxaNota:
    'Altitud oficial de 2.275,9 m (ICGC, topònim «Penyes Altes de Moixeró»). La variant habitual «del Moixeró» és d’ús generalitzat.',

  historia: {
    origenNom:
      'El nom descriu amb precisió visual els grans blocs i parets calcàries que coronen la serra («Penyes Altes»).',
    relat: [
      'Aquesta muntanya ha estat durant segles una autèntica porta entre comarques. L’antic camí ral que travessava el Coll de Jou connectava el Berguedà amb la Cerdanya, i era recorregut per traginers, mercaders i ramats transhumants molt abans de l’obertura dels túnels i carreteres modernes.',
      'A tocar del camí sobreviuen vestigis carregats de memòria: l’antic Hospitalet de Roca-sança (que donava aixopluc als caminants sorpresos pel temporal), les creus gravades directament a la roca i les restes de la Casa del Claper, parcialment destruïda al segle XX per un despreniment de les cingleres superiors.',
    ],
    tradicions: [
      'Al peu del massís, el petit veïnat de Gréixer conserva l’església romànica de Sant Andreu de Gréixer, amb orígens preromànics documentats al segle IX, testimoni de l’antiga vida rural al resguard del Moixeró.',
    ],
    plaques: [],
  },

  ruta: {
    statusLabel: 'Ruta de referència',
    statusNote:
      'Les dades d’aquest itinerari corresponen a la proposta base del projecte i resten pendents de validació definitiva sobre el terreny abans de publicar el track GPX oficial.',
    startPoint: 'Aparcament de Gréixer (Guardiola de Berguedà)',
    distance: '16 km',
    elevationGain: '+1.450 m',
    elevationLoss: '−1.450 m',
    duration: '7 h',
    difficulty: 'Difícil',
    summary:
      'Ruta circular intensa i espectacular des de Gréixer que puja per l’antic camí del Coll de Jou, corona les Penyes Altes del Moixeró i baixa per la sinuosa Canal de la Serp.',
    paragraphs: [
      'Sortint des de l’entorn de Gréixer (Guardiola de Berguedà), la ruta s’endinsa en un bosc frondós que remunta el pas històric cap a Roca-sança i el Coll de Jou, on el camí guanya ambient d’alta muntanya. Des del coll, un traçat costerut segueix la carena oberta cap a ponent fins a assolir els 2.276 m de les Penyes Altes.',
      'El descens per la Canal de la Serp és un dels trams més recordats de la serra: estret, dret i sinuós entre parets de roca calcària i tarteres, requereix fermesa de peu i prudència amb roca humida o solta abans de recuperar els boscos i tornar a Gréixer.',
    ],
    waypoints: [
      {
        name: 'Entorn de Gréixer',
        description: 'Punt de sortida i arribada a la vall de Gréixer (Guardiola de Berguedà), als peus de la muralla sud.',
        kind: 'inici',
        lat: 42.27724,
        lon: 1.85009,
        altM: 1090,
      },
      {
        name: 'Hospitalet de Roca-sança',
        description: 'Antic hospital de muntanya i capella vora el camí ral que creuava la serra cap a la Cerdanya.',
        kind: 'patrimoni',
        lat: 42.29832,
        lon: 1.87141,
        altM: 1560,
      },
      {
        name: 'Coll de Jou',
        description: 'Collada històrica de comunicació transpirinenca entre el Berguedà i la Cerdanya.',
        kind: 'natura',
        lat: 42.31264,
        lon: 1.86897,
        altM: 2046,
      },
      {
        name: 'Penyes Altes del Moixeró',
        description: 'Cim rocós on conflueixen les províncies de Barcelona, Girona i Lleida.',
        kind: 'cim',
        lat: 42.306293,
        lon: 1.842473,
        altM: 2276,
      },
      {
        name: 'Canal de la Serp',
        description: 'Corredor estret, dret i sinuós de baixada directa pel vessant meridional cap a Gréixer.',
        kind: 'natura',
        lat: 42.30288,
        lon: 1.84402,
        altM: 2010,
      },
    ],
    refugesAndLakes:
      'La ruta no travessa estanys, però a ponent de la carena queda relativament a prop el refugi guardat de Sant Jordi (FEEC), punt clau de la travessa Cavalls del Vent.',
    gpxStatusNote:
      'El fitxer GPX descarregable es publicarà aquí quan el traçat definitiu del projecte estigui comprovat sobre el terreny.',
    mapCenter: [42.296, 1.854],
    mapZoom: 13,
    mapDefaultLayer: 'icgc-topo',
  },

  entorn: {
    lead: 'Les Penyes Altes ocupen el tram més vertical de la serra de Moixeró, a mig camí entre la Tosa d’Alp i les muralles del Cadí.',
    paragraphs: [
      'A ponent s’obre el coll de Pendís i el refugi de Sant Jordi; cap al sud s’estén la vall del Llobregat presidida pel Pedraforca, mentre que al nord descansa la plana cerdana.',
      'El contrast entre les dues vessants torna a sorprendre: bosc atapeït de fagedes, avets i pi roig a l’obaga, i una combinació abrupta de pedra nua, garrics i tartera a la solana.',
    ],
    panoramica: [
      'Pedraforca',
      'Serra del Cadí',
      'Tosa d’Alp',
      'Puigmal i Carlit',
      'Rasos de Peguera',
      'Vall del Llobregat',
    ],
  },

  curiositats: [
    {
      label: 'Geologia',
      title: 'Riolites volcàniques vermelles a Gréixer',
      text: 'Just a la base de la serra calcària afloren roques volcàniques molt antigues (riolites del Permià) de tons vermellosos. Aquest canvi brusc de roca àcida dins un entorn majoritàriament calcari modifica fins i tot la vegetació del bosc.',
    },
    {
      label: 'Geografia',
      title: 'El trifini de les tres províncies',
      text: 'Dalt de la cresta de les Penyes Altes conflueixen els límits de les demarcacions de Barcelona, Girona i Lleida, convertint un cim de mida moderada en una cruïlla geogràfica única a Catalunya.',
    },
    {
      label: 'Patrimoni',
      title: 'Creus gravades a la pedra',
      text: 'Al llarg de la pujada històrica al Coll de Jou es conserven creus esculpides directament sobre les parets de roca, senyal silenciós de devoció popular i d’antic pas de traginers en un camí sovint castigat per la boira i la neu.',
    },
    {
      label: 'Topònim',
      title: 'La forma de la Canal de la Serp',
      text: 'Aquesta canal deu el nom al seu traçat sinuós i encaixat entre parets calcàries, modelat per l’erosió de l’aigua i el cicle de gel i desgel al llarg dels segles.',
    },
  ],

  fonts: [
    {
      title: 'Vissir i Geocodificador oficial — «Penyes Altes de Moixeró» i MDE 2 m',
      publisher: 'Institut Cartogràfic i Geològic de Catalunya (ICGC)',
      url: 'https://www.icgc.cat',
      note: 'Altitud oficial (2.275,9 m), coordenades ETRS89, perfil topogràfic i corbes de nivell.',
    },
    {
      title: 'Parc Natural del Cadí-Moixeró',
      publisher: 'Generalitat de Catalunya',
      url: 'https://parcsnaturals.gencat.cat',
      note: 'Flora, geologia i patrimoni de la vall de Gréixer i el Coll de Jou.',
    },
    {
      title: 'Penyes Altes de Moixeró (Q7165403)',
      publisher: 'Viquipèdia en català · Wikidata',
      url: 'https://ca.wikipedia.org/wiki/Penyes_Altes_de_Moixer%C3%B3',
      note: 'Prominència (255 m) i delimitació territorial.',
    },
    {
      title: 'Penyes Altes del Moixero IMG 1853.jpg (CC BY-SA 3.0)',
      publisher: 'Francdubtes · Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Penyes_Altes_del_Moixero_IMG_1853.jpg',
      note: 'Fotografia principal del vessant sud.',
    },
  ],
};
