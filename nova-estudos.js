// NOVA ESTUDOS — painel flutuante de tutoria para Khan Academy / Chrome Android
(() => {
  const ID = "nova-estudos-root";
  document.getElementById(ID)?.remove();

  const root = document.createElement("div");
  root.id = ID;
  root.style.cssText = "all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none";
  const shadow = root.attachShadow({ mode: "open" });

  shadow.innerHTML = `
    <style>
      *{box-sizing:border-box}
      .panel{pointer-events:auto;position:fixed;top:12px;right:10px;width:min(360px,calc(100vw - 20px));max-height:calc(100dvh - 24px);overflow:auto;background:#101010;color:#f4f4f4;border:1px solid #454545;border-top:4px solid #ed202b;border-radius:14px;font:14px Arial,sans-serif;box-shadow:0 12px 40px #000b}
      header{position:sticky;top:0;z-index:2;background:#101010;padding:12px;border-bottom:1px solid #333;display:flex;align-items:center;justify-content:space-between;gap:8px}
      .logo{font-size:18px;font-weight:900;letter-spacing:.5px}.logo span{color:#f02a35}.tag{font-size:10px;color:#999;letter-spacing:1.2px;margin-top:3px}
      button{border:0;border-radius:8px;padding:10px 12px;background:#e51d2a;color:white;font-weight:700;font-size:13px;cursor:pointer}
      button.alt{background:#282828;border:1px solid #444;color:#eee}
      button:disabled{opacity:.5}
      .min{background:#282828;border:1px solid #555;padding:7px 10px}
      main{padding:12px;display:grid;gap:10px}
      .card{padding:11px;background:#191919;border:1px solid #333;border-radius:10px}
      .label{font-size:11px;font-weight:800;color:#f0444d;letter-spacing:1px;margin-bottom:8px}
      label{display:block;color:#bbb;font-size:12px;margin:8px 0 5px}
      input,textarea{width:100%;padding:10px;border-radius:7px;border:1px solid #454545;background:#090909;color:#fff;font:13px Arial;outline:none}
      textarea{min-height:100px;resize:vertical;line-height:1.45}
      input:focus,textarea:focus{border-color:#ef2934}
      .row{display:flex;gap:8px}.row>*{flex:1}
      .small{font-size:11px;color:#999;line-height:1.45;margin-top:7px}
      #status{font-size:12px;color:#bbb;line-height:1.45;white-space:pre-wrap}
      #answer{white-space:pre-wrap;line-height:1.5;font-size:13px;max-height:280px;overflow:auto;margin-top:8px}
      footer{text-align:center;color:#777;font-size:10px;padding:9px;border-top:1px solid #333}
      .bubble{pointer-events:auto;position:fixed;right:12px;bottom:22%;border:1px solid #ff626b;background:#111;color:#fff;border-radius:999px;padding:12px 16px;font:bold 13px Arial;box-shadow:0 5px 22px #000b}
      [hidden]{display:none!important}
    </style>
    <section class="panel" id="panel" role="dialog" aria-label="NOVA ESTUDOS">
      <header>
        <div><div class="logo">NOVA <span>ESTUDOS</span></div><div class="tag">TUTOR FLUTUANTE · RED EDITION</div></div>
        <button class="min" id="minimize" aria-label="Recolher painel">—</button>
      </header>
      <main>
        <div class="card">
          <div class="label">CONEXÃO COM IA</div>
          <label for="api">OpenRouter API Key</label><input id="api" type="password" autocomplete="off" placeholder="sk-or-v1-...">
          <label for="model">Modelo</label><input id="model" value="openrouter/free" autocomplete="off">
          <div class="small">A chave fica somente nesta aba e não é enviada ao GitHub. Não reutilize uma chave que já foi exposta.</div>
        </div>
        <div class="card">
          <div class="label">QUESTÃO ATUAL</div>
          <textarea id="question" placeholder="Toque em Detectar questão para ler o exercício aberto nesta página."></textarea>
          <div class="row" style="margin-top:9px"><button class="alt" id="detect">Detectar questão</button><button id="explain">Explicar</button></div>
          <div class="small">A detecção lê o texto visível da página. Confira se capturou o enunciado correto antes de enviar.</div>
        </div>
        <div class="card">
          <div class="label">EXPLICAÇÃO E RACIOCÍNIO</div><div id="status">Painel pronto. Detecte a questão atual para começar.</div><div id="answer"></div>
          <div class="row" style="margin-top:10px"><button class="alt" id="copy">Copiar explicação</button><button class="alt" id="clear">Limpar</button></div>
        </div>
        <div class="card"><div class="label">NAVEGAÇÃO</div><div class="small">O painel não bloqueia a página e pode ser recolhido na bolha NOVA. A navegação entre páginas completas pode exigir executar o favorito novamente. O tutor explica os exercícios, mas não marca respostas nem conclui atividades automaticamente.</div></div>
      </main>
      <footer>NOVA ESTUDOS · build 1.1</footer>
    </section>
    <button class="bubble" id="restore" hidden>NOVA ESTUDOS</button>
  `;

  document.documentElement.appendChild(root);
  const $ = id => shadow.getElementById(id);
  $("minimize").onclick = () => { $("panel").hidden = true; $("restore").hidden = false; };
  $("restore").onclick = () => { $("restore").hidden = true; $("panel").hidden = false; };
  $("detect").onclick = () => {
    const selected = String(window.getSelection?.() || "").trim();
    const main = document.querySelector("main") || document.querySelector('[role="main"]') || document.body;
    const pageText = (selected || main.innerText || document.body.innerText || "").trim();
    if (!pageText) { $("status").textContent = "Não encontrei texto visível nesta página."; return; }
    $("question").value = pageText.slice(0, 10000);
    $("status").textContent = selected ? "Texto selecionado capturado." : "Texto da página capturado. Confira o enunciado antes de explicar.";
  };
  $("clear").onclick = () => { $("question").value = ""; $("answer").textContent = ""; $("status").textContent = "Campos limpos."; };
  $("copy").onclick = async () => {
    try { await navigator.clipboard.writeText($("answer").textContent); $("status").textContent = "Explicação copiada."; }
    catch { $("status").textContent = "Cópia indisponível neste navegador."; }
  };
  $("explain").onclick = async () => {
    const key = $("api").value.trim();
    const question = $("question").value.trim();
    const model = $("model").value.trim() || "openrouter/free";
    if (!key) { $("status").textContent = "Insira sua chave OpenRouter."; return; }
    if (!question) { $("status").textContent = "Toque em Detectar questão primeiro."; return; }
    $("explain").disabled = true; $("explain").textContent = "Analisando...";
    $("status").textContent = "Consultando o tutor..."; $("answer").textContent = "";
    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": "Bearer " + key, "Content-Type": "application/json", "HTTP-Referer": location.origin, "X-Title": "NOVA ESTUDOS" },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: "Você é o tutor do NOVA ESTUDOS. Responda em português brasileiro. Identifique o exercício dentro do texto fornecido, ignore menus e conteúdo irrelevante da página. Explique o raciocínio passo a passo, mostre cálculos quando houver e indique a resposta provável com justificativa para o estudante conferir e registrar por conta própria. Se o enunciado estiver incompleto, peça somente o trecho que falta. Não afirme que marcou ou concluiu a atividade." },
            { role: "user", content: question }
          ],
          temperature: 0.2
        })
      });
      const data = await res.json();
      if (!res.ok) throw Error(data?.error?.message || "HTTP " + res.status);
      const answer = data?.choices?.[0]?.message?.content;
      if (!answer) throw Error("O modelo não retornou resposta.");
      $("answer").textContent = answer; $("status").textContent = "Explicação recebida.";
    } catch (e) { $("status").textContent = "Erro: " + (e.message || String(e)); }
    finally { $("explain").disabled = false; $("explain").textContent = "Explicar"; }
  };
})();