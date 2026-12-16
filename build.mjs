// Copia o site estatico (pasta site/) para dist/, que e a pasta publicada.
import { cpSync, rmSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
console.log('Site copiado para dist/');
