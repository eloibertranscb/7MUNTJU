import type { MountainData } from '../../types/mountain';

export const vulturo: MountainData = {
  nom: 'Vulturó',
  slug: 'vulturo',
  altitud: '2.649 m',
  altitudNum: 2649,
  altitudNote: 'ICGC · Cim més alt de la serra del Cadí',
  massis: 'Serra del Cadí · Parc Natural del Cadí-Moixeró',
  comarca: 'Alt Urgell (límit amb la Cerdanya i el Berguedà)',
  municipis: 'Josa i Tuixén, Montellà i Martinet i el Puig de la Canal Baridana',
  coordenades: {
    lat: 42.285805,
    lon: 1.636421,
    dms: '42° 17′ 09″ N · 1° 38′ 11″ E',
    utm: '31T 387577 E · 4682410 N',
    datum: 'ETRS89',
  },
  prominencia: '871 m (Wikidata / cartografia oficial)',
  caracteristiques:
    'Sostre de la serra del Cadí i del Prepirineu català, conegut també com a Puig de la Canal Baridana. Muralla vertical de roca calcària a la cara nord i lloms herbosos al sud.',
  metaDescription:
    'Guia alpina digital del Vulturó (2.649 m), sostre de la serra del Cadí. Història, perfil topogràfic real ICGC, ruta circular des de Josa de Cadí per Costa Cabirolera i entorn.',

  introduccio: {
    lead: 'Una muralla blanca de més de vint quilòmetres suspèn el cel entre la Cerdanya i les valls interiors. Al seu punt més alt s’alça el Vulturó, un cim auster i ventilat que domina tot el Prepirineu català des dels 2.649 metres.',
    paragraphs: [
      'A la cara nord, la roca calcària s’esfondra en cingleres de cinc-cents metres i canals drets com la Canal Baridana —que també dona nom al cim—. Al vessant sud, en canvi, el relleu s’obre en pendents herbosos, tarteres i pastures d’alçada que baixen lentament cap al poble penjat de Josa de Cadí.',
      'La travessa circular des de Josa de Cadí, enllaçant el Vulturó amb la Costa Cabirolera, és una d’aquelles jornades llargues i memorables en què el silenci, el vent de carena i l’arquitectura de la pedra marquen el ritme.',
    ],
  },

  fotografiaPrincipal: {
    src: '/images/vulturo/hero.jpg',
    alt: 'Muralla calcària del Vulturó i la serra del Cadí sobre els boscos de pi negre',
    caption:
      'La carena calcària del Vulturó (Puig de la Canal Baridana, 2.649 m) elevant-se per damunt dels boscos densos de la serra del Cadí.',
    credit: 'Isidre blanc · Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:PUIG_DE_LA_CANAL_BARIDANA_-_CAD%C3%8D_-_IB-573.JPG',
    license: 'CC BY-SA 3.0',
  },

  perfilSvgFile: 'public/topo/vulturo-profile.svg',
  perfilCaption: 'Secció real del relleu (O–E) · MDE 2 m ICGC',

  contornsSvgFile: 'public/topo/vulturo-contours.svg',
  contornsCaption:
    'Fragment topogràfic elaborat sobre el MDE de 2 metres de l’ICGC, mostrant el contrast abrupte de la carena del Vulturó i la Canal Baridana respecte als pendents que davallen cap a Josa de Cadí i la cresta que enllaça amb la Costa Cabirolera.',

  fitxaNota:
    'Altitud i coordenades oficials de l’ICGC (el Vulturó / Puig de la Canal Baridana, 2.649 m). No confondre amb el topònim homònim menor del terme d’Odèn.',

  historia: {
    origenNom:
      'El topònim «Vulturó» prové de l’arrel llatina vultur (voltor), testimoni d’una serra abrupta i rocosa freqüentada històricament per grans rapinyaires carronyers. També se’l coneix com a Puig de la Canal Baridana per la canal espectacular que s’obre sota el seu vessant nord cap a la vall de la Baridà.',
    relat: [
      'A la solana meridional de la serra, Josa de Cadí —documentat ja a l’edat mitjana i vinculat històricament a la baronia de Pinós— ha viscut sempre mirant el Cadinell i les parets del Cadí. Segons els estudis etimològics, «Josa» remet a una arrel preromana associada a vessant o pendent, descrivint exactament l’orografia encimbellada del poble.',
      'Durant segles, aquestes carenes altes van ser pastures d’estiu i passos discrets entre el Berguedà, l’Alt Urgell i la Cerdanya. El pas de les Gralleres i el Coll de Jovell formen part d’una xarxa de camins antics modelats pel bestiar i pels traginers de muntanya.',
    ],
    tradicions: [
      'Els topònims veïns reflecteixen la fauna ancestral del massís: la Costa Cabirolera (2.603 m, sostre del Berguedà) evoca la presència del cabirol, i les Gralleres recorden les colònies de gralles que nien a les esquerdes i cingleres calcàries.',
    ],
    plaques: [],
  },

  ruta: {
    statusLabel: 'Ruta de referència',
    statusNote:
      'Les dades d’aquest itinerari corresponen a la proposta base del projecte i resten pendents de validació definitiva sobre el terreny abans de publicar el track GPX oficial.',
    startPoint: 'Josa de Cadí',
    distance: '26,4 km',
    elevationGain: '+1.975 m',
    elevationLoss: '−1.975 m',
    duration: '12 h',
    difficulty: 'Molt exigent',
    summary:
      'Llarga ruta circular d’alta exigència física des de Josa de Cadí que recorre la carena cimera del Cadí entre el Vulturó (2.649 m) i la Costa Cabirolera (2.603 m).',
    paragraphs: [
      'L’itinerari surt de Josa de Cadí i s’enfila cap al Coll de Jovell, deixant enrere els boscos i les pastures altes per anar a cercar el sector de Tres Canaletes i les Gralleres. És una pujada sostinguda i solitària, amb ambient d’alta muntanya ja molt abans d’assolir la carena principal.',
      'Un cop dalt de la cresta, el vent i la caiguda vertical de la cara nord acompanyen fins al Vulturó (2.649 m). La travessa continua carenejant cap a l’est en direcció a la Costa Cabirolera (2.603 m), un balcó impressionant sobre el Berguedà i la Cerdanya, i inicia el descens llarg per Prat Llong fins a tancar el bucle de nou a Josa de Cadí.',
    ],
    waypoints: [
      {
        name: 'Josa de Cadí',
        description: 'Punt d’inici i final de la travessa circular, a 1.431 m d’altitud sota el Cadinell.',
        kind: 'inici',
        lat: 42.2569,
        lon: 1.6192,
        altM: 1431,
      },
      {
        name: 'Coll de Jovell',
        description: 'Pas obert entre pastures d’alçada que enfila l’aproximació meridional al Cadí.',
        kind: 'natura',
        lat: 42.27093,
        lon: 1.59753,
        altM: 1850,
      },
      {
        name: 'Vulturó',
        description: 'Punt culminant de la serra del Cadí (Puig de la Canal Baridana), amb caiguda vertical al nord.',
        kind: 'cim',
        lat: 42.285805,
        lon: 1.636421,
        altM: 2649,
      },
      {
        name: 'Canal Baridana',
        description: 'Impressionant canal vertical que s’obre immediatament al vessant nord del cim.',
        kind: 'natura',
        lat: 42.28951,
        lon: 1.63062,
        altM: 2560,
      },
      {
        name: 'Pic de Costa Cabirolera',
        description: 'Sostre comarcal del Berguedà, unit al Vulturó per una llarga carena panoràmica.',
        kind: 'natura',
        lat: 42.2815,
        lon: 1.67042,
        altM: 2603,
      },
      {
        name: 'Costa de Prat Llong',
        description: 'Sector del llarg descens de retorn cap als fondals meridionals i Josa de Cadí.',
        kind: 'natura',
        lat: 42.26537,
        lon: 1.67634,
        altM: 2100,
      },
    ],
    refugesAndLakes:
      'No hi ha estanys glacials ni refugis guardats al llarg de la carena cimera. Convé portar força aigua des de Josa de Cadí i preveure que la tramuntana i la boira poden endurir ràpidament el tram alt.',
    gpxStatusNote:
      'El fitxer GPX descarregable es publicarà aquí quan el traçat definitiu del projecte estigui comprovat sobre el terreny.',
    mapCenter: [42.275, 1.638],
    mapZoom: 12,
    mapDefaultLayer: 'icgc-topo',
  },

  entorn: {
    lead: 'El Vulturó governa la gran muralla del Parc Natural del Cadí-Moixeró, una frontera ecològica entre les comarques humides del Pirineu i els relleus secs interiors.',
    paragraphs: [
      'A ponent, la serra s’estén cap a la Torreta de Cadí i la canal de Cristall; a l’est, enllaça amb el Pas dels Gosolans, el massís emblemàtic del Pedraforca i la serra de Moixeró. Al peu meridional s’amaga la vall de Josa i Tuixén, amb els prats subalpins i la silueta rocosa del Cadinell.',
      'La diferència entre les dues cares és extrema: obagues fredes i canals d’escalada hivernal cap a la Cerdanya i l’Alt Urgell; lloms oberts, solells i boscos de pi negre cap al sud.',
    ],
    panoramica: [
      'Pedraforca',
      'Puigpedrós',
      'Carlit',
      'Tosa d’Alp i Moixeró',
      'Port del Comte',
      'Vall de la Cerdanya',
    ],
  },

  curiositats: [
    {
      label: 'Geologia',
      title: 'Un antic fons marí aixecat pels Pirineus',
      text: 'La serra del Cadí està formada per grans paquets de roques calcàries i margues dipositades al fons del mar durant el Mesozoic i l’Eocè. L’orogènia alpina les va plegar i elevar cap al cel, i el gel hivernal modela avui les seves tarteres i canals.',
    },
    {
      label: 'Fauna',
      title: 'Territori de trencalòs i isard',
      text: 'Les parets de la cara nord són refugi de gralles de bec groc i roig, voltors comuns i el majestuós trencalòs. Als prats alpins de la carena i a les canals hi viuen grups nombrosos d’isards pirinencs.',
    },
    {
      label: 'Orografia',
      title: 'Dues cares ben oposades',
      text: 'Poca gent s’imagina, quan camina pels suaus prats meridionals que pugen des de Josa, que a pocs metres dels seus peus s’obre un precipici gairebé vertical de més de cinc-cents metres sobre els boscos de la Baridà.',
    },
    {
      label: 'Exigència',
      title: 'Una jornada d’escala alpina',
      text: 'Encara que no superi els tres mil metres, la circular completa per Josa, el Vulturó i la Costa Cabirolera supera els 26 quilòmetres i gairebé dos mil metres de desnivell positiu: una prova de fons digne de les grans travesses pirinenques.',
    },
  ],

  fonts: [
    {
      title: 'Vissir i Geocodificador oficial — «el Vulturó» i MDE 2 m',
      publisher: 'Institut Cartogràfic i Geològic de Catalunya (ICGC)',
      url: 'https://www.icgc.cat',
      note: 'Altitud oficial (2.649 m), coordenades ETRS89, perfil topogràfic i corbes de nivell.',
    },
    {
      title: 'Parc Natural del Cadí-Moixeró',
      publisher: 'Generalitat de Catalunya',
      url: 'https://parcsnaturals.gencat.cat',
      note: 'Informació natural, geològica i regulació d’accés al massís.',
    },
    {
      title: 'Vulturó (Q2693141)',
      publisher: 'Viquipèdia en català · Wikidata',
      url: 'https://ca.wikipedia.org/wiki/Vultur%C3%B3',
      note: 'Prominència (871 m), doble nomenclatura (Puig de la Canal Baridana) i límits municipals.',
    },
    {
      title: 'PUIG DE LA CANAL BARIDANA - CADÍ - IB-573.JPG (CC BY-SA 3.0)',
      publisher: 'Isidre blanc · Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:PUIG_DE_LA_CANAL_BARIDANA_-_CAD%C3%8D_-_IB-573.JPG',
      note: 'Fotografia principal de la serra del Cadí.',
    },
  ],
};
