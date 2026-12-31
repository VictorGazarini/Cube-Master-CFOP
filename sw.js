// Guarda o app inteiro no aparelho. Mudou algum arquivo? Troca a VERSAO, senão os celulares continuam na antiga.
const VERSAO='1.3.0',NOME='cube-master-'+VERSAO;
const TUDO=['./','manifest.webmanifest','vendor/three.min.js','fontes/michroma.woff2','fontes/geist.woff2','icones/marca.svg','icones/icone-192.png','icones/icone-512.png',...['cubo','casos','metodo','leitura','cena','app'].map(f=>`js/${f}.js`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(NOME).then(c=>c.addAll(TUDO.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cube-master-')&&n!==NOME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(NOME).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
