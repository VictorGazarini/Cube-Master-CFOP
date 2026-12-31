// Itens de treino, ordem de estudo, resolvedor CFOP e repetição espaçada.
const ITENS={},FASES=[];
const novo=(id,o)=>ITENS[id]={id,...o};
for(const n of[3,4,5,6,7])novo('c'+n,{t:'cruz',n,nome:`Cruz em ${n} giros`,g:'Cruz'});
{let k=0;for(const g of F2L)for(const a of g.l){k++;novo('f'+k,{t:'f2l',alg:a,nome:g.n,g:g.n,k})}}
novo('e-linha',{t:'eo',alg:"F (R U R' U') F'",nome:'Linha',g:'Cruz amarela'});
novo('e-L',{t:'eo',alg:"f (R U R' U') f'",nome:'L',g:'Cruz amarela'});
novo('e-ponto',{t:'eo',alg:OLL[2],nome:'Ponto',g:'Cruz amarela'});
for(const[g,l]of GRUPO_OLL)l.forEach((n,i)=>novo('o'+n,{t:'oll',alg:OLL[n],nome:NOME_OLL[n]||`${g} ${i+1}`,sub:'OLL '+n,g}));
for(const[g,l]of GRUPO_PLL)for(const n of l)novo('p'+n,{t:'pll',alg:PLL[n],nome:n,sub:'PLL',g});
const de=t=>Object.keys(ITENS).filter(i=>ITENS[i].t===t);
const ESS_O=['e-linha','e-L','e-ponto','o27','o26','o24','o25','o23','o21','o22'],ESS_P=['pT','pY','pUa','pUb','pH','pZ'];
FASES.push(['Cruz',de('cruz')],['F2L',de('f2l')],['OLL',[...de('eo'),...de('oll')]],['PLL',de('pll')]);
// primeiro o que já deixa montar o cubo inteiro em CFOP, depois o que deixa rápido
const TRILHA=['c3','f1','f2','f3','f4','c4',...ESS_O,...ESS_P,'c5',...de('f2l').slice(4),'c6',...de('pll').filter(i=>!ESS_P.includes(i)),'c7',...de('oll').filter(i=>!ESS_O.includes(i))];
const IDENT=FL.map((f,i)=>i),cores=l=>l.map(i=>COR[FL[i].f]);
const sorte=a=>a[Math.random()*a.length|0];
const Y=k=>k?[tok('y',k)]:[];
// estado inicial do caso: y = de que lado o cubo está, u = topo já girado
function caso(it,y=0,u=''){let l=roda(IDENT,Y(y));const visto=visiveis(it,l);l=roda(l,inverso(it.alg));if(u)l=giro(l,u);return{l,visto}}
// só as peças que importam ficam coloridas
function visiveis(it,l0){const v=new Set(IDENT.filter(i=>FL[i].p.filter(x=>x).length===1));const add=p=>v.add(l0[p]);
 if(it.t==='cruz'){IDENT.forEach(i=>{const f=FL[i];if(f.p[1]===-1&&f.p.filter(x=>x).length===2)v.add(i)});return v}
 BASE.forEach(add);if(it.t==='pll'){IDENT.forEach(i=>v.add(i));return v}
 if(it.t==='oll')TOPO.forEach(add);if(it.t==='eo')MEIOS.forEach(m=>add(at(m,'U')));return v}
const meta=it=>it.t==='cruz'?temCruz:it.t==='f2l'?temF2L0:it.t==='eo'?s=>temF2L(s)&&MEIOS.every(m=>s[at(m,'U')]==='y'):it.t==='oll'?temOLL:montadoAUF;
const temF2L0=s=>temCruz(s)&&[0,1,2,3].every(k=>vagaOk(s,k));
// como reconhecer, lido do próprio caso
function ver(it){if(it.t==='cruz')return'';const s=cores(caso(it).l);
 if(it.t==='f2l'){const{q,m}=par(s),w=FL[q.find(i=>s[i]==='w')],top=m.some(i=>FL[i].p[1]===1),onde=w.p[1]===1?`quina no topo com o branco ${w.f==='U'?'para cima':w.f==='F'?'na frente':w.f==='R'?'na direita':w.f==='B'?'atrás':'na esquerda'}`:`quina na vaga com o branco ${w.f==='D'?'para baixo':w.f==='F'?'na frente':'na direita'}`;const e=m.find(i=>FL[i].f==='U');return`${onde[0].toUpperCase()+onde.slice(1)}. Meio ${top?`no topo, com o ${s[e]==='g'?'verde':'laranja'} para cima`:ok(s,m[0])?'na vaga, do lado certo':'na vaga, virado'}.`}
 const cu=MEIOS.filter(m=>s[at(m,'U')]==='y'),qu=QUINAS.filter(m=>s[at(m,'U')]==='y').length;
 if(it.t!=='pll'){const d=cu.length===4?'Cruz amarela':cu.length===0?'Só o centro':(cu.includes('UB')===cu.includes('UF'))?`Linha ${cu.includes('UL')?'deitada':'em pé'}`:`L ${cu.includes('UB')?'atrás':'na frente'}, à ${cu.includes('UL')?'esquerda':'direita'}`;return it.t==='eo'?d+'. Ignora as quinas.':`${d}, ${qu===0?'nenhuma quina amarela':qu===1?'1 quina amarela':qu+' quinas amarelas'} em cima.`}
 const LR={F:['UFL','UFR','frente'],R:['UFR','UBR','direita'],B:['UBR','UBL','trás'],L:['UBL','UFL','esquerda']},r={barra:[],farol:[],bloco:[]};
 for(const f in LR){const[a,b,n]=LR[f],x=s[at(a,f)],y=s[at('U'+f,f)],z=s[at(b,f)];if(x===y&&y===z)r.barra.push(n);else if(x===z)r.farol.push(n);else if(x===y||y===z)r.bloco.push(n)}
 const j=a=>a.map(n=>n==='trás'?'atrás':n==='frente'?'na frente':'na '+n).join(' e ').replace(/ e (?=.* e )/g,', '),t=[];if(r.barra.length)t.push(`Lado pronto ${j(r.barra)}: as três peças de cima são iguais.`);if(r.farol.length)t.push(`Faróis ${j(r.farol)}: as duas quinas de cima têm a mesma cor.`);if(r.bloco.length)t.push(`Par ${j(r.bloco)}: duas peças vizinhas iguais.`);return t.join(' ')||'Nenhum lado tem duas peças de cima iguais.'}
const blocos=a=>{const o=[];a.replace(/\(([^)]*)\)|(\S+)/g,(_,g,t)=>{o.push(g?g.split(' '):[t])});return o};
// ---------- cruz: distância exata até a cruz pronta, para as 190 mil posições ----------
const CB=['F','R','B','L'].map(f=>at('D'+f,'D')),MV=[];for(const f of'URFLDB')for(const q of[1,3,2])MV.push(tok(f,q));
const EI=[];FL.forEach((f,i)=>{if(f.p.filter(x=>x).length===2)EI.push(i)});const EN=Array(54).fill(-1);EI.forEach((i,k)=>EN[i]=k);
const PM=MV.map(m=>{const p=PERM[face(m)][voltas(m)];return EI.map(i=>EN[p[i]])});let CT=null;
function tabelaCruz(){if(CT)return CT;CT=new Int8Array(24**4).fill(-1);const k0=CB.reduce((k,i)=>k*24+EN[i],0);CT[k0]=0;let q=[k0];for(let d=1;q.length;d++){const n=[];for(const k of q){const a=k/13824|0,b=(k/576|0)%24,c=(k/24|0)%24,e=k%24;for(const p of PM){const j=((p[a]*24+p[b])*24+p[c])*24+p[e];if(CT[j]<0){CT[j]=d;n.push(j)}}}q=n}return CT}
const chCruz=s=>['F','R','B','L'].map(f=>{const c=centro(s,f);return IDENT.find(i=>s[i]==='w'&&EN[i]>=0&&s[PECAS[FL[i].p].find(j=>j!==i)]===c)}).reduce((k,i)=>k*24+EN[i],0);
const distCruz=s=>tabelaCruz()[chCruz(s)];
function resolveCruz(s){const o=[];let d=distCruz(s);while(d>0){for(const m of MV){const t=giro(s,m);if(distCruz(t)===d-1){o.push(m);s=t;d--;break}}}return o}
// do estado atual (rótulos) até a base de que o padrão precisa: resolve só o necessário, sem desmontar o que já serve
function caminho(l,it){const serve=it.t==='f2l'?temF2L:it.t==='pll'?montado:temOLL,segs=[];if(!serve(cores(l)))for(const p of resolve(cores(l))){segs.push({nome:p.nome,m:p.m});l=roda(l,p.m);if(serve(cores(l)))break}return{segs,base:l}}
// o cubo já está neste padrão? devolve o giro do topo que falta ('' se nenhum) ou null
function jaEsta(l,it){for(const u of MU){const t=u?giro(l,u):l,s=cores(t);if(meta(it)(s))return null;if(meta(it)(cores(roda(t,it.alg))))return u}return null}
// a própria sequência, feita no cubo resolvido, forma o padrão? então dá para repetir sem preparar
const VAIVEM={},vaivem=it=>VAIVEM[it.id]??=jaEsta(roda(IDENT,it.alg),it)!==null;
// giros que levam o cubo, como está, a uma cruz de exatamente n giros
function levaCruz(l,n){const s=cores(l),d=distCruz(s);if(d===n)return[];if(d===0){for(;;){const e=casoCruz(n);if(distCruz(roda(s,e))===n)return e}}for(let k=1;k<9;k++)for(let i=0;i<500;i++){const e=embaralha(k);if(distCruz(roda(s,e))===n)return e}return embaralha(8)}
const limpa=a=>{const o=[];for(const t of a){const l=o[o.length-1];if(l&&face(l)===face(t)){o.pop();const r=tok(face(t),voltas(l)+voltas(t));if(r)o.push(r)}else o.push(t)}return o};
function embaralha(n=20){const o=[];while(o.length<n){const f='URFDLB'[Math.random()*6|0],a=o[o.length-1],b=o[o.length-2];if(a&&face(a)===f||b&&face(b)===f&&T[f][0]===T[face(a)][0])continue;o.push(tok(f,1+(Math.random()*3|0)))}return o}
// embaralhamento em que a cruz ótima tem exatamente n giros
function casoCruz(n){const S=["R U R'","R U' R'","R U2 R'","F' U F","F' U' F","L' U L","L' U' L","L U L'","L U' L'","B U B'","R' U R","R' U2 R","F U F'"];for(;;){const a=[];for(let i=0;i<4;i++)a.push(...sorte(S).split(' '),sorte(['U',"U'",'U2']));const e=limpa([...a,...embaralha(n>5?n+4:n)]);if(distCruz(roda(PRONTO,e))===n)return e}}
// ---------- resolução completa, usando os casos completos que a pessoa já sabe ----------
function resolve(s,sabe=()=>false){const P=[];const faz=(fase,nome,id,m)=>{m=limpa(m);s=roda(s,m);P.push({fase,nome,id,m})};
 {const m=resolveCruz(s);if(m.length)faz('Cruz','A cruz branca embaixo','c'+Math.min(7,Math.max(3,m.length)),m)}
 const F=de('f2l');for(let v=0;v<9;v++){const feitas=k=>[0,1,2,3].filter(i=>vagaOk(k,i)).length,n0=feitas(s);if(n0===4)break;let b=null;
  const tenta=(c,o)=>{if(!b||c<b.c)b={c,...o}};
  for(const y of[0,1,3,2]){const s1=y?giro(s,tok('y',y)):s;if(vagaOk(s1,0))continue;for(const u of MU){const s2=u?giro(s1,u):s1,k=[...Y(y),...(u?[u]:[])];for(const id of F){const a=lista(ITENS[id].alg);if(!CHF[id])CHF[id]=parPos(cores(caso(ITENS[id]).l));if(CHF[id]!==parPos(s2))continue;tenta(k.length*1.2+a.length,{id,m:[...k,...a]})}}}
  if(b){faz('F2L',`Par ${n0+1} de 4: ${ITENS[b.id].nome.toLowerCase()}`,b.id,b.m);continue}
  for(const y of[0,1,3,2]){const s1=y?giro(s,tok('y',y)):s;if(vagaOk(s1,0))continue;const top=t=>{let n=0;for(let k=0;k<4;k++){const r=k?giro(t,tok('y',k)):t;if(!vagaOk(r,0)){const p=par(r);n=Math.max(n,(FL[p.q[0]].p[1]===1)+(FL[p.m[0]].p[1]===1))}}return n};for(const a of["R U R'","R U' R'","F' U' F"]){const t=roda(s1,a);if(!temCruz(t)||feitas(t)<n0)continue;tenta(10-top(t)*4+(y?1:0),{m:[...Y(y),...a.split(' ')]})}}
  faz('F2L',`Par ${n0+1} de 4: tira da vaga errada`,null,b.m)}
 const acha=(ids,fim)=>{for(const id of ids)for(const u of MU){const m=[...(u?[u]:[]),...lista(ITENS[id].alg)];if(fim(roda(s,m)))return[id,m]}};
 if(!temOLL(s)){const c=acha(de('oll'),temOLL);if(sabe(c[0])||ESS_O.includes(c[0]))faz('OLL',ITENS[c[0]].nome,...c);else{const e=acha(ESS_O.slice(0,3),meta(ITENS['e-L']));if(e)faz('OLL','Cruz amarela: '+ITENS[e[0]].nome,...e);const q=!temOLL(s)&&acha(ESS_O.slice(3),temOLL);if(q)faz('OLL','Quinas: '+ITENS[q[0]].nome,...q)}}
 if(!montadoAUF(s)){const c=acha(de('pll'),montadoAUF);if(sabe(c[0])||ESS_P.includes(c[0]))faz('PLL',ITENS[c[0]].nome,...c);else{const lu=t=>['F','R','B','L'].every((f,i)=>t[at(['UFL','UFR','UBR','UBL'][i],f)]===t[at(['UFR','UBR','UBL','UFL'][i],f)]);const q=acha(['pT','pY'],lu);if(q)faz('PLL','Quinas: '+ITENS[q[0]].nome,...q);const e=!montadoAUF(s)&&acha(['pUa','pUb','pH','pZ'],montadoAUF);if(e)faz('PLL','Meios: '+ITENS[e[0]].nome,...e)}}
 for(const u of['U',"U'",'U2'])if(!montado(s)&&montado(giro(s,u)))faz('PLL','Alinha o topo',null,[u]);
 return P}
const CHF={},parPos=s=>{const{q,m,f}=par(s);return q.find(i=>s[i]==='w')+','+m.find(i=>s[i]===f)};
// ---------- repetição espaçada ----------
const DIAS=[0,1,3,7,15,30],hoje=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
function nota(x,certo,ms){const h=hoje(),b=x&&x.b||0;const n=certo?(b&&x.due>h?b:Math.min(5,b+1)):1;return{b:n,due:h+(certo?DIAS[n]:1),n:(x&&x.n||0)+1,ok:(x&&x.ok||0)+(certo?1:0),best:certo&&ms>600?Math.min(ms,x&&x.best||1e9):x&&x.best||0,ini:x&&x.ini||h,u:Date.now()}}
// sessão do dia: revisar o que venceu (o mais fraco antes), aprender um novo e misturar o que já sabe
function sessao(P,extra){const h=hoje(),k=Object.keys(P).filter(i=>ITENS[i]&&P[i].b),rev=k.filter(i=>P[i].due<=h).sort((a,b)=>P[a].b-P[b].b||P[a].due-P[b].due).slice(0,12);
 const feitos=k.filter(i=>P[i].ini===h).length,nv=TRILHA.filter(i=>!k.includes(i)).slice(0,extra?1:Math.max(0,(rev.length>8?1:2)-feitos));
 return{rev,nv}}
