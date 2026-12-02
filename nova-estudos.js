// NOVA ESTUDOS v3.0 — bookmarklet para Chrome Android / Khan Academy
// Interface flutuante, tema vermelho/preto, tutor por detecção de questão.
// Não altera respostas, não envia exercícios e não falsifica progresso.
(() => {
  'use strict';
  const ROOT_ID = 'nova-estudos-root';
  const STYLE_ID = 'nova-estudos-page-style';
  const OLD = document.getElementById(ROOT_ID);
  if (OLD) OLD.remove();
  const oldStyle = document.getElementById(STYLE_ID);
  if (oldStyle) oldStyle.remove();
  document.documentElement.classList.remove('nova-red-theme','nova-focus-mode','nova-video-hidden');

  const storage = {
    get(k, fallback) { try { const v = localStorage.getItem('nova3:' + k); return v === null ? fallback : v === 'true'; } catch (_) { return fallback; } },
    set(k, v) { try { localStorage.setItem('nova3:' + k, String(!!v)); } catch (_) {} }
  };
  const root = document.createElement('div');
  root.id = ROOT_ID;
  root.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none;';
  const shadow = root.attachShadow({ mode: 'open' });

  shadow.innerHTML = '<style>' +
    '*{box-sizing:border-box} .launcher{pointer-events:auto;position:fixed;right:12px;top:12px;z-index:5;min-height:42px;padding:10px 14px;border:1px solid #ed2634;border-radius:12px;background:#111;color:#fff;font:800 13px Arial,sans-serif;box-shadow:0 5px 22px #0009;touch-action:manipulation}.launcher b{color:#ff3342}' +
    '.panel{pointer-events:auto;position:fixed;right:10px;top:62px;width:min(330px,calc(100vw - 20px));max-height:calc(100dvh - 76px);overflow:auto;background:#101010;color:#eee;border:1px solid #383838;border-top:3px solid #ed2634;border-radius:14px;box-shadow:0 14px 42px #000c;font:13px Arial,sans-serif;overscroll-behavior:contain}' +
    'header{position:sticky;top:0;z-index:4;display:flex;align-items:center;justify-content:space-between;padding:12px;background:#101010;border-bottom:1px solid #333;touch-action:pan-y}.brand{font-size:17px;font-weight:900}.brand span{color:#f12b39}.sub{margin-top:3px;color:#888;font-size:9px;letter-spacing:1.3px}.head-actions{display:flex;gap:6px}button{border:1px solid #414141;border-radius:8px;background:#292929;color:#eee;padding:9px 11px;font:700 12px Arial,sans-serif;touch-action:manipulation}button.primary{background:#df202e;border-color:#df202e;color:#fff}button:disabled{opacity:.55}main{display:grid;gap:9px;padding:10px}.card{padding:10px;border:1px solid #333;border-radius:10px;background:#191919}.heading{margin-bottom:8px;color:#ff4b56;font-size:10px;font-weight:900;letter-spacing:1.1px}.toggle{display:flex;align-items:center;justify-content:space-between;gap:9px;padding:8px 0;border-bottom:1px solid #2d2d2d}.toggle:last-child{border:0}.toggle strong{display:block;font-size:12px}.toggle small{display:block;margin-top:3px;color:#929292;font-size:10px;line-height:1.35}input[type=checkbox]{width:19px;height:19px;flex:0 0 auto;accent-color:#ed2634}input[type=password],input[type=text],textarea{width:100%;padding:10px;border:1px solid #444;border-radius:8px;background:#080808;color:#fff;font:12px Arial,sans-serif;outline:none}input:focus,textarea:focus{border-color:#ed2634}textarea{min-height:74px;resize:vertical;line-height:1.4}.field-label{display:block;margin:8px 0 5px;color:#aaa;font-size:11px}.buttons{display:flex;gap:7px;margin-top:8px}.buttons>*{flex:1}.status{margin-top:8px;color:#aaa;font-size:11px;line-height:1.4;white-space:pre-wrap}.answer{margin-top:8px;padding:9px;border-radius:8px;background:#0b0b0b;color:#eee;font-size:12px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;max-height:240px;overflow:auto}.note{margin-top:7px;color:#8e8e8e;font-size:10px;line-height:1.4}footer{padding:9px;border-top:1px solid #333;text-align:center;color:#777;font-size:9px}[hidden]{display:none!important}' +
    '</style>' +
    '<button class="launcher" id="launcher" aria-label="Abrir NOVA ESTUDOS">NOVA <b>ESTUDOS</b> ▾</button>' +
    '<section class="panel" id="panel" role="dialog" aria-label="NOVA ESTUDOS">' +
      '<header id="drag">' +
        '<div><div class="brand">NOVA <span>ESTUDOS</span></div><div class="sub">PAINEL DE ESTUDOS · RED EDITION</div></div>' +
        '<div class="head-actions"><button id="min" aria-label="Minimizar">—</button><button id="close" aria-label="Fechar">×</button></div>' +
      '</header>' +
      '<main>' +
        '<section class="card"><div class="heading">INTERFACE</div>' +
          '<label class="toggle"><span><strong>Tema vermelho/preto</strong><small>Redesenha cores da Khan Academy</small></span><input id="theme" type="checkbox"></label>' +
          '<label class="toggle"><span><strong>Modo foco</strong><small>Reduz elementos laterais e distrações</small></span><input id="focus" type="checkbox"></label>' +
          '<label class="toggle"><span><strong>Ocultar vídeos</strong><small>Esconde players nesta página</small></span><input id="videos" type="checkbox"></label>' +
        '</section>' +
        '<section class="card"><div class="heading">TUTOR INTELIGENTE</div>' +
          '<label class="field-label" for="api">OpenRouter API Key</label><input id="api" type="password" placeholder="Cole sua chave sk-or-v1..." autocomplete="off">' +
          '<label class="field-label" for="model">Modelo</label><input id="model" type="text" value="openrouter/free" spellcheck="false">' +
          '<label class="toggle"><span><strong>Detectar questões automaticamente</strong><small>Identifica a atividade e prepara o enunciado</small></span><input id="detect" type="checkbox"></label>' +
          '<label class="toggle"><span><strong>Explicar automaticamente</strong><small>Gera uma explicação quando uma nova questão aparece</small></span><input id="auto" type="checkbox"></label>' +
          '<textarea id="question" placeholder="O enunciado detectado aparecerá aqui. Também pode selecionar um texto na página."></textarea>' +
          '<div class="buttons"><button id="capture">Capturar</button><button class="primary" id="explain">Explicar</button></div>' +
          '<div class="status" id="status">Painel carregado. Configure sua chave para ativar o tutor.</div><div class="answer" id="answer" hidden></div>' +
          '<div class="note">A explicação pode indicar a resposta e demonstrar o raciocínio. O NOVA não marca alternativas nem envia respostas automaticamente.</div>' +
        '</section>' +
        '<section class="card"><div class="heading">NAVEGAÇÃO</div><div class="buttons"><button id="next">Próxima etapa</button><button id="top">Ir ao topo</button></div><div class="buttons"><button id="hideNow">Ocultar vídeos agora</button><button id="showNow">Mostrar vídeos</button></div><div class="note">A navegação só avança quando existe um botão visível de continuação. Não registra vídeos como concluídos.</div></section>' +
      '</main><footer>NOVA ESTUDOS · build 3.0 · painel recolhível</footer>' +
    '</section>';

  document.documentElement.appendChild(root);
  const $ = id => shadow.getElementById(id);
  const pageStyle = document.createElement('style');
  pageStyle.id = STYLE_ID;
  pageStyle.textContent =
    'html.nova-red-theme,html.nova-red-theme body{background:#101010!important;color:#eee!important}' +
    'html.nova-red-theme body{color-scheme:dark}' +
    'html.nova-red-theme header:not(#nova-estudos-root header),html.nova-red-theme nav,html.nova-red-theme [role="navigation"],html.nova-red-theme [role="banner"]{background:#111!important;color:#eee!important;border-color:#292929!important}' +
    'html.nova-red-theme a{color:#ff5963!important}' +
    'html.nova-red-theme button:not(#nova-estudos-root button){border-color:#8d1b25!important}' +
    'html.nova-red-theme [role="progressbar"]>div,html.nova-red-theme [role="progressbar"] [style*="background"]{background:#e52231!important}' +
    'html.nova-red-theme input,html.nova-red-theme textarea{accent-color:#ed2634}' +
    'html.nova-focus-mode aside,html.nova-focus-mode [role="complementary"]{display:none!important}' +
    'html.nova-video-hidden video,html.nova-video-hidden iframe[src*="youtube"],html.nova-video-hidden iframe[src*="vimeo"]{visibility:hidden!important;max-height:0!important;min-height:0!important;pointer-events:none!important}';
  document.head.appendChild(pageStyle);

  const setClass = (cls, on) => document.documentElement.classList.toggle(cls, !!on);
  const options = [
    ['theme','nova-red-theme'],
    ['focus','nova-focus-mode'],
    ['videos','nova-video-hidden']
  ];
  options.forEach(([id, cls]) => {
    $(id).checked = storage.get(id, id === 'theme');
    setClass(cls, $(id).checked);
    $(id).addEventListener('change', () => {
      storage.set(id, $(id).checked);
      setClass(cls, $(id).checked);
    });
  });
  $('detect').checked = storage.get('detect', true);
  $('auto').checked = storage.get('auto', false);
  $('detect').addEventListener('change', () => storage.set('detect', $('detect').checked));
  $('auto').addEventListener('change', () => storage.set('auto', $('auto').checked));

  // A chave fica apenas na memória desta aba; nunca é gravada no repositório.
  try { $('api').value = sessionStorage.getItem('nova3:openrouter-key') || ''; } catch (_) {}
  $('api').addEventListener('change', () => { try { sessionStorage.setItem('nova3:openrouter-key', $('api').value.trim()); } catch (_) {} });

  const panel = $('panel');
  const launcher = $('launcher');
  const minimize = () => { panel.hidden = true; launcher.hidden = false; };
  const restore = () => { panel.hidden = false; launcher.hidden = true; };
  $('min').addEventListener('click', minimize);
  $('close').addEventListener('click', minimize);
  launcher.addEventListener('click', restore);

  // Arraste pelo cabeçalho; o painel continua dentro da tela no celular.
  let drag = null;
  $('drag').addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    const r = panel.getBoundingClientRect();
    drag = { x:e.clientX, y:e.clientY, left:r.left, top:r.top };
    $('drag').setPointerCapture(e.pointerId);
  });
  $('drag').addEventListener('pointermove', e => {
    if (!drag) return;
    const left = Math.max(4, Math.min(innerWidth - panel.offsetWidth - 4, drag.left + e.clientX - drag.x));
    const top = Math.max(4, Math.min(innerHeight - 90, drag.top + e.clientY - drag.y));
    panel.style.left = left + 'px'; panel.style.right = 'auto'; panel.style.top = top + 'px';
    launcher.style.left = left + 'px'; launcher.style.right = 'auto';
  });
  $('drag').addEventListener('pointerup', () => { drag = null; });
  $('drag').addEventListener('pointercancel', () => { drag = null; });

  const status = msg => { $('status').textContent = msg; };
  const getQuestion = () => {
    const selected = String(window.getSelection ? window.getSelection() : '').trim();
    if (selected.length > 8) return selected.slice(0, 6500);
    const selectors = [
      '.perseus-renderer',
      '[data-testid*="question"]',
      '[data-testid*="exercise"]',
      'main [role="main"]',
      'main'
    ];
    const candidates = [];
    selectors.forEach(sel => document.querySelectorAll(sel).forEach(el => {
      const txt = (el.innerText || '').trim();
      if (txt.length > 25 && txt.length < 6500 && !candidates.includes(txt)) candidates.push(txt);
    }));
    candidates.sort((a,b) => a.length - b.length);
    return (candidates[0] || '').slice(0,6500);
  };

  const requestExplanation = async () => {
    const key = $('api').value.trim();
    const question = $('question').value.trim() || getQuestion();
    if (!question) { status('Não encontrei o enunciado. Selecione o texto da questão e toque em Capturar.'); return; }
    $('question').value = question;
    if (!key) { status('Questão detectada. Adicione sua chave OpenRouter para gerar a explicação.'); return; }
    const model = $('model').value.trim() || 'openrouter/free';
    $('explain').disabled = true;
    $('answer').hidden = false;
    $('answer').textContent = 'Analisando a questão...';
    status('Tutor NOVA: processando enunciado.');
    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method:'POST',
        headers:{
          'Authorization':'Bearer ' + key,
          'Content-Type':'application/json',
          'HTTP-Referer':location.origin,
          'X-Title':'NOVA ESTUDOS'
        },
        body:JSON.stringify({
          model,
          temperature:0.2,
          messages:[
            {role:'system',content:'Você é o tutor NOVA ESTUDOS. Responda em português brasileiro. Leia o enunciado, identifique os dados e o que é pedido, resolva passo a passo, explique o conceito e termine com a resposta sugerida claramente identificada. Se for múltipla escolha, explique qual alternativa parece correta e por quê. Não invente dados; se a captura estiver incompleta, diga exatamente o que falta.'},
            {role:'user',content:question}
          ]
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error && data.error.message ? data.error.message : 'HTTP ' + response.status);
      const result = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (!result) throw new Error('O modelo não retornou conteúdo.');
      $('answer').textContent = result;
      status('Explicação pronta.');
    } catch (err) {
      $('answer').textContent = '';
      status('Erro do tutor: ' + (err && err.message ? err.message : String(err)));
    } finally {
      $('explain').disabled = false;
    }
  };

  $('capture').addEventListener('click', () => {
    const q = getQuestion();
    $('question').value = q;
    status(q ? 'Questão capturada. Toque em Explicar para consultar o tutor.' : 'Não encontrei texto de questão. Selecione o enunciado na página.');
  });
  $('explain').addEventListener('click', requestExplanation);
  $('top').addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
  $('next').addEventListener('click', () => {
    const candidates = Array.from(document.querySelectorAll('button,a,[role="button"]')).filter(el => {
      const label = ((el.innerText || '') + ' ' + (el.getAttribute('aria-label') || '')).trim();
      return el.offsetParent !== null && /próxima|continuar|avançar|next|vamos lá/i.test(label);
    });
    if (candidates.length) candidates[0].click();
    else status('Nenhum botão visível de próxima etapa foi encontrado.');
  });
  $('hideNow').addEventListener('click', () => { setClass('nova-video-hidden', true); $('videos').checked = true; storage.set('videos', true); status('Players ocultados nesta página.'); });
  $('showNow').addEventListener('click', () => { setClass('nova-video-hidden', false); $('videos').checked = false; storage.set('videos', false); status('Players visíveis novamente.'); });

  // Observa mudanças na área de atividade e evita chamadas repetidas para a mesma questão.
  let lastQuestion = '';
  let debounce = null;
  let observer = null;
  const inspect = () => {
    if (!$('detect').checked) return;
    const q = getQuestion();
    if (!q || q.length < 25 || q === lastQuestion) return;
    lastQuestion = q;
    $('question').value = q;
    status('Nova questão detectada automaticamente.');
    if ($('auto').checked) requestExplanation();
  };
  if (document.body && window.MutationObserver) {
    observer = new MutationObserver(() => {
      clearTimeout(debounce);
      debounce = setTimeout(inspect, 650);
    });
    observer.observe(document.body, {subtree:true,childList:true,characterData:true});
  }
  root.addEventListener('DOMNodeRemoved', () => { if (observer) observer.disconnect(); clearTimeout(debounce); }, {once:true});
  inspect();
})();