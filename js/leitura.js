// ---------- Leitura do cubo físico ----------
// ordem das fotos e os 9 adesivos de cada face, como aparecem para quem segura o cubo
const VIEW={F:(r,c)=>[c-1,1-r,1],R:(r,c)=>[1,1-r,1-c],B:(r,c)=>[1-c,1-r,-1],L:(r,c)=>[-1,1-r,c-1],U:(r,c)=>[c-1,1,r-1],D:(r,c)=>[c-1,-1,1-r]};
const FACES='FRBLUD',CELLS={};for(const f of FACES)CELLS[f]=Array.from({length:9},(_,i)=>IDX[VIEW[f](i/3|0,i%3)+'|'+V[f]]);
const E12=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'].map(n=>[...n].map(f=>at(n,f)));
const C8=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'].map(n=>[...n].map(f=>at(n,f)));
const parity=p=>{let k=0;for(let i=0;i<p.length;i++)for(let j=0;j<i;j++)if(p[j]>p[i])k^=1;return k};
function confere(s){if(s.some(c=>!c))return{ok:false,msg:'Ainda faltam adesivos.',bad:[]};
 const n={};s.forEach(c=>n[c]=(n[c]||0)+1);const over=Object.keys(COR).map(f=>COR[f]).filter(c=>n[c]!==9);
 const read=(L)=>L.map(sl=>{const k=sl.length;for(let p=0;p<L.length;p++)for(let o=0;o<k;o++)if(sl.every((i,j)=>s[i]===PRONTO[L[p][(j+o)%k]]))return[p,o];return null});
 const e=read(E12),c=read(C8),bad=[];[[e,E12],[c,C8]].forEach(([a,L])=>a.forEach((x,i)=>{if(!x||a.some((y,j)=>j!==i&&y&&y[0]===x[0]))bad.push(...L[i])}));
 if(over.length)return{ok:false,bad,msg:'Cada cor precisa aparecer 9 vezes. Agora: '+over.map(c=>`${NOME[c]} ${n[c]||0}`).join(', ')+'.'};
 if(bad.length)return{ok:false,bad,msg:'As peças com contorno rosa têm uma combinação de cores que não existe no cubo, ou aparecem repetidas. Confere essas.'};
 if(c.reduce((t,x)=>t+x[1],0)%3)return{ok:false,bad,msg:'Uma quina parece torcida no lugar. Confere as cores das quinas. Se estiver tudo igual, alguém girou uma quina à força: torce ela de volta com a mão.'};
 if(e.reduce((t,x)=>t+x[1],0)%2)return{ok:false,bad,msg:'Um meio parece virado. Confere as cores dos meios. Se estiver tudo igual, o cubo foi desmontado e montado errado.'};
 if(parity(e.map(x=>x[0]))!==parity(c.map(x=>x[0])))return{ok:false,bad,msg:'Duas peças parecem trocadas. Confere as faces. Se estiver tudo igual, o cubo foi desmontado e montado errado.'};
 return{ok:true,bad:[]}}
const NOME={w:'branco',y:'amarelo',g:'verde',b:'azul',r:'vermelho',o:'laranja'};
const lab=([r,g,b])=>{const f=v=>(v/=255)>.04045?((v+.055)/1.055)**2.4:v/12.92;r=f(r);g=f(g);b=f(b);const k=t=>t>.008856?Math.cbrt(t):7.787*t+.1379,x=k((.4124*r+.3576*g+.1805*b)/.9505),y=k(.2126*r+.7152*g+.0722*b),z=k((.0193*r+.1192*g+.9505*b)/1.089);return[116*y-16,500*(x-y),200*(y-z)]};
const dist=(a,b)=>(.4*(a[0]-b[0]))**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
const BASE_COR={w:lab([198,180,165]),y:lab([228,208,72]),g:lab([85,138,25]),b:lab([30,92,125]),r:lab([175,40,31]),o:lab([205,80,32])};
const near=(c,ref)=>Object.keys(ref).reduce((a,b)=>dist(c,ref[a])<=dist(c,ref[b])?a:b);
// atribuição de custo mínimo (húngaro): linhas = adesivos, colunas = vagas de cor
function assign(C){const n=C.length,u=Array(n+1).fill(0),v=Array(n+1).fill(0),p=Array(n+1).fill(0),way=Array(n+1).fill(0);
 for(let i=1;i<=n;i++){p[0]=i;let j0=0;const mv=Array(n+1).fill(1e18),us=Array(n+1).fill(false);do{us[j0]=true;const i0=p[j0];let d=1e18,j1=0;for(let j=1;j<=n;j++)if(!us[j]){const x=C[i0-1][j-1]-u[i0]-v[j];if(x<mv[j]){mv[j]=x;way[j]=j0}if(mv[j]<d){d=mv[j];j1=j}}for(let j=0;j<=n;j++)if(us[j]){u[p[j]]+=d;v[j]-=d}else mv[j]-=d;j0=j1}while(p[j0]);do{const j=way[j0];p[j0]=p[j];j0=j}while(j0)}
 const a=[];for(let j=1;j<=n;j++)a[p[j]-1]=j-1;return a}
// raw[i] = cor medida na foto; fix[i] = cor que a pessoa pintou. Usa os 6 centros como referência e 9 de cada cor.
// se um centro saiu com reflexo, tenta de novo com cores padrão como referência
function classify(raw,fix){const a=classify1(raw,fix,0);if(a.some(c=>!c)||confere(a).ok)return a;for(const m of[1,.5]){const b=classify1(raw,fix,m);if(confere(b).ok)return b}return a}
function classify1(raw,fix,mixb){const L=raw.map(c=>c&&lab(c)),res=fix.slice(),ref={},K=Object.keys(BASE_COR);
 for(const f in V){const i=IDX[V[f]+'|'+V[f]];res[i]=COR[f];const b=BASE_COR[COR[f]];ref[COR[f]]=L[i]?L[i].map((v,k)=>v*(1-mixb)+b[k]*mixb):b}
 const free=res.map((c,i)=>c||!L[i]?-1:i).filter(i=>i>=0);if(!free.length)return res;
 const full=res.every((c,i)=>c||L[i]),cost=(i,c)=>dist(L[i],ref[c]);
 const slots=K.flatMap(c=>Array(Math.max(0,9-res.filter(x=>x===c).length)).fill(c));
 if(!full||slots.length!==free.length){free.forEach(i=>res[i]=near(L[i],ref));return res}
 for(let it=0;it<3;it++){const a=assign(free.map(i=>slots.map(c=>cost(i,c))));free.forEach((i,k)=>res[i]=slots[a[k]]);for(const c of K){const m=res.map((x,i)=>x===c&&L[i]?L[i]:null).filter(Boolean);if(m.length)ref[c]=[0,1,2].map(k=>m.map(v=>v[k]).sort((a,b)=>a-b)[m.length>>1])}}
 if(!confere(res).ok){ // tenta a troca de cor mais barata que forma um cubo possível
  const t=[];for(let a=0;a<free.length;a++)for(let b=0;b<a;b++){const i=free[a],j=free[b],x=res[i],y=res[j];if(x!==y)t.push([cost(i,y)+cost(j,x)-cost(i,x)-cost(j,y),i,j])}
  t.sort((a,b)=>a[0]-b[0]);for(const[,i,j]of t.slice(0,500)){const z=res.slice();z[i]=res[j];z[j]=res[i];if(confere(z).ok)return z}}
 return res}
// procura a face na foto: linhas da grade com muito contraste, miolo dos adesivos liso
function findGrid(px,w,h,min=.42){const I=new Float64Array((w+1)*(h+1)),l=new Float32Array(w*h*3);for(let i=0;i<w*h;i++)for(let k=0;k<3;k++)l[i*3+k]=px[i*4+k];
 for(let y=0;y<h;y++){let row=0;for(let x=0;x<w;x++){let g=0;const i=(y*w+x)*3;for(let k=0;k<3;k++){if(x)g+=Math.abs(l[i+k]-l[i-3+k]);if(y)g+=Math.abs(l[i+k]-l[i-w*3+k])}row+=Math.min(g,160);I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+row}}
 const A=(x,y,a,b)=>{x=Math.max(0,x|0);y=Math.max(0,y|0);a=Math.min(w,Math.ceil(a));b=Math.min(h,Math.ceil(b));const W=w+1;return(I[b*W+a]-I[y*W+a]-I[b*W+x]+I[y*W+x])/Math.max(1,(a-x)*(b-y))};
 let best=[-1e9];const m=Math.min(w,h);for(let z=m*min;z<=m;z*=1.05)for(let y=0;y<=h-z;y+=2)for(let x=0;x<=w-z;x+=2){const c=z/3,t=Math.max(1.2,z*.028);let li=1e9,ce=0;let sum=0;for(let k=0;k<4;k++){const a=A(x+k*c-t,y,x+k*c+t,y+z),b=A(x,y+k*c-t,x+z,y+k*c+t);sum+=a+b;li=Math.min(li,a,b)}for(let r=0;r<3;r++)for(let q=0;q<3;q++)ce+=A(x+q*c+c*.25,y+r*c+c*.25,x+q*c+c*.75,y+r*c+c*.75);const sc=sum/8+li*.8-ce/9*1.6+z/m*6;if(sc>best[0])best=[sc,x,y,z]}
 const[,x,y,z]=best;return[[x/w,y/h],[(x+z)/w,y/h],[(x+z)/w,(y+z)/h],[x/w,(y+z)/h]]}
const quad=(q,u,v)=>[0,1].map(k=>(1-u)*(1-v)*q[0][k]+u*(1-v)*q[1][k]+u*v*q[2][k]+(1-u)*v*q[3][k]);
function sample(px,w,h,q){return Array.from({length:9},(_,n)=>{const c=[[],[],[]];for(let a=0;a<11;a++)for(let b=0;b<11;b++){const[x,y]=quad(q,(n%3+.28+.44*a/10)/3,((n/3|0)+.28+.44*b/10)/3),i=(Math.min(h-1,Math.max(0,y*h|0))*w+Math.min(w-1,Math.max(0,x*w|0)))*4;for(let k=0;k<3;k++)c[k].push(px[i+k])}return c.map(a=>a.sort((x,y)=>x-y)[60])})}
// cores lidas -> qual adesivo de fábrica está em cada posição
function rotulos(s){const l=Array(54),P=Object.values(PECAS);for(const v of P){const c=v.map(i=>s[i]).sort().join(),k=P.find(p=>p.map(i=>PRONTO[i]).sort().join()===c);for(const i of v)l[i]=k.find(j=>PRONTO[j]===s[i])}return l}
// há mesmo uma face na moldura? onde a cor muda de uma peça para outra tem que haver uma borda no lugar certo.
// face de uma cor só: vale a cor forte do centro, ou, no branco, as 4 divisões entre as peças
// média de 5x5: tira o chiado da câmera sem perder as bordas
function suaviza(px,w){let a=Float32Array.from(px);for(const p of[4,w*4]){const b=a.slice();for(let i=p*2;i<a.length-p*2;i++)b[i]=(a[i-2*p]+a[i-p]+a[i]+a[i+p]+a[i+2*p])/5;a=b}return a}
function temFace(px,w,cor,rgb){px=suaviza(px,w);const G=new Float32Array(w*w);for(let y=1;y<w;y++)for(let x=1;x<w;x++){const i=(y*w+x)*4;let g=0;for(let k=0;k<3;k++)g+=Math.abs(px[i+k]-px[i-4+k])+Math.abs(px[i+k]-px[i-w*4+k]);G[y*w+x]=Math.min(g,150)}
 let mi=0,n=0;for(let r=0;r<3;r++)for(let c=0;c<3;c++)for(let y=(r+.3)*w/3|0;y<(r+.7)*w/3;y++)for(let x=(c+.3)*w/3|0;x<(c+.7)*w/3;x++){mi+=G[y*w+x];n++}mi/=n;if(mi>16)return false;
 const borda=(v,t,a,b)=>{let m=0;for(let d=-.055;d<=.055;d+=1/w){const p=(t/3+d)*w|0;let s=0,q=0;for(let k=a*w|0;k<b*w;k++){s+=v?G[k*w+p]:G[p*w+k];q++}m=Math.max(m,s/q)}return m},min=mi*1.6+4;
 let muda=0;for(const v of[0,1])for(const t of[1,2])for(let k=0;k<3;k++){const a=v?k*3+t-1:(t-1)*3+k,b=v?a+1:a+3;if(cor[a]===cor[b])continue;muda++;if(borda(v,t,(k+.2)/3,(k+.8)/3)<min)return false}
 if(muda)return true;const c=lab(rgb[4]);return cor[4]==='w'?[0,1].every(v=>[1,2].every(t=>borda(v,t,.1,.9)>=min)):Math.hypot(c[1],c[2])>30}
// face fotografada girada: acha o menor giro que forma um cubo possível
const GIRA=[[0,1,2,3,4,5,6,7,8],[6,3,0,7,4,1,8,5,2],[8,7,6,5,4,3,2,1,0],[2,5,8,1,4,7,0,3,6]];
function endireita(s){if(confere(s).ok)return s;const T=[];for(let k=1;k<4096;k++){const g=[...FACES].map((_,i)=>(k>>(2*i))&3);T.push([g.filter(Boolean).length,g])}T.sort((a,b)=>a[0]-b[0]);
 for(const[,g]of T){const n=s.slice();[...FACES].forEach((f,i)=>{if(g[i])CELLS[f].forEach((c,j)=>n[c]=s[CELLS[f][GIRA[g[i]][j]]])});if(confere(n).ok)return n}return s}
