export function BrowserApp(root){
 const h=document.createElement("h2");h.textContent="Browser";
 const form=document.createElement("form");form.className="toolbar";
 const input=document.createElement("input");input.className="field";input.style.flex="1";input.placeholder="https://exemplo.com";input.value="https://example.com";
 const go=document.createElement("button");go.textContent="Abrir";
 form.append(input,go);
 const note=document.createElement("div");note.className="notice";note.textContent="Alguns sites impedem exibição dentro de outros sites. Se não carregar, use 'Abrir em nova aba'.";
 const external=document.createElement("button");external.textContent="Abrir em nova aba";
 const frame=document.createElement("iframe");frame.className="browser-frame";frame.title="Página da web";frame.referrerPolicy="no-referrer";
 function navigate(){let url=input.value.trim();if(!/^https?:\/\//i.test(url))url="https://"+url;try{const parsed=new URL(url);if(!["http:","https:"].includes(parsed.protocol))throw Error();frame.src=parsed.href;input.value=parsed.href}catch{note.textContent="Endereço inválido. Use um endereço HTTP ou HTTPS."}}
 form.onsubmit=e=>{e.preventDefault();navigate()};
 external.onclick=()=>{let url=input.value.trim();if(!/^https?:\/\//i.test(url))url="https://"+url;window.open(url,"_blank","noopener,noreferrer")};
 root.append(h,form,external,note,frame);navigate();
}