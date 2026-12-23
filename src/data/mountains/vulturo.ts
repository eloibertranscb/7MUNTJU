import type { MountainData } from '../../types/mountain';

export const vulturo: MountainData = {
  nom: 'Vulturó',
  slug: 'vulturo',
  altitud: '2.649 m',
  altitudNum: 2649,
  altitudNote: 'ICGC · Cim més alt de la serra del Cadí',
  massis: 'Serra del Cadí · Parc Natural del Cadí-Moixeró',
  comarca: 'Alt Urgell (límit amb la Cerdanya i el Berguedà)',
  municipis: 'Josa i Tuixén i Cava (a tocar de Montellà i Martinet)',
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
      'Poc massificat en comparació amb altres cims veïns com el Pedraforca, el Vulturó conserva un caràcter feréstec i autèntic: aquí les distàncies són llargues, les aigües escassegen a l’alçada i cada metre guanyat regala una sensació d’immensitat difícil d’igualar.',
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
  contornsMajorM: 200,
  contornsMinorM: 50,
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
      'La creació del Parc Natural del Cadí-Moixeró l’any 1983 va protegir definitivament aquest gegant calcari, garantint la conservació tant dels seus boscos madurs d’obaga com de les pastures comunals que han modelat la fesomia de la vall de Josa i Tuixén.',
    ],
    tradicions: [
      'Els topònims veïns reflecteixen la fauna ancestral del massís: la Costa Cabirolera (2.603 m, sostre del Berguedà) evoca la presència del cabirol, i les Gralleres recorden les colònies de gralles que nien a les esquerdes i cingleres calcàries.',
      'El veí Pas dels Gosolans i el Coll de Jovell formen part de la memòria oral dels antics segadors i traginers que travessaven el Cadí a peu entre el Berguedà i la Cerdanya.',
    ],
    ascensions:
      'Més enllà de les rutes normals pel vessant sud des de Josa de Cadí o Estana, la cara nord del Vulturó és un dels grans laboratoris de l’alpinisme hivernal català. La Canal Baridana, oberta pels pioners de mitjan segle XX, i les canals veïnes del Cadí atrauen alpinistes cada hivern quan el gel i la neu transformada cobreixen les parets calcàries.',
    plaques: [],
  },

  ruta: {
    statusLabel: 'Track GPX verificat',
    statusNote:
      'Les dades d’aquest itinerari corresponen a la proposta base del projecte i resten pendents de validació definitiva sobre el terreny abans de publicar el track GPX oficial.',
    startPoint: 'Coll de Jovell (Estana / Josa de Cadí)',
    distance: '9,64 km',
    elevationGain: '+1.093 m',
    elevationLoss: '−1.084 m',
    duration: '12 h',
    difficulty: 'Molt exigent',
    summary:
      'Llarga ruta circular d’alta exigència física des de Josa de Cadí que recorre la carena cimera del Cadí entre el Vulturó (2.649 m) i la Costa Cabirolera (2.603 m).',
    paragraphs: [
      'L’itinerari surt de Josa de Cadí i s’enfila cap al Coll de Jovell, deixant enrere els boscos i les pastures altes per anar a cercar el sector de Tres Canaletes i les Gralleres. És una pujada sostinguda i solitària, amb ambient d’alta muntanya ja molt abans d’assolir la carena principal.',
      'Un cop dalt de la cresta, el vent i la caiguda vertical de la cara nord acompanyen fins al Vulturó (2.649 m). La travessa continua carenejant cap a l’est en direcció a la Costa Cabirolera (2.603 m), un balcó impressionant sobre el Berguedà i la Cerdanya, i inicia el descens llarg per Prat Llong fins a tancar el bucle de nou a Josa de Cadí.',
      'Època recomanada: de juny a octubre sense neu. A la carena no hi ha cap font i l’exposició al vent i a la boira és molt alta; convé sortir d’hora, portar aigua abundant (mínim 2,5 L) i evitar la travessa amb previsió de tempestes elèctriques.',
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
    gpxUrl: '/gpx/vulturo.gpx',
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
    fotografia: {
      src: '/images/vulturo/entorn.jpg',
      alt: 'Panoràmica de la gran muralla calcària de la serra del Cadí sobre els boscos de l’Alt Urgell',
      caption:
        'La muralla llarga i abrupta de la serra del Cadí vista des de l’Alt Urgell, amb el Vulturó presidint la carena.',
      credit: 'Pimlico27 · Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Serra_del_Cad%C3%AD_from_highway_to_Coll_del_Cant%C3%B3.jpg',
      license: 'CC BY-SA 4.0',
    },
  },

  faunaIFlora: {
    lead: 'La muralla calcària del Cadí crea un dels contrastos ecològics més marcats de Catalunya: boscos humits d’obaga al nord, pinedes assolellades al sud i prats alpins calcaris batuts pel vent a la carena del Vulturó.',
    flora: {
      title: 'Flora calcícola, pi negre i prats alpins',
      paragraphs: [
        'Al vessant meridional que puja des de Josa de Cadí dominen els boscos de pi roig i, per sobre dels 1.700 metres, les extensíssimes pinedes de pi negre amb boix i ginebró. A la cara nord ombrívola prosperen avets, fagedes i espècies pròpies d’ambients freds.',
        'A les carenes i tarteres calcàries del Vulturó i la Costa Cabirolera creix una flora rupícola extraordinàriament rica: la flor de neu o edelweiss (Leontopodium alpinum), la corona de rei (Saxifraga longifolia) arrelada a les fissures verticals, el julivert d’isard i catifes de gencianes.',
      ],
      species: [
        'Pi negre (Pinus uncinata)',
        'Flor de neu (Edelweiss)',
        'Corona de rei (Saxifraga longifolia)',
        'Genciana de primavera',
        'Avet i faig (cara nord)',
        'Boix i ginebró nan',
      ],
    },
    fauna: {
      title: 'Santuari de l’isard, el trencalòs i el picot negre',
      paragraphs: [
        'El Parc Natural del Cadí-Moixeró acull una de les poblacions més importants d’isard pirinenc del país, sovint visible en ramats nombrosos al llarg de la carena i les canals del Vulturó. Als boscos subalpins de pi negre hi viuen el cabirol, la marta, el picot negre i el discret gall fer.',
        'Els cingles verticals de la cara nord són refugi ideal per a grans rapinyaires com el trencalòs, el voltor comú i l’àguila daurada, a més d’enormes estols acrobàtics de gralles de bec groc i de bec roig.',
      ],
      species: [
        'Isard pirinenc',
        'Trencalòs',
        'Voltor comú',
        'Àguila daurada',
        'Gralla de bec groc i roig',
        'Picot negre',
        'Gall fer (boscos tranquils)',
      ],
    },
    observacio:
      'El Cadí és un refugi clau per a espècies amenaçades com el gall fer i el trencalòs. Mantingueu-vos als senders senyalitzats, no recolliu flors protegides com l’edelweiss i observeu els isards a distància.',
  },

  curiositats: [
    {
      label: 'Geologia',
      title: 'Un antic fons marí aixecat pels Pirineus',
      text: 'La serra del Cadí està formada per grans paquets de roques calcàries i margues dipositades al fons del mar durant el Mesozoic i l’Eocè. L’orogènia alpina les va plegar i elevar cap al cel, i el gel hivernal modela avui les seves tarteres i canals.',
    },
    {
      label: 'Doble nom',
      title: 'Vulturó o Puig de la Canal Baridana',
      text: 'Segons la comarca des d’on es miri, el cim rep dos noms: a l’Alt Urgell i al sud se l’anomena el Vulturó, mentre que des de la Cerdanya i la Baridà sovint se’l coneix com a Puig de la Canal Baridana per la gran canal que s’obre sota la seva cara nord.',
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
    {
      label: 'Alpinisme',
      title: 'La mítica Canal Baridana',
      text: 'A l’hivern, la Canal Baridana es transforma en un corredor de neu i gel de més de 400 metres de desnivell que constitueix una de les ascensions clàssiques més estimades de l’alpinisme català.',
    },
    {
      label: 'Sostre del Prepirineu',
      title: 'El punt més alt fora del Pirineu Axial',
      text: 'Amb 2.649 metres, el Vulturó no només és el sostre de la serra del Cadí, sinó també el cim culminant de tot el Prepirineu català, superant fins i tot el Pedraforca (2.506 m) i la Tosa d’Alp (2.536 m).',
    },
    {
      label: 'Tradició rural',
      title: 'Les trementinaires de la vall de la Vansa i Tuixén',
      text: 'Als pobles situats als peus del vessant sud del Cadí va néixer l’ofici històric de les trementinaires: dones coneixedores de les plantes remeieres del massís que destil·laven trementina de pi negre i recorrien Catalunya a peu venent remeis naturals.',
    },
    {
      label: 'Vèrtex veí',
      title: 'Josa de Cadí, un poble penjat al cel',
      text: 'El punt de sortida de la ruta, Josa de Cadí, s’enfila a més de 1.430 metres sobre un esperó rocós presidit per les restes del seu antic castell medieval i l’església de Santa Maria, oferint una de les estampes rurals més fotogèniques del país.',
    },
  ],

  practicalInfo: {
    bestSeason: 'De maig a octubre. A l’hivern i primavera les canals i la carena del Cadí acumulen neu dura i gel amb risc elevat de relliscades cap al vessant nord.',
    accessAndParking: 'Pista forestal des de Josa de Cadí o Tuixén cap al Coll de Jovell (1.850 m); estat variable segons l’època i la neu.',
    waterAndRefuges: 'Sense refugis guardats ni punts d’aigua fiables a la part alta del recorregut. Cal portar tota l’aigua necessària des del vehicle.',
    recommendedGear: 'Botes rígides o semirígides per a tartera calcària, paravent per al vent de carena, protecció solar i mínim 2 L d’aigua. Grampons i piolet indispensables amb neu.',
    emergencyInfo: 'Cobertura intermitent a la carena i limitada als fondals (112). Evita acostar-te a les cornises del vessant nord en dies de boira o neu.',
  },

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
