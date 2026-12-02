/* NOVA ESTUDOS 4.0 — modular bookmarklet entry */
(()=>{'use strict';
if(window.NOVA_ESTUDOS){try{window.NOVA_ESTUDOS.stopReader?.();window.NOVA_ESTUDOS.root?.host?.remove()}catch{}}
document.getElementById("nova-estudos-host")?.remove();document.getElementById("nova-estudos-theme")?.remove();
const base="https://raw.githubusercontent.com/xsystemxxxx-prog/NOVA-ESTUDOS-/main/";
const files=["src/core.js","src/theme.js","src/ui.js","src/reader.js","src/tutor.js","src/navigation.js"];
(async()=>{try{for(const path of files){await new Promise((ok,no)=>{const s=document.createElement("script");s.src=base+path+"?v=4.0.0";s.onload=ok;s.onerror=()=>no(Error("Falha ao carregar "+path));document.head.appendChild(s)})}
window.NOVA_ESTUDOS.applyTheme();window.NOVA_ESTUDOS.toast("NOVA ESTUDOS 4.0 carregado.");}catch(e){alert("NOVA ESTUDOS: "+e.message)}})();
})();