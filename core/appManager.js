import {Windows} from "./windowManager.js";
import {all,put,remove} from "./db.js";
import {BrowserApp} from "../apps/browser/app.js";
import {FilesApp} from "../apps/files/app.js";
import {SettingsApp} from "../apps/settings/app.js";
const catalog=[
 {id:"browser",name:"Browser",icon:"🌐",run:BrowserApp},
 {id:"files",name:"Files",icon:"📁",run:FilesApp},
 {id:"settings",name:"Settings",icon:"⚙️",run:SettingsApp}
];
export const Apps={
 async init(){for(const app of catalog) if(!await this.isInstalled(app.id)) await put("apps",{id:app.id,installed:true})},
 async isInstalled(id){return !!(await all("apps")).find(a=>a.id===id&&a.installed)},
 async launch(id){const app=catalog.find(a=>a.id===id);if(!app)return;if(!await this.isInstalled(id))return;Windows.open(id,app.name,app.run)},
 async renderLauncher(target){
   target.replaceChildren();
   for(const app of catalog){if(!await this.isInstalled(app.id))continue;
     const b=document.createElement("button");b.className="app-icon";b.innerHTML=`<span class="glyph">${app.icon}</span><strong>${app.name}</strong>`;b.onclick=()=>this.launch(app.id);target.append(b);
   }
 }
};