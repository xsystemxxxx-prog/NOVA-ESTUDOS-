/* NOVA MAX 2.1 — compact study assistant
 * Detects exercise prompts and generates worked explanations.
 * Does not select/submit answers or complete assessments for the learner.
 */
(() => {
 'use strict';
 const ID='nova-max-root', CSS='nova-max-page-css';
 document.getElementById('nova-estudos-v5')?.remove();
 document.getElementById('nova-estudos-v5-page-css')?.remove();
 document.getElementById(ID)?.remove();
 document.getElementById(CSS)?.remove();
 document.documentElement.classList.remove('nova-max-focus','nova-max-hide-videos');
 const root=document.createElement('div');root.id=ID;
 root.style.cssText='all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none';
 const ui=root.attachShadow({mode:'open'});
 ui.innerHTML=`
 <style>
 *{box-sizing:border-box}button,input{font:inherit}button{cursor:pointer;touch-action:manipulation}
 .splash{position:fixed;inset:0;display:grid;place-items:center;background:radial-gradient(ellipse,#26060d,#050505 68%);color:#fff;z-index:5;pointer-events:auto;transition:opacity .4s}
 .splash.out{opacity:0;pointer-events:none}.logo{font:950 38px system-ui;text-align:center;letter-spacing:2px}.logo b{color:#ff2445;text-shadow:0 0 18px #ff2445}
 .sub{text-align:center;color:#999;font:9px system-ui;letter-spacing:3px;margin-top:7px}.bar{height:3px;width:170px;background:#351018;margin:22px auto;overflow:hidden}.bar i{display:block;width:45%;height:100%;background:#ff2445;animation:load 1s infinite}
 @keyframes load{to{transform:translateX(400%)}}
 .launcher{pointer-events:auto;position:fixed;right:10px;top:10px;background:#080808;color:#fff;border:1px solid #ff2445;border-radius:10px;padding:9px 11px;font:900 12px system-ui;box-shadow:0 0 15px #ff244566}
 .launcher b,.brand b{color:#ff2445}.panel{pointer-events:auto;position:fixed;right:8px;top:54px;width:min(292px,calc(100vw - 16px));max-height:calc(100dvh - 64px);overflow:auto;background:#090909;color:#f5f5f5;border:1px solid #44202a;border-top:3px solid #ff2445;border-radius:13px;box-shadow:0 12px 38px #000d;font:12px system-ui}
 header{display:flex;justify-content:space-between;align-items:center;padding:10px 11px;border-bottom:1px solid #292929;background:#090909;position:sticky;top:0}
 .brand{font-weight:950;font-size:17px}.subhead{font-size:8px;color:#888;letter-spacing:2px;margin-top:2px}
 .mini{background:#222;color:#eee;border:1px solid #444;border-radius:7px;padding:5px 9px}
 main{padding:10px;display:grid;gap:9px}.state{border:1px solid #292929;border-radius:9px;padding:9px;background:#111;line-height:1.4;color:#aaa;font-size:11px}
 .state strong{color:#ff5368}.primary{width:100%;border:1px solid #ff2445;background:#e91e3d;color:#fff;border-radius:9px;padding:12px 8px;font-size:12px;font-weight:900;box-shadow:0 0 13px #ff244533}
 .primary.running{background:#242424;border-color:#666;box-shadow:none}
 details{border:1px solid #292929;border-radius:9px;padding:9px;background:#101010}
 summary{color:#ff5368;font-weight:850;font-size:10px;letter-spacing:1px;cursor:pointer}
 label{display:block;color:#aaa;font-size:10px;margin:9px 0 4px}
 input{width:100%;padding:9px;border-radius:7px;border:1px solid #444;background:#050505;color:#fff;font-size:11px}
 .toggles{display:flex;gap:12px;flex-wrap:wrap;margin-top:9px}.toggles label{display:flex;align-items:center;gap:5px;margin:0}.toggles input{width:auto;accent-color:#ff2445}
 .result{border:1px solid #333;border-radius:9px;padding:10px;background:#050505;color:#eee;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5;font-size:11px;max-height:34vh;overflow:auto}
 .foot{text-align:center;color:#666;font-size:8px;padding:8px;border-top:1px solid #292929}
 [hidden]{display:none!important}
 </style>
 <div class="splash" id="splash"><div><div class="logo">NOVA <b>MAX</b></div><div class="sub">NOVAUTOMATION · RED EDITION</div><div class="bar"><i></i></div></div></div>
 <button class="launcher" id="launcher">NOVA <b>MAX</b></button>
 <section class="panel" id="panel">
  <header><div><div class="brand">NOVA <b>MAX</b></div><div class="subhead">STUDY ASSISTANT</div></div><button class="mini" id="min">—</button></header>
  <main>
   <div class="state" id="status">Pronto para iniciar. Configure a IA em Opções.</div>
   <button class="primary" id="start">INICIAR RESOLUÇÃO AUTOMÁTICA</button>
   <div class="result" id="result" hidden></div>
   <details><summary>OPÇÕES</summary>
    <label>Chave OpenRouter (somente nesta aba)</label><input id="key" type="password" placeholder="sk-or-v1-..." autocomplete="off">
    <label>Modelo de IA</label><input id="model" value="openrouter/free">
    <div class="toggles">
     <label><input id="dark" type="checkbox" checked> Tema preto</label>
     <label><input id="videos" type="checkbox"> Ocultar vídeos</label>
    </div>
   </details>
  </main>
  <div class="foot">NOVA MAX 2.1 · BLACK / RED</div>
 </section>`;
 document.documentElement.appendChild(root);
 const $=id=>ui.getElementById(id),panel=$('panel'),launcher=$('launcher');
 setTimeout(()=>{$('splash').classList.add('out');setTimeout(()=>$('splash').remove(),450)},700);
 $('min').onclick=()=>{panel.hidden=true;launcher.hidden=false};launcher.onclick=()=>{panel.hidden=false;launcher.hidden=true};launcher.hidden=true;
 const page=document.createElement('style');page.id=CSS;
 page.textContent=`
 html.nova-max-dark,html.nova-max-dark body{background:#080808!important;color:#ededed!important}
 html.nova-max-dark body :is(header,nav,main,aside,section,article,[role=navigation],[role=main],[role=complementary]){background-color:#0b0b0b!important;color:#ededed!important;border-color:#292929!important}
 html.nova-max-dark body :is(a){color:#ff5269!important}
 html.nova-max-dark body :is(button,[role=button]){border-color:#63202d!important}
 html.nova-max-hide-videos body :is(video,iframe[src*=youtube],iframe[src*=vimeo],[data-testid*=video]){display:none!important}
 `;
 document.head.appendChild(page);
 $('dark').onchange=() => document.documentElement.classList.toggle('nova-max-dark',$('dark').checked);
 $('videos').onchange=() => document.documentElement.classList.toggle('nova-max-hide-videos',$('videos').checked);
 document.documentElement.classList.add('nova-max-dark');
 let active=false,busy=false,last='',observer=null,timer=0;
 const status=t=>$('status').textContent=t;
 function questionText(){
  const nodes=[...document.querySelectorAll('.perseus-renderer,[data-testid*=question],[data-testid*=exercise]')];
  const candidates=nodes.map(n=>(n.innerText||'').trim()).filter(t=>t.length>35&&t.length<6500);
  candidates.sort((a,b)=>b.length-a.length);
  return candidates[0]||'';
 }
 async function solve(q){
  const key=$('key').value.trim();
  if(!key){status('Adicione sua chave OpenRouter em Opções para usar a IA.');return}
  if(busy)return;busy=true;status('Questão identificada. A IA está preparando a resolução…');
  $('result').hidden=false;$('result').textContent='Resolvendo…';
  try{
   const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
   const response=await fetch('https://openrouter.ai/api/v1/chat/completions',{
    method:'POST',signal:controller.signal,
    headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','HTTP-Referer':location.origin,'X-Title':'NOVA MAX'},
    body:JSON.stringify({model:$('model').value.trim()||'openrouter/free',temperature:0,messages:[
     {role:'system',content:'Você é um tutor de matemática. Resolva em português, com o mínimo de passos necessários, confira o cálculo por substituição ou método alternativo quando possível. Diga claramente se faltam dados ou se a resposta é incerta. Nunca alegue 100% de certeza.'},
     {role:'user',content:q}
    ]})
   }).finally(()=>clearTimeout(timeout));
   const data=await response.json();if(!response.ok)throw Error(data?.error?.message||'HTTP '+response.status);
   const answer=data?.choices?.[0]?.message?.content;if(!answer)throw Error('Resposta vazia da IA');
   $('result').textContent=answer;status('Resolução pronta. Confira e registre sua resposta na atividade.');
  }catch(e){$('result').textContent='';status(e.name==='AbortError'?'A IA demorou mais de 20 segundos.':'Falha na IA: '+e.message)}
  finally{busy=false}
 }
 function inspect(){
  if(!active||busy)return;
  const q=questionText();if(q.length<35||q===last)return;
  last=q;solve(q);
 }
 $('start').onclick=()=>{
  if(active){active=false;observer?.disconnect();$('start').textContent='INICIAR RESOLUÇÃO AUTOMÁTICA';$('start').classList.remove('running');status('Monitoramento pausado.');return}
  active=true;last='';$('start').textContent='PAUSAR RESOLUÇÃO';$('start').classList.add('running');
  status('Monitorando questões nesta página. A resolução aparecerá aqui automaticamente.');
  observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(inspect,650)});
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});inspect();
 };
 window.addEventListener('pagehide',()=>{observer?.disconnect();clearTimeout(timer)},{once:true});
})();