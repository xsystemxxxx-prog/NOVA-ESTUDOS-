(function(){const N=window.NOVA_ESTUDOS;const host=document.createElement("div");host.id="nova-estudos-host";host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none";document.documentElement.appendChild(host);N.root=host.attachShadow({mode:"open"});N.root.innerHTML=`
<style>
*{box-sizing:border-box}button,input,textarea{font:inherit}.launcher{pointer-events:auto;position:fixed;right:14px;top:42%;width:58px;height:58px;border-radius:50%;border:1px solid #ff244d;background:linear-gradient(145deg,#252529dd,#080809ee);color:#fff;font-weight:900;box-shadow:0 0 20px #ff174477;backdrop-filter:blur(16px);touch-action:none}
.panel{pointer-events:auto;position:fixed;right:12px;top:12%;width:min(330px,calc(100vw - 24px));max-height:76dvh;overflow:auto;background:#0a0a0def;color:#fff;border:1px solid #652033;border-radius:20px;box-shadow:0 15px 50px #000c,0 0 22px #ff174433;backdrop-filter:blur(22px);font:12px system-ui;touch-action:pan-y}
header{padding:13px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #35131d;cursor:move;touch-action:none}.brand{font-size:17px;font-weight:950;letter-spacing:1px}.brand em{color:#ff244d;font-style:normal;text-shadow:0 0 12px #ff1744}.sub{font-size:8px;letter-spacing:2px;color:#999;margin-top:3px}
main{padding:12px;display:grid;gap:9px}.status{padding:9px;border:1px solid #302027;background:#141114;border-radius:10px;color:#c8c1c4;line-height:1.4}
textarea,input{width:100%;background:#111;color:#fff;border:1px solid #49303a;border-radius:9px;padding:10px;font-size:11px}textarea{min-height:100px;resize:vertical}
button.action{border:1px solid #ff244d;border-radius:10px;padding:11px;background:linear-gradient(100deg,#9e102d,#f51e45);color:white;font-weight:850;box-shadow:0 0 14px #ff174433}
button.secondary{background:#171316;border:1px solid #49303a;border-radius:9px;padding:9px;color:#eee}
.output{white-space:pre-wrap;overflow-wrap:anywhere;background:#111;border:1px solid #3b252d;border-radius:10px;padding:10px;line-height:1.5;max-height:30vh;overflow:auto}
.row{display:flex;gap:7px}.row>*{flex:1}details{border:1px solid #302027;border-radius:9px;padding:9px}summary{color:#ff536d;font-weight:800;cursor:pointer}
.close{background:#191619;border:1px solid #44313a;color:#fff;border-radius:8px;padding:6px 10px}
.small{font-size:9px;color:#888;line-height:1.4}.hidden{display:none!important}
</style>
<button class="launcher" id="open" aria-label="Abrir NOVA ESTUDOS"><img alt="" src="https://raw.githubusercontent.com/xsystemxxxx-prog/NOVA-ESTUDOS-/main/assets/nova-estudos-logo.svg" style="width:100%;height:100%;object-fit:contain;border-radius:50%"></button>
<section class="panel" id="panel">
<header id="drag"><div><div style="display:flex;align-items:center;gap:8px"><img alt="" src="https://raw.githubusercontent.com/xsystemxxxx-prog/NOVA-ESTUDOS-/main/assets/nova-estudos-logo.svg" style="width:36px;height:36px;object-fit:contain"><div><div class="brand">NOVA <em>ESTUDOS</em></div><div class="sub">STUDY COMPANION · RED NEON</div></div></div><div class="sub">STUDY COMPANION · RED NEON</div></div><button class="close" id="close">×</button></header>
<main>
<div class="status" id="status">Inicializado. Inicie a leitura da questão visível.</div>
<div class="row"><button class="action" id="read">INICIAR LEITURA</button><button class="secondary" id="stop">PARAR</button></div>
<textarea id="question" placeholder="O enunciado detectado aparecerá aqui. Você também pode colar uma questão."></textarea>
<button class="action" id="solve">EXPLICAR E CONFERIR</button>
<div class="output hidden" id="answer"></div>
<div class="row"><button class="secondary" id="copy">COPIAR EXPLICAÇÃO</button><button class="secondary" id="next">PRÓXIMA ATIVIDADE</button></div>
<details><summary>CONFIGURAÇÕES DE IA (OPCIONAL)</summary>
<p class="small">A chave fica apenas na memória desta aba. Uma chave enviada ao navegador pode ser vista por extensões ou scripts da própria página. Para uso contínuo, prefira um proxy/backend próprio.</p>
<label class="small">Chave OpenRouter</label><input id="key" type="password" autocomplete="off" placeholder="sk-or-v1-...">
<label class="small">Modelo</label><input id="model" value="openrouter/free">
</details>
<div class="small">A ferramenta não altera notas, tentativas ou progresso. Confira a explicação e realize as ações no site.</div>
</main></section>`;
N.$("panel").hidden=true;N.$("open").onclick=()=>{N.$("panel").hidden=false;N.$("open").hidden=true};N.$("close").onclick=()=>{N.$("panel").hidden=true;N.$("open").hidden=false};
N.$("read").onclick=()=>{if(N.readerActive){N.stopReader();N.$("read").textContent="INICIAR LEITURA"}else{N.startReader();N.$("read").textContent="LEITURA ATIVA"}};
N.$("stop").onclick=()=>{N.stopReader();N.$("read").textContent="INICIAR LEITURA"};N.$("solve").onclick=()=>N.solve();N.$("next").onclick=()=>N.nextActivity();
N.$("copy").onclick=()=>{const t=N.$("answer").textContent;if(t)navigator.clipboard?.writeText(t).then(()=>N.toast("Explicação copiada."),()=>N.toast("Não foi possível copiar."))};
N.$("key").addEventListener("input",e=>N.apiKey=e.target.value.trim());N.$("model").addEventListener("input",e=>N.model=e.target.value.trim()||"openrouter/free");
let drag=false,dx=0,dy=0;const panel=N.$("panel"),handle=N.$("drag");
handle.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;drag=true;const r=panel.getBoundingClientRect();dx=e.clientX-r.left;dy=e.clientY-r.top;handle.setPointerCapture(e.pointerId)});
handle.addEventListener("pointermove",e=>{if(!drag)return;const x=Math.max(0,Math.min(innerWidth-panel.offsetWidth,e.clientX-dx));const y=Math.max(0,Math.min(innerHeight-70,e.clientY-dy));panel.style.left=x+"px";panel.style.top=y+"px";panel.style.right="auto"});
handle.addEventListener("pointerup",()=>drag=false);handle.addEventListener("pointercancel",()=>drag=false);
})();