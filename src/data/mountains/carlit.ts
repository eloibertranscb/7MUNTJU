import type { MountainData } from '../../types/mountain';

export const carlit: MountainData = {
  nom: 'Carlit',
  slug: 'carlit',
  altitud: '2.921 m',
  altitudNum: 2921,
  altitudNote: 'IGN / Cartografia pirinenca · Sostre de la Cerdanya',
  massis: 'Massís del Carlit · Pirineu Oriental',
  comarca: 'Alta Cerdanya (Catalunya del Nord)',
  municipis: 'Angostrina i Vilanova de les Escaldes',
  coordenades: {
    lat: 42.570747,
    lon: 1.931499,
    dms: '42° 34′ 15″ N · 1° 55′ 53″ E',
    utm: '31T 412304 E · 4713702 N',
    datum: 'ETRS89',
  },
  prominencia: '1.001 m (Wikidata / cartografia oficial)',
  caracteristiques:
    'Cim culminant de la Cerdanya i de la Catalunya del Nord, envoltat per un dels conjunts d’estanys glacials més extensos del Pirineu oriental.',
  metaDescription:
    'Guia alpina digital del Carlit (2.921 m), sostre de la Cerdanya. Història de les ascensions, ruta circular des de les Bulloses pels estanys glacials i el Coll Colomer.',

  introduccio: {
    lead: 'Una piràmide fosca d’esquist i granit que es reflecteix en més d’una desena d’estanys glacials. El Carlit és el sostre indiscutible de la Cerdanya i una de les ascensions més agraïdes del Pirineu oriental.',
    paragraphs: [
      'A diferència d’altres muntanyes on l’aigua és escassa, el camí del Carlit des de l’estany de les Bulloses travessa un autèntic laberint lacustre modelat per les antigues glaceres quaternàries: l’estany Negre, el Sec, el Llat, el Vallell i l’estany Sobirà se succeeixen entre pins negres i blocs granítics.',
      'Després de superar el Coll Colomer, la muntanya mostra el seu caràcter més alpí amb una grimpada fàcil però entretinguda per la canal rocosa final fins als 2.921 metres.',
    ],
  },

  fotografiaPrincipal: {
    src: '/images/carlit/hero.jpg',
    alt: 'Silueta rocosa del Pic Carlit sobre els roquissars i boscos de pi negre de l’Alta Cerdanya',
    caption:
      'El Carlit (2.921 m) alçant-se per damunt dels contraforts rocosos i el bosc de pi negre del massís.',
    credit: 'GailOm · Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Carlit_Peak.jpg',
    license: 'CC BY-SA 3.0',
  },

  perfilSvgFile: 'public/topo/carlit-profile.svg',
  perfilCaption: 'Secció real del relleu (ONO–ESE) · DEM Terrarium / SRTM',

  contornsSvgFile: 'public/topo/carlit-contours.svg',
  contornsCaption:
    'Fragment topogràfic elaborat sobre dades d’elevació DEM (SRTM/Terrarium), mostrant la paret oriental del Carlit (2.921 m), el Tossal Colomer i la cubeta de l’estany Sobirà.',

  fitxaNota:
    'Situat a l’Alta Cerdanya (Catalunya del Nord), el perfil i les corbes de nivell s’han generat amb dades d’elevació DEM globals (Terrarium/SRTM) fora de la cobertura de l’ICGC.',

  historia: {
    origenNom:
      'Segons els estudis d’onomàstica (Onomasticon Cataloniae), el nom «Carlit» es vincula a l’arrel preromana kar (pedra, penya) o al llatí cardetum (lloc poblat de cards), en referència al paisatge aspre i rocós dels plans superiors coneguts històricament com el «desert de Carlit».',
    relat: [
      'Durant molt de temps es va considerar que la primera ascensió al Carlit havia estat obra del comte i pioner del pirineisme Henry Russell l’any 1864 (o 1865 segons algunes cròniques). Tanmateix, recerques històriques posteriors van documentar que el prevere de Puigcerdà Joan Trigall ja n’havia assolit el cim l’any 1611.',
      'Amb tot, l’ascensió de Russell va inaugurar l’època moderna de l’excursionisme al massís. A principis del segle XX (entre 1903 i 1910) es va construir la presa de les Bulloses per regular les aigües del riu Tet, transformant la porta d’accés clàssica al massís.',
    ],
    ascensions:
      'Primera ascensió documentada històricament per Joan Trigall (1611); primera ascensió del pirineisme modern per Henry Russell (1864).',
    tradicions: [],
    plaques: [],
  },

  ruta: {
    statusLabel: 'Ruta de referència',
    statusNote:
      'Les dades d’aquest itinerari corresponen a la proposta base del projecte i resten pendents de validació definitiva sobre el terreny abans de publicar el track GPX oficial.',
    startPoint: 'Estany de les Bulloses',
    distance: '15 km',
    elevationGain: '+950 m',
    elevationLoss: '−950 m',
    duration: '5 h',
    difficulty: 'Alta (amb grimpada fàcil al tram final)',
    summary:
      'Recorregut circular clàssic des de l’estany de les Bulloses que travessa la zona dels estanys glacials fins a l’estany Sobirà, remunta el Coll Colomer i culmina amb una grimpada fàcil fins al cim.',
    paragraphs: [
      'La caminada s’inicia a la presa de les Bulloses (2.016 m) i s’endinsa de seguida en el circ d’estanys glacials del Carlit. Un camí ben fressat enllaça successivament petits estanys envoltats de pi negre i blocs erràtics, fins a obrir-se a l’ambient més mineral de l’estany Sobirà.',
      'Des d’aquí el pendent s’accentua per la tartera que duu al Coll Colomer (entre el cim principal i el Tossal Colomer). El tram final exigeix posar les mans a la roca en una grimpada fàcil però exposada a la caiguda de pedres fins a coronar els 2.921 m del Carlit. El retorn pot completar la volta pels estanys baixos fins a les Bulloses.',
    ],
    waypoints: [
      {
        name: 'Estany de les Bulloses',
        description: 'Punt d’inici i final de la ruta circular, embassament històric sobre el riu Tet.',
        kind: 'inici',
        lat: 42.570225,
        lon: 1.999426,
        altM: 2016,
      },
      {
        name: 'Estany Sobirà',
        description: 'Un dels estanys glacials més alts del recorregut, sota les parets del massís.',
        kind: 'aigua',
        lat: 42.57435,
        lon: 1.95333,
        altM: 2309,
      },
      {
        name: 'Tossal Colomer / Coll Colomer',
        description: 'Collada estratègica que dona pas a la canal rocosa i grimpada final cap al cim.',
        kind: 'natura',
        lat: 42.566281,
        lon: 1.948011,
        altM: 2645,
      },
      {
        name: 'Carlit',
        description: 'Sostre de la Cerdanya i mirador excepcional sobre Andorra, l’Arieja i la plana cerdana.',
        kind: 'cim',
        lat: 42.570747,
        lon: 1.931499,
        altM: 2921,
      },
    ],
    refugesAndLakes:
      'L’entorn de les Bulloses disposa d’allotjaments i punt d’informació; al llarg de la ruta s’encadenen nombrosos estanys glacials naturals, amb l’estany Sobirà com a gran referència abans de l’atac final.',
    gpxStatusNote:
      'El fitxer GPX descarregable es publicarà aquí quan el traçat definitiu del projecte estigui comprovat sobre el terreny.',
    mapCenter: [42.570, 1.965],
    mapZoom: 13,
    mapDefaultLayer: 'opentopo',
  },

  entorn: {
    lead: 'El massís del Carlit forma un altiplà cristal·lí elevat al nord de la Cerdanya i a l’oest del Capcir, solcat per una concentració extraordinària de llacs glacials.',
    paragraphs: [
      'A més de la ruta clàssica des de les Bulloses, el massís connecta amb els estanys de Camporrells al nord i amb la vall de Lanós (el gran estany de Lanós) a ponent, als peus del Puigpedrós i les muntanyes d’Andorra.',
      'Des del cim, en dies nets, la mirada enfila d’una banda tota la plana de la Cerdanya fins al Cadí i el Moixeró, i de l’altra els tres mils de l’Arieja i la Pica d’Estats.',
    ],
    panoramica: [
      'Plana de la Cerdanya',
      'Serra del Cadí i Moixeró',
      'Puigmal',
      'Canigó',
      'Pica d’Estats',
      'Estany de Lanós',
    ],
  },

  curiositats: [
    {
      label: 'Glaciologia',
      title: 'La ruta dels dotze estanys',
      text: 'El circ oriental del Carlit acull una de les concentracions d’estanys d’origen glacial més famoses del Pirineu oriental, modelats durant l’última glaciació sobre el granit del massís.',
    },
    {
      label: 'Història',
      title: 'Una ascensió de 1611 abans del pirineisme',
      text: 'Tot i la fama d’Henry Russell el 1864, les fonts documentals recullen l’ascensió del prevere puigcerdanès Joan Trigall el 1611, més de dos segles abans de l’arribada del pirineisme romàntic.',
    },
    {
      label: 'Geologia',
      title: 'Granit i esquists metamòrfics',
      text: 'El contrast cromàtic del Carlit ve donat pel contacte entre el gran plutó granític de les Bulloses —d’on provenen els blocs arrodonits dels estanys— i els esquists més foscos que formen l’aresta superior del cim.',
    },
    {
      label: 'Aigua i energia',
      title: 'La presa de les Bulloses (1903–1910)',
      text: 'L’embassament de les Bulloses es va construir a principis del segle XX per regular el cabal del riu Tet i alimentar les centrals hidroelèctriques i el Tren Groc de la Cerdanya.',
    },
  ],

  fonts: [
    {
      title: 'Pic Carlit (Q2476121)',
      publisher: 'Viquipèdia en català · Wikidata',
      url: 'https://ca.wikipedia.org/wiki/Pic_Carlit',
      note: 'Altitud (2.921 m), prominència (1.001 m), coordenades i història de les ascensions.',
    },
    {
      title: 'Site classé des Bouillouses',
      publisher: 'Departament dels Pirineus Orientals',
      url: 'https://www.ledepartement66.fr',
      note: 'Gestió ambiental i accés a l’estany de les Bulloses.',
    },
    {
      title: 'Carlit Peak.jpg (CC BY-SA 3.0)',
      publisher: 'GailOm · Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Carlit_Peak.jpg',
      note: 'Fotografia principal del cim.',
    },
  ],
};
