// NOVA ESTUDOS — painel de estudos para Khan Academy / Chrome Android
(() => {
  const ROOT_ID = "nova-estudos-root";
  document.getElementById(ROOT_ID)?.remove();

  const root = document.createElement("div");
  root.id = ROOT_ID;
  root.style.cssText = "all:initial;position:fixed;inset:0;z-index:2147483647";
  const shadow = root.attachShadow({mode:"open"});
  shadow.innerHTML = `
  <style>
    *{box-sizing:border-box} .back{position:fixed;inset:0;background:#0008}
    .panel{position:fixed;top:10px;right:10px;width:min(355px,calc(100vw - 20px));max-height:calc(100dvh - 20px);overflow:auto;background:#101010;color:#f4f4f4;border:1px solid #3a3a3a;border-top:4px solid #e51d2a;border-radius:14px;font:14px Arial,sans-serif;box-shadow:0 12px 40px #000b}
    header{position:sticky;top:0;background:#101010;padding:14px;border-bottom:1px solid #333;display:flex;align-items:center;justify-content:space-between}
    .logo{font-size:18px;font-weight:900;letter-spacing:.5px}.logo span{color:#f02a35}.tag{font-size:10px;color:#999;letter-spacing:1.5px;margin-top:3px}
    button{border:0;border-radius:8px;padding:10px 12px;background:#e51d2a;color:white;font-weight:700;font-size:13px}
    button.alt{background:#282828;border:1px solid #444;color:#eee}button:disabled{opacity:.5}
    .close{background:none;color:#bbb;font-size:23px;padding:0 5px}
    main{padding:13px;display:grid;gap:11px}.card{padding:12px;background:#191919;border:1px solid #333;border-radius:10px}
    .label{font-size:11px;font-weight:800;color:#f0444d;letter-spacing:1px;margin-bottom:9px}
    label{display:block;color:#bbb;font-size:12px;margin:8px 0 5px}
    input,textarea{width:100%;padding:10px;border-radius:7px;border:1px solid #454545;background:#090909;color:#fff;font:13px Arial;outline:none}
    textarea{min-height:90px;resize:vertical;line-height:1.45}input:focus,textarea:focus{border-color:#ef2934}
    .row{display:flex;gap:8px}.row>*{flex:1}.small{font-size:11px;color:#999;line-height:1.45;margin-top:7px}
    #status{font-size:12px;color:#bbb;line-height:1.45;white-space:pre-wrap}#answer{white-space:pre-wrap;line-height:1.5;font-size:13px;max-height:240px;overflow:auto;margin-top:8px}
    footer{text-align:center;color:#777;font-size:10px;padding:10px;border-top:1px solid #333}
  </style>
  <div class="back"></div>
  <section class="panel" role="dialog" aria-label="NOVA ESTUDOS">
    <header><div><div class="logo">NOVA <span>ESTUDOS</span></div><div class="tag">PAINEL DE ESTUDOS · RED EDITION</div></div><button class="close" id="close">×</button></header>
    <main>
      <div class="card"><div class="label">TUTOR DE INTELIGÊNCIA ARTIFICIAL</div>
        <label for="api">OpenRouter API Key</label><input id="api" type="password" autocomplete="off" placeholder="sk-or-v1-...">
        <label for="model">Modelo</label><input id="model" value="openrouter/free" autocomplete="off">
        <div class="small">A chave fica apenas nesta sessão da página. Não a coloque em repositórios públicos.</div>
      </div>
      <div class="card"><div class="label">PERGUNTA / EXERCÍCIO</div>
        <textarea id="question" placeholder="Cole uma questão ou selecione um texto da página e toque em Capturar seleção."></textarea>
        <div class="row" style="margin-top:9px"><button class="alt" id="capture">Capturar seleção</button><button id="ask">Explicar</button></div>
      </div>
      <div class="card"><div class="label">RESPOSTA</div><div id="status">Painel carregado. Configure a API para consultar o tutor.</div><div id="answer"></div>
        <div class="row" style="margin-top:10px"><button class="alt" id="copy">Copiar</button><button class="alt" id="clear">Limpar</button></div>
      </div>
      <div class="card"><div class="label">ATALHOS</div><div class="small">• Tema preto e vermelho<br>• Painel flutuante recolhível<br>• Captura de texto selecionado<br>• Tutor que explica o raciocínio passo a passo</div></div>
    </main><footer>NOVA ESTUDOS · build 1.0</footer>
  </section>`;
  document.documentElement.appendChild(root);
  const $ = id => shadow.getElementById(id);
  const close = () => root.remove();
  $("close").onclick = close;
  shadow.querySelector(".back").onclick = close;
  $("capture").onclick = () => {
    const text = String(window.getSelection?.() || "").trim();
    if (text) { $("question").value = text; $("status").textContent = "Texto selecionado capturado."; }
    else $("status").textContent = "Selecione o enunciado na página primeiro.";
  };
  $("clear").onclick = () => { $("question").value = ""; $("answer").textContent = ""; $("status").textContent = "Campos limpos."; };
  $("copy").onclick = async () => {
    try { await navigator.clipboard.writeText($("answer").textContent); $("status").textContent = "Resposta copiada."; }
    catch { $("status").textContent = "Cópia automática indisponível neste navegador."; }
  };
  $("ask").onclick = async () => {
    const key = $("api").value.trim(), question = $("question").value.trim();
    const model = $("model").value.trim() || "openrouter/free";
    if (!key) return $("status").textContent = "Insira sua API Key do OpenRouter.";
    if (!question) return $("status").textContent = "Digite uma pergunta ou capture o texto selecionado.";
    $("ask").disabled = true; $("ask").textContent = "Consultando...";
    $("status").textContent = "Conectando ao modelo..."; $("answer").textContent = "";
    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method:"POST",
        headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json","HTTP-Referer":location.origin,"X-Title":"NOVA ESTUDOS"},
        body:JSON.stringify({model,messages:[
          {role:"system",content:"Você é o tutor do NOVA ESTUDOS. Responda em português brasileiro. Explique conceitos e exercícios passo a passo, mostre cálculos e finalize destacando a conclusão. Não invente dados ausentes."},
          {role:"user",content:question}
        ],temperature:.2})
      });
      const data = await res.json();
      if (!res.ok) throw Error(data?.error?.message || "HTTP "+res.status);
      const answer = data?.choices?.[0]?.message?.content;
      if (!answer) throw Error("O modelo não retornou uma resposta.");
      $("answer").textContent = answer; $("status").textContent = "Resposta recebida.";
    } catch(e) { $("status").textContent = "Erro: "+(e.message || String(e)); }
    finally { $("ask").disabled = false; $("ask").textContent = "Explicar"; }
  };
})();