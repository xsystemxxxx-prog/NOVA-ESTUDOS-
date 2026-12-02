(function(){const N=window.NOVA_ESTUDOS;let observer=null,timer=0;
N.readQuestion=()=>{const selectors=[".perseus-renderer","[data-testid*=question]","[data-testid*=exercise]","main"];let found="";
for(const sel of selectors){for(const el of document.querySelectorAll(sel)){if(N.root.host.contains(el))continue;const text=(el.innerText||"").trim();if(text.length>35&&text.length<7000&&text.length>found.length)found=text;}if(found&&sel!=="main")break}
if(!found){N.toast("Não encontrei um enunciado legível. Selecione e copie o texto para o campo.");return}
N.currentQuestion=found;N.$("question").value=found;N.toast("Questão capturada. Confira se o enunciado está completo.")};
N.stopReader=()=>{observer?.disconnect();observer=null;clearTimeout(timer);N.toast("Observação automática parada.")};
N.startReader=()=>{N.stopReader();N.readQuestion();observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(()=>{const old=N.currentQuestion;N.readQuestion();if(N.currentQuestion===old)N.toast("Aguardando mudança de questão…")},900)});observer.observe(document.body,{subtree:true,childList:true,characterData:true});N.toast("Leitura automática ativa. Ela apenas captura o texto visível.")};
N.$("read").addEventListener("contextmenu",e=>{e.preventDefault();N.startReader()});
})();