// NOVA ESTUDOS v2.0 — bookmarklet UI / Chrome Android / Khan Academy
(() => {
  const ID = "nova-estudos-root";
  document.getElementById(ID)?.remove();
  document.getElementById("nova-estudos-theme")?.remove();

  const store = {
    get(k, d=false) { try { const v=localStorage.getItem("nova:"+k); return v===null?d:v==="1"; } catch { return d; } },
    set(k,v) { try { localStorage.setItem("nova:"+k,v?"1":"0"); } catch {} }
  };
  const root = document.createElement("div");
  root.id = ID;
  root.style.cssText = "all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none";
  const shadow = root.attachShadow({mode:"open"});
  shadow.innerHTML = `
  <style>
    *{box-sizing:border-box}
    .launcher{pointer-events:auto;position:fixed;top:10px;right:10px;z-index:2;background:#101010;color:#fff;border:1px solid #d51e2a;border-radius:10px;padding:9px 13px;font:800 14px Arial;box-shadow:0 4px 18px #0008}
    .launcher b{color:#ef2633}
    .panel{pointer-events:auto;position:fixed;top:54px;right:10px;width:min(290px,calc(100vw - 20px));max-height:calc(100dvh - 68px);overflow:auto;background:#101010;color:#eee;border:1px solid #444;border-top:3px solid #e51f2b;border-radius:12px;box-shadow:0 12px 35px #000b;font:13px Arial}
    header{position:sticky;top:0;background:#101010;padding:10px 12px;border-bottom:1px solid #333;display:flex;justify-content:space-between;align-items:center;z-index:1}
    .brand{font-weight:900;font-size:16px}.brand span{color:#ef2633}.ver{font-size:9px;color:#999;letter-spacing:1px;margin-top:3px}
    button{font:700 12px Arial;border:1px solid #444;border-radius:7px;padding:8px 10px;background:#292929;color:#eee}
    button.primary{background:#df1f2c;border-color:#df1f2c;color:#fff}
    main{padding:10px;display:grid;gap:9px}
    .section{border:1px solid #333;border-radius:9px;padding:9px;background:#191919}
    .heading{font-size:10px;font-weight:900;color:#f04a53;letter-spacing:1px;margin-bottom:7px}
    .toggle{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid #2b2b2b}
    .toggle:last-child{border:0}.toggle small{display:block;color:#999;font-size:10px;margin-top:2px}
    input[type=checkbox]{accent-color:#e51f2b;width:18px;height:18px}
    input[type=password],input[type=text],textarea{width:100%;border:1px solid #444;border-radius:7px;padding:9px;background:#080808;color:#fff;font:12px Arial}
    textarea{min-height:72px;resize:vertical}
    .row{display:flex;gap:7px}.row>*{flex:1}
    #status{font-size:11px;color:#aaa;line-height:1.4;white-space:pre-wrap}
    #answer{font-size:12px;line-height:1.45;white-space:pre-wrap;max-height:190px;overflow:auto;margin-top:7px}
    footer{text-align:center;color:#777;font-size:9px;padding:8px;border-top:1px solid #333}
    [hidden]{display:none!important}
  </style>
  <button class="launcher" id="launcher">NOVA <b>ESTUDOS</b> ▾</button>
  <section class="panel" id="panel" role="dialog" aria-label="NOVA ESTUDOS">
    <header><div><div class="brand">NOVA <span>ESTUDOS</span></div><div class="ver">ACADEMY CONTROL · RED/BLACK · 2.0</div></div><button id="min">—</button></header>
    <main>
      <div class="section"><div class="heading">PERSONALIZAÇÃO</div>
        <div class="toggle"><div>Tema vermelho/preto<small>Aplica cores na página Khan Academy</small></div><input id="theme" type="checkbox"></div>
        <div class="toggle"><div>Modo foco<small>Reduz distrações visuais</small></div><input id="focus" type="checkbox"></div>
        <div class="toggle"><div>Ocultar vídeos<small>Esconde players; não registra como assistidos</small></div><input id="hidevideo" type="checkbox"></div>
      </div>
      <div class="section"><div class="heading">TUTOR AUTOMÁTICO</div>
        <label style="display:block;color:#aaa;font-size:11px;margin-bottom:5px">OpenRouter API Key</label>
        <input id="api" type="password" placeholder="sk-or-v1-..." autocomplete="off">
        <label style="display:block;color:#aaa;font-size:11px;margin:8px 0 5px">Modelo</label>
        <input id="model" type="text" value="openrouter/free">
        <div class="toggle"><div>Detectar questão automaticamente<small>Observa a questão visível e prepara o tutor</small></div><input id="autodetect" type="checkbox"></div>
        <textarea id="question" placeholder="Questão detectada ou texto selecionado..."></textarea>
        <div class="row" style="margin-top:7px"><button id="capture">Capturar</button><button class="primary" id="solve">Explicar</button></div>
        <div id="status" style="margin-top:8px">Painel pronto.</div><div id="answer"></div>
      </div>
      <div class="section"><div class="heading">ATALHOS</div>
        <div class="row"><button id="next">Próxima etapa</button><button id="top">Topo da página</button></div>
        <div style="font-size:10px;color:#999;line-height:1.4;margin-top:7px">Próxima etapa aciona um botão de continuação encontrado na página. Não envia respostas nem falsifica conclusão.</div>
      </div>
    </main>
    <footer>NOVA ESTUDOS · v2.0 · menu recolhível</footer>
  </section>`;
  document.documentElement.appendChild(root);
  const $=id=>shadow.getElementById(id);
  const pageStyle=document.createElement("style"); pageStyle.id="nova-estudos-theme";
  pageStyle.textContent=`
    html.nova-red body{background:#101010!important;color:#eee!important}
    html.nova-red header,html.nova-red nav,html.nova-red [role=navigation]{background:#111!important;color:#eee!important}
    html.nova-red a{color:#ff555e!important}
    html.nova-red button:not(#nova-estudos-root button){border-color:#a71924!important}
    html.nova-red [role=progressbar]>div{background:#e51f2b!important}
    html.nova-focus aside,html.nova-focus [role=complementary]{display:none!important}
    html.nova-hide-video video,html.nova-hide-video iframe[src*="youtube"],html.nova-hide-video iframe[src*="vimeo"]{visibility:hidden!important;max-height:0!important}
  `;
  document.head.appendChild(pageStyle);
  const setClass=(name,on)=>document.documentElement.classList.toggle(name,on);
  ["theme","focus","hidevideo","autodetect"].forEach(k=>{ $(k).checked=store.get(k); });
  setClass("nova-red",$("theme").checked);setClass("nova-focus",$("focus").checked);setClass("nova-hide-video",$("hidevideo").checked);
  ["theme","focus","hidevideo"].forEach(k=>$(k).addEventListener("change",()=>{store.set(k,$(k).checked);setClass(k==="theme"?"nova-red":k==="focus"?"nova-focus":"nova-hide-video",$(k).checked)}));
  $("autodetect").addEventListener("change",()=>store.set("autodetect",$("autodetect").checked));
  const close=()=>{$("panel").hidden=true;$("launcher").textContent="NOVA ESTUDOS ▴"};
  const open=()=>{$("panel").hidden=false;$("launcher").innerHTML='NOVA <b>ESTUDOS</b> ▾'};
  $("min").onclick=close;$("launcher").onclick=()=> $("panel").hidden?open():close();
  const getQuestion=()=>{
    const sel=String(window.getSelection?.()||"").trim();
    if(sel)return sel.slice(0,7000);
    const candidates=[...document.querySelectorAll("main,[role=main],.perseus-renderer,[data-testid]")];
    const texts=candidates.map(e=>(e.innerText||"").trim()).filter(t=>t.length>25&&t.length<7000);
    return (texts.sort((a,b)=>a.length-b.length)[0]||"").slice(0,7000);
  };
  $("capture").onclick=()=>{const q=getQuestion();$("question").value=q;$("status").textContent=q?"Questão capturada. Confira o enunciado.":"Não encontrei uma questão. Selecione o texto e tente novamente.";};
  $("solve").onclick=async()=>{
    const key=$("api").value.trim(),q=$("question").value.trim();
    if(!key){$("status").textContent="Insira sua chave OpenRouter.";return}
    if(!q){$("question").value=getQuestion();$("status").textContent="Questão capturada. Toque em Explicar novamente.";return}
    $("solve").disabled=true;$("status").textContent="Analisando questão...";$("answer").textContent="";
    try{
      const r=await fetch("https://openrouter.ai/api/v1/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json","HTTP-Referer":location.origin,"X-Title":"NOVA ESTUDOS"},body:JSON.stringify({model:$("model").value.trim()||"openrouter/free",temperature:.2,messages:[{role:"system",content:"Você é o tutor NOVA ESTUDOS. Responda em português brasileiro. Identifique o enunciado, explique o raciocínio e demonstre cálculos. Dê uma resposta sugerida com justificativa para o estudante conferir. Ignore menus e textos irrelevantes. Se faltar informação, diga o que falta."},{role:"user",content:q}]})});
      const d=await r.json();if(!r.ok)throw Error(d.error?.message||"HTTP "+r.status);
      $("answer").textContent=d.choices?.[0]?.message?.content||"Sem resposta do modelo.";$("status").textContent="Explicação pronta.";
    }catch(e){$("status").textContent="Falha: "+e.message}finally{$("solve").disabled=false}
  };
  $("next").onclick=()=>{
    const els=[...document.querySelectorAll("button,a,[role=button]")];
    const b=els.find(e=>/próxima|continuar|avançar|next/i.test((e.innerText||e.getAttribute("aria-label")||"").trim())&&e.offsetParent!==null);
    if(b)b.click();else $("status").textContent="Não encontrei um botão de próxima etapa nesta tela.";
  };
  $("top").onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
  if($("autodetect").checked){
    let last="";
    const observer=new MutationObserver(()=>{
      const q=getQuestion();
      if(q&&q!==last){last=q;$("question").value=q;$("status").textContent="Nova questão detectada. Toque em Explicar para receber a resolução.";}
    });
    observer.observe(document.body,{subtree:true,childList:true,characterData:true});
    root.addEventListener("DOMNodeRemoved",()=>observer.disconnect(),{once:true});
  }
})();