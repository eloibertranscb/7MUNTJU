export interface Coordinate {
  lat: number;
  lon: number;
  dms: string;
  utm?: string;
  datum?: string;
}

export interface EditorialPhoto {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  creditUrl?: string;
  license?: string;
  year?: string;
  isArchive?: boolean;
}

export interface RouteWaypoint {
  name: string;
  description: string;
  kind: 'inici' | 'cim' | 'patrimoni' | 'natura' | 'aigua' | 'masia';
  lat?: number;
  lon?: number;
  altM?: number;
}

export interface PracticalRouteInfo {
  bestSeason: string;
  accessAndParking: string;
  waterAndRefuges: string;
  recommendedGear: string;
  emergencyInfo: string;
}

export interface ReferenceRoute {
  statusLabel: string;
  statusNote: string;
  startPoint: string;
  distance: string;
  elevationGain: string;
  elevationLoss?: string;
  duration: string;
  difficulty: string;
  summary: string;
  paragraphs: string[];
  waypoints: RouteWaypoint[];
  refugesAndLakes?: string;
  gpxUrl?: string;
  gpxStatusNote: string;
  mapCenter: [number, number];
  mapZoom: number;
  mapDefaultLayer?: 'icgc-topo' | 'opentopo';
}

export interface NatureGroup {
  title: string;
  paragraphs: string[];
  species: string[];
}

export interface FaunaFloraData {
  lead: string;
  flora: NatureGroup;
  fauna: NatureGroup;
  observacio?: string;
}

export interface CuriosityItem {
  label: string;
  title: string;
  text: string;
}

export interface SourceRef {
  title: string;
  publisher: string;
  url?: string;
  note?: string;
}

export interface MountainData {
  nom: string;
  slug: string;
  altitud: string;
  altitudNum: number;
  altitudNote?: string;
  massis: string;
  subzona?: string;
  comarca: string;
  municipis: string;
  coordenades: Coordinate;
  prominencia?: string;
  caracteristiques: string;
  metaDescription: string;
  introduccio: {
    lead: string;
    paragraphs: string[];
  };
  fotografiaPrincipal: EditorialPhoto;
  perfilSvgFile?: string;
  perfilCaption: string;
  contornsSvgFile?: string;
  contornsCaption: string;
  contornsMajorM?: number;
  contornsMinorM?: number;
  fitxaNota?: string;
  historia: {
    origenNom: string;
    relat: string[];
    tradicions: string[];
    ascensions?: string;
    plaques: EditorialPhoto[];
  };
  ruta: ReferenceRoute;
  entorn: {
    lead: string;
    paragraphs: string[];
    panoramica: string[];
    fotografia?: EditorialPhoto;
  };
  faunaIFlora: FaunaFloraData;
  curiositats: CuriosityItem[];
  practicalInfo?: PracticalRouteInfo;
  fonts: SourceRef[];
}
