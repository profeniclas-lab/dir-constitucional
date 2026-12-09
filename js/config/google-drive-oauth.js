/** OAuth Web público compartilhado entre os aplicativos de estudo; backups separados por identidade. */
import { APP_ID, APP_NAME } from './identity.js';
export const DRIVE_OAUTH_CONFIG = Object.freeze({
  enabled: true,
  clientId: '790773011179-asqekk0d7v06vusutktnp8pvdonl06m4.apps.googleusercontent.com', // Credencial pública existente; nunca inserir segredo ou token.
  folderName: APP_NAME,
  fileName: APP_NAME + '-progresso.json',
  appProperties: Object.freeze({ appId: APP_ID })
});
