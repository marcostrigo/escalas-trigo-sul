// Escalas Trigo Sul. Aqui só há telas: os dados ficam no banco, que decide o que cada pessoa pode ver e mudar.
const URL_DB='https://nefmkzyslpifuticqffi.supabase.co',CHAVE='sb_publishable_5WNZ_Ih3i7u3s6ealQgSmg_XPlayNyu';
const db=supabase.createClient(URL_DB,CHAVE,{auth:{detectSessionInUrl:false,storageKey:'escalas-trigo-sul'}});
const TERMO='https://app.zapsign.com.br/verificar/doc/45390495-9f47-4f2d-8e0f-5326173ba31e';
const $=i=>document.getElementById(i);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const I={book:'M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14',lock:'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-5 15-5 16 0',team:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c.6-5 11.400-5 12 0M16 5.500a3 3 0 0 1 0 5.500M18 14c2 .8 3 2.500 3 5',swap:'M4 8h14l-3-3M20 16H6l3 3',bars:'M5 20V11M12 20V4M19 20v-6',bell:'M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',ok:'M5 13l4 4L19 7',cam:'M4 7h3l2-3h6l2 3h3v12H4zM15.6 13a3.6 3.6 0 1 1-7.2 0a3.6 3.6 0 1 1 7.2 0'};
const svg=(d,w=24)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const btn=(a,t,v='',c='b1')=>`<button class="${c}" data-a="${a}" data-v="${esc(v)}">${t}</button>`;
const sm=(t,c='')=>`<small class="${c}">${t}</small>`;
const cab0=(h,p='')=>`<div class="top"><h2>${h}</h2>${p?`<p>${p}</p>`:''}</div>`;
const sel=(id,l,ops,cur)=>`<label class="sel" for="${id}">${l}<select id="${id}" data-k="${id}">${ops.map(([v,t])=>`<option value="${esc(v)}" ${v===cur?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
const pl=(n,a,b)=>n+' '+(n===1?a:b);
const SEM=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const dd=d=>d.slice(8,10)+'/'+d.slice(5,7),dia=d=>SEM[new Date(d+'T12:00:00').getDay()],Mai=t=>t[0].toUpperCase()+t.slice(1);
const chegar=h=>String(+h.slice(0,2)-1).padStart(2,'0')+h.slice(2);
const zap=(t,n='')=>'https://wa.me/'+(n?'55'+n:'')+'?text='+encodeURIComponent(t);
const fone=w=>w?`(${w.slice(0,2)}) ${w.slice(2,7)}-${w.slice(7)}`:'Não tem';

let E=null;            // o que o banco deixou esta pessoa ver
let U={tela:'abrindo',modo:'servir',eu:null,t:'minhas',m:'',mm:'',d:'',err:'',conv:null,cinfo:null,ft:null,quadro:true,tr:null,ops:null,q:'',ab:'',link:null,av:null,nova:false};
let fotos={};

const nome=p=>E.P[p]?.nome||p;
const menor=p=>{const n=E.D[p]?.nascimento;if(!n)return false;return `${+n.slice(0,4)+18}${n.slice(4)}`>E.q.hoje};
const filhos=()=>E.q.ids.filter(p=>p!==E.q.eu);
const minDe=p=>E.min.filter(m=>E.membros.some(x=>x.pessoa===p&&x.ministerio===m.id));
const M=m=>E.min.find(x=>x.id===m)?.nome||m;
const pic=(p,c='')=>fotos[p]?`<img class="pic ${c}" src="${esc(fotos[p])}" alt="Foto de ${esc(nome(p))}">`:`<i class="pic none ${c}" aria-hidden="true">${esc(nome(p).split(' ').map(x=>x[0]).slice(0,2).join(''))}</i>`;
const func=(x)=>x.funcao&&x.funcao!==M(x.ministerio)?x.funcao:'';

async function q(p){const{data,error}=await p;if(error)throw error;return data}
async function carregar(){
 const eu=await q(db.rpc('quem_sou'));if(!eu.eu){E=null;return false}
 const ini=eu.hoje.slice(0,8)+'01',T=(t,f=x=>x)=>q(f(db.from(t).select('*')));
 const[pes,dad,mem,lid,min,cul,esa,mes,avi,tro,aut,rsp]=await Promise.all([T('pessoas'),T('dados'),T('membros'),T('lideres'),T('ministerios',x=>x.order('ordem')),T('cultos',x=>x.gte('data',ini).order('data')),T('escala',x=>x.gte('data',ini).order('ordem').limit(1000)),T('meses'),T('avisos',x=>x.order('id',{ascending:false}).limit(60)),T('trocas',x=>x.order('id',{ascending:false}).limit(200)),T('autorizacoes'),T('responsaveis')]);
 E={q:eu,P:Object.fromEntries(pes.map(p=>[p.id,p])),D:Object.fromEntries(dad.map(p=>[p.pessoa,p])),membros:mem.filter(x=>!x.ate||x.ate>=eu.hoje),lid,min,cul,esc:esa,mes,avi,tro,A:Object.fromEntries(aut.map(a=>[a.pessoa,a])),rsp};
 if(!E.q.ids.includes(U.eu))U.eu=E.q.eu;
 if(U.modo==='liderar'&&!E.q.lidera.length||U.modo==='geral'&&!E.q.geral){U.modo='servir';U.t='minhas'}
 return true}
async function carregarFotos(){try{const l=await q(db.from('fotos').select('pessoa,img'));fotos=Object.fromEntries(l.map(x=>[x.pessoa,x.img]));}catch{}}
async function abrir(){
 const h=location.hash.match(/^#convite=([0-9a-f]{64})$/);
 if(h){U.conv=h[1];U.tela='convite';try{U.cinfo=(await q(db.rpc('ver_convite',{t:U.conv})))[0]||null}catch{U.cinfo=undefined}draw(1);return}
 const{data:{session}}=await db.auth.getSession();
 if(!session){U.tela='entrar';draw(1);return}
 try{if(!await carregar()){await db.auth.signOut();U.tela='entrar';U.err='Este acesso não está ligado a ninguém do voluntariado. Fale com o seu líder.';draw(1);return}
  await carregarFotos();U.tela='app';draw(1)}
 catch(e){U.tela='falha';draw(1)}}
async function recarregar(){try{if(await carregar()){await carregarFotos();draw()}}catch{}}

// ---------- entrada
const campo=(id,l,t,x='')=>`<label for="${id}">${l}<input id="${id}" name="${id}" type="${t}" ${x} required></label>`;
const erro=()=>U.err?`<p class="errm" role="alert">${esc(U.err)}</p>`:'';
function vEntrar(){return `<div class="stk">${cab0('Entrar','Use o seu WhatsApp e a senha que você criou.')}<form data-f="entrar">${campo('fone','WhatsApp, com DDD','tel','autocomplete="username" inputmode="numeric" placeholder="85 90000-0000"')}${campo('senha','Senha','password','autocomplete="current-password"')}${erro()}<button class="b1">Entrar</button></form>
 <details><summary>Esqueci a senha</summary><p>Peça um novo convite ao seu líder, pelo WhatsApp. Com ele você cria outra senha.</p></details><details><summary>Ainda não tenho acesso</summary><p>O acesso é só por convite. O seu líder envia um link que é só seu.</p></details></div>`}
function vConvite(){const c=U.cinfo;
 if(!c)return `<div class="lock">${svg(I.lock,64)}<h2>${c===undefined?'Não consegui abrir o convite':'Este convite não vale mais'}</h2><p>${c===undefined?'Confira a internet e tente de novo.':'Ele já foi usado ou venceu. Peça um novo ao seu líder.'}</p></div>${btn('irentrar','Já tenho senha: entrar','','b2 wide')}`;
 return `<div class="stk">${cab0('Olá, '+esc(c.pessoa)+'!','Crie a sua senha. Nas próximas vezes, você entra com o seu WhatsApp de final '+esc(c.final)+' e esta senha.')}<form data-f="convite"><input type="text" name="u" autocomplete="username" value="final ${esc(c.final)}" hidden>${campo('s1','Nova senha','password','autocomplete="new-password" minlength="8"')}${campo('s2','Repita a nova senha','password','autocomplete="new-password" minlength="8"')}<p class="note">Use 8 caracteres ou mais. Não use a senha do seu banco.</p>${erro()}<button class="b1">Criar senha e entrar</button></form></div>`}

// ---------- autorização e foto
const AUT=[['O que fica guardado','Nome, foto, data de nascimento, estado civil e WhatsApp, a escala e os registros da liderança sobre o servir.'],['Para que serve','Só para organizar as escalas, os avisos e os aniversários do voluntariado.'],['Quem vê','O líder do ministério e o líder geral veem os dados. A equipe vê o nome, a foto e o dia do aniversário, sem o ano.'],['Você pode mudar de ideia','Para corrigir ou apagar os dados, fale com o seu líder.']];
const autTxt=()=>`<dl class="aut">${AUT.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
function passo(){const p=U.eu,f=p!==E.q.eu;
 if(!E.A[p]){if(!f&&menor(p))return cab0('Falta a autorização','Como você é menor de idade, o seu pai ou a sua mãe autoriza o uso dos seus dados pelo aplicativo deles.')+btn('atualizar','Já autorizaram','','b1 wide');
  return cab0(f?'Autorizar os dados de '+esc(p):'Seus dados e sua foto','Leia antes de continuar.')+`<div class="min">${autTxt()}</div><button class="opt mi ck" data-a="quadro" aria-pressed="${U.quadro}"><i>${U.quadro?svg(I.ok,20):''}</i><span><b>Usar a foto no quadro de aniversário</b>O quadro vai para o grupo do ministério no WhatsApp. É opcional.</span></button>${btn('autorizar',f?'Autorizo o uso dos dados de '+esc(p):'Autorizo o uso dos meus dados',p,'b1 wide')}<p class="note">Sem esta autorização, não dá para usar o aplicativo.</p>`}
 if(!fotos[p]||U.ft||U.nova)return cab0(f?'Foto de '+esc(p):'Sua foto','Ela ajuda a equipe a se conhecer.')+fotoBox(p,f);
 return ''}
function fotoBox(p,f){return U.ft?`<div class="face"><img class="pic big" src="${U.ft}" alt="Foto escolhida"><h3>${f?'Dá para ver bem o rosto de '+esc(p)+'?':'Dá para ver bem o seu rosto?'}</h3>${btn('fotook','Sim, usar esta foto',p,'b1 wide')}${fbtn('Escolher outra','b2')}</div>`
 :`<div class="alert rosto"><b>Só vale foto com o rosto visível</b><p>De frente, com boa luz e sem outras pessoas. Não vale paisagem, desenho, óculos escuros nem rosto coberto.</p></div><div class="face">${pic(p,'big')}${fbtn('Escolher foto do celular','b1')}${U.nova?btn('fotonao','Cancelar','','b2 wide'):''}</div>`}
const fbtn=(t,c)=>`<div class="cam"><label class="${c} file" for="foto">${svg(I.cam,22)}${t}<input type="file" id="foto" accept="image/*"></label></div>`;

// ---------- escala
const linha=(x,acao)=>`<div class="pp ${E.q.ids.includes(x.pessoa)?'eu':''}">${pic(x.pessoa)}<span>${esc(nome(x.pessoa))}${E.D[x.pessoa]&&!E.D[x.pessoa].termo?'<br>'+sm('Termo pendente'):''}</span>${acao?acao(x):''}</div>`;
function grupo(l,acao,comMin){const g={};for(const x of l)(g[(comMin?M(x.ministerio)+(func(x)?', '+func(x):''):func(x))]??=[]).push(x);
 return Object.entries(g).map(([k,v])=>`<div class="ln2">${k?`<b>${esc(k)}</b>`:''}${v.map(x=>linha(x,acao)+(U.tr===x.id?painel(x):'')).join('')}</div>`).join('')}
const cab=c=>`<h3>${dd(c.data)}, ${dia(c.data)}<span>Culto às ${c.hora}</span></h3>`;
function porCulto(l,acao,comMin){const c=E.cul.filter(c=>l.some(x=>x.data===c.data)),f=c.filter(x=>x.data>=E.q.hoje),a=c.filter(x=>x.data<E.q.hoje);const bx=c=>`<section class="cu ${c.data<E.q.hoje?'past':''}">${cab(c)}${grupo(l.filter(x=>x.data===c.data),c.data>=E.q.hoje?acao:null,comMin)}</section>`;
 return (f.map(bx).join('')||'<p class="note">Nenhum culto pela frente nesta escala.</p>')+(a.length?`<details><summary>Cultos que já passaram (${a.length})</summary><div class="stk">${a.map(bx).join('')}</div></details>`:'')}
// Quem pode entrar no lugar: o banco devolve só quem está livre e não gera conflito
function painel(x){const lid=U.modo!=='servir',o=U.ops;
 return `<div class="pick">${!o?'<p>Procurando quem está livre…</p>':`<h3>${lid?'Quem entra no lugar de '+esc(x.pessoa)+'?':'Com quem você já combinou?'}</h3>${lid?'':'<p class="note">Combine antes com a pessoa. O líder aprova ou não.</p>'}${x.ministerio==='rec'?'<p class="note">Na Recepção, a troca vale para o casal.</p>':''}${o.length?`<ul class="list">${o.map(p=>`<li class="it">${pic(p.pessoa)}<div><b>${esc(p.nome)}</b>${p.excede?sm('Passa da metade dos cultos do mês','why'):sm('Livre neste dia','good')}</div>${btn(lid?'trocar':'pedir',lid?'Colocar':'Pedir',x.id+'|'+p.pessoa)}</li>`).join('')}</ul>`:'<p>Ninguém está livre neste dia sem gerar conflito.</p>'}`}${btn('fechar','Cancelar','','b2 wide')}</div>`}
const btTroca=t=>x=>btn('abrirtroca',t,x.id,'b2');

function vMinhas(){const p=U.eu,f=p!==E.q.eu,l=E.esc.filter(x=>x.pessoa===p),fut=l.filter(x=>x.data>=E.q.hoje).sort((a,b)=>a.data<b.data?-1:1),x=fut[0];
 const fev=E.mes.find(m=>m.abre&&m.fecha&&m.fecha>=E.q.hoje&&!m.divulgada),ped=E.tro.filter(t=>t.de===p&&t.st!=='fora'&&t.data>=E.q.hoje);
 const c=x&&E.cul.find(c=>c.data===x.data),hj=x&&fut.filter(y=>y.data===x.data);
 return `<div class="who">${pic(p)}<div><h2>${f?esc(nome(p)):'Olá, '+esc(p)+'!'}</h2><p class="note">${pl(new Set(fut.map(x=>x.data)).size,'culto','cultos')} pela frente</p></div></div>`+
 (E.D[p]&&!E.D[p].termo?`<div class="alert"><b>Falta o termo de voluntariado</b><p>${menor(p)?'O pai ou a mãe assina.':'Assine pelo link.'} Depois, avise o seu líder.</p><p style="margin-top:10px"><a class="b1 wide go" href="${TERMO}" target="_blank" rel="noopener">Preencher o termo</a></p></div>`:'')+
 (x?`<section class="prox"><p class="q">${x.data===E.q.hoje?'É hoje':'Próxima vez de servir'}</p><h2>${Mai(dia(x.data))}, ${dd(x.data)}</h2>${hj.map(y=>`<p><b>${esc(M(y.ministerio))}</b>${func(y)?', '+esc(func(y)):''}</p>`).join('')}<p>${hj.some(y=>y.funcao==='Abertura')?`Abertura às ${dia(x.data)==='quinta'?'17:30':'08:30'}`:`Chegar às <b>${chegar(c.hora)}</b>`}. Culto às ${c.hora}.</p></section>`:`<div class="tip">${f?esc(p)+' não está':'Você não está'} na escala dos próximos cultos.</div>`)+
 (ped.length?`<div><h3>Trocas pedidas</h3><ul class="list">${ped.map(t=>`<li class="it"><div><b>${dd(t.data)}, ${esc(M(t.ministerio))}</b>${sm(esc(t.para)+' no lugar de '+esc(t.de))}${sm(t.st==='pend'?'Esperando o líder':t.st==='ok'?'Aprovada':'Não aprovada'+(t.motivo?': '+esc(t.motivo):''),t.st==='ok'?'good':t.st==='nao'?'why':'')}</div>${t.st==='pend'?btn('cancelar','Cancelar',t.id,'b2'):''}</li>`).join('')}</ul></div>`:'')+
 (fut.length?`<div class="stk"><h3>${f?'Todos os dias de '+esc(p):'Todos os meus dias'}</h3>${porCulto(fut,x=>E.tro.some(t=>t.escala===x.id&&t.st==='pend')?sm('Troca pedida'):btn('abrirtroca','Trocar',x.id,'b2'),true)}${btn('agenda','Colocar na agenda do celular',p,'b2 wide')}</div>`:'')+
 (fev?`<div class="tip"><b>Escala de ${MES[+fev.mes.slice(5,7)-1]}:</b> você informa os seus dias de ${dd(fev.abre)} a ${dd(fev.fecha)}, aqui no aplicativo.</div>`:'')}
function vMin(ids,acao,txt){if(!ids.length)return '<p class="note">Nenhum ministério por enquanto.</p>';if(!ids.includes(U.m))U.m=ids[0];const l=E.esc.filter(x=>x.ministerio===U.m);
 return cab0('Escala do ministério',txt)+(ids.length>1?sel('m','Ministério',ids.map(i=>[i,M(i)]),U.m):`<h3>${esc(M(U.m))}</h3>`)+(acao?`<a class="b2 wide go" href="${zap(texto(l,M(U.m)))}" target="_blank" rel="noopener">Compartilhar no WhatsApp</a>`:'')+(l.length?porCulto(l,acao):'<p class="note">Ainda não há escala deste ministério.</p>')}
function texto(l,t){return `*TRIGO SUL | ${t.toUpperCase()}*\n`+E.cul.filter(c=>c.data>=E.q.hoje&&l.some(x=>x.data===c.data)).map(c=>{const g={};for(const x of l.filter(x=>x.data===c.data))(g[func(x)]??=[]).push(nome(x.pessoa));return `\n*${dd(c.data)}, ${dia(c.data)}, ${c.hora}*\n`+Object.entries(g).map(([k,v])=>(k?k+': ':'')+v.join(', ')).join('\n')}).join('\n')+'\n\nChegar 1h antes do culto. Qualquer imprevisto, informar à liderança.'}
function textoDia(c){const l=E.esc.filter(x=>x.data===c.data);return `*TRIGO SUL | ESCALA DO CULTO*\n${Mai(dia(c.data))}, ${dd(c.data)}, ${c.hora}\n`+E.min.map(m=>{const g={};for(const x of l.filter(x=>x.ministerio===m.id))(g[func(x)]??=[]).push(nome(x.pessoa));const k=Object.entries(g);return k.length?`\n*${m.nome}*\n`+k.map(([a,v])=>(a?a+': ':'')+v.join(', ')).join('\n'):''}).filter(Boolean).join('\n')+'\n\nChegar 1h antes do culto. Qualquer imprevisto, informar à liderança.'}

// ---------- avisos
function vAvisos(lid){const l=E.avi.filter(a=>a.st==='ok'&&(!a.ate||a.ate>=E.q.hoje)&&(!lid||E.q.geral&&U.modo==='geral'||a.por===E.q.eu||!a.ministerio||E.q.lidera.includes(a.ministerio))),pend=lid?E.avi.filter(a=>a.st==='pend'&&(U.modo==='geral'||a.por===E.q.eu)):[];
 const item=a=>`<li class="it"><div><small class="tag">${a.ministerio?esc(M(a.ministerio)):'Aviso geral'}</small><b>${esc(a.titulo)}</b><p style="white-space:pre-line;overflow-wrap:anywhere">${esc(a.texto)}</p>${sm(esc(nome(a.por))+', '+dd(a.em)+(a.ate?'. No ar até '+dd(a.ate):''))}</div>${a.st==='pend'&&U.modo==='geral'?`<div class="acts">${btn('avsim','Aprovar',a.id)}${btn('avnao','Não aprovar',a.id,'b2')}</div>`:lid&&(U.modo==='geral'||a.por===E.q.eu)?btn('avfora','Retirar',a.id,'b2'):''}</li>`;
 const ms=U.modo==='geral'?E.min.map(m=>m.id):E.q.lidera;
 return cab0('Avisos')+(lid?(U.av?`<form class="min" data-f="aviso"><h3>Novo aviso</h3><label for="avm" class="sel">Para quem<select id="avm" name="m"><option value="">Todos os voluntários</option>${ms.map(m=>`<option value="${m}">${esc(M(m))}</option>`).join('')}</select></label>${campo('tit','Título','text','maxlength="120"')}<label for="txt">Mensagem<textarea id="txt" name="txt" maxlength="2000" required></textarea></label><label for="ate">Sai do ar em (opcional)<input type="date" id="ate" name="ate" min="${E.q.hoje}"></label>${erro()}<button class="b1">${U.modo==='geral'?'Colocar no ar':'Enviar para aprovação'}</button>${btn('avform','Cancelar','','b2" type="button')}</form>`:btn('avform','Escrever um aviso','1','b1 wide')):'')+
 (pend.length?`<div><h3>Esperando aprovação</h3><ul class="list">${pend.map(item).join('')}</ul></div>`:'')+(l.length?`<ul class="list">${l.map(item).join('')}</ul>`:'<p class="note">Nenhum aviso no momento.</p>')}

// ---------- perfil
function vPerfil(){const p=U.eu,f=p!==E.q.eu,d=E.D[p];
 return cab0(f?'Perfil de '+esc(p):'Meu perfil')+`<div class="face">${pic(p,'big')}<h3>${esc(d.completo)}</h3>${btn('novafoto','Trocar a foto','','b2')}</div><div class="min">${dados(p)}</div>
 <div class="min"><h3>Ministérios</h3><p>${minDe(p).map(m=>esc(m.nome)).join(', ')||'Nenhum'}</p></div>
 <div class="min"><h3>Termo de voluntariado</h3><p class="${d.termo?'ver':'errm'}">${d.termo?svg(I.ok,18)+'<span>Assinado</span>':'Falta assinar'}</p></div>
 <details><summary>Autorização de dados e fotos</summary><div class="min">${autTxt()}<p>Foto no quadro de aniversário: <b>${E.A[p]?.quadro?'sim':'não'}</b></p>${f||!menor(p)?btn('mudaquadro',E.A[p]?.quadro?'Não usar a foto no quadro':'Usar a foto no quadro',p,'b2 wide'):''}</div></details>
 ${f?'':`<details><summary>Trocar a senha</summary><form class="min" data-f="senha">${campo('n1','Nova senha','password','autocomplete="new-password" minlength="8"')}${campo('n2','Repita a nova senha','password','autocomplete="new-password" minlength="8"')}${erro()}<button class="b1">Salvar a nova senha</button></form></details>`}`}
const dados=p=>{const d=E.D[p],pais=E.rsp.filter(r=>r.filho===p).map(r=>r.pai);return `<dl>${[['Nome completo',d.completo],['Nascimento',dd(d.nascimento)+'/'+d.nascimento.slice(0,4)],['WhatsApp',fone(d.whatsapp)],...(pais.length&&menor(p)?[['Pais, com acesso',pais.join(' e ')]]:[]),['Estado civil',d.civil||'Não informado'],['Uso dos dados',E.A[p]?'Autorizado em '+dd(E.A[p].em):'Falta autorizar']].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`};

// ---------- equipe e convites
const podeConv=p=>E.D[p]?.proprio&&(E.q.geral||!E.lid.some(l=>l.pessoa===p)&&!E.P[p].geral&&!E.q.ids.includes(p));
function vEquipe(ids){const geral=U.modo==='geral';let l=geral?Object.keys(E.P):E.membros.filter(x=>x.ministerio===U.m).map(x=>x.pessoa);
 if(!geral){if(!ids.includes(U.m))U.m=ids[0];l=E.membros.filter(x=>x.ministerio===U.m).map(x=>x.pessoa)}
 l=[...new Set(l)].filter(p=>E.P[p]&&E.D[p]).sort((a,b)=>nome(a).localeCompare(nome(b),'pt'));
 const ent=p=>E.D[p].entrou||!E.D[p].proprio&&E.A[p],n=l.filter(ent).length,b=U.q.trim().toLowerCase();if(b)l=l.filter(p=>(nome(p)+' '+E.D[p].completo).toLowerCase().includes(b));
 return cab0('Equipe',`${n} de ${pl(geral?Object.keys(E.D).length:new Set(E.membros.filter(x=>x.ministerio===U.m).map(x=>x.pessoa)).size,'pessoa já entrou','pessoas já entraram')}. Toque no nome para ver os dados.`)+(geral||ids.length<2?'':sel('m','Ministério',ids.map(i=>[i,M(i)]),U.m))+`<label class="sel" for="busca">Procurar pelo nome<input type="search" id="busca" value="${esc(U.q)}"></label><div class="mins">${l.map(p=>{const o=U.ab===p,d=E.D[p];return `<button class="opt mi" data-a="ficha" data-v="${esc(p)}" aria-expanded="${o}">${pic(p)}<span><b>${esc(nome(p))}</b>${ent(p)?'Já entrou':d.proprio?'Ainda não entrou':'Acesso pelos pais'}${d.termo?'':'. Termo pendente'}</span></button>${o?`<div class="min">${dados(p)}<p>${minDe(p).map(m=>esc(m.nome)).join(', ')}</p>${U.link?.p===p?`<div class="tip">Convite de ${esc(p)} pronto. Vale 7 dias e funciona uma vez só.</div><a class="b1 wide go" href="${zap(U.link.t,d.whatsapp)}" target="_blank" rel="noopener">Enviar no WhatsApp de ${esc(p)}</a>${btn('copiar','Copiar a mensagem','','b2 wide')}`:podeConv(p)?btn('convidar',d.entrou?'Perdeu a senha: novo convite':'Criar convite',p,'b1 wide'):`<p class="note">${!d.proprio?'Usa o acesso pelo aplicativo dos pais.':'O convite de líder é enviado pelo líder geral.'}</p>`}</div>`:''}`}).join('')||'<p class="note">Ninguém com esse nome.</p>'}</div>`}

// ---------- pedidos
const pedidos=()=>E.tro.filter(t=>t.st==='pend'&&t.data>=E.q.hoje&&(U.modo==='geral'||E.q.lidera.includes(t.ministerio)));
function lPedidos(){const l=pedidos();return l.length?`<ul class="list">${l.map(t=>`<li class="it">${pic(t.para)}<div><b>${esc(nome(t.para))} no lugar de ${esc(nome(t.de))}</b>${sm(dd(t.data)+', '+dia(t.data)+'. '+esc(M(t.ministerio)))}</div><div class="acts">${btn('trsim','Aprovar',t.id)}${btn('trnao','Não aprovar',t.id,'b2')}</div></li>`).join('')}</ul>`:''}
const vPedidos=()=>cab0('Pedidos de troca','O voluntário combina com o colega e o pedido chega aqui.')+(lPedidos()||'<p class="note">Nenhum pedido esperando você.</p>');

// ---------- líder geral
function conflitos(){const r=[];for(const c of E.cul.filter(c=>c.data>=E.q.hoje)){const g={};for(const x of E.esc.filter(x=>x.data===c.data&&x.ministerio!=='abf'))(g[x.pessoa]??=new Set).add(x.ministerio);for(const p in g)if(g[p].size>1)r.push([c.data,p,[...g[p]].map(M).join(' e ')])}return r}
function vInicio(){const av=E.avi.filter(a=>a.st==='pend'),pd=pedidos(),n=pd.length+av.length,c=conflitos(),D=Object.values(E.D),pr=D.filter(d=>d.proprio),st=D.filter(d=>!d.termo&&E.esc.some(x=>x.pessoa===d.pessoa&&x.data>=E.q.hoje)),prox=E.cul.find(c=>c.data>=E.q.hoje&&E.esc.some(x=>x.data===c.data));
 return `<section class="wait ${n?'':'ok'}"><h2>${n?'Esperando você <u>'+n+'</u>':svg(I.ok,22)+'Tudo em dia'}</h2>${n?(pd.length?`<button data-a="t" data-v="pedidos">${svg(I.swap)}<span><b>Trocas pedidas</b>Aprovar ou não</span><u>${pd.length}</u></button>`:'')+(av.length?`<button data-a="t" data-v="avisos">${svg(I.bell)}<span><b>Avisos dos líderes</b>Aprovar ou não</span><u>${av.length}</u></button>`:''):'<p>Nada depende de você agora.</p>'}</section>
 <div class="nums"><p><b>${pr.filter(d=>d.entrou).length}</b>de ${pr.length} já entraram</p><p><b>${new Set(E.esc.filter(x=>x.data>=E.q.hoje).map(x=>x.pessoa)).size}</b>pessoas na escala</p><p><b>${c.length}</b>em dois ministérios no mesmo dia</p></div>
 ${prox?`<button class="opt mi" data-a="verculto" data-v="${prox.data}">${svg(I.cal,30)}<span><b>Próximo culto: ${dia(prox.data)}, ${dd(prox.data)}</b>Ver a escala completa e compartilhar</span></button>`:''}
 ${c.length?`<details><summary>Quem está em dois ministérios no mesmo dia</summary><ul class="list">${c.map(([d,p,t])=>`<li class="it">${pic(p)}<div><b>${dd(d)}, ${esc(nome(p))}</b>${sm(esc(t))}</div></li>`).join('')}</ul></details>`:''}
 ${st.length?`<div><h3>Na escala com o termo pendente</h3><ul class="list">${st.map(d=>`<li class="it">${pic(d.pessoa)}<div><b>${esc(nome(d.pessoa))}</b>${sm([...new Set(E.esc.filter(x=>x.pessoa===d.pessoa&&x.data>=E.q.hoje).map(x=>dd(x.data)))].join(', '),'why')}</div></li>`).join('')}</ul></div>`:''}
 <button class="opt mi" data-a="t" data-v="carga">${svg(I.bars,30)}<span><b>Carga do mês</b>Quantos cultos cada pessoa serve</span></button>`}
function vCultos(){const l=E.cul.filter(c=>E.esc.some(x=>x.data===c.data));if(!l.length)return cab0('Cultos')+'<p class="note">Ainda não há escala.</p>';if(!l.some(c=>c.data===U.d))U.d=(l.find(c=>c.data>=E.q.hoje)||l[0]).data;const c=l.find(c=>c.data===U.d);
 return cab0('Escala do culto')+sel('d','Culto',l.map(c=>[c.data,dd(c.data)+', '+dia(c.data)]),U.d)+`<a class="b1 wide go" href="${zap(textoDia(c))}" target="_blank" rel="noopener">Compartilhar no WhatsApp</a><section class="cu">${cab(c)}${E.min.map(m=>grupo(E.esc.filter(x=>x.data===c.data&&x.ministerio===m.id),c.data>=E.q.hoje?btTroca('Trocar'):null,true)).join('')}</section>`}
function vCarga(){const ms=[...new Set(E.cul.filter(c=>E.esc.some(x=>x.data===c.data)).map(c=>c.data.slice(0,7)))];if(!ms.includes(U.mm))U.mm=ms[0]||'';const tot=E.cul.filter(c=>c.data.startsWith(U.mm)).length,g={};
 for(const x of E.esc.filter(x=>x.data.startsWith(U.mm)&&x.ministerio!=='abf'))(g[x.pessoa]??=new Set).add(x.data);const l=Object.entries(g).map(([p,s])=>[p,s.size]).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'pt')),fora=Object.values(E.P).filter(p=>p.situacao==='ativo'&&!E.esc.some(x=>x.pessoa===p.id&&x.data.startsWith(U.mm)));
 return btn('t','Voltar','inicio','b2')+cab0('Carga do mês',`${tot} cultos no mês. A linha branca marca a metade. Abertura e Fechamento não conta.`)+(ms.length>1?sel('mm','Mês',ms.map(m=>[m,MES[+m.slice(5)-1]]),U.mm):'')+`<div class="load">${l.map(([p,n])=>`<div><span>${esc(nome(p))}</span><div class="bar ${n>tot/2?'over':''}"><i style="width:${n/tot*100}%"></i></div><b>${n}</b></div>`).join('')}</div>${fora.length?`<div class="min"><h3>Sem servir neste mês</h3><p>${fora.map(p=>esc(p.nome)).join(', ')}</p></div>`:''}`}

// ---------- desenho
const ABAS={servir:()=>[['minhas','Minha escala','cal'],['min','Ministério','team'],['avisos','Avisos','bell'],['perfil','Perfil','user']],
 liderar:()=>[['escala','Escala','cal'],['equipe','Equipe','team'],['pedidos','Trocas','swap',pedidos().length],['lavisos','Avisos','bell']],
 geral:()=>[['inicio','Início','list',pedidos().length+E.avi.filter(a=>a.st==='pend').length],['cultos','Cultos','cal'],['equipe','Equipe','team'],['avisos','Avisos','bell']]};
function draw(up){const s=$('scr');$('sair').hidden=U.tela!=='app';let h='',b='',t='';
 if(U.tela==='entrar')h=vEntrar();else if(U.tela==='convite')h=vConvite();else if(U.tela==='falha')h=cab0('Sem conexão','Não consegui falar com o banco de dados. Confira a internet.')+btn('tentar','Tentar de novo','','b1 wide');else if(U.tela==='app'){
  const modos=[['servir','Servir'],...(E.q.lidera.length?[['liderar','Liderar']]:[]),...(E.q.geral?[['geral','Líder geral']]:[])],fs=filhos();
  if(modos.length>1)b=`<div class="roles" style="grid-template-columns:repeat(${modos.length},1fr)" role="group" aria-label="Modo">${modos.map(([k,n])=>`<button data-a="modo" data-v="${k}" aria-pressed="${U.modo===k}">${n}</button>`).join('')}</div>`;
  if(U.modo==='servir'&&fs.length)h+=`<div class="fam"><p>Usar o acesso de</p><div>${E.q.ids.slice().sort(a=>a===E.q.eu?-1:1).map(p=>`<button data-a="fam" data-v="${esc(p)}" aria-pressed="${U.eu===p}">${pic(p)}<span><b>${p===E.q.eu?'Eu':esc(p)}</b><small class="${E.A[p]?'':'w'}">${E.A[p]?p===E.q.eu?esc(p):'Acesso dos pais':'Falta autorizar'}</small></span></button>`).join('')}</div></div>`;
  const g=U.modo==='servir'||!E.A[E.q.eu]||!fotos[E.q.eu]?(U.modo!=='servir'&&(U.eu=E.q.eu),passo()):'';
  if(g)h+=g;else{const L=ABAS[U.modo]();
   const V={minhas:vMinhas,min:()=>vMin(minDe(U.eu).map(m=>m.id),null,'Toda a equipe, culto por culto.'),avisos:()=>vAvisos(U.modo==='geral'),lavisos:()=>vAvisos(1),perfil:vPerfil,escala:()=>vMin(E.q.lidera,btTroca('Trocar'),'As opções de troca já vêm sem conflito com as outras escalas.'),equipe:()=>vEquipe(E.q.lidera),pedidos:vPedidos,inicio:vInicio,cultos:vCultos,carga:vCarga};
   if(!V[U.t])U.t=L[0][0];h+=V[U.t]();
   t=L.map(([k,n,i,c])=>`<button data-a="t" data-v="${k}" aria-pressed="${U.t===k}">${svg(I[i],22)}<span>${n}</span>${c?`<u aria-label="${c} esperando">${c}</u>`:''}</button>`).join('')}}
 s.innerHTML=h;$('bar').innerHTML=b;$('tabs').innerHTML=t;$('tabs').hidden=!t;if(up)scrollTo(0,0)}
let tt;function say(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,4500)}
const msg=e=>/fetch|network|Failed/i.test(e?.message||'')?'Sem internet. Tente de novo.':e?.message||'Não deu certo. Tente de novo.';
async function faz(fn,ok){document.body.classList.add('busy');try{await fn();await carregar();if(ok)say(ok)}catch(e){say(msg(e))}finally{document.body.classList.remove('busy')}draw()}
const rpc=(f,a)=>q(db.rpc(f,a));

function agenda(p){const l=E.esc.filter(x=>x.pessoa===p&&x.data>=E.q.hoje),z=s=>s.replace(/[-:]/g,'');const g={};for(const x of l)(g[x.data]??=[]).push(M(x.ministerio));
 const ev=Object.entries(g).map(([d,m])=>{const h=E.cul.find(c=>c.data===d).hora,f=String(+h.slice(0,2)+2).padStart(2,'0')+h.slice(2);return ['BEGIN:VEVENT','UID:'+d+'-'+encodeURIComponent(p)+'@escalas-trigo-sul','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART;TZID=America/Fortaleza:'+z(d)+'T'+z(chegar(h))+'00','DTEND;TZID=America/Fortaleza:'+z(d)+'T'+z(f)+'00','SUMMARY:Servir: '+m.join(' e ')+(p===E.q.eu?'':' ('+p+')'),'LOCATION:Trigo Sul','BEGIN:VALARM','TRIGGER:-PT3H','ACTION:DISPLAY','DESCRIPTION:Servir na Trigo Sul','END:VALARM','END:VEVENT'].join('\r\n')});
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Trigo Sul//Escalas//PT','BEGIN:VTIMEZONE','TZID:America/Fortaleza','BEGIN:STANDARD','DTSTART:19700101T000000','TZOFFSETFROM:-0300','TZOFFSETTO:-0300','END:STANDARD','END:VTIMEZONE',...ev,'END:VCALENDAR'].join('\r\n')],{type:'text/calendar'}));a.download='minha-escala.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}

const ACT={
 t(v){U.t=v;U.tr=U.ops=U.link=null;U.av=null;U.err='';U.ab='';U.q='';draw(1)},
 modo(v){U.modo=v;U.eu=E.q.eu;ACT.t(ABAS[v]()[0][0])},
 fam(v){U.eu=v;U.ft=null;U.nova=false;U.quadro=true;U.m='';if(U.t!=='perfil')U.t='minhas';draw()},
 verculto(v){U.d=v;ACT.t('cultos')},
 quadro(){U.quadro=!U.quadro;draw()},
 autorizar:p=>faz(()=>rpc('autorizar',{p,no_quadro:U.quadro}),'Autorização registrada'),
 mudaquadro:p=>faz(()=>rpc('autorizar',{p,no_quadro:!E.A[p].quadro}),'Escolha salva'),
 fotook:p=>faz(async()=>{await rpc('salvar_foto',{p,imagem:U.ft});fotos[p]=U.ft;U.ft=null;U.nova=false},'Foto salva'),
 novafoto(){U.nova=true;draw(1)},fotonao(){U.nova=false;U.ft=null;draw()},
 atualizar:()=>faz(async()=>{}),
 async abrirtroca(v){U.tr=+v;U.ops=null;draw();try{U.ops=await rpc('opcoes',{e:U.tr})}catch(e){U.tr=null;say(msg(e))}draw()},
 fechar(){U.tr=U.ops=null;draw()},
 trocar(v){const[e,...n]=v.split('|');U.tr=U.ops=null;return faz(()=>rpc('trocar',{e:+e,novo:n.join('|')}),'Troca feita. A escala já está atualizada')},
 pedir(v){const[e,...n]=v.split('|');U.tr=U.ops=null;return faz(()=>rpc('pedir_troca',{e:+e,novo:n.join('|')}),'Pedido enviado ao líder')},
 cancelar:v=>faz(()=>rpc('cancelar_troca',{t:+v}),'Pedido cancelado'),
 trsim:v=>faz(()=>rpc('responder_troca',{t:+v,sim:true}),'Troca aprovada. A escala já está atualizada'),
 trnao:v=>faz(()=>rpc('responder_troca',{t:+v,sim:false}),'Pedido não aprovado'),
 avform(v){U.av=v||null;U.err='';draw()},
 avsim:v=>faz(()=>rpc('decidir_aviso',{a:+v,sim:true}),'Aviso no ar'),avnao:v=>faz(()=>rpc('decidir_aviso',{a:+v,sim:false}),'Aviso não aprovado'),avfora:v=>faz(()=>rpc('retirar_aviso',{a:+v}),'Aviso retirado'),
 ficha(v){U.ab=U.ab===v?'':v;U.link=null;draw()},
 convidar:p=>faz(async()=>{const t=await rpc('criar_convite',{p});U.link={p,t:`Olá, ${p}! A paz! Este é o seu acesso ao aplicativo de escalas da Trigo Sul. Toque no link para criar a sua senha:\n${location.origin+location.pathname}#convite=${t}\n\nEle é só seu, não repasse. Vale por 7 dias.`}},'Convite criado'),
 copiar(){navigator.clipboard.writeText(U.link.t).then(()=>say('Mensagem copiada'),()=>say('Não consegui copiar. Use o botão do WhatsApp.'))},
 agenda,
 irentrar(){history.replaceState(null,'',location.pathname);U.tela='entrar';U.err='';draw(1)},
 tentar(){U.tela='abrindo';abrir()},
 async sair(){await db.auth.signOut({scope:'local'});E=null;fotos={};Object.assign(U,{tela:'entrar',modo:'servir',t:'minhas',eu:null,err:'',link:null,ab:'',tr:null,ft:null});draw(1)}
};
const FORM={
 async entrar(f){let n=f.fone.replace(/\D/g,'');if(n.length>11&&n.startsWith('55'))n=n.slice(2);
  if(n.length!==11)throw Error('Escreva o WhatsApp com DDD, como 85 90000-0000.');
  const{error}=await db.auth.signInWithPassword({email:n+'@escalas.invalid',password:f.senha});
  if(error)throw Error(/invalid/i.test(error.message)?'WhatsApp ou senha não conferem.':msg(error));U.err='';await abrir()},
 async convite(f){if(f.s1!==f.s2)throw Error('As duas senhas precisam ser iguais.');if(/^(\d)\1+$|^12345678/.test(f.s1))throw Error('Essa senha é muito fácil. Escolha outra.');
  const r=await fetch(URL_DB+'/functions/v1/convite',{method:'POST',headers:{'Content-Type':'application/json',apikey:CHAVE},body:JSON.stringify({convite:U.conv,senha:f.s1})}),j=await r.json();
  if(!r.ok)throw Error(j.erro||'Não deu certo. Tente de novo.');
  history.replaceState(null,'',location.pathname);const{error}=await db.auth.signInWithPassword({email:j.whatsapp+'@escalas.invalid',password:f.s1});if(error){U.tela='entrar';throw Error('Senha criada. Agora entre com o seu WhatsApp.')}
  U.err='';U.conv=null;await abrir()},
 async senha(f){if(f.n1!==f.n2)throw Error('As duas senhas precisam ser iguais.');const{error}=await db.auth.updateUser({password:f.n1});if(error)throw Error(/different/i.test(error.message)?'A nova senha precisa ser diferente da atual.':msg(error));U.err='';draw();say('Senha trocada')},
 async aviso(f){const s=await rpc('escrever_aviso',{tit:f.tit,txt:f.txt,m:f.m||null,fim:f.ate||null});U.av=null;U.err='';await carregar();draw(1);say(s==='ok'?'Aviso no ar':'Aviso enviado para o líder geral aprovar')}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;ACT[b.dataset.a]?.(b.dataset.v)});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),b=f.querySelector('button.b1');b.disabled=true;document.body.classList.add('busy');try{await FORM[f.dataset.f](v)}catch(x){U.err=msg(x);const guarda={...v};draw();for(const k in guarda){const i=$('scr').querySelector(`[name="${k}"]`);if(i&&i.type!=='password')i.value=guarda[k]}const d=$('scr').querySelector('[role=alert]');d?.closest('details')?.setAttribute('open','')}finally{document.body.classList.remove('busy');b.disabled=false}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.k){U[t.dataset.k]=t.value;U.tr=U.ops=null;U.ab='';draw()}if(t.id==='foto'&&t.files[0])lerFoto(t.files[0])});
document.addEventListener('input',e=>{if(e.target.id==='busca'){U.q=e.target.value;const p=e.target.selectionStart;draw();const i=$('busca');i.focus();i.setSelectionRange(p,p)}});
function lerFoto(f){const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const c=document.createElement('canvas'),n=Math.min(im.naturalWidth,im.naturalHeight);c.width=c.height=400;c.getContext('2d').drawImage(im,(im.naturalWidth-n)/2,(im.naturalHeight-n)/2,n,n,0,0,400,400);URL.revokeObjectURL(u);U.ft=c.toDataURL('image/jpeg',.8);draw(1)};im.onerror=()=>{URL.revokeObjectURL(u);say('Não consegui abrir essa foto. Tente outra.')};im.src=u}
let visto=Date.now();document.addEventListener('visibilitychange',()=>{if(document.hidden){visto=Date.now();return}if(U.tela==='app'&&Date.now()-visto>60000&&!U.av&&!U.ft&&!U.tr)recarregar()});
addEventListener('hashchange',()=>{if(location.hash.startsWith('#convite='))abrir()});
abrir();
