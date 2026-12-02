/* NOVA MAX / NOVAUTOMATION v1.0
 * Assistente de estudos para Khan Academy.
 * Detecta questões, consulta IA e verifica cálculos quando possível.
 * Não clica em alternativas, não envia respostas e não marca vídeos/atividades como concluídos.
 */
(() => {
  'use strict';
  // Remove versões anteriores para impedir painéis duplicados.
  ['nova-estudos-v5','nova-max-root'].forEach(id => document.getElementById(id)?.remove());
  ['nova-estudos-v5-page-css','nova-max-css'].forEach(id => document.getElementById(id)?.remove());
  const ID = 'nova-max-root';
  if (document.getElementById(ID)) { document.getElementById(ID).remove(); document.getElementById('nova-max-css')?.remove(); return; }
  const root = document.createElement('div'); root.id = ID;
  root.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none';
  const ui = root.attachShadow({mode:'open'});
  ui.innerHTML = `
  <style>
  *{box-sizing:border-box}button,input,textarea{font:inherit}button{cursor:pointer}
  .splash{pointer-events:auto;position:fixed;inset:0;display:grid;place-items:center;background:radial-gradient(ellipse,#25060c,#050505 65%);color:#fff;z-index:9;transition:opacity .5s}
  .splash.out{opacity:0;pointer-events:none}.logo{font:950 clamp(32px,9vw,52px) system-ui;letter-spacing:2px;text-align:center}.logo b{color:#ff1838;text-shadow:0 0 12px #ff1838,0 0 28px #ff1838}
  .tag{text-align:center;color:#aaa;font:10px system-ui;letter-spacing:3px;margin-top:9px}.load{height:3px;width:220px;background:#321018;margin:24px auto;overflow:hidden}.load i{display:block;width:40%;height:100%;background:#ff1838;box-shadow:0 0 12px #ff1838;animation:load 1s infinite}
  @keyframes load{from{transform:translateX(-110%)}to{transform:translateX(360%)}}
  .fab{pointer-events:auto;position:fixed;right:12px;top:12px;background:#090909;color:white;border:1px solid #ff1838;border-radius:12px;padding:11px 14px;font:900 13px system-ui;box-shadow:0 0 16px #ff183866}
  .fab b{color:#ff304c}.panel{pointer-events:auto;position:fixed;right:10px;top:62px;width:min(355px,calc(100vw - 20px));max-height:calc(100dvh - 76px);overflow:auto;background:#090909;color:#f4f4f4;border:1px solid #48202a;border-top:3px solid #ff1838;border-radius:15px;box-shadow:0 15px 45px #000d;font:13px system-ui}
  header{position:sticky;top:0;background:#090909;padding:12px;border-bottom:1px solid #292929;display:flex;justify-content:space-between;align-items:center;z-index:2}
  .head{font-weight:950;font-size:18px}.head b{color:#ff304c}.sub{font-size:9px;color:#888;letter-spacing:2px;margin-top:3px}
  .close{background:#222;color:white;border:1px solid #444;border-radius:7px;padding:6px 10px}
  main{padding:11px;display:grid;gap:10px}.card{background:#121212;border:1px solid #292929;border-radius:11px;padding:11px}
  .cap{font-size:10px;font-weight:900;letter-spacing:1.3px;color:#ff4058;margin-bottom:8px}
  .row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #292929}.row:last-child{border:0}
  .row small{display:block;color:#999;font-size:10px;margin-top:3px;line-height:1.35}
  input[type=checkbox]{accent-color:#ff1838;width:18px;height:18px}
  input[type=password],input[type=text],textarea{width:100%;background:#050505;color:#fff;border:1px solid #444;border-radius:8px;padding:10px;font:12px system-ui}
  textarea{min-height:85px;resize:vertical;margin-top:7px}
  .btn{background:#242424;color:#fff;border:1px solid #494949;border-radius:8px;padding:9px 11px;font-weight:750}
  .hot{background:#e51c37;border-color:#ff304c}.actions{display:flex;gap:7px;margin-top:8px}.actions>*{flex:1}
  .status{font-size:11px;color:#aaa;line-height:1.5;white-space:pre-wrap;margin-top:8px}.result{background:#050505;border:1px solid #333;border-radius:8px;padding:10px;margin-top:8px;white-space:pre-wrap;line-height:1.5;max-height:260px;overflow:auto}
  .note{font-size:10px;color:#888;line-height:1.45;margin-top:7px}footer{text-align:center;color:#666;font-size:9px;padding:9px;border-top:1px solid #292929}
  [hidden]{display:none!important}
  </style>
  <div class="splash" id="splash"><div><div class="logo">NOVA <b>MAX</b></div><div class="tag">NOVAUTOMATION · RED EDITION</div><div class="load"><i></i></div></div></div>
  <button class="fab" id="fab">NOVA <b>MAX</b> ▾</button>
  <section class="panel" id="panel">
   <header><div><div class="head">NOVA <b>MAX</b></div><div class="sub">NOVAUTOMATION SYSTEM</div></div><button class="close" id="min">—</button></header>
   <main>
    <section class="card"><div class="cap">MODO DE ESTUDO</div>
     <label class="row"><span><b>Detecção automática</b><small>Identifica quando uma nova questão aparece</small></span><input id="detect" type="checkbox" checked></label>
     <label class="row"><span><b>Resolver automaticamente com IA</b><small>Consulta o tutor assim que detectar uma questão</small></span><input id="auto" type="checkbox"></label>
     <label class="row"><span><b>Modo foco</b><small>Aplica visual escuro e reduz distrações</small></span><input id="focus" type="checkbox"></label>
     <label class="row"><span><b>Ocultar vídeos</b><small>Oculta players visualmente; não registra conclusão</small></span><input id="hideVideos" type="checkbox"></label>
    </section>
    <section class="card"><div class="cap">CONEXÃO DE INTELIGÊNCIA ARTIFICIAL</div>
     <label class="note">Chave OpenRouter (fica apenas nesta aba)</label><input id="key" type="password" placeholder="sk-or-v1-..." autocomplete="off">
     <label class="note">Modelo</label><input id="model" type="text" value="openrouter/free">
     <textarea id="question" placeholder="A questão detectada aparecerá aqui."></textarea>
     <div class="actions"><button class="btn" id="capture">Capturar</button><button class="btn hot" id="solve">Resolver questão</button></div>
     <div class="status" id="status">Sistema inicializado. Configure sua chave para conectar a IA.</div><div class="result" id="result" hidden></div>
     <div class="note">A IA pode errar. Confira a resolução. O NOVA MAX não seleciona alternativas, não envia respostas e não conclui atividades no seu lugar.</div>
    </section>
    <section class="card"><div class="cap">CONTROLES RÁPIDOS</div><div class="actions"><button class="btn" id="top">Ir ao topo</button><button class="btn" id="restore">Restaurar página</button></div></section>
   </main><footer>NOVA MAX · v2.0 · BLACK / RED</footer>
  </section>`;
  document.documentElement.appendChild(root);
  const $=id=>ui.getElementById(id), panel=$('panel'), fab=$('fab');
  setTimeout(()=>{$('splash').classList.add('out');setTimeout(()=>$('splash').remove(),550)},950);
  const pageStyle=document.createElement('style');pageStyle.id='nova-max-css';
  pageStyle.textContent=`
   html.nova-max-focus body{background:#080808!important;color:#eee!important}
   html.nova-max-focus body :is(aside,[role=complementary]){display:none!important}
   html.nova-max-hide-videos body :is(video,iframe[src*=youtube],iframe[src*=vimeo],[data-testid*=video]){display:none!important}
   html.nova-max-focus body :is(button,[role=button]){border-color:#8b1b2b!important}
   html.nova-max-focus body a{color:#ff4058!important}
   html.nova-max-focus body :is(main,section,article,[role=main]){background-color:#0b0b0b!important;color:#eee!important}
  `;
  document.head.appendChild(pageStyle);
  const collapse=()=>{panel.hidden=true;fab.hidden=false};$('min').onclick=collapse;fab.onclick=()=>{panel.hidden=false;fab.hidden=true};fab.hidden=true;
  $('focus').onchange=()=>document.documentElement.classList.toggle('nova-max-focus',$('focus').checked);
  $('hideVideos').onchange=()=>document.documentElement.classList.toggle('nova-max-hide-videos',$('hideVideos').checked);
  $('restore').onclick=()=>{document.documentElement.classList.remove('nova-max-focus','nova-max-hide-videos');$('focus').checked=false;$('hideVideos').checked=false};
  $('top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
  function getQuestion(){
   const selected=String(getSelection?.()||'').trim();if(selected.length>15)return selected.slice(0,7000);
   const sels=['.perseus-renderer','[data-testid*=question]','[data-testid*=exercise]','main [role=main]','main'];
   const vals=[];for(const s of sels){document.querySelectorAll(s).forEach(e=>{const t=(e.innerText||'').trim();if(t.length>45&&t.length<7000&&!vals.includes(t)&&!/^([A-D]|[1-5])\\s*\\n/.test(t)&&!/(pular vídeo|assistir vídeo|resumo da aula|dica:)/i.test(t))vals.push(t)});if(vals.length)break;}
   const score=t=>(/[?？]/.test(t)?1000:0)+(/\\b(quanto|quantos|qual|calcule|resolva|determine|em uma|se um|se uma)\\b/i.test(t)?500:0)+Math.min(t.length,1500)/10;
   vals.sort((a,b)=>score(b)-score(a));return(vals[0]||'').slice(0,7000);
  }
  const status=t=>$('status').textContent=t;
  const answerCache=new Map();
  async function solve(){
   const q=$('question').value.trim()||getQuestion(),key=$('key').value.trim();if(!q){status('Não encontrei a questão. Selecione o enunciado e toque em Capturar.');return}
   $('question').value=q;if(!key){status('Questão capturada. Adicione sua chave OpenRouter.');return}
   const cacheKey=q.trim().replace(/\\s+/g,' ').slice(0,1800);if(answerCache.has(cacheKey)){$('result').hidden=false;$('result').textContent=answerCache.get(cacheKey);status('Resolução recuperada do cache desta sessão.');return}
   $('solve').disabled=true;$('result').hidden=false;$('result').textContent='Resolvendo…';status('Consultando o tutor NOVA MAX.');
   try{
    const prompt='Resolva a questão em português. Mostre dados, método, cálculo passo a passo e resposta final. Para matemática, confira o resultado por um segundo método ou substituição quando possível. Se houver alternativas, explique qual parece correta e por quê. Informe incertezas e dados ausentes; nunca invente. Não afirme certeza absoluta.';
    const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),25000);
    const response=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',signal:controller.signal,headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','HTTP-Referer':location.origin,'X-Title':'NOVA MAX'},body:JSON.stringify({model:$('model').value.trim()||'openrouter/free',temperature:.1,messages:[{role:'system',content:prompt},{role:'user',content:q}]})}).finally(()=>clearTimeout(timeout));
    const data=await response.json();if(!response.ok)throw Error(data?.error?.message||'HTTP '+response.status);
    const answer=data?.choices?.[0]?.message?.content;if(!answer)throw Error('Resposta vazia da IA');answerCache.set(cacheKey,answer);$('result').textContent=answer;status('Resolução pronta. Revise antes de responder na plataforma.');
   }catch(e){$('result').textContent='';status(e.name==='AbortError'?'A IA excedeu 25 segundos. Tente novamente ou escolha outro modelo.':'Erro: '+(e.message||String(e)))}finally{$('solve').disabled=false}
  }
  $('capture').onclick=()=>{const q=getQuestion();$('question').value=q;status(q?'Questão capturada.':'Não encontrei texto; selecione o enunciado na página.')};
  $('solve').onclick=solve;
  let previous='',timer=0,solvingSignature='';
  const inspect=()=>{if(!$('detect').checked)return;const q=getQuestion();if(q.length<30||q===previous)return;previous=q;$('question').value=q;status('Nova questão detectada.');if($('auto').checked&&q!==solvingSignature){solvingSignature=q;solve()}};
  const observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(inspect,800)});observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  window.addEventListener('pagehide',()=>{observer.disconnect();clearTimeout(timer)},{once:true});
  inspect();
})();