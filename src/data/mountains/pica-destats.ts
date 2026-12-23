import type { MountainData } from '../../types/mountain';

export const picaDestats: MountainData = {
  nom: "Pica d'Estats",
  slug: 'pica-destats',
  altitud: '3.143 m',
  altitudNum: 3143.45,
  altitudNote: 'ICGC · Sostre de Catalunya',
  massis: 'Massís del Montcalm · Pirineu Axial',
  comarca: 'Pallars Sobirà (límit amb l’Arieja)',
  municipis: 'Alins (Catalunya) i Ausat (Arieja, Occitània)',
  coordenades: {
    lat: 42.666949,
    lon: 1.397893,
    dms: '42° 40′ 01″ N · 1° 23′ 52″ E',
    utm: '31T 368710 E · 4725075 N',
    datum: 'ETRS89',
  },
  prominencia: '1.266 m (Wikidata / cartografia pirinenca)',
  caracteristiques:
    'Cim culminant de Catalunya i un dels tres mils més emblemàtics dels Pirineus orientals, encaixat entre circs glacials, tarteres granítiques i la frontera occitana.',
  metaDescription:
    "Guia alpina digital de la Pica d'Estats (3.143 m), el cim més alt de Catalunya. Història, perfil topogràfic real ICGC, corbes de nivell, ruta des de la Molinassa i curiositats.",

  introduccio: {
    lead: 'Sostre de Catalunya i frontera natural de roca i gel entre el Pallars Sobirà i l’Arieja. La Pica d’Estats no es deixa guanyar de pressa: demana remuntar una llarga vall glacial, travessar estanys foscos i guanyar un port d’alta muntanya abans d’obrir un dels horitzons més vastos del Pirineu.',
    paragraphs: [
      'Amb 3.143 metres, forma part d’un trio inseparable juntament amb el Pic de Verdaguer (3.131 m) i la Punta Gabarró (3.115 m), dins del Parc Natural de l’Alt Pirineu. Des del vessant català, l’ascensió des de la Vallferrera conserva l’aire d’una clàssica excursió pirinenca: bosc de pi negre, aigües gelades, tarteres llargues i aquell instant inoblidable en què el Port de Sotllo destapa la cara nord i el Montcalm.',
      'A dalt del cim, els tres mils veïns semblen a tocar i la vista s’estén de la Maladeta fins al Canigó. És una muntanya que es camina més amb paciència i constància que amb dificultat tècnica, i que deixa una empremta profunda a qui hi arriba.',
      'El seu atractiu va molt més enllà de la xifra simbòlica dels 3.143 metres: pujar-hi significa travessar un dels racons més ben preservats de l’Alt Pirineu, on l’aigua del desglaç, el granit modelat per glaceres i la història del pirineisme es fonen en una sola jornada.',
    ],
  },

  fotografiaPrincipal: {
    src: '/images/pica-destats/hero.jpg',
    alt: "Muralla rocosa i neus residuals de la Pica d'Estats al massís del Montcalm",
    caption:
      "La Pica d’Estats (3.143 m) al cor del massís del Montcalm, amb les parets d’alta muntanya i les congestes que persisteixen bona part de l’estiu.",
    credit: 'Bocian & Tusia · Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Pica_Estats.jpg',
    license: 'CC BY 2.0',
  },

  perfilSvgFile: 'public/topo/pica-destats-profile.svg',
  perfilCaption: 'Secció real del relleu (O–E) · MDE 2 m ICGC',

  contornsSvgFile: 'public/topo/pica-destats-contours.svg',
  contornsMajorM: 200,
  contornsMinorM: 50,
  contornsCaption:
    "Fragment topogràfic elaborat sobre el Model Digital d’Elevacions de 2 metres de l’ICGC, mostrant el salt des dels estanys glacials de Sotllo i d’Estats fins al Port de Sotllo i la cresta cimera de la Pica d’Estats.",

  fitxaNota:
    'L’altitud oficial és 3.143,45 m (arrodonida habitualment a 3.143 m). Coordenades del vèrtex oficial de l’ICGC (capa topo2).',

  historia: {
    origenNom:
      '«Pica» és una veu pirinenca comuna per designar un cim punxegut o rocós. Pel que fa a «d’Estats», la interpretació més estesa apunta a la seva condició de fita fronterera entre territoris i estats històrics (Catalunya i el comtat de Foix), tot i que també es relaciona amb la coma i l’estany homònims. A finals del segle XIX, el geòleg Lluís Marià Vidal ja recollia que a Àreu i al Pallars se l’anomenava tradicionalment Pui de Sotllo o simplement el Sotllo.',
    relat: [
      'Durant segles, la Vallferrera va ser terra de pastors, traginers i fargues. Les mines de ferro explotades a la vall donen nom al paisatge i expliquen els antics camins que remunten fins ben a prop de l’alta muntanya. Els passos elevats com el Port de Boet o el Port de Sotllo van servir històricament de connexió discreta entre les dues vessants pirinenques.',
      'Amb l’eclosió del pirineisme romàntic i excursionista a la segona meitat del segle XIX, la Pica d’Estats va passar de ser un límit remot a convertir-se en un gran objectiu simbòlic per a la ciència, la literatura i el muntanyisme català.',
      'Al segle XX, la construcció del refugi de Vallferrera (inaugurat el 1935 pel Centre Excursionista de Catalunya i ampliat posteriorment) va facilitar l’accés a milers de muntanyencs. Durant la Guerra Civil i la Segona Guerra Mundial, aquests passos elevats de la Vallferrera també van ser travessats en silenci per exiliats, guies i fugitius que cercaven refugi a l’altra banda de la frontera.',
    ],
    tradicions: [
      'La fita cultural més recordada és el viatge de Mossèn Jacint Verdaguer, que hi va pujar l’agost del 1883 mentre cercava paisatges i inspiració per al seu poema èpic Canigó. En homenatge seu, el cim veí de 3.131 metres porta el nom de Pic de Verdaguer.',
      'Per a generacions d’excursionistes catalans, coronar la Pica d’Estats representa un ritu de pas d’alta muntanya: assolir el punt més elevat del país a peu, compartint refugi, alba freda i silenci sobre les valls del Pallars.',
    ],
    ascensions:
      'La primera ascensió documentada s’atribueix al pirineista Henry Russell amb guies locals l’any 1870 (el 1864 ja havia assolit el veí Montcalm). El 1883 hi van pujar també Maurice Gourdon, Lluís Marià Vidal i Jacint Verdaguer. La primera ascensió hivernal documentada va ser obra del pioner barceloní Lluís Estasen i Pla l’any 1924, obrint el camí a l’alpinisme hivernal català.',
    plaques: [],
  },

  ruta: {
    statusLabel: 'Track GPX verificat',
    statusNote:
      'Les dades d’aquest itinerari corresponen a la proposta base del projecte i resten pendents de validació definitiva sobre el terreny abans de publicar el track GPX oficial.',
    startPoint: 'Aparcament de la Molinassa (Vallferrera)',
    distance: '18,33 km',
    elevationGain: '+1.737 m',
    elevationLoss: '−1.738 m',
    duration: '10 h 15 min',
    difficulty: 'Alta',
    summary:
      'La ruta clàssica catalana d’ascensió a la Pica d’Estats des del fons de la Vallferrera, passant pel refugi de Vallferrera, els estanys de Sotllo i d’Estats i el coll fronterer del Port de Sotllo.',
    paragraphs: [
      'L’itinerari surt de l’aparcament de la Molinassa, al final de la pista forestal que puja des d’Àreu, i guanya de seguida el refugi de Vallferrera entre pins negres i remor de riu. Després d’endinsar-se al barranc de Sotllo i passar pel pla de Boet, el sender s’enfila de manera sostinguda fins als estanys glacials de Sotllo i d’Estats, dos miralls d’aigua freda envoltats de parets granítiques.',
      'A partir de l’estany d’Estats comença el tram més sever: la tartera costeruda cap al Port de Sotllo, un coll estret que s’obre a la coma de Riufred (vessant de l’Arieja). Un cop passat el port, una llarga diagonal i un tram de pendent final condueixen al coll d’Estats i, finalment, als 3.143 m de la Pica d’Estats. El retorn desfà el mateix itinerari, exigint reserva d’energia i atenció a la meteorologia.',
      'Època recomanada: de juliol a setembre per a l’ascensió estival sense neu contínua, tot i que les congestes de la coma de Riufred sovint requereixen grampons i piolet fins ben entrat juliol. Cal reservar prèviament al refugi de Vallferrera i gestionar l’accés regulat de vehicles a la pista de la Molinassa a l’estiu.',
    ],
    waypoints: [
      {
        name: 'Aparcament de la Molinassa',
        description: 'Punt de sortida i arribada al final de la pista forestal de la Vallferrera.',
        kind: 'inici',
        lat: 42.62258,
        lon: 1.38335,
        altM: 1805,
      },
      {
        name: 'Refugi de Vallferrera',
        description: 'Refugi guardat de la FEEC, ideal per dividir l’ascensió en dues jornades i evitar matinar en excés.',
        kind: 'patrimoni',
        lat: 42.62513,
        lon: 1.38792,
        altM: 1940,
      },
      {
        name: 'Estany de Sotllo',
        description: 'Primer gran estany glacial de la cubeta de Sotllo, sota les carenes del massís.',
        kind: 'aigua',
        lat: 42.65098,
        lon: 1.38327,
        altM: 2350,
      },
      {
        name: "Estany d'Estats",
        description: 'Estany d’alta muntanya que recull l’aigua de les neus del Port de Sotllo i dona pas a la tartera final.',
        kind: 'aigua',
        lat: 42.65715,
        lon: 1.38973,
        altM: 2470,
      },
      {
        name: 'Port de Sotllo',
        description: 'Coll fronterer entre el Pallars Sobirà i l’Arieja; punt clau que exigeix prudència si hi ha neu o gel.',
        kind: 'natura',
        lat: 42.66885,
        lon: 1.39182,
        altM: 2874,
      },
      {
        name: 'Pic de Verdaguer',
        description: 'Cim bessó immediatament contigu a la Pica d’Estats, batejat en record del poeta.',
        kind: 'natura',
        lat: 42.66806,
        lon: 1.39683,
        altM: 3131,
      },
      {
        name: "Pica d'Estats",
        description: 'Sostre de Catalunya i mirador incomparable sobre el Pirineu central i oriental.',
        kind: 'cim',
        lat: 42.666949,
        lon: 1.397893,
        altM: 3143,
      },
    ],
    refugesAndLakes:
      'El refugi guardat de Vallferrera (FEEC) és el punt de suport principal de la ruta. Al llarg de l’ascensió s’encadenen els estanys glacials de Sotllo i d’Estats, així com els estanys més discrets de la coma de Riufred al vessant nord.',
    gpxUrl: '/gpx/pica-destats.gpx',
    gpxStatusNote:
      'El fitxer GPX descarregable es publicarà aquí quan el traçat definitiu del projecte estigui comprovat sobre el terreny.',
    mapCenter: [42.648, 1.390],
    mapZoom: 13,
    mapDefaultLayer: 'icgc-topo',
  },

  entorn: {
    lead: 'El massís de la Pica d’Estats i del Montcalm concentra alguns dels paisatges d’alta muntanya més salvatges del Parc Natural de l’Alt Pirineu.',
    paragraphs: [
      'A poques passes del cim principal s’alineen altres tres mils emblemàtics com el Pic de Verdaguer (3.131 m), la Punta Gabarró (3.115 m) i el Montcalm (3.077 m), ja en territori occità. Cap al sud i l’oest s’estén la llarga Vallferrera, amb el poble d’Àreu com a última població habitada i els records encara vius de les antigues fargues i explotacions mineres.',
      'Les cubetes glacials dels estanys de Sotllo, d’Estats i de Baborte recullen el desglaç entre blocs de granit i esquist, mentre que les congestes de la cara nord acostumen a persistir bona part de l’estiu.',
    ],
    panoramica: [
      'Montcalm',
      'Massís de la Maladeta',
      'Besiberri',
      'Serra del Cadí',
      'Carlit',
      'Canigó en dies molt clars',
    ],
    fotografia: {
      src: '/images/pica-destats/entorn.jpg',
      alt: "Estanys glacials d'Estats i de Sotllo al vessant català de la Pica d'Estats",
      caption:
        "Els estanys glacials d'Estats i de Sotllo a la capçalera de la Vallferrera, pas obligat abans d'enfilar el Port de Sotllo.",
      credit: 'Castellbo · Wikimedia Commons',
      creditUrl: "https://commons.wikimedia.org/wiki/File:Estanys_d'Estats_i_de_Sotllo.jpeg",
      license: 'CC BY-SA 4.0',
    },
  },

  faunaIFlora: {
    lead: 'Pujar a la Pica d’Estats és recórrer d’una tirada tres pisos ecològics d’alta muntanya dins el Parc Natural de l’Alt Pirineu: del bosc subalpí de pi negre fins al desert nival de roca i líquens per damunt dels tres mil metres.',
    flora: {
      title: 'Del bosc de pi negre a la flora alpina extrema',
      paragraphs: [
        'Als voltants de la Molinassa i el refugi de Vallferrera s’estenen boscos madurs de pi negre amb un sotabosc espès de neret (Rhododendron ferrugineum), nabius i ginebró nan. Més amunt, vora els estanys de Sotllo i d’Estats, el bosc desapareix i cedeix pas als prats alpins de pèl caní i a les molleres àcides on creixen plantes adaptades al fred extrem.',
        'A les tarteres i fissures rocoses per sobre dels 2.600 metres sobreviuen petites joies botàniques d’arrel profunda i floració fugaç: gencianes de blau intens, saxífragues, ranuncles glacials i líquens geogràfics que tenyeixen de verd groguenc els blocs de granit.',
      ],
      species: [
        'Pi negre (Pinus uncinata)',
        'Neret (Rhododendron ferrugineum)',
        'Genciana alpina',
        'Saxífraga pirinenca',
        'Ranuncle glacial',
        'Nabiu',
        'Líquens rupícoles',
      ],
    },
    fauna: {
      title: 'Espècies d’alta muntanya glacial',
      paragraphs: [
        'La fauna del massís està especialitzada en hiverns llargs i pendents verticals. L’isard pirinenc es mou amb agilitat per les crestes i les congestes, mentre que a les pastures pedregoses al voltant dels estanys de Sotllo ressona sovint el xiulet d’alarma de la marmota.',
        'Per sobre dels 2.500 metres habita la discreta perdiu blanca —que canvia el plomatge a blanc pur a l’hivern— i l’ocell de roca pardal d’ala blanca. Els cels del massís són patrullats pel trencalòs, l’àguila daurada i la gralla de bec groc, i als torrents freds hi viu l’endèmic tritó pirinenc.',
      ],
      species: [
        'Isard pirinenc',
        'Marmota alpina',
        'Perdiu blanca (Lagopus muta)',
        'Trencalòs',
        'Àguila daurada',
        'Tritó pirinenc',
        'Gralla de bec groc',
      ],
    },
    observacio:
      'Som dins el Parc Natural de l’Alt Pirineu: no us banyeu als estanys glacials (altera l’equilibri ecològic i el tritó pirinenc), porteu els gossos lligats i no deixeu cap residu a la muntanya.',
  },

  curiositats: [
    {
      label: 'Geologia',
      title: 'Un cor de granit i pissarra antiga',
      text: 'La zona axial del massís combina roques metamòrfiques i paleozoiques molt antigues, esculpides intensament per les glaceres del Quaternari. Els circs, les cubetes dels estanys i les llargues tarteres de la pujada al Port de Sotllo són el llegat directe d’aquells antics gels.',
    },
    {
      label: 'Sostre del país',
      title: 'Un trio de tres mils inseparables',
      text: 'En un radi de menys d’un quilòmetre s’agrupen la Pica d’Estats (3.143 m), el Pic de Verdaguer (3.131 m) i la Punta Gabarró (3.115 m), amb el Montcalm (3.077 m) tot just al vessant occità: una concentració única al Pirineu oriental.',
    },
    {
      label: 'Història local',
      title: 'La vall del ferro',
      text: 'El nom de Vallferrera no és casual: durant segles s’hi va extreure i treballar ferro en fargues tradicionals alimentades amb el carbó dels boscos propers. Encara avui, la tonalitat rogenca d’algunes roques recorda aquella riquesa mineral.',
    },
    {
      label: 'Toponímia',
      title: 'Un cim amb dos noms històrics',
      text: 'Mentre els mapes francesos van popularitzar «Pica d’Estats», durant molt de temps els pastors d’Àreu en deien simplement «el Sotllo» o «Pui de Sotllo», reservant el nom d’Estats per a la coma i l’estany que cauen cap al nord.',
    },
    {
      label: 'Meteorologia',
      title: 'Congestes permanents a la cara nord',
      text: 'Tot i que les antigues glaceres del massís han desaparegut, la coma de Riufred i el peu del Port de Sotllo conserven congestes de neu dura sovint fins a finals d’estiu, obligant a extremar la precaució al matí quan la superfície està glaçada.',
    },
    {
      label: 'Literatura',
      title: 'L’empremta de Jacint Verdaguer',
      text: 'L’estiu de 1883, Mossèn Cinto va recórrer la Vallferrera i va pujar a la Pica d’Estats amb guies d’Àreu. L’experiència li va servir per bastir les descripcions grandioses del Pirineu al poema Canigó i va inspirar el bateig del veí Pic de Verdaguer.',
    },
    {
      label: 'Pioners',
      title: 'El refugi de Vallferrera (1935)',
      text: 'El refugi de Vallferrera va ser un dels primers refugis guardats construïts pel Centre Excursionista de Catalunya al Pirineu pallarès. Avui, gestionat per la FEEC, continua sent el cor logístic i humà de l’ascensió clàssica.',
    },
    {
      label: 'Rècords i reptes',
      title: 'La creu i el llibre de registre del cim',
      text: 'Durant dècades, al capdamunt de la Pica d’Estats hi ha hagut una emblemàtica creu metàl·lica i una caixa metàl·lica amb llibre de signatures on excursionistes d’arreu deixen constància del seu pas pel sostre de Catalunya.',
    },
  ],

  practicalInfo: {
    bestSeason: 'De finals de juny a octubre sense neu. De novembre a maig és alta muntanya hivernal amb risc d’allaus i neu dura al Port de Sotllo.',
    accessAndParking: 'Pista forestal des d’Àreu fins a l’aparcament de la Molinassa (1.805 m). A l’estiu l’accés rodat pot requerir reserva prèvia o autobús llançadora del Parc Natural de l’Alt Pirineu.',
    waterAndRefuges: 'Refugi de Vallferrera (1.902 m, guardat a l’estiu) a 15 minuts de l’inici. Rius i estanys (Estats, Sotllo) pel camí; recomanable tractar l’aigua en zones de ramaderia.',
    recommendedGear: 'Botes d’alta muntanya, roba d’abric i paravent (fins i tot a l’estiu), pals, frontals i 2 L d’aigua. A l’hivern o primavera: grampons, piolet i DVA/pala/sonda.',
    emergencyInfo: 'Cobertura mòbil molt irregular o nul·la entre els estanys i el Port de Sotllo (112). Porta el track offline carregat i avisa algú de l’horari previst.',
  },

  fonts: [
    {
      title: "Vissir i Geocodificador oficial — «Pica d'Estats» i MDE 2 m",
      publisher: 'Institut Cartogràfic i Geològic de Catalunya (ICGC)',
      url: 'https://www.icgc.cat',
      note: 'Altitud oficial (3.143 m), coordenades ETRS89, perfil topogràfic i corbes de nivell.',
    },
    {
      title: "Pica d'Estats — Parc Natural de l'Alt Pirineu",
      publisher: 'Generalitat de Catalunya',
      url: 'https://parcsnaturals.gencat.cat',
      note: 'Context natural, fauna protegida i recomanacions d’alta muntanya.',
    },
    {
      title: "Pica d'Estats (Q1537733)",
      publisher: 'Viquipèdia en català · Wikidata',
      url: "https://ca.wikipedia.org/wiki/Pica_d'Estats",
      note: 'Prominència (1.266 m), història de les ascensions i toponímia.',
    },
    {
      title: 'Refugi de Vallferrera',
      publisher: 'Federació d’Entitats Excursionistes de Catalunya (FEEC)',
      url: 'https://www.feec.cat',
      note: 'Informació del refugi guardat d’accés des de la Molinassa.',
    },
    {
      title: 'Pica Estats.jpg (CC BY 2.0)',
      publisher: 'Bocian & Tusia · Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Pica_Estats.jpg',
      note: 'Fotografia principal del massís.',
    },
  ],
};
