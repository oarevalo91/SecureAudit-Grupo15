const LABELS={OWASP:'OWASP',ISO:'ISO/IEC 27034',CMMI:'CMMI'};
const COLORS={OWASP:['#975331','#f7e9dc'],ISO:['#126b78','#e0f0f3'],CMMI:['#63518c','#eee9f7']};
function normalize(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
function selectCards(data,query='',marco='Todos',selected=null){
 const tokens=normalize(query).split(' ').filter(Boolean);
 return data.filter(f=>{
  const hay=normalize([f.marco,LABELS[f.marco],f.titulo,f.id,f.referencia,f.alias,f.objetivo,...f.evidencias,f.prueba,f.riesgo].join(' '));
  return (marco==='Todos'||marco===f.marco)&&(!selected||selected===f.marco+'-'+f.id)&&tokens.every(token=>hay.includes(token));
 });
}
if(typeof module!=='undefined')module.exports={normalize,selectCards};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);
 let marco='Todos',selected=null;
 const search=$('search'),cards=$('cards'),indice=$('indice');
 const el=(tag,cls,content)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(content!==undefined)x.textContent=content;return x;};
 function field(title,value,cls=''){const item=el('div','field '+cls);item.append(el('h4','',title));if(Array.isArray(value)){const list=el('ul');value.forEach(v=>list.append(el('li','',v)));item.append(list);}else item.append(el('p','',value));return item;}
 function renderCard(f){
  const card=el('article','audit-card');card.style.setProperty('--card-color',COLORS[f.marco][0]);card.style.setProperty('--card-pale',COLORS[f.marco][1]);
  const head=el('header','card-head'),top=el('div','card-top');top.append(el('span','badge',LABELS[f.marco]),el('span','ref-code',f.id));head.append(top,el('h3','',f.titulo),el('p','reference','Norma / apartado: '+f.referencia));
  const body=el('div','card-body');body.append(field('Objetivo de control',f.objetivo),field('Evidencia esperada',f.evidencias),field('Prueba / técnica recomendada',f.prueba),field('Riesgo asociado',f.riesgo,'risk'));
  const footer=el('div','card-footer'),link=el('a','','Consultar referencia');link.href=f.fuente;link.target='_blank';link.rel='noopener noreferrer';footer.append(link);
  card.append(head,body,footer);return card;
 }
 function render(){
  const results=selectCards(FICHAS,search.value,marco,selected);cards.replaceChildren();
  $('count').textContent=results.length+' de '+FICHAS.length+' fichas'+(marco==='Todos'?'': ' · '+LABELS[marco]);
  document.querySelectorAll('.filter').forEach(b=>{const active=b.dataset.marco===marco;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
  document.querySelectorAll('.index-button').forEach(b=>{const active=b.dataset.key===selected;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});
  if(!results.length){const empty=el('div','empty');empty.append(el('h3','','No se encontraron fichas'),el('p','','Intenta con otro concepto o elimina los filtros.'));const b=el('button','text-button','Restablecer búsqueda');b.addEventListener('click',reset);empty.append(b);cards.append(empty);}
  else {const frag=document.createDocumentFragment();results.forEach(f=>frag.append(renderCard(f)));cards.append(frag);}
 }
 function reset(){marco='Todos';selected=null;search.value='';render();}
 Object.keys(LABELS).forEach(m=>{const group=el('section','index-group');const h=el('h3','',LABELS[m]);h.append(el('span','','10'));group.append(h);FICHAS.filter(f=>f.marco===m).forEach(f=>{const b=el('button','index-button');b.type='button';b.dataset.key=f.marco+'-'+f.id;b.setAttribute('aria-pressed','false');b.append(el('span','index-code',f.id),el('span','',f.titulo));b.addEventListener('click',()=>{marco=f.marco;selected=b.dataset.key;search.value='';render();$('resultados').scrollIntoView({block:'start',behavior:'smooth'});});group.append(b);});indice.append(group);});
 search.addEventListener('input',()=>{selected=null;render();});
 document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{marco=b.dataset.marco;selected=null;render();}));
 $('clear').addEventListener('click',()=>{search.value='';selected=null;render();search.focus();});$('reset').addEventListener('click',reset);
 render();
}
