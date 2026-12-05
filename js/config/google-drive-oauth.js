/** Configuração exclusiva DIR-CONSTITUCIONAL. Fase B: conexão bloqueada por padrão. */
import { APP_ID, APP_NAME } from './identity.js';
export const DRIVE_OAUTH_CONFIG = Object.freeze({
  enabled: false,
  clientId: '', // Inserir somente Client ID público dedicado após configuração e homologação.
  folderName: APP_NAME,
  fileName: APP_NAME + '-progresso.json',
  appProperties: Object.freeze({ appId: APP_ID })
});
