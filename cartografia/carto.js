// Cartografía viva de Colima. Página aparte del sitio: solo quien la abre descarga el mapa y sus datos.
// Cada capa se pide al prenderla por primera vez.
import * as maplibregl from './vendor/maplibre-gl.mjs';

const SUPA='https://ivbaydrnnjqrsljzjhkd.supabase.co',CLAVE='sb_publishable_EKXVsBZuxJd3Y0pdiwnYbA_xjWe6DAb';
const COLIMA=[[-104.72,18.66],[-103.47,19.52]];
const $=id=>document.getElementById(id);
const aviso=(t,ms=5000)=>{const a=$('vv-aviso');a.textContent=t;a.hidden=!t;clearTimeout(aviso.t);if(t)aviso.t=setTimeout(()=>a.hidden=true,ms)};
const nodo=(tag,props={},...hijos)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='style')n.style.cssText=v;else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)n.setAttribute(k,v===true?'':v)}n.append(...hijos.filter(h=>h!=null));return n};

const TEMAS={agua:'Agua',naturaleza:'Naturaleza',costa:'Costa y mar',ciudad:'Ciudad y parques',residuos:'Residuos',energia:'Energía',alimentos:'Alimentos y campo',clima:'Clima y riesgos'};
const CAPAS_VOCES={lugar:['Lugares que cuidamos','#4f7a4a','#cfe3a8'],problematica:['Problemáticas','#d0603f','#f2a98e'],accion:['Acciones y propuestas','#7a68c4','#d9cff3']};
const UBICACION={revisada:'Revisada con quien la aportó',aproximada:'Aproximada',general:'Todo Colima',sin:'Sin ubicación'};
const ESTADO={ocurre:'Ya ocurre',curso:'En curso',propuesta:'Propuesta'};
const ORIGEN={taller:'Taller de mapeo',lona:'Lona en actividad',virtual:'Mapeo virtual'};

// Íconos de trazo sencillos para los encabezados de grupo.
const ICONOS={voces:'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z',vv:'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z',
 nat:'M5 19c9 0 14-6 14-14-8 0-14 5-14 14zm0 0 7-7',perd:'M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-6 1-9z',
 cont:'M4 20V10l5 3V10l5 3V6h4v14z',clima:'M3 14c3-3 5 3 9 0s6 3 9 0M3 19c3-3 5 3 9 0s6 3 9 0M12 3v6',terr:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z'};

// listo:false = la capa está diseñada pero sus datos aún no se preparan; se ve desactivada con su fuente.
const GRUPOS=[
 {id:'voces',nombre:'Mapeo colectivo',resumen:'Lugares, problemáticas y acciones, por tema',c:'#cfe3a8',t:'#27500a',abierto:true,temas:true,capas:[
  {id:'lugar',nombre:'Lugares que cuidamos',color:'#4f7a4a',fuente:'Talleres, lona y mapeo virtual',listo:true,on:true},
  {id:'problematica',nombre:'Problemáticas',color:'#d0603f',fuente:'Talleres, lona y mapeo virtual',listo:true,on:true},
  {id:'accion',nombre:'Acciones y propuestas',color:'#7a68c4',fuente:'Talleres, lona y mapeo virtual',listo:true,on:true}]},
 {id:'vv',nombre:'Proyectos en el territorio',resumen:'De colectivos y organizaciones',c:'#d9cff3',t:'#3c3489',capas:[
  {id:'proyectos',nombre:'Proyectos de colectivos y organizaciones',color:'#6a5bb8',fuente:'Registro de proyectos · próximamente'},
  {id:'talleres',nombre:'Talleres y actividades próximas',color:'#b58a1c',fuente:'Calendario de las organizaciones · próximamente'}]},
 {id:'nat',nombre:'Naturaleza y biodiversidad',resumen:'Árboles, manglares y áreas protegidas',c:'#9cc7c0',t:'#04342c',capas:[
  {id:'arboles',nombre:'Árboles y manglar',color:'#3f7a4f',fuente:'ESA WorldCover 2021 · CC BY 4.0',listo:true,tipo:'imagen',archivo:'arboles.webp',opacidad:.8},
  {id:'cobertura',nombre:'Cobertura del suelo',color:'#c9a227',fuente:'ESA WorldCover 2021 · CC BY 4.0',listo:true,tipo:'imagen',archivo:'cobertura.webp',opacidad:.75,nota:'Verde oscuro: árboles · verde claro: matorral · amarillo: pastizal · naranja: cultivos · rojo: urbano · morado: manglar · azul: agua'},
  {id:'anp',nombre:'Áreas protegidas federales',color:'#a0447a',fuente:'CONANP · geometría simplificada',listo:true,tipo:'zonas',archivo:'anp.geojson'},
  {id:'rios',nombre:'Ríos y arroyos principales',color:'#2f7fc0',fuente:'INEGI, Red Hidrográfica 1:250 000, vía IDEFOR-CONAFOR',listo:true,tipo:'lineas',archivo:'rios.geojson',nota:'Escala 1:250 000: muestra los cauces principales, no todos los arroyos.'},
  {id:'advc',nombre:'Áreas voluntarias de conservación (ADVC)',color:'#5c8a3a',fuente:'CONANP vía IDEFOR: sin ADVC registradas en Colima (corte abril 2022)'},
  {id:'manglar',nombre:'Manglares detallados',color:'#2f8a80',fuente:'CONABIO · por confirmar'}]},
 {id:'perd',nombre:'Lo que se está perdiendo',resumen:'Pérdida de bosque, incendios y costa',c:'#f2a98e',t:'#4a1b0c',capas:[
  {id:'perdida',nombre:'Pérdida de cobertura arbórea',color:'#d9542c',fuente:'Global Forest Watch · por confirmar'},
  {id:'incendios',nombre:'Incendios forestales 2024 y 2025',color:'#b4400c',fuente:'CONAFOR, polígonos de incendios forestales, vía IDEFOR',listo:true,tipo:'puntos',archivo:'incendios.geojson',nota:'Cada círculo es un incendio registrado; el tamaño indica las hectáreas afectadas. Oscuro: 2024 · claro: 2025.'},
  {id:'bajas',nombre:'Zonas bajas de la costa (hasta 20 m)',color:'#5b4fc4',fuente:'Relieve de AWS Terrain Tiles · no indica riesgo de inundación',listo:true,tipo:'imagen',archivo:'zonas-bajas.webp',opacidad:.85}]},
 {id:'cont',nombre:'Contaminación',resumen:'Fuentes registradas y denuncias',c:'#f4cf6e',t:'#412402',capas:[
  {id:'retc',nombre:'Fuentes registradas de contaminantes',color:'#8a5a2b',fuente:'RETC, SEMARNAT · por confirmar'},
  {id:'denuncias',nombre:'Denuncias del mapeo',color:'#d0603f',fuente:'Problemáticas del tema Residuos',listo:true},
  {id:'aire',nombre:'Calidad del aire',color:'#8f8f8f',fuente:'Sin monitoreo local publicado'}]},
 {id:'clima',nombre:'El clima que viene',resumen:'Vulnerabilidad, temperatura y nivel del mar',c:'#a9c8ec',t:'#042c53',capas:[
  {id:'v-inundacion',nombre:'Vulnerabilidad por inundaciones',color:'#3e6fb3',fuente:'INECC, Atlas Nacional de Vulnerabilidad al Cambio Climático',listo:true,tipo:'clases',campo:'inundacion',archivo:'vulnerabilidad.geojson',unica:'vul',nota:'Vulnerabilidad de los asentamientos humanos por municipio. No marca zonas que se inundan.'},
  {id:'v-deslaves',nombre:'Vulnerabilidad por deslaves',color:'#8a5a2b',fuente:'INECC, Atlas Nacional de Vulnerabilidad al Cambio Climático',listo:true,tipo:'clases',campo:'deslaves',archivo:'vulnerabilidad.geojson',unica:'vul',nota:'Vulnerabilidad de los asentamientos humanos por municipio.'},
  {id:'v-dengue',nombre:'Vulnerabilidad de la población al dengue',color:'#b4400c',fuente:'INECC, Atlas Nacional de Vulnerabilidad al Cambio Climático',listo:true,tipo:'clases',campo:'dengue',archivo:'vulnerabilidad.geojson',unica:'vul',nota:'Ante el aumento de la distribución potencial del dengue, por municipio.'},
  {id:'temperatura',nombre:'Temperatura media y cambio proyectado',color:'#d9542c',fuente:'WorldClim o CONABIO · por preparar'},
  {id:'zonas-inundables',nombre:'Zonas inundables',color:'#2f7fc0',fuente:'CENAPRED, Atlas Nacional de Riesgos · por confirmar'},
  {id:'mar',nombre:'Nivel del mar 2050 · 2100',color:'#3e6fb3',fuente:'IPCC AR6 · por preparar'},
  {id:'sequia',nombre:'Sequía histórica',color:'#c28e00',fuente:'Monitor de Sequía · por confirmar'},
  {id:'emisiones',nombre:'Emisiones por fuente',color:'#6c5a4a',fuente:'Por definir'}]},
 {id:'terr',nombre:'Límites y nombres',resumen:'Municipios de Colima',c:'#ead9b4',t:'#3b3226',capas:[
  {id:'municipios',nombre:'Municipios',color:'#8a7a55',fuente:'CONABIO e INEGI, 2023',listo:true,on:true},
  {id:'relieve',nombre:'Relieve sombreado',color:'#85b27a',fuente:'AWS Terrain Tiles',listo:true,tipo:'imagen',archivo:'relieve.webp',opacidad:.55}]}];
// Las imágenes del prototipo cubren este rectángulo (grados).
const RECTANGULO=[[-104.7,19.53],[-103.45,19.53],[-103.45,18.63],[-104.7,18.63]];
const capa=id=>GRUPOS.flatMap(g=>g.capas).find(c=>c.id===id);
let temaElegido='';

// ── Mapa base: OpenFreeMap; si no responde, un fondo sencillo para que el mapa funcione igual ──
const ESTILO_SENCILLO={version:8,sources:{},layers:[{id:'fondo',type:'background',paint:{'background-color':'#e9e4d8'}}]};
async function estiloBase(){
 try{const c=new AbortController(),t=setTimeout(()=>c.abort(),5000);const r=await fetch('https://tiles.openfreemap.org/styles/positron',{signal:c.signal});clearTimeout(t);if(r.ok)return {estilo:await r.json(),conCalles:true}}catch{}
 return {estilo:ESTILO_SENCILLO,conCalles:false};
}
const {estilo,conCalles}=await estiloBase();
const mapa=new maplibregl.Map({container:'mapa',style:estilo,bounds:COLIMA,fitBoundsOptions:{padding:{top:30,bottom:30,left:innerWidth>760?400:20,right:30}},attributionControl:{compact:true}});
mapa.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');
await new Promise(ok=>mapa.loaded()?ok():mapa.once('load',ok));
if(!conCalles)aviso('El mapa base con calles no respondió. Se muestra el mapa sencillo.',6000);

// ── Municipios ──
const municipios=await fetch('./datos/municipios.geojson').then(r=>r.json());
mapa.addSource('municipios',{type:'geojson',data:municipios});
mapa.addLayer({id:'municipios-relleno',type:'fill',source:'municipios',paint:{'fill-color':'#ecdcaa','fill-opacity':conCalles?0.18:1}});
mapa.addLayer({id:'municipios-borde',type:'line',source:'municipios',paint:{'line-color':'#8a7a55','line-width':1.4}});
mapa.addLayer({id:'municipios-nombre',type:'symbol',source:'municipios',layout:{'text-field':['get','nombre'],'text-size':13,'text-font':conCalles?['Noto Sans Regular']:[]},paint:{'text-color':'#3b3226','text-halo-color':'#fff','text-halo-width':1.5}});
if(!conCalles)mapa.setLayoutProperty('municipios-nombre','visibility','none');

// ── Aportes publicados (vista pública: solo lo que el equipo marcó como publicado) ──
let aportes=null;
async function cargarAportes(){
 if(aportes)return aportes;
 try{const r=await fetch(SUPA+'/rest/v1/vv_mapa_publico?select=*',{headers:{apikey:CLAVE}});aportes=r.ok?await r.json():[]}catch{aportes=[]}
 const conPunto=aportes.filter(a=>a.lat!=null&&a.lon!=null);
 mapa.addSource('aportes',{type:'geojson',data:{type:'FeatureCollection',features:conPunto.map(a=>({type:'Feature',properties:{...a,aprox:a.ubicacion!=='revisada'},geometry:{type:'Point',coordinates:[a.lon,a.lat]}}))}});
 // Ubicación aproximada: un halo amplio en lugar de un punto exacto.
 mapa.addLayer({id:'aportes-halo',type:'circle',source:'aportes',filter:['==',['get','aprox'],true],paint:{'circle-radius':['interpolate',['linear'],['zoom'],8,14,13,34],'circle-color':['match',['get','capa'],'lugar','#4f7a4a','problematica','#d0603f','#7a68c4'],'circle-opacity':.18}});
 mapa.addLayer({id:'aportes-punto',type:'circle',source:'aportes',paint:{'circle-radius':['interpolate',['linear'],['zoom'],8,7,13,11],'circle-color':['match',['get','capa'],'lugar','#4f7a4a','problematica','#d0603f','#7a68c4'],'circle-stroke-color':'#fff','circle-stroke-width':3}});
 mapa.on('click','aportes-punto',e=>abrirFicha(e.features[0].properties));
 mapa.on('mouseenter','aportes-punto',()=>mapa.getCanvas().style.cursor='pointer');mapa.on('mouseleave','aportes-punto',()=>mapa.getCanvas().style.cursor='');
 const sinPunto=aportes.length-conPunto.length;
 if(!aportes.length)aviso('Todavía no hay aportes publicados. Aparecerán aquí después de los primeros talleres.',7000);
 else if(sinPunto)aviso(sinPunto+' aporte(s) hablan de todo Colima o no tienen lugar exacto; no aparecen como punto.',6000);
 return aportes;
}
function filtroAportes(){
 const capasOn=['lugar','problematica','accion'].filter(id=>capa(id).on);
 const f=['all',['in',['get','capa'],['literal',capasOn]]];
 if(capa('denuncias').on)f[1]=['any',f[1],['all',['==',['get','capa'],'problematica'],['==',['get','tema'],'residuos']]];
 if(temaElegido)f.push(['any',['==',['get','tema'],temaElegido],['==',['get','tema_relacionado'],temaElegido]]);
 for(const l of ['aportes-halo','aportes-punto'])if(mapa.getLayer(l))mapa.setFilter(l,l==='aportes-halo'?['all',f,['==',['get','aprox'],true]]:f);
}

// Vista de calle: abre Google Street View en otra pestaña (enlace público, sin clave ni costo).
const enlaceCalle=(lat,lon)=>'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+Number(lat).toFixed(6)+','+Number(lon).toFixed(6);
const botonCalle=(lat,lon,texto='Ver la calle en Street View ↗')=>nodo('a',{class:'vv-calle',href:enlaceCalle(lat,lon),target:'_blank',rel:'noopener noreferrer'},texto);
function abrirFicha(a){
 const [nombreCapa,,fondo]=CAPAS_VOCES[a.capa]||['Aporte','','#f2a98e'];
 const f=$('vv-ficha');f.style.setProperty('--c',fondo);f.replaceChildren(
  nodo('header',{},nombreCapa+(a.tema?' · '+(TEMAS[a.tema]||''):''),nodo('button',{type:'button','aria-label':'Cerrar ficha',onclick:()=>f.hidden=true},'×')),
  nodo('div',{},nodo('h2',{},a.titulo||'Aporte'),a.relato?nodo('p',{},a.relato):null,
   nodo('dl',{},...[['Lugar',[a.localidad,a.municipio].filter(Boolean).join(', ')],['Ubicación',UBICACION[a.ubicacion]],['Estado',ESTADO[a.estado_accion]],['Origen',[ORIGEN[a.origen],a.fecha].filter(Boolean).join(' · ')],['Clave',a.clave]]
    .filter(([,v])=>v).flatMap(([k,v])=>[nodo('dt',{},k),nodo('dd',{},v)])),
   a.lat!=null&&a.lon!=null?botonCalle(a.lat,a.lon):null));
 f.hidden=false;
}

// ── Panel ──
function pintarPanel(){
 const cont=$('vv-grupos');cont.replaceChildren();
 for(const g of GRUPOS){
  const activas=g.capas.filter(c=>c.on).length;
  const cab=nodo('button',{type:'button','aria-expanded':String(!!g.abierto),onclick:()=>{g.abierto=!g.abierto;pintarPanel()}},
   nodo('span',{class:'vv-grupo-icono','aria-hidden':'true'}),
   nodo('span',{style:'flex:1'},nodo('strong',{},g.nombre),nodo('small',{},g.resumen+(activas?' · '+activas+(activas>1?' activas':' activa'):''))),
   nodo('span',{'aria-hidden':'true',style:'font-size:18px'},g.abierto?'−':'+'));
  cab.querySelector('.vv-grupo-icono').innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="'+g.t+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+ICONOS[g.id]+'"/></svg>';
  const sec=nodo('section',{class:'vv-grupo',style:'--c:'+g.c+';--t:'+g.t},cab);
  if(g.abierto){
   const lista=nodo('div',{class:'vv-capas'});
   for(const c of g.capas)lista.append(nodo('div',{class:'vv-capa'},nodo('span',{class:'vv-punto','aria-hidden':'true',style:'background:'+c.color+(c.listo?'':';opacity:.45')}),
    nodo('span',{},c.nombre,nodo('em',{},c.fuente),c.nota&&c.on?nodo('em',{},c.nota):null),
    nodo('button',{type:'button',class:'vv-interruptor',role:'switch','aria-checked':String(!!c.on),'aria-label':'Mostrar '+c.nombre,disabled:!c.listo,title:c.listo?'':'Esta capa todavía se está preparando',onclick:()=>cambiar(c)})));
   if(g.temas)lista.append(nodo('div',{class:'vv-temas'},nodo('p',{},'Filtrar por tema'),...Object.entries(TEMAS).map(([id,t])=>nodo('button',{type:'button',class:'vv-chip','aria-pressed':String(temaElegido===id),onclick:()=>{temaElegido=temaElegido===id?'':id;filtroAportes();pintarPanel()}},t))));
   sec.append(lista);
  }
  cont.append(sec);
 }
 pintarLeyenda();
}
async function capaDeDatos(c){
 const id='capa-'+c.id;
 if(!mapa.getLayer(id)){
  const debajo=mapa.getLayer('municipios-borde')?'municipios-borde':undefined;
  if(c.tipo==='imagen'){mapa.addSource(id,{type:'image',url:'./datos/'+c.archivo,coordinates:RECTANGULO});mapa.addLayer({id,type:'raster',source:id,paint:{'raster-opacity':c.opacidad??.8,'raster-resampling':'nearest'}},debajo)}
  else{
   const datos=await fetch('./datos/'+c.archivo).then(r=>r.json());mapa.addSource(id,{type:'geojson',data:datos});
   const globo=(e,...lineas)=>new maplibregl.Popup({offset:6}).setLngLat(e.lngLat).setDOMContent(nodo('div',{class:'vv-globo'},...lineas,nodo('small',{},'Fuente: '+c.fuente))).addTo(mapa);
   if(c.tipo==='lineas'){
    mapa.addLayer({id,type:'line',source:id,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.color,'line-opacity':.85,'line-width':['interpolate',['linear'],['zoom'],8,['match',['get','orden'],5,1.8,4,1.3,.7],12,['match',['get','orden'],5,4,4,3,1.6]]}},debajo);
    mapa.on('click',id,e=>{const p=e.features[0].properties;if(p.nombre)globo(e,nodo('strong',{},p.nombre))});
   }else if(c.tipo==='puntos'){
    mapa.addLayer({id,type:'circle',source:id,paint:{'circle-color':['match',['get','anio'],2025,'#e0632a','#9b2f0a'],'circle-opacity':.7,'circle-stroke-color':'#fff','circle-stroke-width':1,'circle-radius':['interpolate',['linear'],['sqrt',['get','ha']],0,3,10,7,52,20]}});
    mapa.on('click',id,e=>{const p=e.features[0].properties;globo(e,nodo('strong',{},'Incendio forestal · '+p.fecha),nodo('span',{},p.municipio+' · '+p.ha+' ha'),nodo('span',{},'Vegetación: '+p.vegetacion),nodo('span',{},'Causa registrada: '+p.causa))});
   }else if(c.tipo==='clases'){
    const COL=['match',['get',c.campo],'Muy bajo','#f3ecc9','Bajo','#f2d58a','Medio','#eba25a','Alto','#d7603a','Muy alto','#9b2f2a','#cccccc'];
    mapa.addLayer({id,type:'fill',source:id,paint:{'fill-color':COL,'fill-opacity':.7}},debajo);
    mapa.on('click',id,e=>{const p=e.features[0].properties;globo(e,nodo('strong',{},p.nombre),nodo('span',{},c.nombre+': '+p[c.campo]),nodo('span',{},'Escenario 2041–2060 (SSP2-4.5): '+p[c.campo+'_2050']))});
   }else{
    mapa.addLayer({id,type:'fill',source:id,paint:{'fill-color':c.color,'fill-opacity':.35}},debajo);
    mapa.addLayer({id:id+'-borde',type:'line',source:id,paint:{'line-color':c.color,'line-width':2}},debajo);
    mapa.on('click',id,e=>globo(e,nodo('strong',{},e.features[0].properties.nombre)));
   }
  }
 }
 for(const l of [id,id+'-borde'])if(mapa.getLayer(l))mapa.setLayoutProperty(l,'visibility',c.on?'visible':'none');
}
async function cambiar(c){
 c.on=!c.on;
 // Las capas de vulnerabilidad se tapan entre sí: solo una a la vez.
 if(c.on&&c.unica)for(const o of GRUPOS.flatMap(g=>g.capas))if(o!==c&&o.unica===c.unica&&o.on){o.on=false;await capaDeDatos(o)}
 if(c.tipo)await capaDeDatos(c);
 else if(c.id==='municipios')for(const l of ['municipios-relleno','municipios-borde'])mapa.setLayoutProperty(l,'visibility',c.on?'visible':'none');
 else{await cargarAportes();filtroAportes()}
 pintarPanel();
}
function pintarLeyenda(){
 const l=$('vv-leyenda');const on=GRUPOS.flatMap(g=>g.capas).filter(c=>c.on&&c.id!=='municipios');
 l.replaceChildren(...on.filter(c=>c.tipo!=='clases').map(c=>nodo('span',{},nodo('span',{class:'vv-punto',style:'background:'+c.color}),c.nombre)));
 const vul=on.find(c=>c.tipo==='clases');
 if(vul)l.append(nodo('span',{},vul.nombre+':'),...[['Muy bajo','#f3ecc9'],['Bajo','#f2d58a'],['Medio','#eba25a'],['Alto','#d7603a'],['Muy alto','#9b2f2a']].map(([t,col])=>nodo('span',{},nodo('span',{class:'vv-punto',style:'background:'+col}),t)));
 if(on.some(c=>['lugar','problematica','accion','denuncias'].includes(c.id)))l.append(nodo('span',{},nodo('span',{class:'vv-punto',style:'background:rgba(208,96,63,.25);width:22px;height:22px'}),'Ubicación aproximada'));
}
const plegar=document.querySelector('.vv-panel-plegar');
const ponerPanel=abierto=>{plegar.setAttribute('aria-expanded',String(abierto));plegar.textContent=abierto?'Ocultar capas':'Ver capas';$('vv-panel-cuerpo').hidden=!abierto};
plegar.addEventListener('click',()=>ponerPanel(plegar.getAttribute('aria-expanded')!=='true'));
// En celular el mapa se ve primero; las capas se abren con «Ver capas».
if(innerWidth<=760)ponerPanel(false);

// ── Buscar municipio o localidad (sin servicios externos) ──
let localidades=null;
const buscar=$('vv-buscar');
buscar.addEventListener('focus',async()=>{
 if(localidades)return;localidades=await fetch('./datos/localidades.json').then(r=>r.json()).catch(()=>[]);
 $('vv-lugares').replaceChildren(...municipios.features.map(f=>nodo('option',{value:f.properties.nombre})),...localidades.map(l=>nodo('option',{value:l.n+', '+l.m})));
},{once:true});
buscar.addEventListener('change',()=>{
 const v=buscar.value.trim().toLowerCase();if(!v)return;
 const m=municipios.features.find(f=>f.properties.nombre.toLowerCase()===v);
 if(m){const b=new maplibregl.LngLatBounds();const walk=c=>typeof c[0]==='number'?b.extend(c):c.forEach(walk);walk(m.geometry.coordinates);mapa.fitBounds(b,{padding:{top:40,bottom:40,left:innerWidth>760?420:20,right:40}});return}
 const l=(localidades||[]).find(x=>(x.n+', '+x.m).toLowerCase()===v)||(localidades||[]).find(x=>x.n.toLowerCase().startsWith(v));
 if(l)mapa.flyTo({center:[l.lon,l.lat],zoom:13});else aviso('No encontré ese lugar en Colima.');
});

// ── Menú del sitio: el mismo que se elige en el editor ──
fetch(SUPA+'/rest/v1/vv_sitio_ajustes?select=valor&clave=eq.menu',{headers:{apikey:CLAVE}}).then(r=>r.ok?r.json():[]).then(x=>{
 const menu=x?.[0]?.valor;if(!Array.isArray(menu)||!menu.length)return;
 const nav=$('vv-menu');const items=menu.map(m=>{const ruta=String(m.ruta||'').replace(/^#?\/?/,'');return nodo('a',{href:ruta==='cartografia'?'./':'../#/'+(ruta==='index'?'':ruta)},m.texto||m.titulo||ruta)});
 if(!menu.some(m=>/cartografia/.test(m.ruta||'')))items.push(nodo('a',{href:'./'},'Cartografía viva'));
 items.forEach(a=>{if(a.getAttribute('href')==='./')a.setAttribute('aria-current','page')});nav.replaceChildren(...items);
}).catch(()=>{});

// Clic derecho (o mantener presionado en celular) en cualquier punto del mapa: ver la calle ahí.
const globo=new maplibregl.Popup({closeButton:true,closeOnClick:true,offset:8});
const abrirGlobo=ll=>globo.setLngLat(ll).setDOMContent(nodo('div',{class:'vv-globo'},botonCalle(ll.lat,ll.lng,'Ver la calle aquí ↗'),nodo('small',{},'Si Google no tiene fotos de ese lugar, mostrará la más cercana.'))).addTo(mapa);
mapa.on('contextmenu',e=>abrirGlobo(e.lngLat));
// iPhone no avisa el «mantener presionado»: se mide aquí (un dedo, quieto, 0.6 s).
let presion=null;
mapa.on('touchstart',e=>{clearTimeout(presion);if(e.originalEvent.touches.length!==1)return;const ll=e.lngLat;presion=setTimeout(()=>abrirGlobo(ll),600)});
for(const ev of ['touchend','touchmove','touchcancel','movestart'])mapa.on(ev,()=>clearTimeout(presion));
pintarPanel();
await cargarAportes();filtroAportes();
