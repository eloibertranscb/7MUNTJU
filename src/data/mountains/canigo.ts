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
      'Reconeixible des de desenes de quilòmetres de distància, el Canigó és alhora una gran muntanya alpina i un símbol viu: els seus vessants acullen abadies mil·lenàries, camins històrics del ferro i la cerimònia anual de la Flama del Canigó.',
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
  contornsMajorM: 200,
  contornsMinorM: 50,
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
      'Menys coneguda però igualment decisiva va ser la seva riquesa mineral: des de l’època romana fins al segle XX, les mines de ferro de Batère, Fillols, Vernet i Escaró van excavar el cor del massís, deixant galeries, telefèrics miners i antics camins que avui utilitzen els excursionistes.',
    ],
    tradicions: [
      'L’any 1955, inspirat pel poema de Verdaguer, Francesc Pujades va iniciar la tradició de pujar foc des del Canigó per encendre les fogueres de la revetlla de Sant Joan. Des del 1966, la Flama del Canigó es renova cada 22 de juny dalt la creu i la piràmide del cim i baixa en relleus cap a centenars de poblacions d’arreu dels Països Catalans.',
      'El massís és considerat la muntanya sagrada dels catalans del nord i del sud: la seva silueta i el seu nom han inspirat cançons populars, himnes, poesies i romiatges excursionistes durant més d’un segle.',
    ],
    ascensions:
      'Després de la cèlebre ascensió medieval atribuïda al rei Pere el Gran (1285), el Canigó va ser visitat per científics i geògrafs dels segles XVIII i XIX —com Pierre Méchain en el mesurament del meridià— i pel pirineisme modern. La construcció del refugi de Cortalets el 1899 pel Club Alpin Français va convertir el vessant nord en la gran porta clàssica cap a la Pica del Canigó.',
    plaques: [],
  },

  ruta: {
    statusLabel: 'Track GPX verificat',
    statusNote:
      'Les dades d’aquest itinerari corresponen a la proposta base del projecte i resten pendents de validació definitiva sobre el terreny abans de publicar el track GPX oficial.',
    startPoint: 'Refugi de Cortalets (2.150 m)',
    distance: '8,37 km',
    elevationGain: '+685 m',
    elevationLoss: '−676 m',
    duration: '4 h 30 min',
    difficulty: 'Moderada',
    summary:
      'Itinerari circular clàssic d’alta muntanya des del refugi de Cortalets passant per l’Estanyol, la Font de la Perdiu i el coll de la Portella abans d’atacar la cresta cimera.',
    paragraphs: [
      'Des del refugi de Cortalets, situat al vessant nord a més de dos mil metres d’altitud, el sender s’enfila suaument cap a l’Estanyol (o Pla dels Estanyols), una antiga cubeta glacial de prats alpins i aigua. Poc després s’arriba a la Font de la Perdiu, envoltada de nerets i pins negres.',
      'Superada la font, el camí pren un caràcter més rocós i alpí resseguint les faldes del Pic Jofre fins a la Portella, des d’on es guanyen els últims metres de cresta fins als 2.784 m de la Pica del Canigó, amb la taula d’orientació i la creu de ferro forjat al capdamunt.',
      'Època recomanada: de juny a octubre. Cal tenir present que la pista forestal d’accés al refugi de Cortalets està regulada (sovint cal accedir-hi a peu des de Vernet/Fillols o amb transport autoritzat) i que les boires mediterrànies poden cobrir sobtadament la cresta a la tarda.',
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
    gpxUrl: '/gpx/canigo.gpx',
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
    fotografia: {
      src: '/images/canigo/entorn.jpg',
      alt: 'Posta de sol acolorida sobre les crestes del massís del Canigó',
      caption:
        'Llums de capvespre retallant la silueta inconfusible del massís del Canigó sobre les valls del Pirineu oriental.',
      credit: 'michco · Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Coucher_canigou.JPG',
      license: 'CC BY-SA 3.0',
    },
  },

  faunaIFlora: {
    lead: 'Pocs massissos europeus ofereixen un relleu tan vertical a tocar del mar: del domini mediterrani d’alzines i oliveres a la base del Conflent es passa en pocs quilòmetres a prats alpins i crestes subnivals.',
    flora: {
      title: 'Un gradient botànic del Mediterrani a l’alta muntanya',
      paragraphs: [
        'Als peus del massís prosperen alzinars, suredes i castanyedes, que donen pas a fagedes, avetoses i boscos de pi roig a mitja muntanya. Al voltant del refugi de Cortalets i l’Estanyol domina el bosc subalpí de pi negre acompanyat de neret (Rhododendron ferrugineum), que a principis d’estiu tenyeix els vessants de rosa intens.',
        'Per sobre dels 2.300 metres, entre la Portella i la Pica del Canigó, creixen prats alpins i espècies endèmiques del Pirineu oriental com el lliri dels Pirineus, gencianes, saxífragues i la rara xicoira alpina.',
      ],
      species: [
        'Pi negre (Pinus uncinata)',
        'Neret (Rhododendron ferrugineum)',
        'Faig i avet',
        'Lliri dels Pirineus',
        'Genciana alpina',
        'Saxífraga de roca',
        'Alzina i castanyer (fondals)',
      ],
    },
    fauna: {
      title: 'Isards, àguiles reials i fauna del Grand Site',
      paragraphs: [
        'El massís del Canigó, reconegut com a Grand Site de France, manté una fauna salvatge notable. L’isard pirinenc i el mufló són freqüents als circs rocosos i prop de la Portella, mentre que les marmotes habiten les pastures assolellades de l’Estanyol i les planes altes.',
        'Als boscos de pi negre i avet es refugien el gall fer i el mussol pirinenc, i els cels del cim són sobrevolats per l’àguila daurada, el trencalòs, el voltor comú i la perdiu blanca a les cotes més elevades.',
      ],
      species: [
        'Isard pirinenc',
        'Mufló',
        'Marmota alpina',
        'Àguila daurada',
        'Trencalòs',
        'Gall fer',
        'Perdiu blanca',
      ],
    },
    observacio:
      'El massís del Canigó és un espai natural protegit (Grand Site de France) amb zones de reserva natural (Py, Mantet): respecteu els senders marcats, no feu foc i consulteu la normativa d’accés motoritzat abans de pujar a Cortalets.',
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
    {
      label: 'Ciència',
      title: 'El cim que es creia el més alt del Pirineu',
      text: 'Fins al segle XVIII, molts mapes i viatgers consideraven el Canigó el sostre dels Pirineus pel seu immens desnivell visual sobre la plana del Rosselló —més de 2.500 metres gairebé d’una sola tirada.',
    },
    {
      label: 'Refugi pioner',
      title: 'Cortalets, un dels primers refugis pirinencs',
      text: 'Inaugurat el 1899 pel Club Alpin Français, el refugi de Cortalets va ser un dels primers grans refugis de muntanya del Pirineu i encara avui manté l’esperit acollidor del pirineisme clàssic.',
    },
    {
      label: 'Patrimoni',
      title: 'Sant Martí del Canigó, penjada sobre l’abisme',
      text: 'Fundada a principis del segle XI pel comte Guifré II de Cerdanya a gairebé 1.100 metres d’altitud, l’abadia romànica de Sant Martí del Canigó s’alça sobre un esperó rocós espectacular al vessant nord-oest del massís.',
    },
    {
      label: 'Història industrial',
      title: 'La muntanya del ferro del Conflent',
      text: 'Durant segles el massís del Canigó va ser un dels principals jaciments de ferro del Pirineu oriental. Les mines de Batère i Fillols van funcionar fins a la segona meitat del segle XX i han deixat un ric patrimoni miner visitable.',
    },
  ],

  practicalInfo: {
    bestSeason: 'De juny a octubre. La xemeneia final i els vessants nord mantenen conges de neu fins ben entrada la primavera.',
    accessAndParking: 'Accés al Refugi de Cortalets (2.150 m) a peu des de Vernet/Fillols o per la pista forestal de Balaig (estat regulat i sovint restringida a vehicles 4x4 autoritzats; comprova l’obertura abans d’anar-hi).',
    waterAndRefuges: 'Refugi de Cortalets (guardat a l’estiu, amb font i servei de menjars) just a l’inici del track. Sense aigua a la cresta ni a la xemeneia.',
    recommendedGear: 'Botes de muntanya, paravent, roba d’abric per al vent del Conflent, 1,5 L d’aigua. La xemeneia del Canigó requereix grimpada fàcil però amb pedra polida.',
    emergencyInfo: 'Territori francès (Catalunya del Nord): emergències 112 (PGHM). Molt freqüents els bancs de boira ràpids provinents del Mediterrani.',
  },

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
