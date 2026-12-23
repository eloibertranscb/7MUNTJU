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
      'Aquesta combinació única d’aigua cristal·lina, boscos subalpins de pi negre i un tram final de roca aèria fa del Carlit una de les ascensions més completes, fotogèniques i estimades de tot el Pirineu.',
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
  contornsMajorM: 200,
  contornsMinorM: 50,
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
      'L’any 1976 l’entorn de les Bulloses i el circ lacustre del Carlit va ser declarat «Site Classé» per protegir els seus paisatges glacials davant la creixent afluència turística, regulant el trànsit rodat a l’estiu per preservar la tranquil·litat dels estanys.',
    ],
    tradicions: [
      'El «desert de Carlit» i els seus estanys formen part de l’imaginari excursionista cerdà des de fa més d’un segle: per a molts muntanyencs és la primera gran ascensió propera als tres mil metres i una escola ideal de grimpada fàcil en alta muntanya.',
      'Les pastures d’estiu al voltant de les Bulloses i la vall d’Angostrina mantenen viva la ramaderia transhumant, amb ramats de vaques i cavalls que comparteixen l’altiplà amb els caminants.',
    ],
    ascensions:
      'Primera ascensió documentada històricament pel prevere de Puigcerdà Joan Trigall (1611); primera ascensió del pirineisme modern pel comte Henry Russell (1864). Avui és una de les ascensions més icòniques del Pirineu oriental tant a l’estiu a peu com a la primavera amb esquís de muntanya.',
    plaques: [],
  },

  ruta: {
    statusLabel: 'Track GPX verificat',
    statusNote:
      'Les dades d’aquest itinerari corresponen a la proposta base del projecte i resten pendents de validació definitiva sobre el terreny abans de publicar el track GPX oficial.',
    startPoint: 'Estany de les Bulloses',
    distance: '14,72 km',
    elevationGain: '+996 m',
    elevationLoss: '−1.003 m',
    duration: '5 h',
    difficulty: 'Alta (amb grimpada fàcil al tram final)',
    summary:
      'Recorregut circular clàssic des de l’estany de les Bulloses que travessa la zona dels estanys glacials fins a l’estany Sobirà, remunta el Coll Colomer i culmina amb una grimpada fàcil fins al cim.',
    paragraphs: [
      'La caminada s’inicia a la presa de les Bulloses (2.016 m) i s’endinsa de seguida en el circ d’estanys glacials del Carlit. Un camí ben fressat enllaça successivament petits estanys envoltats de pi negre i blocs erràtics, fins a obrir-se a l’ambient més mineral de l’estany Sobirà.',
      'Des d’aquí el pendent s’accentua per la tartera que duu al Coll Colomer (entre el cim principal i el Tossal Colomer). El tram final exigeix posar les mans a la roca en una grimpada fàcil però exposada a la caiguda de pedres fins a coronar els 2.921 m del Carlit. El retorn pot completar la volta pels estanys baixos fins a les Bulloses.',
      'Època recomanada: de finals de juny a setembre sense neu (en temporada d’estiu l’accés en cotxe a la presa de les Bulloses està regulat amb busos llançadora). A la grimpada final cal extremar la precaució amb el casc o la distància entre grups per evitar la caiguda de pedres.',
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
    gpxUrl: '/gpx/carlit.gpx',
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
    fotografia: {
      src: '/images/carlit/entorn.jpg',
      alt: 'Conjunt d’estanys glacials de les Bulloses vistos des de la pujada al Pic Carlit',
      caption:
        'El mosaic d’estanys glacials del circ oriental del Carlit i l’estany de les Bulloses, vistos durant l’ascensió.',
      credit: 'Mutatis mutandis · Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Bouillouses_lakes_from_Mount_Carlit.jpg',
      license: 'CC BY 2.5',
    },
  },

  faunaIFlora: {
    lead: 'El circ dels estanys del Carlit és un laboratori viu d’ecologia lacustre i subalpina: torberes humides, boscos esclarissats de pi negre sobre blocs de granit i prats alpins fins gairebé els tres mil metres.',
    flora: {
      title: 'Pi negre, torberes glacials i flora silícica',
      paragraphs: [
        'Al voltant de les Bulloses i dels estanys baixos (Negre, Sec, Llat, Vallell) creix un bosc lluminós de pi negre arrelat entre blocs granítics, amb catifes de neret, nabiu, bruguerola i ginebró nan. A les vores humides dels llacs i molleres prosperen plantes singulars de torbera com la drosera carnívora (Drosera rotundifolia) i el lli de prat (Eriophorum).',
        'A partir de l’estany Sobirà i el Coll Colomer la vegetació es fa rasa i mineral, amb gencianes, saxífragues, ranuncles alpins i líquens sobre els esquists foscos del tram final.',
      ],
      species: [
        'Pi negre (Pinus uncinata)',
        'Neret i nabiu',
        'Drosera (planta carnívora)',
        'Lli de prat (Eriophorum)',
        'Genciana alpina',
        'Saxífraga pirinenca',
      ],
    },
    fauna: {
      title: 'Truites, marmotes, isards i ocells d’alta muntanya',
      paragraphs: [
        'Els estanys freds i transparents del Carlit acullen poblacions de truita comuna i el discret tritó pirinenc als torrents i aigües més tranquil·les. A les praderies granítiques entre els llacs és molt habitual observar marmotes i, més amunt cap al Tossal Colomer, grups d’isards.',
        'Pel cel del massís hi planegen l’àguila daurada, el trencalòs i el xoriguer; als boscos de les Bulloses hi viuen el picot negre i el trencapinyes, i a les crestes superiors resisteix la perdiu blanca.',
      ],
      species: [
        'Isard pirinenc',
        'Marmota alpina',
        'Truita comuna',
        'Tritó pirinenc',
        'Àguila daurada',
        'Perdiu blanca',
        'Trencapinyes',
      ],
    },
    observacio:
      'El Site Classé des Bouillouses és un espai molt freqüentat a l’estiu: respecteu la regulació de llançadores, no trepitgeu les torberes fràgils de les vores dels estanys i no deixeu rastre al massís.',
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
    {
      label: 'Hidrografia',
      title: 'Un repartidor d’aigües entre dos mars',
      text: 'Les muntanyes de l’entorn del Carlit i Lanós fan de divisòria d’aigües cabdal: mentre el Tet i el Segre desemboquen a la Mediterrània, les valls veïnes de l’Arieja porten les seves aigües cap a l’oceà Atlàntic.',
    },
    {
      label: 'Cim doble',
      title: 'El cim principal i el cim nord',
      text: 'A dalt del Carlit la cresta s’estreny en dos punts molt propers: el cim principal (2.921 m) i una punta nord secundària (2.912 m), oferint una sensació aèria espectacular sobre el gran estany de Lanós.',
    },
    {
      label: 'Ferrocarril històric',
      title: 'L’energia del Tren Groc de la Cerdanya',
      text: 'L’aigua retinguda a la presa de les Bulloses va ser determinant per generar l’electricitat que, des del 1910, alimenta el cèlebre Tren Groc —el ferrocarril de via estreta més alt de França— entre Vilafranca de Conflent i la Tor de Querol.',
    },
    {
      label: 'Grans estanys',
      title: 'L’estany de Lanós, el gegant de ponent',
      text: 'Just al vessant occidental del Carlit descansa l’estany de Lanós, el llac més gran de tot el Pirineu català (més d’un quilòmetre quadrat de superfície), visible de manera impressionant des de la cresta del cim.',
    },
  ],

  practicalInfo: {
    bestSeason: 'De mitjan juny a octubre. A l’estiu convé sortir molt d’hora per evitar les tempestes de tarda i la massificació del tram final.',
    accessAndParking: 'Accés des de Montlluís / la Cabanassa cap a l’Estany de les Bulloses (2.016 m). A l’estiu (juliol-agost) l’accés rodat està regulat amb bus llançadora i telecadira des del Pla dels Avellans.',
    waterAndRefuges: 'Refugi des Bouillouses i Chalet-Hôtel des Bones Hores al punt d’inici. Nombrosos estanys glacials pel camí (recomanable portar pastilles o filtre si s’agafa aigua).',
    recommendedGear: 'Botes de muntanya, roba d’abric i impermeable (canvis bruscos de temps a l’Alta Cerdanya), 1,5-2 L d’aigua. Tram final amb grimpada fàcil (I-II) on cal tenir les mans lliures.',
    emergencyInfo: 'Territori francès (Catalunya del Nord): telèfon d’emergències 112 o PGHM d’Ossa/Bourg-Madame. Cobertura mòbil variable a la cubeta dels estanys.',
  },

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
