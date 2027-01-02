/* demostración de la página de los celulares: carta de ejemplo y cola simulada, sin PC ni YouTube */
(()=>{
  const C={'Hecho en Chile':'Los Prisioneros:Tren al Sur,El Baile de los que Sobran,Estrechez de Corazón|Américo:Te Vas,El Embrujo,Que Levante la Mano|Los Bunkers:Bailando Solo,Llueve Sobre la Ciudad|Myriam Hernández:El Hombre que Yo Amo,Huele a Peligro|Mon Laferte:Tu Falta de Querer,Amárrame','Cumbia y baile':'Gilda:Fuiste,No Me Arrepiento de Este Amor|Damas Gratis:Me Vas a Extrañar|Selena:Como la Flor,Amor Prohibido,Bidi Bidi Bom Bom|Elvis Crespo:Suavemente','Tangos':'Carlos Gardel:Por una Cabeza,El Día que Me Quieras,Volver|Julio Sosa:Cambalache,El Último Café|Roberto Goyeneche:Naranjo en Flor,Garúa','Rock latino':'Soda Stereo:De Música Ligera,Persiana Americana|Enanitos Verdes:Lamento Boliviano|Andrés Calamaro:Flaca|Maná:Rayando el Sol,Oye Mi Amor|Hombres G:Devuélveme a Mi Chica','Baladas para sufrir':'Luis Miguel:La Incondicional,Ahora Te Puedes Marchar|Juan Gabriel:Querida,Así Fue|José José:El Triste|Rocío Dúrcal:Amor Eterno,La Gata Bajo la Lluvia','Clásicos en inglés':'Queen:Bohemian Rhapsody|Eagles:Hotel California|ABBA:Dancing Queen|Bon Jovi:Livin’ on a Prayer|Gloria Gaynor:I Will Survive'};
  const est=[],T=[]; for(const[n,s]of Object.entries(C)){const as=s.split('|').map(x=>{const[a,l]=x.split(':'),ts=l.split(',').map(t=>[a+'|'+t,t,a]);T.push(...ts);return[a,a,ts.length]});est.push([n,as])}
  const ll=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase(),A=est.flatMap(e=>e[1]).sort((a,b)=>a[0].localeCompare(b[0],'es')),F=T.filter((_,i)=>i%3===0),esp=ms=>new Promise(r=>setTimeout(r,ms)); let k=0;
  const x=(quien,t,mio)=>({k:++k,quien,t,mio:!!mio,mal:false}),S={t:'estado',fase:'canta',recibe:true,pan:true,rea:true,cat:T.length,ahora:x('John Doe','Los Prisioneros - Tren al Sur'),cola:[x('Ana','Gilda - Fuiste'),x('Beto','Eagles - Hotel California')]};
  const ve=()=>estado(structuredClone(S));
  setTimeout(()=>{S.rea=false;S.voto={seg:15,de:15,mio:'',n:3,mon:82};S.fase='voto';ve();setTimeout(()=>{const g=S.voto.mio||'ovacion';S.voto=null;S.fase='premio';S.res=g;ve();setTimeout(()=>{S.res='';S.rea=true;S.fase='canta';S.ahora=S.cola.shift()||S.ahora;ve()},5000)},15000)},25000);
  Red.conecta=()=>{Red.peer={};Red.con={open:true,send(){}};Red.aviso('Demostración: los temas no llegan a ningún TV.');ve();Vista.portada()}; Red.mira=()=>{};
  Red.pide=async m=>{await esp(m.q==='pide'?900:90);
    if(m.q==='portada')return{total:T.length,fijos:F.length,arts:A.length,est:[['Los que nunca fallan',0,F.length],...est.map(e=>[e[0],e[1].length,e[1].reduce((n,a)=>n+a[2],0)])]};
    if(m.q==='estante'){const e=est.find(e=>e[0]===m.n);return e?{arts:e[1]}:{temas:F}}
    if(m.q==='letra'){const ls=[...new Set(A.map(a=>ll(a[0])[0].toUpperCase()))],l=m.l||ls[0];return{ls,l,arts:A.filter(a=>ll(a[0])[0].toUpperCase()===l)}}
    if(m.q==='artista')return{temas:T.filter(t=>t[2]===m.k)}; if(m.q==='busca'){const p=ll(m.s).split(/\s+/);return{temas:T.filter(t=>p.every(q=>ll(t[0]).includes(q)))}}
    if(m.q==='azar')return{tema:F[Math.floor(Math.random()*F.length)]}; if(m.q==='yt')return{no:'En la demostración no se busca en YouTube.'};
    if(m.q==='baja'){S.cola=S.cola.filter(c=>c.k!==m.k);ve();return{ok:1}}
    if(m.q==='edita'){const c=S.cola.find(c=>c.k===m.k);if(c){c.quien=m.quien;c.dato=m.dato}ve();return{ok:1}}
    if(m.q==='voto'){if(S.voto){if(!S.voto.mio)S.voto.n++;S.voto.mio=m.v;S.voto.seg=Math.max(0,(vFin-Date.now())/1000);ve()}return{ok:1}}
    if(m.q==='pancarta')return{ok:'luego'};
    if(m.q==='pide'){const[a,t]=m.k.split('|'),n=`${a} - ${t}`,r=[S.ahora,...S.cola].find(c=>c.t===n);if(r&&!m.igual)return{rep:r.quien};S.cola.push(Object.assign(x(m.quien,n,1),{dato:m.dato}));ve();return{ok:S.cola.length}}
    return{}};
})();
