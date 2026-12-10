import {get,put} from "../../core/db.js";
export function SettingsApp(root){
 const h=document.createElement("h2");h.textContent="Configurações";
 const info=document.createElement("div");info.className="notice";info.textContent="MicroDroid Preview — seus dados são armazenados localmente neste navegador, usando IndexedDB.";
 const row=document.createElement("div");row.className="setting-row";
 const label=document.createElement("span");label.textContent="Nome do dispositivo";
 const input=document.createElement("input");input.className="field";input.style.maxWidth="190px";
 const save=document.createElement("button");save.textContent="Salvar";
 get("settings","deviceName").then(v=>input.value=v?.value||"MicroDroid");
 save.onclick=async()=>{await put("settings",{key:"deviceName",value:input.value.trim()||"MicroDroid"});info.textContent="Nome salvo com persistência local."};
 row.append(label,input,save);
 const storage=document.createElement("button");storage.textContent="Ver espaço de armazenamento";
 storage.onclick=async()=>{if(navigator.storage?.estimate){const e=await navigator.storage.estimate();alert(`Usado: ${(e.usage/1024/1024).toFixed(2)} MB\\nLimite estimado: ${(e.quota/1024/1024).toFixed(2)} MB`)}else alert("Estimativa de armazenamento indisponível")};
 root.append(h,info,row,storage);
}