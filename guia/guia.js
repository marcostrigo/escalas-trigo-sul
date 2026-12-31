// Guias do aplicativo: busca, assuntos que abrem ao tocar e telas ampliadas
(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const simples=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const busca=$('#busca'),itens=$$('details').map(e=>({e,t:simples([...e.querySelectorAll('summary,li,.dica,td,.corpo>p:not(.amp)')].map(x=>x.textContent).join(' '))})),inicio=$('#inicio'),z=$('#zoom');
const VAZIAS=new Set('a o as os um uma de do da dos das e em no na nos nas que eu meu minha para pra por com se como'.split(' '));
// "troco", "trocar" e "trocas" acham o mesmo assunto
const raiz=x=>{const r=x.replace(/(ando|endo|ar|er|ir|ou|ei|os|as|es|[aeos])$/,'');return r.length>3?r:x};
function filtra(){const w=simples(busca.value).split(/[^a-z0-9]+/).filter(x=>x&&!VAZIAS.has(x)).map(raiz),on=w.length>0;let n=0;
 for(const i of itens){const ok=w.every(x=>i.t.includes(x));i.e.hidden=!ok;if(ok)n++}
 for(const s of $$('section[data-lista]'))s.hidden=on&&!s.querySelector('details:not([hidden])');
 for(const s of $$('[data-fixo]'))s.hidden=on;
 $('#nada').hidden=n>0;$('#conta').textContent=on?(n===1?'1 assunto encontrado':n+' assuntos encontrados'):''}
function vai(){const id=decodeURIComponent(location.hash.slice(1)),e=id&&document.getElementById(id);if(!e||e.tagName!=='DETAILS')return;
 if(busca.value){busca.value='';filtra()}e.open=true;e.scrollIntoView()}
busca.addEventListener('input',filtra);
busca.addEventListener('keydown',e=>{if(e.key==='Enter')busca.blur()});
addEventListener('hashchange',vai);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();vai()}
 const b=e.target.closest('.telas button');if(b){const i=b.querySelector('img'),g=z.querySelector('img');g.src=i.src;g.alt=i.alt;z.showModal();history.pushState({z:1},'')}});
z.addEventListener('click',()=>z.close());
z.addEventListener('close',()=>{if(history.state&&history.state.z)history.back()});
addEventListener('popstate',()=>{if(z.open)z.close()});
inicio.addEventListener('click',()=>{busca.value='';filtra();for(const d of $$('details[open]'))d.open=false;history.replaceState(null,'',location.pathname+location.search);scrollTo(0,0)});
const rola=()=>{inicio.hidden=scrollY<300};addEventListener('scroll',rola,{passive:true});rola();vai()})();
