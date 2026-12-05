import test from 'node:test';
import assert from 'node:assert/strict';
import {dashboardLayoutChecks} from '../js/features/dashboard.js';
import {renderRecoveryManager} from '../js/core/recovery-manager.js';
import {createInitialState} from '../js/core/state.js';
import {RECOVERY_KEY} from '../js/config/identity.js';
import {configured,renderDriveBackupPanel} from '../js/core/google-drive-backup.js';

const validDashboardSelectors = new Set(['#pageTitle','#dashboard-pending','#dashboard-reviews','[data-nav="estatisticas"]']);
function mockDashboard(){return {querySelector:s=>validDashboardSelectors.has(s)?{}:null,querySelectorAll:s=>s==='[data-dashboard-summary-card]'?[{},{},{},{}]:[]};}
test('E04: auditoria do dashboard considera navegação global, não requer botão duplicado no conteúdo',()=>{
  const root=mockDashboard();
  const sidebar={querySelector:s=>s==='#sidebar [data-nav="configuracoes"]'?{}:null};
  assert.ok(dashboardLayoutChecks(root,sidebar).ok);
  assert.equal(dashboardLayoutChecks(root,{querySelector:()=>null}).ok,false);
  const broken={...root,querySelector:s=>s.startsWith('[data-backup-export]')?{}:root.querySelector(s)};
  assert.equal(dashboardLayoutChecks(broken,sidebar).ok,false);
});
test('E04: recuperação sem cópia exibe controles desabilitados e não escreve dados',()=>{
  globalThis.window={localStorage:{getItem:k=>{assert.equal(k,RECOVERY_KEY);return null;},setItem:()=>assert.fail('escrita proibida')}};
  try {
    const html=renderRecoveryManager();
    assert.match(html,/Nenhuma cópia anterior pendente/);
    assert.match(html,/data-recovery-export="1" disabled/);
    assert.match(html,/data-recovery-release="1" disabled/);
  } finally {delete globalThis.window;}
});
test('E04: recuperação válida habilita controles; inválida permanece desabilitada',()=>{
  let raw=JSON.stringify(createInitialState());
  globalThis.window={localStorage:{getItem:k=>{assert.equal(k,RECOVERY_KEY);return raw;},setItem:()=>assert.fail('escrita proibida')}};
  try {
    assert.match(renderRecoveryManager(),/data-recovery-export="1" >/);
    assert.match(renderRecoveryManager(),/data-recovery-release="1" >/);
    for(const invalid of ['{',JSON.stringify({...createInitialState(),appId:'pt-estudo'})]){
      raw=invalid;
      const html=renderRecoveryManager();
      assert.match(html,/data-recovery-export="1" disabled/);
      assert.match(html,/data-recovery-release="1" disabled/);
    }
  } finally {delete globalThis.window;}
});
test('E04: configuração de Drive permanece fechada sem Client ID',()=>{
  assert.equal(configured(),false);
  const html=renderDriveBackupPanel();
  for (const control of ['connect','save','restore','disconnect']) assert.match(html,new RegExp('data-drive-'+control+'="1" disabled'));
  assert.match(html,/DIR-CONSTITUCIONAL-progresso\.json/);
});
