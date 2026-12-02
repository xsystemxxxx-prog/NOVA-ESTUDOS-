(function(){const N=window.NOVA_ESTUDOS;let observer=null,timer=0;
N.readerActive=false;
N.readQuestion=()=>{const selectors=[".perseus-renderer","[data-testid*=question]","[data-testid*=exercise]"];let found="";
for(const sel of selectors){for(const el of document.querySelectorAll(sel)){if(N.root.host.contains(el))continue;const text=(el.innerText||"").trim();if(text.length>25&&text.length<7000&&text.length>found.length)found=text;}if(found)break}
if(!found){N.toast("Não encontrei o enunciado. Copie o texto da questão para o campo.");return false}
N.currentQuestion=found;N.$("question").value=found;N.toast("Questão capturada. Confira se o texto está completo.");return true};
N.stopReader=()=>{N.readerActive=false;observer?.disconnect();observer=null;clearTimeout(timer);N.toast("Leitura automática parada.")};
N.startReader=()=>{N.stopReader();N.readerActive=true;N.readQuestion();observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(()=>{const before=N.currentQuestion;N.readQuestion();if(N.currentQuestion===before)N.toast("Aguardando a próxima questão…")},800)});observer.observe(document.body,{subtree:true,childList:true,characterData:true});N.toast("Leitura automática ativa: captura apenas o texto visível.")};
})();