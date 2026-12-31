// Modelo do cubo 3x3: 54 adesivos; cada giro é uma permutação. Amarelo em cima, verde na frente.
const V={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]};
// cores do cubo real (sem adesivo), usadas em todo o app
const TINTA={w:'#faf6f2',y:'#ffe33d',g:'#79c21f',b:'#2a97dc',r:'#df3128',o:'#ff7a2d'};
const COR={U:'y',D:'w',F:'g',B:'b',R:'o',L:'r'};
const FL=[],IDX={};
for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)for(const f in V){const p=[x,y,z],n=V[f],a=n.findIndex(v=>v);if(p[a]===n[a]){IDX[p+'|'+n]=FL.length;FL.push({p,n,f})}}
// adesivo da peça "UFR" na face "F"
const at=(peca,f)=>{const p=[0,0,0];for(const c of peca)V[c].forEach((v,i)=>p[i]+=v);return IDX[p+'|'+V[f]]};
// [eixo, camadas, sentido]; minúsculas giram duas camadas
const T={R:[0,[1],-1],L:[0,[-1],1],U:[1,[1],-1],D:[1,[-1],1],F:[2,[1],-1],B:[2,[-1],1],M:[0,[0],1],E:[1,[0],1],S:[2,[0],-1],r:[0,[0,1],-1],l:[0,[-1,0],1],u:[1,[0,1],-1],d:[1,[-1,0],1],f:[2,[0,1],-1],b:[2,[-1,0],1],x:[0,[-1,0,1],-1],y:[1,[-1,0,1],-1],z:[2,[-1,0,1],-1]};
const r90=(v,a)=>(a===0?[v[0],-v[2],v[1]]:a===1?[v[2],v[1],-v[0]]:[-v[1],v[0],v[2]]).map(n=>n+0);
const PERM={};
for(const m in T){const[a,ls,d]=T[m],q=FL.map((s,i)=>{if(!ls.includes(s.p[a]))return i;let p=s.p,n=s.n;for(let k=0;k<(d>0?1:3);k++){p=r90(p,a);n=r90(n,a)}return IDX[p+'|'+n]}),q2=q.map(i=>q[i]);PERM[m]=[null,q,q2,q2.map(i=>q[i])]}
const face=t=>t[0],voltas=t=>t.includes('2')?2:t.includes("'")?3:1;
const tok=(f,q)=>(q=((q%4)+4)%4)?f+['','','2',"'"][q]:'';
const lista=a=>Array.isArray(a)?a:a.replace(/[()]/g,'').split(/\s+/).filter(Boolean);
const inverso=a=>lista(a).reverse().map(t=>tok(face(t),-voltas(t)));
const giro=(s,t)=>{const d=PERM[face(t)][voltas(t)],n=Array(54);for(let i=0;i<54;i++)n[d[i]]=s[i];return n};
const roda=(s,a)=>lista(a).reduce(giro,s);
const PRONTO=FL.map(f=>COR[f.f]);
const centro=(s,f)=>s[IDX[V[f]+'|'+V[f]]];
const ok=(s,i)=>s[i]===centro(s,FL[i].f);
const PECAS={};FL.forEach((f,i)=>(PECAS[f.p]=PECAS[f.p]||[]).push(i));
const CRUZ=Object.values(PECAS).filter(a=>FL[a[0]].p[1]===-1&&a.length<3).flat();
const BASE=FL.map((f,i)=>f.p[1]<1?i:-1).filter(i=>i>=0);
const TOPO=FL.map((f,i)=>f.f==='U'?i:-1).filter(i=>i>=0);
const LADO=FL.map((f,i)=>f.p[1]===1&&f.f!=='U'?i:-1).filter(i=>i>=0);
const VAGA=['FR','BR','BL','FL'].map(v=>[...PECAS[at('D'+v,'D')>=0?FL[at('D'+v,'D')].p:''],...PECAS[FL[at(v,v[0])].p]]);
const temCruz=s=>centro(s,'U')==='y'&&CRUZ.every(i=>ok(s,i));
const vagaOk=(s,k)=>VAGA[k].every(i=>ok(s,i));
const temF2L=s=>centro(s,'U')==='y'&&BASE.every(i=>ok(s,i));
const temOLL=s=>temF2L(s)&&TOPO.every(i=>s[i]==='y');
const montado=s=>s.every((c,i)=>ok(s,i));
const montadoAUF=s=>['','U','U2',"U'"].some(u=>montado(u?giro(s,u):s));
const MU=['','U','U2',"U'"];
const MEIOS=['UB','UR','UF','UL'],QUINAS=['UBR','UFR','UFL','UBL'];
// chave da orientação do topo (onde está cada amarelo), igual para qualquer giro do topo
const chaveOLL=(s,soMeios)=>MU.map(u=>{const t=u?giro(s,u):s;return[...(soMeios?MEIOS.map(m=>at(m,'U')):[...TOPO,...LADO])].map(i=>t[i]==='y'?1:0).join('')}).sort()[0];
// chave da permutação do topo, igual para qualquer giro do topo antes ou depois
const chavePLL=s=>{const o=[];for(const u of MU){const t=u?giro(s,u):s;for(const g of['gobr','obrg','brgo','rgob']){const m={g:g[0],o:g[1],b:g[2],r:g[3]};o.push(LADO.map(i=>m[t[i]]||'y').join(''))}}return o.sort()[0]};
// chave do par da vaga da frente-direita, igual para qualquer giro do topo
const par=s=>{const f=centro(s,'F'),r=centro(s,'R'),P=Object.values(PECAS),q=P.find(a=>a.length===3&&['w',f,r].every(c=>a.some(i=>s[i]===c))),m=P.find(a=>a.length===2&&[f,r].every(c=>a.some(i=>s[i]===c)));return{q,m,f,r}};
const chaveF2L=s=>MU.map(u=>{const t=u?giro(s,u):s,{q,m,f}=par(t);return[q.find(i=>t[i]==='w'),m.find(i=>t[i]===f)].join()}).sort()[0];
