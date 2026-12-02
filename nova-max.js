/* NOVA MAX 3.1 — automatic exercise reader
 * User supplies the question manually. No Khan page scraping, DOM inspection,
 * answer selection, submission, or assessment completion.
 */
(() => {
 'use strict';
 const id='nova-max-root', cssId='nova-max-page-css';
 document.getElementById('nova-estudos-v5')?.remove();
 document.getElementById(id)?.remove();
 document.getElementById(cssId)?.remove();
 const root=document.createElement('div');root.id=id;
 root.style.cssText='all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none';
 const ui=root.attachShadow({mode:'open'});
 ui.innerHTML=`
 <style>
 *{box-sizing:border-box}button,input,textarea{font:inherit}button{cursor:pointer}
 .splash{position:fixed;inset:0;display:grid;place-items:center;background:radial-gradient(ellipse,#26060d,#050505 68%);color:#fff;z-index:5;pointer-events:auto;transition:opacity .4s}
 .splash.out{opacity:0;pointer-events:none}.logo{font:950 38px system-ui;text-align:center;letter-spacing:2px}.logo b{color:#ff2445;text-shadow:0 0 18px #ff2445}
 .sub{text-align:center;color:#999;font:9px system-ui;letter-spacing:3px;margin-top:7px}.bar{height:3px;width:170px;background:#351018;margin:22px auto;overflow:hidden}.bar i{display:block;width:45%;height:100%;background:#ff2445;animation:load 1s infinite}
 @keyframes load{to{transform:translateX(400%)}}
 .launcher{pointer-events:auto;position:fixed;right:10px;top:10px;background:#080808;color:#fff;border:1px solid #ff2445;border-radius:10px;padding:9px 11px;font:900 12px system-ui;box-shadow:0 0 15px #ff244566}
 .launcher b,.brand b{color:#ff2445}.panel{pointer-events:auto;position:fixed;right:8px;top:54px;width:min(310px,calc(100vw - 16px));max-height:calc(100dvh - 64px);overflow:auto;background:#090909;color:#f5f5f5;border:1px solid #44202a;border-top:3px solid #ff2445;border-radius:13px;box-shadow:0 12px 38px #000d;font:12px system-ui}
 header{display:flex;justify-content:space-between;align-items:center;padding:10px 11px;border-bottom:1px solid #292929;background:#090909;position:sticky;top:0}
 .brand{font-weight:950;font-size:17px}.subhead{font-size:8px;color:#888;letter-spacing:2px;margin-top:2px}.mini{background:#222;color:#eee;border:1px solid #444;border-radius:7px;padding:5px 9px}
 main{padding:10px;display:grid;gap:9px}.state{border:1px solid #292929;border-radius:9px;padding:9px;background:#111;line-height:1.4;color:#aaa;font-size:11px}
 textarea,input{width:100%;padding:9px;border-radius:7px;border:1px solid #444;background:#050505;color:#fff;font-size:11px}
 textarea{min-height:105px;resize:vertical;line-height:1.45}
 .primary{width:100%;border:1px solid #ff2445;background:#e91e3d;color:#fff;border-radius:9px;padding:12px 8px;font-size:12px;font-weight:900;box-shadow:0 0 13px #ff244533}
 .primary:disabled{opacity:.6;cursor:wait}
 details{border:1px solid #292929;border-radius:9px;padding:9px;background:#101010}
 summary{color:#ff5368;font-weight:850;font-size:10px;letter-spacing:1px;cursor:pointer}
 label{display:block;color:#aaa;font-size:10px;margin:9px 0 4px}
 .result{border:1px solid #333;border-radius:9px;padding:10px;background:#050505;color:#eee;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5;font-size:11px;max-height:36vh;overflow:auto}
 .foot{text-align:center;color:#666;font-size:8px;padding:8px;border-top:1px solid #292929}
 [hidden]{display:none!important}
 </style>
 <div class="splash" id="splash"><div><div class="logo">NOVA <b>MAX</b></div><div class="sub">STUDY COMPANION · RED EDITION</div><div class="bar"><i></i></div></div></div>
 <button class="launcher" id="launcher">NOVA <b>MAX</b></button>
 <section class="panel" id="panel">
  <header><div><div class="brand">NOVA <b>MAX</b></div><div class="subhead">MATHEMATICS STUDY COMPANION</div></div><button class="mini" id="min">—</button></header>
  <main>
   <div class="state" id="status">Pronto. Insira uma questão para receber uma resolução explicada e conferida.</div>
   <textarea id="question" placeholder="Digite sua questão ou cole o enunciado que você tem autorização para usar…"></textarea>
   <button class="primary" id="auto">INICIAR LEITURA AUTOMÁTICA</button>
   <button class="primary" id="solve">RESOLVER E CONFERIR</button>
   <div class="result" id="result" hidden></div>
   <details><summary>CONFIGURAÇÕES DA IA</summary>
    <label>Chave OpenRouter (somente nesta aba)</label><input id="key" type="password" placeholder="sk-or-v1-..." autocomplete="off">
    <label>Modelo</label><input id="model" value="openrouter/free">
   </details>
  </main>
  <div class="foot">NOVA MAX 3.1 · BLACK / RED · STUDY MODE</div>
 </section>`;
 document.documentElement.appendChild(root);
 const $=x=>ui.getElementById(x),panel=$('panel'),launcher=$('launcher');
 setTimeout(()=>{$('splash').classList.add('out');setTimeout(()=>$('splash').remove(),450)},650);
 $('min').onclick=()=>{panel.hidden=true;launcher.hidden=false};
 launcher.onclick=()=>{panel.hidden=false;launcher.hidden=true};launcher.hidden=true;
 const status=t=>$('status').textContent=t;
 let running=false, observer=null, lastRead='', aborter=null, scanTimer=0;
 function readExercise(){
  const selectors=['.perseus-renderer','[data-testid*=question]','[data-testid*=exercise]'];
  for(const selector of selectors){
   const nodes=[...document.querySelectorAll(selector)];
   const texts=nodes.map(n=>(n.innerText||'').trim()).filter(t=>t.length>35&&t.length<6500);
   if(texts.length){texts.sort((a,b)=>b.length-a.length);return texts[0]}
  }
  return '';
 }
 function scan(){if(!running)return;const q=readExercise();if(!q||q===lastRead)return;lastRead=q;$('question').value=q;status('Questão lida automaticamente. Preparando a explicação…');$('solve').click()}
 $('auto').onclick=()=>{
  if(running){running=false;observer?.disconnect();clearTimeout(scanTimer);aborter?.abort();$('auto').textContent='INICIAR LEITURA AUTOMÁTICA';status('Leitura automática cancelada.');return}
  running=true;lastRead='';$('auto').textContent='CANCELAR AUTOMAÇÃO';status('Lendo a área de exercício desta página…');scan();
  observer=new MutationObserver(()=>{clearTimeout(scanTimer);scanTimer=setTimeout(scan,700)});
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
 };
 $('solve').onclick=async()=>{
  const question=$('question').value.trim(),key=$('key').value.trim(),model=$('model').value.trim()||'openrouter/free';
  if(!question){status('Digite ou cole uma questão primeiro.');return}
  if(!key){status('Abra Configurações da IA e informe sua chave OpenRouter.');return}
  $('solve').disabled=true;$('result').hidden=false;$('result').textContent='Resolvendo e verificando…';
  status('A IA está analisando a questão.');
  try{
   aborter=new AbortController();const controller=aborter,timeout=setTimeout(()=>controller.abort(),25000);
   const response=await fetch('https://openrouter.ai/api/v1/chat/completions',{
    method:'POST',signal:controller.signal,
    headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','HTTP-Referer':location.origin,'X-Title':'NOVA MAX Study Companion'},
    body:JSON.stringify({model,temperature:0,messages:[
     {role:'system',content:'Você é um tutor de matemática cuidadoso. Responda em português. Identifique os dados e o que se pede, resolva passo a passo de forma concisa, confira o resultado por substituição ou método independente quando possível. Se houver alternativas fornecidas pelo estudante, explique qual corresponde ao resultado, sem interagir com plataformas. Indique incertezas, ambiguidades e dados ausentes. Nunca alegue 100% de certeza.'},
     {role:'user',content:question}
    ]})
   }).finally(()=>clearTimeout(timeout));
   const data=await response.json();if(!response.ok)throw Error(data?.error?.message||'HTTP '+response.status);
   const answer=data?.choices?.[0]?.message?.content;if(!answer)throw Error('A IA retornou uma resposta vazia.');
   $('result').textContent=answer;status('Resolução pronta. Confira o raciocínio antes de usar.');
  }catch(e){$('result').textContent='';status(e.name==='AbortError'?'Tempo limite de 25 segundos excedido.':'Erro: '+e.message)}
  finally{$('solve').disabled=false}
 };
})();