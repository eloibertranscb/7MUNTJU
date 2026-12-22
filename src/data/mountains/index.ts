import type { MountainData } from '../../types/mountain';
import { serratLlobater } from './serrat-llobater';
import { picaDestats } from './pica-destats';
import { vulturo } from './vulturo';
import { tosaDalp } from './tosa-dalp';
import { penyesAltesDelMoixero } from './penyes-altes-del-moixero';
import { canigo } from './canigo';
import { carlit } from './carlit';
import { pedroQuatreBatlles } from './pedro-dels-quatre-batlles-port-del-comte';

/**
 * Registre complet de totes les muntanyes del Projecte Pica d'Estats.
 * Per afegir un nou cim en el futur, només cal crear el seu fitxer a `src/data/mountains/`,
 * generar els SVG topogràfics reals amb `scripts/generate_topo_svgs.py` i afegir-lo aquí.
 */
export const publishedMountains: MountainData[] = [
  serratLlobater,
  picaDestats,
  vulturo,
  tosaDalp,
  penyesAltesDelMoixero,
  canigo,
  carlit,
  pedroQuatreBatlles,
];

export const plannedMountains: { nom: string; slug: string; zona: string }[] = [];
