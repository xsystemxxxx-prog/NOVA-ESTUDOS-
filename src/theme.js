(function(){const N=window.NOVA_ESTUDOS;N.applyTheme=()=>{if(document.getElementById("nova-estudos-theme"))return;const s=document.createElement("style");s.id="nova-estudos-theme";s.textContent=`
:root{color-scheme:dark!important}html,body{background:#080809!important;color:#f5f5f5!important}
body{--nova-red:#ff1744}main,nav,header,section,article,[role=main], [data-testid*=card]{background-color:#101012!important;color:#f4f4f4!important}
a{color:#ff536d!important}button,[role=button]{accent-color:#ff1744}
input,textarea,select{background:#171719!important;color:#fff!important;border-color:#632331!important}
`;document.head.appendChild(s)};N.removeTheme=()=>document.getElementById("nova-estudos-theme")?.remove()})();