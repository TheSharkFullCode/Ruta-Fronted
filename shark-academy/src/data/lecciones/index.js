/* Todas las lecciones en el orden del recorrido. Para añadir una: créala en su carpeta e impórtala aquí. */
import gitPrimerosPasos from './git/primeros-pasos.js';
import githubSubir from './git/github.js';
import gitRamas from './git/ramas.js';
import htmlContenido from './html/contenido.js';
import htmlEstructura from './html/estructura.js';
import htmlSemantica from './html/semantica.js';
import terminalArchivos from './terminal/archivos.js';
import terminalNavegar from './terminal/navegar.js';
import vscodeAtajos from './terminal/vscode.js';

export const LECCIONES = [
  terminalNavegar,
  terminalArchivos,
  vscodeAtajos,
  gitPrimerosPasos,
  githubSubir,
  gitRamas,
  htmlEstructura,
  htmlContenido,
  htmlSemantica,
];
