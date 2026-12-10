import {FS} from "../../core/filesystem.js";
export function FilesApp(root){
 let current="/";
 const title=document.createElement("h2");const toolbar=document.createElement("div");toolbar.className="toolbar";
 const up=document.createElement("button");up.textContent="↑ Pasta acima";up.onclick=()=>{current=current.slice(0,current.lastIndexOf("/"))||"/";draw()};
 const folder=document.createElement("button");folder.textContent="+ Pasta";folder.onclick=async()=>{const n=prompt("Nome da pasta:");if(n){await FS.mkdir(current.replace(/\/$/,"")+"/"+n);draw()}};
 const file=document.createElement("button");file.textContent="+ Arquivo";file.onclick=async()=>{const n=prompt("Nome do arquivo:");if(n){await FS.write(current.replace(/\/$/,"")+"/"+n,"");draw()}};
 toolbar.append(up,folder,file);const list=document.createElement("div");root.append(title,toolbar,list);
 async function draw(){
  title.textContent="Arquivos — "+current;list.replaceChildren();
  const entries=await FS.list(current);
  if(!entries.length){list.innerHTML='<div class="empty">Esta pasta está vazia</div>';return}
  for(const item of entries){
   const row=document.createElement("div");row.className="file-row";
   const glyph=document.createElement("span");glyph.textContent=item.type==="directory"?"📁":"📄";
   const label=document.createElement("span");label.textContent=item.path.split("/").pop();
   const open=document.createElement("button");open.textContent=item.type==="directory"?"Abrir":"Editar";
   open.onclick=async()=>{if(item.type==="directory"){current=item.path;draw()}else edit(item)};
   const del=document.createElement("button");del.textContent="Excluir";del.className="danger";del.onclick=async()=>{if(confirm("Excluir "+label.textContent+"?")){await FS.delete(item.path);draw()}};
   row.append(glyph,label,open,del);list.append(row);
  }
 }
 function edit(item){
  list.replaceChildren();const back=document.createElement("button");back.textContent="← Voltar";back.onclick=draw;
  const name=document.createElement("h3");name.textContent=item.path;
  const area=document.createElement("textarea");area.className="field";area.rows=12;area.value=item.content;
  const save=document.createElement("button");save.textContent="Salvar";save.onclick=async()=>{await FS.write(item.path,area.value);alert("Salvo neste dispositivo")};
  list.append(back,name,area,save);
 }
 draw();
}