(function(){
 const N=window.NOVA_ESTUDOS=window.NOVA_ESTUDOS||{};
 N.version="4.0.0";N.running=true;N.apiKey="";N.model="openrouter/free";N.currentQuestion="";
 N.$=(id)=>N.root?.querySelector("#"+id);
 N.status=(s)=>{const e=N.$("status");if(e)e.textContent=s};
 N.toast=(s)=>{N.status(s)};
 N.raw="https://raw.githubusercontent.com/xsystemxxxx-prog/NOVA-ESTUDOS-/main/";
 N.load=(path)=>new Promise((resolve,reject)=>{const s=document.createElement("script");s.src=N.raw+path+"?v=4.0.0";s.onload=resolve;s.onerror=()=>reject(Error("Falha ao carregar "+path));document.head.appendChild(s)});
 N.escape=(s)=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
})();