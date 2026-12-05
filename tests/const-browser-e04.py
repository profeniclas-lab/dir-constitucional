"""Homologação E04; apenas HTTP loopback e perfil novo. Nunca executar contra produção."""
import json
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
KEY = "dirConstitucional.v1.state"
REC = KEY + ".preRestoreRecovery"
THEME = "dirConstitucional.ui.theme"
FOREIGN = {"ptEstudo.v1.state":"PT-SENTINELA","infoEstudo.v1.state":"INFO-SENTINELA","admEstudo.v2.state":"ADM-SENTINELA","matRaclogEstudo.v1.state":"MAT-SENTINELA"}

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def run(browser, url, temp):
    ctx = browser.new_context(viewport={"width":1280,"height":900}, accept_downloads=True)
    ctx.route("**/*", lambda route: route.continue_() if route.request.url.startswith(url) else route.abort())
    page = ctx.new_page()
    errors=[]
    page.on("pageerror", lambda error: errors.append(str(error)))
    accept_confirm = [False]
    page.on("dialog", lambda d: d.accept() if d.type=="alert" or accept_confirm[0] else d.dismiss())
    page.goto(url)
    page.evaluate("(values)=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v)}",FOREIGN)
    expect(page.locator("#main h1")).to_be_visible()
    def click(s):page.locator(s).first.click()
    def state():return page.evaluate("(k)=>JSON.parse(localStorage.getItem(k))",KEY)
    def raw():return page.evaluate("(k)=>localStorage.getItem(k)",KEY)
    def nav(route):
        menu=page.locator('[data-action="toggle-sidebar"]')
        if menu.is_visible() and menu.get_attribute("aria-expanded")=="false":menu.click()
        click('#sidebar [data-nav="'+route+'"]')
        expect(page.locator("#main h1").first).to_be_visible()
        if menu.is_visible():expect(menu).to_have_attribute("aria-expanded","false")
    def action(name):click('[data-action="'+name+'"]')
    def foreign_unchanged():
        assert page.evaluate("(keys)=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)]))", list(FOREIGN))==FOREIGN
    def no_overflow():
        dimensions=page.evaluate("""()=>({doc:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,main:document.querySelector('#main').scrollWidth,mainClient:document.querySelector('#main').clientWidth})""")
        assert dimensions['doc']<=dimensions['client']+2, dimensions
        assert dimensions['main']<=dimensions['mainClient']+2, dimensions

    # Percurso de navegação em 3 viewports e 2 temas.
    routes=['dashboard','modulos','banco-questoes','flashcards','revisao','erros','simulados','jornada','estatisticas','configuracoes','sobre']
    for width in (1280,768,390):
        page.set_viewport_size({"width":width,"height":900})
        for theme in ("light","dark"):
            if page.locator("body").evaluate("(el)=>el.classList.contains('dark')")!=(theme=="dark"):click("[data-theme-toggle]")
            for route in routes:
                nav(route);no_overflow()
    page.set_viewport_size({"width":1280,"height":900})
    assert page.evaluate("(k)=>localStorage.getItem(k)",THEME)=="dark"
    page.reload();expect(page.locator("body")).to_have_class(re.compile(r'\bdark\b'))
    foreign_unchanged()
    print("OK — 66 combinações de navegação/viewport/tema e preferência persistente")

    nav("modulos");click('[data-module-id="CONST-01"]')
    action("diagnostic-open");action("diag-flip");click('[data-diag-choice="sei"]')
    assert len(state()["progress"]["diagnostics"]["CONST-01"]["answers"])==1
    action("diagnostic-back");click('[data-lesson-open="CONST-01-001"]')
    action("lesson-toggle-answer");action("lesson-complete");click('[data-lesson-rating="sei"]')
    assert state()["progress"]["lessons"]["CONST-01-001"]["completed"]
    action("lesson-back");action("exercise-open");action("exercise-start")
    ex=state()["progress"]["exercises"]["CONST-01"]
    assert len(ex["ids"])==12 and len(set(ex["ids"]))==12
    click("[data-exercise-choice]");click("[data-exercise-assess]")
    session=state()["progress"]["exercises"]["CONST-01"]
    page.reload();action("exercise-open")
    assert session==state()["progress"]["exercises"]["CONST-01"]
    print("OK — diagnóstico, aula, exercício e retomada")

    nav("banco-questoes")
    click('[data-bank-quick="origem"][data-bank-value="real"]')
    real_count=page.evaluate("async ()=>(await import('./js/data/questions.js')).QUESTIONS.filter(q=>q.tipo==='REAL'||q.origem==='REAL').length")
    if not real_count:expect(page.locator('[data-action="bank-start"]')).to_be_disabled()
    click('[data-bank-quick="origem"][data-bank-value="autoral"]')
    page.locator('[data-bank-filter="moduleId"]').select_option("CONST-02")
    click('[data-bank-quick="situation"][data-bank-value="nao-respondidas"]')
    action("bank-start")
    ses=state()["progress"]["questionBank"]["session"]
    qid=ses["ids"][ses["cursor"]]
    answer=page.evaluate("async id=>(await import('./js/data/questions.js')).QUESTIONS.find(q=>q.id===id).answer",qid)
    click('[data-bank-choice="'+str(1 if answer==0 else 0)+'"]')
    click('[data-bank-assess="desconhecimento"]')
    before=state()["progress"]["questionBank"]["session"]
    page.reload()
    assert state()["progress"]["questionBank"]["session"]==before
    nav("erros");expect(page.locator('[data-review-open="'+qid+'"]').first).to_be_visible()
    click('[data-review-open="'+qid+'"]');click('[data-review-choice="'+str(answer)+'"]');click('[data-review-assess="seguro"]')
    click('[data-review-back]')
    nav("flashcards");page.locator('[data-flash-filter="module"]').select_option("CONST-03")
    click("[data-flash-start]");click("[data-flash-flip]");click('[data-flash-rate="sei"]')
    assert len(state()["progress"]["flashcards"])==1
    print("OK — banco, filtro real/autoral, retomada, erros, revisão e flashcards")

    nav("simulados");page.locator("#sim-count").select_option("20");click("[data-sim-start]")
    sim=state()["progress"]["simulados"]["active"]
    assert len(sim["ids"])==20 and len(set(sim["ids"]))==20
    expect(page.locator('[data-sim-finish]')).to_be_disabled()
    for i in range(20):
        click("[data-sim-choice]")
        if i<19:click('[data-sim-move="1"]')
    click("[data-sim-finish]");expect(page.locator("[data-sim-close]")).to_be_visible()
    assert state()["progress"]["simulados"]["active"]["finishedAt"]
    click("[data-sim-close]")
    print("OK — simulado de 20 questões, finalização e correção")

    nav("configuracoes")
    before=raw()
    click("[data-settings-audit]");expect(page.locator("#settings-audit-result")).to_contain_text("ESTRUTURA: APROVADA")
    click("#f22-final-run");expect(page.locator("#f22-final-result")).to_contain_text("AUTO: APROVADAS (27/27)")
    assert raw()==before
    for control in ["connect","save","restore","disconnect"]:
        expect(page.locator("[data-drive-"+control+"]")).to_be_disabled()
    expect(page.locator("[data-recovery-export]")).to_be_disabled()
    with page.expect_download() as event:click("[data-backup-export]")
    backup=Path(temp)/"backup.json";event.value.save_as(backup)
    exported=json.loads(backup.read_text())
    assert exported["format"]=="dir-constitucional-progress-backup" and exported["state"]["appId"]=="dir-constitucional"
    page.locator("#backup-file-input").set_input_files(backup)
    expect(page.locator("#backup-validation-result")).to_contain_text("Arquivo compatível.")
    wrong=Path(temp)/"pt.json";wrong.write_text(json.dumps({**exported,"format":"pt-estudo-progress-backup"}))
    page.locator("#backup-restore-input").set_input_files(wrong)
    expect(page.locator("#backup-restore-result")).to_contain_text("Restauração bloqueada:")
    assert raw()==before
    page.locator("#backup-restore-input").set_input_files(backup)
    expect(page.locator("#backup-restore-result")).to_contain_text("Cancelado")
    assert raw()==before
    # Alterar apenas o cenário descartável, para comprovar recuperação real.
    nav("modulos");click('[data-module-id="CONST-03"]');action("diagnostic-open");action("diag-flip");click('[data-diag-choice="sei"]')
    nav("configuracoes");previous=raw();accept_confirm[0]=True
    with page.expect_download() as event:page.locator("#backup-restore-input").set_input_files(backup)
    assert event.value.suggested_filename.startswith("dir-constitucional-recuperacao-anterior-")
    expect(page.locator("[data-recovery-export]")).to_be_enabled()
    assert state()==exported["state"]
    assert page.evaluate("(k)=>localStorage.getItem(k)",REC)==previous
    foreign_unchanged()
    # Reinício parcial: só dados sintéticos. Primeiro cancelar, depois confirmar.
    accept_confirm[0]=False
    page.locator("#reset-scope").select_option("modulo")
    page.locator("#reset-module").select_option("CONST-01")
    before=raw()
    click("#reset-execute");expect(page.locator("#reset-result")).to_contain_text("cancelada")
    assert raw()==before
    accept_confirm[0]=True
    with page.expect_navigation():click("#reset-execute")
    assert "CONST-01" not in state()["progress"]["diagnostics"]
    assert "CONST-01-001" not in state()["progress"]["lessons"]
    assert "CONST-01" not in state()["progress"]["exercises"]
    assert state()["progress"]["questionHistory"].get(qid) is not None
    assert page.evaluate("(k)=>localStorage.getItem(k)",REC)==previous
    foreign_unchanged()
    assert not errors,errors
    print("OK — auditoria, download JSON, validação, rejeição externa, cancelamento e recuperação")
    ctx.close()

if __name__=="__main__":
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(QuietHandler,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
    try:
        with TemporaryDirectory() as temp, sync_playwright() as p:
            browser=p.chromium.launch()
            run(browser,f"http://127.0.0.1:{server.server_port}/",temp)
            browser.close()
    finally:
        server.shutdown();server.server_close()
