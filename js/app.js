{const $=i=>document.getElementById(i);
// ---------- progresso ----------
let P={},TP=[],mao=true,fila=[];
try{const d=JSON.parse(localStorage.cfop1||'null');if(d){P=d.P||{};TP=d.TP||[];mao=d.mao2!==false;fila=(d.fila||[]).filter(i=>ITENS[i])}}catch(e){}
const guarda=()=>{try{localStorage.cfop1=JSON.stringify({P,TP:TP.slice(-1000),mao2:mao,fila})}catch(e){}};
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
// ---------- desenho dos padrões ----------
const HX=TINTA,CZ='var(--cz)';
const corDe=(c,i)=>c.visto.has(c.l[i])?HX[COR[FL[c.l[i]].f]]:null;
function plano(id){const it=ITENS[id],c=caso(it),R=(x,y,w,h,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.500" fill="${k}"/>`;let o='<rect x="8" y="8" width="62" height="62" rx="7" fill="#101013"/>';
 for(let r=0;r<3;r++)for(let k=0;k<3;k++)o+=R(11+k*19,11+r*19,18,18,corDe(c,IDX[[k-1,1,r-1]+'|'+V.U])||'var(--cz)');
 for(let n=0;n<3;n++){const e=(p,f,...a)=>{const k=corDe(c,IDX[p+'|'+V[f]]);const am=it.t==='pll'?k:it.t==='oll'&&COR[FL[c.l[IDX[p+'|'+V[f]]]].f]==='y'?HX.y:null;if(am)o+=R(...a,am)};e([n-1,1,1],'F',11+n*19,72,18,6);e([n-1,1,-1],'B',11+n*19,0,18,6);e([1,1,n-1],'R',72,11+n*19,6,18);e([-1,1,n-1],'L',0,11+n*19,6,18)}
 return`<svg viewBox="0 0 78 78" aria-hidden="true">${o}</svg>`}
function iso(id){const c=caso(ITENS[id]),S=(x,y,z)=>`${(42+(x-z)*12).toFixed(1)},${(41+(x+z)*6.6-y*13.2).toFixed(1)}`;let o=`<path d="M${[[-1.5,1.5,-1.5],[1.5,1.5,-1.5],[1.5,-1.5,-1.5],[1.5,-1.5,1.5],[-1.5,-1.5,1.5],[-1.5,1.5,1.5]].map(p=>S(...p)).join('L')}Z" fill="#101013" stroke="#101013" stroke-width="3" stroke-linejoin="round"/>`;
 FL.forEach((f,i)=>{if(!'UFR'.includes(f.f))return;const a=[0,1,2].filter(k=>!V[f.f][k]),q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{const p=f.p.map((x,k)=>x+V[f.f][k]*.5);p[a[0]]+=u*.46;p[a[1]]+=v*.46;return S(...p)});o+=`<path d="M${q.join('L')}Z" fill="${corDe(c,i)||CZ}"/>`});return`<svg viewBox="0 0 84 84" aria-hidden="true">${o}</svg>`}
const mini=id=>{const t=ITENS[id].t;return t==='cruz'?`<b>${ITENS[id].n}</b>`:t==='f2l'?iso(id):plano(id)};
const titulo=it=>it.t==='f2l'?`${it.nome} ${it.k}`:it.t==='pll'?`PLL ${it.nome}`:it.nome;
const curto=it=>it.t==='f2l'?`Par ${it.k}`:it.t==='cruz'?'giros':it.nome;
// ---------- palavras ----------
const LUG={R:'Direita',L:'Esquerda',U:'Topo',D:'Base',F:'Frente',B:'Fundo',M:'Fatia do meio',r:'Direita com o meio',l:'Esquerda com o meio',f:'Frente com o meio',x:'Cubo inteiro',y:'Cubo inteiro'},DIR={R:['para cima','para baixo'],L:['para baixo','para cima'],U:['para a esquerda','para a direita'],D:['para a direita','para a esquerda'],F:['como o relógio','ao contrário do relógio'],B:['com o topo indo para a esquerda','com o topo indo para a direita'],M:['para baixo','para cima'],x:['para cima','para baixo'],y:['para a esquerda','para a direita']};
const fala=t=>{const f=face(t),D=DIR[f]||DIR[f.toUpperCase()];return`${LUG[f]} ${voltas(t)===2?'duas vezes':D[voltas(t)===1?0:1]}`};
// desenho do giro: o cubo visto de frente, com a parte que mexe acesa e a direção
const giroSvg=t=>{const f=face(t),q=voltas(t),pos=q!==3,on=(x,y)=>({R:x===2,L:x===0,M:x===1,U:y===0,D:y===2,r:x>0,l:x<2})[f]??f!=='B';let o='';if(f==='B')o+='<path d="M9 1.500h29q2.500 0 2.500 2.500v29" fill="none" stroke="var(--acc)" stroke-width="3.600" stroke-linecap="round"/>';if(f==='f')o+='<path d="M9 1.500h29q2.500 0 2.500 2.500v29" fill="none" stroke="var(--acc)" stroke-width="3.600" stroke-linecap="round" opacity=".6"/>';
 for(let y=0;y<3;y++)for(let x=0;x<3;x++)o+=`<rect x="${3+x*11}" y="${6+y*11}" width="10" height="10" rx="2" fill="var(--cz)"/>`;
 // a parte que mexe é uma placa inteira, para a seta ficar nítida
 {const c=[];for(let y=0;y<3;y++)for(let x=0;x<3;x++)if(on(x,y))c.push([x,y]);if(c.length){const X=c.map(k=>k[0]),Y=c.map(k=>k[1]),x0=Math.min(...X),y0=Math.min(...Y);o+=`<rect x="${3+x0*11}" y="${6+y0*11}" width="${(Math.max(...X)-x0+1)*11-1}" height="${(Math.max(...Y)-y0+1)*11-1}" rx="2.500" fill="var(--acc)"/>`}}
 const S=(d,k='#0c0c0e')=>o+=`<path d="${d}" fill="none" stroke="${k}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`,dois=q===2;
 const seta=(x,y,ang)=>{o+=`<g transform="translate(${x} ${y}) rotate(${ang})">`;S('M-11 0H11M6-4.500 11 0 6 4.500'+(dois?'M-1-4.500 4 0-1 4.500':''));o+='</g>'};
 const X={R:30,L:8,M:19,r:24.5,l:13.5,x:19}[f],Yy={U:11,D:33,y:22}[f];
 if(X!=null)seta(X,22,'Rrx'.includes(f)===pos?-90:90);else if(Yy!=null)seta(19,Yy,'Uy'.includes(f)===pos?180:0);
 else if(f==='B'){o+=`<g transform="translate(19 22) rotate(${pos?180:0})">`;S('M-8 0H8M4-4 8 0 4 4'+(dois?'M-2-4 2 0-2 4':''),'var(--ink)');o+='</g>'}
 else{o+=`<g transform="translate(19 22)${pos?'':' scale(-1 1)'}">`;S('M-7.500 5A9 9 0 1 1 7.500 5M12 2.500 7.500 5.500 5 .8');if(dois)o+='<text y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#0c0c0e">2</text>';o+='</g>'}
 return`<svg viewBox="0 0 42 41" aria-hidden="true">${o}</svg>`};
const seq=(bl,i=-1)=>{let n=0;return`<div class="seq">${bl.map(b=>`<span>${b.map(t=>{const k=n++;return`<i class="${i<0?'':k<i?'f':k===i?'a':''}" aria-label="${fala(t)}">${giroSvg(t)}<b>${t}</b></i>`}).join('')}</span>`).join('')}</div>`};
const grande=t=>`<div class="big">${giroSvg(t)}<h1>${fala(t)}</h1></div>`;
const pedacos=m=>{const o=[];for(let i=0;i<m.length;i+=4)o.push(m.slice(i,i+4));return o};
// voz do aparelho, para as duas mãos ficarem no cubo
let voz=false;try{voz=localStorage.cfopvoz==='1'}catch(e){}
const temVoz='speechSynthesis'in window,cala=()=>{try{temVoz&&speechSynthesis.cancel()}catch(e){}},diz=s=>{if(!voz||!temVoz)return;cala();const u=new SpeechSynthesisUtterance(s);u.lang='pt-BR';speechSynthesis.speak(u)};
const botVoz=f=>temVoz?[voz?'Desligar voz':'Ligar voz',()=>{voz=!voz;try{localStorage.cfopvoz=voz?'1':'0'}catch(e){}cala();f()}]:null;
// um giro por vez: o cubo demonstra, a pessoa faz no dela e avança
function passos(o){o.tela(0);cena.set(o.l,o.visto||null);olhaCima();const segs=o.segs||[{nome:o.t,m:o.bl?null:o.mv,bl:o.bl,visto:o.visto||null}],L=[];
 for(const s of segs)for(const b of s.bl||pedacos(s.m))b.forEach((t,j)=>L.push({t,b,j,s}));const v=vez;let ultimo;
 const vai=i=>{$('barra').style.visibility='visible';$('barra').style.setProperty('--w',i/L.length*100+'%');$('sub').textContent=L.length?`${Math.min(i+1,L.length)} de ${L.length}`:'';if(i>=L.length){cena.seta('');return o.fim()}const{t,b,j,s}=L[i],nm=BLOCO[b.join(' ')];if(s!==ultimo){ultimo=s;cena.set(cena.l,s.visto)}cena.seta(t);cena.previa(t);diz(fala(t));
  const anda=async(g,k)=>{ACT={};await cena.gira(g);if(o.mao)sei(cena.l);if(v===vez)vai(k)};
  pe(`<p class="soft">${s.nome}${!i&&o.mao?'. '+ponta(o.l):''}</p>${grande(t)}${seq([b],j)}${nm&&s.bl?`<p class="soft" style="font-size:14px">Este bloco se chama ${nm}</p>`:''}`,[['Fiz, próximo',()=>anda(t,i+1)]],[i?['Voltar',()=>anda(inverso([L[i-1].t])[0],i-1)]:null,botVoz(()=>vai(i)),...(o.aux||[])].filter(Boolean))};vai(0)}
// ---------- tela ----------
let cena=null;try{cena=Cena($('cv'))}catch(e){$('ver').hidden=true}
if(!cena)cena={set(l){this.l=l},gira(t){this.l=giro(this.l,t);return Promise.resolve()},seta(){},casa(){},olha(){},conclui(){},embaixo(){return false},l:IDENT};
// a tela não apaga durante o treino
let vigia=null;const acorda=async s=>{try{if(s&&!vigia&&navigator.wakeLock){vigia=await navigator.wakeLock.request('screen');vigia.addEventListener('release',()=>vigia=null)}else if(!s&&vigia){vigia.release();vigia=null}}catch(e){}};
let tela='home',sair=null,vez=0,cam=null;const fechaCam=()=>{if(cam){cam.getTracks().forEach(t=>t.stop());cam=null}};
const mostra=(q,o={})=>{tela=q;for(const i of['palco','pe'])$(i).hidden=!!o.lista||!!o.crono||!!o.ler;$('corpo').hidden=!o.lista;$('crono').hidden=!o.crono;$('leitor').hidden=!o.ler;if(!o.ler)fechaCam();$('topo').hidden=q==='home';$('marca').hidden=q!=='home';cena.calmo=q==='home';acorda(q!=='home'&&q!=='lista');$('x').textContent=o.x||'Sair';$('barra').style.visibility=o.w==null?'hidden':'visible';$('barra').style.setProperty('--w',(o.w||0)*100+'%');$('sub').textContent=o.sub||'';cala();$('ver').hidden=!o.ver;cena.livre=!!o.livre;cena.aoGirar=o.livre||null;sair=o.sair||home;vez++};
let ACT={};
const pe=(txt,ac,aux=[])=>{$('txt').innerHTML=txt;ACT={};const b=(a,k,c)=>{ACT[k]=a[1];return`<button data-k="${k}" class="${c}">${a[0]}</button>`};$('acoes').innerHTML=(ac.length===2?`<div class="dois">${b(ac[0],0,'go vaz')}${b(ac[1],1,'go')}</div>`:ac.length?b(ac[0],0,'go'):'')+(aux.length?`<div class="aux" style="margin-top:8px">${aux.map((a,i)=>b(a,'a'+i,'')).join('')}</div>`:'')};
$('acoes').onclick=e=>{const b=e.target.closest('button');if(b&&ACT[b.dataset.k])ACT[b.dataset.k]()};
$('x').onclick=()=>sair();$('ver').onclick=()=>{const c=cena.embaixo();c?cena.casa():cena.olha(-.62);$('ver').textContent=c?'Ver embaixo':'Ver em cima'};
const olhaCima=()=>{cena.casa();$('ver').textContent='Ver embaixo'};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;if(e.key==='Escape'&&tela!=='home')return sair();if(e.key===' '&&tela!=='tempo'&&tela!=='ler'&&!e.target.closest('button')){const f=ACT[1]||ACT[0];if(f){e.preventDefault();f()}}});
// ---------- início ----------
const nv=id=>P[id]?P[id].b:0,som=a=>a.reduce((x,y)=>x+y,0);
function home(){const s=sessao(P),q=[...new Set([...fila,...s.rev])],n=q.length+s.nv.length,prox=TRILHA.find(i=>!nv(i)),vit=ITENS[s.nv.find(i=>ITENS[i].alg)||prox&&ITENS[prox].alg&&prox||'o27'],c=caso(vit);mostra('home');cena.set(c.l,c.visto);olhaCima();
 const pt=[];if(q.length)pt.push(`${q.length} para revisar`);if(s.nv.length)pt.push(`${s.nv.length} ${s.nv.length>1?'novos':'novo'}`);
 pe(`<h1>${n?pt.join(', '):'Treino de hoje feito'}</h1><p class="soft">${s.nv.length?'Novo: '+s.nv.map(i=>titulo(ITENS[i])).join(' e '):prox?`Próximo: ${titulo(ITENS[prox])}`:'Você já viu todos os padrões.'}</p>`,[n?['Treinar',()=>treina(q,s.nv)]:prox?['Aprender mais um',()=>treina([],sessao(P,1).nv)]:['Treinar misturado',()=>treina(mistura(Object.keys(P)),[])]]);
 $('acoes').insertAdjacentHTML('beforeend',`<div id="fases" style="margin-top:18px">${FASES.map(([n,l],i)=>`<button data-k="f${i}">${n}<small>${l.filter(nv).length} de ${l.length}</small><em style="--w:${som(l.map(nv))/l.length/5*100}%"></em></button>`).join('')}</div><div class="dois" style="margin-top:14px"><button class="vaz" data-k="m">Escanear cubo</button><button class="vaz" data-k="t">Cronômetro</button></div><button class="liga" role="switch" aria-checked="${mao}" data-k="h" style="margin-top:6px">Treinar com o cubo na mão</button>`);
 FASES.forEach((_,i)=>ACT['f'+i]=()=>lista_(i));ACT.m=()=>montar();ACT.t=tempo;ACT.h=()=>{mao=!mao;guarda();home()}}
const mistura=l=>l.filter(i=>ITENS[i]).map(i=>[Math.random()+nv(i)*.12,i]).sort((a,b)=>a[0]-b[0]).slice(0,10).map(x=>x[1]);
// ---------- lista e padrão ----------
function lista_(i){const[n,l]=FASES[i],gr={};l.forEach(k=>(gr[ITENS[k].g]=gr[ITENS[k].g]||[]).push(k));mostra('lista',{lista:1,x:'Voltar'});const v=l.filter(nv);
 $('corpo').innerHTML=`<div><h1>${n}</h1><p class="soft" style="margin-top:6px">Toca no padrão que você quer treinar.</p></div>${v.length>1?'<button class="go vaz" data-mix>Treinar misturado os que já vi</button>':''}`+Object.entries(gr).map(([g,k])=>`<section><h3>${g}</h3><div class="tiles">${k.map(id=>`<button class="tile" data-id="${id}">${mini(id)}${curto(ITENS[id])}<em style="--w:${nv(id)*20}%"></em></button>`).join('')}</div></section>`).join('');
 $('corpo').scrollTop=0;$('corpo').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.mix!=null)return treina(mistura(v),[],()=>lista_(i));const y=$('corpo').scrollTop;padrao(b.dataset.id,()=>{lista_(i);$('corpo').scrollTop=y})}}
const FASE=t=>FASES.findIndex(f=>f[1].some(i=>ITENS[i].t===t));
function padrao(id,volta){const it=ITENS[id];volta=volta||(()=>lista_(FASE(it.t)));if(it.t==='cruz')return treina([id],[],volta,1);const c=caso(it),ap=()=>treina([],[id],()=>padrao(id,volta)),me=()=>treina([id],[],()=>padrao(id,volta),1);mostra('padrao',{x:'Voltar',sair:volta,ver:it.t==='f2l',sub:['Novo','Aprendendo','Aprendendo','Firme','Dominado','Dominado'][nv(id)]});cena.set(c.l,c.visto);olhaCima();
 pe(`<h1>${titulo(it)}</h1><p class="soft">${ver(it)}</p>${P[id]&&P[id].best?`<p class="soft">Melhor tempo: ${seg(P[id].best)} s</p>`:''}`,nv(id)?[['Rever a aula',ap],['Treinar de memória',me]]:[['Aprender passo a passo',ap]],nv(id)?[]:[['Já sei, treinar de memória',me]])}
// ---------- treino: um cartão por vez ----------
let S=null;
// como está o cubo da mão agora; null = o app não sabe
let real=null;try{const d=JSON.parse(localStorage.cfopr||'null');if(d&&d.length===54)real=d}catch(e){}
const sei=l=>{real=l;try{l?localStorage.cfopr=JSON.stringify(l):localStorage.removeItem('cfopr')}catch(e){}};
const naMao=()=>mao&&!(S&&S.tela);
const ponta=l=>`Amarelo em cima, ${NOME[centro(cores(l),'F')]} na frente.`;
// entrega o estado do cubo a quem pediu, perguntando só quando não sabe ou quando a sessão começa
function estado(segue_){if(!naMao())return segue_(null);if(S.conf&&real)return segue_(real);
 const usa=l=>{sei(l);S.conf=1;segue_(l)},ler_=()=>{alvo={volta:S.volta,depois:usa};ler(null,1)};
 const perg=()=>{T_();cena.set(IDENT,null);olhaCima();pe(`<h1>Como está o seu cubo?</h1><p class="soft">O app parte de como ele está agora e te leva até o próximo padrão, um giro por vez.</p>`,[['Embaralhado',ler_],['Montado',()=>usa(IDENT)]],[['Treinar só na tela',()=>{S.tela=1;segue_(null)}]])};
 if(!real)return perg();T_();cena.set(real,null);olhaCima();pe(`<h1>Seu cubo está assim?</h1><p class="soft">${ponta(real)} Foi como ele ficou da última vez.</p>`,[['Mudou',perg],['Está assim',()=>usa(real)]],[['Treinar só na tela',()=>{S.tela=1;segue_(null)}]])}
// leva do estado atual até o padrão e devolve o cenário já montado
function levaAte(l,it,u,fim,t){const k=caminho(l,it),ini=[...inverso(it.alg),...(u?[u]:[])],visto=visiveis(it,k.base),alvo_=roda(k.base,ini),pronto=()=>{sei(alvo_);fim({l:alvo_,visto})};
 passos({segs:[...k.segs.map(s=>({...s,nome:'Arrumando o cubo: '+s.nome[0].toLowerCase()+s.nome.slice(1),visto:null})),{nome:t||'Formando o padrão',m:ini,visto}],l,mao:1,tela:()=>T_(),fim:pronto,aux:[['Já está no padrão',pronto]]})}
function treina(rev,nov,volta,solto){const fimCruz=(x,y)=>(ITENS[x].t==='cruz')-(ITENS[y].t==='cruz');rev=[...rev].sort(fimCruz);nov=[...nov].sort(fimCruz);S={q:[...rev.map(id=>({id,m:'rever'})),...nov.map(id=>({id,m:ITENS[id].t==='cruz'?'rever':'novo'}))],i:0,certos:0,feitos:0,volta:volta||home,solto,tot:0};S.tot=S.q.length;cartao()}
const prog=()=>S.solto?null:Math.min(1,S.i/S.q.length);
const T_=(o={})=>mostra('treino',{w:prog(),sub:S.solto?(S.feitos?`${S.certos} de ${S.feitos}`:''):`${Math.min(S.i+1,S.q.length)} de ${S.q.length}`,sair:S.volta,...o});
function cartao(){const k=S.q[S.i];if(!k)return fim();k.m==='novo'?aprende(k.id):ITENS[k.id].t==='cruz'?cruz(k):lembra(k)}
const segue=()=>{if(S.solto){S.q.push({...S.q[S.i]})}S.i++;cartao()};
function fim(){mostra('fim',{sair:home});cena.set(IDENT,null);olhaCima();const prox=TRILHA.find(i=>!nv(i));pe(`<h1>${S.feitos?`${S.certos} de ${S.feitos} sem olhar`:'Feito'}</h1><p class="soft">O que você errou volta amanhã. O que acertou demora mais para voltar.</p>`,[['Concluir',S.volta]],prox&&S.volta===home?[['Aprender mais um',()=>treina([],[prox])]]:[])}
// aula: onde aparece, chegar nele, entender, fazer junto, fazer sozinho, lembrar
const FASES_=['Cruz','F2L','OLL','PLL'],ONDE={f2l:'Aparece depois da cruz branca. Você procura no topo uma quina com branco e o meio que tem as outras duas cores dela, e encaixa os dois juntos.',eo:'Aparece quando as duas camadas de baixo estão prontas. Você olha só os meios do topo e forma a cruz amarela.',oll:'Aparece quando as duas camadas de baixo estão prontas. O amarelo do topo forma um desenho, e a sequência deixa o topo todo amarelo.',pll:'É o fim da montagem: o topo já está todo amarelo e só falta pôr as peças de cima no lugar.'};
function aprende(id,desde=0,c0){const it=ITENS[id],bl=blocos(it.alg),mv=bl.flat();let c=c0||caso(it);
 const chega=(fim,t)=>estado(l=>{if(!l){c=caso(it);return fim()}levaAte(l,it,'',k=>{c=k;fim()},t)});
 [onde,()=>chega(entender),junto,()=>sozinho(1)][desde]();
 function onde(){T_({ver:it.t==='f2l'});cena.set(c.l,c.visto);olhaCima();const k=FASE(it.t);pe(`<p class="soft trilho">${FASES_.map((n,i)=>i===k?`<b>${n}</b>`:n).join('<span>›</span>')}</p><h1>${titulo(it)}</h1><p class="soft">${ONDE[it.t]}</p><p>${naMao()?'Agora vamos deixar o seu cubo exatamente assim.':ver(it)}</p>`,[[naMao()?'Chegar neste padrão':'Continuar',()=>chega(entender)]])}
 function entender(){T_({ver:it.t==='f2l'});cena.set(c.l,c.visto);olhaCima();const id_=IDEIA[id]||(it.t==='f2l'?(bl.filter(x=>x[0][0]!=='U').length===1?'Um encaixe só: a vaga abre, a peça entra, a vaga fecha.':'Primeiro as duas peças se ajeitam no topo. O último bloco é um encaixe direto, igual aos quatro básicos.'):`São ${bl.length} blocos curtos. Guarda um movimento de cada vez, não letra por letra.`);
  pe(`<p class="soft">${naMao()?'Seu cubo tem que estar igual a este':'Este é o padrão'}</p><h1>${titulo(it)}</h1><p>${ver(it)}</p><p class="soft">${id_}</p>`,[['Resolver passo a passo',junto]],naMao()?[['Não ficou igual',()=>{sei(null);alvo={volta:S.volta,depois:l=>{sei(l);S.conf=1;chega(entender)}};ler(null,1)}]]:[])}
 function junto(){passos({t:'Resolvendo',bl,l:c.l,visto:c.visto,mao:naMao(),tela:()=>T_({ver:it.t==='f2l'}),fim:()=>pe(`<h1>Fechou</h1><p class="soft">Agora repete 3 vezes vendo a sequência inteira.${naMao()?' Antes de cada uma, o app te leva de volta ao padrão.':''}</p>`,[['Ver de novo',()=>chega(junto,'Voltando ao padrão')],['Minha vez',()=>sozinho(1)]])})}
 function sozinho(n){chega(()=>{T_();cena.set(c.l,c.visto);olhaCima();const v=vez,seg_=()=>n<3?sozinho(n+1):lembra({id,novo:1,seg:0});pe(`<h1>Sua vez: ${n} de 3</h1>${seq(bl)}`,[['Fiz',async()=>{ACT={};for(const t of mv){await cena.gira(t,70);if(v!==vez)return}if(naMao())sei(cena.l);setTimeout(()=>{if(v===vez)seg_()},350)}]],[['Um giro por vez',()=>passos({t:`Repetição ${n} de 3`,bl,l:c.l,visto:c.visto,mao:naMao(),tela:()=>T_(),fim:seg_})]])},`Voltando ao padrão, repetição ${n} de 3`)}}
// lembrar: vê o padrão, faz, confere
function lembra(k){const it=ITENS[k.id],b=nv(k.id),mao_=naMao(),y=!mao_&&b>1?Math.random()*4|0:0,u=b>1?sorte(MU):'',sol=[...(u?[tok('U',-voltas(u))]:[]),...lista(it.alg)],bl=[...(u?[[tok('U',-voltas(u))]]:[]),...blocos(it.alg)],okk=meta(it);let t0=0,n=0,c=caso(it,y,u);
 if(mao_)return estado(l=>l?levaAte(l,it,u,k_=>{c=k_;pergunta()}):lembra(k));
 pergunta();
 function pergunta(){T_({ver:it.t==='f2l',livre:mao_?null:async()=>{n++;if(okk(cores(cena.l)))resp(true,performance.now()-t0);else if(n===1)botoes()}});cena.set(c.l,c.visto);olhaCima();t0=performance.now();n=0;botoes()}
 function botoes(){pe(`<h1>${k.novo?'Sem olhar':'Qual é a sequência?'}</h1><p class="soft">${n?'Continua até fechar o padrão.':(mao_?'Resolve no seu cubo, sem ver a sequência.':'Arrasta as camadas aqui na tela.')}</p>`,[['Fiz',()=>resp(null,performance.now()-t0)]],[['Não lembro',()=>resp(false)],...(n?[['Recomeçar',pergunta]]:[])])}
 function resp(certo,ms){T_();const v=vez;if(certo!==true)cena.set(c.l,c.visto);cena.seta('');const h=`<h1>${certo?`Certo em ${seg(ms)} s`:titulo(it)}</h1>${seq(bl)}${u&&!certo?'<p class="soft">O primeiro giro só põe o padrão na posição.</p>':''}`;
  if(certo===null){pe(h+(mao_?'<p class="soft">Seu cubo ficou como o da tela?</p>':''),[[mao_?'Não ficou':'Errei',()=>{if(mao_)sei(null);da(false)}],[mao_?'Ficou igual':'Acertei',()=>{if(mao_)sei(roda(c.l,sol));da(true,ms)}]]);(async()=>{await new Promise(r=>setTimeout(r,250));for(const t of sol){if(v!==vez)return;await cena.gira(t,110)}})()}
  else if(certo)pe(h,[['Próximo',()=>da(true,ms)]]);else pe(h,[['Fazer junto de novo',()=>{da(false,0,1);aprendeDe()}]])}
 function aprendeDe(){if(u){const g=tok('U',-voltas(u));return passos({t:'Pondo na posição',mv:[g],l:c.l,visto:c.visto,mao:mao_,tela:()=>T_(),fim:()=>aprende(k.id,2,{l:cena.l,visto:c.visto})})}aprende(k.id,2,c)}
 function da(certo,ms,fica){S.feitos++;if(certo)S.certos++;
  if(k.novo){k.seg=certo?k.seg+1:0;if(k.seg>=2){P[k.id]=nota(P[k.id],true,ms);fila=fila.filter(i=>i!==k.id);guarda();return segue()}if(fica)return;return certo?lembra({...k}):aprende(k.id,3)}
  P[k.id]=nota(P[k.id],certo,ms);fila=fila.filter(i=>i!==k.id);guarda();if(fica)return;if(!certo&&!S.solto&&!k.volta)S.q.push({id:k.id,m:'rever',volta:1});segue()}}
// cruz: planejar tudo antes de girar
function cruz(k){const it=ITENS[k.id],visto=visiveis(it,IDENT),mao_=naMao();let l,sol,n=0,ult='';
 estado(l0=>{if(!l0&&mao_)return cruz(k);const e=l0?levaCruz(l0,it.n):casoCruz(it.n),de=l0||IDENT;l=roda(de,e);sol=resolveCruz(cores(l));if(!l0||!e.length)return pergunta();const ok_=()=>{sei(l);pergunta()};passos({segs:[{nome:montado(cores(de))?'Embaralhando para a cruz':'Preparando a cruz',m:e,visto:null}],l:de,mao:1,tela:()=>T_(),fim:ok_,aux:[['Já fiz tudo',ok_]]})});
 function pergunta(){T_({ver:1,livre:mao_?null:t=>{if(face(t)!==ult)n++;ult=face(t);if(temCruz(cores(cena.l)))resp(n<=it.n+2,n);else if(n===1)botoes()}});cena.set(l,visto);olhaCima();n=0;ult='';botoes()}
 function botoes(){pe(`<h1>Cruz em ${it.n} giros</h1><p class="soft">Os quatro meios brancos vão para baixo, cada um encostado no centro da outra cor dele. Arrasta o cubo para olhar em volta e pensa o caminho antes de girar.</p>`,[['Fiz sozinho',()=>resp(null)],['Me ensina',ensina]],n?[['Recomeçar',pergunta]]:[])}
 function da(c){S.feitos++;if(c)S.certos++;P[k.id]=nota(P[k.id],c,0);fila=fila.filter(i=>i!==k.id);guarda();segue()}
 function ensina(){passos({t:'Montando a cruz branca embaixo',mv:sol,l,visto,mao:mao_,tela:()=>T_({ver:1}),fim:()=>{T_({ver:1});cena.olha(-.62);pe(`<h1>Cruz pronta</h1><p class="soft">Ela fica embaixo, com os lados batendo com os centros. Na próxima, tenta achar o caminho antes de pedir ajuda.</p>`,[['Próximo',()=>da(false)]],mao_?[['Terminar de montar',()=>guia(real)]]:[])}})}
 function resp(certo,q){T_({ver:1});const v=vez,toca=async()=>{cena.set(l,visto);for(const t of sol){await new Promise(r=>setTimeout(r,250));if(v!==vez)return;await cena.gira(t,260)}};if(!q)toca();
  const h=`<h1>${q?(certo?`Certo, em ${q} giros`:`Saiu em ${q} giros`):'Melhor solução'}</h1>${seq([sol])}<p class="soft">${q?`O mínimo aqui é ${it.n}.`:`Conta como acerto se a sua usou até ${it.n+2} giros.`}</p>`,fecha=c=>{if(mao_)sei(null);da(c)};
  if(certo===null)pe(h,[['Errei',()=>fecha(false)],['Acertei',()=>fecha(true)]],[['Ver de novo',toca]]);else pe(h,[['Próximo',()=>da(!!certo)]],[['Ver a solução',toca]])}}
// ---------- montar o cubo inteiro ----------
const andam={get:()=>{try{const d=JSON.parse(localStorage.cfopm||'null');return d&&d.l.length===54?d:null}catch(e){return null}},set:d=>{try{d?localStorage.cfopm=JSON.stringify(d):localStorage.removeItem('cfopm')}catch(e){}}};
let alvo=null;
function montar(){alvo=null;const d=andam.get();mostra('montar',{});cena.set(IDENT,null);olhaCima();
 pe(`<h1>Montar o cubo</h1><p class="soft">Mostra as 6 faces para a câmera e segue giro por giro. Se ele já está montado, o app dita um embaralhamento.</p>`,[['Já está montado',()=>guia()],['Escanear',()=>ler(null,1)]],d?[['Continuar de onde parei',()=>guia(d.l,d.a,d.i,d.R)]]:[])}
function guia(lido,a0,i0,R0){const e=lido?null:embaralha(),s0=lido||roda(IDENT,e),R=R0||resolve(cores(s0),id=>nv(id)>=3),tot=som(R.map(p=>p.m.length));mostra('montar',{ver:1});cena.set(s0,null);olhaCima();
 if(a0!=null){cena.set(roda(s0,[...R.slice(0,a0).flatMap(p=>p.m),...R[a0].m.slice(0,i0)]),null);vai(a0,i0)}
 else if(lido)pe(`<h1>Segura assim</h1><p class="soft">Amarelo em cima, verde na frente. São ${R.flatMap(x=>x.m).filter(t=>face(t)!=='y').length} giros até montar.</p>`,[['Começar',()=>vai(0,0)]]);
 else{const ok_=()=>{sei(s0);mostra('montar',{ver:1});cena.set(s0,null);vai(0,0)};passos({t:'Embaralhando',mv:e,l:IDENT,mao:1,tela:()=>mostra('montar',{}),fim:ok_,aux:[['Já fiz tudo',ok_]]})}
 function vai(a,i){const p=R[a];if(p&&i<p.m.length)andam.set({l:s0,a,i,R});if(!p){andam.set(null);mostra('fim',{});cena.seta('');const q=R.flatMap(x=>x.m).filter(t=>face(t)!=='y').length;return pe(`<h1>Montado em ${q} giros</h1><p class="soft">Conforme você domina OLL e PLL completos, este guia passa a usar sequências mais curtas.</p>`,[['Montar outro',()=>montar()]])}
  if(i>=p.m.length)return vai(a+1,0);const antes=som(R.slice(0,a).map(x=>x.m.length))+i;mostra('montar',{w:antes/tot,sub:p.fase,ver:1});const v=vez,t=p.m[i],na=fila.includes(p.id),j0=Math.floor(i/6)*6;cena.seta(t);cena.previa(t);diz(fala(t));
  pe(`<p class="soft">${p.nome}</p>${grande(t)}${seq([p.m.slice(j0,j0+6)],i-j0)}`,[['Fiz, próximo',async()=>{ACT={};await cena.gira(t);sei(cena.l);if(v===vez)vai(a,i+1)}]],[...(antes?[['Voltar',async()=>{ACT={};const[x,y]=i?[a,i-1]:[a-1,R[a-1].m.length-1];await cena.gira(inverso([R[x].m[y]])[0]);sei(cena.l);if(v===vez)vai(x,y)}]]:[]),...(temVoz?[botVoz(()=>vai(a,i))]:[]),...(p.id?[[na?'No próximo treino':'Pôr no treino',()=>{fila=na?fila.filter(x=>x!==p.id):[...fila,p.id];guarda();vai(a,i)}]]:[])])}}
// ---------- ler o cubo pela câmera ----------
const PEGA={F:['verde','Amarelo em cima'],R:['laranja','Vira o cubo para a esquerda'],B:['azul','Vira para a esquerda'],L:['vermelho','Vira para a esquerda'],U:['amarelo','Verde embaixo'],D:['branco','Verde em cima']},VIZ={F:'UD',R:'UD',B:'UD',L:'UD',U:'BF',D:'FB'};
function ler(salvo,direto){const vazio=()=>FL.map(()=>null);let raw=salvo?salvo.raw:vazio(),fix=salvo?salvo.fix:vazio(),sc=classify(raw,fix),fi=0;const el=$('leitor'),est=c=>`--c:${c?HX[c]:'var(--line)'}`,cheia=f=>CELLS[f].every(i=>sc[i]),lembraLer=()=>{try{sessionStorage.cfopl=JSON.stringify({raw,fix})}catch(e){}},esquece=()=>{try{sessionStorage.removeItem('cfopl')}catch(e){}};
 const T=()=>mostra('ler',{ler:1,w:[...FACES].filter(cheia).length/6,sub:`${Math.min(6,fi+1)} de 6`,sair:()=>{esquece();const z=alvo;alvo=null;z?z.volta():montar()}});
 const cab=(h,p)=>`<div><h1>${h}</h1><p class="soft" style="margin-top:6px">${p}</p></div>`,prox=()=>{lembraLer();const n=[...FACES].findIndex(f=>!cheia(f));if(n<0)return rede();fi=n;captura()};
 const clica=m=>el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset;if(m[k.k])m[k.k](b);else if(k.i&&m.cor)m.cor(+k.i)};
 let tinta='w';const CICLO='wygbro',arq=e=>{const f=e.target.files&&e.target.files[0];if(f)abre(f)};el.onchange=arq;
 // câmera ao vivo com a grade por cima; onde ela não abre, o botão chama a câmera do aparelho
 function captura(aviso){T();const f=FACES[fi],v=vez,[c,p]=PEGA[f];
  const manual=()=>`<div class="lado"><span>${NOME[COR[VIZ[f][0]]]} em cima</span>${CELLS[f].map((i,n)=>`<button data-i="${i}" ${n===4?'disabled':''} class="${sc[i]==='w'?'w1':''}" style="${est(sc[i])}" aria-label="${sc[i]?NOME[sc[i]]:'vazio'}"></button>`).join('')}<span>${NOME[COR[VIZ[f][1]]]} embaixo</span></div>`;
  if(cam&&!aviso)return aoVivo();el.innerHTML=cab(`Centro ${c}`,aviso||p)+`<div id="quadro">${manual()}</div>`+(`<div class="tintas" role="group" aria-label="Pintar sem foto">${[...CICLO].map(c=>`<button data-k="tinta" data-c="${c}" aria-pressed="${c===tinta}" class="${c==='w'?'w1':''}" style="${est(c)}" aria-label="${NOME[c]}"></button>`).join('')}</div>`)+(cheia(f)?'<button class="go" data-k="ok">Próxima face</button>':'<button class="go" data-k="abrir">Abrir a câmera</button>')+`<div class="aux"><label>Escolher uma foto<input type="file" accept="image/*"></label></div>`;
  clica({abrir,ok:prox,tinta:b=>{tinta=b.dataset.c;captura(aviso)},cor:i=>{fix[i]=tinta;sc[i]=tinta;captura(aviso)}});}
 // câmera em tela cheia: encaixou a face na moldura e ficou parada, ele captura; tocar na tela também captura
 function aoVivo(){const f=FACES[fi],v=vez;let ant='',firme=0,preso=false,L=null,desde=performance.now();
  if(!$('vivo'))el.innerHTML=`<div id="vivo"><video autoplay playsinline muted></video><div id="mira"><div>${'<i></i>'.repeat(9)}</div></div><header><b></b><span></span></header><button data-k="sai">Sair</button><div id="feitas">${[...FACES].map(x=>`<button data-k="volta" data-f="${x}" aria-label="Face ${NOME[COR[x]]}"><i style="${est(COR[x])}"></i></button>`).join('')}</div></div>`;
  const q=el.querySelector.bind(el),d=q('video'),mira=$('mira'),[c,p]=PEGA[f];if(d.srcObject!==cam){d.srcObject=cam;d.play&&d.play().catch(()=>{})}
  q('header b').textContent=c[0].toUpperCase()+c.slice(1);q('header span').textContent=p;mira.className='';[...$('feitas').children].forEach((b,i)=>b.className=(cheia(FACES[i])?'f ':'')+(i===fi?'a':''));
  const tela2d=n=>{const k=document.createElement('canvas');k.width=k.height=n;const x=k.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';return[k,x]},N=180,[k0,x0]=tela2d(260),[k1,x1]=tela2d(120),[k,x]=tela2d(N);
  // recorta a moldura com folga, acha a face ali dentro e lê só ela: não precisa encaixar com precisão
  const le=()=>{if(!d.videoWidth)return null;const W=d.clientWidth,H=d.clientHeight,z=Math.max(W/d.videoWidth,H/d.videoHeight),m=mira.getBoundingClientRect(),b=d.getBoundingClientRect(),g=m.width*.12;x0.drawImage(d,(m.left-g-b.left-(W-d.videoWidth*z)/2)/z,(m.top-g-b.top-(H-d.videoHeight*z)/2)/z,(m.width+2*g)/z,(m.height+2*g)/z,0,0,260,260);x1.drawImage(k0,0,0,120,120);const[[u0,v0],[u1]]=findGrid(x1.getImageData(0,0,120,120).data,120,120,.66);x.drawImage(k0,u0*260,v0*260,(u1-u0)*260,(u1-u0)*260,0,0,N,N);const px=x.getImageData(0,0,N,N).data,o=leFace(px,N,N,[[.02,.02],[.98,.02],[.98,.98],[.02,.98]]),s=near(lab(o.rgb[4]),BASE_COR);o.boa=temFace(px,N,o.cor,o.rgb)&&(s===COR[f]||['ro','or','wy','yw'].includes(s+COR[f]));return o};
  const guarda9=o=>{if(preso||!o)return;preso=true;CELLS[f].forEach((i,n)=>{raw[i]=o.rgb[n];fix[i]=null});sc=classify(raw,fix);[...mira.querySelectorAll('i')].forEach((e,n)=>e.style.setProperty('--c',HX[o.cor[n]]));mira.className='leu';try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}setTimeout(()=>{if(v===vez)prox()},850)};
  clica({sai:()=>sair(),volta:b=>{if(!preso){fi=FACES.indexOf(b.dataset.f);captura()}}});$('vivo').onclick=e=>{if(!e.target.closest('button'))guarda9(L||le())};
  const passo=()=>{if(v!==vez||preso||tela!=='ler')return;L=le();if(L){const s=L.cor.join('');firme=L.boa&&s===ant?firme+1:0;ant=s;mira.className=firme>1?'quase':'';if(firme>=5)return guarda9(L);if(performance.now()-desde>9000)q('header span').textContent='Encosta a face na moldura. Tocar na tela também captura.'}setTimeout(passo,170)};setTimeout(passo,350)}
 async function abrir(){lembraLer();try{if(!navigator.mediaDevices)throw 0;cam=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:1280}}});if(tela!=='ler')return fechaCam();captura()}catch(e){if(tela==='ler')captura(e&&e.name==='NotAllowedError'?'Câmera bloqueada no navegador. Escolhe a cor e toca nos quadrados.':'Sem câmera. Escolhe a cor e toca nos quadrados.')}}
 function leFace(px,w,h,q){const rgb=sample(px,w,h,q),r=raw.slice(),x=fix.slice(),f=FACES[fi];CELLS[f].forEach((i,n)=>{r[i]=rgb[n];x[i]=null});const c=classify(r,x);return{rgb,cor:CELLS[f].map(i=>c[i])}}
 function abre(file){const im=new Image(),u=URL.createObjectURL(file);im.onerror=()=>captura('Não consegui abrir essa imagem. Tenta outra foto.');im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k|0;c.height=im.height*k|0;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);const z=140/Math.max(c.width,c.height),m=document.createElement('canvas');m.width=c.width*z|0;m.height=c.height*z|0;const y=m.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,0,0,m.width,m.height);revisa(c,findGrid(y.getImageData(0,0,m.width,m.height).data,m.width,m.height))};im.src=u}
 // confere a leitura: puxar os cantos ajusta a grade, tocar numa cor troca
 function revisa(src,q){T();const f=FACES[fi],w=src.width,h=src.height,px=src.getContext('2d').getImageData(0,0,w,h).data,troca={};let L=leFace(px,w,h,q),d=null;
  el.innerHTML=cab(`Centro ${PEGA[f][0]}`,'A grade tem que cobrir os 9 adesivos. Puxa os cantos se precisar.')+'<div id="quadro"></div><div class="lido"><div class="g"></div><p class="soft" id="av"></p></div><div class="dois"><button class="go vaz" data-k="outra">De novo</button><button class="go" data-k="usa">Está certo</button></div>';
  const v=document.createElement('canvas');v.width=w;v.height=h;$('quadro').append(v);const x=v.getContext('2d');
  const cores9=()=>L.cor.map((c,n)=>troca[n]||c),mostraCor=()=>{el.querySelector('.g').innerHTML=cores9().map((c,n)=>`<button data-i="${n}" class="${c==='w'?'w1':''}" style="${est(c)}" ${n===4?'disabled':''} aria-label="${NOME[c]}"></button>`).join('');const s=near(lab(L.rgb[4]),BASE_COR),z=COR[f];$('av').textContent=s!==z&&!['ro','or','wy','yw'].includes(s+z)?`O centro parece ${NOME[s]}, e aqui é a vez do ${NOME[z]}. Confere a face.`:'Cor errada? Toca nela para trocar.'};
  const des=()=>{const S=(a,b)=>{const p=quad(q,a,b);return[p[0]*w,p[1]*h]},k=Math.max(w,h)/420;x.drawImage(src,0,0);x.lineCap='round';for(const[c,l]of[['#17171a',5*k],['#fff',2.5*k]]){x.strokeStyle=c;x.lineWidth=l;x.beginPath();for(let i=0;i<4;i++){x.moveTo(...S(i/3,0));x.lineTo(...S(i/3,1));x.moveTo(...S(0,i/3));x.lineTo(...S(1,i/3))}x.stroke()}for(const p of q){x.beginPath();x.arc(p[0]*w,p[1]*h,11*k,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=2.5*k;x.strokeStyle='#17171a';x.stroke()}};
  const pos=e=>{const b=v.getBoundingClientRect();return[(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]};v.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
  v.onpointerdown=e=>{const[a,b]=pos(e),D=q.map(p=>Math.hypot((p[0]-a)*w,(p[1]-b)*h)/Math.max(w,h)),m=Math.min(...D);d={i:m<.12?D.indexOf(m):-1,a,b,q:q.map(p=>[...p])};try{v.setPointerCapture(e.pointerId)}catch(_){}};
  v.onpointermove=e=>{if(!d)return;const[a,b]=pos(e),L1=t=>Math.min(1,Math.max(0,t));q=d.q.map((p,i)=>d.i<0||d.i===i?[L1(p[0]+a-d.a),L1(p[1]+b-d.b)]:p);des()};v.onpointerup=v.onpointercancel=()=>{if(!d)return;d=null;L=leFace(px,w,h,q);mostraCor()};
  clica({outra:()=>captura(),usa:()=>{CELLS[f].forEach((i,n)=>{raw[i]=L.rgb[n];fix[i]=troca[n]||null});sc=classify(raw,fix);prox()},cor:n=>{const c=cores9()[n];troca[n]=CICLO[(CICLO.indexOf(c)+1)%6];mostraCor()}});mostraCor();des()}
 function rede(){fi=5;fechaCam();sc=endireita(classify(raw,fix));T();$('sub').textContent='';const k=confere(sc),O={U:2,L:5,F:6,R:7,B:8,D:10};
  el.innerHTML=cab(k.ok?'É este o seu cubo?':'Falta conferir',k.ok?'Compara com o da mão. Toca numa face para refazer.':k.msg+' Toca na face para refazer.')+`<div id="quadro"><div id="rede">${Object.keys(O).map(f=>`<button data-k="face" data-f="${f}" aria-label="Refazer a face ${NOME[COR[f]]}" style="grid-area:${(O[f]-1)/4+1|0}/${(O[f]-1)%4+1}">${CELLS[f].map(i=>`<i class="${k.bad.includes(i)?'r':sc[i]==='w'?'w1':''}" style="${est(sc[i])}"></i>`).join('')}</button>`).join('')}</div></div>`+(k.ok?`<button class="go" data-k="vai">${alvo?'É este, continuar':'Montar daqui'}</button>`:'')+'<div class="aux"><button data-k="zero">Começar de novo</button></div>';
  clica({face:b=>{fi=FACES.indexOf(b.dataset.f);captura()},zero:()=>{esquece();ler()},vai:()=>{esquece();const z=alvo,l=rotulos(sc);alvo=null;sei(l);if(z)return z.depois(l);if(montado(sc)){mostra('fim',{});cena.set(IDENT,null);olhaCima();return pe('<h1>Já está montado</h1>',[['Voltar',()=>montar()]])}guia(l)}})}
 prox();if(direto)abrir()}
// ---------- cronômetro ----------
let raf=0;
function tempo(){mostra('tempo',{crono:1,x:'Voltar'});const c=$('crono');let e=embaralha(),est='pronto',t0=0;const des=v=>{const L=TP.filter(t=>!t.x),m=n=>{const a=L.slice(-n).map(t=>t.t);if(a.length<n)return'–';a.sort((x,y)=>x-y);return seg(som(a.slice(1,-1))/(n-2))};c.className='';c.innerHTML=`<div class="letras">${e.join(' ')}</div><output>${v!=null?seg(v):L.length?seg(L[L.length-1].t):'0,00'}</output><div style="display:grid;gap:14px"><p class="soft" style="text-align:center">Toca e solta para começar. Toca para parar.</p><div class="nums"><div><b>${L.length?seg(Math.min(...L.map(t=>t.t))):'–'}</b><small>melhor</small></div><div><b>${m(5)}</b><small>média de 5</small></div><div><b>${m(12)}</b><small>média de 12</small></div></div>${L.length?'<div class="aux" style="margin:0"><button data-del>Apagar o último</button></div>':''}</div>`};des();
 const v=vez,vivo=()=>v===vez,rel=()=>{if(!vivo()||est!=='vai')return;c.querySelector('output').textContent=(Math.floor((performance.now()-t0)/100)/10).toFixed(1).replace('.',',');raf=requestAnimationFrame(rel)};
 const baixa=()=>{if(!vivo())return;if(est==='vai'){const t=Math.round(performance.now()-t0);est='parou';cancelAnimationFrame(raf);TP.push({t,d:Date.now()});sei(null);guarda();e=embaralha();des(t)}else if(est==='pronto'){est='arma';c.className='arma';c.querySelector('output').textContent='0,00'}};
 const sobe=()=>{if(!vivo())return;if(est==='arma'){est='vai';t0=performance.now();c.className='vai';$('topo').style.visibility='hidden';rel()}else if(est==='parou'){est='pronto';$('topo').style.visibility=''}};
 c.onpointerdown=ev=>{if(ev.target.closest('button'))return;ev.preventDefault();baixa()};c.onpointerup=ev=>{if(!ev.target.closest('button')||est!=='pronto')sobe()};c.onpointercancel=()=>{if(est==='arma'){est='pronto';des()}};
 c.onclick=ev=>{if(ev.target.closest('[data-del]')){const l=TP.filter(t=>!t.x).pop();if(l){l.x=1;guarda();des()}}};
 tempo.tecla=ev=>{if(!vivo()||ev.key!==' ')return;ev.preventDefault();if(ev.repeat)return;ev.type==='keydown'?baixa():sobe()}}
for(const n of['keydown','keyup'])addEventListener(n,e=>tela==='tempo'&&tempo.tecla&&tempo.tecla(e));
home();setTimeout(()=>tabelaCruz(),300);
// recarregou no meio da leitura: volta de onde parou
try{const d=JSON.parse(sessionStorage.cfopl||'null');if(d&&d.raw.length===54)ler(d)}catch(e){}
// ---------- instalar e funcionar sem internet ----------
let convite=null;const instalado=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;$('inst').hidden=instalado();
addEventListener('beforeinstallprompt',e=>{e.preventDefault();convite=e});addEventListener('appinstalled',()=>$('inst').hidden=true);
$('inst').onclick=async()=>{if(convite){const c=convite;convite=null;c.prompt();return}const ios=/iPhone|iPad/.test(navigator.userAgent);mostra('instalar',{x:'Voltar'});cena.set(IDENT,null);olhaCima();
 pe(`<h1>Instalar no celular</h1><p class="soft">${ios?'No Safari, toca em Compartilhar e depois em Adicionar à Tela de Início.':'No Chrome, abre o menu de três pontos e toca em Instalar app ou Adicionar à tela inicial. Se este link abriu dentro de outro app, abre no Chrome primeiro.'}</p>`,[['Entendi',home]])};
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){const tinha=!!navigator.serviceWorker.controller;let nova=false;const troca=()=>{if(nova&&tela==='home'){nova=false;location.reload()}};navigator.serviceWorker.addEventListener('controllerchange',()=>{if(tinha){nova=true;troca()}});setInterval(troca,2000);navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&tela!=='home'&&tela!=='lista'){vigia=null;acorda(true)}});
window.__c={get real(){return real},svg:giroSvg,cena,get P(){return P},get tela(){return tela},get S(){return S},get fila(){return fila}}}
