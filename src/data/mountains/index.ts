import type { MountainData } from '../../types/mountain';
import { serratLlobater } from './serrat-llobater';

/**
 * Registre de muntanyes publicades amb fitxa completa verificada.
 * Per afegir un nou cim al projecte, crea el seu fitxer de dades a `src/data/mountains/`,
 * genera els SVG topogràfics reals amb `scripts/generate_topo_svgs.py` i afegeix-lo aquí.
 */
export const publishedMountains: MountainData[] = [serratLlobater];

/**
 * Catàleg de muntanyes previstes al Projecte Pica d'Estats (sense numeració ni ordre).
 */
export const plannedMountains: { nom: string; slug: string; zona: string }[] = [
  { nom: "Pica d'Estats", slug: 'pica-destats', zona: 'Massís del Montcalm · Pallars Sobirà' },
  { nom: 'Vulturó', slug: 'vulturo', zona: 'Serra del Cadí · Alt Urgell i Berguedà' },
  { nom: "Tosa d'Alp", slug: 'tosa-dalp', zona: 'Moixeró · Cerdanya i Berguedà' },
  { nom: 'Penyes Altes del Moixeró', slug: 'penyes-altes-del-moixero', zona: 'Serra de Moixeró · Berguedà i Cerdanya' },
  { nom: 'Canigó', slug: 'canigo', zona: 'Massís del Canigó · Conflent i Vallespir' },
  { nom: 'Carlit', slug: 'carlit', zona: 'Massís del Carlit · Alta Cerdanya' },
  {
    nom: 'Pedró dels Quatre Batlles (Port del Comte)',
    slug: 'pedro-dels-quatre-batlles-port-del-comte',
    zona: 'Massís del Port del Comte · Solsonès',
  },
];
