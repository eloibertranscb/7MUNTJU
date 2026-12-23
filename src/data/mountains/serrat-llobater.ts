import type { MountainData } from '../../types/mountain';

export const serratLlobater: MountainData = {
  nom: 'Serrat Llobater',
  slug: 'serrat-llobater',
  altitud: '695,8 m',
  altitudNum: 695.8,
  altitudNote: 'ICGC · Mapa Topogràfic de Catalunya',
  massis: 'Depressió Central · Bages i Berguedà',
  subzona: 'Divisòria de la riera de Relat',
  comarca: 'Bages i Berguedà',
  municipis: 'Sant Feliu Sasserra (Bages) i Santa Maria de Merlès (Berguedà)',
  coordenades: {
    lat: 41.957268,
    lon: 1.986874,
    dms: '41° 57′ 26″ N · 1° 59′ 13″ E',
    utm: '31T 416039 E · 4645528 N',
    datum: 'ETRS89',
  },
  prominencia: 'No publicada en fonts cartogràfiques oficials',
  caracteristiques:
    'Cim culminant del terme de Sant Feliu Sasserra (Bages), carena boscosa de transició entre l’altiplà interior del Bages i la conca del riu Merlès (Berguedà).',
  metaDescription:
    'Guia alpina digital del Serrat Llobater (695,8 m), entre Sant Feliu Sasserra (Bages) i Santa Maria de Merlès (Berguedà). Història, CE Bandolers, La Cursa del Serrat, perfil topogràfic real ICGC i ruta de referència.',

  introduccio: {
    lead: 'No cal superar els tres mil metres per guanyar una d’aquelles mirades que abracen mig país. El Serrat Llobater és una carena discreta, envoltada de pinedes i silenci, que s’alça sobre la frontera entre Sant Feliu Sasserra (al Bages) i Santa Maria de Merlès (al Berguedà).',
    paragraphs: [
      'Punt culminant del terme de Sant Feliu Sasserra, aquest cim de 695,8 metres actua com un balcó inesperat sobre la Catalunya interior. Quan la tramuntana escombra el cel o l’aire s’aclareix després de la pluja, des del capdamunt es dibuixen amb nitidesa Montserrat, el Montseny, Sant Llorenç del Munt i la serralada pirinenca.',
      'El que el fa realment especial és la suma de paisatge i vida de poble. A pocs centenars de metres del seu vessant est s’obre el solc fresc i ombrívol de la riera de Relat, on s’amaga la Balma de les Pastorelles. I cada any, el cim es converteix en punt de trobada per a excursionistes i corredors del Bages gràcies al Club Excursionista Bandolers, el repte «7 de Serrat» i La Cursa del Serrat.',
      'A diferència dels grans massissos pirinencs que sovint requereixen hores de carretera, el Serrat Llobater ofereix una immersió autèntica en la Catalunya rural i de pedra seca: masies centenàries, camins de carros, rieres encaixades i una connexió directa amb la memòria històrica de Sant Feliu Sasserra.',
    ],
  },

  fotografiaPrincipal: {
    src: '/images/serrat-llobater/hero-sant-feliu-llucanes.jpg',
    alt: 'Vista panoràmica de Sant Feliu Sasserra amb el campanar i les serralades de l’entorn al fons',
    caption:
      'Sant Feliu Sasserra (Bages), punt de partida de la ruta, amb el campanar i els relleus de l’entorn i les serres interiors al fons.',
    credit: 'Pere prlpz · Wikimedia Commons',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Sant_Feliu_Sasserra_des_de_la_Glorieta_Vilaclara.jpg',
    license: 'CC BY-SA 3.0',
  },

  perfilSvgFile: 'public/topo/serrat-llobater-profile.svg',
  perfilCaption: 'Secció real del relleu (ONO–ESE) · MDE 2 m ICGC',

  contornsSvgFile: 'public/topo/serrat-llobater-contours.svg',
  contornsMajorM: 50,
  contornsMinorM: 10,
  contornsCaption:
    'Fragment cartogràfic elaborat directament sobre el Model Digital d’Elevacions de 2 metres de l’Institut Cartogràfic i Geològic de Catalunya (ICGC), mostrant el descens des de la carena del Serrat Llobater fins al solc de la riera de Relat i la Balma de les Pastorelles.',

  fitxaNota:
    'Les coordenades i l’altitud oficial corresponen al vèrtex del topònim «Serrat Llobater» (capa de toponímia topo2 de l’ICGC). Per rigor editorial, no s’estima cap prominència no publicada oficialment.',

  historia: {
    origenNom:
      'El topònim «llobater» remet directament a la presència històrica del llop als boscos de la contrada i a la figura dels llobaters: personatges documentats en l’imaginari rural de l’època moderna a qui la creença popular atribuïa el domini o la crida dels llops i les guineus. Fins i tot avui, el nom conserva aquell aire de muntanya fronterera i feréstega.',
    relat: [
      'A pocs quilòmetres del cim, Sant Feliu Sasserra —municipi de la comarca del Bages— conserva un nucli antic marcat per segles d’història rural i administrativa. L’antiga Casa de la Vila (avui seu de l’Ajuntament), ubicada a la plaça del centre històric, recorda el paper que va tenir la població com a enclavament de pas, mercat i justícia entre el Bages i el Berguedà.',
      'Entre els anys 1618 i 1648, la vila va viure un dels episodis més foscos de la seva història: la persecució per bruixeria. A Sant Feliu Sasserra es van jutjar i processar 23 dones acusades de pactes malèfics o de causar danys a les collites i al bestiar. Almenys sis d’elles van ser condemnades i executades a la forca al Serrat de les Forques, molt a prop del nucli urbà.',
      'Al llarg dels segles XVIII i XIX, els boscos i masies de l’entorn del Serrat Llobater van viure de l’agricultura de secà, la ramaderia i l’aprofitament forestal del pi i el carbó vegetal. Les feixes de pedra seca i els antics camins de bast que encara ressegueixen la carena són testimoni d’aquella economia rural austera i tenaç.',
    ],
    tradicions: [
      'Moltes d’aquelles dones processades eren llevadores, remeieres o «dones sàvies» que coneixien l’ús de les plantes del bosc i dels marges. Avui, el Centre d’Interpretació de la Bruixeria —precisament el punt d’inici de la ruta del Serrat Llobater— recupera aquella memòria històrica a partir de documents d’arxiu i creences populars.',
      'Cada primer de novembre, el poble commemora aquells fets amb la Fira de les Bruixes, que transforma els carrers antics en un espai de divulgació, teatre i record col·lectiu.',
    ],
    ascensions:
      'El Serrat Llobater no destaca per gestes d’alpinisme extrem, sinó per una tradició excursionista molt viva. El Club Excursionista Bandolers (CE Bandolers) de Sant Feliu Sasserra hi manté un vincle constant durant tot l’any: hi puja en grup cada Diada de l’11 de Setembre per hissar-hi la senyera i compartir un esmorzar al cim, hi acomiada l’any o hi rep l’Any Nou, hi organitza sortides nadalenques de pessebres i col·labora en la rebuda de la Flama del Canigó.',
    plaques: [
      {
        src: '/images/serrat-llobater/historia-casa-vila-1917.jpg',
        alt: 'Fotografia històrica de 1917 de l’antiga Casa de la Vila de Sant Feliu Sasserra',
        caption:
          'Antiga Casa de la Vila de Sant Feliu Sasserra, retratada en placa estereoscòpica l’any 1917.',
        credit: 'Josep Salvany i Blanch · Domini públic',
        creditUrl:
          'https://commons.wikimedia.org/wiki/File:Casa_de_la_vila_de_Sant_Feliu_Sasserra_Casa_de_la_vila_de_Sant_Feliu_Sasserra.jpeg',
        year: '1917',
        isArchive: true,
      },
      {
        src: '/images/serrat-llobater/historia-creu-pilar-1917.jpg',
        alt: 'Fotografia històrica de 1917 de la Creu del Pilar als afores de Sant Feliu Sasserra',
        caption:
          'La Creu del Pilar i els antics camins de terra de Sant Feliu Sasserra, testimonis del paisatge agrari d’abans de la mecanització.',
        credit: 'Josep Salvany i Blanch · Domini públic',
        creditUrl: 'https://commons.wikimedia.org/wiki/File:Creu_del_Pilar.jpeg',
        year: '1917',
        isArchive: true,
      },
    ],
  },

  ruta: {
    statusLabel: 'Track GPX verificat',
    statusNote:
      'Les dades d’aquest itinerari corresponen a la proposta base del projecte i resten pendents de validació definitiva sobre el terreny abans de publicar el track GPX oficial.',
    startPoint: 'Centre d’Interpretació de la Bruixeria (Sant Feliu Sasserra)',
    distance: '12,72 km',
    elevationGain: '+409 m',
    elevationLoss: '−409 m',
    duration: '3 h 45 min',
    difficulty: 'Moderada',
    summary:
      'Recorregut circular d’ambient boscós i rural que segueix la base de l’itinerari municipal de la Balma de les Pastorelles i afegeix l’ascensió pel corriol de bosc fins al cim del Serrat Llobater.',
    paragraphs: [
      'La caminada arrenca al centre de la vila, davant del Centre d’Interpretació de la Bruixeria (a prop de l’Ateneu, on hi ha el plafó informatiu municipal de la ruta). De seguida es deixen enrere els carrers de pedra per endinsar-se entre camps de secà, pistes forestals i masies històriques que dibuixen el perfil serè d’aquesta banda del Bages.',
      'El tram més engrescador s’enfila per un estret corriol de bosc fins a la carena del Serrat Llobater (695,8 m), on el paisatge s’obre sobtadament en totes direccions. En el descens, el camí recupera el traçat de la Balma de les Pastorelles i baixa cap al racó fresc i humit de la riera de Relat, sota les roques erosionades, abans de tancar el cercle cap a Sant Feliu Sasserra.',
    ],
    waypoints: [
      {
        name: 'Centre d’Interpretació de la Bruixeria',
        description: 'Punt d’inici i final del recorregut circular, al cor històric de Sant Feliu Sasserra.',
        kind: 'inici',
        lat: 41.944378,
        lon: 2.022429,
        altM: 617,
      },
      {
        name: 'Entorn del Puig Jussà',
        description: 'Pas per camins rurals i vistes a la masia i el serrat de Puig Jussà, a ponent del nucli.',
        kind: 'masia',
        lat: 41.94296,
        lon: 2.001882,
        altM: 538,
      },
      {
        name: 'Serrat Llobater',
        description: 'Cim culminant del municipi, assolit per un estret corriol de bosc. Mirador ampli sobre el Bages i les serralades centrals.',
        kind: 'cim',
        lat: 41.957268,
        lon: 1.986874,
        altM: 696,
      },
      {
        name: 'Balma de les Pastorelles',
        description: 'Cavitat natural excavada als estrats de gres i situada vora un salt d’aigua, al tram més fresc de l’excursió.',
        kind: 'natura',
        lat: 41.95597,
        lon: 1.999488,
        altM: 525,
      },
      {
        name: 'Riera de Relat i Vilaclara',
        description: 'Entorn fluvial i pas proper a la masia històrica de Vilaclara en el tram de retorn cap a la vila.',
        kind: 'aigua',
        lat: 41.959521,
        lon: 2.00007,
        altM: 526,
      },
    ],
    refugesAndLakes:
      'No hi ha refugis guardats ni estanys d’alta muntanya a l’itinerari; el principal espai d’aigua és la riera de Relat i el salt d’aigua proper a la Balma de les Pastorelles, que porta més cabal després d’episodis de pluja.',
    gpxUrl: '/gpx/serrat-llobater.gpx',
    gpxStatusNote:
      'El fitxer GPX descarregable es publicarà aquí quan el traçat definitiu del projecte estigui comprovat sobre el terreny.',
    mapCenter: [41.953, 2.003],
    mapZoom: 13,
  },

  entorn: {
    lead: 'El Serrat Llobater s’inscriu en una franja de transició al nord del Bages on els altiplans agraris s’estrenyen i comencen a caure cap a les valls del Berguedà.',
    paragraphs: [
      'Aigua i roca modelen l’entorn immediat. La riera de Relat —afluent per la dreta de la riera Gavarresa— s’ha anat encaixant al llarg dels mil·lennis en els materials sedimentaris, dibuixant gorgs, petits salts d’aigua i balmes ombrejades que contrasten amb la sequedat dels careners de pi.',
      'Més enllà dels límits municipals, el paisatge manté la petja de les masies tradicionals —com Vilaclara, el Puig Jussà o el Solerot— i de l’arquitectura de pedra que connecta Sant Feliu Sasserra amb Santa Maria de Merlès i el curs baix de la riera cap a Avinyó.',
    ],
    panoramica: [
      'Montserrat',
      'Montseny',
      'Sant Llorenç del Munt i l’Obac',
      'Serres del Prepirineu',
      'Pirineus en dies clars',
    ],
    fotografia: {
      src: '/images/serrat-llobater/entorn-riera-relat.jpg',
      alt: 'Pont Vell de pedra d’Avinyó sobre la riera de Relat, envoltat de vegetació de ribera',
      caption:
        'La riera de Relat al seu pas pel Pont Vell d’Avinyó, aigües avall del sector del Serrat Llobater i la Balma de les Pastorelles.',
      credit: 'Krzysztof Golik · Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Pont_Vell_in_Avinyo_(3).jpg',
      license: 'CC BY-SA 4.0',
    },
  },

  faunaIFlora: {
    lead: 'El relleu discret del Serrat Llobater concentra un mosaic sorprenent d’ambients mediterranis i submediterranis: carenes seques de pineda, obagues de roure i alzinar, i el corredor fresc i humit de la riera de Relat.',
    flora: {
      title: 'Pinedes, rouredes i bosc de ribera',
      paragraphs: [
        'Els vessants assolellats i les carenes del Serrat Llobater estan dominats pel pi blanc i el pi roig, acompanyats d’un sotabosc aromàtic de romaní, farigola, boix, càdec i arç blanc. A les obagues i fondals apareixen claps d’alzina carrasca i roure martinenc que conserven més humitat a l’estiu.',
        'Baixant cap a la riera de Relat i la Balma de les Pastorelles el paisatge canvia de cop: s’hi forma un bosc de ribera amb salzes, àlbers, pollancres, oms i falgueres que aprofiten l’aigua permanent dels gorgs i els degotalls de la roca.',
      ],
      species: [
        'Pi roig (Pinus sylvestris)',
        'Pi blanc (Pinus halepensis)',
        'Roure martinenc',
        'Alzina',
        'Boix',
        'Salze i àlber',
        'Romaní i farigola',
      ],
    },
    fauna: {
      title: 'Fauna de bosc interior i de riera',
      paragraphs: [
        'La tranquil·litat dels camins rurals i la barreja de bosc i camps de secà afavoreixen una fauna diversa. És fàcil trobar rastres de senglar, guineu, teixó i cabirol, així com esquirols movent-se per les capçades dels pins.',
        'Als cels oberts sobre el serrat planen rapinyaires com l’àguila marcenca, l’aligot comú i el xoriguer, mentre que als racons ombrívols i humits de la riera de Relat hi troben refugi amfibis com la salamandra comuna i la granota verda.',
      ],
      species: [
        'Cabirol',
        'Senglar',
        'Guineu roja',
        'Esquirol',
        'Àguila marcenca',
        'Aligot comú',
        'Salamandra comuna',
      ],
    },
    observacio:
      'La primavera i la tardor són les millors èpoques per gaudir de la floració, les aromàtiques i el cabal de la riera de Relat. Eviteu sortir dels corriols marcats i respecteu els marges i cultius de les masies.',
  },

  curiositats: [
    {
      label: 'Cursa de muntanya',
      title: 'La Cursa del Serrat',
      text: 'Impulsada pel CE Bandolers amb sortida i arribada al Parc dels Castanyers de Sant Feliu Sasserra, recorre els corriols de l’entorn del Serrat Llobater. Habitualment ofereix dues modalitats: un trail llarg de 12 km (+450 m) i un de curt de 5 km (+150 m). Té un esperit marcadament popular, amb avituallaments i dinar de poble, i l’edició del 2027 està prevista per al 5 de juny.',
    },
    {
      label: 'Repte popular',
      title: 'El «7 de Serrat» del CE Bandolers',
      text: 'Una de les iniciatives més originals que ha nascut al voltant d’aquest cim és el «7 de Serrat»: una setmana sencera pujant set dies consecutius al Serrat Llobater, cada jornada amb una modalitat o proposta diferent. El repte culmina amb La Cursa del Serrat i converteix una muntanya modesta en el gran punt de trobada esportiu del municipi.',
    },
    {
      label: 'Vida al cim',
      title: 'Tradició excursionista tot l’any',
      text: 'Des de la seva fundació, el Club Excursionista Bandolers de Sant Feliu Sasserra manté rituals propis al Serrat Llobater: pujades col·lectives per l’11 de Setembre amb hissada de la senyera i esmorzar, trobades per acomiadar l’any i donar la benvinguda a l’any nou, rutes de pessebres i participació en la rebuda de la Flama del Canigó.',
    },
    {
      label: 'Geologia',
      title: 'Roques d’uns trenta milions d’anys',
      text: 'L’entorn de la Balma de les Pastorelles pertany al Geoparc Mundial UNESCO de la Catalunya Central. Els gresos i margues que formen el relleu daten de l’Oligocè i barregen sediments vinguts del Pirineu (de tons marrons i groguencs) amb altres de més vermellosos procedents del Sistema Mediterrani.',
    },
    {
      label: 'Botànica i fauna',
      title: 'Pinedes, rouredes i bosc de ribera',
      text: 'Les carenes combinen pi roig i pi blanc amb claps de roure martinenc i alzinars humits a les obagues, mentre que la riera de Relat dibuixa un bosc de ribera de salzes, àlbers i oms. La tranquil·litat dels corriols dona refugi a cabirols, senglars, guineus, salamandres i rapinyaires com l’àguila marcenca i el xoriguer.',
    },
    {
      label: 'Territori',
      title: 'Sant Feliu Sasserra, al Bages',
      text: 'En el procés de reordenació comarcal del 2023, Sant Feliu Sasserra va decidir mantenir la seva adscripció a la comarca del Bages, respectant la consulta ciutadana del 2015. Així, el Serrat Llobater queda situat just a la partió entre el Bages i el Berguedà.',
    },
    {
      label: 'Patrimoni',
      title: 'La Balma de les Pastorelles',
      text: 'Aquesta balma natural excavada per l’erosió de la riera de Relat ha servit històricament de refugi improvisat per a pastors i ramats durant les tempestes d’estiu. El petit salt d’aigua que cau vora la roca crea un microclima fresc fins i tot els dies més calorosos.',
    },
    {
      label: 'Arquitectura rural',
      title: 'Masies històriques i pedra seca',
      text: 'Al voltant del Serrat Llobater sobreviuen masies de gran tradició com Vilaclara, el Puig Jussà o el Solerot, envoltades de marges de pedra seca, antigues basses de reg i pous que expliquen segles de vida autosuficient al cor de la Catalunya interior.',
    },
  ],

  practicalInfo: {
    bestSeason: 'Tot l’any; especialment agradable a la primavera i a la tardor. A l’estiu convé sortir aviat per evitar la calor de les rieres.',
    accessAndParking: 'Accés per la carretera B-431 fins a Sant Feliu Sasserra. Aparcament gratuït al nucli urbà, a prop del Centre d’Interpretació de la Bruixeria.',
    waterAndRefuges: 'Fonts i serveis al nucli de Sant Feliu Sasserra; sense fonts fiables durant el recorregut per la carena i les rieres.',
    recommendedGear: 'Calçat de muntanya o trail, 1,5 L d’aigua, gorra i protecció solar. Terreny sense dificultat tècnica, amb algun tram pedregós o fangós després de pluges.',
    emergencyInfo: 'Bona cobertura mòbil en gairebé tot el recorregut (112). Pistes forestals properes en cas d’evacuació.',
  },

  fonts: [
    {
      title: 'Vissir i Geocodificador oficial — Topònim «Serrat Llobater» i MDE 2 m',
      publisher: 'Institut Cartogràfic i Geològic de Catalunya (ICGC)',
      url: 'https://www.icgc.cat',
      note: 'Font de l’altitud oficial (695,8 m), coordenades ETRS89 i del perfil i les corbes de nivell.',
    },
    {
      title: 'Itinerari del Serrat Llobater',
      publisher: 'Ajuntament de Sant Feliu Sasserra',
      url: 'https://www.santfeliusasserra.cat/turisme/rutes-a-peu/itinerari-del-serrat-llobater.html',
      note: 'Punt d’inici al Centre d’Interpretació de la Bruixeria i distància oficial de referència (11.537 m).',
    },
    {
      title: 'La Cursa del Serrat — Pàgina oficial',
      publisher: 'Club Excursionista Bandolers · Sant Feliu Sasserra',
      url: 'https://cursadelserrat.com',
      note: 'Informació oficial de les modalitats Trail 12 km (+450 m), Trail 5 km (+150 m) i edicions.',
    },
    {
      title: 'Centre d’Interpretació de la Bruixeria',
      publisher: 'Ajuntament de Sant Feliu Sasserra',
      url: 'https://www.santfeliusasserra.cat/turisme/centre-interpretacio-de-la-bruixeria.html',
      note: 'Context històric dels processos per bruixeria documentats entre els anys 1618 i 1648.',
    },
    {
      title: 'Geoparc Mundial UNESCO de la Catalunya Central',
      publisher: 'Geoparc Catalunya Central',
      url: 'https://www.geoparc.cat',
      note: 'Marc geològic de la Depressió Central i els materials detrítics oligocens.',
    },
    {
      title: 'Fons fotogràfic de Sant Feliu Sasserra i la riera de Relat',
      publisher: 'Wikimedia Commons · Josep Salvany i Blanch (MDC)',
      url: 'https://commons.wikimedia.org/wiki/Category:Sant_Feliu_Sasserra',
      note: 'Imatges amb llicència lliure CC BY-SA 3.0 / 4.0 i plaques estereoscòpiques de 1917 en domini públic.',
    },
  ],
};
