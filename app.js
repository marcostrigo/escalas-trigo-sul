// Escalas Trigo Sul. Aqui só há telas e regras: os dados ficam no banco, que decide o que cada pessoa pode ver e mudar.
{
const $=i=>document.getElementById(i);
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// Cultos do mês: quintas e domingos, mais os que o líder geral acrescenta (S.cal.x), menos os cancelados (S.cal.off). S.cal.q: pessoas por ministério naquele dia.
const WD=[['Dom','Domingo'],['Seg','Segunda'],['Ter','Terça'],['Qua','Quarta'],['Qui','Quinta'],['Sex','Sexta'],['Sáb','Sábado']],NMES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
let REG=[],MES='',MM='',ANO='',NM='',FIMM='',PZ={};
// Mês que está na tela: cultos de quinta e domingo, prazo de 18 a 22 do mês anterior e divulgação no dia 28
function setMes(m){MES=m.slice(0,8);MM=m.slice(5,7);ANO=m.slice(0,4);NM=NMES[+MM-1];const n=new Date(Date.UTC(+ANO,+MM,0)).getUTCDate();FIMM=MES+n;REG=Array.from({length:n},(_,i)=>String(i+1).padStart(2,'0')).filter(d=>[0,4].includes(new Date(MES+d+'T00:00Z').getUTCDay()));
 const a=new Date(Date.UTC(+ANO,+MM-2,1)).toISOString().slice(0,8);PZ={ab:a+'18',ve:a+'20',ul:a+'22',mo:a+'23',sai:a+'28',nm:NMES[+a.slice(5,7)-1]}}
const D=[],ALL=[],THU=[],SUN=[];let HALF=4,CAL={};
const mkD=id=>{const k=new Date(MES+id+'T00:00Z').getUTCDay(),x=CAL.x?.[id]||{};return{id,w:WD[k][0],n:+id,thu:k===4,sun:k===0,no:k===0||k===6,full:WD[k][1]+', '+id+'/'+MM,sp:x.n||'',h:x.h||(k===4?CAL.h?.thu:k===0?CAL.h?.sun:'')||'',turn:x.t||(k===4?'à noite':'pela manhã')}};
function cal(c){CAL=c||{};const l=[...new Set([...REG,...Object.keys(CAL.x||{})])].filter(d=>!CAL.off?.[d]).sort().map(mkD);D.splice(0,D.length,...l);const f=(a,l)=>a.splice(0,a.length,...l.map(d=>d.id));f(ALL,D);f(THU,D.filter(d=>d.thu));f(SUN,D.filter(d=>d.sun));HALF=Math.floor(D.length/2)}


// s: funções por culto.
const M={
 abf:{n:'',s:['Abertura','Fechamento'],acc:1},
 seg:{n:'',s:['Geral','Staff']},segk:{n:'',s:['Segurança Kids']},
 start:{n:'',s:['Start','Start'],woman:1},acol:{n:'',s:['Acolhimento','Acolhimento','Acolhimento'],woman:1},
 rec:{n:'',s:['Casal','Casal'],pair:1},plaq:{n:'',s:['Plaquinhas']},
 stage:{n:'',s:['Principal','Apoio']},back:{n:'',s:['Principal','Apoio']},
 kids:{n:'',s:['Aliança','Aliança','Reino','Reino','Brasas','Brasas','Flechas','Banheiro'],thu:['Aliança','Aliança','Reino','Reino','Brasas e Flechas','Brasas e Flechas','Banheiro']},
 mid:{n:'',s:['Mídia','Mídia']},cafe:{n:'',s:['Café','Café','Café']},env:{n:'',s:['Se Envolva']}};
const R=null,V0='',lname=m=>M[m].l+(M[m].co?' e '+M[m].co:''),ehLd=(p,m)=>!!M[m]&&(M[m].li||[]).includes(p),LD=m=>ehLd(E?.eu,m)?E.eu:(M[m].li||[])[0];
const MS=Object.keys(M),slots0=(m,d)=>CAL.f?.[d]?.[m]?CAL.f[d][m]:M[m].thu&&dd(d).thu?M[m].thu:M[m].s;
// Menos pessoas: sai primeiro a função repetida. Mais pessoas: repete as funções na ordem.
const slots=(m,d)=>{const b=slots0(m,d),n=CAL.q?.[d]?.[m];if(n===undefined||n===b.length)return b;const l=[...b],u=[...new Set(b)];while(l.length>n){const i=l.findLastIndex((x,i)=>l.indexOf(x)!==i);l.splice(i<0?l.length-1:i,1)}for(let k=0;l.length<n;k++)l.push(u[k%u.length]);return l};
const P={};
const fem=p=>P[p].g==='F'&&!isKid(p);
const ok=p=>!['inter','pausa'].includes(P[p].x)&&P[p].m.length>0;
let PEOPLE=[];const POOL={};let FIXED=[],BASE={};
// Quem foi cadastrado por um líder e aprovado entra na lista junto com os demais
function sync(){if(S){S.lems??=[];S.pf??={};S.bl??={};S.rd??={};S.al??=[]}cal(S?.cal);if(U&&!ALL.includes(U.d))U.d=ALL[0];for(const p in P)if(!FIXED.includes(p))delete P[p];for(const p in S?.added)P[p]={...S.added[p]};
 // Entradas e saídas aprovadas mudam os ministérios de cada pessoa
 for(const p in P){const q=S?.mem?.[p]||{},b=BASE[p]||S.added[p].m;P[p].m=[...b,...Object.keys(q).filter(m=>!b.includes(m))].filter(m=>!(q[m]?.out&&q[m].out<MES+'01'))}
 PEOPLE=Object.keys(P).filter(ok);for(const m of MS)POOL[m]=PEOPLE.filter(p=>P[p].m.includes(m));
 if(S)for(const p of PEOPLE){S.av[p]??={};for(const m of P[p].m)S.av[p][m]??=[...ALL]}}
const naoFaz=(p,m,d,i)=>dd(d).thu&&!!P[p].nf&&P[p].nf[m]===slots(m,d)[i];
const inMem=(p,m,d)=>{const q=S.mem[p]?.[m];return !q||(!q.in||MES+d>=q.in)&&(!q.out||MES+d<=q.out)};
// Sem termo confirmado a pessoa informa os dias, mas fica fora da escala e das trocas
const signed=p=>!!S.term[p],act=()=>PEOPLE.filter(signed);
// Bloqueio por falta de foto legível: informa os dias, mas não entra na escala até a liderança liberar
const apto=p=>signed(p)&&!S.bl[p];
const pool=m=>POOL[m].filter(p=>apto(p)&&(!M[m].pair||P[p].c&&apto(P[p].c)&&P[P[p].c].m.includes(m)));
// Pai e mãe usam o acesso do filho menor pelo acesso deles, tenha ele WhatsApp ou não. Aos 18 anos, esse acesso termina.
const eraKid=p=>P[p]?.x==='menor'||!!P[p]?.k,isKid=p=>eraKid(p)&&!(S&&P[p].b&&ageAt(P[p].b)>=18),faz18=p=>(+P[p].b.slice(0,4)+18)+P[p].b.slice(4),paisOf=p=>isKid(p)?(P[p].pais||[]).filter(q=>P[q]):[],filhos=q=>PEOPLE.filter(p=>paisOf(p).includes(q)),
 // Pai ou mãe que não entra em escala: usa o aplicativo só para acompanhar o filho
 acomp=q=>!PEOPLE.includes(q)&&filhos(q).length>0;
const proprio=p=>!!P[p].pr,fora=()=>false;
const e2=l=>l.length>1?l.slice(0,-1).join(', ')+' e '+l.at(-1):l[0]||'',paisTxt=p=>e2(paisOf(p).map(q=>P[q].n));
const TERMO='https://app.zapsign.com.br/verificar/doc/45390495-9f47-4f2d-8e0f-5326173ba31e';

const PAST=[];
let S,U,E,undo=null,timer;
function dd(d){return D.find(x=>x.id===d)||mkD(d)}
const pl=(n,a,b)=>n+' '+(n===1?a:b);
const low=d=>dd(d).full.toLowerCase();
const on=d=>(dd(d).no?'no ':'na ')+low(d);
const antes=h=>String((+h.slice(0,2)+23)%24).padStart(2,'0')+h.slice(2),hTxt=d=>dd(d).h?'Culto às '+dd(d).h+'. Atenção: chegue às '+antes(dd(d).h)+'.':'Culto '+dd(d).turn+', chegue 1 hora antes.';
// Horários de abertura usados nas escalas de janeiro
const abre=(p,d,ms)=>ms.includes('abf')&&REG.includes(d)&&slots('abf',d)[team('abf',d).indexOf(p)]==='Abertura'?dd(d).thu?'17:30':'08:30':'',hQ=(p,d,ms)=>abre(p,d,ms)?'Abra às '+abre(p,d,ms)+'.':ms.join()==='abf'?'Feche depois do culto.':hTxt(d);
const spd=d=>dd(d).sp?', '+dd(d).sp:'';
const team=(m,d)=>S.a?.[m]?.[d]||[];
const can=(p,m,d)=>!S.sent[p]||S.av[p][m].includes(d);
// Abertura e Fechamento não soma no limite do mês
const days=p=>ALL.filter(d=>MS.some(m=>!M[m].acc&&team(m,d).includes(p)));
const over=()=>PEOPLE.filter(p=>days(p).length>HALF);
const pend=()=>over().filter(p=>days(p).length>okN(p));

// Parâmetros: o líder informa os do seu ministério e o líder geral os de todos. A montagem e a conferência seguem.
const parOn=()=>CAL.f?[]:S.par.filter(x=>(!x.st||x.st==='ok')&&(!x.mes||x.mes===MES.slice(0,7))),parPend=()=>S.par.filter(x=>x.st==='pend'),rmPend=()=>S.par.filter(x=>x.rm);
// Mínimo no ministério: vem antes dos outros ministérios da pessoa. Só passa da metade se o líder geral aprovou um mínimo maior.
const minOf=(p,m)=>Math.max(0,...parOn().filter(x=>x.k==='min'&&x.p===p&&x.m===m).map(x=>+x.v)),somaMin=p=>MS.filter(m=>!M[m].acc).reduce((a,m)=>a+minOf(p,m),0),
 // Quantidade no mês, somando os ministérios da pessoa (regra sem ministério)
 totOf=p=>Math.max(0,...parOn().filter(x=>x.k==='min'&&x.p===p&&!x.m).map(x=>+x.v)),maxOf=p=>Math.max(0,...parOn().filter(x=>x.k==='max'&&x.p===p).map(x=>+x.v)),minT=p=>Math.max(somaMin(p),totOf(p),maxOf(p)>HALF?maxOf(p):0),limN=p=>Math.max(HALF,minT(p)),okN=p=>Math.max(S.ok[p]||0,minT(p)),nTem=(p,m)=>m?ALL.filter(d=>team(m,d).includes(p)).length:days(p).length;
const seus=p=>P[p].m.filter(m=>!M[m].acc);
const parOf=(p,m)=>parOn().filter(x=>(x.p===p||x.k==='sep'&&x.q===p)&&(x.by==='geral'||x.by===m));
const naM=m=>(['acol','start','kids','stage','back','cafe','env'].includes(m)?'no ':m==='plaq'?'nas ':'na ')+M[m]?.n;
const parTxt=x=>x.k==='txt'?'“'+esc(x.x)+'”':({min:x.m?'pelo menos '+pl(+x.v,'culto','cultos')+' por mês '+naM(x.m):(+x.v>=ALL.length?'todos os '+ALL.length+' cultos do mês':'pelo menos '+pl(+x.v,'culto','cultos')+' por mês')+(P[x.p]&&seus(x.p).length>1?', somando '+e2(seus(x.p).map(m=>M[m].n)):''),max:'no máximo '+pl(+x.v,'culto','cultos')+' no mês'+(M[x.by]?' '+naM(x.by):''),thu:'só às quintas',sun:'só aos domingos',nao:'não serve no dia '+x.d+'/'+(x.mes||MES).slice(5,7),fora:'não serve em '+NMES[(x.mes||MES).slice(5,7)-1],sep:'não serve no mesmo culto que '+(P[x.q]?.n||'')})[x.k];
const parBad=(p,m,d)=>parOf(p,m).find(x=>x.k==='fora'||x.k==='thu'&&!dd(d).thu||x.k==='sun'&&!dd(d).sun||x.k==='nao'&&x.d===d);
const parIn=(x,p,d)=>MS.some(m=>!M[m].acc&&(x.by==='geral'||x.by===m)&&team(m,d).includes(p));
// Todas as regras num lugar só. Uma troca só vale se não criar problema novo.
function issues(avail=true){
 const r=new Map(),load={};
 for(const d of ALL){const seen={};
  for(const m of MS){const t=team(m,d);
   t.forEach((p,i)=>{
    if(!p){r.set(['vaga',m,d,i].join('|'),{m,d,t:'ninguém disponível'});return}
    if(t.indexOf(p)!==i)r.set(['dup',p,m,d].join('|'),{m,d,p,t:'está duas vezes na mesma equipe'});
    if(!M[m].acc){if(seen[p]&&seen[p]!==m&&!CAL.dx?.[p+'|'+d])r.set(['dup',p,d,m].join('|'),{m,d,p,t:'também está em '+M[seen[p]].n});seen[p]=m}
    if(S.bl[p])r.set(['bl',p,m,d].join('|'),{m,d,p,t:'está fora da escala até ter uma foto legível'});
    if(!inMem(p,m,d))r.set(['mem',p,m,d].join('|'),{m,d,p,t:'não está neste ministério nessa data'});
    if(naoFaz(p,m,d,i))r.set(['nf',p,m,d].join('|'),{m,d,p,t:'não faz '+slots(m,d)[i].toLowerCase()+' às quintas'});
    {const b=parBad(p,m,d);if(b)r.set(['par',b.id,m,d].join('|'),{m,d,p,t:'tem o parâmetro: '+parTxt(b)})}
    if(avail&&!can(p,m,d))r.set(['av',p,m,d].join('|'),{m,d,p,t:'avisou que não pode'})});
   if(M[m].woman&&t.length&&!t.some(p=>p&&fem(p)))r.set(['mulher',m,d].join('|'),{m,d,t:'falta uma mulher na equipe'})}
  for(const p in seen)load[p]=(load[p]||0)+1}
 for(const x of parOn()){const at=(p,d)=>MS.find(m=>!M[m].acc&&(x.by==='geral'||x.by===m)&&team(m,d).includes(p));
  if(x.k==='max')ALL.filter(d=>parIn(x,x.p,d)).slice(+x.v).forEach((d,k)=>r.set(['max',x.id,k].join('|'),{m:at(x.p,d),d,p:x.p,t:'passa do parâmetro: '+parTxt(x)}));
  if(x.k==='min')for(let k=nTem(x.p,x.m);k<+x.v;k++)r.set(['min',x.id,k].join('|'),{p:x.p,m:x.m,lim:1,min:1});
  if(x.k==='sep')for(const d of ALL)if(parIn(x,x.p,d)&&parIn(x,x.q,d))r.set(['sep',x.id,d].join('|'),{m:at(x.p,d),d,p:x.p,t:parTxt(x)})}
 for(const p in load)for(let k=HALF+1;k<=load[p];k++)r.set(['lim',p,k].join('|'),{p,lim:1});
 return r}
const conflicts=()=>[...issues().values()].filter(x=>!x.lim);
function attempt(fn,avail=true){const keep=JSON.stringify(S.a),b=issues(avail);fn();const n=[...issues(avail)].filter(([k])=>!b.has(k)).map(x=>x[1]);S.a=JSON.parse(keep);return n}
const put=(m,d,i,q)=>{if(M[m].pair)S.a[m][d]=[q,P[q].c];else S.a[m][d][i]=q};
function cands(m,d,i,boss){
 const out=[];for(const q of pool(m)){if(team(m,d).includes(q)||M[m].pair&&PEOPLE.indexOf(q)>PEOPLE.indexOf(P[q].c))continue;
  const n=attempt(()=>put(m,d,i,q));if(!n.length)out.push({q});else if(boss&&n.every(x=>x.lim&&!x.min||x.t==='avisou que não pode'))out.push({q,lim:n.some(x=>x.t)?'Avisou que não pode: combine antes':'Passaria da metade'})}
 return out.sort((a,b)=>!!a.lim-!!b.lim||days(a.q).length-days(b.q).length)}

function form(){
 let seed=7;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 // Aperto de cada ministério: vagas do mês sobre quantas vezes a equipe consegue servir. Quem serve num ministério apertado é poupado nos folgados.
 const ap={};for(const m of MS)if(!M[m].acc)ap[m]=ALL.reduce((a,d)=>a+slots(m,d).length,0)/(pool(m).length*HALF||1);
 const poupa=(p,m)=>Math.max(0,...P[p].m.filter(k=>k!==m&&ap[k]>ap[m]).map(k=>ap[k]-ap[m]));
 // Líder serve ao menos uma vez no ministério que lidera, quando cabe
 const lid=MS.filter(m=>!M[m].acc).flatMap(m=>[M[m].l,M[m].co].map(n=>PEOPLE.find(p=>P[p].n===n)).filter(p=>p&&pool(m).includes(p)).map(p=>m+p)),ehL=new Set(lid);
 const mn={},mt={};for(const p of PEOPLE){mt[p]=[];for(const m of P[p].m)if(!M[m].acc&&(mn[m+p]=minOf(p,m)))mt[p].push(m)}
 const lm=Object.fromEntries(PEOPLE.map(p=>[p,limN(p)])),tt=Object.fromEntries(PEOPLE.map(p=>[p,apto(p)?totOf(p):0])),tp=PEOPLE.filter(p=>tt[p]),cMin=new Set([...Object.values(mt).flat(),...tp.flatMap(p=>seus(p).filter(m=>M[m].pair))]);
 let best=null,bs=1e9;
 for(let k=0;k<150&&bs>=0;k++){
  const a={},load={},busy={},cm={};for(const m of MS)a[m]={};for(const d of ALL)busy[d]=new Set();
  // Quem tem quantidade no mês: reparte os dias entre os ministérios antes de montar
  const plano={};for(const p of tp){const q=plano[p]={},n={},ms=seus(p).filter(m=>pool(m).includes(p)),ds=ALL.map(d=>[d,ms.filter(m=>can(p,m,d)&&inMem(p,m,d)&&!parBad(p,m,d)),rnd()]).filter(x=>x[1].length).sort((x,y)=>x[1].length-y[1].length||x[2]-y[2]).slice(0,tt[p]);
   for(const[d,l]of ds){const m=l.sort((x,y)=>((n[x]||0)>=(mn[x+p]||0))-((n[y]||0)>=(mn[y+p]||0))||(n[x]||0)-(n[y]||0)||rnd()-.5)[0];q[d]=m;n[m]=(n[m]||0)+1}}
  const L=p=>load[p]||0,use=(p,d)=>{load[p]=L(p)+1;busy[d].add(p)};
  let bad=0;
  const tasks=[];for(const m of MS)if(!M[m].acc)for(const d of ALL)tasks.push([m,d,(cMin.has(m)?-40:0)+(M[m].pair?k%2?-20:0:1)+rnd()*2-(k%3?ap[m]*4:0)]);
  tasks.sort((x,y)=>x[2]-y[2]);
  for(const[m,d]of tasks){const n=slots(m,d).length,t=[];
   const pr=p=>parOf(p,m).every(x=>x.k==='max'?(x.by==='geral'?L(p):cm[m+p]||0)<+x.v:x.k!=='sep'||!(x.by==='geral'?busy[d].has(x.p===p?x.q:x.p):t.includes(x.p===p?x.q:x.p)));
   // Guarda os cultos do mínimo antes de usar a pessoa em outro ministério
   const falta=(p,m)=>Math.max(0,(mn[m+p]||0)-(cm[m+p]||0)),resta=(p,m)=>!mt[p].length||falta(p,m)>0||L(p)+mt[p].reduce((a,j)=>a+falta(p,j),0)<lm[p];
   const free=p=>!busy[d].has(p)&&!t.includes(p)&&inMem(p,m,d)&&can(p,m,d)&&!parBad(p,m,d)&&pr(p)&&resta(p,m)&&(!plano[p]?.[d]||plano[p][d]===m);
   const w={};const rank=p=>(w[p]??=(L(p)>=lm[p]?100:0)-(falta(p,m)||plano[p]?.[d]===m?60:0)-(k%4&&ehL.has(m+p)&&!cm[m+p]?12:0)+L(p)*1.2+(S.sent[p]?S.av[p][m].length:8)*.35+P[p].m.length*.3+(k%3?poupa(p,m)*6:0)+rnd()*1.5);
   // Quem só pode servir em casal e ainda não serviu no mês passa na frente
   const cas=p=>Math.max(rank(p),rank(P[p].c))-(k%2&&[p,P[p].c].some(q=>P[q].m.length===1&&!L(q))?9:0);
   if(!n){}else if(M[m].pair){const c=pool(m).filter(p=>P[p].g==='F'&&free(p)&&free(P[p].c)).sort((x,y)=>cas(x)-cas(y))[0];
    if(c){t.push(c,P[c].c);use(c,d);use(P[c].c,d)}else{t.push(null,null);bad+=2}}
   else for(let i=0;i<n;i++){const c=pool(m).filter(p=>free(p)&&(!(M[m].woman&&i===0)||fem(p))&&!(m==='mid'&&i===0&&isKid(p))).sort((x,y)=>rank(x)-rank(y))[0];
    if(c){t.push(c);use(c,d)}else{t.push(null);bad++}}
   for(const p of t)if(p)cm[m+p]=(cm[m+p]||0)+1;a[m][d]=t}
  const la={};if(M.abf)for(const d of ALL)a.abf[d]=slots('abf',d).reduce((t)=>{const c=pool('abf').filter(p=>!t.includes(p)&&!naoFaz(p,'abf',d,t.length)&&inMem(p,'abf',d)&&can(p,'abf',d)).sort((x,y)=>(la[x]||0)-(la[y]||0)||rnd()-.5)[0]||null;if(c)la[c]=(la[c]||0)+1;else bad++;return[...t,c]},[]);
  let sc=bad*1000;for(const p of PEOPLE){const x=L(p);sc+=x*x*.1+(x>lm[p]?(x-lm[p])*(x-lm[p])*60:0)+(x?0:8);for(const m of mt[p])sc+=Math.max(0,mn[m+p]-(cm[m+p]||0))*30}for(const j of lid)if(!cm[j])sc+=5;for(const p of tp){sc+=Math.max(0,tt[p]-L(p))*30;if(seus(p).length<=tt[p])for(const m of seus(p))if(!cm[m+p])sc+=4}
  if(sc<bs){bs=sc;best=a}}
 S.a=best;S.st={};S.gok={};S.live=null;for(const m of MS)S.st[m]='lider';S.ok={};S.sw=[];for(const x of parOn())if(x.k==='min')fitMin(x)}
// Com a escala montada: coloca a pessoa até cumprir o mínimo, mexendo no menor número de lugares e sem criar conflito
function troca(m,d,i,q,done){const o=team(m,d)[i];if(o===q)return;put(m,d,i,q);done.push({m,t:M[m].n+', '+d+'/'+MM+': '+P[q].n+(M[m].pair?' e '+P[P[q].c].n:'')+(o?' no lugar de '+P[o].n+(M[m].pair&&P[o].c?' e '+P[P[o].c].n:''):'')})}
function fitMin(x){const{p}=x,done=[],ms=x.m?[x.m]:seus(p),fim=Date.now()+1500;let was,fundo=0;
 if(!ms.some(m=>pool(m).includes(p)))return done;
 const bom=solto=>[...issues()].every(([k,y])=>was.has(k)||y.lim&&!y.min&&y.p===p&&(solto||days(p).length<=limN(p)));
 // Tira q de um lugar e põe outra pessoa. Se ninguém estiver livre, tenta uma troca em cadeia.
 const cobre=(k,d,q,l,n)=>{const i=team(k,d).indexOf(q),c=cands(k,d,i).find(c=>c.q!==p&&P[c.q].c!==p);if(c){troca(k,d,i,c.q,l);return true}if(!n||M[k].pair)return false;
  for(const o of pool(k).filter(o=>o!==p&&!team(k,d).includes(o)&&can(o,k,d)&&inMem(o,k,d)&&!parBad(o,k,d)).sort((a,b)=>days(a).length-days(b).length)){if(Date.now()>fim)return false;const a=JSON.stringify(S.a),z=l.length;troca(k,d,i,o,l);if(acerta(o,k,d,l,n-1)&&bom(1))return true;S.a=JSON.parse(a);l.length=z}return false};
 // Depois de entrar em (m,d), a pessoa sai do outro ministério no mesmo dia e, se passar do limite, de outro dia
 const acerta=(q,m,d,l,n)=>{const on=MS.find(k=>k!==m&&!M[k].acc&&team(k,d).includes(q));if(M[m].acc)return true;if(on&&!cobre(on,d,q,l,n))return false;if(days(q).length<=limN(q))return true;
  for(const d2 of days(q)){if(d2===d)continue;const k=MS.find(k=>!M[k].acc&&team(k,d2).includes(q));if(k===m)continue;const a=JSON.stringify(S.a),z=l.length;if(cobre(k,d2,q,l,n)&&days(q).length<=limN(q))return true;S.a=JSON.parse(a);l.length=z}return false};
 for(let g=0;g<ALL.length*2&&nTem(p,x.m)<+x.v;g++){let b=null;was=issues();
  for(const m of ms)for(const d of ALL){const pr=M[m].pair;if(b&&fundo||!pool(m).includes(p)||!x.m&&days(p).includes(d)||team(m,d).includes(p)||!can(p,m,d)||!inMem(p,m,d)||parBad(p,m,d))continue;
   for(let i=0;i<(pr?1:slots(m,d).length);i++){const old=team(m,d)[i];if(old&&minOf(old,m)&&nTem(old,m)<=minOf(old,m))continue;
    const keep=JSON.stringify(S.a),l=[];troca(m,d,i,pr&&P[p].g==='M'?P[p].c:p,l);const ok=acerta(p,m,d,l,fundo)&&bom(),sc=l.length*3-(old?days(old).length*2:9)+(old&&days(old).length<2?9:0)+(old&&[M[m].l,M[m].co].includes(P[old].n)&&nTem(old,m)<2?15:0)+(x.m?0:nTem(p,m)*8);
    if(ok&&(!b||sc<b.sc))b={sc,a:JSON.stringify(S.a),l};S.a=JSON.parse(keep)}}
  if(b){S.a=JSON.parse(b.a);done.push(...b.l)}else if(fundo||Date.now()>fim)break;else fundo=1}
 return done}
// Parâmetro aprovado: inclui no ministério, se preciso, e ajusta a escala já montada
function aplica(x){const done=[];S.par=S.par.filter(y=>y===x||x.k!=='min'&&x.k!=='max'||y.st==='pend'||y.st==='nao'||y.k!==x.k||y.p!==x.p||y.by!==x.by||(y.m||'')!==(x.m||''));x.st='ok';x.mu=[];
 if(x.k==='min'&&x.m&&!P[x.p].m.includes(x.m)){const o=S.av[x.p][P[x.p].m[0]];(S.mem[x.p]??={})[x.m]={in:MES+'01'};sync();if(o)S.av[x.p][x.m]=[...o];hsAdd({p:x.p,m:x.m,by:x.by,k:'mv',t:'Entrada em '+dy(MES+'01')+', por parâmetro aprovado pelo líder geral'});x.nm=1}
 if(!S.a||CAL.f)return'Vale a partir da próxima montagem.';
 const live=rel();if(live)reabre();
 if(x.k==='min')done.push(...fitMin(x));
 else for(let k=0;k<30;k++){const c=[...issues()].filter(([k])=>['par','max','sep'].some(t=>k.startsWith(t+'|'+x.id+'|'))).map(([,c])=>({...c,i:team(c.m,c.d).indexOf(c.p)}));let h=null;for(const y of c)if(h=hint(y))break;if(!h)break;troca(h.m,h.d,h.i,h.q,done)}
 for(const m of new Set(done.map(y=>y.m)))if(S.ph===1)S.st[m]='lider';else delete S.gok[m];
 if(live&&!done.length){S.live=null;S.gok={}}
 x.mu=done.map(y=>y.t);const n=probs('').length;
 return(done.length?pl(done.length,'troca feita','trocas feitas')+' na escala. ':'')+(x.k==='min'&&nTem(x.p,x.m)<+x.v?'Só coube em '+nTem(x.p,x.m)+' de '+x.v+' sem criar conflito.':n?'Ainda '+(n>1?'há ':'há ')+pl(n,'ajuste','ajustes')+' para decidir.':done.length?'Nenhum conflito.':'A escala já atende.')+(live&&done.length?' Confira e divulgue de novo.':'')}

// Todo problema que sobra já chega com a troca sugerida
function probs(m){const i=x=>x.p?team(x.m,x.d).indexOf(x.p):Math.max(0,team(x.m,x.d).indexOf(null));
 return[...conflicts().filter(x=>!m||x.m===m).map(x=>({...x,i:i(x)})),...(m?over().filter(p=>P[p].m.includes(m)&&days(p).length>okN(p)):pend()).map(p=>({p,lim:1}))]}
// Sugestão nunca cria conflito em nenhuma escala do mês: só entra quem passa na conferência completa, sem exceção.
function hint(x,boss,m){if(!x.lim){const is=!x.p&&team(x.m,x.d).every(Boolean)?team(x.m,x.d).map((_,i)=>i):[x.i];for(const i of is){const c=cands(x.m,x.d,i)[0];if(c)return{m:x.m,d:x.d,i,q:c.q}}return null}
 let b=null;for(const d of days(x.p))for(const k of MS){if(M[k].acc||m&&k!==m)continue;const i=team(k,d).indexOf(x.p);if(i<0)continue;const c=cands(k,d,i)[0];if(c&&(!b||days(c.q).length<days(b.q).length))b={m:k,d,i,q:c.q}}return b}
function sugCard(x,boss,m){const h=hint(x,boss,m),k=x.lim?h&&[h.m,h.d,h.i].join('|'):[x.m,x.d,h?h.i:x.i].join('|'),old=h&&team(h.m,h.d)[h.i];
 return `<div class="alert sug"><b>${x.lim?P[x.p].n+' passa da metade':M[x.m].n+', '+low(x.d)}</b><p>${x.lim?'Serve em '+days(x.p).length+' dos '+D.length+' cultos. O limite é '+HALF:x.p?P[x.p].n+' '+x.t:x.t[0].toUpperCase()+x.t.slice(1)}.</p>`+
 (h?`<div class="hint">${svg(I.swap,22)}<span><b>Sugestão: ${P[h.q].n}${old?' no lugar de '+P[old].n:''}</b>${M[h.m].n}, ${low(h.d)}. ${P[h.q].n.split(' ')[0]} está em ${pl(days(h.q).length,'culto','cultos')} no mês e fica sem conflito em nenhuma escala.</span></div>`:`<p class="note">${boss?'Ninguém está livre sem criar conflito em outra escala. Em "Ver outras opções" aparecem só as exceções que você pode decidir.':'Ninguém está livre dentro das regras. O líder geral decide a exceção.'}</p>`)+
 `<div class="acts">${h?btn('swap','Usar sugestão',[h.m,h.d,h.i,h.q].join('|')):''}${k&&U.pick!==k?btn('pick','Ver outras opções',k,'b2'):''}${x.lim&&boss?btn('okex','Aprovar exceção',x.p,'b2'):''}</div>${k&&U.pick===k?'<ul class="list">'+pickBox(h?h.m:x.m,h?h.d:x.d,h?h.i:x.i,boss)+'</ul>':''}</div>`}
const sugBox=(l,boss,m)=>l.length?`<div><h3>${pl(l.length,'ajuste para fazer','ajustes para fazer')}</h3><p class="note">O aplicativo já escolheu a melhor troca para cada um.</p><div class="sugs">${l.map(x=>sugCard(x,boss,m)).join('')}</div>${l.length>1?btn('fixall','Usar todas as sugestões',m||'','b1 wide'):''}</div>`:`<p class="ver">${svg(I.ok,18)}<span>${m?'Escala montada pelo aplicativo, sem conflitos.':'Sem conflitos nem exceções.'}</span></p>`;
// Lê a regra escrita com as palavras do líder. Só entende o que está aqui; o resto segue como texto para o líder geral decidir.
const nrm=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\/]+/g,' ').trim();
const NUMS={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8};
const MW={acol:'acolhimento',start:'start',rec:'recepcao',seg:'seguranca geral|seguranca|staff',segk:'seguranca kids|seguranca do kids',kids:'kids|checkin',stage:'stage',back:'backstage|back stage',mid:'midia|midias',cafe:'trigo cafe|cafe|cafeteria',env:'se envolva|envolva',plaq:'plaquinhas|plaquinha|plaquetas',abf:'abertura e fechamento|abertura|fechamento'};
function ler(txt,me,am={}){let t=' '+nrm(txt)+' ';const o={ps:[],rs:[],am:null,err:''};if(!t.trim())return o;
 // ministério citado, do nome mais longo para o mais curto
 const mw=MS.flatMap(m=>MW[m].split('|').map(w=>[w,m])).sort((a,b)=>b[0].length-a[0].length),ms=[];for(const[w,m]of mw)if(t.includes(' '+w+' ')){if(!ms.includes(m))ms.push(m);t=t.replaceAll(' '+w+' ',' # ')}
 // pessoas: nome de tratamento seguido de outros nomes. Em dúvida, pergunta.
 const skip=['de','da','do','dos','das','e'],w=t.trim().split(' '),nm=p=>[nrm(P[p].n).split(' '),new Set([...nrm(P[p].n).split(' '),...nrm(P[p].full).split(' ')])];
 for(let i=0;i<w.length;i++){let best=0,l=[];for(const p in P){const[a,b]=nm(p);if(w[i]!==a[0]&&!(w[i]===nrm(P[p].full).split(' ')[0]&&b.has(w[i+1])&&w[i+1]!==a[0]))continue;let n=1,j=i+1;while(j<w.length&&(b.has(w[j])&&!skip.includes(w[j])||skip.slice(0,5).includes(w[j])&&b.has(w[j+1])&&!skip.includes(w[j+1]))){n++;j++}if(n>best){best=n;l=[[p,j]]}else if(n===best)l.push([p,j])}
  if(!l.length)continue;const f=w.slice(i,l[0][1]).join(' ');let c=l.map(x=>x[0]);if(c.length>1&&am[f]&&c.includes(am[f]))c=[am[f]];
  if(c.length>1){const eq=c.filter(p=>nrm(P[p].n)===f);if(eq.length===1&&f.includes(' '))c=eq}
  if(c.length>1){o.am={f,l:c};return o}
  if(!o.ps.includes(c[0]))o.ps.push(c[0]);for(let k=i;k<l[0][1];k++)w[k]='@';i=l[0][1]-1}
 t=' '+w.join(' ').replace(/@( @)*/g,'@').replace(/ (um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito)(?= )/g,(_,n)=>' '+NUMS[n])+' ';
 const fo=o.ps.find(p=>!PEOPLE.includes(p));if(fo){o.err=P[fo].n+' não entra em escalas';return o}
 const N='(\\d+)',V=' (?:vez|vezes|culto|cultos|dia|dias|domingos?|quintas?)',g=(re)=>{const x=t.match(new RegExp(re));return x&&+x[1]};let u;
 const add=x=>o.rs.push(x),neg='(?:nao|nunca|jamais|nem)';
 const jun=/ (junto|juntos|juntas|mesmo culto|mesma escala|mesma equipe|separad[oa]s?) /.test(t);
 if(jun){if((new RegExp(' '+neg+' ').test(t)||/ separad/.test(t))&&o.ps.length===2){add({k:'sep',p:o.ps[0],q:o.ps[1]});return o}return o}
 // quantidade
 const sem=/ (por|cada|na|toda) semana | semanal/.test(t),mx=g(' (?:no maximo|maximo de|maximo|ate|(?:nao|nunca|sem) (?:[a-z@#]+ ){0,4}?mais (?:de|que|do que)|nao passar de|limite de) (?:de |em )?'+N+'(?!/)(?! de)')||g(' (?:so|somente|apenas) (?:[a-z@#]+ ){0,3}?'+N+V)||g(' '+N+V+' (?:no maximo|ou menos)');
 const mi=g(' (?:pelo menos|no minimo|minimo de|minimo|ao menos|nao menos de|nao menos que) (?:em |de |por )?'+N+'(?!/)')||g(' '+N+V+' (?:[a-z#]+ ){0,3}?(?:pelo menos|no minimo|ou mais)');u=!mx&&!mi&&g(' '+N+V+' ');
 if(sem){o.err='Escreva a quantidade por mês';return o}
 const vmin=mi||(u&&!new RegExp(' '+neg+' ').test(t)?u:0);
 if(vmin)add({k:'min',v:''+vmin});if(mx)add({k:'max',v:''+mx});
 if(!vmin&&!mx&&/ todos os (\d+ )?cultos /.test(t)&&!new RegExp(' '+neg+' ').test(t))add({k:'min',v:''+ALL.length});
 // dias
 const ds=[];t.replace(/ (\d\d?)\/(\d\d?)(?=[ \/])/g,(_,d,m)=>{if(+m===+MM)ds.push(d.padStart(2,'0'));else o.err='Só dá para informar dias de '+NM});const dm1=t.match(/ dias? ((?:\d\d?(?!\/)(?: e | )?)+)/);if(dm1)for(const d of dm1[1].match(/\d+/g))ds.push(d.padStart(2,'0'));
 const nn=new RegExp(' '+neg+' ').test(t)||/ (falta|faltar|ausente|viaj\w*|viagem|folga) /.test(t);
 if(ds.length&&!o.err){const bad=ds.find(d=>!ALL.includes(d));if(bad)o.err='Não há culto no dia '+bad+'/'+MM;else if(nn)for(const d of[...new Set(ds)])add({k:'nao',d});else o.err='Diga se é para não servir no dia '+ds[0]+'/'+MM}
 else if(!o.err){const q=/ quintas?( feiras?)? /.test(t),dg=/ domingos? /.test(t),nq=new RegExp(' '+neg+' (?:[a-z@#]+ ){0,5}?quintas? ').test(t),nd=new RegExp(' '+neg+' (?:[a-z@#]+ ){0,5}?domingos? ').test(t),so=/ (so|somente|apenas|exclusivamente) /.test(t);
  if(q!==dg){if(q&&nq||dg&&nd){if(!mx)add({k:q?'sun':'thu'})}else if(so)add({k:q?'thu':'sun'});else if(q||dg)o.err='Diga se é só '+(q?'às quintas':'aos domingos')+' ou se é para não servir nesse dia'}
  else if(q&&dg)o.err=vmin||mx?'':'Escolha só um: quinta ou domingo';
  else if(!vmin&&!mx&&nn&&new RegExp(' (mes|'+nrm(NM)+'|ferias) ').test(t))add({k:'fora'})}
 if(!o.rs.length&&!o.err&&!nn&&ms.length&&/ (serv\w*|entr\w*|inclu\w*|coloc\w*|escal\w*|particip\w*) /.test(t))add({k:'min',v:'1'});
 // ministério da regra
 // Sem ministério no texto, a quantidade soma todos os da pessoa. Se ela ainda não está no ministério do líder, entra nele.
 const own=me==='geral'?null:me,m=ms.length===1?ms[0]:'';
 if(own&&ms.length&&!ms.includes(own))o.err='Este pedido é de '+M[ms[0]].n+'. Quem envia é o líder de lá';
 for(const x of o.rs)if(x.k==='max'&&+x.v>ALL.length)o.err='O mês tem só '+pl(ALL.length,'culto','cultos');else if(x.k==='min'){x.m=m;x.own=!ms.length&&own;if(ms.length>1&&o.ps.some(p=>ms.some(k=>!P[p].m.includes(k))))o.err='Escreva uma regra para cada ministério';else if(+x.v>ALL.length)o.err='O mês tem só '+pl(ALL.length,'culto','cultos');else if(m&&M[m].pair&&o.ps.some(p=>!P[p].c))o.err='Na '+M[m].n+' o serviço é em casal, e falta o cônjuge'}
 if(own&&!o.err&&(vmin||mx||o.rs.some(x=>x.k==='min'))&&!ms.length){o.err='Escreva em qual ministério, por exemplo: '+naM(own);o.mi=1}
 if(!o.err&&o.rs.some(x=>x.k==='min'||x.k==='max'&&own)&&ms.length>1&&o.ps.some(p=>seus(p).some(k=>!ms.includes(k))||ms.some(k=>!P[p].m.includes(k)))||own&&mx&&ms.length>1)o.err='Escreva uma regra para cada ministério';
 if(vmin&&mx&&vmin>mx)o.err='O mínimo está maior que o máximo';
 return o}
const pronto=o=>!o.am&&!o.err&&o.ps.length&&o.rs.length;
// Uma linha para cada regra entendida
const lidas=o=>o.rs.flatMap(({own,...x})=>x.p?[x]:o.ps.map(p=>({...x,p,...(own&&!P[p].m.includes(own)?{m:own}:{})})));
// O que muda se a regra valer
function efeito(x){const l=[],p=x.p,nome=P[p]?.n.split(' ')[0];if(x.k==='txt'||!P[p])return l;
 if(!signed(p))l.push(['O termo ainda não foi confirmado. A regra só vale depois disso.',1]);if(S.bl[p])l.push(['Está fora da escala até ter uma foto legível.',1]);
 l.push(['Já serve em: '+P[p].m.map(m=>M[m].n+(S.a&&nTem(p,m)?' ('+pl(nTem(p,m),'culto','cultos')+')':'')).join(', ')+'.']);
 const passa=n=>l.push(['Passa da metade: '+(n>=ALL.length?'serve em todos os '+ALL.length+' cultos, sem folga no mês':'serve em até '+n+' de '+ALL.length+' cultos')+'. '+(x.by==='geral'?'Salvar':'Aprovar')+' libera esta exceção.',1]);
 if(x.k==='min'&&!x.m){const v=Math.max(+x.v,somaMin(p)),ds=ALL.filter(d=>seus(p).some(m=>(S.av[p]?.[m]||ALL).includes(d)&&!parBad(p,m,d))).length;if(v>HALF)passa(v);if(seus(p).length>1)l.push(['Os cultos são divididos entre '+e2(seus(p).map(k=>M[k].n))+', nunca dois no mesmo dia.']);if(v>HALF&&P[p].c&&seus(p).join()==='rec')l.push(['Serve em casal: '+P[P[p].c].n+' também precisa de uma regra igual.',1]);if(S.sent[p]&&ds<v)l.push(['Só pode em '+pl(ds,'culto','cultos')+' neste mês. Vai faltar.',1])}
 if(x.k==='max'&&+x.v>HALF)passa(+x.v);
 if(x.k==='min'&&x.m){const m=x.m,v=+x.v,ou=P[p].m.filter(k=>k!==m&&!M[k].acc),out=somaMin(p)-minOf(p,m),tot=v+out;
  if(!P[p].m.includes(m))l.push(['O cadastro passa a ter '+e2([...P[p].m,m].map(k=>M[k].n))+'.']);
  if(!M[m].acc){if(tot>HALF)passa(tot);
   else if(tot===HALF)l.push(['Chega à metade do mês, '+HALF+' de '+ALL.length+' cultos.'+(ou.filter(k=>!minOf(p,k)).length?' Neste mês, não sobra culto para '+e2(ou.filter(k=>!minOf(p,k)).map(k=>M[k].n))+'.':'')]);
   else if(ou.length)l.push(['Sobra lugar para até '+pl(HALF-tot,'culto','cultos')+' '+e2(ou.map(naM))+'.'])}
  const dv=(S.av[p]?.[m]||S.av[p]?.[P[p].m[0]]||ALL).filter(d=>ALL.includes(d)&&!parBad(p,m,d)).length;if(S.sent[p]&&dv<v)l.push(['Só pode em '+pl(dv,'culto','cultos')+' neste mês. Vai faltar.',1]);
  const mx=parOf(p,m).find(y=>y.k==='max'&&+y.v<v);if(mx)l.push(['Contraria outra regra: '+parTxt(mx)+'.',1])}
 if(x.k==='max'){const c=parOn().find(y=>y.k==='min'&&y.p===p&&y.id!==x.id&&+y.v>+x.v&&(x.by==='geral'||x.by===y.m||!y.m));if(c)l.push(['Contraria outra regra: '+parTxt(c)+'.',1])}
 if(x.st==='pend'||!x.st)l.push([S.a?x.by==='geral'?'A escala montada se ajusta sozinha quando você salvar.':'A escala montada se ajusta sozinha depois da aprovação.':'Vale quando a escala for montada.']);
 return l}
const maiu=t=>t[0].toUpperCase()+t.slice(1),efeitos=x=>efeito(x).map(([t,w])=>sm(t,w?'why':'')).join('');
// Prévia embaixo do texto, enquanto o líder escreve
function previa(f,me){const o=ler(f.x,me,f.am);if(!f.x.trim())return'';
 if(o.am)return `<div class="tip"><b>Quem é ${esc(maiu(o.am.f))}?</b></div><div class="acts">${o.am.l.map(p=>btn('param',P[p].n,o.am.f+'|'+p,'b2')).join('')}</div>`;
 if(!pronto(o))return `<div class="tip"><b>Ainda não entendi.</b> ${o.err?esc(o.err)+'.':!o.ps.length?'Escreva o nome da pessoa.':'Diga quantos cultos, qual dia ou com quem.'}${me==='geral'||f.eid||o.mi?'':' Se preferir, envie assim: o líder geral lê e decide.'}</div>`;
 return `<div><h3>O aplicativo entendeu</h3><ul class="list">${lidas(o).map(x=>it(P[x.p].n,sm(maiu(parTxt({...x,by:me})),'good')+efeitos({...x,by:me}))).join('')}</ul></div>`}
const PK=[['min','Quantos cultos deve servir no mês'],['max','Máximo de cultos no mês'],['thu','Servir só às quintas'],['sun','Servir só aos domingos'],['nao','Não servir em um dia'],['fora','Não servir neste mês'],['sep','Não servir junto com outra pessoa']];
// Observação do líder geral: opcional. Ele escolhe se o líder também vê. Vai sempre para o histórico na ficha; o voluntário não vê.
const obsBox=(id,at,t,av,v)=>`<label class="sel" for="${id}"><span>Observação (opcional)</span><textarea id="${id}" ${at} maxlength="500" placeholder="Fica salva na ficha da pessoa. O voluntário não vê.">${esc(t)}</textarea></label><label class="sel" for="${id}v"><span>Quem vê esta observação</span><select id="${id}v" ${av}><option value="">Só o líder geral</option><option value="l" ${v==='l'?'selected':''}>O líder também vê</option></select></label>`;
const efp=(f,me)=>f.p&&!(me!=='geral'&&f.k==='min'&&!f.m)&&['min','max'].includes(f.k)?`<div class="it">${`<div>${sm(maiu(parTxt({...(f=f.m==='*'?{...f,m:''}:f),x:'',by:me})),'good')+efeitos({...f,by:me,st:''})}</div>`}</div>`:'';
function guardaObs(x,t,v){t=(t||'').trim();v=v==='l'?'l':'g';if(!t&&!x.ob)return;const era=S.hs.filter(h=>x.hs?x.hs.includes(h.id):x.ob&&h.p===x.p&&h.by==='geral'&&h.t.endsWith('): '+x.ob));S.hs=S.hs.filter(h=>!era.includes(h));x.ob=t;x.ov=v;x.hs=[];if(!t)return;
 for(const p of[x.p,x.k==='sep'?x.q:''])if(P[p]){const ms=x.by==='geral'?x.m?[x.m]:[...P[p].m]:[x.by];hsAdd({p,m:ms[0],ms,by:'geral',vis:v,t,pr:x.k==='sep'&&p!==x.p?'não serve no mesmo culto que '+P[x.p].n:parTxt(x),ps:x.st==='nao'?'não aprovado':'aprovado',...(era[0]?{d:era[0].d}:{})});x.hs.push(S.hs.at(-1).id)}}
function parView(me){const g=me==='geral',f=U.nw?.par?U.nw:null,l=S.par.filter(x=>g||x.by===me||x.by==='geral'&&P[x.p]?.m.includes(me)).sort((a,b)=>(b.rm||0)-(a.rm||0)),w=g?parPend():[],op=(l,c)=>l.map(([v,t])=>`<option value="${v}" ${v===c?'selected':''}>${t}</option>`).join(''),nom=x=>x.k==='txt'?'Texto do líder':P[x.p]?.n||x.p,
  ps=(g||f?.k==='min'?PEOPLE:POOL[me]).filter(signed).sort((a,b)=>a.localeCompare(b,'pt')),esc1=x=>x.k!=='txt'&&x.x?sm('Escrito: “'+esc(x.x)+'”'):'',form=()=>`<div class="min">${f.eid?'':`<div class="acts two">${[['0','Escrever'],['1','Opções prontas']].map(([v,t])=>`<button class="b2" data-a="paropt" data-v="${v}" aria-pressed="${!!f.mo===(v==='1')}" ${!!f.mo===(v==='1')?'style="border-color:var(--gold,#F5B800);color:#F5B800"':''}>${t}</button>`).join('')}</div>`}`+
  (f.mo?`<label class="sel" for="pk"><span>Regra</span><select id="pk" data-w="k">${op(PK,f.k)}</select></label><label class="sel" for="pp"><span>Quem</span><select id="pp" data-w="p"><option value="">Escolha</option>${op(ps.map(p=>[p,P[p].n]),f.p)}</select></label>${f.k==='min'?`<label class="sel" for="pm"><span>Onde</span><select id="pm" data-w="m">${op(g?[['','Em todos os ministérios da pessoa'],...MS.map(m=>[m,'Só '+naM(m)])]:[['','Escolha o ministério'],[me,'Só '+naM(me)],...(P[f.p]&&P[f.p].m.includes(me)&&seus(f.p).length>1?[['*','Somando '+e2(seus(f.p).map(m=>M[m].n))]]:[])],f.m)}</select></label>`:''}${f.k==='max'||f.k==='min'?`<label class="sel" for="pv"><span>Quantos cultos</span><select id="pv" data-w="v">${op(ALL.map((_,n)=>[''+(n+1),n+1===ALL.length?n+1+' (todos do mês)':n+1]),f.v)}</select></label>`:''}${f.k==='nao'?`<label class="sel" for="pd"><span>Dia</span><select id="pd" data-w="d">${op(D.map(d=>[d.id,d.full]),f.d)}</select></label>`:''}${f.k==='sep'?`<label class="sel" for="pq"><span>Com quem</span><select id="pq" data-w="q"><option value="">Escolha</option>${op(ps.map(p=>[p,P[p].n]),f.q)}</select></label>`:''}<div id="efp" aria-live="polite">${efp(f,me)}</div>`
   :`<label class="sel" for="px"><span>${f.eid?'Escreva de um jeito que o aplicativo entenda':'Escreva com as suas palavras'}</span><textarea id="px" data-w="x" maxlength="300" placeholder="Ex.: Fulano deve servir ${naM(g?MS.includes('mid')?'mid':MS[0]:me)} pelo menos 2 vezes por mês">${esc(f.x)}</textarea></label><div id="previa" aria-live="polite">${previa(f,f.eid?S.par.find(x=>x.id==f.eid).by:me)}</div>`)+
  (g?obsBox('pob0','data-w="ob"',f.ob||'','data-w="ov"',f.ov):'')+
  `${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${btn('parsave',f.eid?'Aprovar assim':g?'Salvar':'Enviar para aprovação',me)}</div></div>`;
 return btn('tab','Voltar',g?'mes':'escala','b2')+top('Parâmetros da escala',g?'Os seus valem na hora. Os dos líderes só valem depois da sua aprovação.':'O que você informar vai para a aprovação do líder geral. Depois disso, a escala se ajusta sozinha.')+(g?'':selMin())+(w.length?`<div><h3>Esperando a sua aprovação (${w.length})</h3><ul class="list">${w.map(x=>f?.eid==x.id?`<li>${sm('Pedido: '+parTxt(x))}${form()}</li>`:`<li class="min"><div class="it" style="padding:0;background:none;border:0"><div><b>${nom(x)}</b>${sm(maiu(parTxt(x)),x.k==='txt'?'':'good')+esc1(x)+sm('Pedido de '+M[x.by].l+', '+M[x.by].n,'tag')+efeitos(x)+(x.k==='txt'?sm('O aplicativo não entendeu este texto. Escreva a regra ou responda ao líder.','why'):'')}</div></div>${x.k==='txt'?'':obsBox('pob'+x.id,`data-ob="${x.id}"`,U.ob?.[x.id]||'',`data-ob="${x.id}v"`,U.ob?.[x.id+'v'])}<div class="acts">${x.k==='txt'?btn('paredit','Escrever a regra',x.id):btn('parok','Aprovar',x.id)}${btn('parno','Não aprovar',x.id,'b2')}</div></li>`).join('')}</ul></div>`:'')+
 (g&&rmPend().length?`<p class="tip">${pl(rmPend().length,'pedido','pedidos')} de líder para retirar parâmetro. Decida na lista abaixo.</p>`:'')+(f&&!f.eid?form():btn('parnew','Novo parâmetro','','b1 wide'))+
 `<div><h3>${g?'Informados por você e pelos líderes':'Do seu ministério'} (${l.length-w.length})</h3><ul class="list">${l.filter(x=>!w.includes(x)).map(x=>`<li class="min"><div class="it" style="padding:0;background:none;border:0"><div><b>${nom(x)}</b>${sm(maiu(parTxt(x)))+esc1(x)+sm(x.by==='geral'?'Líder geral, vale em tudo':M[x.by].l+', '+M[x.by].n)+(x.by==='geral'?'':x.st==='pend'?sm('Esperando a aprovação do líder geral','tag'):x.st==='nao'?sm('Não aprovado pelo líder geral','why'):sm('Aprovado pelo líder geral','good')+(x.rm?sm('Pedido de retirada esperando o líder geral. A regra ainda vale','tag'):x.rn?sm('O líder geral não aprovou a retirada','why'):''))+
   (x.k==='min'&&S.a&&(!x.st||x.st==='ok')?(n=>n>=+x.v?sm('Na escala: '+pl(n,'culto','cultos')+(x.m?' '+naM(x.m):seus(x.p).length>1?' ('+e2(seus(x.p).filter(m=>nTem(x.p,m)).map(m=>nTem(x.p,m)+' '+naM(m)))+')':''),'good'):sm('Na escala: '+n+' de '+x.v+'. Mais do que isso criaria conflito.','why'))(nTem(x.p,x.m)):'')+(x.ob&&(x.ov==='l'||g&&!U.sb)?sm('Observação do líder geral: '+esc(x.ob))+(g?sm(x.ov==='l'?'O líder também vê':'Só o líder geral vê','tag'):''):'')+(x.mu?.length?`<details><summary>O que mudou na escala (${x.mu.length})</summary>${x.mu.map(t=>sm(esc(t))).join('')}</details>`:'')}</div></div>${U.nw?.pob===x.id?`${obsBox('pobx','data-w="t"',U.nw.t,'data-w="ov"',U.nw.ov)}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${btn('parobs','Guardar',x.id)}</div>`:g||x.by===me?`<div class="acts">${g&&!U.sb?btn('parob',x.ob?'Mudar observação':'Observação',x.id,'b2'):''}${x.rm?g?btn('parrm','Aprovar retirada',x.id)+btn('parfica','Manter',x.id,'b2'):btn('parfica','Cancelar o pedido',x.id,'b2'):btn('pardel',g||x.st==='pend'||x.st==='nao'?'Tirar':'Pedir para tirar',x.id,'b2')}</div>`:''}</li>`).join('')||it('Nenhum parâmetro extra','','','no')}</ul></div>`+
 `<div class="min"><h3>Valem sempre</h3><ul class="ori">${['Ninguém em dois ministérios no mesmo culto','Cada pessoa em até metade dos cultos do mês, salvo exceção aprovada','Só quem tem o termo confirmado','Os dias que cada pessoa informou',...(M.acol?['Pelo menos uma mulher adulta no Acolhimento']:[])].map(t=>`<li>${svg(I.ok,18)}<span>${t}</span></li>`).join('')}</ul></div>`}
// ---- Aniversários. Os colegas veem só o dia e o mês.
const bdIn=p=>{const t=today(),y=+t.slice(0,4),b=P[p].nb,f=y=>Date.parse(y+'-'+(b==='02-29'&&y%4?'02-28':b)),n=f(y)<Date.parse(t)?f(y+1):f(y);return Math.round((n-Date.parse(t))/864e5)};
const bdTxt=p=>{const n=bdIn(p);return n===0?'Hoje':n===1?'Amanhã':n<31?'Em '+n+' dias':''},bdDay=p=>+P[p].nb.slice(3)+' de '+['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][P[p].nb.slice(0,2)-1];
const bdList=ms=>PEOPLE.filter(p=>P[p].nb&&P[p].m.some(m=>ms.includes(m))).sort((a,b)=>bdIn(a)-bdIn(b)||a.localeCompare(b,'pt'));
const I_PAR='M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5';
const I_CAKE='M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2zM4 15.500c2.700 2 5.300-2 8 0s5.300-2 8 0M12 11V7M12 4.500v.01';
function bdStrip(ms,me,to){const l=bdList(ms),n=l.filter(p=>bdIn(p)<8);if(me&&bdIn(me)===0)return `<button class="opt soon" data-a="${to}" data-v="niver">${svg(I_CAKE,30)}<span><b>Feliz aniversário, ${me}!</b>A sua equipe celebra com você hoje.</span></button>`;
 const q=n.length?n:l.slice(0,1);return q.length?`<button class="opt ${n.some(p=>bdIn(p)<2)?'soon':''}" data-a="${to}" data-v="niver">${svg(I_CAKE,30)}<span><b>${n.length?pl(n.length,'aniversário','aniversários')+' em até 7 dias':'Próximo aniversário'}</b>${q.slice(0,3).map(p=>P[p].n+', '+bdDay(p)+(bdIn(p)<2?' ('+bdTxt(p).toLowerCase()+')':'')).join('. ')}</span></button>`:''}
function bdRows(ms,m){const l=bdList(ms);return `<ul class="list">${(U.tm?l:l.slice(0,8)).map(p=>it(P[p].n,sm(bdDay(p)+(bdTxt(p)?'. '+bdTxt(p):''),bdIn(p)<8?'tag':'')+(ms.length>1?sm(P[p].m.filter(k=>ms.includes(k)).map(k=>M[k].n).join(', ')):''),m?btn('quadro','Quadro',p,bdIn(p)<8?'b1':'b2'):'','',pic(p))+(m&&U.qd===p?`<li class="pick">${quadro(p,m)}</li>`:'')).join('')||it('Ninguém com data no cadastro','','','no')}</ul>${l.length>8?btn('tm',U.tm?'Mostrar menos':'Ver o ano todo ('+l.length+')','','b2 wide'):''}`}
const VERSO=['Ensina-nos a contar os nossos dias,','para que alcancemos coração sábio.','Salmos 90:12'];
const bdMsg=(p,m)=>`Feliz aniversário, ${p}!\n\nHoje a equipe de ${M[m].n} agradece a Deus pela sua vida e pelo seu servir. Que o Senhor abençoe este novo ano com paz, saúde e alegria.\n\n"${VERSO[0]} ${VERSO[1]}" ${VERSO[2]}`;
const quadro=(p,m)=>`<h3>Quadro de aniversário</h3>`+(S.photo[p]&&S.photo[p]!=='-'?imgOk(p)?'':`<p class="note">${p} não autorizou a foto no quadro. Ele sai com as iniciais.</p>`:`<p class="note">${p} ainda não tem foto no cadastro. O quadro sai com as iniciais até a foto entrar.</p>`)+shareBox('q|'+p+'|'+m+'|'+imgOk(p)+hash(S.photo[p]||''),'Aniversario '+P[p].n,bdMsg(p,m),()=>paintBd(p,m))+(S.photo[p]&&S.photo[p]!=='-'?'':fotoBtn('qfoto','Escolher foto','b2'))+btn('quadro','Fechar','','b2 wide');
// ---- Imagem pronta e mensagem para o WhatsApp
let CV={};const DL={async save({filename,data}){const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}};
function shareBox(key,file,text,paint,img){let c=CV[key];if(!c){c={};CV={[key]:c};paint().then(cv=>new Promise(k=>cv.toBlob(b=>{c.u=cv.toDataURL('image/jpeg',.88);c.b=b;c.f=file+'.png';k()},'image/png'))).catch(()=>{c.err=1}).then(()=>CV[key]===c&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName)&&draw())}
 const wa=img?'':text,sh=c.b&&navigator.canShare?.({files:[new File([c.b],c.f,{type:'image/png'})]});c.t=text;
 return `<div class="share">${c.u?`<img src="${c.u}" alt="${esc(file)}">`:`<div class="wait0">${c.err?'Não consegui montar a imagem.':'Montando a imagem...'}</div>`}${img?'':`<div class="msg">${esc(text)}</div>`}${sh?btn('sharego',img?'Compartilhar a imagem no WhatsApp':'Compartilhar no WhatsApp',key,'b1 wide'):PHONE?'<p class="tip">Para enviar direto: segure o dedo na imagem, toque em Compartilhar e escolha o WhatsApp.</p>':btn('copimg','Copiar a imagem para colar no WhatsApp',key,'b1 wide')}${btn('savimg','1. Salvar a imagem',key,'b2 wide')}${zapB(wa,'','2. Abrir o WhatsApp'+(img?'':' com a mensagem'))}<p class="note" style="margin:0">Você escolhe o grupo antes de enviar.</p>${img?`<details><summary>Enviar também em texto</summary><div class="msg">${esc(text)}</div>${zapB(text,'','Abrir o WhatsApp com o texto')}</details>`:''}</div>`}
const loadImg=u=>new Promise((k,e)=>{const i=new Image();i.onload=()=>k(i);i.onerror=e;i.src=u});
const svgUrl=t=>'data:image/svg+xml,'+encodeURIComponent(t.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
async function canvas(w,h){try{await Promise.race([Promise.all([500,600,700,800].map(k=>document.fonts.load(k+' 40px Montserrat'))),new Promise(k=>setTimeout(k,2500))])}catch{}
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#0b0b0b';x.fillRect(0,0,w,h);
 const T=(t,px,y,sz,{w:wt=700,c:col='#fff',a='left',max=0,ls='0px'}={})=>{x.textAlign=a;x.fillStyle=col;try{x.letterSpacing=ls}catch{}do{x.font=wt+' '+sz+'px Montserrat, sans-serif';sz-=2}while(max&&sz>16&&x.measureText(t).width>max);x.fillText(t,px,y)};
 const logo=async(px,y,r)=>{x.fillStyle='#F5B800';x.beginPath();x.arc(px,y,r,0,7);x.fill();const s=document.querySelector('.mini svg').outerHTML.replace(/width="\d+" height="\d+"/,'width="112" height="184"'),h=r*1.55;x.drawImage(await loadImg(svgUrl(s)),px-h*56/92/2,y-h/2,h*56/92,h)};
 return{c,x,T,logo}}
async function paintBd(p,m){const W=1080,H=1350,{c,x,T,logo}=await canvas(W,H),G='#F5B800';
 // letras grandes ao fundo, como no modelo
 T('PARABÉNS',-18,190,232,{w:800,c:'#191919'});
 await logo(126,132,56);T('TRIGO SUL',W-70,122,46,{w:800,a:'right',ls:'3px'});x.fillStyle=G;x.fillRect(W-70-300,142,300,6);T(M[m].n.toUpperCase(),W-70,198,40,{w:800,c:G,a:'right',max:620});
 const cx=668,cy=578,R0=330;x.fillStyle=G;x.beginPath();x.arc(cx-26,cy+26,R0+26,0,7);x.fill();x.save();x.beginPath();x.arc(cx,cy,R0,0,7);x.clip();x.fillStyle='#242424';x.fillRect(cx-R0,cy-R0,R0*2,R0*2);
 const f=imgOk(p)?S.photo[p]:'-';if(f&&f!=='-'){const im=await loadImg(f);x.drawImage(im,cx-R0,cy-R0,R0*2,R0*2)}else T(P[p].n.split(' ').map(t=>t[0]).slice(0,2).join(''),cx,cy+80,230,{w:800,c:G,a:'center'});
 x.restore();
 x.fillStyle=G;x.fillRect(0,958,24,190);T('FELIZ',70,1020,66,{w:800,c:G,ls:'2px'});T('ANIVERSÁRIO',70,1080,66,{w:800,c:G,ls:'2px'});T(P[p].n,70,1146,60,{w:800,max:940});
 x.fillStyle=G;x.fillRect(0,1196,W,154);T(VERSO[0]+' '+VERSO[1],W/2,1262,31,{w:700,c:'#111',a:'center',max:980});T(VERSO[2],W/2,1310,30,{w:800,c:'#111',a:'center'});return c}
const ORD=['abf','seg','segk','start','acol','rec','stage','back','kids','mid','cafe','env','plaq'];
const cultoOf=(d,k)=>ORD.filter(m=>M[m]&&(k?m===k:slots(m,d).length)).map(m=>{const g=[];slots(m,d).forEach((s,i)=>{const p=team(m,d)[i],n=p?P[p].n:'A definir',l=g.find(x=>x[0]===s);l?l[1].push(n):g.push([s,[n]])});return[M[m].n,g.length?g.map(([s,n])=>[g.length===1?'':s,n]):[['',['Não serve neste culto']]]]});
const cultoMsg=(d,k)=>`*ESCALA DO CULTO*${dd(d).sp?'\n*'+dd(d).sp+'*':''}\n${dd(d).full}, ${dd(d).turn}\n\n`+cultoOf(d,k).map(([t,g])=>`*${t}*\n`+g.map(([s,n])=>(s?s+': ':'')+n.join(', ')).join('\n')).join('\n\n')+'\n\nChegar 1 hora antes do culto. Qualquer imprevisto, avise a liderança.';
const mesOf=m=>D.map(d=>[d.full+spd(d.id),cultoOf(d.id,m)[0][1]]);
const mesMsg=m=>`*${M[m].n.toUpperCase()}, ${NM.toUpperCase()} DE ${ANO}*\n\n`+mesOf(m).map(([t,g])=>`*${t}*\n`+g.map(([s,n])=>(s?s+': ':'')+n.join(', ')).join('\n')).join('\n\n')+'\n\nChegar 1 hora antes do culto. Qualquer imprevisto, avise a liderança.';
const paintCulto=(d,m)=>paint('ESCALA DO CULTO',dd(d).full.split(',')[0].toUpperCase()+' • '+d+'/'+MM+'/'+ANO+(dd(d).sp?' • '+dd(d).sp.toUpperCase():''),cultoOf(d,m)),paintMes=m=>paint(M[m].n.toUpperCase(),'ESCALA DE '+NM.toUpperCase()+' DE '+ANO,mesOf(m),1);
async function paint(tit,sub,l,rows){const W=1080,h=([,g])=>70+g.reduce((a,[,n])=>a+n.length*46+14,12),col=l.length>4?2:1,cw=col===2?450:940,y=Array(col).fill(330),pos=l.map((b,n)=>{if(rows&&n%col===0)y.fill(Math.max(...y));const i=rows?n%col:y.indexOf(Math.min(...y)),q=[70+i*(cw+40),y[i]];y[i]+=h(b)+28;return q}),H=Math.max(...y)+150,{c,x,T,logo}=await canvas(W,Math.max(H,1080)),G='#F5B800',B=Math.max(H,1080);
 await logo(118,112,50);T('TRIGO SUL',190,122,46,{w:800,ls:'3px'});x.fillStyle=G;x.fillRect(190,142,300,6);T(tit,70,238,68,{w:800,c:G,max:940});T(sub,70,292,38,{w:700,max:940});
 l.forEach((b,i)=>{const[px,py]=pos[i];x.fillStyle='#191919';x.fillRect(px,py,cw,h(b));x.fillStyle=G;x.fillRect(px,py,cw,56);T(b[0].toUpperCase(),px+20,py+40,31,{w:800,c:'#111',max:cw-40});let yy=py+56;for(const[s,n]of b[1]){yy+=12;n.forEach((t,k)=>{yy+=46;if(s&&!k)T(s,px+20,yy-8,col===2?24:30,{w:600,c:'#d2d2d2',max:col===2?150:360});T(t,px+(s?(col===2?180:400):20),yy-8,col===2?27:33,{w:700,max:cw-(s?(col===2?195:420):40)})});yy+=2}});
 x.fillStyle=G;x.fillRect(0,B-110,W,110);T('CHEGAR 1H ANTES do horário do culto',W/2,B-64,32,{w:800,c:'#111',a:'center'});T('QUALQUER IMPREVISTO, informar à liderança',W/2,B-24,28,{w:700,c:'#111',a:'center'});return c}
// Resumo do mês de um ministério: o líder consulta e o líder geral confere antes de aprovar
const mesView=m=>`<div class="poster mes"><h3>${M[m].n}, ${NM} de ${ANO}</h3><div class="grid">${mesOf(m).map(([t,g])=>`<div class="c"><h3>${t}</h3>${g.map(([s,n])=>`<div>${s?`<small>${s}</small>`:''}${n.join('<br>')}</div>`).join('')}</div>`).join('')}</div></div>`;
const cargaTxt=m=>{const n={};for(const d of ALL)for(const p of team(m,d))if(p)n[p]=(n[p]||0)+1;return Object.entries(n).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'pt'))};
// ---- Cultos especiais: só o líder geral acrescenta, cancela e muda quantas pessoas cada ministério precisa
const calFim=()=>{const n=probs('').length;return n?'A escala tem '+pl(n,'ajuste','ajustes')+' para resolver.':'A escala do dia já está sem conflitos.'};
const reabre=()=>{if(rel()){S.live=JSON.parse(JSON.stringify(S.a));S.lcal=JSON.parse(JSON.stringify(S.cal));S.gok=Object.fromEntries(MS.map(k=>[k,1]))}};
const aviso=(t,x,cx,ate)=>{S.avs=S.avs.filter(y=>y.cx!==cx);if(t)S.avs.push({id:nid(),to:'all',by:'geral',st:'ok',ate,dt:dm(today()),t,x,cx})};
// Depois que a escala está montada, a mudança mexe só no dia alterado. As vagas novas são preenchidas sem criar conflito.
function calMuda(fn){const old={};for(const m of MS)for(const d of ALL)old[m+d]=slots(m,d);const was=[...ALL];if(S.a)reabre();fn();sync();
 for(const d of ALL)if(!was.includes(d))for(const p of PEOPLE)for(const m of P[p].m){const a=S.av[p][m];if(!a.includes(d)&&was.every(x=>a.includes(x))){a.push(d);a.sort()}}
 if(!S.a)return;const mx=new Set(),vg=[];
 for(const m of MS){S.a[m]??={};for(const d of Object.keys(S.a[m]))if(!ALL.includes(d))delete S.a[m][d];
  for(const d of ALL){const t=S.a[m][d],n=slots(m,d);if(t&&t.length===n.length)continue;mx.add(m);const o=(t||[]).map((p,i)=>[p,old[m+d]?.[i]]),nt=n.map(f=>{const i=o.findIndex(x=>x[1]===f&&x[0]);return i<0?null:o.splice(i,1)[0][0]});S.a[m][d]=nt;nt.forEach((p,i)=>{if(!p)vg.push([m,d,i])})}}
 for(const[m,d,i]of vg){if(S.a[m][d][i])continue;const l=cands(m,d,i),c=M[m].woman&&!S.a[m][d].some(p=>p&&fem(p))&&l.find(x=>fem(x.q))||l[0]||cands(m,d,i,true).find(x=>x.lim==='Passaria da metade');if(c)put(m,d,i,c.q)}
 for(const x of S.sw)if(x.st==='pend'&&(!ALL.includes(x.d)||x.d2&&!ALL.includes(x.d2)))x.st='nao';
 for(const m of mx)if(S.ph===1)S.st[m]='lider';else delete S.gok[m]}
const calDias=()=>[...new Set([...REG,...Object.keys(S.cal.x)])].sort(),calN=(m,d,f)=>f.q[m]??slots0(m,d).length;
const calForm=f=>{const nv=!f.d0,ok=f.d&&f.d.slice(0,8)===MES,d=ok?f.d.slice(8):'';
 return `<div class="min">${nv?`<h3>Culto novo</h3><label class="sel" for="cd"><span>Data</span><input type="date" id="cd" data-w="d" min="${MES}01" max="${FIMM}" value="${f.d}"></label>`:''}<label class="sel" for="cn"><span>Nome do culto${nv?'':' (opcional)'}</span><input id="cn" data-w="n" maxlength="30" autocomplete="off" placeholder="Ex.: Conferência" value="${esc(f.n)}"></label><label class="sel" for="ct"><span>Período</span><select id="ct" data-w="t">${['pela manhã','à tarde','à noite'].map(t=>`<option ${t===f.t?'selected':''}>${t}</option>`).join('')}</select></label><label class="sel" for="ch"><span>Horário do culto (opcional)</span><input type="time" id="ch" data-w="h" value="${f.h}"></label>`+
 `<div><h3>Quantas pessoas cada ministério precisa</h3><ul class="list">${MS.map(m=>{const n=calN(m,d||'07',f),b=slots0(m,d||'07').length;return it(M[m].n,sm(n===b?'Como nos outros cultos':n?'Nos outros cultos: '+b:'Não serve neste culto',n===b?'':'tag'),`<div class="stp"><button data-a="calq" data-v="${m}|-1" aria-label="Menos em ${M[m].n}" ${n?'':'disabled'}>−</button><b aria-live="polite">${n}</b><button data-a="calq" data-v="${m}|1" aria-label="Mais em ${M[m].n}" ${n>=(M[m].pair?2:15)?'disabled':''}>+</button></div>`)}).join('')}</ul></div>`+
 (U.err?`<div class="alert" role="alert">${U.err}</div>`:'')+`<div class="acts two">${btn('avcancel','Voltar','','b2')}${btn('calsave','Salvar')}</div>${nv?'':REG.includes(d)?btn('caloff','Cancelar este culto',d,'b2 wide'):btn('caldel','Retirar este culto',d,'b2 wide')}</div>`};
function calView(){const f=U.nw?.cal?U.nw:null;
 return btn('tab','Voltar ao mês','mes','b2')+top('Cultos de '+NM,pl(D.length,'culto','cultos')+'. Cada pessoa serve em até '+HALF+'.')+(S.a?`<p class="tip">A escala já está montada. O que você mudar mexe só no culto alterado${S.pub?', e a equipe só vê depois que você divulgar a nova versão':' e volta para aprovação'}.</p>`:'')+
 `<div class="min"><h3>Horário dos cultos</h3><div class="acts two">${[['thu','Quinta'],['sun','Domingo']].map(([k,t])=>`<label class="sel" for="h-${k}"><span>${t}</span><input type="time" id="h-${k}" data-hc="${k}" value="${S.cal.h?.[k]||''}"></label>`).join('')}</div><p class="note" style="margin:0">Com o horário, o aplicativo diz a que horas chegar e marca certo na agenda do celular.</p></div>`+
 (f&&!f.d0?calForm(f):btn('calnew','Acrescentar um culto','','b1 wide'))+
 `<ul class="list">${calDias().map(d=>{const x=mkD(d),off=S.cal.off[d],q=S.cal.q[d],o=f?.d0===d;return it(x.full+(x.sp?', '+x.sp:''),off?sm('Cancelado','why'):sm('Culto '+x.turn+'. '+pl(MS.reduce((a,m)=>a+slots(m,d).length,0),'pessoa','pessoas'))+(REG.includes(d)?'':sm('Culto especial','tag'))+(q?sm(Object.entries(q).filter(([m])=>M[m]).map(([m,n])=>M[m].n+': '+(n||'não serve')).join(', '),'tag'):''),off?btn('calon','Reativar',d,'b2'):o?'':btn('calo','Alterar',d,'b2'))+(o?`<li>${calForm(f)}</li>`:'')}).join('')}</ul>`}
// Quem já tinha enviado os dias confirma o culto novo com um toque
const nvD=p=>S.pub?[]:ALL.filter(d=>!REG.includes(d)&&!S.cf[p+'|'+d]&&(S.sent[p]||S.ph));
const nvBox=p=>nvD(p).map(d=>`<div class="min nv"><h3>Culto novo: ${dd(d).sp||low(d)}</h3><p>${dd(d).full}, ${dd(d).turn}. ${U.eu?p+' pode':'Você pode'} servir?</p><div class="acts two">${btn('nd','Não posso',d+'|','b2')}${btn('nd','Posso',d+'|1')}</div></div>`).join('');
// ---- Lembretes no celular. Aqui são simulados.
const LEM=[['ab','Prazo aberto','No dia 18, às 9h','Quem ainda não informou'],['ve','Faltam 2 dias','No dia 20, às 18h','Quem ainda não informou'],['ul','Último dia','No dia 22, às 9h','Quem ainda não informou'],['cu','Confirmar a escala','Na véspera do culto, às 9h. Quem não responde recebe de novo às 15h e às 19h, e o líder recebe a lista às 19h','Quem está na escala'],['li','Algo esperando aprovação','Na hora em que chega','Líderes e líder geral']];
const paraQuem=p=>[p,...filhos(p)];
const simSt=()=>{try{const[k,r]=(localStorage.getItem('sim')||'').split(':');return k===E.sim?.k?r:''}catch{return''}},simPoe=r=>{try{localStorage.setItem('sim',E.sim.k+':'+r)}catch{}};
function simReq(x){const d=x.d.slice(8),s=S.a?.[x.m]?.[d];if(!s||MES!==x.d.slice(0,8))return'';S.a[x.m][d]=[E.eu,...s.slice(1)];try{return '<ul class="list">'+reqBox(x.m,d).replace('data-a="sendreq"','data-a="simr" ').replace(/data-a="req" data-v=""/,'data-a="simr" data-v="nao"').replace('data-v="'+x.m+'|'+d+'"','data-v="tr"')+'</ul>'}finally{S.a[x.m][d]=s}}
function simBox(p){const x=E.sim;if(!x||U.eu||p!==E.eu||!M[x.m])return'';const r=simSt(),n=M[x.m].n,d=x.d.slice(8),h=MES===x.d.slice(0,8)&&ALL.includes(d)?' '+hQ(p,d,[x.m]):'',fim=`<p class="tip">Isto é uma simulação. Nada muda na escala e ninguém é avisado.</p>`,bt=`<div class="acts two">${btn('simr','Recomeçar','','b2')}${btn('simfim','Encerrar simulação','','b2')}</div>`;
 return r==='vou'?`<div class="min"><p class="ver">${svg(I.ok,18)}<span>Você confirmou que vai servir amanhã, em ${n}.${h}</span></p>${fim}${bt}</div>`:r==='tr'?`<div class="min nv"><h3>Troca solicitada para amanhã</h3><p>Falta o líder de ${n} aprovar. Até lá, você continua na escala.</p>${fim}${bt}</div>`:
 `<div class="min nv"><h3>Você serve amanhã. Você confirma?</h3><p>${n}, ${dm(x.d)}.${h}</p>${btn('simr','Confirmar que vou servir','vou','b1 wide')}${r==='pede'?simReq(x):btn('simr','Solicitar troca','pede','b2 wide')}${fim}</div>`}
const ativaBox=p=>U.eu||S.mute[p]||!CEL||!(podePush||iOS)||window.Notification?.permission==='granted'?'':`<button class="opt" data-a="tab" data-v="lemb">${svg(I.bell,30)}<span><b>Ative os avisos neste celular</b>Sem isso, o aviso da véspera não chega. Toque aqui</span></button>`;
const vesp=()=>S.lem.cu?E.vesp||[]:[],vJoin=l=>{const o={};for(const x of l){const k=x.d+'|'+x.p;(o[k]??={k,d:x.d,p:x.p,ms:[],tr:[]}).ms.push(x.m);if(x.tr)o[k].tr.push(x.m)}return Object.values(o)};
const vHoje=d=>d<=today()?'hoje':'amanhã',vSt=x=>x.tr.length?'tr':S.conf[x.k]?'vou':'';
function confBox(p){const me=U.eu||p,l=vJoin(vesp().filter(x=>U.eu?x.p===p:x.p===me||filhos(me).includes(x.p)));
 return l.map(x=>{const f=x.p!==E.eu,n=P[x.p].n.split(' ')[0],s=vSt(x),ms=e2(x.ms.map(m=>M[m].n)),h=x.d.slice(0,8)===MES&&ALL.includes(x.d.slice(8))?' '+hQ(x.p,x.d.slice(8),x.ms):'';
  if(s==='vou')return `<p class="ver">${svg(I.ok,18)}<span>${f?n+' confirmou':'Você confirmou'} que vai servir ${vHoje(x.d)}, em ${ms}.${h}</span></p>`;
  if(s==='tr')return `<div class="min nv"><h3>Troca solicitada para ${vHoje(x.d)}</h3><p>Falta o líder de ${e2(x.tr.map(m=>M[m].n))} aprovar. Até lá, ${f?n+' continua':'você continua'} na escala.</p></div>`;
  return `<div class="min nv"><h3>${f?n+' serve':'Você serve'} ${vHoje(x.d)}. ${f?'Confirma?':'Você confirma?'}</h3><p>${ms}, ${dm(x.d)}.${h}</p>${btn('conf','Confirmar que '+(f?'vai':'vou')+' servir',x.k,'b1 wide')}${x.ms.map(m=>btn('conftr','Solicitar troca'+(x.ms.length>1?' em '+M[m].n:''),x.k+'|'+m,'b2 wide')).join('')}</div>`}).join('')}
const SEMANA=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const chamQuem=p=>P[p].w?p:paisOf(p).find(q=>P[q].w)||'',chamTxt=x=>{const q=chamQuem(x.p),f=q!==x.p,n=P[x.p].n.split(' ')[0],ac=S.acc[x.p]||paisOf(x.p).some(k=>S.acc[k]);return `Olá, ${P[q].n.split(' ')[0]}! A paz! ${f?n+' está':'Você está'} na escala de ${vHoje(x.d)}, ${SEMANA[new Date(x.d+'T12:00:00Z').getUTCDay()]}, ${dm(x.d)}, em ${e2(x.ms.map(m=>M[m].n))}. ${ac?`Confirme no aplicativo ou solicite a troca por lá: ${location.origin+location.pathname}`:`${f?'Confirma que '+n+' vai':'Você confirma que vai'} servir? Pode me responder por aqui.`}`};
const chamIt=(x,m)=>{const q=chamQuem(x.p),pa=paisOf(x.p),o=U.ch===x.k,ac=S.acc[x.p]||pa.some(k=>S.acc[k]);return it(P[x.p].n,(m?'':sm(x.ms.map(k=>M[k].n).join(', ')))+(ac?'':sm('Ainda não entrou no aplicativo','tag'))+(x.p===E.eu?sm('É você. Responda em Servir','tag'):q&&q!==x.p?sm('A mensagem vai para '+P[q].n):!q?sm(pa.length?'Fale com '+paisTxt(x.p):'Sem WhatsApp no cadastro','why'):''),x.p===E.eu||!q?'':o?'':btn('cham','Chamar',x.k,'b2'))+(o&&q?`<li class="min">${zapB(chamTxt(x),fz(P[q].w),'Chamar no WhatsApp','b1 wide')}${btn('cham','Fechar','','b2 wide')}</li>`:'')};
// Quem ainda falta na equipe: aparece para o líder a partir das 19h da véspera e no dia do culto
const cobra=()=>E.lm.map(m=>[m,vJoin(vesp().filter(x=>x.m===m&&x.p!==E.eu&&(x.d<=today()||E.hora>='19:00'))).filter(x=>!vSt(x))]).filter(x=>x[1].length);
const cobraStrip=()=>U.eu?'':cobra().map(([m,l])=>`<button class="opt" data-a="cobrar" data-v="${m}">${svg(I.team,30)}<span><b>${M[m].n}: ${pl(l.length,'pessoa ainda não respondeu','pessoas ainda não responderam')}</b>Toque para ver quem falta e chamar no WhatsApp</span></button>`).join('');
// Quem confirmou, para o líder (a equipe dele) e para o líder geral (todos)
function confPainel(m){const l=vesp().filter(x=>P[x.p]&&(!m||x.m===m)),nm=x=>P[x.p].n+(m?'':' ('+e2(x.ms.map(k=>M[k].n))+')');
 return [...new Set(l.map(x=>x.d))].sort().map(d=>{const a=vJoin(l.filter(x=>x.d===d)),g=s=>a.filter(x=>vSt(x)===s),v=g('vou'),t=g('tr'),n=g(''),na=n.filter(x=>!S.acc[x.p]).length,bl=(k,q,c,o)=>q.length?`<details ${o&&q.length<13?'open':''}><summary>${k} (${q.length})</summary>${sm(q.map(nm).join(', '),c)}</details>`:'';
  return `<div class="min"><h3>Quem confirmou para ${vHoje(d)}, ${dm(d)}</h3><div class="nums"><p><b>${v.length}</b>${v.length===1?'confirmou':'confirmaram'}</p><p><b>${t.length}</b>${t.length===1?'pediu troca':'pediram troca'}</p><p><b class="${n.length?'red':''}">${n.length}</b>sem resposta</p></div>${n.length?`<details ${n.length<13||n.some(x=>x.k===U.ch)?'open':''}><summary>Sem resposta (${n.length})</summary><ul class="list" style="margin-top:8px">${n.map(x=>chamIt(x,m)).join('')}</ul></details>`:''}${na?sm(na===1?'1 ainda não entrou no aplicativo, então não recebe o aviso':na+' ainda não entraram no aplicativo, então não recebem o aviso','why'):''}${bl('Pediram troca',t,'why',1)}${bl('Confirmaram',v,'good')}</div>`}).join('')}
function notif(p){const l=[];if(S.mute[p])return l;for(const q of paraQuem(p)){const f=q!==p;
  if(S.ph===0&&!S.sent[q])for(const[k,d,h,t]of[['ve','20','18h','Faltam 2 dias para informar os dias'],['ul','22','9h','Hoje é o último dia para informar os dias']])if(S.lem[k])l.push({k:k+(f?'~'+q:''),d:PZ.ab.slice(0,8)+d,h,t:f?q+': '+t[0].toLowerCase()+t.slice(1):t,x:f?'Informe pelo seu aplicativo quando '+q+' pode servir em '+NM+'.':'Marque quando você pode servir em '+NM+'.'});
  if(S.pub&&S.lem.cu)for(const d of ALL){const ms=P[q].m.filter(m=>team(m,d).includes(q));if(ms.length&&MES+d>today())l.push({k:'cu'+d+(f?'~'+q:''),d:plus(MES+d,-1),h:'9h',t:f?q+' serve amanhã. Confirma?':'Você serve amanhã. Você confirma?',x:e2(ms.map(m=>M[m].n))+'. '+dd(d).full+spd(d)+'. '+hQ(q,d,ms)})}}
 for(const x of S.lems){if(!x.on||x.d<today())continue;const g=grupo(x.to),q=paraQuem(p).filter(q=>g.includes(q));if(q.length)l.push({k:'l'+x.id,d:x.d,h:hz(x.h),t:esc(x.t),x:q.includes(p)?'Lembrete do líder geral':'Lembrete do líder geral para '+e2(q)})}
 return l.sort((a,b)=>a.d.localeCompare(b.d)||parseInt(a.h)-parseInt(b.h))}
// Lembretes criados pelo líder geral: texto, para quem, dia e hora
const LPARA=()=>[['all','Todos os voluntários'],['no','Quem ainda não informou os dias'],['es','Quem está na escala do mês'],['li','Só os líderes'],...MS.map(m=>[m,'Só '+M[m].n])];
const grupo=t=>PEOPLE.filter(p=>t==='all'||(t==='no'?!S.sent[p]:t==='es'?S.a&&MS.some(m=>ALL.some(d=>team(m,d).includes(p))):t==='li'?MS.some(m=>LD(m)===p||M[m].co===P[p].n):P[p].m.includes(t)));
const recebem=t=>new Set(grupo(t).flatMap(p=>[...(proprio(p)?[p]:[]),...paisOf(p)]).filter(p=>!S.mute[p])).size,hz=h=>h.replace(/^0/,'').replace(':','h').replace(/h00$/,'h');
function meusLem(){const f=U.nw?.lem?U.nw:null,l=[...S.lems].sort((a,b)=>(a.d+a.h).localeCompare(b.d+b.h)),form=()=>`<div class="min"><h3>${f.id?'Mudar lembrete':'Novo lembrete'}</h3><label class="sel" for="lt"><span>O que lembrar</span><textarea id="lt" data-w="t" maxlength="140" placeholder="Ex.: Reunião dos voluntários no sábado, às 17h.">${esc(f.t)}</textarea></label><label class="sel" for="lp"><span>Para quem</span><select id="lp" data-w="to">${LPARA().map(([v,t])=>`<option value="${v}" ${v===f.to?'selected':''}>${t}</option>`).join('')}</select></label><label class="sel" for="ld"><span>Dia</span><input type="date" id="ld" data-w="d" min="${today()}" value="${f.d}"></label><label class="sel" for="lh"><span>Hora</span><input type="time" id="lh" data-w="h" value="${f.h}"></label>${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${btn('lemsave','Salvar')}</div></div>`;
 return(f?form():btn('lemnew','Novo lembrete','','b1 wide'))+(l.length?`<div><h3>Criados por você (${l.length})</h3><ul class="list">${l.map(x=>{const foi=x.d<today(),n=recebem(x.to);return `<li class="min"><div class="it" style="padding:0;background:none;border:0"><div><b>${esc(x.t)}</b>${sm(dy(x.d)+', às '+hz(x.h))+sm(LPARA().find(y=>y[0]===x.to)?.[1]+(foi?'':': '+pl(n,'pessoa recebe','pessoas recebem')))+(foi?sm(x.on?'Dia já passou':'Não foi enviado','tag'):'')}</div></div><div class="acts">${foi?'':btn('lemon',x.on?'Ligado':'Desligado',x.id,x.on?'b1':'b2')+btn('lemedit','Mudar',x.id,'b2')}${btn('lemdel','Apagar',x.id,'b2')}</div></li>`}).join('')}</ul></div>`:'')}
// Leitura: a pessoa confirma cada lembrete que já chegou. Só depois disso pode desligar.
const leu=(p,k)=>!!S.rd[p]?.[k],chegou=n=>n.d<=today(),falta=p=>notif(p).filter(n=>n.k.slice(0,2)!=='cu'&&chegou(n)&&!leu(p,n.k));
const rdZera=k=>{for(const p in S.rd)delete S.rd[p][k]};
// Lembretes que já chegaram, com quem recebeu
// O lembrete do filho tem confirmação própria no aplicativo do pai ou da mãe
const base=k=>k.split('~')[0],leuTudo=(p,k)=>!notif(p).some(n=>base(n.k)===k&&!leu(p,n.k))||S.mute[p];
const chegados=()=>{const o={};for(const p of Object.keys(P)){if(!proprio(p)||!PEOPLE.includes(p)&&!acomp(p))continue;for(const n of notif(p))if(n.k.slice(0,2)!=='cu'&&chegou(n)){const k=base(n.k),x=o[k]??={k,d:n.d,h:n.h,t:k==='ve'?'Faltam 2 dias para informar os dias':k==='ul'?'Último dia para informar os dias':k[0]==='c'?'Véspera de servir':n.t,l:[]};if(!x.l.includes(p))x.l.push(p)}}
 for(const p in S.rd)for(const k of Object.keys(S.rd[p]).map(base))if(o[k]&&P[p]&&!o[k].l.includes(p))o[k].l.push(p);return Object.values(o)};
function leitura(m){const nm=p=>P[p].n+(m&&!P[p].m.includes(m)?' (por '+e2(filhos(p).filter(q=>P[q].m.includes(m)))+')':''),l=chegados().map(x=>({...x,l:x.l.filter(p=>!m||paraQuem(p).some(q=>P[q]?.m.includes(m)))})).filter(x=>x.l.length),of=Object.keys(P).filter(p=>S.mute[p]&&(!m||paraQuem(p).some(q=>P[q]?.m.includes(m))));
 return `<div><h3>Quem confirmou a leitura</h3>${l.map(x=>{const y=x.l.filter(p=>leuTudo(p,x.k)),n=x.l.filter(p=>!leuTudo(p,x.k));return `<div class="min"><h3>${x.t}</h3><p class="note" style="margin:0">${dm(x.d)}, ${x.h}</p><div class="nums"><p><b>${y.length}</b>${y.length===1?'confirmou':'confirmaram'}</p><p><b class="${n.length?'red':''}">${n.length}</b>ainda não</p></div>${n.length?`<details ${n.length<13?'open':''}><summary>Não confirmaram (${n.length})</summary>${sm(n.map(nm).join(', '))}</details>`:''}${y.length?`<details ${y.length<13?'open':''}><summary>Confirmaram (${y.length})</summary>${sm(y.map(nm).join(', '),'good')}</details>`:''}</div>`}).join('')||'<p class="note">Nenhum lembrete chegou ainda neste momento do mês.</p>'}${of.length?`<p class="note">Desligaram os lembretes: ${of.map(nm).join(', ')}.</p>`:''}</div>`}
const ntCard=(n,p)=>`<article class="nt"><p>${svg(I.bell,16)}Trigo Sul<span>${dm(n.d)}, ${n.h}</span></p><b>${n.t}</b><p>${n.x}</p>${p&&chegou(n)&&n.k.slice(0,2)!=='cu'?leu(p,n.k)?sm('Leitura confirmada','good'):btn('leu','Confirmar leitura',p+'|'+n.k,'b1'):''}</article>`;
function lembVol(p){const l=notif(p),k=filhos(p);return btn('tab','Voltar','perfil','b2')+top('Lembretes no celular','O aplicativo avisa no fim do prazo e na véspera de servir.'+(k.length?' Os de '+e2(k)+' também chegam para você.':''))+
 `<button class="opt mi" data-a="mute" data-v="${p}" aria-pressed="${!S.mute[p]}" ${!S.mute[p]&&falta(p).length?'disabled style="opacity:.75"':''}>${svg(I.bell,30)}<span><b>Receber lembretes: ${S.mute[p]?'não':'sim'}</b>${!S.mute[p]&&falta(p).length?'Para desligar, confirme antes a leitura abaixo':'Toque para '+(S.mute[p]?'ligar':'desligar')}</span></button>`+(S.mute[p]?'':avisaBox())+
 (S.mute[p]?'':`<h3>${S.pub?'Os próximos':'Os deste prazo'}</h3>`+(l.map(n=>ntCard(n,p)).join('')||`<p class="note">${S.pub?'Você não serve nos próximos cultos.':S.ph?'Os lembretes de véspera aparecem quando a escala sair.':'Você já informou os dias. O próximo lembrete chega na véspera de servir.'}</p>`)+'')}
function lembGeral(inf){const no=act().filter(p=>!S.sent[p]),n=k=>k==='cu'?S.pub?act().filter(p=>days(p).length&&!S.mute[p]).length:null:k==='li'?null:S.ph?null:new Set(no.flatMap(p=>[...(proprio(p)?[p]:[]),...paisOf(p)]).filter(p=>!S.mute[p])).size;
 return (S.ph?btn('tab','Voltar aos avisos','avisos','b2'):'')+top('Lembretes','O aplicativo avisa no celular de cada um, sem ninguém precisar lembrar. No menor, o pai e a mãe também recebem.')+meusLem()+leitura()+
 `<div><h3>Automáticos</h3><ul class="list">${LEM.map(([k,t,q,w])=>{const c=n(k);return it(t,sm(q)+sm(w+(c===null?'':': '+pl(c,'pessoa recebe','pessoas recebem'))),btn('lem',S.lem[k]?'Ligado':'Desligado',k,S.lem[k]?'b1':'b2'))}).join('')}</ul></div>`+
 (S.ph?'':`<div><h3>Também no grupo do WhatsApp</h3><p class="note">Se quiser reforçar, poste este texto nos grupos.</p><div class="msg">Voluntários, a disponibilidade para as escalas de ${NM} está aberta! Entrem no aplicativo até ${dm(PZ.ul)} e marquem os dias em que podem servir: ${location.origin+location.pathname}</div></div>
  <div><h3>Quem ainda não informou (${no.length})</h3><p class="note">${no.map(p=>P[p].n).join(', ')||'Todos informaram.'}</p></div>`)}
// ---- Substituto do líder geral: aprova no lugar dele, só no período escolhido
const subOn=p=>!!S.sub&&S.sub.p===p&&!!P[p]&&today()>=S.sub.de&&today()<=S.sub.ate;
const nid=()=>Date.now()*1000+Math.floor(Math.random()*1000);
const eu=()=>U.role==='geral'&&U.sb?U.sb:U.eu||U.v,gnome=()=>U.role==='geral'&&U.sb?P[U.sb].n+', no lugar do líder geral':'Líder geral';
const subSt=()=>!S.sub?'Ninguém escolhido':today()>S.sub.ate?'Período encerrado em '+dm(S.sub.ate):P[S.sub.p].n+(today()<S.sub.de?', a partir de '+dm(S.sub.de):', até '+dm(S.sub.ate));
function subView(){const f=U.nw?.sub?U.nw:null,at=S.sub&&today()<=S.sub.ate,ld=p=>MS.filter(m=>LD(m)===p||M[m].co===P[p].n),ps=PEOPLE.filter(p=>signed(p)&&!isKid(p)&&p!==E.chefe).sort((a,b)=>!!ld(b).length-!!ld(a).length||P[a].n.localeCompare(P[b].n,'pt'));
 return btn('tab','Voltar','termos','b2')+top('Meu substituto','Se você viajar ou ficar sem celular, esta pessoa aprova no seu lugar, só no período que você escolher.')+
 (at?`<div class="who">${pic(S.sub.p)}<div><h2>${P[S.sub.p].n}</h2><p class="note" style="margin:0">De ${dm(S.sub.de)} a ${dm(S.sub.ate)}. ${today()<S.sub.de?'Ainda não começou.':'Está valendo agora.'}</p></div></div>${btn('subend','Encerrar agora','','b2 wide')}`:'')+
 (f?`<div class="min"><label class="sel" for="sp"><span>Quem</span><select id="sp" data-w="p"><option value="">Escolha</option>${ps.map(p=>`<option value="${p}" ${f.p===p?'selected':''}>${P[p].n}${ld(p).length?', líder de '+ld(p).map(m=>M[m].n).join(' e '):''}</option>`).join('')}</select></label><label class="sel" for="sd"><span>De</span><input type="date" id="sd" data-w="de" min="${today()}" value="${f.de}"></label><label class="sel" for="sa"><span>Até</span><input type="date" id="sa" data-w="ate" min="${today()}" value="${f.ate}"></label>${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${btn('subsave','Confirmar')}</div></div>`:at?'':btn('subnew','Escolher substituto','','b1 wide'))+
 `<div class="min"><h3>O que a pessoa pode fazer</h3><ul class="ori">${['Aprovar e divulgar a escala','Decidir parâmetros, avisos e orientações','Analisar indicações e conferir termos'].map(t=>`<li>${svg(I.ok,18)}<span>${t}</span></li>`).join('')}</ul><h3>O que ela não vê nem muda</h3><ul class="ori">${['As suas anotações e os prints dos cadastros','As observações que só você vê no histórico','A escolha do substituto'].map(t=>`<li class="gone">${svg('M6 12h12',18)}<span style="text-decoration:none">${t}</span></li>`).join('')}</ul><p class="note" style="margin:0">Você continua com o seu acesso normal, e tudo o que ela decidir fica registrado aqui.</p></div>`+
 `<div><h3>O que foi decidido no seu lugar (${S.slog.length})</h3>${S.slog.length?`<ol class="tl">${[...S.slog].reverse().map(x=>`<li><b>${dm(x.d)}, ${esc(x.w)}</b><p class="tx">${esc(x.t)}</p></li>`).join('')}</ol>`:'<p class="note">Nada até agora.</p>'}</div>`}
// ---- Autorização de dados e fotos. Pelo menor, só o pai, a mãe ou o responsável autoriza.
const auOk=p=>!!S.au[p]&&!(eraKid(p)&&!isKid(p)&&S.au[p].by!==p),imgOk=p=>!!S.au[p]?.img,auPais=p=>isKid(p)&&paisOf(p).length>0;
const AUT=[['O que fica guardado','Nome, foto, data de nascimento, estado civil, WhatsApp e e-mail. Também as respostas do cadastro sobre a vida na igreja e os registros da liderança sobre o servir.'],['Para que serve','Só para organizar as escalas, os avisos e os aniversários do voluntariado.'],['Quem vê','Só o líder do ministério e o líder geral veem os dados e os registros. A equipe vê o nome, a foto e o dia do aniversário, sem o ano.'],['Você pode mudar de ideia','Para corrigir ou apagar os dados, fale com o seu líder.']];
const autTxt=()=>`<dl class="aut">${AUT.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
function autStep(p){const k=isKid(p),n=U.eu;
 if(auPais(p)&&!n)return prog(1)+`<div class="lock">${svg(I.lock,84)}<h2>Falta a autorização dos pais</h2><p>${paisTxt(p)} ${paisOf(p).length>1?'podem':'pode'} autorizar pelo próprio aplicativo. Basta um deles.</p></div>`+selVol();
 return prog(1)+top(k?'Dados e foto de '+p:'Seus dados e sua foto',k?'Como '+p+' é menor de idade, quem autoriza é o pai, a mãe ou o responsável.':'Antes de começar, veja como o aplicativo usa os seus dados.')+selVol()+`<div class="min">${autTxt()}</div>`+
 `<button class="opt mi ck" data-a="auimg" aria-pressed="${U.img!==false}"><i>${U.img!==false?svg(I.ok,20):''}</i><span><b>Usar a foto no quadro de aniversário</b>O quadro vai para o grupo do ministério no WhatsApp. É opcional.</span></button>`+btn('auok',k?'Autorizo o uso dos dados de '+p:'Autorizo o uso dos meus dados',p,'b1 wide')+'<p class="note">Sem esta autorização, não dá para usar o aplicativo.</p>'}
const autBox=p=>S.au[p]?`<div><h3>Autorização de dados e fotos</h3><ul class="list">${it('Autorizado',sm('Em '+S.au[p].d+(S.au[p].by!==p&&P[S.au[p].by]?', por '+P[S.au[p].by].n:''),'good')+sm('Foto no quadro de aniversário: '+(imgOk(p)?'sim':'não')),btn('auv',U.auv?'Fechar':'Ver',p,'b2'))}${U.auv?`<li class="min">${autTxt()}${auPais(p)&&!U.eu?'':btn('aufoto',imgOk(p)?'Não usar a foto no quadro':'Usar a foto no quadro',p,'b2 wide')}</li>`:''}</ul></div>`:'';
// ---- Dias de servir na agenda do celular. Sem horário informado, o dia entra inteiro. Lembrete às 18h da véspera.
const meus=p=>ALL.map(d=>[d,P[p].m.filter(m=>team(m,d).includes(p))]).filter(x=>x[1].length);
const evento=(p,d,ms)=>{const ab=abre(p,d,ms),h=ab?'x':dd(d).h,z=n=>String(n).padStart(2,'0'),u=t=>new Date(t).toISOString().replace(/[-:]|\.\d+/g,''),c=h?Date.parse(MES+d+'T'+(ab||h)+':00-03:00')+(ab?36e5:0):0,a=c-36e5,f=c+72e5;
 return{t:(U.eu?p+' serve: ':'Servir: ')+e2(ms.map(m=>M[m].n)),x:'Igreja Trigo Sul'+spd(d)+'. '+hQ(p,d,ms),ini:h?u(a):(MES+d).replace(/-/g,''),fim:h?u(f):plus(MES+d,1).replace(/-/g,''),al:h?Math.round((a-Date.parse(plus(MES+d,-1)+'T18:00:00-03:00'))/6e4):360,h}};
function ics(p){const e=t=>t.replace(/([\\,;])/g,'\\$1'),fold=l=>{const o=[];let c='';for(const k of l){if(new TextEncoder().encode(c+k).length>73){o.push(c);c=' '}c+=k}return[...o,c].join('\r\n')};
 return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Trigo Sul//Escalas//PT','CALSCALE:GREGORIAN','METHOD:PUBLISH',...meus(p).flatMap(([d,ms])=>{const v=evento(p,d,ms),k=v.h?':':';VALUE=DATE:';return['BEGIN:VEVENT','UID:'+hash(P[p].n)+'-'+MES+d+'@escalas-trigo-sul','DTSTAMP:'+today().replace(/-/g,'')+'T120000Z','SEQUENCE:'+S.ver.n,'DTSTART'+k+v.ini,'DTEND'+k+v.fim,'SUMMARY:'+e(v.t),'DESCRIPTION:'+e(v.x),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+e(v.t+' amanhã'),'TRIGGER:-PT'+v.al+'M','END:VALARM','END:VEVENT']}),'END:VCALENDAR'].map(fold).join('\r\n')+'\r\n'}
const gcal=(p,d,ms)=>{const v=evento(p,d,ms);return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(v.t)+'&dates='+v.ini+'/'+v.fim+'&details='+encodeURIComponent(v.x)+'&ctz=America/Fortaleza'};
const agBox=p=>{const l=meus(p);return !l.length?'':!U.ag?btn('ag','Colocar na agenda do celular','1','b2 wide'):`<div class="min"><h3>Agenda do celular</h3><p class="note" style="margin:0">Todos os dias de uma vez, com lembrete às 18h da véspera. Depois de salvar, abra o arquivo e confirme na agenda.</p>${DL?btn('agenda','Salvar todos os dias',p,'b1 wide'):''}<p class="note" style="margin:0">${DL?'Ou um':'Um'} dia por vez, na Agenda do Google:</p><div class="acts">${l.map(([d,ms])=>`<a style="color:#fff" class="b2 go" href="${gcal(p,d,ms)}" target="_blank" rel="noopener">${d}/${MM}</a>`).join('')}</div><p class="tip">Se a escala mudar, salve de novo. Os dias já marcados são atualizados, mas um dia em que você saiu precisa ser apagado na agenda.</p>${btn('ag','Fechar','','b2 wide')}</div>`};
// ---- Resumo do mês para o pastor. No limite: metade ou mais da equipe já serve no máximo de cultos do mês.
function resumo(){const at=act(),sv=at.filter(p=>MS.some(m=>ALL.some(d=>team(m,d).includes(p)))),t=MES+'01',ent=[...Object.keys(S.added),...Object.keys(S.mem).filter(p=>P[p]&&!S.added[p]&&Object.values(S.mem[p]).some(q=>q.in>=t))].map(p=>P[p]?.n).filter(Boolean),sai=Object.keys(S.mem).flatMap(p=>P[p]?Object.entries(S.mem[p]).filter(([,q])=>q.out>=t).map(([m])=>P[p].n+' ('+M[m].n+')'):[]);
 const min=MS.map(m=>{const pp=pool(m),v=ALL.reduce((a,d)=>a+slots(m,d).length,0),z=ALL.reduce((a,d)=>a+team(m,d).filter(x=>!x).length,0),no=pp.filter(p=>(M[m].acc?ALL.filter(d=>team(m,d).includes(p)).length:days(p).length)>=HALF).length;return{m,n:pp.length,v,z,no,s:z?2:no&&no*2>=pp.length?1:0}}).sort((a,b)=>b.s-a.s||b.no/b.n-a.no/a.n);
 return{cultos:D.length,at:at.length,sv:sv.length,z:idle().filter(signed).length,te:PEOPLE.length-at.length,ov:over().length,ent,sai,min}}
const RST=['Suficiente','No limite','Falta gente'];
const resMsg=()=>{const r=resumo();return `*RESUMO DO VOLUNTARIADO*\n${maiu(NM)} de ${ANO}\n\n${pl(r.cultos,'culto','cultos')} no mês\n${r.sv} de ${r.at} voluntários na escala\n${r.z} sem servir neste mês\n${r.te?r.te+' com termo pendente\n':''}\n*Entraram:* ${r.ent.join(', ')||'ninguém'}\n*Saíram:* ${r.sai.join(', ')||'ninguém'}\n\n${[2,1].map(k=>(l=>l.length?`*${k===1?'Equipes no limite':RST[k]}:* ${l.map(x=>M[x.m].n).join(', ')}`:'')(r.min.filter(x=>x.s===k))).filter(Boolean).join('\n')||'Todas as equipes têm gente suficiente.'}`};
async function paintRes(){const r=resumo(),W=1080,wrap=(x,t,w)=>{const o=[];let c='';for(const k of t.split(' ')){if(c&&x.measureText(c+' '+k).width>w){o.push(c);c=k}else c=c?c+' '+k:k}return[...o,c]},m0=document.createElement('canvas').getContext('2d');m0.font='600 30px Montserrat, sans-serif';
 const e=wrap(m0,r.ent.join(', ')||'Ninguém',430),q=wrap(m0,r.sai.join(', ')||'Ninguém',430),k=Math.max(e.length,q.length),yM=700+k*42,H=yM+90+r.min.length*62+150,{c,x,T,logo}=await canvas(W,H),G='#F5B800';
 await logo(118,112,50);T('TRIGO SUL',190,122,46,{w:800,ls:'3px'});x.fillStyle=G;x.fillRect(190,142,300,6);T('RESUMO DO VOLUNTARIADO',70,238,64,{w:800,c:G,max:940});T(NM.toUpperCase()+' DE '+ANO,70,292,38,{w:700});
 [[r.sv,'na escala, de '+r.at],[r.z,'sem servir no mês'],[r.cultos,'cultos no mês']].forEach(([n,t],i)=>{const px=70+i*320;x.fillStyle='#191919';x.fillRect(px,336,300,180);T(String(n),px+150,436,92,{w:800,c:G,a:'center'});T(t,px+150,486,27,{w:600,a:'center',max:276})});
 [['ENTRARAM',e],['SAÍRAM',q]].forEach(([t,l],i)=>{const px=70+i*490;x.fillStyle='#191919';x.fillRect(px,546,450,84+l.length*42+(k-l.length)*42);x.fillStyle=G;x.fillRect(px,546,450,52);T(t,px+20,584,29,{w:800,c:'#111'});l.forEach((v,j)=>T(v,px+20,642+j*42,30,{w:600,max:414}))});
 T('ONDE FALTA GENTE',70,yM+44,36,{w:800,c:G});T('JÁ NO MÁXIMO',650,yM+42,24,{w:700,c:'#d2d2d2',a:'center'});r.min.forEach((v,i)=>{const y=yM+70+i*62;x.fillStyle=i%2?'#0b0b0b':'#191919';x.fillRect(70,y,940,62);T(M[v.m].n,90,y+42,31,{w:700,max:430});T(v.no+' de '+v.n,650,y+42,29,{w:600,a:'center'});T(RST[v.s],990,y+42,28,{w:700,a:'right',c:['#8fd694','#F5B800','#ff8a7a'][v.s],max:290})});
 x.fillStyle=G;x.fillRect(0,H-70,W,70);T(r.te?pl(r.te,'pessoa com termo pendente','pessoas com termo pendente'):'Todos com o termo confirmado',W/2,H-24,30,{w:700,c:'#111',a:'center'});return c}
const resView=()=>{const r=resumo();return top('Resumo para o pastor',rel()?'Uma imagem com o mês inteiro, pronta para enviar.':'Prévia. O envio libera depois que você divulgar a escala.')+(rel()?`<div class="min">${shareBox('r|'+hash(resMsg()+JSON.stringify(r)),'Resumo do voluntariado 02-2027',resMsg(),paintRes)}</div>`:'')+
 `<div class="nums"><p><b>${r.sv}</b>na escala, de ${r.at}</p><p><b>${r.z}</b>sem servir</p><p><b>${r.te}</b>com termo pendente</p></div><div class="min"><h3>Entraram</h3><p style="margin:0">${r.ent.map(esc).join(', ')||'Ninguém'}</p><h3>Saíram</h3><p style="margin:0">${r.sai.map(esc).join(', ')||'Ninguém'}</p></div><div><h3>Onde falta gente</h3><p class="note">No limite: metade ou mais da equipe já serve no máximo do mês, que é de ${HALF} cultos. Se alguém faltar, é difícil cobrir.</p><ul class="list">${r.min.map(v=>it(M[v.m].n,sm(pl(v.n,'pessoa','pessoas')+' na equipe, '+v.no+' já no máximo do mês'+(v.z?'. '+pl(v.z,'vaga','vagas')+' sem ninguém':''))+sm(RST[v.s],['good','tag','why'][v.s]))).join('')}</ul></div>`};
// ---- Aprovação do líder geral, um ministério por vez. Reabrir depois de divulgada guarda a versão no ar até a nova sair.
const rel=()=>S.pub&&!S.live,gok=m=>rel()||!!S.gok[m],gLeft=()=>MS.filter(m=>!gok(m)),gOpen=()=>S.ph===2||!!S.live;
const diff=()=>{if(!S.live)return[];cal(S.lcal||S.cal);const old=[...ALL];cal(S.cal);
 return[...ALL.filter(d=>!old.includes(d)).map(d=>'Culto de '+d+'/'+MM+' acrescentado'),...old.filter(d=>!ALL.includes(d)).map(d=>'Culto de '+d+'/'+MM+' cancelado'),
 ...MS.flatMap(m=>ALL.filter(d=>old.includes(d)).flatMap(d=>{const t=team(m,d),o=S.live[m]?.[d]||[];return Array.from({length:Math.max(t.length,o.length)},(_,i)=>o[i]===t[i]?'':!t[i]?P[o[i]].n+' não serve mais em '+d+'/'+MM:M[m].n+': '+P[t[i]].n+(o[i]?' no lugar de '+P[o[i]].n:'')+' em '+d+'/'+MM).filter(Boolean)}))]};
// Se uma mudança criou problema num ministério já aprovado, ele volta para a aprovação
function recheck(){if(S.a&&gOpen())for(const c of conflicts())if(c.m)delete S.gok[c.m]}
const gmNote=m=>S.live?gok(m)?'Aprovada. Falta divulgar a nova versão.':'Reaberta para corrigir. A equipe continua vendo a versão '+S.ver.n+' até você divulgar a nova.':S.pub?'Aprovada e divulgada.':S.ph===1?S.st[m]==='lider'?'Esperando '+M[m].l+' aprovar. Depois chega para você.':'Aprovada por '+M[m].l+'. Você aprova quando todos os líderes terminarem.':gok(m)?'Aprovada por você.':'Aprovada por '+M[m].l+'. Falta a sua aprovação.';
function gMin(m){const pb=S.ph>=2?probs(m):[],c=cargaTxt(m),open=gOpen()&&!gok(m);
 return btn('gm','Voltar aos ministérios','','b2')+top('Escala de '+M[m].n,gmNote(m))+(open?sugBox(pb,true,m).replace('Escala montada pelo aplicativo, sem conflitos.','Sem conflitos nem exceções.'):gok(m)&&S.ph>=2?`<p class="ver">${svg(I.ok,18)}<span>${S.pub&&!S.live?'Versão '+S.ver.n+' no ar':'Aprovada por você'}</span></p>`:'')+(open&&U.ge?`<div class="min"><h3>Trocar alguém</h3>${dayGrid(x=>x===U.d,x=>pl(team(m,x).filter(Boolean).length,'pessoa','pessoas'))}${teamList(m,U.d,true,true)}${btn('ge','Fechar a edição','','b2 wide')}</div>`:'')+mesView(m)+
 `<div class="min"><h3>Cultos por pessoa neste ministério</h3><p class="note" style="margin:0">${c.map(([p,n])=>P[p].n+' ('+n+')').join(', ')}</p></div>`+
 (open?(U.ge?'':btn('ge','Trocar alguém','1','b2 wide'))+btn('apg','Aprovar '+M[m].n,m,'b1 wide'):S.ph>=2?btn('unapg','Desfazer aprovação para editar',m,'b2 wide'):'')}
function completa(m){const c=U.lc;return btn('tab','Voltar','escala','b2')+top('Escala completa',M[m].n+', '+NM+' de '+ANO+'. '+(rel()?'Compartilhe a imagem pronta no grupo.':'O compartilhamento libera quando o líder geral divulgar.'))+selMin()+verTag()+`<div class="pre two">${[['','Mês inteiro'],['c','Por culto']].map(([k,t])=>`<button data-a="lc" data-v="${k}" aria-pressed="${c===k}">${t}</button>`).join('')}</div>`+
 (c?dayGrid(x=>x===U.d,()=>rel()?'Divulgada':'A divulgar')+cultoView(U.d,m):mesView(m))+
 (rel()?U.shc?`<div class="min"><h3>Compartilhar ${c?low(U.d):'o mês'}</h3>${c?shareBox('c|'+m+U.d+'|'+hash(JSON.stringify(cultoOf(U.d,m))),'Escala '+M[m].n+' '+U.d+'-'+MM+'-'+ANO,cultoMsg(U.d,m),()=>paintCulto(U.d,m)):shareBox('m|'+m+'|'+hash(JSON.stringify(mesOf(m))),'Escala '+M[m].n+' '+MM+'-'+ANO,mesMsg(m),()=>paintMes(m))}${btn('shc','Fechar','','b2 wide')}</div>`:btn('shc','Compartilhar no WhatsApp','1','b1 wide'):'')}
const cultoView=(d,k)=>`<div class="poster"><h3>${dd(d).full}, ${dd(d).turn}${spd(d)}</h3>${cultoOf(d,k).map(([t,g])=>`<div class="c"><h3>${t}</h3>${g.map(([a,n])=>`<p><span>${a||'Equipe'}</span><span>${n.join('<br>')}</span></p>`).join('')}</div>`).join('')}</div>`;
// Orientações do servir: uma por linha. A versão nova só vale depois da aprovação do líder geral.
// Avisos: o do líder geral sai na hora; o do líder só aparece depois da aprovação do líder geral.
// Intercorrências: chegam ao líder do ministério e sempre ao líder geral. boss: relato de um líder, que o líder geral trata. O líder do ministério tem 2 dias (d) ou justifica com nova data (pz).
// Histórico: observações do líder e do líder geral, entradas e saídas. O voluntário não vê.
const verTag=()=>S.pub?`<p class="ver">${svg(I.ok,18)}<span>Versão ${S.ver.n}, de ${dm(S.ver.log[0]?.d||today())}. ${S.ver.n>1?'Substitui a anterior.':'É a que vale.'}</span></p>`:'';
// Toda mudança depois de divulgada gera uma versão nova e refaz a conferência
const bump=t=>{S.ver.n++;S.ver.log.unshift({n:S.ver.n,d:today(),t});const c=conflicts().length;return 'Versão '+S.ver.n+' no ar. '+(c?pl(c,'conflito encontrado','conflitos encontrados')+' na conferência.':'Conferência refeita: nenhum conflito.')};
const btn=(a,t,v='',c='b1')=>`<button class="${c}" data-a="${a}" data-v="${v}">${t}</button>`;
const sm=(t,c='')=>`<small class="${c}">${t}</small>`;
const hash=t=>[...t].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
const pic=(p,c='')=>face(S.photo[p],P[p].n,P[p].g,c);
function face(f,name,g,c=''){return !f||f==='-'?`<i class="pic none ${c}" aria-label="Sem foto">${esc(name.split(' ').map(x=>x[0]).slice(0,2).join(''))}</i>`:`<img class="pic ${c}" src="${f}" alt="Foto de ${esc(name)}">`}
const pics=(p,m)=>pic(p)+(m&&M[m].pair?pic(P[p].c,'two'):'');
const I_IDEA='M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.600.500 1 1.200 1 2.100h5c0-.900.400-1.600 1-2.100A6 6 0 0 0 12 3z';
const it=(t,s,b='',c='',a='')=>`<li class="it ${c}">${a}<div><b>${t}</b>${s}</div>${b}</li>`;
const sel=(id,k,label,opts,cur)=>`<label class="sel" for="${id}">${label}<select id="${id}" data-k="${k}">${opts.map(([v,t])=>`<option value="${v}" ${v===cur?'selected':''}>${t}</option>`).join('')}</select></label>`;
const top=(h,p)=>`<div class="top"><h2>${h}</h2><p>${p}</p></div>`;
const dayGrid=(on,sub,act='day',extra='')=>`<div class="days">${D.map(d=>`<button data-a="${act}" data-v="${extra}${d.id}" aria-pressed="${on(d.id)}">${d.w}<b>${d.n}</b>${sub(d.id)}</button>`).join('')}</div>${spNote()}`;
const spNote=()=>(l=>l.length?`<p class="note" style="margin:0">${l.map(d=>d.id+'/'+MM+': '+d.sp).join('. ')}</p>`:'')(D.filter(d=>d.sp));
const selMin=()=>(l=>l.length>1?sel('selm','m','Ministério',l.map(k=>[k,M[k].n]),U.m):'')(U.role==='geral'?MS:MS.filter(m=>E.lm.includes(m)));
const selVol=()=>'';
const sumAv=(p,m)=>{const a=S.sent[p]?S.av[p][m].filter(d=>ALL.includes(d)):ALL;return a.length===ALL.length?'Qualquer dia':!a.length?'Nenhum dia':a.join()===THU.join()?'Só às quintas':a.join()===SUN.join()?'Só aos domingos':'Dias '+[...a].sort().join(', ')};
const who=(p,m)=>sm((S.sent[p]?'':'Não informou, pode qualquer dia'),'tag')+(S.obs[p]&&S.sent[p]?sm('Observação: '+esc(S.obs[p])):'');

// A pessoa escolhe uma foto do celular e confere o rosto antes de salvar
const PHONE=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform);
const fotoBtn=(id,t,c='b1')=>`<div class="cam"><label class="${c} file" for="${id}">${svg(I_CAM,22)}${t}<input type="file" id="${id}" accept="image/*"></label></div>`;
const I_CAM='M4 7h3l2-3h6l2 3h3v12H4zM15.6 13a3.6 3.6 0 1 1-7.2 0a3.6 3.6 0 1 1 7.2 0';
const rostoTip=()=>`<div class="alert rosto"><b>Só vale foto com o rosto visível</b><p>Precisa ser ${U.eu?'de '+U.v:'sua'}, sem outras pessoas, de frente e com boa luz. Não vale paisagem, desenho, óculos escuros nem rosto coberto.</p></div>`;
// Rosto e botões. Depois de escolher, a pessoa confere antes de salvar.
const fotoBox=(p,h,ex)=>U.ft?.p===p?`<div class="face"><i class="pic big"><img src="${U.ft.j}" alt="Foto escolhida" style="width:100%;height:100%;object-fit:cover"></i><h3>${U.eu?'Dá para ver bem o rosto de '+p+'?':'Dá para ver bem o seu rosto?'}</h3>${btn('fotook','Sim, usar esta foto',p,'b1 wide')}${fotoBtn('foto','Escolher outra','b2')}${btn('fotono','Cancelar','','b2 wide')}</div>`
 :`${rostoTip()}<div class="face">${h}${fotoBtn('foto',S.photo[p]&&S.photo[p]!=='-'?'Trocar a foto':'Escolher foto')}${ex}</div>`;
const gotPhoto=(id,f)=>readPhoto(f,id==='nfoto'?1:id==='qfoto'?U.qd:undefined);
const famSt=p=>!auOk(p)?['Falta autorizar',1]:!S.photo[p]?['Falta a foto',1]:!S.tk[p]?['Falta conferir o termo',1]:S.bl[p]?S.bl[p].nova?['Foto em conferência']:['Fora da escala: trocar a foto',1]:S.pf[p]?['Trocar a foto',1]:nvD(p).length?['Culto novo',1]:S.ph===0?S.sent[p]?['Dias enviados']:['Falta informar os dias',1]:S.pub?(n=>[n?pl(n,'culto','cultos')+' no mês':'De folga no mês'])(days(p).length):['Aguardando a escala'];
function famBar(){const me=U.eu||U.v,l=filhos(me);if(!l.length||fora(me))return '';
 return `<div class="fam"><p>Usar o acesso de</p><div>${(acomp(me)?l:[me,...l]).map(p=>{const[t,w]=famSt(p);return `<button data-a="fam" data-v="${p}" aria-pressed="${U.v===p}">${pic(p)}<span><b>${p===me?'Eu':p}</b><small class="${w&&p!==me?'w':''}">${p===me?p:t}</small></span></button>`}).join('')}</div>${U.eu?`<p class="tip">Você está no acesso de ${U.v}. Tudo o que fizer aqui vale para ${U.v}.</p>`:''}</div>`}
function perfil(p){return termStrip(p)+(U.eu?top('Perfil de '+p,'A foto e o termo.'):top('Meu perfil','Sua foto, seu termo e sua senha.'))+selVol()+
 (S.pf[p]&&!S.bl[p]?.nova?`<p class="tip">A liderança pediu outra foto ${U.eu?'de '+p:'sua'}, com o rosto bem visível.</p>`:'')+fotoBox(p,`${pic(p,'big')}<h3>${P[p].n}</h3>`,'')+`<div><h3>Termo de voluntariado</h3><ul class="list">${signed(p)?it('Termo assinado',sm(S.term[p]==='ok'?'Consta na relação do voluntariado':'Confirmado em '+S.term[p],'good')):it(S.claim[p]?'Termo em conferência':'Termo não assinado',sm('Você só entra na escala depois da confirmação','why'),btn('tab','Abrir','termo','b2'))}</ul></div>`+autBox(p)+(U.eu?'':`<button class="opt mi" data-a="tab" data-v="lemb">${svg(I.bell,30)}<span><b>Lembretes no celular</b>${S.mute[p]?'Desligados':'Ligados'}</span></button>`)+sugBtn(p)+
 (paisOf(p).length?`<div><h3>Quem usa este acesso</h3><p class="note">${proprio(p)?P[p].n+' entra pelo próprio WhatsApp. '+paisTxt(p)+' também '+(paisOf(p).length>1?'usam':'usa')+' este acesso, cada um pelo seu.':P[p].n+' não tem WhatsApp. '+paisTxt(p)+(paisOf(p).length>1?' usam':' usa')+' este acesso, cada um pelo seu.'}</p></div>`:'')+
 (l=>l.length&&!U.eu?`<div><h3>Filhos que você acompanha</h3><ul class="list">${l.map(k=>it(P[k].n,sm(proprio(k)?'Também entra pelo próprio WhatsApp':'Sem WhatsApp, só pelo acesso dos pais'),btn('fam','Abrir',k,'b2'),'',pic(k))).join('')}</ul></div>`:'')(filhos(p))+
 (U.eu?acomp(U.eu)?'':btn('fam','Voltar ao meu acesso',U.eu,'b2 wide'):senhaBox())}
const svg=(d,w=24)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const I={book:'M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14',lock:'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2.5',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-5 15-5 16 0',team:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c.6-5 11.400-5 12 0M16 5.500a3 3 0 0 1 0 5.500M18 14c2 .8 3 2.500 3 5',add:'M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 20c1-5 13-5 14 0M19 8v6M16 11h6',swap:'M4 8h14l-3-3M20 16H6l3 3',bars:'M5 20V11M12 20V4M19 20v-6',bell:'M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',eye:'M12 8v5M12 16.500v.01M12 3l9.500 17h-19z',mail:'M3 6h18v12H3zM3 7l9 7 9-7',ok:'M5 13l4 4L19 7'};
// Senha, foto e termo: a pessoa sempre vê em que passo está
const prog=n=>{const i=U.eu?n-1:n;return `<ol class="prog ${U.eu?'':'cinco'}" aria-label="Primeiro acesso">${['Senha','Dados','Foto','Termo','Pronto'].slice(U.eu?1:0).map((t,k)=>`<li class="${k<i?'done':k===i?'now':''}" ${k===i?'aria-current="step"':''}><i>${k<i?svg(I.ok,16):k+1}</i>${t}</li>`).join('')}</ol>`};
// Cada pessoa tem um só responsável pelo convite: o do primeiro ministério dela, até o líder geral mudar
const leads=p=>p===E.chefe||MS.some(m=>M[m].li.includes(p));
const resp=p=>S.resp[p]||(leads(p)?'geral':P[p].m.find(m=>!M[m].acc)||P[p].m[0]);
const rname=k=>k==='geral'?'Líder geral':M[k].l;
const need=p=>proprio(p)&&(!S.acc[p]||S.rec[p]),due=p=>proprio(p)&&(S.rec[p]||!S.acc[p]&&!S.inv[p]);
const invMsg=p=>`Olá, ${p}! A paz! Este é o seu acesso ao aplicativo de escalas da Trigo Sul. Toque no link para criar a sua senha:\n${U.lk?.p===p?U.lk.u:'[link individual]'}\n\nEle é só seu, não repasse. Vale por 7 dias.`;
function invItem(p,me){const k=resp(p),mine=k===me||me!=='geral'&&E.lm.includes(k),pode=mine||me==='geral',ab=pode&&U.inv===p&&U.lk?.p===p,st=S.rec[p]?sm('Perdeu a senha e pediu novo convite','why'):S.inv[p]?sm('Convite já enviado. Vale 7 dias','good'):sm(mine?'Convite ainda não enviado':'Quem envia: '+rname(k)+(k==='geral'?'':', '+M[k].n),mine?'why':'');
 return it(P[p].n,st+(P[p].m.length>1?sm(P[p].m.map(m=>M[m].n).join(', ')):''),pode&&!ab?btn('inv',due(p)?'Enviar convite':'Novo convite',p,due(p)&&mine?'b1':'b2'):'','',pic(p))+
 (me==='geral'&&!S.acc[p]&&!S.inv[p]&&!leads(p)?`<li><label class="sel" for="r-${p}">Quem envia o convite<select id="r-${p}" data-r="${p}">${[...P[p].m,'geral'].map(m=>`<option value="${m}" ${m===k?'selected':''}>${rname(m)}${m==='geral'?'':', '+M[m].n}</option>`).join('')}</select></label></li>`:'')+
 (ab?`<li class="pick"><h3>Convite de ${p} pronto</h3><div class="msg">${esc(invMsg(p))}</div><div class="stk" style="gap:10px;margin-top:10px">${zapB(invMsg(p),fz(P[p].w),CEL?'Enviar no WhatsApp':'Abrir no WhatsApp Web','b1 wide')}${CEL&&navigator.share?btn('compart','Escolher outro aplicativo',p,'b2 wide'):''}${btn('copiar','Copiar a mensagem',p,'b2 wide')}<p class="note" style="margin:0">${CEL?(DROID?'"Enviar no WhatsApp" abre o WhatsApp normal, não o Business.':''):'Neste computador, a mensagem sai pelo número conectado no WhatsApp Web. Para sair pelo seu celular, abra este aplicativo no celular.'} ${CEL?'Em "Escolher outro aplicativo", você procura '+P[p].n.split(' ')[0]+' nos contatos.':''}</p>${btn('inv','Fechar','','b2 wide')}</div></li>`:'')}
const termStrip=p=>signed(p)?'':`<button class="opt soon" data-a="tab" data-v="termo">${svg(I.lock,30)}<span><b>${S.claim[p]?'Termo em conferência':U.eu?'Falta o termo de '+p:'Falta o seu termo'}</b>${S.claim[p]?U.eu?'Informe os dias normalmente. '+p+' entra na escala quando o termo for confirmado.':'Informe seus dias normalmente. Você entra na escala quando o termo for confirmado.':U.eu?'Você pode informar os dias, mas '+p+' só entra na escala depois do termo assinado.':'Você pode informar os dias, mas só entra na escala depois de assinar.'}</span></button>`;
// Reproduz a tela final do ZapSign enviada pelo Marcos, sem o e-mail
const final=()=>`<div class="done-card"><svg width="50" height="58" viewBox="0 0 50 58" aria-hidden="true"><path fill="#24c45e" d="M25 1l22 8v18c0 15-10 25-22 30C13 52 3 42 3 27V9z"/><path d="M15 29l7 7 14-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Sua assinatura foi concluída!</b><p>Sua assinatura foi um sucesso e o documento está oficialmente assinado. Uma cópia do documento foi enviada para seu e-mail!</p><p class="paper">TRIGO FORTALEZA - TERMO DE ADESÃO DO SERVIÇO VOLUNTÁRIO COM EXPRESSO CONSENTIMENTO PARA TRATAMENTO DE DADOS PESSOAIS</p></div>`;
function termStep(p){const c=S.claim[p],n=!S.tk[p];
 // Quem já consta na relação do voluntariado só confirma e segue, sem anexar nada
 if(signed(p))return prog(3)+`<div class="lock done">${svg(I.ok,84)}<h2>${U.eu?'O termo de '+p+' já está assinado':'Seu termo já está assinado'}</h2><p>${U.eu?'O nome':'Seu nome'} já consta na relação do voluntariado da Trigo Sul. Você não precisa assinar de novo nem enviar nada.</p></div>`+selVol()+btn('tkok','Continuar',p,'b1 wide');
 return (n?prog(3):btn('tab','Voltar','minhas','b2'))+
 `<div class="lock">${svg(c?I.ok:I.lock,84)}<h2>${c?'Recebemos o seu print':'Falta o termo de voluntariado'}</h2><p>${c?'Enquanto a assinatura é conferida, você já pode informar os '+(U.eu?'dias de '+U.v+'. O nome só entra na escala depois da confirmação.':'seus dias. A escala só inclui você depois da confirmação.'):U.eu?'Você já pode informar os dias de '+U.v+'. O nome só entra na escala do mês depois que o termo for assinado e confirmado.':'Você já pode informar os seus dias, mas só entra na escala do mês depois que o termo for assinado e confirmado.'}</p></div>`+btn('tkok',n?(U.eu?'Informar os dias de '+U.v:'Informar meus dias'):(U.eu?'Voltar aos dias':'Voltar aos meus dias'),p,c?'b1 wide':'b2 wide')+selVol()+
 (c?'':`<div class="min"><h3>TRIGO FORTALEZA | Termo de voluntário</h3>${isKid(p)?`<p class="tip">Para menor de idade, quem assina é o pai ou a mãe.</p>`:''}<a class="b1 wide go" href="${TERMO}" target="_blank" rel="noopener">Preencher o termo agora</a></div>
 <div class="min"><p>O processo estará concluído quando aparecer essa tela em seu smartphone ou uma semelhante em seu laptop/computador/Mac/etc:</p>${final()}</div>
 <div class="face"><h3>Já assinou?</h3><p>Tire um print dessa tela final e anexe aqui.</p><label class="b1 file" for="print">Anexar o print<input type="file" id="print" accept="image/*"></label></div>`)}
const oriList=(t='',old)=>{const l=t.split('\n').map(x=>x.trim()).filter(Boolean),o=old===undefined?l:old.split('\n').map(x=>x.trim());return l.length?`<ul class="ori">${l.map(x=>`<li class="${o.includes(x)?'':'new'}">${svg(I.ok,18)}<span>${esc(x)}${o.includes(x)?'':' <em>novo</em>'}</span></li>`).join('')}${old===undefined?'':o.filter(x=>x&&!l.includes(x)).map(x=>`<li class="gone">${svg('M6 12h12',18)}<span>${esc(x)} <em>sai</em></span></li>`).join('')}</ul>`:'<p class="note" style="margin:0">O líder ainda não preencheu.</p>'};
const oriForm=(m,boss)=>`<label class="sel" for="ori"><span>Uma orientação por linha</span><textarea id="ori" class="tall" maxlength="1500" placeholder="Ex.: Chegue 1 hora antes do culto.">${esc(U.ed)}</textarea></label>${boss?'':'<p class="note" style="margin:0">Os voluntários continuam vendo a versão atual até o líder geral aprovar.</p>'}<div class="acts two">${btn('oricancel','Cancelar','','b2')}${btn('orisave',boss?'Salvar':'Enviar',m)}</div>`;
const oriVol=p=>{const m=P[p].m.includes(U.om)?U.om:null;return m?btn('om','Voltar aos ministérios','','b2')+top(M[m].n,'Orientações do servir')+`<div class="min">${oriList(S.ori[m])}</div>`:
 top('Orientações do servir','Toque em um ministério para ver as orientações dele.')+selVol()+P[p].m.map(m=>`<button class="opt mi" data-a="om" data-v="${m}">${svg(I.book,30)}<span><b>${M[m].n}</b></span>${svg('M9 5l7 7-7 7',22)}</button>`).join('')};
function oriLider(){const m=U.m,q=S.orp[m];
 return top('Orientações do servir','Escreva o que a equipe de '+M[m].n+' precisa saber. Só você e o líder geral podem alterar.')+selMin()+
 (U.ed!==null?`<div class="min">${oriForm(m)}</div>`:
 (q?q.st==='pend'?`<div class="min"><h3>Esperando a aprovação do líder geral</h3>${oriList(q.t,S.ori[m])}</div>`:`<div class="alert"><b>O líder geral devolveu a sua alteração</b><br>Ajuste o texto e envie de novo.</div>`:'')+
 `<div class="min"><h3>O que os voluntários veem agora</h3>${oriList(S.ori[m])}</div>`+btn('oriedit',q?'Ajustar minha alteração':S.ori[m]?'Alterar orientações':'Preencher orientações',m,'b1 wide'))}
const oriPend=()=>MS.filter(m=>S.orp[m]?.st==='pend');
function oriGeral(){const l=oriPend(),m=U.m;
 return btn('tab','Voltar ao mês','mes','b2')+top('Orientações do servir',l.length?pl(l.length,'alteração espera','alterações esperam')+' a sua aprovação.':'Nenhuma alteração para aprovar.')+
 l.map(k=>`<div class="min"><h3>${M[k].n}</h3><p class="note" style="margin:0">Enviado por ${M[k].l}</p>${oriList(S.orp[k].t,S.ori[k])}<div class="acts two">${btn('orino','Devolver',k,'b2')}${btn('oriok','Aprovar',k)}</div></div>`).join('')+
 `<h3>Ver ou alterar</h3>`+selMin()+`<div class="min">${U.ed!==null?oriForm(m,1):`<h3>${M[m].n}</h3>${oriList(S.ori[m])}${btn('oriedit','Alterar',m,'b2 wide')}`}</div>`}
const avTo=x=>x.to==='all'?'Todos os voluntários':x.to==='li'?'Só os líderes':M[x.to].n;
const avBy=x=>x.by==='geral'?'Líder geral':M[x.by].l;
const today=()=>E.hoje,dm=d=>d.slice(8)+'/'+d.slice(5,7);
const avLive=f=>S.avs.filter(x=>x.st==='ok'&&(!x.ate||x.ate>=today())&&f(x)).sort((a,b)=>b.id-a.id);
const avMine=p=>avLive(x=>x.to==='all'||(x.to==='li'?MS.some(m=>M[m].li.includes(p)):P[p].m.includes(x.to))),avNew=p=>avMine(p).filter(x=>!S.read[p]?.includes(x.id)||avSem(x,p));
const avR=(x,p)=>S.pres[x.id+'|'+p]?.r||'',avSem=(x,p)=>x.rs==='p'?!['vou','nao'].includes(avR(x,p)):x.rs==='l'&&!avR(x,p);
// O que a pessoa responde no aviso
const avResp=(x,p)=>{if(!x.rs)return'';const r=avR(x,p),b=(v,t,on)=>`<button class="${on?'b1':'b2'}" data-a="pres" data-v="${x.id}|${v}" aria-pressed="${on}">${t}</button>`,de=U.eu?' de '+P[p].n.split(' ')[0]:'';
 return `<div class="presb">${r?sm('Leitura confirmada','good'):btn('pres','Confirmar leitura',x.id+'|li','b2 wide')}${x.rs==='p'?`<b>${U.eu?P[p].n.split(' ')[0]+' vai participar?':'Você vai participar?'}</b><div class="acts two">${b('nao','Não vou',r==='nao')}${b('vou','Vou',r==='vou')}</div>${['vou','nao'].includes(r)?sm(r==='vou'?'Presença'+de+' confirmada. Dá para mudar enquanto o aviso estiver no ar.':'Avisado que não vai. Dá para mudar enquanto o aviso estiver no ar.',r==='vou'?'good':''):sm('Falta a sua resposta','why')}`:''}</div>`};
// As respostas, para quem lidera: o líder vê a equipe dele, o líder geral vê todos
const avQuem=(x,m)=>PEOPLE.filter(p=>(x.to==='all'||(x.to==='li'?MS.some(k=>M[k].li.includes(p)):P[p].m.includes(x.to)))&&(!m||P[p].m.includes(m)||M[m].li.includes(p)));
const avRes=(x,m)=>{if(!x.rs||x.st!=='ok')return'';const l=avQuem(x,m),g=f=>l.filter(f).map(p=>P[p].n).sort((a,b)=>a.localeCompare(b,'pt')),R=(x.rs==='p'?[['Vão',g(p=>avR(x,p)==='vou'),'good'],['Não vão',g(p=>avR(x,p)==='nao'),''],['Leram e não responderam',g(p=>avR(x,p)==='li'),'why']]:[['Confirmaram a leitura',g(p=>avR(x,p)),'good']]).concat([['Ainda não abriram ou não confirmaram',g(p=>!avR(x,p)),'why']]),k=x.id+'|'+(m||'');
 return `<div class="presr"><b>${x.rs==='p'?pl(R[0][1].length,'pessoa vai','pessoas vão')+', de '+l.length:'Leitura confirmada: '+R[0][1].length+' de '+l.length}</b>${btn('presv',U.pv===k?'Fechar a lista':'Ver quem respondeu',k,'b2 wide')}${U.pv===k?R.map(([t,n,c])=>`<h4>${t} (${n.length})</h4><p class="note" style="margin:0">${n.join(', ')||'Ninguém'}</p>`).join(''):''}</div>`};
const avPend=()=>S.avs.filter(x=>x.st==='pend');
function readAv(){const p=U.v;U.fresh=avNew(p).map(x=>x.id);S.read[p]=avMine(p).map(x=>x.id)}
const avCard=(x,acts='',nw)=>`<article class="min av"><p class="to">${svg(I.bell,16)}${avTo(x)}${nw?'<em>novo</em>':''}</p><h3>${esc(x.t)}</h3><p class="tx">${esc(x.x)}</p><p class="note" style="margin:0">${avBy(x)}, ${x.dt}${x.ate?'. No ar até '+dm(x.ate):''}${x.rs&&x.st!=='ok'?'. Pede '+(x.rs==='p'?'leitura e presença':'confirmação de leitura'):''}</p>${acts}</article>`;
function avForm(boss){const f=U.nw;
 return `<div class="min"><label class="sel" for="avto"><span>Para quem</span><select id="avto" data-w="to">${(boss?[['all','Todos os voluntários'],['li','Só os líderes'],...MS.map(m=>[m,'Só '+M[m].n])]:[[U.m,'Equipe de '+M[U.m].n],['all','Todos os voluntários (aviso geral)']]).map(([v,t])=>`<option value="${v}" ${v===f.to?'selected':''}>${t}</option>`).join('')}</select></label><label class="sel" for="avt"><span>Título</span><input id="avt" data-w="t" maxlength="60" autocomplete="off" placeholder="Ex.: Reunião da equipe" value="${esc(f.t)}"></label><label class="sel" for="avx"><span>Aviso</span><textarea id="avx" data-w="x" maxlength="500" placeholder="Escreva o que a equipe precisa saber, com dia, hora e local.">${esc(f.x)}</textarea></label><label class="sel" for="avr"><span>O que pedir a quem recebe</span><select id="avr" data-w="rs">${[['','Nada, só avisar'],['l','Confirmar que leu'],['p','Confirmar que leu e se vai participar']].map(([v,t])=>`<option value="${v}" ${v===(f.rs||'')?'selected':''}>${t}</option>`).join('')}</select></label><label class="sel" for="avd"><span>Sair do ar depois de (opcional)</span><input id="avd" type="date" data-w="ate" min="${today()}" value="${f.ate||''}"></label>${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}${boss?'':'<p class="note" style="margin:0">O aviso só aparece depois que o líder geral aprovar.</p>'}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${btn('avsave',boss?'Publicar':'Enviar')}</div></div>`}
const recBox=()=>{let te=0;const l=U.eu?[]:(E.receb||[]).filter(x=>!x.k.startsWith('te')||!te++),dia=k=>k.match(/^c[uvxl](\d{4}-\d\d-\d\d)/)?.[1];
 return l.length?`<h3>Lembretes que chegaram no seu celular</h3>`+l.map(x=>`<article class="nt"><p>${svg(I.bell,16)}Trigo Sul<span>${dm(x.d)}, ${x.h}</span></p><b>${esc(x.t)}</b><p>${esc(x.x).replace(/ Toque para [^.]*\.$/,'')}</p>${/^(te|l\d)/.test(x.k)||x.k.startsWith('si')&&x.k!==E.sim?.k||dia(x.k)<today()?'':btn('ir','Abrir',x.k,'b1')}</article>`).join(''):''};
const avVol=p=>{const l=avMine(p);return top('Avisos',l.length?'Avisos gerais e dos ministérios em que você serve.':'Nenhum aviso da liderança no momento.')+selVol()+recBox()+(l.length&&!U.eu&&E.receb?.length?'<h3>Avisos da liderança</h3>':'')+l.map(x=>avCard(x,avResp(x,p),U.fresh.includes(x.id))).join('')};
// Pedido de outra foto: a pessoa continua usando o aplicativo e servindo até trocar
const pfBox=p=>S.bl[p]?`<button class="opt late" data-a="tab" data-v="perfil">${svg(I_CAM,30)}<span><b>${S.bl[p].nova?'Foto enviada, em conferência':(U.eu?p+' está':'Você está')+' fora da escala'}</b>${S.bl[p].nova?'A liderança vai conferir e liberar.':'Falta uma foto com o rosto bem visível. Toque para trocar.'}</span></button>`:S.pf[p]&&S.photo[p]?`<button class="opt" data-a="tab" data-v="perfil">${svg(I_CAM,30)}<span><b>${U.eu?'Troque a foto de '+p:'Troque a sua foto'}</b>A liderança pediu outra, com o rosto bem visível.</span></button>`:'';
const avStrip=p=>{const l=avNew(p);return simBox(p)+confBox(p)+cobraStrip()+ativaBox(p)+sugStrip(p)+pfBox(p)+(U.eu?'':falta(p).map(n=>ntCard(n,p)).join(''))+nvBox(p)+termStrip(p)+(l.length?`<button class="opt" data-a="tab" data-v="avisos">${svg(I.bell,30)}<span><b>${l.some(x=>avSem(x,p))?(l.length===1?'1 aviso espera a sua resposta':l.length+' avisos para ver ou responder'):l.length===1?'1 aviso novo':l.length+' avisos novos'}</b>${l.map(x=>esc(x.t)).join('. ')}</span></button>`:'')};
function avLider(){const m=U.m,mine=S.avs.filter(x=>x.by===m),w=mine.filter(x=>x.st!=='ok').reverse(),l=avLive(x=>x.to==='all'||x.to==='li'||x.to===m);
 return top('Avisos','Avise a equipe de '+M[m].n+' ou sugira um aviso geral. Tudo passa pela aprovação do líder geral.')+selMin()+`<button class="opt mi" data-a="tab" data-v="lemb">${svg(I.bell,30)}<span><b>Leitura dos lembretes</b>Veja quem confirmou e quem ainda não</span></button>`+(E.geral||!proprio(E.eu)?'':sugBtn(E.eu,1))+(U.nw?avForm():btn('avnew','Escrever aviso',m,'b1 wide'))+
 (w.length&&!U.nw?`<h3>Seus avisos em análise</h3>`+w.map(x=>avCard(x,sm(x.st==='pend'?'Esperando a aprovação do líder geral':'O líder geral devolveu. Ajuste e envie de novo.',x.st==='pend'?'tag':'why')+`<div class="acts two">${btn('avdel','Excluir',x.id,'b2')}${btn('avedit','Ajustar',x.id,x.st==='pend'?'b2':'b1')}</div>`)).join(''):'')+
 `<h3>O que a equipe vê agora</h3>`+(l.map(x=>avCard(x,avRes(x,m)+(x.by===m?btn('avdel','Retirar aviso',x.id,'b2 wide'):''))).join('')||'<p class="note">Nenhum aviso no momento.</p>')}
function avGeral(){const w=avPend(),l=avLive(()=>true);
 return btn('tab','Voltar ao mês','mes','b2')+top('Avisos',w.length?pl(w.length,'aviso espera','avisos esperam')+' a sua aprovação.':'Nenhum aviso para aprovar.')+(S.ph?`<button class="opt mi" data-a="tab" data-v="lembretes">${svg(I.bell,30)}<span><b>Lembretes</b>Prazo dos dias, véspera de servir e quem confirmou a leitura</span></button>`:'')+
 (U.nw?avForm(1):btn('avnew','Escrever aviso','all','b1 wide'))+
 (w.length&&!U.nw?`<h3>Para aprovar</h3>`+w.map(x=>avCard(x,`<div class="acts two">${btn('avno','Devolver',x.id,'b2')}${btn('avok','Aprovar',x.id)}</div>`)).join(''):'')+
 `<h3>Publicados</h3>`+(l.map(x=>avCard(x,avRes(x)+btn('avdel','Retirar aviso',x.id,'b2 wide'))).join('')||'<p class="note">Nenhum aviso no momento.</p>')}
const oc=f=>S.oc.filter(f).sort((a,b)=>(a.st==='ok')-(b.st==='ok')||b.id-a.id);
const ocMine=p=>oc(x=>x.by===p&&!x.lead),ocTeam=m=>oc(x=>x.m===m&&!x.boss),ocOpen=l=>l.filter(x=>x.st==='open').length;
const ocNew=()=>S.oc.filter(x=>x.st==='open'&&x.boss||isLate(x)||!S.ocs.includes(x.id)).length;
const plus=(d,n)=>new Date(Date.parse(d)+n*864e5).toISOString().slice(0,10),limit=x=>x.pz||plus(x.d,2);
const isLate=x=>x.st==='open'&&!x.boss&&today()>limit(x),lateN=l=>l.filter(isLate).length;
// Lembrete ao líder na véspera e no último dia
const dueIn=x=>x.st==='open'&&!x.boss?limit(x)===today()?'hoje':limit(x)===plus(today(),1)?'amanhã':'':'';
const dueMsg=l=>{const h=l.filter(x=>dueIn(x)==='hoje').length,a=l.filter(x=>dueIn(x)==='amanhã').length;return h||a?'Lembrete: o prazo de '+pl(h||a,'situação','situações')+' termina '+(h?'hoje':'amanhã')+'.':''};
// Situação do prazo. Quem relatou também lê a justificativa.
const term2=(x,who)=>x.boss?sm('Com o líder geral','tag'):(isLate(x)?sm((who?M[x.m].l+' não deu retorno até ':'O prazo do líder terminou em ')+dm(limit(x)),'why'):sm((x.pz?'Nova previsão de '+M[x.m].l+': ':'Com '+M[x.m].l+'. Retorno até ')+dm(limit(x))+(dueIn(x)?', '+dueIn(x):''),'tag'))+(x.js?`<p class="just"><b>${who?'Justificativa':'Por que o prazo mudou'}${who&&x.jl?' enviada depois do prazo':''}</b>${esc(x.js)}</p>`:'');
const ocCard=(x,who,acts='',nw)=>`<article class="min av ${isLate(x)?'late':''}"><p class="to">${svg(I.eye,16)}${M[x.m].n}${nw?'<em>novo</em>':''}</p><h3>${esc(x.t)}</h3><p class="tx">${esc(x.x)}</p><p class="note" style="margin:0">${who?P[x.by].n+(x.lead?', líder':x.via&&P[x.via]?' (por '+P[x.via].n+')':'')+', ':'Enviado em '}${dm(x.d)}</p>${x.st==='ok'?`<div class="solved"><b>${svg(I.ok,18)}Resolvido por ${x.who}</b>${x.sol?`<p class="tx">${esc(x.sol)}</p>`:''}</div>`:term2(x,who)}${who&&x.dir?`<div class="just"><b>${U.role==='geral'?'Sua orientação ao líder':'Orientação do líder geral'}</b><p class="tx">${esc(x.dir)}</p><small>${U.role==='geral'?'O voluntário não vê este texto.':'Quem relatou não vê este texto. Responda com as suas palavras.'}</small></div>`:''}${acts}</article>`;
const relBtn=p=>(l=>ocBtn('Relatar uma situação',l.length?pl(l.length,'relato enviado','relatos enviados')+(ocOpen(l)?'':', tudo resolvido'):'Avise a liderança sobre algo que aconteceu'))(ocMine(p));
const ocBtn=(t,s,n,z,w)=>`<button class="opt ${z?'late':w?'soon':''}" data-a="tab" data-v="oc">${svg(I.eye,30)}<span><b>${t}</b>${s}</span>${n?`<u>${n}</u>`:''}</button>`;
function ocForm(p){const f=U.nw,ms=p?P[p].m:null;
 return `<div class="min">${p?(ms.length>1?`<label class="sel" for="ocm"><span>Ministério</span><select id="ocm" data-w="m">${ms.map(m=>`<option value="${m}" ${m===f.m?'selected':''}>${M[m].n}</option>`).join('')}</select></label>`:''):''}<label class="sel" for="oct"><span>Assunto</span><input id="oct" data-w="t" maxlength="60" autocomplete="off" placeholder="Ex.: Microfone com defeito" value="${esc(f.t)}"></label><label class="sel" for="ocx"><span>O que aconteceu?</span><textarea id="ocx" data-w="x" maxlength="800" placeholder="Conte o que houve, o dia e o local.">${esc(f.x)}</textarea></label>${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${btn('ocsend','Enviar')}</div></div>`}
const solForm=(x,boss)=>{const pick=boss&&!x.boss,d=pick&&U.nw.dest==='l';
 return (pick?`<fieldset><legend>Como você quer responder?</legend><div class="chips col">${[['a','Resolver para o líder e o voluntário'],['l','Orientar só o líder']].map(([k,t])=>`<button data-a="ocdest" data-v="${k}" aria-pressed="${U.nw.dest===k}">${t}</button>`).join('')}</div></fieldset>`:'')+
 `<label class="sel" for="ocs"><span>${d?'Orientação para '+M[x.m].l:boss?'Solução (opcional)':'Qual solução foi dada?'}</span><textarea id="ocs" data-w="sol" maxlength="500" placeholder="${d?'Diga como o líder deve alinhar com o voluntário.':boss?'Escreva se quiser.':'Conte o que foi feito para resolver.'}">${esc(U.nw.sol)}</textarea></label><p class="note" style="margin:0">${d?'Só o líder lê. Ele responde ao voluntário com as palavras dele, e o voluntário não vê que a orientação veio de você.':boss?x.boss?'O líder que relatou lê este texto.':'O líder e o voluntário leem este texto, e a situação fica resolvida.':'Quem relatou e o líder geral também leem este texto.'}</p>${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${d?btn('ocdir','Enviar ao líder',x.id):btn('ocdone','Marcar resolvido',x.id)}</div>`};
const solving=x=>U.nw?.sid===x.id,justing=x=>U.nw?.jid===x.id;
const jusForm=x=>`<label class="sel" for="ocj"><span>Por que não dá para resolver em 2 dias?</span><textarea id="ocj" data-w="js" maxlength="500" placeholder="Ex.: a peça só chega na semana que vem.">${esc(U.nw.js)}</textarea></label><label class="sel" for="ocp"><span>Nova data para o retorno</span><input id="ocp" type="date" data-w="pz" min="${plus(today(),1)}" value="${U.nw.pz}"></label><p class="note" style="margin:0">Quem relatou e o líder geral vão ler este texto e a nova data.</p>${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${btn('ocjust','Enviar',x.id)}</div>`;
function ocVol(p){const l=ocMine(p);
 return btn('tab','Voltar','minhas','b2')+top('Situações e intercorrências','Conte à liderança algo que aconteceu ou precisa de solução. O líder geral sempre fica sabendo.')+selVol()+(U.nw?ocForm(p):btn('ocnew','Relatar uma situação',P[p].m[0],'b1 wide'))+
 `<h3>O que você já relatou</h3>`+(l.map(x=>ocCard(x)).join('')||'<p class="note">Nada por enquanto.</p>')}
function ocLider(){const m=U.m,l=ocTeam(m),n=ocOpen(l),mine=oc(x=>x.lead&&x.m===m),w=U.nw&&!U.nw.sid&&!U.nw.jid;
 return btn('tab','Voltar','escala','b2')+top('Intercorrências',n?pl(n,'situação espera','situações esperam')+' a sua solução. Você tem 2 dias para responder ou justificar.':'Nenhuma situação esperando a sua solução.')+selMin()+(lateN(l)?'<div class="tip soon">O prazo de 2 dias terminou. Resolva ou justifique.</div>':dueMsg(l)?`<div class="tip soon">${dueMsg(l)} Resolva ou justifique até lá.</div>`:'')+
 `<h3>Relatos da equipe</h3>`+(l.map(x=>ocCard(x,1,x.st==='ok'?'':solving(x)?solForm(x):justing(x)?jusForm(x):`<div class="acts two">${btn('ocjus','Justificar',x.id,'b2')}${btn('ocsol','Resolver',x.id)}</div>`)).join('')||'<p class="note">Nenhum relato.</p>')+
 `<h3>Para o líder geral</h3>`+(w?ocForm():btn('ocnew','Relatar ao líder geral',m,'b2 wide'))+mine.map(x=>ocCard(x)).join('')}
function ocGeral(){const a=oc(x=>x.st==='open'&&x.boss),z=oc(isLate),b=oc(x=>x.st==='open'&&!x.boss&&!isLate(x)),c=oc(x=>x.st==='ok'),nw=x=>U.fresh.includes('o'+x.id);
 const card=x=>ocCard(x,1,x.st==='ok'?'':solving(x)?solForm(x,1):`<div class="acts two">${btn('ocsol','Responder',x.id,'b2')}${btn('ocdone','Resolvido',x.id,x.boss?'b1':'b2')}</div>`,nw(x)),g=(t,l,e)=>`<h3>${t} (${l.length})</h3>`+(l.map(card).join('')||`<p class="note">${e}</p>`);
 return btn('tab','Voltar ao mês','mes','b2')+top('Intercorrências','Todas chegam aqui na hora, resolvidas ou não. O líder tem 2 dias para dar retorno.')+(z.length?g('Fora do prazo',z,''):'')+g('Para você resolver',a,'Nada esperando você.')+g('Com os líderes',b,'Nenhuma dentro do prazo.')+g('Resolvidas',c,'Nenhuma ainda.')}
// Quem já enviou mexe num rascunho: a mudança só vale depois de tocar em "Enviar alterações"
// Culto acrescentado depois que o rascunho começou entra nele também
const dav=p=>{const x=U.dav?.[p];if(x&&x.k!==ALL.join()){for(const m in x.av)for(const d of ALL)if(!x.k.split(',').includes(d)&&S.av[p][m]?.includes(d)&&!x.av[m].includes(d))x.av[m].push(d);x.k=ALL.join()}return x||null},avOf=p=>S.sent[p]&&dav(p)?dav(p).av:S.av[p];
const mexe=p=>{if(!S.sent[p])return S.av[p];if(!dav(p))U.dav={...U.dav,[p]:{k:ALL.join(),av:JSON.parse(JSON.stringify(S.av[p])),obs:S.obs[p]||''}};return dav(p).av};
const mudou=p=>{const x=dav(p);return !!x&&!!S.sent[p]&&((S.obs[p]||'')!==x.obs||P[p].m.some(m=>[...x.av[m]].sort().join()!==[...S.av[p][m]].sort().join()))};
const porQuem=p=>isKid(p)&&S.env[p]?' por '+(S.env[p]===(U.eu||U.v)?'você':S.env[p]):'';
const envst=p=>!S.sent[p]?`<p class="tip">Você ainda não enviou. Marque os dias e toque em "Enviar disponibilidade" no fim da tela.</p>`:mudou(p)?`<p class="tip">Você fez mudanças. Falta tocar em "Enviar alterações" no fim da tela.</p>`:`<p class="ver">${svg(I.ok,18)}<span>Disponibilidade enviada${porQuem(p)}. Você pode mudar até o dia 22.</span></p>`;
const envio=p=>!S.sent[p]?btn('sendav','Enviar disponibilidade','','b1 wide'):(mudou(p)?'':`<p class="ver">${svg(I.ok,18)}<span>Disponibilidade enviada${porQuem(p)}</span></p>`)+btn('sendav','Enviar alterações','',(mudou(p)?'b1':'b2')+' wide')+(mudou(p)?btn('avdesc','Descartar mudanças','','b2 wide'):'');
const volunt=()=>famBar()+voltela();
function voltela(){
 const p=U.v;
 if(!auOk(p))return autStep(p);
 if(!S.photo[p])return prog(2)+(U.eu?top('Foto de '+p,'É assim que os líderes vão reconhecer '+p+'.'):top('Olá, '+p+'! Agora, sua foto','Coloque uma foto sua. É assim que os líderes vão reconhecer você.'))+selVol()+
  fotoBox(p,`<i class="pic none big"><svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.6"/></svg></i>`,'')+`<p class="note">A foto é obrigatória. Só a liderança e as suas equipes veem.</p>`;
 if(U.tv==='perfil')return perfil(p);
 if(U.tv==='lemb'&&!U.eu)return lembVol(p);
 if(!S.tk[p]||U.tv==='termo')return termStep(p);
 if(U.tv==='ori')return oriVol(p);
 if(U.tv==='avisos')return avVol(p);
 if(U.tv==='sug')return sugVol(p);
 if(U.tv==='oc')return ocVol(p);
 if(U.tv==='niver')return btn('tab','Voltar','minhas','b2')+top('Aniversários','De quem serve com você'+(P[p].m.length>1?' nos seus ministérios.':' em '+M[P[p].m[0]].n+'.'))+bdRows(P[p].m);
 if(S.ph===0&&today()<PZ.ab)return top(maiu(NM)+' de '+ANO,(U.eu?'Informe os dias de '+p:'Você informa os seus dias')+' de '+dm(PZ.ab)+' a '+dm(PZ.ul)+', aqui no aplicativo. A escala sai em '+dm(PZ.sai)+'.')+avStrip(p)+relBtn(p)+bdStrip(P[p].m,p,'tab')+`<div class="min"><h3>Cultos do mês</h3><p style="margin:0">${D.map(d=>d.full+spd(d.id)).join(', ')}</p></div>`;
 if(S.ph===0)return top(U.eu?'Quando '+p+' pode servir?':'Quando você pode servir?',maiu(NM)+' de '+ANO+'. Aberto de '+dm(PZ.ab)+' a '+dm(PZ.ul)+'. Quem não informar fica disponível para qualquer dia.')+selVol()+`<div id="envst">${envst(p)}</div>`+avStrip(p)+relBtn(p)+bdStrip(P[p].m,p,'tab')+
  P[p].m.map(m=>{const a=avOf(p)[m].filter(d=>ALL.includes(d)),is=x=>a.length===x.length&&x.every(d=>a.includes(d));
  return `<div class="min"><h3>${M[m].n}</h3><div class="pre">${[['all','Qualquer dia',ALL],['thu','Só quintas',THU],['sun','Só domingos',SUN]].map(([k,t,x])=>`<button data-a="pre" data-v="${m}|${k}" aria-pressed="${is(x)}">${t}</button>`).join('')}</div>${dayGrid(d=>a.includes(d),d=>a.includes(d)?'Posso':'Não posso','av',m+'|')}</div>`}).join('')+
  `<label class="sel" for="obs">Observação para a liderança (opcional)<textarea id="obs" maxlength="200" placeholder="Ex.: no dia 11 chego do trabalho">${esc((dav(p)?dav(p).obs:S.obs[p])||'')}</textarea></label><div id="envio">${envio(p)}</div>`;
 if(!S.pub)return top('Prazo encerrado',S.bl[p]?'Falta uma foto com o rosto visível, então '+(U.eu?p+' não entra':'você não entra')+' na escala de '+NM+'.':!signed(p)?'Seu termo ainda não foi confirmado, então você não entra na escala de '+NM+'.':S.sent[p]?'Sua disponibilidade foi recebida. A escala sai em '+dm(PZ.sai)+'.':'Você não informou até o dia 22, então pode ser escalado em qualquer dia. A escala sai em '+dm(PZ.sai)+'.')+selVol()+avStrip(p)+relBtn(p)+bdStrip(P[p].m,p,'tab')+
  `<ul class="list">${P[p].m.map(m=>it(M[m].n,sm(sumAv(p,m)))).join('')}</ul>`;
 if(U.tv==='ministerio'){const m=P[p].m.includes(U.vm)?U.vm:P[p].m[0];
  return top('Escala de '+M[m].n,'Fica disponível para consulta durante todo o mês.')+verTag()+(P[p].m.length>1?sel('selvm','vm','Ministério',P[p].m.map(k=>[k,M[k].n]),m):'')+
  `<ul class="list">${D.map(d=>it(d.full+spd(d.id),team(m,d.id).map((x,i)=>sm((slots(m,d.id)[i]===M[m].n||M[m].pair?'':slots(m,d.id)[i]+': ')+(x?P[x].n:'A definir'),x===p?'tag':'')).join(''))).join('')}</ul>`}
 const mine=D.flatMap(d=>P[p].m.filter(m=>team(m,d.id).includes(p)).map(m=>[m,d.id]));
 return top(U.eu?'Escalas de '+p:'Olá, '+p,mine.length?(U.eu?p:'Você')+' está em '+pl(new Set(mine.map(x=>x[1])).size,'culto','cultos')+' em '+NM+'.':S.bl[p]?(U.eu?p:'Você')+' não está na escala de '+NM+' porque falta uma foto com o rosto visível.':signed(p)?(U.eu?p:'Você')+' está de folga em '+NM+'.':(U.eu?p:'Você')+' não entrou na escala de '+NM+' porque o termo ainda não foi confirmado.')+selVol()+verTag()+avStrip(p)+relBtn(p)+bdStrip(P[p].m,p,'tab')+
 `<ul class="list">${mine.map(([m,d])=>{const v=m+'|'+d,r=S.sw.filter(x=>x.m===m&&x.p===p&&x.d===d).pop(),wait=r&&r.st==='pend';
  return it(dd(d).full+spd(d),sm(M[m].n+(slots(m,d)[team(m,d).indexOf(p)]!==M[m].n&&!M[m].pair?', '+slots(m,d)[team(m,d).indexOf(p)]:'')+'. '+hQ(p,d,[m]))+(r?sm(wait?'Troca com '+P[r.q].n+' esperando o líder':r.st==='nao'?'O líder não aprovou a troca com '+P[r.q].n:'','why'):''),wait||U.req===v?'':btn('req','Pedir troca',v,'b2'))+(U.req===v?reqBox(m,d):'')}).join('')}</ul>`+agBox(p)}
function options(m,d){const p=U.v,o={};for(const q of pool(m)){if(q===p||M[m].pair&&(q===P[p].c||PEOPLE.indexOf(q)>PEOPLE.indexOf(P[q].c))||team(m,d).includes(q))continue;
 const l=[];if(!attempt(()=>swap(m,d,p,q,''),false).length)l.push('');
 for(const x of ALL)if(x!==d&&team(m,x).includes(q)&&!team(m,x).includes(p)&&!attempt(()=>swap(m,d,p,q,x),false).length)l.push(x);
 if(l.length)o[q]=l}return o}
function swap(m,d,p,q,d2){if(M[m].pair){S.a[m][d]=[q,P[q].c];if(d2)S.a[m][d2]=[p,P[p].c]}else{const t=team(m,d);t[t.indexOf(p)]=q;if(d2){const u=team(m,d2);u[u.indexOf(q)]=p}}}
function reqBox(m,d){const o=options(m,d),q=o[U.q]?U.q:'';
 return `<li class="pick"><h3>Com quem você combinou a troca?</h3><p class="note">Combine antes com a pessoa. Só aparece quem está livre ${on(d)}.</p><div class="scrq" style="display:grid;gap:12px;margin-top:10px">${sel('selq','q',M[m].pair?'Casal':'Voluntário',[['','Escolha']].concat(Object.keys(o).map(k=>[k,P[k].n+(M[m].pair?' e '+P[k].c:'')])),q)}${q?sel('seld2','d2','Em troca',o[q].map(x=>[x,x?'Eu sirvo '+on(x):'Só me substitui neste dia']),o[q].includes(U.d2)?U.d2:o[q][0]):''}<div class="acts">${btn('sendreq','Enviar ao líder',m+'|'+d)}${btn('req','Cancelar','','b2')}</div></div></li>`}

// Acordo entre líderes: quem já serve em outro ministério só entra se o outro líder liberar e colocar alguém no lugar
const alPend=m=>S.al.filter(x=>x.st==='pend'&&x.k===m&&alVale(x)),alVale=x=>S.ph===1&&P[x.q]&&team(x.k,x.d).includes(x.q)&&!team(x.m,x.d).includes(x.q)&&(team(x.m,x.d)[x.i]||'')===(x.p||'');
function alCand(m,d,i){if(M[m].pair||M[m].acc)return[];return pool(m).filter(q=>!team(m,d).includes(q)).map(q=>({q,k:MS.find(k=>k!==m&&!M[k].acc&&team(k,d).includes(q))})).filter(({q,k})=>k&&(n=>n.length===1&&/^também está em/.test(n[0].t||''))(attempt(()=>put(m,d,i,q))))}
// Quem pode ficar no lugar da pessoa liberada, com as duas mudanças conferidas juntas
function alSubs(x){const j=team(x.k,x.d).indexOf(x.q);return pool(x.k).filter(q=>q!==x.q&&P[q].c!==x.q&&!team(x.k,x.d).includes(q)&&!(M[x.k].pair&&PEOPLE.indexOf(q)>PEOPLE.indexOf(P[q].c))&&!attempt(()=>{put(x.k,x.d,j,q);put(x.m,x.d,x.i,x.q)}).length).sort((a,b)=>days(a).length-days(b).length)}
const alTxt=x=>P[x.q].n+(x.p?' no lugar de '+P[x.p].n:'')+' em '+M[x.m].n+', '+low(x.d);
function alBox(m){const l=alPend(m),meu=S.al.filter(x=>x.m===m&&S.ph===1&&(x.st!=='pend'||alVale(x))).slice(-4);
 return(l.length?`<div><h3>${pl(l.length,'pedido','pedidos')} de outro líder</h3><div class="sugs">${l.map(x=>{const c=alSubs(x),s=c.includes(U.als?.[x.id])?U.als[x.id]:c[0];return `<div class="alert sug"><b>${M[x.m].l}, ${M[x.m].n}</b><p>Pede ${P[x.q].n} ${on(x.d)}. ${P[x.q].n.split(' ')[0]} sairia ${naM(x.k).replace(/^n/,'d')} nesse dia.</p>${c.length?`<label class="sel" for="al${x.id}"><span>Quem fica no lugar</span><select id="al${x.id}" data-al="${x.id}">${c.map((q,n)=>`<option value="${q}" ${q===s?'selected':''}>${P[q].n}${M[x.k].pair?' e '+P[P[q].c].n:''}${n?'':' (sugestão)'}</option>`).join('')}</select></label>`:'<p class="note">Ninguém está livre para ficar no lugar, então não dá para liberar sem criar conflito.</p>'}<div class="acts">${c.length?btn('alsim','Liberar e trocar',x.id+'|'+s):''}${btn('alnao','Não liberar',x.id,'b2')}</div></div>`}).join('')}</div></div>`:'')+
 (meu.length?`<div><h3>Seus pedidos a outros líderes</h3><ul class="list">${meu.map(x=>it(alTxt(x),sm(x.st==='pend'?'Esperando '+M[x.k].l+', '+M[x.k].n:x.st==='sim'?M[x.k].l+' liberou. Troca feita sem conflito':M[x.k].l+' não liberou',x.st==='pend'?'tag':x.st==='sim'?'good':'why'),x.st==='pend'?btn('alcan','Cancelar',x.id,'b2'):'')).join('')}</ul></div>`:'')}
// O líder não segue com conflito que tem solução. Sem solução, vai como exceção para o líder geral.
const trava=m=>probs(m).filter(x=>!x.lim&&x.p&&(/^também está em/.test(x.t)||hint(x,false,m)));
function pickBox(m,d,i,boss){const c=cands(m,d,i,boss),al=boss?[]:alCand(m,d,i);
 return `<li class="pick"><h3>Quem pode entrar neste dia</h3><p class="note">${boss?'Quem depende de uma exceção sua aparece no final.':'Quem já está escalado neste dia, avisou que não pode, tem parâmetro contrário ou chegou à metade do mês não aparece.'}</p><ul class="list">${c.map(({q,lim})=>it(P[q].n+(M[m].pair?' e '+P[q].c:''),(q===c[0].q&&!lim?sm('Sugestão do aplicativo','good'):'')+sm(pl(days(q).length,'culto','cultos')+' no mês')+(lim?sm(lim,'why'):'')+sm(S.sent[q]?'':'Não informou','tag'),btn('swap','Escolher',[m,d,i,q].join('|')),'',pics(q,m))).join('')||it('Ninguém livre',sm('O líder geral pode decidir uma exceção.'),'','no')}</ul>${al.length?`<h3>Já servem em outro ministério neste dia</h3><p class="note">A troca criaria conflito. Só dá para fazer se o outro líder liberar.</p><ul class="list">${al.map(({q,k})=>{const w=S.al.some(x=>x.st==='pend'&&x.m===m&&x.d===d&&x.q===q&&alVale(x));return it(P[q].n,sm('Está em '+M[k].n+', com '+M[k].l),w?'':btn('alped','Pedir ao líder',[m,d,i,q,k].join('|'),'b2'),'',pic(q))+(w?`<li class="note">Pedido enviado. Esperando ${M[k].l}.</li>`:'')}).join('')}</ul>`:''}${btn('pick','Cancelar','','b2 wide')}</li>`}
function teamList(m,d,edit,boss){return `<ul class="list">${team(m,d).map((p,i)=>{const k=[m,d,i].join('|'),n=p?days(p).length:0;if(M[m].pair&&i)return'';
 return it(p?P[p].n+(M[m].pair?' e '+P[P[p].c].n:''):'Ninguém disponível',p?sm(slots(m,d)[i]+', '+pl(n,'culto','cultos')+' no mês')+(n>HALF?sm(okN(p)>=n?'Exceção aprovada pelo líder geral':'Passa da metade: vai para o líder geral','why'):'')+who(p,m):sm('O líder geral precisa decidir','why'),edit&&U.pick!==k?btn('pick','Trocar',k,'b2'):'','',p?pics(p,m):'')+(edit&&U.pick===k?pickBox(m,d,i,boss):'')}).join('')}</ul>`}

const semFoto=m=>{const b=POOL[m].filter(p=>S.bl[p]);return b.length?`<div><h3>Fora da escala por falta de foto legível</h3><ul class="list">${b.map(p=>it(P[p].n,sm(S.bl[p].nova?'Mandou outra foto. Confira na ficha':'Esperando a foto nova',S.bl[p].nova?'good':'why'),btn('verfo','Ver ficha',p,'b2'),'',pic(p))).join('')}</ul></div>`:''};
const blocked=m=>semFoto(m)+semTermo(m),semTermo=m=>{const b=POOL[m].filter(p=>!signed(p));return b.length?`<div><h3>Sem termo confirmado</h3><p class="note">Podem informar os dias, mas só entram na escala depois que o termo for confirmado.</p><ul class="list">${b.map(p=>it(P[p].n,sm(S.claim[p]?'Termo em conferência':'Termo não assinado','why')+(S.sent[p]?sm('Já informou: '+sumAv(p,m)):''),'','no',pic(p))).join('')}</ul></div>`:''};
const CH={sexo:[['M','Homem'],['F','Mulher']],civil:['Solteiro(a)','Casado(a)','Divorciado(a)','Viúvo(a)'],tempo:['Menos de 6 meses','6 meses a 1 ano','1 a 3 anos','Mais de 3 anos'],batizado:['Sim','Ainda não'],freq:['Toda semana','Quase toda semana','Às vezes','Raramente'],vida:['Firme','Em crescimento','Precisa de acompanhamento'],celula:['Participa','Não participa'],dias:['Quinta','Domingo','Quinta e domingo']};
const age=d=>{const[y,m,k]=d.split('-').map(Number),n=new Date();return n.getFullYear()-y-(n.getMonth()+1<m||n.getMonth()+1===m&&n.getDate()<k?1:0)};
const fz=t=>{t=String(t||'').replace(/\D/g,'');return t.length===13&&t.startsWith('55')?t.slice(2):t};
const minor=f=>!!f.nasc&&age(f.nasc)<18;
const SG=' <em>sugestão</em>';
const chips=(k,l,sg)=>`<fieldset><legend>${l}${sg?SG:''}</legend><div class="chips">${CH[k].map(o=>{const[v,t]=Array.isArray(o)?o:[o,o];return `<button data-a="chip" data-v="${k}|${v}" aria-pressed="${U.f[k]===v}">${t}</button>`}).join('')}</div></fieldset>`;
const inp=(k,l,sg,type='text',ph='')=>`<label class="sel" for="f-${k}"><span>${l}${sg?SG:''}</span><input id="f-${k}" data-f="${k}" type="${type}" value="${esc(U.f[k])}" placeholder="${ph}" autocomplete="off" maxlength="80"></label>`;
const area=(k,l,ph)=>`<label class="sel" for="f-${k}"><span>${l}</span><textarea id="f-${k}" data-f="${k}" maxlength="300" placeholder="${ph}">${esc(U.f[k])}</textarea></label>`;
const ficha=f=>`<dl>${[['Idade',age(f.nasc)+' anos'],['Estado civil',f.civil],['WhatsApp',f.whats],['E-mail',f.email],['Pais',minor(f)?e2(paisF(f).map(p=>P[p].n)):''],['Responsável',minor(f)&&!paisF(f).length?[f.resp,f.respw].filter(Boolean).join(', '):''],['Tempo na Trigo Sul',f.tempo],['Batizado(a)',f.batizado],['Frequência nos cultos',f.freq],['Vida espiritual',f.vida],['Célula',f.celula+(f.lcel?', líder '+f.lcel:'')],['Quer servir em',f.mins.map(m=>M[m].n).join(', ')],['Já serviu',f.serviu],['Dias',f.dias],['Família que serve',f.fam],['Observação do líder',f.obs]].filter(x=>x[1]).map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
const paiSel=(k,l,g)=>`<label class="sel" for="f-${k}"><span>${l}</span><select id="f-${k}" data-f="${k}"><option value="">Não usa o aplicativo</option>${PEOPLE.filter(p=>P[p].g===g&&!isKid(p)).sort((a,b)=>P[a].n.localeCompare(P[b].n,'pt')).map(p=>`<option value="${p}" ${U.f[k]===p?'selected':''}>${esc(P[p].n)}</option>`).join('')}</select></label>`,paisF=f=>[f.pai,f.mae].filter(p=>p&&P[p]);
const FS=['Dados','Igreja','Servir','Conferir'];
function check(i){const f=U.f;
 if(i===0)return f.nome.trim().split(/\s+/).length<2?'Escreva o nome completo':!f.nasc||isNaN(age(f.nasc))||age(f.nasc)<0||age(f.nasc)>110?'Confira a data de nascimento':!f.sexo?'Marque homem ou mulher':!minor(f)&&!f.civil?'Escolha o estado civil':minor(f)&&!f.pai&&!f.mae&&(!f.resp.trim()||fz(f.respw).length!==11)?'Escolha o pai ou a mãe, ou informe o nome e o WhatsApp do responsável':!minor(f)&&fz(f.whats).length!==11?'Confira o WhatsApp, com DDD, como 85 90000-0000':'';
 if(i===1)return !f.freq?'Informe a frequência nos cultos':!f.vida?'Informe como está a vida espiritual':'';
 return i===2&&!f.mins.length?'Escolha pelo menos um ministério':''}
const STN={pend:['Com o líder geral, para análise','tag'],ok:['Aprovado. Envie o convite em Pessoas','good'],nao:['Não aprovado pelo líder geral','why']};
const stn=x=>x.st==='ok'&&S.term[x.key]?sm('Aprovado e com termo assinado','good'):x.st==='ok'&&P[x.key]&&!proprio(x.key)?sm('Aprovado. Acesso pelo aplicativo dos pais','good'):sm(...STN[x.st]);
const steps4=(l,i)=>`<ol class="prog">${l.map((t,k)=>`<li class="${k<i?'done':k===i?'now':''}"><i>${k<i?svg(I.ok,16):k+1}</i>${t}</li>`).join('')}</ol>`;
// O líder cadastra e indica. Só o líder geral analisa.
function cadForm(){const f=U.f,i=U.fs;
 const body=[()=>`<div class="face">${face(f.foto,f.nome||'?',f.sexo,'big')}${fotoBtn('nfoto',f.foto?'Trocar a foto':'Escolher foto (opcional)','b2')}${f.foto?'':'<p class="note" style="margin:0">Só vale foto com o rosto visível. Sem foto agora, a pessoa escolhe a dela no primeiro acesso.</p>'}</div>`+inp('nome','Nome completo')+inp('nasc','Data de nascimento',0,'date')+chips('sexo','Homem ou mulher?')+(minor(f)?`<div class="tip">Menor de 18 anos. O pai e a mãe escolhidos aqui usam o acesso do filho pelo aplicativo deles.</div>`+paiSel('pai','Pai','M')+paiSel('mae','Mãe','F')+(f.pai||f.mae?'':inp('resp','Nome do responsável')+inp('respw','WhatsApp do responsável',0,'tel','(85) 90000-0000')):chips('civil','Estado civil'))+inp('whats',minor(f)?'WhatsApp (se tiver)':'WhatsApp',0,'tel','(85) 90000-0000')+inp('email','E-mail (opcional)',0,'email'),
  ()=>`<div class="tip">Só você e o líder geral veem estas respostas.</div>`+chips('freq','Como está a frequência nos cultos?')+chips('vida','Como está a vida espiritual?')+chips('tempo','Há quanto tempo frequenta a Trigo Sul?')+chips('batizado','É batizado(a)?')+chips('celula','Participa de célula ou pequeno grupo?')+(f.celula==='Participa'?inp('lcel','Quem é o líder da célula?'):''),
  ()=>`<fieldset><legend>Em quais ministérios a pessoa pretende servir?</legend><div class="chips">${MS.map(m=>`<button data-a="fmin" data-v="${m}" aria-pressed="${f.mins.includes(m)}">${M[m].n}</button>`).join('')}</div></fieldset>`+(f.mins.includes('rec')?'<div class="tip">Na Recepção o serviço é em casal. O cônjuge também precisa estar cadastrado.</div>':'')+chips('dias','Em quais dias costuma poder?')+area('serviu','Já serviu antes? Em quê?','Ex.: som, crianças, recepção')+inp('fam','Tem cônjuge ou filhos que também servem?')+area('obs','Por que você indica esta pessoa?','O que o líder geral precisa saber?'),
  ()=>`<div class="face">${face(f.foto,f.nome,f.sexo,'big')}<h3>${esc(f.nome)}</h3></div><div class="min">${ficha(f)}</div><div class="tip">O líder geral analisa. Se aprovar, você envia o convite para a pessoa entrar no aplicativo.</div>`][i]();
 return steps4(FS,i)+top(['Quem é a pessoa?','Caminhada na igreja','Onde pretende servir?','Confira antes de indicar'][i],'Indicação de '+M[U.m].l+', '+M[U.m].n+'.')+body+(U.err?`<div class="alert" role="alert">${U.err}</div>`:'')+
 `<div class="acts two">${btn('fback',i?'Voltar':'Cancelar','','b2')}${btn('fnext',i===3?'Indicar ao líder geral':'Continuar')}</div>`}
const dados=p=>`<dl>${[['Nome completo',P[p].full],['Nascimento',P[p].b?dm(P[p].b)+'/'+P[p].b.slice(0,4)+', '+ageAt(P[p].b)+' anos':'Não informado'],['WhatsApp',P[p].w||(isKid(p)?'Não tem':'Não informado')],...(paisOf(p).length?[['Pais, com acesso',paisTxt(p)+(P[p].b?', até '+dy(faz18(p))+', quando faz 18 anos':'')]]:[]),['Estado civil',P[p].civil||'Não informado'],['Uso dos dados',S.au[p]?'Autorizado em '+S.au[p].d:'Falta autorizar']].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
const ageAt=b=>{const t=today();return t.slice(0,4)-b.slice(0,4)-(t.slice(5)<b.slice(5)?1:0)};
function dias(m){const all=pool(m).sort((a,b)=>a.localeCompare(b,'pt')),no=all.filter(p=>!S.sent[p]),y=all.filter(p=>S.sent[p]);
 return `<div class="nums"><p><b>${y.length}</b>já informaram</p><p><b class="${no.length?'red':''}">${no.length}</b>ainda não</p><p><b>${all.length}</b>na equipe</p></div><div><h3>Ainda não informaram (${no.length})</h3><p class="note">${S.ph?'O prazo fechou no dia 22. Entraram na montagem como disponíveis em qualquer dia.':'O prazo fecha no dia 22. Quem não informar fica disponível para qualquer dia.'}</p><ul class="list">${no.map(p=>it(P[p].n,sm('Não informou','why'),'','',pic(p))).join('')||it('Todos informaram','','','no')}</ul>${no.length&&!S.ph?`<div class="stk" style="gap:10px;margin-top:10px">${zapB('Equipe de '+M[m].n+', a disponibilidade de '+NM+' fecha em '+dm(PZ.ul)+'. Ainda falta informar: '+no.map(p=>P[p].n).join(', ')+'. Entrem no aplicativo e marquem os dias.','','Lembrar no grupo do WhatsApp')}</div>`:''}</div><div><h3>Já informaram (${y.length})</h3><ul class="list">${y.map(p=>it(P[p].n,sm(sumAv(p,m),'good')+(S.obs[p]?sm('Observação: '+esc(S.obs[p])):''),'','',pic(p))).join('')||it('Ninguém ainda','','','no')}</ul></div>`+blocked(m)}
function novos(){const m=U.m,l=S.news.filter(x=>x.by===m),eq=[...POOL[m]].sort((a,b)=>a.localeCompare(b,'pt'));
 if(U.f)return cadForm();
 const seg=`<div class="seg">${[['eq','Pessoas'],['dias','Dias'],['niver','Aniversários'],['cad','Cadastrar']].map(([k,t])=>`<button data-a="te" data-v="${k}" aria-pressed="${U.te===k}">${t}</button>`).join('')}</div>`;
 if(U.te==='dias')return seg+top('Disponibilidade de '+NM,M[m].n+': quem já informou os dias e quem falta.')+selMin()+dias(m);
 if(U.te==='niver')return seg+top('Aniversários','Equipe de '+M[m].n+'. Abra o quadro pronto e envie no grupo.')+selMin()+bdRows([m],m);
 if(U.te==='cad')return seg+top('Cadastrar quem quer servir','Você preenche e indica. A análise é do líder geral.')+selMin()+btn('fnew','Cadastrar uma pessoa','','b1 wide')+
  `<div><h3>Quem você indicou</h3><ul class="list">${l.map(x=>it(x.nome,stn(x),'','',face(x.foto,x.nome,x.sexo))).join('')||it('Ninguém ainda','','','no')}</ul></div>`;
 return seg+top('Equipe de '+M[m].n,'Toque em Ficha para ver nome completo, nascimento, WhatsApp, estado civil e histórico.')+selMin()+
 `<ul class="list">${(U.tm?eq:eq.slice(0,8)).map(p=>it(P[p].n,sm(P[p].w||'')+(S.mem[p]?.[m]?.out?sm('Sai em '+dy(S.mem[p][m].out),'why'):''),btn('fo','Ficha',p,'b2'),'',pic(p))).join('')}</ul><div class="acts">${eq.length>8?btn('tm',U.tm?'Mostrar menos':'Ver todos ('+eq.length+')','','b2'):''}${M[m].pair||U.nw?'':btn('mvin','Incluir quem já serve em outro','','b2')}</div>`+(U.nw?.mv?mvForm(m):'')+S.mv.filter(x=>x.by===m&&x.st!=='ok').map(x=>`<div class="tip">${P[x.p].n}: ${mvTxt(x).toLowerCase()}. ${x.st==='pend'?'Esperando o líder geral.':'Não aprovado pelo líder geral.'}</div>`).join('')+
 (l=>l.length?`<div><h3>Acesso ao aplicativo</h3><p class="note">Quem serve em mais de um ministério recebe um convite só. Se outro líder é o responsável, ele aparece aqui.</p><ul class="list">${l.map(p=>invItem(p,m)).join('')}</ul></div>`:'')(PEOPLE.filter(p=>need(p)&&(P[p].m.includes(m)||E.lm.includes(resp(p)))).sort((a,b)=>E.lm.includes(resp(b))-E.lm.includes(resp(a))))}
function lider(){
 if(U.tl==='novo')return U.fo&&P[U.fo]?.m.includes(U.m)?obreiro(U.fo,U.m):novos();
 if(U.tl==='ori')return oriLider();
 if(U.tl==='avisos')return avLider();
 if(U.tl==='oc')return ocLider();
 if(U.tl==='par')return parView(U.m);
 if(U.tl==='lemb')return btn('tab','Voltar aos avisos','avisos','b2')+top('Leitura dos lembretes','Quem da equipe de '+M[U.m].n+' já confirmou que leu.')+selMin()+leitura(U.m);
 if(U.tl==='mes'&&S.a)return completa(U.m);
 const quick=`<div class="quick">${[['tab','par','Parâmetros',I_PAR],['lq','dias','Dias informados',I.cal],['lq','niver','Aniversários',I_CAKE]].map(([a,v,t,ic])=>`<button data-a="${a}" data-v="${v}">${svg(ic,26)}<span>${t}</span></button>`).join('')}</div>`,bd=(b=>b.includes('em até 7')||b.includes('Feliz')?b:'')(bdStrip([U.m],'','lq'));
 const btnMes=`<button class="opt mi" data-a="tab" data-v="mes">${svg(I.list,30)}<span><b>Escala completa do mês</b>Todos os cultos de ${M[U.m].n}, no padrão Trigo Sul</span></button>`;
 const{m,d}=U,all=pool(m),no=all.filter(p=>!S.sent[p]),pb=S.ph?probs(m):[];
 if(S.ph===0)return top(M[m].n+': '+(all.length-no.length)+' de '+all.length+' já informaram',`Líder: ${lname(m)}. ${today()<PZ.ab?'Os dias abrem em '+dm(PZ.ab)+'. ':''}Em ${dm(PZ.mo)} o aplicativo monta a escala sozinho.`)+selMin()+confPainel(m)+((n,z,w)=>ocBtn('Intercorrências',z?'O prazo de 2 dias terminou. Resolva ou justifique.':n&&dueMsg(ocTeam(m))?dueMsg(ocTeam(m)):n?pl(n,'situação espera','situações esperam')+' a sua solução'+(ocTeam(m).some(x=>x.st==='open'&&x.dir)?'. O líder geral enviou uma orientação.':''):'Relatos da equipe e para o líder geral',n,z,w))(ocOpen(ocTeam(m)),lateN(ocTeam(m)),dueMsg(ocTeam(m)))+bd+quick+dias(m);
 const w=S.sw.filter(x=>x.m===m&&x.st==='pend');
 if(S.pub&&U.tl==='trocas')return top(w.length?pl(w.length,'troca para decidir','trocas para decidir'):'Nenhuma troca para decidir','Os voluntários já combinaram entre si. Você aprova ou não.')+selMin()+
  `<ul class="list">${w.map(x=>it(P[x.p].n+' com '+P[x.q].n,sm(P[x.q].n+' serve '+on(x.d)+(x.d2?'. '+P[x.p].n+' serve '+on(x.d2):'')+'.'),`<div class="acts">${btn('swyes','Aprovar',S.sw.indexOf(x))}${btn('swno','Não aprovar',S.sw.indexOf(x),'b2')}</div>`)).join('')}</ul>`;
 const mine=S.ph===1&&S.st[m]==='lider',txt=S.live&&!gok(m)?'O líder geral reabriu para corrigir. A equipe vê a versão '+S.ver.n+' até a nova sair.':S.pub?'Escala divulgada.':S.ph===2?gok(m)?'Aprovada pelo líder geral. Falta divulgar.':'Com o líder geral, para aprovação.':mine?'O prazo fechou e a escala já está montada.'+(pb.length?' Use as sugestões e aprove.':' É só aprovar.'):'Você já aprovou. Se trocar alguém, precisa aprovar de novo.';
 return top('Escala de '+M[m].n,`Líder: ${lname(m)}. ${txt}`)+selMin()+verTag()+confPainel(m)+(S.ph===1?alBox(m)+sugBox(pb,false,m)+(mine&&!pb.length?btn('apm','Aprovar escala de '+M[m].n,m,'b1 wide'):''):'')+((n,z,w)=>ocBtn('Intercorrências',z?'O prazo de 2 dias terminou. Resolva ou justifique.':n&&dueMsg(ocTeam(m))?dueMsg(ocTeam(m)):n?pl(n,'situação espera','situações esperam')+' a sua solução'+(ocTeam(m).some(x=>x.st==='open'&&x.dir)?'. O líder geral enviou uma orientação.':''):'Relatos da equipe e para o líder geral',n,z,w))(ocOpen(ocTeam(m)),lateN(ocTeam(m)),dueMsg(ocTeam(m)))+btnMes+bd+quick+dayGrid(x=>x===d,x=>pl(team(m,x).filter(Boolean).length,'pessoa','pessoas'))+
  `<div><h3>Equipe de ${low(d)}, ${dd(d).turn}${spd(d)}</h3>${teamList(m,d,S.ph===1)}</div>`+(mine&&pb.length?(n=>n?`<p class="tip">Para aprovar, resolva antes ${n>1?'os '+n+' conflitos':'o conflito'} com as sugestões no alto da tela.</p>`:btn('apm','Aprovar e enviar ao líder geral',m,'b1 wide'))(trava(m).length):'')+((z)=>z.length?`<div><h3>Sem servir neste mês (${z.length})</h3><p class="note">${z.map(p=>P[p].n).join(', ')}</p></div>`:'')(idle().filter(p=>signed(p)&&P[p].m.includes(m)))+(S.pub?'':blocked(m))}

const diasDe=p=>`<div class="min cp"><h3>${P[p].n}</h3><ul>${D.flatMap(d=>MS.filter(m=>team(m,d.id).includes(p)).map(m=>{const s=slots(m,d.id)[team(m,d.id).indexOf(p)];return `<li><b>${d.full+spd(d.id)}</b><span>${M[m].n}${s!==M[m].n&&!M[m].pair&&new Set(slots(m,d.id)).size>1?', '+s:''}${M[m].acc?' (não conta)':''}</span></li>`})).join('')}</ul></div>`;
const idle=()=>S.a?PEOPLE.filter(p=>P[p].m.some(m=>!M[m].acc)&&!days(p).length):[];
const why0=p=>!signed(p)?'Termo não confirmado':S.bl[p]?'Fora da escala até ter uma foto legível':P[p].m.every(m=>ALL.every(d=>!inMem(p,m,d)))?'Fora do ministério neste mês':S.sent[p]&&P[p].m.every(m=>!S.av[p][m].length)?'Avisou que não pode em nenhum dia':days(p).length?'1 culto no mês':'Disponível';
// Para quem está sem servir: onde poderia entrar no lugar de quem já está na metade ou acima
function relief(p){if(!apto(p))return null;const o=PEOPLE.filter(x=>days(x).length>=HALF).sort((a,b)=>days(b).length-days(a).length);
 for(const x of o)for(const m of P[p].m)if(!M[m].acc&&!M[m].pair)for(const d of ALL){const i=team(m,d).indexOf(x);if(i>=0&&!attempt(()=>put(m,d,i,p)).length)return{x,m,d,i}}return null}
const few=()=>act().filter(p=>P[p].m.some(m=>!M[m].acc)&&days(p).length===1);
const semRow=p=>{const w=S.ph<3?relief(p):null;return it(P[p].n,sm(P[p].m.map(m=>M[m].n).join(', '))+sm(why0(p),apto(p)?'tag':'why')+(w?sm('Pode aliviar '+P[w.x].n+' '+on(w.d)+', em '+M[w.m].n):''),w&&S.ph===2?btn('swap','Colocar',[w.m,w.d,w.i,p].join('|')):'','',pic(p))};
function semServir(){const z=idle(),f=few();return `<ul class="list">${z.map(semRow).join('')||it('Todos servem neste mês','','','no')}${Object.keys(P).filter(p=>P[p].x==='pausa').map(p=>it(P[p].n,sm('Em pausa'),'','no',pic(p))).join('')}</ul>${f.length?`<div><h3>Servem em só 1 culto (${f.length})</h3><ul class="list">${f.map(semRow).join('')}</ul></div>`:''}`}
// ---- Ficha do obreiro
const mvPend=()=>S.mv.filter(x=>x.st==='pend'),mvTxt=x=>(x.k==='out'?'Sai de ':'Entra em ')+M[x.m].n+' em '+dy(x.d);
const dy=d=>dm(d)+'/'+d.slice(0,4);
const hsSee=(p,me)=>S.hs.filter(x=>x.p===p&&(me==='geral'&&(!U.sb||x.by!=='geral'||x.vis==='l')||x.by===me||(x.m===me||x.ms?.includes(me))&&(x.k||x.vis==='l'))).sort((a,b)=>b.d.localeCompare(a.d)||b.id-a.id);
const hsAdd=x=>S.hs.push({id:nid(),d:today(),...x});
function mvForm(me){const f=U.nw,out=f.k==='out',ps=PEOPLE.filter(p=>!P[p].m.includes(me)&&!M[me]?.pair).sort((a,b)=>a.localeCompare(b,'pt'));
 return `<div class="min"><h3>${out?'Saída de '+M[f.m].n:'Entrada em ministério'}</h3>${out?'':me==='geral'?`<label class="sel" for="mvm"><span>Ministério</span><select id="mvm" data-w="m">${MS.filter(m=>!P[f.p].m.includes(m)&&!M[m].pair).map(m=>`<option value="${m}" ${m===f.m?'selected':''}>${M[m].n}</option>`).join('')}</select></label>`:`<label class="sel" for="mvp"><span>Obreiro que já serve em outro ministério</span><select id="mvp" data-w="p"><option value="">Escolha</option>${ps.map(p=>`<option value="${p}" ${p===f.p?'selected':''}>${P[p].n}</option>`).join('')}</select></label>`}<label class="sel" for="mvd"><span>${out?'Último dia':'Primeiro dia'}</span><input id="mvd" type="date" data-w="d" value="${f.d}"></label><label class="sel" for="mvx"><span>Motivo ou observação</span><textarea id="mvx" data-w="x" maxlength="300" placeholder="Ex.: vai servir só na Mídia.">${esc(f.x)}</textarea></label>${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}${me==='geral'?'':'<p class="note" style="margin:0">Vale depois da aprovação do líder geral.</p>'}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${btn('mvsend',me==='geral'?'Registrar':'Enviar',me)}</div></div>`}
const quem=b=>b==='geral'?'pelo líder geral':'por '+(M[b]?.l||b);
function fotoLid(p){const b=S.bl[p],f=S.pf[p],q=proprio(p)&&!isKid(p)?'A pessoa':'A família';
 if(b)return `<div class="alert"><b>${b.nova?'Foto nova para conferir':'Fora da escala por falta de foto legível'}</b><p style="margin:6px 0 0">${b.nova?'Se o rosto estiver bem visível, libere.':'Bloqueio feito em '+dm(b.d)+' '+quem(b.by)+'. '+q+' vê o aviso e pode informar os dias, mas o nome não entra na escala.'}</p></div>${btn('blno',b.nova?'Foto legível, liberar':'Liberar para a escala',p,(b.nova?'b1':'b2')+' wide')}${b.nova?btn('blsim','Ainda não dá para ver o rosto',p,'b2 wide'):''}`;
 return S.photo[p]||f?(f?`<div class="tip">Outra foto pedida em ${dm(f.d)}. ${q} já vê o pedido e continua servindo normalmente.</div>${btn('pfno','Cancelar o pedido',p,'b2 wide')}`:btn('pfoto','Pedir outra foto',p,'b2 wide'))+btn('blsim','Bloquear na escala até ter foto legível',p,'b2 wide'):''}
const nrDe=(p,me)=>Object.keys(S.nr).filter(k=>k.endsWith('|'+p)).map(k=>S.nr[k]).filter(x=>me==='geral'||x.ms.includes(me));
function obreiro(p,me){const g=me==='geral',n=days(p).length,h=[...hsSee(p,me),...(g&&!U.sb?sugDe(p).map(x=>({id:x.id,d:x.d,sg:x})):[]),...nrDe(p,me).map(x=>({id:0,d:x.d,nr:x}))].sort((a,b)=>b.d.localeCompare(a.d)||b.id-a.id),f=U.nw;
 return btn('fo','Voltar','','b2')+`<div class="who">${pic(p)}<div><h2>${P[p].n}</h2><p class="note" style="margin:0">${signed(p)?'Termo assinado':'Termo não confirmado'}${S.a?'. '+(n?pl(n,'culto','cultos')+' em '+NM:'Sem servir em '+NM):''}</p></div></div>${fotoLid(p)}<div class="min"><h3>Dados</h3>${dados(p)}</div>
 <div><h3>Ministérios</h3><ul class="list">${P[p].m.map(m=>{const q=S.mem[p]?.[m]||{},w=mvPend().find(x=>x.p===p&&x.m===m);return it(M[m].n,sm(q.in?'Entrou em '+dy(q.in):'Entrada sem data registrada')+(q.out?sm('Sai em '+dy(q.out),'why'):'')+(w?sm(mvTxt(w)+', esperando o líder geral','tag'):''),(g||me===m)&&!q.out&&!w&&!f?btn('mvout','Registrar saída',p+'|'+m,'b2'):'')}).join('')}</ul></div>`+
 (f?.mv?mvForm(me):g?btn('mvin','Incluir em outro ministério',p,'b2 wide'):'')+
 `<div class="min"><h3>Histórico</h3>${(n=>n>1?`<p class="tip">Deixou de responder à confirmação ${n} vezes.</p>`:'')(nrDe(p,me).length)}<p class="note" style="margin:0">${g?'Você vê todas as observações.':'Só você e o líder geral veem.'} O voluntário não vê.</p>${f?.hs?`<label class="sel" for="hst"><span>Observação</span><textarea id="hst" data-w="t" maxlength="500" placeholder="Como está a caminhada desta pessoa no ministério?">${esc(f.t)}</textarea></label>${g?`<label class="sel" for="hsv"><span>Quem vê</span><select id="hsv" data-w="vis"><option value="g" ${f.vis==='g'?'selected':''}>Só o líder geral</option>${P[p].m.map(m=>`<option value="${m}" ${f.vis===m?'selected':''}>Eu e o líder de ${M[m].n}</option>`).join('')}</select></label>`:''}${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${btn('hssave','Guardar',p)}</div>`:f?'':btn('hsnew','Escrever observação',p,'b1 wide')}
 <ol class="tl">${h.map(x=>x.nr?`<li><b>${dy(x.d)}</b><small>Registro do aplicativo</small><p class="tx">Não respondeu à confirmação da escala. Culto de ${dm(x.d)}, em ${e2(x.nr.ms.map(m=>M[m]?.n||m))}.</p></li>`:x.sg?`<li><b>${dy(x.d)}</b><small>Sugestão para o aplicativo, só você vê</small><p class="tx">${esc(x.sg.t)}</p><small>${x.sg.st==='ok'?'Líder geral respondeu em '+dm(x.sg.rd)+':':'Ainda sem resposta'}</small>${x.sg.st==='ok'?`<p class="tx">${esc(x.sg.re)}</p>`:''}</li>`:`<li><b>${dy(x.d)}</b><small>${x.k?'Registro de '+M[x.m].n:x.by==='geral'?'Líder geral'+(x.vis==='l'?(x.ms||[x.m]).length>1?', com os líderes da pessoa':', com o líder de '+M[x.m].n:g?', só você vê':''):M[x.by].l+', '+M[x.by].n}</small>${x.pr?`<small>Parâmetro ${x.ps}: ${esc(x.pr)}</small>`:''}<p class="tx">${esc(x.t)}</p></li>`).join('')}${g?(PAST.find(x=>x[0]===p)?.[1]||[]).map(t=>`<li><small>Registro anterior</small><p class="tx">${t}</p></li>`).join(''):''}</ol>${h.length?'':'<p class="note" style="margin:0">Nenhuma observação ainda.</p>'}</div>`+
 ''}
// ---- O que espera o líder geral, numa lista só
function waiting(){const nm=q=>(l=>l.slice(0,2).join(', ')+(l.length>2?' e mais '+(l.length-2):''))([...new Set(q)]),l=[],add=(a,t,v,ic,red)=>a.length&&l.push({n:a.length,t,s:nm(a),v,ic,red}),z=oc(isLate);
 const al=parPend().filter(x=>efeito(x).some(y=>/^Passa da metade/.test(y[0])));add(al.map(x=>P[x.p].n),'Pedido acima da metade dos cultos','par','bars',1);
 add(z.map(x=>M[x.m].l),'Líder sem retorno em 2 dias','oc','eye',1);
 if(S.ph>=2)add(conflicts().map(c=>c.p?P[c.p].n:M[c.m].n),'Conflito na escala','#esc','eye',1);
 if(S.ph>=2)add(pend().map(p=>P[p].n),'Exceção acima da metade','#esc','bars');
 if(gOpen()){add(gLeft().map(m=>M[m].n),'Ministério para aprovar','#gmins','cal');if(!gLeft().length&&!pend().length&&!conflicts().length)l.push({n:1,t:S.live?'Divulgar a nova versão':'Divulgar a escala de '+NM,s:'Todos os ministérios aprovados',v:'#gpub',ic:'cal'})}
 add(oc(x=>x.st==='open'&&x.boss).map(x=>esc(x.t)),'Relato de líder para você','oc','eye');
 add(S.news.filter(x=>x.st==='pend').map(x=>esc(x.nome)),'Indicação para analisar','termos','add');
 add(PEOPLE.filter(p=>S.claim[p]&&!signed(p)).map(p=>P[p].n),'Termo para conferir','termos','lock');
 add(PEOPLE.filter(p=>S.bl[p]?.nova).map(p=>P[p].n),'Foto nova para conferir','termos','user');
 add(rmPend().map(x=>P[x.p]?.n||'Texto do líder'),'Parâmetro para retirar','par','eye');
 add(mvPend().map(x=>P[x.p].n),'Entrada ou saída de ministério','termos','swap');
 add(parPend().filter(x=>!al.includes(x)).map(x=>P[x.p]?.n||'Texto do líder'),'Parâmetro para aprovar','par','eye');
 add(avPend().map(x=>esc(x.t)),'Aviso para aprovar','avisos','bell');
 if(!U.sb)add(sugAb().map(x=>P[x.by]?.n||x.by),'Sugestão para responder','sug','sug');
 add(oriPend().map(m=>M[m].n),'Orientação para aprovar','ori','book');
 add(PEOPLE.filter(p=>resp(p)==='geral'&&due(p)).map(p=>P[p].n),'Convite para enviar','termos','add');return l}
const waitN=()=>waiting().reduce((a,x)=>a+x.n,0);
const waitBox=()=>{const l=waiting(),n=waitN();return n?`<div class="wait"><h2>Esperando você <u>${n}</u></h2>${l.map(x=>`<button class="${x.red?'red':''}" data-a="${x.v[0]==='#'?'goto':'tab'}" data-v="${x.v}">${svg(x.ic==='sug'?I_IDEA:I[x.ic],24)}<span><b>${x.t}</b>${x.s}</span><u>${x.n}</u></button>`).join('')}</div>`:`<div class="wait ok"><h2>${svg(I.ok,24)}Tudo em dia</h2><p class="note" style="margin:0">Nada esperando a sua decisão.</p></div>`};
const verBox=()=>S.pub?`<div class="min"><h3>Versão ${S.ver.n} em vigor</h3>${verTag()}<ol class="tl">${S.ver.log.slice(0,4).map(x=>`<li><b>Versão ${x.n}, ${dm(x.d)}</b><p class="tx">${esc(x.t)}</p></li>`).join('')}</ol></div>`:'';
const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function found(){const l=PEOPLE.filter(p=>plain(P[p].n).includes(plain(U.find.trim()))).sort((a,b)=>a.localeCompare(b,'pt')),n=U.find.trim()?12:3;
 return l.slice(0,n).map(p=>it(P[p].n,sm(P[p].m.map(m=>M[m].n).join(', ')),btn('fo','Ficha',p,'b2'),'',pic(p))).join('')+(l.length>n?`<li class="note">Mais ${l.length-n}. Busque pelo nome.</li>`:l.length?'':'<li class="note">Ninguém com esse nome.</li>')}
const oriCard=()=>`<div class="quick">${[['cal','Cultos','cal',0],['par','Parâmetros','par',parPend().length+rmPend().length],['niver','Aniversários','cake',0],['oc','Intercorrências','eye',ocNew()],['avisos','Avisos','bell',avPend().length],['ori','Orientações','book',oriPend().length]].map(([v,t,ic,n])=>`<button data-a="tab" data-v="${v}">${svg({par:I_PAR,cake:I_CAKE}[ic]||I[ic],26)}<span>${t}</span>${v==='oc'&&n?`<small>${pl(n,'nova','novas')}</small>`:v==='par'&&n?`<small>${n} para aprovar</small>`:''}</button>`).join('')}</div>`;
const todo=()=>mvPend().length+PEOPLE.filter(p=>S.bl[p]?.nova).length+S.news.filter(x=>x.st==='pend').length+PEOPLE.filter(p=>resp(p)==='geral'&&due(p)||S.claim[p]&&!signed(p)).length;
// Anotações e prints do líder geral sobre um cadastro: nem o líder nem o voluntário veem
const gnote=(x,i)=>U.sb?'':`<div class="gnote"><h3>Suas anotações</h3><p class="note" style="margin:0">Só o líder geral vê esta parte. Ela continua guardada na ficha depois da decisão.</p><label class="sel" for="gobs"><span>Observações</span><textarea id="gobs" maxlength="600" placeholder="Ex.: alinhado com o pastor no domingo.">${esc(x.gobs||'')}</textarea></label><div class="shots">${(x.gpr||[]).map((g,k)=>`<figure><img src="${g}" alt="Print ${k+1}"><button data-a="gprdel" data-v="${i}|${k}" aria-label="Remover print ${k+1}">Remover</button></figure>`).join('')}</div><label class="b2 file" for="gprint">Anexar print de conversa<input type="file" id="gprint" accept="image/*"></label></div>`;
const sugDe=p=>S.sug.filter(x=>x.by===p).sort((a,b)=>b.id-a.id),sugNovas=p=>sugDe(p).filter(x=>x.st==='ok'&&!x.vi),sugAb=()=>S.sug.filter(x=>x.st==='open').sort((a,b)=>a.id-b.id);
const sugItem=x=>`<article class="min av"><p class="note" style="margin:0">Enviada em ${dy(x.d)}</p><p class="tx">${esc(x.t)}</p>${x.st==='ok'?`<div class="presb"><b>Resposta do líder geral, ${dm(x.rd)}</b><p class="tx" style="margin:0">${esc(x.re)}</p></div>`:sm('Esperando a resposta do líder geral','tag')+btn('sugdel','Cancelar esta sugestão',x.id,'b2 wide')}</article>`;
const sugVol=p=>btn('tab','Voltar',U.sgl?'lider':'perfil','b2')+top('Sugerir melhoria','Tem uma ideia para o aplicativo ficar melhor? Ela vai direto ao líder geral. Só você e o líder geral veem a sugestão e a resposta.')+
 `<div class="min"><label class="sel" for="sgt"><span>A sua sugestão</span><textarea id="sgt" data-w="t" maxlength="500" placeholder="Ex.: mostrar o horário do culto em letras maiores.">${esc(U.nw?.sg?U.nw.t:'')}</textarea></label>${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}${btn('sugsend','Enviar sugestão',p,'b1 wide')}</div><p class="note">Esta parte é só sobre o aplicativo. Para algo que aconteceu no servir, use "Relatar uma situação".</p>`+(l=>l.length?`<h3>${U.eu?'Sugestões de '+P[p].n.split(' ')[0]:'As suas sugestões'}</h3>`+l.map(sugItem).join(''):'')(sugDe(p));
const sugBtn=(p,ld)=>`<button class="opt mi" data-a="sugir" data-v="${ld?'l':''}">${svg(I_IDEA,30)}<span><b>Sugerir melhoria do aplicativo</b>${sugNovas(p).length?'O líder geral respondeu':'A sua ideia vai direto ao líder geral'}</span>${sugNovas(p).length?`<u>${sugNovas(p).length}</u>`:''}</button>`;
const sugStrip=p=>sugNovas(p).length?`<button class="opt soon" data-a="sugir" data-v="">${svg(I_IDEA,30)}<span><b>O líder geral respondeu à ${U.eu?'sugestão de '+P[p].n.split(' ')[0]:'sua sugestão'}</b>Toque para ler</span></button>`:'';
const sugGeral=()=>{const a=sugAb(),r=S.sug.filter(x=>x.st==='ok').sort((x,y)=>y.id-x.id),q=x=>P[x.by]?.n||x.by;
 return btn('tab','Voltar às pessoas','termos','b2')+top('Sugestões do aplicativo',a.length?pl(a.length,'sugestão espera','sugestões esperam')+' a sua resposta. A resposta chega só para quem sugeriu.':'Nenhuma sugestão esperando a sua resposta.')+
 a.map(x=>`<article class="min av"><h3>${q(x)}</h3><p class="note" style="margin:0">${dy(x.d)}, ${P[x.by]?.m.map(m=>M[m].n).join(', ')||''}</p><p class="tx">${esc(x.t)}</p>${U.nw?.sr==x.id?`<label class="sel" for="sgr"><span>A sua resposta</span><textarea id="sgr" data-w="t" maxlength="500" placeholder="Ex.: gostei da ideia, mas agora não é o momento.">${esc(U.nw.t)}</textarea></label>${U.err?`<div class="alert" role="alert">${U.err}</div>`:''}<div class="acts two">${btn('avcancel','Cancelar','','b2')}${btn('sugok','Enviar resposta',x.id)}</div>`:btn('sugre','Responder',x.id,'b1 wide')}</article>`).join('')+
 (r.length?`<h3>Já respondidas (${r.length})</h3>`+r.map(x=>`<article class="min av"><h3>${q(x)}</h3><p class="note" style="margin:0">${dy(x.d)}</p><p class="tx">${esc(x.t)}</p><div class="presb"><b>A sua resposta, ${dm(x.rd)}</b><p class="tx" style="margin:0">${esc(x.re)}</p>${sm(x.vi?'Já foi lida':'Ainda não foi lida',x.vi?'good':'')}</div></article>`).join(''):'')};
const subBtn=()=>U.sb?'':`<button class="opt mi" data-a="tab" data-v="sub">${svg(I.swap,30)}<span><b>Meu substituto</b>${subSt()}</span></button>`;
const geral=()=>(U.sb?`<p class="tip">Você está no lugar do líder geral até ${dm(S.sub.ate)}. O que decidir fica registrado para ele.</p>`:'')+geral0();
function geral0(){
 const inf=act().filter(p=>S.sent[p]).length;
 if(U.gm&&U.tg==='mes'&&S.a)return gMin(U.gm);
 if(U.tg==='ori')return oriGeral();
 if(U.tg==='avisos')return avGeral();
 if(U.tg==='oc')return ocGeral();
 if(U.tg==='par')return parView('geral');
 if(U.tg==='cal')return calView();
 if(U.tg==='sub'&&!U.sb)return subView();
 if(U.tg==='sug'&&!U.sb)return sugGeral();
 if(U.tg==='niver')return btn('tab','Voltar ao mês','mes','b2')+top('Aniversários','Escolha o ministério e abra o quadro pronto.')+selMin()+bdRows([U.m],U.m);
 if(U.tg==='termos'&&U.fo&&P[U.fo])return obreiro(U.fo,'geral');
 if(U.tg==='termos'){const no=PEOPLE.filter(p=>!signed(p)).sort((a,b)=>!!S.claim[b]-!!S.claim[a]),nf=PEOPLE.filter(p=>!S.acc[p]&&proprio(p)),nw=S.news.filter(x=>x.st==='pend'),rc=PEOPLE.filter(p=>S.rec[p]&&resp(p)==='geral');
  return top('Pessoas',todo()?pl(todo(),'item espera','itens esperam')+' a sua decisão.':'Nada esperando a sua decisão.')+subBtn()+(U.sb?'':`<button class="opt mi" data-a="tab" data-v="sug">${svg(I_IDEA,30)}<span><b>Sugestões do aplicativo</b>${sugAb().length?pl(sugAb().length,'espera','esperam')+' a sua resposta':'Ideias dos voluntários e líderes'}</span>${sugAb().length?`<u>${sugAb().length}</u>`:''}</button>`)+
  `<div><h3>Indicados pelos líderes, para analisar (${nw.length})</h3><ul class="list">${nw.map(x=>{const i=S.news.indexOf(x);return it(x.nome,sm('Indicado por '+M[x.by].l+', '+M[x.by].n)+sm('Não pode servir até a sua aprovação','tag'),U.card===i?'':btn('card','Ver ficha',i),'',face(x.foto,x.nome,x.sexo))+(U.card===i?`<li class="min">${ficha(x)}${gnote(x,i)}<div class="acts two">${btn('nno','Não aprovar',i,'b2')}${btn('nok','Aprovar',i)}</div>${btn('card','Fechar ficha',i,'b2 wide')}</li>`:'')}).join('')||it('Nenhum cadastro novo','','','no')}</ul></div>`+
  (l=>l.length?`<div><h3>Entradas e saídas para aprovar (${l.length})</h3><ul class="list">${l.map(x=>it(P[x.p].n,sm(mvTxt(x),'tag')+sm(M[x.by].l+(x.x?': '+esc(x.x):'')),`<div class="acts">${btn('mvok','Aprovar',x.id)}${btn('mvno','Não aprovar',x.id,'b2')}</div>`,'',pic(x.p))).join('')}</ul></div>`:'')(mvPend())+
  (l=>l.length?`<div><h3>Fora da escala por falta de foto legível (${l.length})</h3><ul class="list">${l.map(p=>it(P[p].n,sm(S.bl[p].nova?'Mandou outra foto para conferir':'Esperando a foto nova. Bloqueio '+quem(S.bl[p].by),S.bl[p].nova?'good':'why'),btn('fo','Ver ficha',p,S.bl[p].nova?'b1':'b2'),'',pic(p))).join('')}</ul></div>`:'')(PEOPLE.filter(p=>S.bl[p]))+
  `<div><h3>Obreiros (${PEOPLE.length})</h3><label class="sel" for="find" style="margin-top:8px">Buscar pelo nome para abrir a ficha e o histórico<input type="search" id="find" value="${esc(U.find)}" autocomplete="off"></label><ul class="list" id="found">${found()}</ul></div>`+
  (l=>l.length?`<div><h3>Cadastros já decididos (${l.length})</h3><ul class="list">${l.map(x=>{const i=S.news.indexOf(x);return it(x.nome,sm(x.st==='nao'?'Não aprovado':'Aprovado',x.st==='nao'?'why':'good')+(x.gpr?.length&&!U.sb?sm(pl(x.gpr.length,'print guardado','prints guardados')):''),U.card===i?'':btn('card','Ver ficha',i,'b2'),'',face(x.foto,x.nome,x.sexo))+(U.card===i?`<li class="min">${ficha(x)}${gnote(x,i)}${btn('card','Fechar ficha',i,'b2 wide')}</li>`:'')}).join('')}</ul></div>`:'')(S.news.filter(x=>['ok','nao'].includes(x.st)))+
  (l=>l.length?`<div><h3>Falta autorizar o uso dos dados (${l.length})</h3><p class="note">O aplicativo pede na próxima entrada: ${l.map(p=>P[p].n+(auPais(p)?' (pelos pais)':'')).join(', ')}.</p></div>`:'')(PEOPLE.filter(p=>S.acc[p]&&!auOk(p)))+
   (rc.length?`<div><h3>Pedidos de novo convite</h3><ul class="list">${rc.map(p=>invItem(p,'geral')).join('')}</ul></div>`:'')+
  `<div><h3>Fora da escala por falta do termo (${no.length})</h3><p class="note">Quem já consta como assinado na relação do voluntariado segue direto. Estes já podem informar os dias, mas só entram na escala com a sua confirmação.</p><ul class="list">${no.map(p=>it(P[p].n,sm(P[p].m.map(m=>M[m].n).join(', '))+(S.claim[p]?sm('Mandou o print da assinatura','good'):sm('Ainda não assinou','why')),S.claim[p]?btn('proof',U.doc==='!'+p?'Fechar':'Conferir print',p):btn('term','Confirmar',p,'b2'),'',pic(p))+(S.claim[p]&&U.doc==='!'+p?`<li class="min">${S.claim[p]==='ex'?final():`<img class="shot" src="${S.claim[p]}" alt="Print enviado por ${P[p].n}">`}${btn('term','Confirmar o termo',p,'b1 wide')}</li>`:'')).join('')||it('Todos assinaram','','','no')}</ul></div>
  <div><h3>Ainda não entraram no aplicativo (${nf.length})</h3><p class="note">Cada pessoa recebe um convite só, de um único líder. O aplicativo sugere quem envia e você pode mudar.</p><ul class="list">${nf.map(p=>invItem(p,'geral')).join('')||it('Todos já entraram','','','no')}</ul></div>`}
 if(U.tg==='lembretes')return lembGeral(inf);
 if(U.tg==='atencao')return top('Quem precisa de atenção','O aplicativo mostra o que aconteceu. A conversa e a decisão são suas.')+
  (S.pub?`<div><h3>Trocas em ${NM}</h3><ul class="list">${S.sw.map(x=>it(P[x.p].n+' com '+P[x.q].n,sm(M[x.m].n+', '+low(x.d))+sm({pend:'Esperando o líder',sim:'Aprovada pelo líder',nao:'Não aprovada'}[x.st]))).join('')||it('Nenhuma troca pedida','','','no')}</ul></div>`:'')+
  (S.al.length?`<div><h3>Combinado entre líderes</h3><ul class="list">${S.al.map(x=>it(alTxt(x),sm('Pedido de '+M[x.m].l+' a '+M[x.k].l+', '+M[x.k].n)+sm(x.st==='sim'?'Liberado. '+(P[x.s]?.n||'')+' ficou no lugar':x.st==='nao'?'Não liberado':'Esperando resposta',x.st==='sim'?'good':x.st==='nao'?'why':'tag'))).join('')}</ul></div>`:'')+
  (z=>z.length?`<div><h3>Líderes sem retorno em 2 dias (${z.length})</h3><ul class="list">${z.map(x=>it(M[x.m].l,sm(M[x.m].n+': '+esc(x.t))+sm('Prazo terminou em '+dm(limit(x)),'why'),btn('tab','Abrir','oc','b2'))).join('')}</ul></div>`:'')(oc(isLate))+
  `<div><h3>Não informaram a disponibilidade (${act().length-inf})</h3><p class="note">${act().filter(p=>!S.sent[p]).map(p=>P[p].n).join(', ')}</p></div>
  <div><h3>Fora das escalas</h3><ul class="list">${Object.keys(P).filter(p=>!ok(p)).map(p=>it(P[p].n,sm({pausa:'Não vai servir no momento',inter:'Serve só na intercessão',louvor:'Serve só no Louvor'}[P[p].x]))).join('')}</ul></div>`;
 if(S.ph===0)return waitBox()+confPainel()+(S.sub&&!U.sb&&subOn(S.sub.p)?`<p class="tip">${P[S.sub.p].n} também aprova no seu lugar até ${dm(S.sub.ate)}.</p>`:'')+oriCard()+top(maiu(NM)+' de '+ANO,today()<PZ.ab?'A disponibilidade abre em '+dm(PZ.ab)+' e fecha em '+dm(PZ.ul)+'.':'A disponibilidade fecha em '+dm(PZ.ul)+'.')+
  `<div class="nums"><p><b>${inf}</b>já informaram</p><p><b>${act().length-inf}</b>ainda não informaram</p><p><b>${D.length}</b>${D.length===1?'culto':'cultos'} no mês</p></div><div><h3>Quem já informou, por ministério</h3><div class="load">${MS.map(m=>{const t=pool(m).length,n=pool(m).filter(p=>S.sent[p]).length;return `<div style="grid-template-columns:minmax(0,8.6em) 1fr 3.6em"><span>${M[m].n}</span><div class="bar plain ${n===t?'full':''}"><i style="width:${n/t*100}%"></i></div><b>${n}/${t}</b></div>`}).join('')}</div></div>`;
 if(U.tg==='carga'){const l=act().filter(p=>P[p].m.some(m=>!M[m].acc)).map(p=>[p,days(p).length]).sort((a,b)=>b[1]-a[1]),z=l.filter(x=>!x[1]),nz=l.filter(x=>x[1]),ov=over().length;
  const seg=`<div class="pre">${[['','Quem serve mais'],['z','Sem servir ('+idle().length+')'],['r','Resumo do mês']].map(([k,t])=>`<button data-a="cg" data-v="${k}" aria-pressed="${U.cg===k}">${t}</button>`).join('')}</div>`;
  if(U.cg==='r')return seg+resView();
  if(U.cg==='z')return seg+top('Quem está sem servir',S.ph<3?'Para aliviar quem está sobrecarregado antes de aprovar a escala.':'Quem ficou fora da escala deste mês.')+semServir();
  return seg+top(ov?pl(ov,'pessoa passa','pessoas passam')+' da metade do mês':'Ninguém passa da metade do mês',`Cultos por pessoa, de ${D.length} no mês, somando todos os ministérios. Só Abertura e Fechamento não conta. A linha branca marca a metade. Toque no nome para ver os dias.`)+
  `<div class="load">${(U.all?nz:nz.slice(0,14)).map(([p,n])=>`<button class="ln" data-a="cp" data-v="${p}" aria-expanded="${U.cp===p}"><span>${P[p].n}</span><div class="bar ${n>HALF?'over':n===HALF?'full':''}"><i style="width:${n/D.length*100}%"></i></div><b>${n}</b></button>${U.cp===p?diasDe(p):''}`).join('')}</div>`+btn('all',U.all?'Mostrar só quem mais serve':'Mostrar todos ('+nz.length+')','','b2 wide')}
 if(U.tg==='culto')return top('Escala do culto',rel()?'Escolha o dia e compartilhe a imagem com todos os ministérios.':S.live?'Você está corrigindo a escala. O compartilhamento libera na nova versão.':'O compartilhamento libera depois da sua aprovação.')+verTag()+dayGrid(x=>x===U.d,()=>rel()?'Aprovada':'A aprovar')+(rel()?`<div class="min"><h3>Escala geral de ${low(U.d)}</h3>${shareBox('c|'+U.d+'|'+hash(JSON.stringify(cultoOf(U.d))),'Escala Trigo Sul '+U.d+'-'+MM+'-'+ANO,cultoMsg(U.d),()=>paintCulto(U.d),1)}</div>`:cultoView(U.d));
 const cf=conflicts(),ex=pend(),wait=MS.filter(m=>S.st[m]==='lider'),boss=S.ph>=2;
 return waitBox()+confPainel()+(S.sub&&!U.sb&&subOn(S.sub.p)?`<p class="tip">${P[S.sub.p].n} também aprova no seu lugar até ${dm(S.sub.ate)}.</p>`:'')+oriCard()+`<div id="esc">`+top(S.live?'Corrigindo '+NM:S.pub?maiu(NM)+' divulgado':S.ph===1?'Escala de '+NM+' montada':'Escala geral de '+NM,S.live?'A versão '+S.ver.n+' continua no ar até você aprovar e divulgar a nova.':S.pub?'Voluntários e líderes consultam a escala no aplicativo durante o mês todo.':S.ph===1?'O aplicativo montou no fim do prazo. Quando todos os líderes aprovarem, ela chega para você.':'Todos os líderes aprovaram. Agora você aprova um ministério por vez.')+`</div>`+verBox()+
 `<div class="nums"><p><b>${cf.length}</b>${cf.length===1?'conflito':'conflitos'} entre escalas</p><p><b>${ex.length}</b>${ex.length===1?'exceção':'exceções'} para decidir</p>${S.ph===1?`<p><b>${MS.length-wait.length}</b>de ${MS.length} líderes aprovaram</p>`:`<p><b>${S.sw.filter(x=>x.st==='pend').length}</b>trocas esperando o líder</p>`}</div>`+
 (S.ph>=2?sugBox(probs(),true):sugBox([],true).replace('Sem conflitos nem exceções.',cf.length||ex.length?'Os líderes já receberam as sugestões de ajuste.':'Sem conflitos nem exceções.'))+
 `<div id="gmins"><h3>Ministérios${gOpen()?` (${MS.length-gLeft().length} de ${MS.length} aprovados)`:''}</h3><p class="note">Toque em um ministério para ver o resumo do mês${gOpen()?' e aprovar':''}.</p><div class="mins">${[...MS].sort((a,b)=>gok(a)-gok(b)||(S.st[b]==='lider')-(S.st[a]==='lider')).map(m=>{const n=S.ph>=2?probs(m).length:0;return `<button class="opt mi ${gok(m)?'okm':''}" data-a="gm" data-v="${m}">${svg(gok(m)?I.ok:I.list,26)}<span><b>${M[m].n}</b>${S.ph===1?S.st[m]==='lider'?'Esperando '+M[m].l:'Aprovada por '+M[m].l:gok(m)?S.pub&&!S.live?'Divulgada':'Aprovada por você':n?pl(n,'ajuste para fazer','ajustes para fazer'):'Sem conflitos. Toque para ver e aprovar'}</span></button>`}).join('')}</div></div>`+
 (gOpen()?`<div id="gpub">${gLeft().length?`<p class="tip">A escala só é divulgada quando todos estiverem aprovados. ${gLeft().length>1?'Faltam':'Falta'} ${gLeft().length}.</p>`:btn('pub',S.live?'Divulgar a nova versão':'Divulgar a escala de '+NM,'','b1 wide')}</div>`:'')}

const TABS=()=>({vol:U.nv||fora(U.v)||!auOk(U.v)||!S.photo[U.v]||!S.tk[U.v]?null:['tv',S.pub?[['minhas','Escalas','cal'],['ministerio','Equipe','team'],['avisos','Avisos','bell',avNew(U.v).length],['ori','Orientações','book'],['perfil','Perfil','user']]:[['minhas','Meus dias','cal'],['avisos','Avisos','bell',avNew(U.v).length],['ori','Orientações','book'],['perfil','Perfil','user']]],
 lider:['tl',[['escala',S.ph?'Escala':'Dias','cal',ocOpen(ocTeam(U.m))+alPend(U.m).length],...(S.pub?[['trocas','Trocas','swap',S.sw.filter(x=>x.m===U.m&&x.st==='pend').length]]:[]),['novo','Equipe','team',PEOPLE.filter(p=>E.lm.includes(resp(p))&&due(p)).length],['avisos','Avisos','bell',S.avs.filter(x=>x.by===U.m&&x.st==='nao').length],['ori','Orientações','book']]],
 geral:['tg',[['mes','Mês','cal',waitN()],...(S.ph?[['carga','Carga','bars'],['culto','Culto','list']]:[['lembretes','Lembretes','bell']]),['termos','Pessoas','team',todo()],['atencao','Atenção','eye']]]})[U.role];
function as(role,v){U.role=role;U.tg='mes';U.nv=false;U.f=null;U.err='';U.eu=U.sb=null;if(v&&acomp(v)){U.eu=v;U.v=filhos(v)[0]}else if(v)U.v=v;U.tv='minhas';U.gate='login';U.tl='escala';U.pick=U.req=U.doc=U.card=U.inv=U.ed=U.nw=U.fo=null}
function say(t,u){$('toast').innerHTML='<span></span>'+(u?'<button data-a="undo">Desfazer</button>':'');$('toast').firstChild.textContent=t;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,6000)}
const ACT={
 calnew(){U.nw={cal:1,d:'',n:'',t:'à noite',h:'',q:{}};U.err=''},calo(d){const x=mkD(d);U.nw={cal:1,d0:d,d:MES+d,n:x.sp,t:x.turn,h:S.cal.x[d]?.h||'',q:{...S.cal.q[d]}};U.err=''},
 calq(v){const[m,k]=v.split('|'),f=U.nw,d=f.d?.slice(0,8)===MES?f.d.slice(8):'07',n=calN(m,d,f)+k*(M[m].pair?2:1);f.q[m]=Math.max(0,Math.min(M[m].pair?2:15,n))},
 calsave(){const f=U.nw,d=f.d.slice(8),n=f.n.replace(/[^\p{L}\p{M}\d .-]/gu,'').trim(),nv=!f.d0;if(f.d.slice(0,8)!==MES){U.err='Escolha uma data de '+NM+' de '+ANO;return}
  if(nv&&calDias().includes(d)){U.err='Já existe um culto '+on(d)+'. Toque em Alterar nele.';return}if(nv&&!n){U.err='Escreva o nome do culto';return}
  if(S.a&&MES+d<=today()){U.err='Essa data já passou. Hoje é '+dm(today())+'.';return}
  const reg=REG.includes(d),q=Object.fromEntries(Object.entries(f.q).filter(([m,k])=>k!==slots0(m,d).length)),std=mkD(d).thu?'à noite':'pela manhã';
  calMuda(()=>{if(!reg||n||f.h||f.t!==std)S.cal.x[d]={n,...(!reg||f.t!==std?{t:f.t}:{}),...(f.h?{h:f.h}:{})};else delete S.cal.x[d];if(Object.keys(q).length)S.cal.q[d]=q;else delete S.cal.q[d]});
  if(nv)aviso('Culto novo: '+n,dd(d).full+', '+f.t+'.','c'+d,MES+d);U.nw=null;U.err='';say((nv?'Culto acrescentado. ':'Culto alterado. ')+(S.a?calFim():'A montagem já vai seguir.'),1);return nv?2:0},
 caloff(d){calMuda(()=>{S.cal.off[d]=1});aviso('Culto cancelado',dd(d).full+'. Não haverá culto neste dia.','c'+d,MES+d);U.nw=null;say('Culto de '+low(d)+' cancelado. '+(S.a?calFim():'A equipe recebe o aviso.'),1)},
 calon(d){calMuda(()=>{delete S.cal.off[d]});aviso('','','c'+d);say('Culto de '+low(d)+' reativado. '+(S.a?calFim():''),1)},
 caldel(d){calMuda(()=>{delete S.cal.x[d];delete S.cal.q[d];for(const k in S.cf)if(k.endsWith('|'+d))delete S.cf[k]});aviso('','','c'+d);U.nw=null;say('Culto retirado. '+(S.a?calFim():''),1)},
 nd(v){const[d,y]=v.split('|'),p=U.v;for(const m of P[p].m)for(const a of[S.av[p][m],U.dav?.[p]?.av[m]])if(a){const i=a.indexOf(d);if(y&&i<0){a.push(d);a.sort()}else if(!y&&i>=0)a.splice(i,1)}S.cf[p+'|'+d]=1;if(S.ph)S.sent[p]=true;if(!y&&S.ph===1)for(const m of P[p].m)if(team(m,d).includes(p))S.st[m]='lider';say(y?'Anotado: pode servir '+on(d):'Anotado: não pode servir '+on(d))},
 lemnew(){U.nw={lem:1,t:'',to:'all',d:plus(today(),1),h:'18:00'};U.err=''},lemedit(i){U.nw={lem:1,...S.lems.find(x=>x.id==i)};U.err=''},
 lemsave(){const f=U.nw,t=f.t.trim();if(!t||!f.d||!f.h||f.d<today()){U.err=!t?'Escreva o que lembrar':!f.d||!f.h?'Escolha o dia e a hora':'Escolha um dia a partir de hoje';return}const x={id:f.id||nid(),t,to:f.to,d:f.d,h:f.h,on:f.id?f.on:1};S.lems=[...S.lems.filter(y=>y.id!==x.id),x];rdZera('l'+x.id);U.nw=null;U.err='';say('Lembrete salvo. '+pl(recebem(x.to),'pessoa recebe','pessoas recebem')+' em '+dm(x.d)+', às '+hz(x.h),1);return 2},
 lemon(i){const x=S.lems.find(x=>x.id==i);x.on=x.on?0:1},lemdel(i){rdZera('l'+i);S.lems=S.lems.filter(x=>x.id!=i);say('Lembrete apagado',1)},
 lem(k){S.lem[k]=S.lem[k]?0:1},mute(p){if(!S.mute[p]&&falta(p).length){say('Confirme a leitura antes de desligar');return}S.mute[p]=S.mute[p]?0:1},leu(v){const[p,k]=v.split('|');(S.rd[p]??={})[k]=today();say('Leitura confirmada')},
 subnew(){U.nw={sub:1,p:'',de:today(),ate:plus(today(),7)};U.err=''},subsave(){const f=U.nw;if(!f.p||!f.de||!f.ate||f.ate<f.de||f.ate<today()){U.err=!f.p?'Escolha a pessoa':'Confira as datas';return}S.sub={p:f.p,de:f.de,ate:f.ate};U.nw=null;U.err='';say(P[f.p].n+' aprova no seu lugar de '+dm(f.de)+' a '+dm(f.ate)+'.',1);return 2},subend(){S.sub=null;say('Substituição encerrada',1)},
 ag(v){U.ag=!!v},async agenda(p){const t=ics(p),f='Escala Trigo Sul '+p+' '+MM+'-'+ANO+'.ics';if(!DL){say('Aqui não dá para salvar o arquivo. Use os botões da Agenda do Google.');return}try{await DL.save({filename:f,data:new Blob([t],{type:'text/calendar'})});say('Arquivo salvo. Abra e confirme na agenda.')}catch{say('O arquivo não foi salvo. Use os botões da Agenda do Google.')}},
 auimg(){U.img=U.img===false},auok(p){if(auPais(p)&&!U.eu)return;const t=today();S.au[p]={d:dm(t)+'/'+t.slice(0,4),by:U.eu||p,img:U.img!==false?1:0};U.img=true;say('Autorização registrada');return 2},auv(){U.auv=!U.auv},aufoto(p){S.au[p]={...S.au[p],img:imgOk(p)?0:1}},
 proof(p){U.doc=U.doc==='!'+p?null:'!'+p},
 fam(p){const me=U.eu||U.v;U.eu=p===me?null:me;U.v=p;U.tv='minhas';U.gate='login';U.req=U.doc=U.nw=U.om=null;U.err='';if(p!==me&&!filhos(me).includes(p)){U.v=me;U.eu=null}return 2},
 fnew(){U.f=Object.fromEntries('nome nasc sexo civil whats email foto pai mae resp respw tempo batizado freq vida celula lcel serviu dias fam obs'.split(' ').map(k=>[k,'']));U.f.mins=[];U.fs=0;U.err='';return 2},
chip(v){const[k,x]=v.split('|');U.f[k]=U.f[k]===x?'':x;U.err=''},
 fmin(m){const a=U.f.mins,i=a.indexOf(m);i<0?a.push(m):a.splice(i,1);U.err=''},
 fback(){U.err='';if(U.fs)U.fs--;else U.f=null;return 2},
 fnext(){U.err=check(U.fs);if(U.err)return;if(U.fs<3){U.fs++;return 2}
  // só letras no nome, porque ele aparece em todas as telas
  S.news.push({id:nid(),...U.f,nome:U.f.nome.replace(/[^\p{L}\p{M} .-]/gu,'').replace(/\s+/g,' ').trim(),by:U.m,st:'pend'});U.f=null;U.fs=0;U.te='cad';say('Indicação enviada ao líder geral');return 2},
 om(m){U.om=m||null;return 2},
 oriedit(m){U.ed=S.orp[m]&&U.role==='lider'?S.orp[m].t:S.ori[m]},oricancel(){U.ed=null},
 orisave(m){const t=U.ed.split('\n').map(x=>x.trim()).filter(Boolean).join('\n');if(!t){say('Escreva pelo menos uma orientação');return}
  if(U.role==='geral'){S.ori[m]=t;U.ed=null;say('Orientações de '+M[m].n+' atualizadas')}
  else if(t===S.ori[m]){say('O texto está igual ao atual')}else{S.orp[m]={st:'pend',t};U.ed=null;say('Alteração enviada ao líder geral')}return 2},
 oriok(m){S.ori[m]=S.orp[m].t;delete S.orp[m];say('Aprovado. A equipe de '+M[m].n+' já vê a nova versão.',1)},
 orino(m){S.orp[m].st='nao';say('Devolvido para '+M[m].l+' ajustar',1)},
 ocnew(m){U.nw={m,t:'',x:''};U.err='';return 2},ocsol(i){U.nw={sid:+i,dest:'a',sol:''};U.err=''},
 ocjus(i){const x=S.oc.find(x=>x.id==i);U.nw={jid:+i,js:x.js||'',pz:x.pz&&x.pz>today()?x.pz:''};U.err=''},
 ocjust(i){const f=U.nw,x=S.oc.find(x=>x.id==i),js=f.js.trim();if(!js||!f.pz||f.pz<=today()){U.err=!js?'Escreva a justificativa':!f.pz?'Escolha a nova data':'Escolha uma data futura. Hoje é '+dm(today())+'.';return}
  x.jl=isLate(x)?1:0;x.js=js;x.pz=f.pz;S.ocs=S.ocs.filter(y=>y!==x.id);U.nw=null;U.err='';say('Nova data e justificativa enviadas',1)},
 ocdest(v){U.nw.dest=v;U.err=''},
 ocdir(i){const x=S.oc.find(x=>x.id==i),t=U.nw.sol.trim();if(!t){U.err='Escreva a orientação para o líder';return}x.dir=t;U.nw=null;U.err='';say('Orientação enviada só para '+M[x.m].l,1)},
 ocsend(){const f=U.nw,ld=U.role==='lider',t=f.t.trim(),x=f.x.trim();if(!t||!x){U.err=t?'Conte o que aconteceu':'Escreva o assunto';return}
  const m=ld?U.m:f.m,by=ld?E.eu:U.v,boss=ld||ehLd(by,m);
  S.oc.push({id:nid(),by,m,d:today(),t,x,st:'open',boss:boss?1:0,lead:ld?1:0,...(!ld&&U.eu?{via:U.eu}:{})});U.nw=null;U.err='';say(boss?'Enviado ao líder geral':'Enviado para '+M[m].l+' e para o líder geral');return 2},
 ocdone(i){const x=S.oc.find(x=>x.id==i),g=U.role==='geral',sol=(U.nw?.sid==i?U.nw.sol:'').trim();if(!g&&!sol){U.err='Escreva qual solução foi dada para finalizar';return}
  Object.assign(x,{st:'ok',sol,who:g?gnome():P[E.eu].n});U.nw=null;U.err='';say('Marcado como resolvido',1)},
 avnew(v){U.nw={to:v,t:'',x:'',ate:''};U.err='';return 2},avedit(i){const x=S.avs.find(x=>x.id==i);U.nw={...x};U.err='';return 2},avcancel(){U.nw=null;U.err=''},
 avsave(){const f=U.nw,boss=U.role==='geral',t=f.t.trim(),x=f.x.trim();if(!t||!x){U.err=t?'Escreva o aviso':'Escreva o título';return}
  if(f.ate&&f.ate<today()){U.err='Essa data já passou. Hoje é '+dm(today())+'.';return}
  const o=S.avs.find(y=>y.id===f.id),n={id:o?o.id:nid(),to:f.to,ate:f.ate||'',...(f.rs?{rs:f.rs}:{}),by:boss?'geral':U.m,st:boss?'ok':'pend',dt:dm(today()),t,x};
  if(o){delete o.rs;Object.assign(o,n)}else S.avs.push(n);U.nw=null;U.err='';say(boss?'Aviso publicado para '+(n.to==='all'?'todos os voluntários':n.to==='li'?'os líderes':'a equipe de '+M[n.to].n):'Aviso enviado ao líder geral');return 2},
 sugir(v){if(v){as('vol',E.eu)}U.sgl=!!v;U.tv='sug';U.nw={sg:1,t:''};U.err='';for(const x of sugNovas(U.v))x.vi=1;return 2},
 sugsend(p){const t=(U.nw?.t||'').trim();if(t.length<5){U.err='Escreva a sua sugestão';return}if(sugDe(p).filter(x=>x.st==='open').length>=10){U.err='Você já tem 10 sugestões esperando resposta. Aguarde o líder geral.';return}S.sug.push({id:nid(),by:p,d:today(),t,st:'open'});U.nw={sg:1,t:''};U.err='';say('Sugestão enviada ao líder geral');return 2},
 sugdel(i){S.sug=S.sug.filter(x=>x.id!=i);say('Sugestão cancelada')},
 sugre(i){U.nw={sr:i,t:''};U.err=''},
 sugok(i){const t=(U.nw?.t||'').trim(),x=S.sug.find(x=>x.id==i);if(!t){U.err='Escreva a resposta';return}Object.assign(x,{st:'ok',re:t,rd:today()});U.nw=null;U.err='';say('Resposta enviada só para '+P[x.by].n.split(' ')[0],1);return 2},
 async simr(r){if(r==='tr'&&!U.q){say('Escolha com quem você combinou');return}if(r==='pede'&&E.sim&&E.mes.slice(0,8)!==E.sim.d.slice(0,8))await ACT.mes(E.sim.d.slice(0,8)+'01');if(!E.sim)return;if(r==='pede')U.q=U.d2='';simPoe(r==='nao'?'':r);draw();say(r==='vou'?'Presença confirmada. Obrigado por avisar':r==='tr'?'Simulação: nenhum pedido foi enviado':'');if(r!=='vou'&&r!=='tr')$('toast').hidden=true},
 async simfim(){try{await q(db.rpc('sim_fim'));await pull(1)}catch(e){say(msg(e))}draw(1)},
 cham(k){U.ch=k||null},cobrar(m){as('lider',E.eu);U.m=m;return 2},
 conf(k){S.conf[k]={r:'vou',d:today()};say('Presença confirmada. Obrigado por avisar')},
 pres(v){const[i,r]=v.split('|'),p=U.v,k=i+'|'+p;if(S.pres[k]?.r===r)return;S.pres[k]={r,d:today()};say(r==='li'?'Leitura confirmada':r==='vou'?'Presença confirmada':'Resposta enviada: não vai')},presv(k){U.pv=U.pv===k?null:k},
 avok(i){const x=S.avs.find(x=>x.id==i);x.st='ok';say(x.to==='all'?'Aprovado. Todos os voluntários já veem o aviso.':'Aprovado. A equipe de '+M[x.to].n+' já vê o aviso.',1)},
 avno(i){const x=S.avs.find(x=>x.id==i);x.st='nao';say('Devolvido para '+M[x.by].l+' ajustar',1)},
 avdel(i){const x=S.avs.find(x=>x.id==i);S.avs=S.avs.filter(y=>y!==x);say(x.st==='ok'?'Aviso retirado':'Aviso excluído',1)},
 fo(p){U.fo=p||null;U.nw=U.doc=null;U.err='';return 2},tm(){U.tm=!U.tm},cg(v){U.cg=v;return 2},cp(p){U.cp=U.cp===p?null:p},lc(v){U.lc=v;U.shc=false},ge(v){U.ge=!!v;U.pick=null},gm(m){U.gm=m||null;U.ge=false;U.pick=null;if(!m)setTimeout(()=>document.querySelector('#gmins')?.scrollIntoView({block:'start'}),30);return 2},
 goto(v){if(v[0]==='#'&&U.tg!=='mes')U.tg='mes';U.gm=null;setTimeout(()=>document.querySelector(v)?.scrollIntoView({block:'start',behavior:'smooth'}),30)},
 hsnew(){U.nw={hs:1,t:'',vis:'g'};U.err=''},
 hssave(p){const f=U.nw,t=f.t.trim(),g=U.role==='geral';if(!t){U.err='Escreva a observação';return}
  hsAdd({p,m:g?(f.vis==='g'?'':f.vis):U.m,by:g?'geral':U.m,vis:g&&f.vis!=='g'?'l':'',t});U.nw=null;U.err='';say('Observação guardada no histórico',1)},
 mvout(v){const[p,m]=v.split('|');U.nw={mv:1,k:'out',p,m,d:today()>FIMM?today():FIMM,x:''};U.err=''},
 mvin(p){U.nw={mv:1,k:'in',p:p||'',m:p?MS.find(m=>!P[p].m.includes(m)&&!M[m].pair):U.m,d:today()>MES+'01'?today():MES+'01',x:''};U.err=''},
 mvsend(me){const f=U.nw;if(!f.p||!f.d){U.err=f.p?'Escolha a data':'Escolha o obreiro';return}
  if(mvPend().some(x=>x.p===f.p&&x.m===f.m)){U.err='Já existe um pedido esperando aprovação';return}
  const x={id:nid(),p:f.p,m:f.m,k:f.k,d:f.d,x:f.x.trim(),by:me==='geral'?'geral':U.m,st:'pend'};S.mv.push(x);U.nw=null;U.err='';
  if(me==='geral')ACT.mvok(x.id);else say('Enviado ao líder geral')},
 mvok(i){const x=S.mv.find(x=>x.id==i),q=((S.mem[x.p]??={})[x.m]??={});x.st='ok';if(x.k==='out')q.out=x.d;else S.mem[x.p][x.m]={in:x.d};
  hsAdd({p:x.p,m:x.m,by:x.by,k:'mv',t:(x.k==='out'?'Saída em ':'Entrada em ')+dy(x.d)+(x.x?'. '+x.x:'')});sync();if(U.fo&&!P[U.fo].m.length)U.fo=null;
  const c=S.a?conflicts().length:0;say((x.k==='out'?'Saída':'Entrada')+' registrada no histórico.'+(c?' A conferência achou '+pl(c,'conflito','conflitos')+' na escala.':''),1)},
 mvno(i){S.mv.find(x=>x.id==i).st='nao';say('Não aprovado. O líder vê a resposta.',1)},
 card(i){U.card=U.card===+i?null:+i;U.err=''},
 te(v){U.te=v;U.qd=null;U.tm=false;U.nw=null;U.err='';return 1},lq(v){U.tl='novo';U.te=v;U.qd=null;U.tm=false;return 1},quadro(p){U.qd=p&&U.qd!==p?p:null},
 parnew(){U.nw={par:1,p:'',k:'min',v:'2',d:ALL[0],q:'',m:'',x:'',ob:'',am:{},mo:false};U.err='';setTimeout(()=>$('px')?.focus({preventScroll:true}),30)},
 paropt(v){U.nw.mo=v==='1';U.err=''},param(v){const[f,p]=v.split('|');U.nw.am={...U.nw.am,[f]:p}},
 parob(i){{const x=S.par.find(x=>x.id==i);U.nw={pob:+i,t:x.ob||'',ov:x.ov==='l'?'l':''}};U.err=''},parobs(i){guardaObs(S.par.find(x=>x.id==i),U.nw.t,U.nw.ov);U.nw=null;say('Observação guardada na ficha',1)},
 paredit(i){const x=S.par.find(x=>x.id==i);U.nw={par:1,eid:x.id,x:x.x,am:{},mo:false};U.err=''},
 parsave(me){const f=U.nw,g=me==='geral',old=f.eid&&S.par.find(x=>x.id==f.eid),by=old?old.by:me;let rs=[];
  if(f.mo){if(!f.p||f.k==='sep'&&(!f.q||f.q===f.p)){U.err=f.p?'Escolha a outra pessoa':'Escolha a pessoa';return}if(f.k==='min'&&!g&&!f.m){U.err='Escolha o ministério';return}const m=f.k==='min'?f.m==='*'?P[f.p].m.includes(me)?'':me:f.m:'';if(f.k==='min'&&!m&&!seus(f.p).length){U.err='Escolha o ministério';return}if(m&&M[m].pair&&!P[f.p].c){U.err='Na '+M[m].n+' o serviço é em casal';return}rs=[{p:f.p,k:f.k,v:f.v,d:f.d,q:f.k==='sep'?f.q:'',m}]}
  else{const x=f.x.trim();if(!x){U.err='Escreva a regra';return}const o=ler(x,by,f.am);if(o.am){U.err='Escolha quem é '+esc(maiu(o.am.f));return}if(!pronto(o)){if(o.mi){U.err=o.err;return}if(g){U.err='O aplicativo ainda não entendeu. Escreva de outro jeito ou use as opções prontas.';return}rs=[{p:'',k:'txt',x}]}else rs=lidas(o).map(y=>({v:'',d:'',q:'',m:'',...y,x:old?old.x:x}))}
  if(old)S.par=S.par.filter(x=>x!==old);const no=rs.map(y=>{const x={id:nid(),by,...y,...(['nao','fora'].includes(y.k)?{mes:MES.slice(0,7)}:{}),st:'pend'};S.par.push(x);return x});U.nw=null;U.err='';
  if(!g){say(no[0].k==='txt'?'Enviado ao líder geral como texto. Ele lê e decide.':'Parâmetro enviado ao líder geral. Vale depois da aprovação.',1);return 2}
  for(const x of no){x.st='ok';guardaObs(x,f.ob,f.ov)}const r=no.map(aplica).at(-1);say((old?'Parâmetro aprovado. ':'Parâmetro salvo. ')+r,1);return 2},
 parok(i){const x=S.par.find(x=>x.id==i);x.st='ok';guardaObs(x,U.ob?.[i],U.ob?.[i+'v']);say('Parâmetro aprovado. '+aplica(x),1)},parno(i){const x=S.par.find(x=>x.id==i);x.st='nao';guardaObs(x,U.ob?.[i],U.ob?.[i+'v']);U.nw=null;say('Parâmetro não aprovado. O líder vê a resposta.',1)},
 // O líder pede a retirada; a regra continua valendo até o líder geral decidir
 pardel(i){const x=S.par.find(x=>x.id==i);if(U.role!=='geral'&&(!x.st||x.st==='ok')){if(x.by!==U.m)return;x.rm=1;delete x.rn;say('Pedido de retirada enviado ao líder geral. A regra vale até ele aprovar.',1);return}S.par=S.par.filter(y=>y!==x);say('Parâmetro retirado',1)},
 parrm(i){S.par=S.par.filter(x=>x.id!=i);say('Retirada aprovada. A regra não vale mais.',1)},parfica(i){const x=S.par.find(x=>x.id==i);delete x.rm;if(U.role==='geral')x.rn=1;say(U.role==='geral'?'A regra continua valendo. O líder vê a resposta.':'Pedido cancelado. A regra continua valendo.',1)},
 fixall(m){const boss=U.role==='geral',done=[];for(let k=0;k<40;k++){const h=probs(m).map(x=>hint(x,false,m)).find(Boolean);if(!h)break;const o=team(h.m,h.d)[h.i];done.push(P[h.q].n+(o?' no lugar de '+P[o].n:'')+' em '+h.d+'/'+MM);put(h.m,h.d,h.i,h.q);if(!boss)S.st[h.m]='lider';else if(gOpen())delete S.gok[h.m]}U.pick=null;const n=probs(m).length,t=pl(done.length,'troca feita','trocas feitas')+'. '+(n?pl(n,'ajuste ainda depende','ajustes ainda dependem')+' de decisão.':'Nenhum conflito.');say(rel()&&done.length?t+' '+bump(done.join('; ')):t,1)},
 async savimg(k){const c=CV[k];if(!c?.b){say('A imagem ainda está sendo montada');return}if(!DL){say('Toque e segure na imagem para salvar ou compartilhar');return}try{await DL.save({filename:c.f,data:c.b});say('Imagem salva. Agora abra o WhatsApp e anexe.')}catch{say('A imagem não foi salva. Toque e segure nela para salvar.')}},
 async copimg(k){const c=CV[k];if(!c?.b){say('A imagem ainda está sendo montada');return}try{await navigator.clipboard.write([new ClipboardItem({'image/png':c.b})]);say('Imagem copiada. Abra o WhatsApp Web, entre no grupo e cole com Ctrl+V.')}catch{say('Este navegador não deixou copiar. Salve a imagem e anexe na conversa.')}},
 async sharego(k){const c=CV[k];try{await navigator.share({files:[new File([c.b],c.f,{type:'image/png'})],text:c.t})}catch(e){if(e?.name!=='AbortError')say('Seu aparelho não abriu o compartilhamento. Use os botões 1 e 2.')}},
 gprdel(v){const[i,k]=v.split('|');S.news[i].gpr.splice(+k,1);say('Print removido',1)},
 nok(i){const x=S.news[i],k=x.nome.split(' ')[0],key=P[k]?x.nome+(P[x.nome]?' '+(+i+1):''):k;x.st='ok';x.key=key;S.added[key]={n:x.nome,full:x.nome,g:x.sexo,m:[...x.mins],b:x.nasc,civil:x.civil||'Solteiro(a)',w:x.whats||(minor(x)&&!paisF(x).length?x.respw:'')||'',k:minor(x)?1:0,...(minor(x)&&paisF(x).length?{pais:paisF(x)}:{})};sync();
  S.av[key]={};for(const m of x.mins)S.av[key][m]=[...(x.dias==='Quinta'?THU:x.dias==='Domingo'?SUN:ALL)];S.photo[key]=x.foto;S.term[key]=null;S.sent[key]=false;S.resp[key]=x.by;U.card=null;say(P[key].w?'Aprovado. Agora '+M[x.by].l+' envia o convite.':'Aprovado. O acesso já aparece no aplicativo de '+paisTxt(key)+'.')},
 nno(i){S.news[i].st='nao';U.card=null;say('Cadastro não aprovado. O líder vê a resposta.',1)},
 role(v){$('toast').hidden=true;U.sb=null;U.role=v;U.err='';U.pick=U.doc=U.card=U.inv=U.ed=U.nw=U.fo=null;U.tv='minhas';U.gate='login';return 1},tab(v){$('toast').hidden=true;if(v==='lider'){as('lider',E.eu);if(!E.lm.includes(U.m))U.m=E.lm[0];v='avisos'}U.doc=U.ed=U.nw=U.om=U.fo=U.qd=U.gm=U.pick=null;U.shc=U.ge=false;U.err='';U.tm=false;if(v==='novo')U.te=U.f?'cad':'eq';U[TABS()[0]]=v;if(v==='avisos'&&U.role==='vol')readAv();if(v==='oc'&&U.role==='geral'){U.fresh=S.oc.filter(x=>!S.ocs.includes(x.id)).map(x=>'o'+x.id);S.ocs=S.oc.map(x=>x.id)}return 2},
 verfo(p){if(U.role==='geral')U.tg='termos';else{U.tl='novo';U.te='eq'}U.fo=p;U.nw=U.doc=null;return 2},
 blsim(p){const by=U.role==='geral'?'geral':U.m;S.bl[p]={d:today(),by};S.pf[p]={d:today(),by};const l=MS.filter(m=>ALL.some(d=>team(m,d).includes(p)));if(S.ph===1)for(const m of l)S.st[m]='lider';
  say(P[p].n.split(' ')[0]+' fica fora da escala até ter uma foto legível.'+(l.length?' A troca sugerida já aparece em '+e2(l.map(m=>M[m].n))+'.':''),1);return 2},
 blno(p){delete S.bl[p];delete S.pf[p];say(P[p].n.split(' ')[0]+' pode entrar na escala de novo',1);return 2},
 pfoto(p){S.pf[p]={d:today(),by:U.role==='geral'?'geral':U.m};say('Pedido enviado. '+P[p].n.split(' ')[0]+' continua servindo normalmente.',1)},pfno(p){delete S.pf[p];say('Pedido cancelado',1)},
 fotook(p){if(U.ft?.p!==p)return;S.photo[p]=U.ft.j;U.ft=null;delete S.pf[p];if(S.bl[p])S.bl[p].nova=1;say(S.bl[p]?'Foto enviada para a liderança conferir':'Foto salva');return 2},fotono(){U.ft=null},shc(v){U.shc=!!v},day(v){U.d=v;U.pick=null},all(){U.all=!U.all},
 undo(){if(undo){for(const k in undo)poe(k,undo[k]===undefined?null:JSON.parse(undo[k]));undo=null;S.ph=fase();sync()}$('toast').hidden=true},
 pick(v){U.pick=v||null},req(v){U.req=v||null;U.q=U.d2=''},
 pre(v){const[m,k]=v.split('|');mexe(U.v)[m]=[...({all:ALL,thu:THU,sun:SUN})[k]]},
 av(v){const[m,d]=v.split('|'),a=mexe(U.v)[m],i=a.indexOf(d);i<0?a.push(d):a.splice(i,1);a.sort()},
 tkok(p){S.tk[p]=1;U.tv='minhas';return 2},
 doc(v){U.doc=U.doc===v?null:v},
 term(p){const t=new Date();S.term[p]=[t.getDate(),t.getMonth()+1].map(x=>String(x).padStart(2,'0')).join('/')+'/'+t.getFullYear();delete S.claim[p];say('Termo confirmado. '+P[p].n+' já pode entrar na escala.',1)},
 sendav(){const p=U.v,x=dav(p);if(S.sent[p]&&!mudou(p)){say('Nada mudou. A disponibilidade já está enviada.');return}
  if(isKid(p))S.env[p]=U.eu||p;
  if(S.sent[p]){S.av[p]=x.av;S.obs[p]=x.obs;delete U.dav[p];say('Alterações enviadas. Vale a última que você enviou.')}else{S.sent[p]=true;for(const d of ALL)if(!REG.includes(d))S.cf[p+'|'+d]=1;if(U.dav)delete U.dav[p];say('Disponibilidade enviada. Em '+dm(PZ.mo)+' o aplicativo forma a escala.')}return 2},
 avdesc(){delete U.dav[U.v];say('Mudanças descartadas. Vale o que já estava enviado.')},
 alped(v){const[m,d,i,q,k]=v.split('|');if(!alCand(m,d,+i).some(c=>c.q===q&&c.k===k)){say('A escala mudou. Veja as opções de novo.');return}S.al.push({id:nid(),m,d,i:+i,p:team(m,d)[i]||'',q,k,st:'pend'});U.pick=null;say('Pedido enviado a '+M[k].l+', '+M[k].n+'. Nada muda até a resposta.',1)},
 alsim(v){const[i,q]=v.split('|'),x=S.al.find(x=>x.id==i);if(!x||x.st!=='pend'||!alVale(x)||!alSubs(x).includes(q)){say('A escala mudou, e esta troca criaria conflito. Veja a nova situação.');return}put(x.k,x.d,team(x.k,x.d).indexOf(x.q),q);put(x.m,x.d,x.i,x.q);x.st='sim';x.s=q;S.st[x.k]=S.st[x.m]='lider';say(P[x.q].n+' vai para '+M[x.m].n+', e '+P[q].n+' fica no lugar. Os dois líderes aprovam de novo.',1)},
 alnao(i){S.al.find(x=>x.id==i).st='nao';say('Não liberado. O outro líder vê a resposta.',1)},alcan(i){S.al=S.al.filter(x=>x.id!=i);say('Pedido cancelado',1)},
 swap(v){const[m,d,i,q]=v.split('|'),old=team(m,d)[i],boss=U.role==='geral';
  // confere de novo na hora: a escala pode ter mudado em outro aplicativo
  if(!P[q]||!cands(m,d,+i,boss).some(c=>c.q===q)){U.pick=null;say('A escala mudou, e esta troca criaria conflito em outra escala. Veja a nova sugestão.');return}if(boss)for(const x of M[m].pair?[q,P[q].c]:[q])if(!can(x,m,d))S.av[x][m].push(d);put(m,d,+i,q);if(!boss)S.st[m]='lider';else if(gOpen())delete S.gok[m];U.pick=null;{const t=P[q].n+' entrou no lugar de '+(old?P[old].n:'vaga');say(rel()?t+'. '+bump(M[m].n+': '+P[q].n+' no lugar de '+(old?P[old].n:'vaga')+' em '+d+'/'+MM):t,1)}},
 apm(m){const z=trava(m).length;if(z){say('Resolva '+pl(z,'conflito','conflitos')+' antes de aprovar');return}S.st[m]='ok';const n=MS.filter(x=>S.st[x]==='lider').length;say(M[m].n+' aprovado. '+(n?(n>1?'Faltam ':'Falta ')+pl(n,'líder','líderes')+'.':'Todos os líderes aprovaram.'),1)},
 okex(p){S.ok[p]=days(p).length;say('Exceção aprovada para '+P[p].n,1)},
 apg(m){const n=probs(m).length;if(n){say('Resolva '+pl(n,'ajuste','ajustes')+' antes de aprovar '+M[m].n);return}S.gok[m]=1;U.gm=null;U.ge=false;U.pick=null;const k=gLeft().length;say(M[m].n+' aprovado. '+(k?(k>1?'Faltam ':'Falta ')+pl(k,'ministério','ministérios')+'.':'Agora divulgue a escala.'),1);setTimeout(()=>document.querySelector('#gmins')?.scrollIntoView({block:'start'}),30);return 2},
 unapg(m){reabre();delete S.gok[m];U.gm=m;U.ge=true;say('Aprovação de '+M[m].n+' desfeita. '+(S.live?'A equipe ainda vê a versão '+S.ver.n+'.':'Edite e aprove de novo.'),1);return 2},
 pub(){const e=pend().length,c=conflicts().length,sb=U.sb;if(e||c||gLeft().length){say(e?'Decida as exceções antes de divulgar':c?'Resolva os conflitos antes de divulgar':'Aprove todos os ministérios antes de divulgar');return}
  if(S.live){const t=diff();S.live=null;S.gok={};say(t.length?bump(t.slice(0,6).join('; ')+(t.length>6?'; e mais '+(t.length-6):'')):'Nada mudou. A versão '+S.ver.n+' continua valendo.');return 1}
  S.pub=true;S.ver={n:1,log:[{n:1,d:today(),t:'Escala aprovada e divulgada'}]};say('Escala geral aprovada e divulgada');return 1},
 sendreq(v){if(S.live||E.corr){say('A escala está sendo corrigida. Peça a troca quando a nova versão sair.');return}const[m,d]=v.split('|'),o=options(m,d);if(!o[U.q]){say('Escolha com quem você combinou');return}const d2=o[U.q].includes(U.d2)?U.d2:o[U.q][0];S.sw.push({id:nid(),m,d,p:U.v,q:U.q,d2,st:'pend'});U.req=null;U.m=m;U.tl='trocas';say('Pedido enviado ao líder de '+M[m].n)},
 swyes(i){const x=S.sw[i];if(S.live){say('O líder geral está corrigindo a escala. Aprove a troca quando a nova versão sair.');return}if(!team(x.m,x.d).includes(x.p)||x.d2&&!team(x.m,x.d2).includes(x.q)||attempt(()=>swap(x.m,x.d,x.p,x.q,x.d2),false).length){say('A escala mudou e esta troca criaria um conflito. Peça para refazerem o pedido.');return}swap(x.m,x.d,x.p,x.q,x.d2);x.st='sim';say('Troca aprovada. '+bump(M[x.m].n+': '+P[x.q].n+' no lugar de '+P[x.p].n+' em '+x.d+'/'+MM),1)},
 swno(i){S.sw[i].st='nao';say('Troca não aprovada. O voluntário vê a resposta.',1)}};
const EDIT=['sugok','apg','unapg','parok','parno','parobs','lemsave','lemdel','pfoto','pfno','parsave','pardel','parrm','parfica','blsim','blno','alped','alsim','alnao','alcan','hssave','mvsend','mvok','mvno','gprdel','ocdir','ocjust','ocdone','avok','avno','avdel','oriok','orino','invsend','nok','nno','term','swap','apm','okex','swyes','swno','calsave','caloff','calon','caldel','subsave','subend'];
// A foto é reduzida e fica só na memória da página
function readPhoto(f,form){if(!f)return;const p=U.v,u=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{const c=document.createElement('canvas'),n=Math.min(im.naturalWidth,im.naturalHeight);const z=480;c.width=c.height=z;c.getContext('2d').drawImage(im,(im.naturalWidth-n)/2,(im.naturalHeight-n)/2,n,n,0,0,z,z);const j=c.toDataURL('image/jpeg',.8);if(typeof form==='string'){S.photo[form]=j;delete S.pf[form];if(S.bl[form])S.bl[form].nova=1}else if(!form){U.ft={p,j};URL.revokeObjectURL(u);draw(2);return}else if(U.f)U.f.foto=j;URL.revokeObjectURL(u);say('Foto salva');draw(0)};
 im.onerror=()=>{URL.revokeObjectURL(u);say('Não consegui abrir essa foto. Tente outra.')};im.src=u}
function readPrint(f,done){if(!f)return;const u=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,720/im.naturalWidth,1500/im.naturalHeight);c.width=im.naturalWidth*k;c.height=im.naturalHeight*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);done(c.toDataURL('image/jpeg',.75))};
 im.onerror=()=>{URL.revokeObjectURL(u);say('Não consegui abrir essa imagem. Tente outra.')};im.src=u}
addEventListener('focusout',()=>setTimeout(()=>{if(stale&&!document.activeElement?.closest?.('#scr'))draw()},150));
document.addEventListener('change',e=>{if(!S)return;if(e.target.dataset.al){(U.als??={})[e.target.dataset.al]=e.target.value;draw();return}if(e.target.dataset.hc){S.cal.h={...S.cal.h,[e.target.dataset.hc]:e.target.value};cal(S.cal);say('Horário salvo');draw();return}if(e.target.id==='cd'&&U.nw){draw();return}if((e.target.id==='pk'||e.target.id==='pp')&&U.nw){U.nw[e.target.id==='pk'?'k':'p']=e.target.value;if(e.target.id==='pp'&&U.nw.m==='*')U.nw.m='';draw();return}if(e.target.id==='print'){const p=U.v;return readPrint(e.target.files[0],d=>{S.claim[p]=d;say('Print enviado para conferência');draw(2)})}if(e.target.id==='gprint'){const x=S.news[U.card];return readPrint(e.target.files[0],d=>{if(x.gpr?.length>5){say('Cabem 6 prints por ficha');return}(x.gpr??=[]).push(d);say('Print anexado');draw()})}if(e.target.dataset.r){const p=e.target.dataset.r;S.resp[p]=e.target.value;draw();say('Quem envia o convite de '+p+': '+rname(S.resp[p]));return}if(/^[qn]?foto$/.test(e.target.id))return gotPhoto(e.target.id,e.target.files[0]);if(['nasc','pai','mae'].includes(e.target.dataset.f)){draw();return}const k=e.target.dataset.k;if(!k)return;if(k==='v'){U.nv=e.target.value==='+';U.f=null;U.err=''}if(!(k==='v'&&U.nv))U[k]=e.target.value;U.pick=U.ed=U.nw=null;if(k==='v'){U.eu=null;U.req=U.doc=null;U.tv='minhas';U.gate='login'}if(k==='q')U.d2='';draw();$(e.target.id)?.focus({preventScroll:true})});
let tp;document.addEventListener('input',e=>{if(!S)return;clearTimeout(tp);tp=setTimeout(salvar,1200);document.querySelector('#scr [role=alert]')?.remove();const fk=e.target.dataset.f;if(fk){U.f[fk]=e.target.value;U.err=''}if(e.target.id==='lobs'){U.err='';S.news[U.card].obs=e.target.value}if(e.target.dataset.ob)(U.ob??={})[e.target.dataset.ob]=e.target.value;if(e.target.dataset.w&&U.nw){U.nw[e.target.dataset.w]=e.target.value;U.err='';if(U.nw.par&&U.nw.mo&&$('efp'))$('efp').innerHTML=efp(U.nw,U.role==='geral'?'geral':U.m);if(e.target.id==='px')$('previa').innerHTML=previa(U.nw,U.nw.eid?S.par.find(x=>x.id==U.nw.eid).by:U.role==='geral'?'geral':U.m)}if(e.target.id==='gobs')S.news[U.card].gobs=e.target.value;if(e.target.id==='ori')U.ed=e.target.value;if(e.target.id==='obs'){if(S.sent[U.v]){mexe(U.v);dav(U.v).obs=e.target.value;$('envio').innerHTML=envio(U.v);$('envst').innerHTML=envst(U.v)}else S.obs[U.v]=e.target.value}if(e.target.id==='find'){U.find=e.target.value;$('found').innerHTML=found()}});
// ---------- Entrada, moldura do aplicativo e troca de mês
const URL_DB='https://nefmkzyslpifuticqffi.supabase.co',CHAVE='sb_publishable_5WNZ_Ih3i7u3s6ealQgSmg_XPlayNyu';
const db=supabase.createClient(URL_DB,CHAVE,{auth:{detectSessionInUrl:false,storageKey:'escalas-trigo-sul'}});
// No Android com dois WhatsApp, o sistema pode abrir direto no Business. Por isso o endereço diz qual aplicativo abrir.
const DROID=/Android/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/^Linux a/.test(navigator.platform),CEL=DROID||/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&navigator.platform==='MacIntel';
const zap=(t,n='',biz)=>{const q=(n?'phone=55'+n+'&':'')+'text='+encodeURIComponent(t);return DROID?'intent://send/?'+q+'#Intent;scheme=whatsapp;package=com.whatsapp'+(biz?'.w4b':'')+';end':CEL?'whatsapp://send?'+q:'https://wa.me/'+(n?'55'+n:'')+'?text='+encodeURIComponent(t)},ALVO=CEL?'':'target="_blank" rel="noopener"';
const zapB=(t,n,r,c='b2 wide')=>`<a class="${c} go" href="${esc(zap(t,n))}" ${ALVO}>${r}</a>${DROID?`<a class="b2 wide go" href="${esc(zap(t,n,1))}">Enviar pelo WhatsApp Business</a>`:''}`;
let TELA='abrindo',X={err:'',conv:null,c:null};
const campo=(id,l,t,x='')=>`<label for="${id}">${l}<input id="${id}" name="${id}" type="${t}" ${x} required></label>`,erro=()=>X.err?`<p class="errm" role="alert">${esc(X.err)}</p>`:'';
const vEntrar=()=>`<div class="stk">${top('Entrar','Use o seu WhatsApp e a senha que você criou.')}<form data-f="entrar">${campo('fone','WhatsApp, com DDD','tel','autocomplete="username" inputmode="numeric" placeholder="85 90000-0000"')}${campo('senha','Senha','password','autocomplete="current-password"')}${erro()}<button class="b1">Entrar</button></form>
 <details ${X.esq?'open':''}><summary>Esqueci a senha</summary>${X.pediu?'<p class="tip">Pedido registrado. Se este número está no voluntariado, quem envia os convites recebe o aviso e manda um novo link no seu WhatsApp.</p>':`<form class="min" data-f="esqueci"><p>Quem cuida do seu convite manda um novo link no seu WhatsApp. Com ele você cria outra senha.</p>${campo('fone2','Seu WhatsApp, com DDD','tel','inputmode="numeric" placeholder="85 90000-0000"')}<button class="b1">Pedir novo convite</button></form>`}</details><details><summary>Ainda não tenho acesso</summary><p>O acesso é só por convite. O seu líder envia um link que é só seu.</p></details></div>`;
function vConvite(){const c=X.c;
 if(!c)return `<div class="lock">${svg(I.lock,64)}<h2>${c===undefined?'Não consegui abrir o convite':'Este convite não vale mais'}</h2><p>${c===undefined?'Confira a internet e tente de novo.':'Ele já foi usado ou venceu. Peça um novo ao seu líder.'}</p></div>${btn('irentrar','Já tenho senha: entrar','','b2 wide')}`;
 return `<div class="stk">${top('Olá, '+esc(c.pessoa)+'!','Crie a sua senha. Nas próximas vezes, você entra com o seu WhatsApp de final '+esc(c.final)+' e esta senha.')}<form data-f="convite"><input type="text" name="u" autocomplete="username" value="final ${esc(c.final)}" hidden>${campo('s1','Nova senha','password','autocomplete="new-password" minlength="8"')}${campo('s2','Repita a nova senha','password','autocomplete="new-password" minlength="8"')}<p class="note">Use 8 caracteres ou mais. Não use a senha do seu banco.</p>${erro()}<button class="b1">Criar senha e entrar</button></form></div>`}
const senhaBox=()=>`<details ${X.senha?'open':''}><summary>Trocar a senha</summary><form class="min" data-f="senha">${campo('n1','Nova senha','password','autocomplete="new-password" minlength="8"')}${campo('n2','Repita a nova senha','password','autocomplete="new-password" minlength="8"')}${erro()}<button class="b1">Salvar a nova senha</button></form></details>${btn('sair','Sair do aplicativo','','b2 wide')}`;
const FORM={
 async entrar(f){const n=fz(f.fone);if(n.length!==11)throw Error('Escreva o WhatsApp com DDD, como 85 90000-0000.');
  const{error}=await db.auth.signInWithPassword({email:n+'@escalas.invalid',password:f.senha});if(error)throw Error(/invalid/i.test(error.message)?'WhatsApp ou senha não conferem.':msg(error));X.err='';await abrir()},
 async esqueci(f){const n=fz(f.fone2);if(n.length!==11)throw Error('Escreva o WhatsApp com DDD, como 85 90000-0000.');await q(db.rpc('pedir_convite',{fone:n}));X.pediu=X.esq=1;X.err='';draw()},
 async convite(f){if(f.s1!==f.s2)throw Error('As duas senhas precisam ser iguais.');if(/^(\d)\1+$|^12345678/.test(f.s1))throw Error('Essa senha é muito fácil. Escolha outra.');
  const r=await fetch(URL_DB+'/functions/v1/convite',{method:'POST',headers:{'Content-Type':'application/json',apikey:CHAVE},body:JSON.stringify({convite:X.conv,senha:f.s1})}),j=await r.json();if(!r.ok)throw Error(j.erro||'Não deu certo. Tente de novo.');
  history.replaceState(null,'',location.pathname);const{error}=await db.auth.signInWithPassword({email:j.whatsapp+'@escalas.invalid',password:f.s1});if(error){TELA='entrar';throw Error('Senha criada. Agora entre com o seu WhatsApp.')}X.err='';X.conv=null;await abrir()},
 async senha(f){X.senha=1;if(f.n1!==f.n2)throw Error('As duas senhas precisam ser iguais.');const{error}=await db.auth.updateUser({password:f.n1});if(error)throw Error(/different/i.test(error.message)?'A nova senha precisa ser diferente da atual.':msg(error));X.err='';X.senha=0;draw();say('Senha trocada')}};
const roles=()=>{const l=[['vol','Servir'],...(E.lm.length?[['lider','Liderar']]:[]),...(E.geral?[['geral','Líder geral']]:E.sub?[['geral','Aprovar']]:[])];return l.length>1?`<div class="roles" style="grid-template-columns:repeat(${l.length},1fr)" role="group" aria-label="Modo">${l.map(([k,t])=>`<button data-a="side" data-v="${k}" aria-pressed="${U.role===k}">${t}</button>`).join('')}</div>`:''};
// Os dois meses que importam: o que está no ar e o próximo
const mesBar=()=>{const a=E.m0,b=new Date(Date.UTC(+a.slice(0,4),+a.slice(5,7),1)).toISOString().slice(0,10);return `<div class="meses" role="group" aria-label="Mês">${[a,b].map(m=>`<button data-a="mes" data-v="${m}" aria-pressed="${E.mes===m}">${maiu(NMES[+m.slice(5,7)-1])}</button>`).join('')}</div>`};
const semMes=()=>U.role==='vol'?['perfil','lemb','termo','ori','avisos','oc'].includes(U.tv)||!auOk(U.v)||!S.photo[U.v]||!S.tk[U.v]:U.role==='lider'?['ori','avisos','oc','lemb'].includes(U.tl)||U.tl==='novo'&&U.te!=='dias':['ori','avisos','oc','niver','sub','lembretes','termos'].includes(U.tg);
function draw(up){const s=$('scr');$('sair').hidden=TELA!=='app';
 if(TELA!=='app'){$('bar').innerHTML=$('tabs').innerHTML='';$('tabs').style.display='none';s.innerHTML=TELA==='entrar'?vEntrar():TELA==='convite'?vConvite():TELA==='falha'?top('Sem conexão','Não consegui falar com o banco de dados. Confira a internet.')+btn('tentar','Tentar de novo','','b1 wide'):'<p class="spin">Abrindo…</p>';if(up)scrollTo(0,0);return}
 stale=false;if(U.eu&&!filhos(U.eu).includes(U.v)){U.v=U.eu;U.eu=null}if(U.role==='geral'&&!E.geral&&!E.sub||U.role==='lider'&&!E.lm.length)as('vol',E.eu);if(U.role==='lider'&&!E.lm.includes(U.m))U.m=E.lm[0];
 if(U.role==='vol'&&!P[U.v]?.m.length&&filhos(E.eu).length&&!U.eu){U.eu=E.eu;U.v=filhos(E.eu)[0]}
 $('bar').innerHTML=roles();
 const old=S.live&&U.role==='vol'?S.a:null,oc0=S.cal;if(old){S.a=JSON.parse(JSON.stringify(S.live));S.cal=S.lcal||S.cal;cal(S.cal)}try{s.innerHTML=(semMes()?'':mesBar())+{lider,vol:volunt,geral}[U.role]()}finally{if(old){S.a=old;S.cal=oc0;cal(S.cal)}}
 const t=TABS();$('tabs').style.display=t?'':'none';
 $('tabs').innerHTML=t?t[1].map(([k,n,ic,q])=>`<button data-a="tab" data-v="${k}" aria-pressed="${U[t[0]]===k||k==='mes'&&['ori','avisos','oc','par','niver','cal',...(S.ph?['lembretes']:[])].includes(U.tg)||k==='termos'&&U.tg==='sub'||k==='perfil'&&U.tv==='lemb'||['minhas','escala'].includes(k)&&['oc','termo','par','niver','cal',...(U.role==='geral'?[]:['mes'])].includes(U[t[0]])}">${svg(I[ic],22)}<span>${n}</span>${q?`<u aria-label="${q} esperando">${q}</u>`:''}</button>`).join(''):'';
 if(up)scrollTo(0,0);salvar()}

// ---------- Banco: cada pedaço dos dados é um item. O banco decide o que cada pessoa vê e pode mudar.
const q=async p=>{const{data,error}=await p;if(error)throw error;return data};
const msg=e=>/fetch|network|Failed|Load/i.test(e?.message||'')?'Sem internet. Tente de novo.':e?.message||'Não deu certo. Tente de novo.';
const MAPA=['ori','orp','resp','pf','bl','read','mute','tk','claim','rec','pres','conf','nr'],MAPAM=['rd','st','a'],LISTA=['sug','par','avs','oc','hs','mv','lems','news','slog'],LISTAM=['sw','al'],SOLTO=['lem','sub','ocs'],SOLTOM=['live','lcal','cal','gok','ok','pub','ver'];
let N={},visto={},vf={},ocupado=false,rel0=0,FT={},naoLidas=0;
const safe=v=>typeof v==='string'?v.startsWith('data:image/jpeg;base64,')?v:v.replace(/</g,'‹').replace(/>/g,'›').replace(/"/g,'”'):Array.isArray(v)?v.map(safe):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[safe(k),safe(x)])):v;
// Coloca um item no estado; v nulo retira
function poe(k,v){const m=k.startsWith('m/'),[t,...r]=(m?k.slice(2):k).split('/'),i=r.join('/');
 if(t==='disp'){if(v){S.sent[i]=true;S.av[i]=v.av;S.obs[i]=v.obs||'';S.env[i]=v.env||'';for(const d in v.cf||{})S.cf[i+'|'+d]=1}else{S.sent[i]=false;delete S.obs[i];delete S.env[i];for(const c in S.cf)if(c.startsWith(i+'|'))delete S.cf[c]}}
 else if(t==='a'){if(v)(S.a??={})[i]=v;else if(S.a)delete S.a[i]}
 else if(t==='mes'||t==='cfg'){S[i]=v??{gok:{},ok:{},pub:false,ocs:[]}[i]??null}
 else if(t==='nx'){const x=S.news.find(x=>x.id==i);if(x){x.gobs=v?.gobs;x.gpr=v?.gpr}}
 else if(t==='term'){S.term[i]=v}else if(t==='au'){if(v)S.au[i]=v}
 else if(t==='mem'){const[p,mi]=i.split('|');if(v)(S.mem[p]??={})[mi]=v;else if(S.mem[p])delete S.mem[p][mi]}
 else if([...LISTA,...LISTAM].includes(t)){const j=S[t].findIndex(x=>x.id==i);if(v)j<0?S[t].push(v):S[t][j]=v;else if(j>=0)S[t].splice(j,1);if(v&&j<0)S[t].sort((a,b)=>a.id-b.id)}
 else if([...MAPA,...MAPAM].includes(t)){if(v!==null&&v!==undefined)S[t][i]=v;else delete S[t][i]}}
// O estado de volta em itens, para comparar com o que o banco já tem
function itens(){const o={},p=(k,v)=>{if(v!==undefined&&v!==null&&v!==false&&v!=='')o[k]=JSON.stringify(v)};
 for(const i in S.sent)if(S.sent[i]){const cf={};for(const c in S.cf)if(c.startsWith(i+'|'))cf[c.slice(i.length+1)]=1;p('m/disp/'+i,{av:S.av[i],obs:S.obs[i]||'',cf,env:S.env[i]||''})}
 for(const t of MAPA)for(const i in S[t])p(t+'/'+i,S[t][i]);for(const t of MAPAM)for(const i in S[t]||{})p('m/'+t+'/'+i,S[t][i]);
 for(const t of LISTA)for(const x of S[t]){if(t==='news'){const{gobs,gpr,...y}=x;p('news/'+x.id,y);if(gobs||gpr?.length)p('nx/'+x.id,{gobs,gpr})}else p(t+'/'+x.id,x)}
 for(const t of LISTAM)for(const x of S[t])p('m/'+t+'/'+x.id,x);
 for(const t of SOLTO)p('cfg/'+t,S[t]);for(const t of SOLTOM)p('m/mes/'+t,S[t]);
 for(const i in S.term)p('term/'+i,S.term[i]);for(const i in S.au)p('au/'+i,S.au[i]);for(const i in S.mem)for(const m in S.mem[i])p('mem/'+i+'|'+m,S.mem[i][m]);
 for(const i in S.added)p('novo/'+i,{...S.added[i],foto:S.photo[i]||''});return o}
const difs=()=>{const a=itens(),l=[];for(const k of new Set([...Object.keys(a),...Object.keys(visto)]))if(a[k]!==visto[k])l.push([k,a[k]]);return l};
const fotosNovas=()=>Object.keys(S.photo).filter(p=>S.photo[p]!==vf[p]&&S.photo[p]?.startsWith('data:')&&!S.added[p]);
const fase=()=>{const f=S.pub?3:!S.a||!Object.keys(S.a).length?0:MS.every(m=>S.st[m]==='ok')?2:1;return !f&&today()>PZ.ul&&!E.lm.length&&!E.geral&&!E.sub?1:f};
function monta(e){E=e;setMes(e.mes);const ant=S;for(const p in P)delete P[p];
 S={photo:{},par:[],tk:{},ver:{n:0,log:[]},mem:{},hs:[],mv:[],term:{},acc:{},out:{},rec:{},inv:{},ori:{},orp:{},avs:[],oc:[],ocs:[],sug:[],read:{},pres:{},conf:{},nr:{},resp:{},claim:{},env:{},cal:{x:{},off:{},q:{},h:{thu:'19:00',sun:'10:00'}},lcal:null,cf:{},lem:{ab:1,ve:1,ul:1,cu:1,li:1},lems:[],pf:{},bl:{},rd:{},al:[],mute:{},sub:null,slog:[],au:{},added:{},news:[],ph:0,a:null,gok:{},live:null,av:{},sent:{},obs:{},st:{},ok:{},sw:[],pub:false};
 for(const x of e.min)M[x.id].n=safe(x.n);
 for(const p in e.p){const x=e.p[p];P[p]={n:x.n,full:x.full||x.n,g:x.g,m:[...x.m],...(e.p[x.c]?{c:x.c}:{}),...(x.x?{x:x.x}:{}),b:x.b||'',nb:x.nb||'',civil:x.civil,w:x.w?`(${x.w.slice(0,2)}) ${x.w.slice(2,7)}-${x.w.slice(7)}`:'',pr:x.pr,k:x.k,nf:x.nf,pais:x.pais||[],f:x.f};
  S.term[p]=x.term||null;if(x.acc)S.acc[p]=1;if(x.inv)S.inv[p]=1;if(x.au)S.au[p]=x.au;if(x.mem)S.mem[p]=x.mem;if(x.f)S.photo[p]=FT[p]?.img||'-'}
 for(const x of e.min){M[x.id].li=x.l;M[x.id].l=P[x.l[0]]?.n||'Líder';M[x.id].co=x.l[1]?P[x.l[1]]?.n:''}
 FIXED=Object.keys(P);BASE=Object.fromEntries(FIXED.map(p=>[p,[...P[p].m]]));
 N={...e.nada};const l=e.itens.map(x=>({...x,k:(x.m?'m/':'')+x.t+'/'+x.id})).sort((a,b)=>(a.t==='nx')-(b.t==='nx'));for(const x of l){N[x.k]=x.n;poe(x.k,safe(x.v))}
 sync();S.ph=fase();visto=itens();vf={...S.photo};rel0=e.n}
async function pull(forca){if(ocupado&&!forca)return;const m=E?.mes||'2027-01-01',e=await q(db.rpc('estado',{m}));if(!forca&&E&&(ocupado||difs().length||fotosNovas().length))return;if(!e){await db.auth.signOut({scope:'local'});E=S=null;TELA='entrar';X.err='Este acesso não está ligado a ninguém do voluntariado. Fale com o seu líder.';draw(1);return}
 monta(e);undo=forca==='erro'?null:undo;await montagem();fotos();if(U){if(U.fo&&!P[U.fo])U.fo=null;if(!P[U.v]){U.v=E.eu;U.eu=null}}}
// Prazo encerrado: quem lidera e abre primeiro entrega a montagem ao banco
async function montagem(){if(S.ph!==0||today()<=PZ.ul||!(E.geral||E.sub||E.lm.length))return;form();const a={};for(const m of MS){a[m]={};for(const d of ALL)a[m][d]=team(m,d)}
 const foi=await q(db.rpc('montar',{m:E.mes,a}));monta(await q(db.rpc('estado',{m:E.mes})));if(foi)say('Prazo encerrado. O aplicativo montou a escala')}
let ultimo='';
async function salvar(){if(!S||!E||ocupado)return;const l=difs(),f=fotosNovas();if(!l.length&&!f.length)return;ocupado=true;$('sync').hidden=false;
 const env=[...l.map(([k,j])=>{const m=k.startsWith('m/'),[t,...r]=(m?k.slice(2):k).split('/');return{t,id:r.join('/'),v:j===undefined?null:JSON.parse(j),n:N[k]||0}}),...f.map(p=>({t:'foto',id:p,v:S.photo[p],n:0}))],ff=f.map(p=>[p,S.photo[p]]);
 // cadastro novo vai antes do que depende dele
 env.sort((a,b)=>(b.t==='novo')-(a.t==='novo'));let ok=false;
 try{rel0=0;await q(db.rpc('gravar',{m:E.mes,l:env}));ok=true;for(const[k,j]of l){N[k]=(N[k]||0)+1;if(j===undefined)delete visto[k];else visto[k]=j}for(const[p,v]of ff)vf[p]=v;naoLidas=0}
 catch(e){const rede=/fetch|network|Failed|Load/i.test(e?.message||'');if(rede&&naoLidas<3){naoLidas++;ocupado=false;$('sync').hidden=true;say('Sem internet. Vou tentar guardar de novo.');setTimeout(salvar,4000);return}naoLidas=0;say(msg(e));try{await pull('erro')}catch{}undo=null}
 ocupado=false;$('sync').hidden=true;if(ok&&(difs().length||fotosNovas().length))return salvar();
 if(ok)try{await pull()}catch{}
 redraw()}
const digitando=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)&&document.activeElement.closest('#scr');
let stale=false;function redraw(){if(digitando()||U?.ft){stale=true;return}const y=scrollY;draw();scrollTo(0,y)}
// Fotos: ficam guardadas no aparelho e só voltam a ser baixadas quando mudam
const idb=()=>new Promise((k,e)=>{const r=indexedDB.open('escalas',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>k(r.result);r.onerror=()=>e(r.error)});
async function fotos(){const quer=Object.keys(P).filter(p=>P[p].f&&FT[p]?.em!==P[p].f);if(!quer.length)return;let bd=null;try{bd=await idb()}catch{}
 if(bd)await Promise.all(quer.map(p=>new Promise(k=>{const r=bd.transaction('f').objectStore('f').get(E.eu+'/'+p);r.onsuccess=()=>{if(r.result?.em===P[p]?.f)FT[p]=r.result;k()};r.onerror=()=>k()})));
 const falta=quer.filter(p=>P[p]&&FT[p]?.em!==P[p].f);for(let i=0;i<falta.length;i+=20)try{for(const x of await q(db.rpc('ver_fotos',{ps:falta.slice(i,i+20)}))){FT[x.p]={em:x.em,img:x.img};try{bd?.transaction('f','readwrite').objectStore('f').put(FT[x.p],E.eu+'/'+x.p)}catch{}}}catch{}
 for(const p of quer)if(FT[p]&&P[p]&&S.photo[p]===vf[p])S.photo[p]=vf[p]=FT[p].img;redraw()}
function inicia(){const p=E.eu,u=E.lm[0]||'acol';U={role:'vol',m:u,d:ALL[0],v:p,vm:null,tv:'minhas',tl:'escala',tg:'mes',doc:null,find:'',f:null,fs:0,nv:false,nid:null,err:'',card:null,inv:null,lk:null,ed:null,nw:null,fresh:[],om:null,te:'eq',qd:null,cg:'',fo:null,ch:null,sgl:false,pv:null,gm:null,ge:false,lc:'',cp:null,dav:null,eu:null,sb:null,ag:false,img:true,auv:false,tm:false,clean:'x',pick:null,req:null,q:'',d2:'',all:false};sync()}
async function abrir(){const i=location.hash.match(/^#ir=(.{1,160})$/);if(i){try{X.ir=decodeURIComponent(i[1])}catch{}history.replaceState(null,'',location.pathname)}const h=location.hash.match(/^#convite=([0-9a-f]{64})$/);
 if(h){X.conv=h[1];TELA='convite';try{X.c=(await q(db.rpc('ver_convite',{t:X.conv})))[0]||null}catch{X.c=undefined}draw(1);return}
 const{data:{session}}=await db.auth.getSession();if(!session){TELA='entrar';draw(1);return}
 try{E=null;await pull(1);if(!E)return;
  // Abre no mês que pede alguma coisa: na janela dos dias (ou depois dela, para quem lidera), o próximo
  const nx=new Date(Date.UTC(+E.m0.slice(0,4),+E.m0.slice(5,7),1)).toISOString().slice(0,10),ab=E.m0.slice(0,8)+'18';if(today()>=ab&&E.mes===E.m0){E.mes=nx;await pull(1)}
  inicia();TELA='app';draw(1);assina(0);if(X.ir){const k=X.ir;X.ir='';await ACT.ir(k)}}catch(e){console.error(e);TELA='falha';draw(1)}}
Object.assign(ACT,{
 side(v){U.eu=null;U.v=E.eu;as(v,E.eu);U.sb=v==='geral'&&!E.geral?E.eu:null;U.gm=null;if(v==='lider'&&!E.lm.includes(U.m))U.m=E.lm[0];return 1},
 async mes(v){if(v===E.mes)return;E.mes=v;U.dav=null;U.pick=U.req=U.gm=U.nw=null;document.body.classList.add('busy');try{await pull(1);U.d=ALL.find(d=>MES+d>=today())||ALL[0]}catch(e){say(msg(e))}document.body.classList.remove('busy');draw(1)},
 async conftr(v){const[d,p,m]=v.split('|'),mes=d.slice(0,8)+'01';if(E.mes!==mes)await ACT.mes(mes);if(E.mes!==mes)return;if(p!==U.v){U.v=p;U.eu=p===E.eu?null:E.eu}U.tv='minhas';U.req=m+'|'+d.slice(8);U.q=U.d2='';draw(1);document.querySelector('.pick')?.scrollIntoView({block:'center'})},
 async inv(p){if(!p){U.inv=null;const x=U.lk;U.lk=null;if(x)await pull().catch(()=>{});draw();return}document.body.classList.add('busy');try{const t=await q(db.rpc('criar_convite',{p}));U.inv=p;U.lk={p,u:location.origin+location.pathname+'#convite='+t}}catch(e){say(msg(e))}document.body.classList.remove('busy');draw()},
 copiar(p){navigator.clipboard.writeText(invMsg(p)).then(()=>say('Mensagem copiada'),()=>say('Não consegui copiar. Use o botão do WhatsApp.'))},
 async compart(p){try{await navigator.share({text:invMsg(p)})}catch(e){if(e?.name!=='AbortError')say('Não consegui abrir. Use Copiar a mensagem.')}},
 irentrar(){history.replaceState(null,'',location.pathname);TELA='entrar';X.err='';draw(1)},tentar(){TELA='abrindo';draw();abrir()},
 async sair(){try{await desassina()}catch{}await db.auth.signOut({scope:'local'});try{indexedDB.deleteDatabase('escalas')}catch{}S=E=null;FT={};X={err:''};TELA='entrar';draw(1)},
 avisar(){return assina(1)},
 async ir(k){if(!S||!U||!k)return;$('toast').hidden=true;const outro=()=>E.mes===E.m0?new Date(Date.UTC(+E.m0.slice(0,4),+E.m0.slice(5,7),1)).toISOString().slice(0,10):E.m0,lid=m=>{ACT.side('lider');if(E.lm.includes(m))U.m=m};let r=k.match(/^(ab|ve|ul)(\d{4}-\d\d-\d\d)(?:~(.+))?$/);
  if(r){ACT.side('vol');if(r[2]!==E.mes&&[E.m0,outro()].includes(r[2]))await ACT.mes(r[2]);if(r[3]&&P[r[3]]){U.v=r[3];U.eu=E.eu}}
  else if(/^(c[uvx]|si)\d/.test(k))ACT.side('vol');
  else if(/^cl\d/.test(k)&&E.lm.length)lid(cobra()[0]?.[0]||vJoin(vesp().filter(x=>E.lm.includes(x.m)&&x.p!==E.eu)).find(x=>!vSt(x))?.ms[0]);
  else if(r=k.match(/^li(sw|al|st|oc|par|avs|news|mv|sug|orp)(.+)$/)){const[,t,i]=r,ach=()=>t==='st'?S.st[i]&&{m:i}:S[t]?.find?.(x=>x.id==i);let x=ach();if(!x&&['sw','al','st'].includes(t)){await ACT.mes(outro());x=ach()}
   const m=t==='al'?x?.k:x?.m;if(['sw','al','st','oc'].includes(t)&&E.lm.includes(m)){lid(m);U.tl={sw:S.pub?'trocas':'escala',oc:'oc'}[t]||'escala'}else if(E.geral||E.sub)ACT.side('geral');else if(E.lm.length)lid(m)}
  else{ACT.side('vol');U.tv='avisos'}
  draw(1);if(/^(c[uvx]|si)\d/.test(k))document.querySelector('.min.nv')?.scrollIntoView({block:'center'})},
 async testar(){X.tst='indo';draw();try{const k=await q(db.rpc('testar'));X.tst='nada';for(let i=0;i<15;i++){await new Promise(r=>setTimeout(r,2500));const r=await q(db.rpc('testado',{c:k}));if(r?.che){X.tst='chegou';X.tsh=r.che;break}}}catch(e){X.tst='';say(msg(e))}redraw()}});
ACT.undo=async()=>{$('toast').hidden=true;for(let i=0;i<40&&(ocupado||difs().length);i++)await new Promise(k=>setTimeout(k,250));document.body.classList.add('busy');try{await q(db.rpc('desfazer'));await pull(1);say('Desfeito')}catch(e){say(msg(e))}undo=null;document.body.classList.remove('busy');draw()};
const SOZINHO=['undo','conftr','savimg','sharego','copimg','compart','agenda','testar','ir','simr','simfim','inv','copiar','mes','sair','tentar','irentrar','avisar'];
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,v=b.dataset.v;if(!ACT[a])return;
 if(SOZINHO.includes(a)){ACT[a](v);return}if(!S)return;
 const ed=EDIT.includes(a),antes=ed?itens():null,up=ACT[a](v);recheck();S.ph=fase();
 if(ed){const d=itens(),u={};for(const k of new Set([...Object.keys(antes),...Object.keys(d)]))if(antes[k]!==d[k]&&!k.startsWith('novo/'))u[k]=antes[k];if(Object.keys(u).length){undo=u;if(U.role==='geral'&&U.sb)S.slog.push({id:nid(),d:today(),w:P[U.sb].n,t:$('toast').firstChild?.textContent||'Decisão registrada'})}}
 draw(up);const f=document.querySelector(`[data-a="${a}"][data-v="${CSS.escape(v||'')}"]`);if(f)f.focus({preventScroll:true})});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),b=f.querySelector('button.b1');b.disabled=true;document.body.classList.add('busy');try{await FORM[f.dataset.f](v)}catch(x){X.err=msg(x);if(f.dataset.f==='esqueci')say(X.err);draw();for(const k in v){const i=$('scr').querySelector(`[name="${k}"]`);if(i&&i.type!=='password')i.value=v[k]}}finally{document.body.classList.remove('busy');b.disabled=false}});
async function confere(){if(TELA!=='app'||document.hidden||ocupado||U.f||U.ft)return;try{const n=await q(db.rpc('relogio_n')),v=n%1e9;if(n===rel1)return;const era=rel1;rel1=n;if(era!==0||v!==rel0){await pull();redraw()}}catch{}}
let rel1=0;setInterval(confere,45000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)confere()});
// Tocar na notificação com o aplicativo aberto
navigator.serviceWorker?.addEventListener?.('message',async e=>{const k=e.data?.ir;if(typeof k!=='string')return;if(!S||TELA!=='app'){X.ir=k;return}try{await pull()}catch{}ACT.ir(k)});
addEventListener('hashchange',()=>{if(location.hash.startsWith('#convite='))abrir()});
// ---------- Lembretes no celular
const podePush='serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window,iOS=/iPhone|iPad|iPod/.test(navigator.userAgent);
const NAOVI=()=>`<details ${X.tst==='chegou'||X.tst==='nada'?'open':''}><summary>Não apareceu? Veja o que liberar</summary><ol class="note" style="margin:8px 0 0;padding-left:20px;display:grid;gap:8px">${(iOS?['Abra Ajustes e toque em Notificações.','Toque no nome do aplicativo de escalas e ligue Permitir Notificações, Sons e Tela Bloqueada.','Veja se o modo Foco ou Não Perturbe está desligado.']:['Puxe a tela de cima para baixo. O aviso pode estar na lista, sem som.','Segure o dedo no ícone do aplicativo de escalas e toque em Informações do app. Em Notificações, ligue tudo: mostrar, som e tela de bloqueio.','Faça o mesmo no Chrome, que é quem recebe os avisos.','Ainda em Informações do app, abra Bateria ou Economia de bateria e escolha Sem restrições, nos dois.','Em Xiaomi, Redmi e Poco, ligue também o Início automático, nos dois.','Veja se o modo Não perturbe está desligado.']).map(t=>`<li>${t}</li>`).join('')}</ol></details>`;
const testeBox=()=>`<div class="min"><h3>Testar agora</h3><p class="note" style="margin:0" role="status">${X.tst==='indo'?'Enviando. Olhe o alto da tela do celular.':X.tst==='chegou'?'O aviso chegou a este celular às '+X.tsh+'. Se você não viu, o celular está escondendo. Siga os passos abaixo.':X.tst==='nada'?'O aviso saiu, mas ainda não chegou ao celular. Siga os passos abaixo e teste de novo.':'O aviso de teste vai só para você e fica na tela até você tocar nele.'}</p>${X.tst==='indo'?'':btn('testar',X.tst?'Testar de novo':'Enviar aviso de teste','','b1 wide')}${NAOVI()}</div>`;
const avisaBox=()=>podePush&&Notification.permission==='granted'&&X.push?`<p class="ver">${svg(I.ok,18)}<span>Este celular está registrado para receber os lembretes</span></p>${testeBox()}`:podePush?`<div class="min"><h3>Receber neste celular</h3><p class="note" style="margin:0">${Notification.permission==='denied'?'Os avisos estão bloqueados para este site. Libere nas configurações do navegador e volte aqui.':'O celular vai perguntar se você permite. Toque em Permitir.'}</p>${btn('avisar','Ativar neste celular','','b1 wide')}</div>`:`<div class="min"><h3>Receber neste celular</h3><p class="note" style="margin:0">${iOS?'No iPhone, coloque antes o aplicativo na Tela de Início: toque em Compartilhar e depois em Adicionar à Tela de Início. Abra por lá e volte a esta tela.':'Este navegador não recebe avisos. Os lembretes aparecem ao abrir o aplicativo.'}</p></div>`;
async function assina(pede){if(!podePush){return}try{if(Notification.permission!=='granted'){if(!pede)return;if(await Notification.requestPermission()!=='granted'){say('Sem a permissão, os lembretes só aparecem ao abrir o aplicativo.');draw();return}}
 const r=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}),w=await navigator.serviceWorker.ready;let s=await w.pushManager.getSubscription();if(!s&&!pede)return;s??=await w.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:Uint8Array.from(atob((await q(db.rpc('chave_push'))).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))});
 await q(db.rpc('assinar',{s:s.toJSON()}));X.push=1;if(pede){say('Pronto. Os lembretes chegam neste celular');draw()}}catch(e){if(pede)say('Não consegui ativar os lembretes: '+msg(e))}}
async function desassina(){if(!podePush)return;const r=await navigator.serviceWorker.getRegistration(),s=await r?.pushManager.getSubscription();if(s){await db.rpc('desassinar',{e:s.endpoint});await s.unsubscribe()}}
abrir();

}
