// Cubo 3D: arrastar uma borda gira a camada, arrastar o centro ou o fundo vira o cubo para olhar.
function Cena(cv){
const HEX=TINTA,escuro=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches},AX=['x','y','z'],H=Math.PI/2,HP=.56,HY=-.52;
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true}),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,1,50),tilt=new THREE.Group(),spin=new THREE.Group(),pivot=new THREE.Group();
scene.add(tilt);tilt.add(spin);spin.add(pivot);scene.add(new THREE.AmbientLight(0xffffff,.97));const sol=new THREE.DirectionalLight(0xffffff,.1);sol.position.set(-3,6,8);scene.add(sol);
const c={l:IDENT,visto:null,livre:false,ocioso:false,aoGirar:null};let pitch=HP,yaw=0,aim=null,vy=0,vp=0,sujo=true,act=null,g=null,pulso=0;
const boxG=new THREE.BoxGeometry(.985,.985,.985),plast=new THREE.MeshLambertMaterial({color:0x101013}),v3=a=>new THREE.Vector3(...a);
const st=(()=>{const h=.468,r=.1,s=new THREE.Shape();s.moveTo(-h+r,-h);s.lineTo(h-r,-h);s.quadraticCurveTo(h,-h,h,-h+r);s.lineTo(h,h-r);s.quadraticCurveTo(h,h,h-r,h);s.lineTo(-h+r,h);s.quadraticCurveTo(-h,h,-h,h-r);s.lineTo(-h,-h+r);s.quadraticCurveTo(-h,-h,-h+r,-h);return new THREE.ShapeGeometry(s)})();
const cub={},ad=[],caixas=[];FL.forEach((f,i)=>{const k=f.p.join();if(!cub[k]){const o=cub[k]=new THREE.Group();o.position.set(...f.p);const b=new THREE.Mesh(boxG,plast);b.userData.p=f.p;o.add(b);caixas.push(b);spin.add(o)}const m=new THREE.Mesh(st,new THREE.MeshLambertMaterial());m.position.copy(v3(f.n).multiplyScalar(.497));m.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),v3(f.n));cub[k].add(m);ad[i]=m});
const pinta=()=>{const cz=escuro()?'#3d3e46':'#c6c6ce';ad.forEach((m,i)=>m.material.color.set(!c.visto||c.visto.has(c.l[i])?HEX[COR[FL[c.l[i]].f]]:cz));sujo=true};
{const k=document.createElement('canvas');k.width=256;k.height=64;const x=k.getContext('2d');x.font='500 36px Geist,system-ui,sans-serif';x.textAlign='center';x.fillStyle='#8a8a92';x.fillText('frente',128,44);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.425),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(k),transparent:true}));m.position.set(0,-1.78,1.5);spin.add(m);c.tag=m}
// setas do próximo giro
const forma=(d,o)=>{const s=new THREE.Shape(),w=.075+o,h=.25+o*1.6,a=-1.2-o,e=1.25+o*1.8,t=.8-o*.4;s.moveTo(a,-w);if(d){s.lineTo(-o*.4,-w);s.lineTo(-o*.4,-h);s.lineTo(.5,-w)}s.lineTo(t,-w);s.lineTo(t,-h);s.lineTo(e,0);s.lineTo(t,h);s.lineTo(t,w);if(d){s.lineTo(.5,w);s.lineTo(-o*.4,h);s.lineTo(-o*.4,w)}s.lineTo(a,w);return new THREE.ShapeGeometry(s)};
const AG=[0,1].map(d=>[forma(d,.07),forma(d,0)]),pt=new THREE.MeshBasicMaterial({color:0x111113,side:2}),br=new THREE.MeshBasicMaterial({color:0xffffff,side:2}),setas=new THREE.Group();spin.add(setas);
c.seta=t=>{setas.clear();sujo=true;if(!t)return;pulso=1.2;const[a,ls,d]=T[face(t)],q=voltas(t),n=v3(a===2?[0,1,0]:[0,0,1]),w=new THREE.Vector3().setComponent(a,d*(q===3?-1:1));for(const k of ls){const p=new THREE.Vector3().setComponent(a,k),dir=new THREE.Vector3().crossVectors(w,n).normalize(),y=new THREE.Vector3().crossVectors(n,dir),o=new THREE.Group();o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(dir,y,n));p.addScaledVector(n,1.6-p.dot(n));o.position.copy(p);o.userData={o:p.clone(),dir};AG[q===2?1:0].forEach((G,i)=>{const m=new THREE.Mesh(G,i?br:pt);m.position.z=i*.02;o.add(m)});setas.add(o)}};
const pega=(a,ls)=>{for(const k in cub)if(ls.includes(+k.split(',')[a]))pivot.add(cub[k])},larga=()=>{for(const k in cub)spin.add(cub[k]);pivot.rotation.set(0,0,0)};
const roda3=(ms,fn,fim)=>act={t:0,ms:calmo?Math.min(ms,60):ms,fn,fim};
// mostra o giro, volta e repete, sem mudar o cubo
c.previa=t=>{if(calmo||!t)return;const[a,ls,d]=T[face(t)],q=voltas(t),to=d*(q===3?-1:q)*H,s=x=>x<=0?0:x>=1?1:x*x*(3-2*x);let n=0;const vai=()=>{if(c.demo!==t||n++>5)return;pega(a,ls);roda3(q===2?3100:2700,x=>pivot.rotation[AX[a]]=to*(s((x-.16)/.34)-s((x-.7)/.2)),larga);act.reto=1;act.depois=vai};c.conclui();c.demo=t;vai()};
c.conclui=()=>{c.demo=null;if(g&&g.ax){larga();setas.visible=true}g=null;if(act){const a=act;act=null;a.fn(1);a.fim()}};
c.set=(l,visto)=>{c.conclui();c.l=l;c.visto=visto;c.seta('');pinta()};
c.casa=()=>{vy=vp=0;aim={y:0,p:HP}};c.olha=(p,y=0)=>{vy=vp=0;aim={y,p}};c.embaixo=()=>pitch<0;
c.gira=(t,ms=170)=>{c.conclui();const[a,ls,d]=T[face(t)],q=voltas(t),to=d*(q===3?-1:q)*H;setas.visible=false;pega(a,ls);return new Promise(r=>roda3(ms*(q===2?1.4:1),x=>pivot.rotation[AX[a]]=to*x,()=>{larga();setas.visible=true;c.l=giro(c.l,t);pinta();r()}))};
const ray=new THREE.Raycaster(),scr=v=>{const q=spin.localToWorld(v.clone()).project(cam);return[q.x*cv.clientWidth/2,-q.y*cv.clientHeight/2]};c.scr=scr;
const orbita=e=>{g.n=null;g.x=e.clientX;g.y=e.clientY;g.y0=yaw;g.p0=pitch;aim=null};
cv.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
cv.onpointerdown=e=>{if(g||c.trava)return;c.conclui();aim=null;vy=vp=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}const r=cv.getBoundingClientRect();tilt.updateMatrixWorld(true);ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);const h=c.livre&&ray.intersectObjects(caixas)[0];g={id:e.pointerId,x:e.clientX,y:e.clientY};if(!h)return orbita(e);
 g.p=h.object.userData.p;g.n=h.face.normal.clone();const p0=v3(g.p).addScaledVector(g.n,.5),A=scr(p0);g.ops=[0,1,2].filter(a=>Math.abs(g.n.getComponent(a))<.5).map(a=>{const d=new THREE.Vector3().setComponent(a,1),B=scr(p0.clone().add(d)),w=new THREE.Vector3().crossVectors(g.n,d),ax=[0,1,2].find(i=>Math.abs(w.getComponent(i))>.5);return{u:[B[0]-A[0],B[1]-A[1]],a:ax,sg:Math.sign(w.getComponent(ax)),ly:g.p[ax]}})};
const escolhe=(dx,dy)=>{const[a,b]=g.ops,D=a.u[0]*b.u[1]-a.u[1]*b.u[0];if(Math.abs(D)<1)return a;return Math.abs(dx*b.u[1]-dy*b.u[0])>Math.abs(a.u[0]*dy-a.u[1]*dx)?a:b};
cv.onpointermove=e=>{if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(!g.n){const ny=g.y0+dx*.0105,np=Math.max(-1.4,Math.min(1.4,g.p0+dy*.0105)),dt=Math.max(4,e.timeStamp-(g.t||e.timeStamp-16))/1000;vy=vy*.5+(ny-yaw)/dt*.5;vp=vp*.5+(np-pitch)/dt*.5;g.t=e.timeStamp;yaw=ny;pitch=np;sujo=true;return}
 const len=Math.hypot(dx,dy);if(!g.ax&&len<10)return;if(!g.ax||len<24){const o=escolhe(dx,dy);if(o!==g.ax){if(g.ax)larga();if(!o.ly){setas.visible=true;g.ax=null;return orbita(e)}g.ax=o;g.t0=e.timeStamp;setas.visible=false;pega(o.a,[o.ly])}}
 const o=g.ax,l=Math.hypot(...o.u)||1;g.ang=Math.max(-H,Math.min(H,o.sg*(dx*o.u[0]+dy*o.u[1])/l/Math.max(l,28)/1.15));pivot.rotation[AX[o.a]]=g.ang;sujo=true};
cv.onpointerup=cv.onpointercancel=e=>{if(!g||e.pointerId!==g.id)return;const h=g;g=null;if(!h.n){const m=v=>Math.max(-4,Math.min(4,v));vy=m(vy);vp=m(vp);if(e.timeStamp-(h.t||0)>70)vy=vp=0;return}if(!h.ax)return;
 const o=h.ax,k=e.type==='pointerup'&&Math.abs(h.ang)>H*(e.timeStamp-h.t0<220?.14:.3)?Math.sign(h.ang):0,f=Object.keys(T).find(m=>T[m][0]===o.a&&T[m][1].length===1&&T[m][1][0]===o.ly),t=tok(f,k*T[f][2]);
 roda3(40+110*Math.abs(k*H-h.ang)/H,x=>pivot.rotation[AX[o.a]]=h.ang+(k*H-h.ang)*x,()=>{larga();setas.visible=true;if(t){c.l=giro(c.l,t);pinta();c.aoGirar&&c.aoGirar(t)}})};
let oy=0,op=0,meio=false;
// desenha na hora ao mudar de tamanho, senão o cubo pisca
const desenha=()=>{sujo=false;c.tag.visible=pitch>.1;tilt.rotation.x=pitch+op;spin.rotation.y=HY+yaw+oy;R.render(scene,cam)};
const tam=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(2,devicePixelRatio));R.setSize(w,h,false);cam.aspect=w/h;cam.position.set(0,-.1,10.2/Math.min(1,w/h));cam.updateProjectionMatrix();desenha()};
const ro=new ResizeObserver(tam);ro.observe(cv);tam();pinta();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',pinta);
let ult=0;const laco=t=>{requestAnimationFrame(laco);const dt=Math.min(.05,(t-ult)/1000);ult=t;if(!cv.clientWidth)return;
 if(act){act.t+=dt*1000;const x=Math.min(1,act.t/act.ms);if(x<1)act.fn(act.reto?x:1-(1-x)**3);else if(act.depois){const k=act;act=null;k.fn(1);k.fim();k.depois()}else c.conclui();sujo=true}
 if(aim){const k=1-Math.exp(-dt*10);yaw+=(aim.y-yaw)*k;pitch+=(aim.p-pitch)*k;sujo=true;if(Math.abs(aim.y-yaw)+Math.abs(aim.p-pitch)<.002){yaw=aim.y;pitch=aim.p;aim=null}}
 else if(!g&&Math.abs(vy)+Math.abs(vp)>.02){yaw+=vy*dt;pitch=Math.max(-1.4,Math.min(1.4,pitch+vp*dt));vy*=Math.exp(-dt*7);vp*=Math.exp(-dt*7);sujo=true}
 if(c.calmo&&!g&&!aim&&!calmo&&(meio=!meio)){oy=Math.sin(t/2600)*.16;op=Math.sin(t/3900)*.05;sujo=true}else if(!c.calmo&&(oy||op)){oy*=.9;op*=.9;if(Math.abs(oy)+Math.abs(op)<.002)oy=op=0;sujo=true}
 if(pulso>0&&!calmo){pulso-=dt;const o=Math.sin(Math.max(0,pulso)/1.2*Math.PI*4)*.13;setas.children.forEach(a=>a.position.copy(a.userData.o).addScaledVector(a.userData.dir,o));sujo=true}
 if(sujo)desenha()};requestAnimationFrame(laco);
return c}
