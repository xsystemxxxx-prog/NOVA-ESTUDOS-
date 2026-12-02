/* NOVA ESTUDOS v5.0 | JavaScript | Chrome Android bookmarklet | Khan Academy
 * Interface flutuante red/black + tema de página + tutor OpenRouter.
 * Não marca atividades como concluídas nem envia respostas pelo estudante.
 */
(() => {
  'use strict';
  const ID = 'nova-estudos-v5';
  const STYLE = ID + '-page-css';
  const existing = document.getElementById(ID);
  if (existing) { existing.remove(); document.getElementById(STYLE)?.remove(); return; }

  const KEY = 'nova5:';
  const read = (k, d=false) => { try { const v=localStorage.getItem(KEY+k); return v === null ? d : v === '1'; } catch { return d; } };
  const write = (k,v) => { try { localStorage.setItem(KEY+k, v ? '1' : '0'); } catch {} };
  const root = document.createElement('div');
  root.id = ID;
  root.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none';
  const ui = root.attachShadow({mode:'open'});
  ui.innerHTML = `
  <style>
  *{box-sizing:border-box} :host{all:initial}
  button,input,textarea{font:inherit}
  button{cursor:pointer;touch-action:manipulation}
  .launcher{pointer-events:auto;position:fixed;right:12px;top:12px;border:1px solid #ed2938;border-radius:12px;background:#111;color:#fff;padding:11px 14px;font:800 13px system-ui;box-shadow:0 6px 22px #0009}
  .launcher em{color:#ff3445;font-style:normal}
  .panel{pointer-events:auto;position:fixed;right:10px;top:62px;width:min(340px,calc(100vw - 20px));max-height:calc(100dvh - 76px);overflow:auto;background:#101010;color:#f4f4f4;border:1px solid #393939;border-top:3px solid #ed2938;border-radius:15px;box-shadow:0 15px 45px #000c;font:13px system-ui,-apple-system,Arial;overscroll-behavior:contain}
  header{position:sticky;top:0;z-index:3;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px;background:#101010;border-bottom:1px solid #333;touch-action:pan-y}
  .brand{font-size:17px;font-weight:900;letter-spacing:.2px}.brand em{color:#ff3445;font-style:normal}.sub{font-size:9px;color:#888;letter-spacing:1.4px;margin-top:3px}
  .actions{display:flex;gap:6px}.actions button,.btn{border:1px solid #414141;border-radius:8px;background:#292929;color:#eee;padding:8px 11px;font-weight:700}
  main{padding:10px;display:grid;gap:9px}.card{padding:11px;border:1px solid #343434;border-radius:11px;background:#191919}
  .heading{color:#ff4c59;font-weight:900;font-size:10px;letter-spacing:1.1px;margin-bottom:7px}
  .toggle{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #303030}
  .toggle:last-child{border:0}.toggle strong{display:block;font-size:12px}.toggle small{display:block;color:#969696;font-size:10px;line-height:1.35;margin-top:3px}
  input[type=checkbox]{width:19px;height:19px;accent-color:#ed2938;flex:none}
  .label{display:block;color:#aaa;font-size:11px;margin:9px 0 5px}
  input[type=password],input[type=text],textarea{width:100%;border:1px solid #454545;border-radius:8px;background:#080808;color:#fff;padding:10px;outline:none;font:12px system-ui}
  textarea{min-height:76px;resize:vertical;line-height:1.45}input:focus,textarea:focus{border-color:#ed2938}
  .buttons{display:flex;gap:7px;margin-top:8px}.buttons>*{flex:1}
  .primary{background:#e52232!important;border-color:#e52232!important;color:white!important}
  button:disabled{opacity:.55}.status{color:#aaa;font-size:11px;line-height:1.45;white-space:pre-wrap;margin-top:8px}
  .answer{background:#090909;border:1px solid #333;border-radius:8px;padding:10px;margin-top:8px;white-space:pre-wrap;overflow-wrap:anywhere;max-height:240px;overflow:auto;font-size:12px;line-height:1.5}
  .hint{font-size:10px;color:#888;line-height:1.45;margin-top:7px}
  footer{text-align:center;border-top:1px solid #333;padding:9px;color:#777;font-size:9px}
  [hidden]{display:none!important}
  </style>
  <style>
    .splash{pointer-events:auto;position:fixed;inset:0;display:grid;place-items:center;background:radial-gradient(ellipse at center,#26060c 0%,#090909 48%,#020202 100%);color:#fff;opacity:1;transition:opacity .65s ease;z-index:20}
    .splash.out{opacity:0;pointer-events:none}
    .splashbox{text-align:center;padding:30px 24px;min-width:min(300px,90vw)}
    .splashlogo{font:900 clamp(27px,8vw,42px) system-ui;letter-spacing:1px}
    .splashlogo em{font-style:normal;color:#ff1838;text-shadow:0 0 8px #ff1838,0 0 24px #ff1838aa}
    .splashsub{font:10px system-ui;letter-spacing:3px;color:#aaa;margin-top:8px}
    .splashline{height:3px;background:#321016;border-radius:9px;margin:25px auto 0;max-width:250px;overflow:hidden}
    .splashline i{display:block;height:100%;width:40%;background:#ff1838;box-shadow:0 0 12px #ff1838;animation:novaLoad 1.15s ease-in-out infinite}
    @keyframes novaLoad{from{transform:translateX(-110%)}to{transform:translateX(360%)}}
  </style>
  <div class="splash" id="splash" aria-label="Carregando NOVA ESTUDOS">
    <div class="splashbox"><div class="splashlogo">NOVA <em>ESTUDOS</em></div><div class="splashsub">RED EDITION · STUDY ENVIRONMENT</div><div class="splashline"><i></i></div></div>
  </div>
  <button class="launcher" id="launch">NOVA <em>ESTUDOS</em> ▾</button>
  <section class="panel" id="panel" role="dialog" aria-label="NOVA ESTUDOS">
    <header id="drag"><div><div class="brand">NOVA <em>ESTUDOS</em></div><div class="sub">AMBIENTE DE ESTUDOS · RED EDITION</div></div><div class="actions"><button id="min" aria-label="Minimizar">—</button><button id="close" aria-label="Fechar">×</button></div></header>
    <main>
      <section class="card"><div class="heading">PERSONALIZAÇÃO</div>
        <label class="toggle"><span><strong>Tema vermelho e preto</strong><small>Tema escuro com detalhes vermelhos e glow</small></span><input id="theme" type="checkbox"></label>
        <label class="toggle"><span><strong>Modo foco</strong><small>Oculta barras laterais e distrações</small></span><input id="focus" type="checkbox"></label>
        <label class="toggle"><span><strong>Ocultar vídeos</strong><small>Esconde players sem registrar conclusão</small></span><input id="videos" type="checkbox"></label>
      </section>
      <section class="card"><div class="heading">TUTOR IA · OPENROUTER</div>
        <label class="label" for="api">Chave API (somente nesta aba)</label><input id="api" type="password" placeholder="sk-or-v1-..." autocomplete="off">
        <label class="label" for="model">Modelo</label><input id="model" type="text" value="openrouter/free" spellcheck="false">
        <label class="toggle"><span><strong>Detectar questão automaticamente</strong><small>Preenche o enunciado ao mudar de atividade</small></span><input id="detect" type="checkbox"></label>
        <label class="toggle"><span><strong>Explicar ao detectar</strong><small>Consulta o tutor quando uma nova questão aparece</small></span><input id="auto" type="checkbox"></label>
        <textarea id="question" placeholder="O enunciado detectado aparece aqui. Você também pode selecionar o texto na página."></textarea>
        <div class="buttons"><button class="btn" id="capture">Capturar</button><button class="btn primary" id="explain">Explicar questão</button></div>
        <div class="status" id="status">Painel pronto. Insira uma chave OpenRouter para ativar o tutor.</div><div class="answer" id="answer" hidden></div>
        <div class="hint">A chave permanece apenas na memória da página. Não a publique no GitHub. O tutor explica e sugere respostas; não seleciona nem envia respostas automaticamente.</div>
      </section>
      <section class="card"><div class="heading">ATALHOS DE PÁGINA</div><div class="buttons"><button class="btn" id="next">Próxima etapa</button><button class="btn" id="top">Ir ao topo</button></div><div class="buttons"><button class="btn" id="hide">Ocultar vídeos</button><button class="btn" id="show">Mostrar vídeos</button></div><div class="hint">“Próxima etapa” aciona somente um botão de continuação visível da própria página.</div></section>
    </main><footer>NOVA ESTUDOS · v5.0 · RED EDITION</footer>
  </section>`;
  document.documentElement.appendChild(root);
  const $ = id => ui.getElementById(id);
  const pageCss = document.createElement('style');
  pageCss.id = STYLE;
  pageCss.textContent = `
    html.nova4-theme body *:not(img):not(video):not(canvas):not(svg):not(path):not(#nova-estudos-v5):not(#nova-estudos-v5 *){
      color:#eee!important;border-color:#292929!important;background-color:transparent!important
    }
    html.nova4-theme button:not(#nova-estudos-v5 button),html.nova4-theme [role=button]{background:#171717!important;color:#fff!important}
    html.nova4-theme,html.nova4-theme body,html.nova4-theme #root,html.nova4-theme #__next,html.nova4-theme [data-testid],html.nova4-theme main,html.nova4-theme section,html.nova4-theme article,html.nova4-theme [role=main],html.nova4-theme [role=region]{background-color:#090909!important;color:#f4f4f4!important;color-scheme:dark!important;border-color:#292929!important}
    html.nova4-theme header:not(#nova-estudos-v5 header),html.nova4-theme nav,html.nova4-theme [role=navigation],html.nova4-theme [role=banner],html.nova4-theme aside,html.nova4-theme footer{background:#101010!important;color:#eee!important;border-color:#292929!important}
    html.nova4-theme a{color:#ff4657!important}
    html.nova4-theme button:not(#nova-estudos-v5 button),html.nova4-theme [role=button]{border-color:#8d1725!important}
    html.nova4-theme button:not(#nova-estudos-v5 button):hover,html.nova4-theme [role=button]:hover{box-shadow:0 0 9px #ff102f99!important}
    html.nova4-theme input:not(#nova-estudos-v5 input),html.nova4-theme textarea,html.nova4-theme select{background:#101010!important;color:#fff!important;border-color:#63303a!important}
    html.nova4-theme [role=progressbar]{background:#292929!important;box-shadow:0 0 8px #ff183855!important}
    html.nova4-theme [role=progressbar] [style*=background],html.nova4-theme [role=progressbar]>div{background:#ff1838!important;box-shadow:0 0 10px #ff1838!important}
    html.nova4-theme [class*=progress] [class*=bar],html.nova4-theme [class*=Progress] [class*=bar]{background:#ff1838!important;box-shadow:0 0 9px #ff183899!important}
    html.nova4-theme [class*=card],html.nova4-theme [class*=Card],html.nova4-theme [class*=panel],html.nova4-theme [class*=Panel]{border-color:#292929!important}
    html.nova4-theme [class*=selected],html.nova4-theme [aria-current=true]{outline-color:#ff1838!important}
    html.nova4-theme button:not(#nova-estudos-v5 button),html.nova4-theme a,html.nova4-theme [role=button]{transition:background-color .2s ease,border-color .2s ease,box-shadow .2s ease!important}
    html.nova4-theme button:not(#nova-estudos-v5 button):focus-visible,html.nova4-theme a:focus-visible,html.nova4-theme [role=button]:focus-visible{outline:2px solid #ff1838!important;outline-offset:2px!important;box-shadow:0 0 12px #ff183899!important}
    html.nova4-focus aside,html.nova4-focus [role=complementary]{display:none!important}
    html.nova4-videos video,html.nova4-videos iframe[src*=youtube],html.nova4-videos iframe[src*=vimeo]{visibility:hidden!important;max-height:0!important;min-height:0!important;pointer-events:none!important}
    @keyframes novaRedPulse{0%,100%{box-shadow:0 0 3px #ff183855,0 0 8px #ff183822}50%{box-shadow:0 0 8px #ff1838bb,0 0 20px #ff183866}}
    html.nova4-theme [aria-current=true],html.nova4-theme [aria-pressed=true]{border-color:#ff1838!important;animation:novaRedPulse 2.2s ease-in-out infinite}
    @media(prefers-reduced-motion:reduce){html.nova4-theme *,html.nova4-theme *::before,html.nova4-theme *::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
  `;
  document.head.appendChild(pageCss);
  requestAnimationFrame(() => setTimeout(() => { const splash=$('splash'); if(splash){splash.classList.add('out');setTimeout(()=>splash.remove(),700);} },1050));
  const classMap={theme:'nova4-theme',focus:'nova4-focus',videos:'nova4-videos'};
  Object.entries(classMap).forEach(([id,cls])=>{$(id).checked=read(id,id==='theme');document.documentElement.classList.toggle(cls,$(id).checked);$(id).addEventListener('change',()=>{write(id,$(id).checked);document.documentElement.classList.toggle(cls,$(id).checked);});});
  $('detect').checked=read('detect',true);$('auto').checked=read('auto',false);
  $('detect').addEventListener('change',()=>write('detect',$('detect').checked));$('auto').addEventListener('change',()=>write('auto',$('auto').checked));
  const panel=$('panel'),launch=$('launch');
  const collapse=()=>{panel.hidden=true;launch.hidden=false;};const expand=()=>{panel.hidden=false;launch.hidden=true;};
  $('min').onclick=collapse;$('close').onclick=collapse;launch.onclick=expand;
  let drag=null;
  $('drag').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const r=panel.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,left:r.left,top:r.top};$('drag').setPointerCapture(e.pointerId);});
  $('drag').addEventListener('pointermove',e=>{if(!drag)return;const left=Math.max(4,Math.min(innerWidth-panel.offsetWidth-4,drag.left+e.clientX-drag.x));const top=Math.max(4,Math.min(innerHeight-90,drag.top+e.clientY-drag.y));panel.style.left=left+'px';panel.style.right='auto';panel.style.top=top+'px';launch.style.left=left+'px';launch.style.right='auto';});
  ['pointerup','pointercancel'].forEach(ev=>$('drag').addEventListener(ev,()=>drag=null));
  const status=m=>{$('status').textContent=m;};
  function extractQuestion(){
    const selection=String(window.getSelection?.()||'').trim();if(selection.length>8)return selection.slice(0,6000);
    const selectors=['.perseus-renderer','[data-testid*=question]','[data-testid*=exercise]','main [role=main]','main'];const found=[];
    for(const sel of selectors)document.querySelectorAll(sel).forEach(el=>{const t=(el.innerText||'').trim();if(t.length>25&&t.length<6000&&!found.includes(t))found.push(t);});
    found.sort((a,b)=>a.length-b.length);return(found[0]||'').slice(0,6000);
  }
  async function explain(){
    const key=$('api').value.trim(),question=$('question').value.trim()||extractQuestion();
    if(!question){status('Não encontrei o enunciado. Selecione o texto e toque em Capturar.');return;}
    $('question').value=question;if(!key){status('Questão capturada. Insira sua chave OpenRouter.');return;}
    $('explain').disabled=true;$('answer').hidden=false;$('answer').textContent='Analisando…';status('Tutor NOVA processando.');
    try{
      const res=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','HTTP-Referer':location.origin,'X-Title':'NOVA ESTUDOS'},body:JSON.stringify({model:$('model').value.trim()||'openrouter/free',temperature:.2,messages:[{role:'system',content:'Você é o tutor NOVA ESTUDOS. Responda em português brasileiro. Resolva o enunciado com raciocínio claro, mostre os passos e termine com a resposta sugerida. Em múltipla escolha, identifique a alternativa e justifique. Se faltar informação na captura, explique exatamente o que falta. Não invente dados.'},{role:'user',content:question}]})});
      const data=await res.json();if(!res.ok)throw Error(data?.error?.message||('HTTP '+res.status));const answer=data?.choices?.[0]?.message?.content;if(!answer)throw Error('O modelo não retornou conteúdo.');$('answer').textContent=answer;status('Explicação pronta.');
    }catch(err){$('answer').textContent='';status('Falha no tutor: '+(err?.message||String(err)));}finally{$('explain').disabled=false;}
  }
  $('capture').onclick=()=>{const q=extractQuestion();$('question').value=q;status(q?'Enunciado capturado. Toque em Explicar questão.':'Nenhum enunciado detectado. Selecione o texto na página.');};
  $('explain').onclick=explain;$('top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
  $('next').onclick=()=>{const btns=[...document.querySelectorAll('button,a,[role=button]')].filter(el=>{const t=((el.innerText||'')+' '+(el.getAttribute('aria-label')||'')).trim();return el.getClientRects().length&&/próxima|continuar|avançar|next|vamos lá/i.test(t);});if(btns.length)btns[0].click();else status('Nenhum botão de continuação visível foi encontrado.');};
  $('hide').onclick=()=>{document.documentElement.classList.add('nova4-videos');$('videos').checked=true;write('videos',true);};
  $('show').onclick=()=>{document.documentElement.classList.remove('nova4-videos');$('videos').checked=false;write('videos',false);};
  let previous='',timer=0;
  const inspect=()=>{if(!$('detect').checked)return;const q=extractQuestion();if(!q||q.length<25||q===previous)return;previous=q;$('question').value=q;status('Nova questão detectada.');if($('auto').checked)explain();};
  const observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(inspect,700);});observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  window.addEventListener('pagehide',()=>{observer.disconnect();clearTimeout(timer);},{once:true});
  inspect();
})();