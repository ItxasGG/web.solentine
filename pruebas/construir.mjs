/** Compila la versión de pruebas en dist-pruebas, con servicios simulados y cursos ficticios. */
import { spawnSync } from 'node:child_process';
const r = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', 'dist-pruebas'], { stdio: 'inherit', env: { ...process.env, PUBLIC_PRUEBAS: 'si', PUBLIC_URL_CONSULTAS: '/api', PUBLIC_URL_NEWSLETTER: '/api', PUBLIC_INDEXABLE: '' } });
process.exit(r.status ?? 1);
