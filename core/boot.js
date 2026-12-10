import {FS} from "./filesystem.js";
import {Apps} from "./appManager.js";
import {Windows} from "./windowManager.js";
async function boot(){
  try {
    await FS.init(); await Apps.init();
    await Apps.renderLauncher(document.querySelector("#app-grid"));
    document.querySelector("#all-apps").onclick=()=>Windows.close();
    document.querySelector('[data-app="launcher"]').onclick=()=>Windows.close();
    const clock=document.querySelector("#clock");
    const tick=()=>clock.textContent=new Intl.DateTimeFormat("pt-BR",{hour:"2-digit",minute:"2-digit"}).format(new Date());
    tick();setInterval(tick,15000);
    if("serviceWorker" in navigator && location.protocol!=="file:") navigator.serviceWorker.register("./sw.js").catch(()=>{});
  } catch(error) {
    document.querySelector("#home").innerHTML=`<h2>Não foi possível iniciar</h2><p>${error.message}</p>`;
  }
}
boot();