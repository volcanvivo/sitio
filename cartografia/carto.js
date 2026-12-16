// Cartografía viva de Colima. Página aparte del sitio: solo quien la abre descarga el mapa y sus datos.
// Cada capa se pide al prenderla por primera vez.
import * as maplibregl from './vendor/maplibre-gl.mjs';

const SUPA='https://ivbaydrnnjqrsljzjhkd.supabase.co',CLAVE='sb_publishable_EKXVsBZuxJd3Y0pdiwnYbA_xjWe6DAb';
// Versión de los datos: cámbiala al actualizar un archivo para que los navegadores no usen la copia vieja.
const V='20261215h';
const MAX_CONTEXTO=3;
const COLIMA=[[-104.72,18.66],[-103.47,19.52]];
const $=id=>document.getElementById(id);
const aviso=(t,ms=5000)=>{const a=$('vv-aviso');a.textContent=t;a.hidden=!t;clearTimeout(aviso.t);if(t)aviso.t=setTimeout(()=>a.hidden=true,ms)};
const nodo=(tag,props={},...hijos)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='style')n.style.cssText=v;else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)n.setAttribute(k,v===true?'':v)}n.append(...hijos.filter(h=>h!=null));return n};

const TEMAS={agua:'Agua',naturaleza:'Naturaleza',costa:'Costa y mar',ciudad:'Ciudad y parques',residuos:'Residuos',energia:'Energía',alimentos:'Alimentos y campo',clima:'Clima y riesgos'};
const CAPAS_VOCES={lugar:['Lugares que cuidamos','#4f7a4a','#cfe3a8'],problematica:['Problemáticas','#d0603f','#f2a98e'],accion:['Acciones y propuestas','#7a68c4','#d9cff3']};
const UBICACION={revisada:'Revisada con quien la aportó',aproximada:'Aproximada',general:'Todo Colima',sin:'Sin ubicación'};
const ESTADO={ocurre:'Ya ocurre',curso:'En curso',propuesta:'Propuesta'};
const ORIGEN={taller:'Taller de mapeo',lona:'Lona en actividad',virtual:'Mapeo virtual'};

// Dibujos de las capas propias: deben coincidir con vvMapaSimbolos de frontend/panel/mapa-panel.js.
const SIMBOLOS={
 mina:['Mina o concesión minera','infra','M5 21V9l7-6 7 6v12M5 13h14M9 21v-4h6v4M12 3v4'],
 fabrica:['Fábrica o industria','infra','M3 21V11l5 3v-3l5 3V5h4v16H3zM15 5V2M7 18h2M11 18h2'],
 termoelectrica:['Termoeléctrica','infra','M6 21c1.5-5 1.5-11 0-17h12c-1.5 6-1.5 12 0 17zM13 8l-3 5h4l-3 5'],
 gas:['Gas: planta o terminal','infra','M5 10a7 4 0 0 1 14 0v7a7 4 0 0 1-14 0zM5 10a7 4 0 0 0 14 0M12 3v3'],
 ducto:['Ducto o gasoducto','infra','M2 9h20M2 15h20M6 9v6M18 9v6M12 9v6'],
 puerto:['Puerto','infra','M3 16l2 5h14l2-5zM6 16V9h12v7M12 9V3M9 6h6'],
 tiradero:['Tiradero o relleno','infra','M4 7h16M10 7V4h4v3M6 7l1 14h10l1-14M10 11v6M14 11v6'],
 ganaderia:['Ganadería','infra','M3 21V10l9-6 9 6v11zM9 21v-6h6v6M3 10h18'],
 monocultivo:['Monocultivo o agroquímicos','infra','M4 20h16M7 20v-6M12 20v-6M17 20v-6M7 14c-2-1-2-3 0-4 2 1 2 3 0 4zM12 14c-2-1-2-3 0-4 2 1 2 3 0 4zM17 14c-2-1-2-3 0-4 2 1 2 3 0 4z'],
 desmonte:['Desmonte o tala','dano','M12 3l5 7h-3l4 6H6l4-6H7zM12 16v5M3 3l18 18'],
 megaproyecto:['Megaproyecto u obra','dano','M6 21V4h2v17M8 5h13M18 5v5M3 21h8M16 10h4v3h-4z'],
 agua:['Agua contaminada o despojada','dano','M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11zM9.5 12.5l5 5M14.5 12.5l-5 5'],
 derrame:['Derrame','dano','M12 3s4 5 4 8a4 4 0 0 1-8 0c0-3 4-8 4-8zM3 20c3-2 6 2 9 0s6 2 9 0'],
 incendio:['Incendio provocado','dano','M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-6 1-9zM4 21h16'],
 cuidado:['Iniciativa de cuidado','cuidado','M5 19c9 0 14-6 14-14-8 0-14 5-14 14zm0 0 7-7'],
 otro:['Otro','otro','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v5M12 16v1']
};
const GRUPOS_SIMBOLO={infra:{forma:'cuadro',fondo:'#2c2c2c',borde:'#fac775',trazo:'#fac775'},dano:{forma:'circulo',fondo:'#faece7',borde:'#993c1d',trazo:'#712b13'},cuidado:{forma:'circulo',fondo:'#eaf3de',borde:'#3b6d11',trazo:'#27500a'},otro:{forma:'circulo',fondo:'#ffffff',borde:'#5e5e5e',trazo:'#444444'}};
// Dibuja un símbolo en un lienzo (64 px, se muestra a 32 px). activo = rombo rojo arriba a la derecha.
function lienzoSimbolo(id,activo){
 const s=SIMBOLOS[id]||SIMBOLOS.otro,g=GRUPOS_SIMBOLO[s[1]],cv=document.createElement('canvas');cv.width=cv.height=72;const c=cv.getContext('2d');
 c.scale(2,2);c.translate(1,3);c.lineWidth=2.5;c.fillStyle=g.fondo;c.strokeStyle=g.borde;
 if(g.forma==='cuadro'){c.beginPath();c.roundRect(2,2,28,28,6);c.fill();c.stroke()}else{c.beginPath();c.arc(16,16,14,0,Math.PI*2);c.fill();c.stroke()}
 c.save();c.translate(6,6);c.scale(.8333,.8333);c.strokeStyle=g.trazo;c.lineWidth=2.2;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(s[2]));c.restore();
 if(activo){c.save();c.translate(28,4);c.rotate(Math.PI/4);c.fillStyle='#e24b4a';c.strokeStyle='#fff';c.lineWidth=1.5;c.fillRect(-5,-5,10,10);c.strokeRect(-5,-5,10,10);c.restore()}
 return cv;
}

// Íconos de trazo sencillos para los encabezados de grupo.
const ICONOS={propias:'M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4',voces:'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z',vv:'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z',
 nat:'M5 19c9 0 14-6 14-14-8 0-14 5-14 14zm0 0 7-7',perd:'M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 0-6 1-9z',
 cont:'M4 20V10l5 3V10l5 3V6h4v14z',clima:'M3 14c3-3 5 3 9 0s6 3 9 0M3 19c3-3 5 3 9 0s6 3 9 0M12 3v6',terr:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z'};

// listo:false = la capa está diseñada pero sus datos aún no se preparan; se ve desactivada con su fuente.
// info = ficha de contexto: qué muestra, cómo se hizo, qué no dice y enlaces a la fuente original.
const INECC={como:'INECC combina tres componentes por municipio: exposición (clima actual y proyectado), sensibilidad y capacidad adaptativa, calculados con datos oficiales. Es un índice modelado, no una medición en campo.',limite:'Asigna un solo nivel a todo el municipio, aunque dentro haya zonas muy distintas. La plataforma del Atlas indica que está en revisión metodológica.',fecha:'Actualización publicada en 2024; consultado en diciembre de 2026.',enlaces:[['Atlas Nacional de Vulnerabilidad al Cambio Climático (INECC)','https://atlasvulnerabilidad.inecc.gob.mx/atlas/mapa']]};
const GRUPOS=[
 {id:'voces',nombre:'Mapeo colectivo',resumen:'Lo que las personas ubican en sus talleres: lugares, problemáticas y acciones',c:'#cfe3a8',t:'#27500a',abierto:true,temas:true,capas:[
  {id:'lugar',nombre:'Lugares que cuidamos',color:'#4f7a4a',fuente:'Talleres, lona y mapeo virtual',listo:true,on:true},
  {id:'problematica',nombre:'Problemáticas',color:'#d0603f',fuente:'Talleres, lona y mapeo virtual',listo:true,on:true},
  {id:'accion',nombre:'Acciones y propuestas',color:'#7a68c4',fuente:'Talleres, lona y mapeo virtual',listo:true,on:true}]},
 {id:'vv',nombre:'Proyectos en el territorio',resumen:'De colectivos y organizaciones',c:'#d9cff3',t:'#3c3489',capas:[
  {id:'proyectos',nombre:'Proyectos de colectivos y organizaciones',color:'#6a5bb8',fuente:'Registro de proyectos · próximamente'},
  {id:'talleres',nombre:'Talleres y actividades próximas',color:'#b58a1c',fuente:'Calendario de las organizaciones · próximamente'}]},
 {id:'nat',contexto:true,nombre:'Naturaleza y agua',resumen:'Árboles, cobertura, áreas protegidas y ríos',c:'#9cc7c0',t:'#04342c',capas:[
  {id:'arboles',nombre:'Árboles y manglar',color:'#3f7a4f',fuente:'ESA WorldCover 2021 · CC BY 4.0',listo:true,tipo:'imagen',archivo:'arboles.webp',opacidad:.8,leyenda:{clases:[['Árboles','#1f6b3e'],['Manglar','#5a2a92']]},
   info:{que:'Dónde hay cubierta de árboles (verde) y manglar (morado) en 2021.',como:'Clasificación automática de imágenes de satélite Sentinel-1 y Sentinel-2 hecha por la Agencia Espacial Europea, con píxeles de 10 m. Aquí se muestra simplificada a unos 150 m para que el mapa cargue rápido.',limite:'Es un solo año. No distingue bosque nativo de huertas o plantaciones, y puede confundir clases parecidas.',fecha:'2021.',enlaces:[['ESA WorldCover','https://esa-worldcover.org/']]}},
  {id:'cobertura',nombre:'Cobertura del suelo',color:'#c9a227',fuente:'ESA WorldCover 2021 · CC BY 4.0',listo:true,tipo:'imagen',archivo:'cobertura.webp',opacidad:.75,leyenda:{clases:[['Árboles','#246c3e'],['Matorral','#8db677'],['Pastizal','#d2d38a'],['Cultivos','#cab763'],['Urbano','#a7614c'],['Manglar','#534e87'],['Agua','#3985ca']]},
   info:{que:'Qué cubre el suelo: árboles, matorral, pastizal, cultivos, zonas urbanas, manglar y agua.',como:'Clasificación automática de imágenes de satélite Sentinel-1 y Sentinel-2, a 10 m, simplificada aquí a unos 150 m.',limite:'Es una foto de 2021, no muestra cambios en el tiempo. Las clases son generales; por ejemplo, «cultivos» no distingue milpa de monocultivo.',fecha:'2021.',enlaces:[['ESA WorldCover','https://esa-worldcover.org/']]}},
  {id:'anp',nombre:'Áreas protegidas federales',color:'#a0447a',fuente:'CONANP · geometría simplificada',listo:true,tipo:'zonas',archivo:'anp.geojson',leyenda:{clases:[['Área protegida federal','#a0447a']]},
   info:{que:'Las áreas naturales protegidas federales que tocan Colima: El Jabalí, Las Huertas, Volcán Nevado de Colima, Sierra de Manantlán y Canoas.',como:'Polígonos oficiales de la CONANP, simplificados para el mapa.',limite:'No incluye áreas protegidas estatales o municipales. Los bordes son aproximados.',fecha:'Según la versión del prototipo; por actualizar con la base vigente.',enlaces:[['CONANP','https://www.gob.mx/conanp'],['Capa en IDEFOR (CONAFOR)','https://idefor.cnf.gob.mx/layers/geonode:anp_4326']]}},
  {id:'rios',nombre:'Ríos y arroyos principales',color:'#2f7fc0',fuente:'INEGI, Red Hidrográfica 1:250 000, vía IDEFOR-CONAFOR',listo:true,tipo:'lineas',archivo:'rios.geojson',leyenda:{linea:'#2f7fc0',texto:'Más grueso: río más grande'},
   info:{que:'Los cauces principales de Colima con su nombre cuando lo tienen.',como:'Red trazada por INEGI a partir de la topografía y cartografía a escala 1:250 000. Aquí se muestran los ríos de orden 3 o mayor y los que INEGI clasifica como río.',limite:'A esta escala no aparecen muchos arroyos ni canales pequeños, y el trazo puede estar corrido unos cientos de metros.',fecha:'Edición 1.0 (2010).',enlaces:[['Capa en IDEFOR (CONAFOR)','https://idefor.cnf.gob.mx/layers/geonode:red_hidrografica_250k_ll']]}},
  {id:'advc',nombre:'Áreas voluntarias de conservación (ADVC)',color:'#5c8a3a',fuente:'CONANP vía IDEFOR: sin ADVC registradas en Colima (corte abril 2022)'},
  {id:'manglar',nombre:'Manglares detallados',color:'#2f8a80',fuente:'CONABIO · por confirmar'}]},
 {id:'perd',contexto:true,nombre:'Lo que se está perdiendo',resumen:'Incendios, pérdida de bosque y costa baja',c:'#f2a98e',t:'#4a1b0c',capas:[
  {id:'incendios',nombre:'Incendios forestales 2024 y 2025',color:'#b4400c',fuente:'CONAFOR, polígonos de incendios forestales, vía IDEFOR',listo:true,tipo:'puntos',archivo:'incendios.geojson',leyenda:{clases:[['2024','#9b2f0a'],['2025','#e0632a']],texto:'El tamaño indica las hectáreas'},
   info:{que:'Los incendios forestales que CONAFOR registró en Colima en 2024 y 2025, con fecha, superficie, vegetación y causa registrada.',como:'CONAFOR levanta el perímetro de cada incendio atendido. Aquí cada incendio se muestra como un círculo en su centro.',limite:'Solo incluye incendios registrados en terrenos forestales. La causa es la que anotó quien atendió el incendio.',fecha:'Temporadas 2024 y 2025.',enlaces:[['Incendios 2024 en IDEFOR','https://idefor.cnf.gob.mx/layers/geonode:_2024_incendios_forestales'],['Incendios 2025 en IDEFOR','https://idefor.cnf.gob.mx/layers/geonode:poligonos_aq_2025']]}},
  {id:'perdida',nombre:'Pérdida de cobertura arbórea 2001–2024',color:'#d6503a',fuente:'Hansen et al., Universidad de Maryland (Global Forest Watch) · CC BY 4.0',listo:true,tipo:'imagen',archivo:'perdida.webp',opacidad:.95,
   leyenda:{gradiente:['#fad65a','#f0963c','#d65032','#961e3c','#501446'],de:'2001',a:'2024',texto:'Año en que se perdió la cobertura'},
   info:{que:'Dónde se perdió cobertura de árboles en Colima y en qué año, de 2001 a 2024. En total suman cerca de 10,800 hectáreas dentro del estado.',como:'Análisis de imágenes de satélite Landsat de la Universidad de Maryland, con píxeles de unos 30 m. Es el mismo dato que muestra Global Forest Watch. Aquí se presenta a unos 60 m para que el mapa cargue rápido.',limite:'Pérdida de cobertura no es lo mismo que deforestación: incluye incendios, huracanes, aprovechamiento forestal y huertas que se renuevan, además del cambio de uso del suelo. No registra la recuperación. La forma de detectar la pérdida cambió con los años, así que comparar años distantes exige cautela.',fecha:'Versión 1.12, datos 2001–2024.',enlaces:[['Global Forest Change (Universidad de Maryland)','https://glad.earthengine.app/view/global-forest-change'],['Global Forest Watch','https://www.globalforestwatch.org/']]}},
  {id:'bajas',nombre:'Zonas bajas de la costa (hasta 20 m)',color:'#5b4fc4',fuente:'Relieve de AWS Terrain Tiles · no indica riesgo de inundación',listo:true,tipo:'imagen',archivo:'zonas-bajas.webp',opacidad:.85,leyenda:{clases:[['Terreno a 20 m o menos','#4848d8']]},
   info:{que:'El terreno cercano a la costa que está a 20 metros o menos sobre el nivel del mar.',como:'Se calculó con un modelo digital de elevación global (AWS Terrain Tiles, que reúne SRTM y otras fuentes).',limite:'Solo indica altura. No es un mapa de inundación ni de riesgo: no considera ríos, mareas, oleaje ni obras de protección.',fecha:'Elevación de varias fuentes, principalmente 2000.',enlaces:[['AWS Terrain Tiles','https://registry.opendata.aws/terrain-tiles/']]}}]},
 {id:'cont',contexto:true,nombre:'Contaminación',resumen:'Fuentes registradas y denuncias',c:'#f4cf6e',t:'#412402',capas:[
  {id:'retc',nombre:'Fuentes registradas de contaminantes',color:'#8a5a2b',fuente:'RETC, SEMARNAT · por confirmar'},
  {id:'denuncias',nombre:'Denuncias del mapeo',color:'#d0603f',fuente:'Problemáticas del tema Residuos',listo:true},
  {id:'aire',nombre:'Calidad del aire',color:'#8f8f8f',fuente:'Sin monitoreo local publicado'}]},
 {id:'clima',contexto:true,nombre:'Clima y vulnerabilidad',resumen:'Temperatura y vulnerabilidad por municipio',c:'#a9c8ec',t:'#042c53',capas:[
  {id:'temperatura',nombre:'Temperatura media anual',color:'#d9542c',fuente:'WorldClim 2.1, promedio 1970–2000 · CC BY 4.0',listo:true,tipo:'imagen',archivo:'temperatura.webp',opacidad:.8,nota:'Toca el mapa para ver la temperatura de ese punto.',leyenda:{gradiente:['#f5eec8','#f2c878','#ea9650','#d6603a','#a02c28'],de:'12 °C',a:'28 °C'},
   info:{que:'La temperatura media anual, la máxima del mes más caluroso y la mínima del mes más frío, en celdas de casi 1 km.',como:'Interpolación de datos de estaciones meteorológicas con apoyo de satélites (Fick y Hijmans, 2017).',limite:'Es el clima promedio de 1970 a 2000, no el actual. Donde hay pocas estaciones, como en la sierra, el dato es menos preciso.',fecha:'Promedio 1970–2000, versión 2.1 (2020).',enlaces:[['WorldClim 2.1','https://www.worldclim.org/data/worldclim21.html']]}},
  {id:'v-inundacion',nombre:'Vulnerabilidad por inundaciones',color:'#3e6fb3',fuente:'INECC, Atlas Nacional de Vulnerabilidad al Cambio Climático',listo:true,tipo:'clases',campo:'inundacion',futuro:true,archivo:'vulnerabilidad.geojson',unica:'vul',info:{...INECC,que:'Qué tan vulnerables son los asentamientos humanos de cada municipio ante inundaciones, hoy y en el escenario 2041–2060. No marca qué zonas se inundan.'}},
  {id:'v-deslaves',nombre:'Vulnerabilidad por deslaves',color:'#8a5a2b',fuente:'INECC, Atlas Nacional de Vulnerabilidad al Cambio Climático',listo:true,tipo:'clases',campo:'deslaves',futuro:true,archivo:'vulnerabilidad.geojson',unica:'vul',info:{...INECC,que:'Qué tan vulnerables son los asentamientos humanos de cada municipio ante deslaves, hoy y en el escenario 2041–2060.'}},
  {id:'v-dengue',nombre:'Vulnerabilidad de la población al dengue',color:'#b4400c',fuente:'INECC, Atlas Nacional de Vulnerabilidad al Cambio Climático',listo:true,tipo:'clases',campo:'dengue',futuro:true,archivo:'vulnerabilidad.geojson',unica:'vul',info:{...INECC,que:'Qué tan vulnerable es la población de cada municipio si aumenta la zona donde puede haber dengue, hoy y en el escenario 2041–2060.'}},
  {id:'temp-futura',nombre:'Temperatura proyectada 2041–2060',color:'#9b2f2a',fuente:'WorldClim CMIP6 · por preparar'},
  {id:'zonas-inundables',nombre:'Zonas inundables',color:'#2f7fc0',fuente:'CENAPRED, Atlas Nacional de Riesgos · por confirmar'},
  {id:'mar',nombre:'Nivel del mar 2050 · 2100',color:'#3e6fb3',fuente:'IPCC AR6 · por preparar'}]},
 {id:'terr',nombre:'Límites y nombres',resumen:'Municipios y relieve',c:'#ead9b4',t:'#3b3226',capas:[
  {id:'municipios',nombre:'Municipios',color:'#8a7a55',fuente:'CONABIO e INEGI, 2023',listo:true,on:true},
  {id:'relieve',nombre:'Relieve sombreado',color:'#85b27a',fuente:'AWS Terrain Tiles',listo:true,tipo:'imagen',archivo:'relieve.webp',opacidad:.55,
   info:{que:'Sombras que dejan ver montañas, barrancas y valles.',como:'Calculado a partir de un modelo digital de elevación global.',limite:'Es solo para orientarse; no indica pendientes exactas.',fecha:'Elevación de varias fuentes, principalmente 2000.',enlaces:[['AWS Terrain Tiles','https://registry.opendata.aws/terrain-tiles/']]}}]}];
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
// Quiénes hacen la cartografía: cada logo por separado (CCJ conserva su identidad propia).
mapa.addControl({onAdd(){const c=nodo('div',{class:'maplibregl-ctrl vv-logos'},nodo('small',{},'Cartografía en colaboración'),nodo('div',{},
 nodo('a',{href:'../',title:'Volcán Vivo'},nodo('img',{src:'./img/volcan-vivo.svg',alt:'Volcán Vivo',height:'48'})),
 nodo('img',{src:'./img/ccj-colima.webp?v='+V,alt:'CCJ Colima, Cumbres Climáticas Juveniles',height:'42'})));return c},onRemove(){}},'bottom-right');
mapa.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');
// El norte siempre arriba: sin rotar el mapa, con flecha de norte y barra de escala.
mapa.dragRotate.disable();mapa.touchZoomRotate.disableRotation();mapa.keyboard.disableRotation?.();
mapa.addControl({onAdd(){const c=nodo('div',{class:'maplibregl-ctrl vv-norte',role:'img','aria-label':'El norte está hacia arriba'});c.innerHTML='<svg width="30" height="40" viewBox="0 0 30 40" aria-hidden="true"><path d="M15 3 23 30 15 24 7 30z" fill="#17463B"/><path d="M15 3 15 24 7 30z" fill="#6f8f85"/><text x="15" y="39" text-anchor="middle" font-size="10" font-weight="700" fill="#17463B" font-family="Inter,system-ui,sans-serif">N</text></svg>';return c},onRemove(){}},'top-right');
mapa.addControl(new maplibregl.ScaleControl({unit:'metric',maxWidth:110}),'top-right');
await new Promise(ok=>mapa.loaded()?ok():mapa.once('load',ok));
if(!conCalles)aviso('El mapa base con calles no respondió. Se muestra el mapa sencillo.',6000);

// ── Municipios ──
const municipios=await fetch('./datos/municipios.geojson?v='+V).then(r=>r.json());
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

function fichaCapa(c){
 const i=c.info,f=$('vv-ficha');f.style.setProperty('--c','#e8eef7');
 f.replaceChildren(nodo('header',{},'Sobre esta capa',nodo('button',{type:'button','aria-label':'Cerrar ficha',onclick:()=>f.hidden=true},'×')),
  nodo('div',{},nodo('h2',{},c.nombre),
   nodo('dl',{style:'grid-template-columns:1fr'},...[['Qué muestra',i.que],['Cómo se hizo',i.como],['Lo que no dice',i.limite],['Fecha',i.fecha]].filter(([,v])=>v).flatMap(([k,v])=>[nodo('dt',{},k),nodo('dd',{},v)])),
   i.enlaces?.length?nodo('p',{class:'vv-fuentes'},'Fuente original'):null,nodo('div',{class:'vv-enlaces'},...(i.enlaces||[]).map(([t,u])=>nodo('a',{class:'vv-calle',href:u,target:'_blank',rel:'noopener noreferrer'},t+' ↗')))));
 f.hidden=false;
}

// ── Panel ──
function pintarPanel(){
 const cont=$('vv-grupos');cont.replaceChildren();
 let separador=false;
 for(const g of GRUPOS){
  if(g.contexto&&!separador){separador=true;cont.append(nodo('div',{class:'vv-contexto'},nodo('strong',{},'Capas de contexto'),nodo('p',{},'Datos oficiales y científicos para acompañar el mapeo. Puedes ver hasta '+MAX_CONTEXTO+' a la vez; toca ⓘ para saber de dónde vienen.')))}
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
    nodo('span',{},c.nombre,c.info?nodo('button',{type:'button',class:'vv-info','aria-label':'Sobre la capa '+c.nombre,onclick:()=>fichaCapa(c)},'ⓘ'):null,nodo('em',{},c.fuente),c.nota&&c.on?nodo('em',{},c.nota):null),
    nodo('button',{type:'button',class:'vv-interruptor',role:'switch','aria-checked':String(!!c.on),'aria-label':'Mostrar '+c.nombre,disabled:!c.listo,title:c.listo?'':'Esta capa todavía se está preparando',onclick:()=>cambiar(c)})));
   if(g.temas)lista.append(nodo('div',{class:'vv-temas'},nodo('p',{},'Filtrar por tema'),...Object.entries(TEMAS).map(([id,t])=>nodo('button',{type:'button',class:'vv-chip','aria-pressed':String(temaElegido===id),onclick:()=>{temaElegido=temaElegido===id?'':id;filtroAportes();pintarPanel()}},t))));
   sec.append(lista);
  }
  cont.append(sec);
 }
 pintarLeyenda();
}
// Temperatura: los valores viven en una imagen pequeña (rojo = media, verde = máxima, azul = mínima, en quintos de °C).
let valoresTemp=null;
async function cargarValoresTemp(){
 if(valoresTemp)return valoresTemp;
 const img=new Image();img.src='./datos/temperatura-valores.png?v='+V;await img.decode();
 const cv=document.createElement('canvas');cv.width=img.width;cv.height=img.height;const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(img,0,0);
 return valoresTemp={w:img.width,h:img.height,d:cx.getImageData(0,0,img.width,img.height).data};
}
async function tocarTemperatura(e){
 if(!capa('temperatura').on||mapa.queryRenderedFeatures(e.point).some(f=>f.layer.id!=='municipios-relleno'&&!f.layer.id.startsWith('capa-v-')))return;
 const t=await cargarValoresTemp(),{lng,lat}=e.lngLat;
 const x=Math.floor((lng+104.7)/1.25*t.w),y=Math.floor((19.53-lat)/0.9*t.h);
 if(x<0||y<0||x>=t.w||y>=t.h)return;const k=(y*t.w+x)*4;if(!t.d[k+3])return;
 new maplibregl.Popup({offset:6}).setLngLat(e.lngLat).setDOMContent(nodo('div',{class:'vv-globo'},nodo('strong',{},'Temperatura media anual: '+(t.d[k]/5).toFixed(1)+' °C'),
  nodo('span',{},'Máxima del mes más caluroso: '+(t.d[k+1]/5).toFixed(1)+' °C'),nodo('span',{},'Mínima del mes más frío: '+(t.d[k+2]/5).toFixed(1)+' °C'),nodo('small',{},'Promedio 1970–2000 · WorldClim 2.1'))).addTo(mapa);
}
mapa.on('click',tocarTemperatura);
async function capaDeDatos(c){
 const id='capa-'+c.id;
 if(!mapa.getLayer(id)){
  const debajo=mapa.getLayer('municipios-borde')?'municipios-borde':undefined;
  if(c.tipo==='imagen'){mapa.addSource(id,{type:'image',url:'./datos/'+c.archivo+'?v='+V,coordinates:RECTANGULO});mapa.addLayer({id,type:'raster',source:id,paint:{'raster-opacity':c.opacidad??.8,'raster-resampling':'nearest'}},debajo)}
  else{
   const datos=c.datos||await fetch('./datos/'+c.archivo+'?v='+V).then(r=>r.json());mapa.addSource(id,{type:'geojson',data:datos});
   const globo=(e,...lineas)=>new maplibregl.Popup({offset:6}).setLngLat(e.lngLat).setDOMContent(nodo('div',{class:'vv-globo'},...lineas,nodo('small',{},'Fuente: '+c.fuente))).addTo(mapa);
   if(c.tipo==='propia'){
    for(const f of datos.features)for(const k of [f.properties.simbolo+(f.properties.activo?'-activo':'')]){const n='sim-'+k;if(!mapa.hasImage(n)){const cv=lienzoSimbolo(f.properties.simbolo,f.properties.activo);mapa.addImage(n,cv.getContext('2d').getImageData(0,0,72,72),{pixelRatio:2})}}
    mapa.addLayer({id,type:'symbol',source:id,layout:{'icon-image':['concat','sim-',['get','simbolo'],['case',['get','activo'],'-activo','']],'icon-allow-overlap':true,'icon-size':['interpolate',['linear'],['zoom'],8,.8,13,1.1],'symbol-sort-key':['case',['get','activo'],1,0]}});
    mapa.on('click',id,e=>{const p=e.features[0].properties;globo(e,nodo('strong',{},p.titulo),p.activo?nodo('span',{class:'vv-activo'},'Activo ahora'):null,nodo('span',{},(SIMBOLOS[p.simbolo]||SIMBOLOS.otro)[0]+(p.municipio?' · '+[p.localidad,p.municipio].filter(Boolean).join(', '):'')),p.descripcion?nodo('span',{},p.descripcion):null,nodo('span',{},p.ubicacion==='aproximada'?'Ubicación aproximada':'Ubicación revisada'),p.fecha?nodo('span',{},'Registrado: '+p.fecha):null)});
    mapa.on('mouseenter',id,()=>mapa.getCanvas().style.cursor='pointer');mapa.on('mouseleave',id,()=>mapa.getCanvas().style.cursor='');
   }else if(c.tipo==='lineas'){
    mapa.addLayer({id,type:'line',source:id,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.color,'line-opacity':.85,'line-width':['interpolate',['linear'],['zoom'],8,['match',['get','orden'],5,1.8,4,1.3,.7],12,['match',['get','orden'],5,4,4,3,1.6]]}},debajo);
    mapa.on('click',id,e=>{const p=e.features[0].properties;if(p.nombre)globo(e,nodo('strong',{},p.nombre))});
   }else if(c.tipo==='puntos'){
    mapa.addLayer({id,type:'circle',source:id,paint:{'circle-color':['match',['get','anio'],2025,'#e0632a','#9b2f0a'],'circle-opacity':.7,'circle-stroke-color':'#fff','circle-stroke-width':1,'circle-radius':['interpolate',['linear'],['sqrt',['get','ha']],0,3,10,7,52,20]}});
    mapa.on('click',id,e=>{const p=e.features[0].properties;globo(e,nodo('strong',{},'Incendio forestal · '+p.fecha),nodo('span',{},p.municipio+' · '+p.ha+' ha'),nodo('span',{},'Vegetación: '+p.vegetacion),nodo('span',{},'Causa registrada: '+p.causa))});
   }else if(c.tipo==='clases'){
    const COL=['match',['get',c.campo],'Muy bajo','#f3ecc9','Bajo','#f2d58a','Medio','#eba25a','Alto','#d7603a','Muy alto','#9b2f2a','#cccccc'];
    mapa.addLayer({id,type:'fill',source:id,paint:{'fill-color':COL,'fill-opacity':.7}},debajo);
    mapa.on('click',id,e=>{const p=e.features[0].properties;globo(e,nodo('strong',{},p.nombre),nodo('span',{},c.nombre+': '+p[c.campo]),c.futuro?nodo('span',{},'Escenario 2041–2060 (SSP2-4.5): '+p[c.campo+'_2050']):null)});
   }else{
    mapa.addLayer({id,type:'fill',source:id,paint:{'fill-color':c.color,'fill-opacity':.35}},debajo);
    mapa.addLayer({id:id+'-borde',type:'line',source:id,paint:{'line-color':c.color,'line-width':2}},debajo);
    mapa.on('click',id,e=>globo(e,nodo('strong',{},e.features[0].properties.nombre)));
   }
  }
 }
 for(const l of [id,id+'-borde'])if(mapa.getLayer(l))mapa.setLayoutProperty(l,'visibility',c.on?'visible':'none');
}
// Orden en que se prendieron las capas de contexto, para apagar la más antigua al pasar del límite.
const prendidas=[];
async function cambiar(c){
 c.on=!c.on;
 const esContexto=!!c.tipo&&GRUPOS.some(g=>g.contexto&&g.capas.includes(c));
 if(esContexto){const k=prendidas.indexOf(c);if(k>=0)prendidas.splice(k,1);if(c.on)prendidas.push(c)}
 // Las capas de vulnerabilidad se tapan entre sí: solo una a la vez.
 if(c.on&&c.unica)for(const o of GRUPOS.flatMap(g=>g.capas))if(o!==c&&o.unica===c.unica&&o.on){o.on=false;prendidas.splice(prendidas.indexOf(o),1);await capaDeDatos(o)}
 if(esContexto&&prendidas.length>MAX_CONTEXTO){const vieja=prendidas.shift();vieja.on=false;await capaDeDatos(vieja);aviso('Para que el mapa se lea bien, se apagó «'+vieja.nombre+'». Puedes ver hasta '+MAX_CONTEXTO+' capas de contexto a la vez.',6000)}
 if(c.tipo)await capaDeDatos(c);
 else if(c.id==='municipios')for(const l of ['municipios-relleno','municipios-borde'])mapa.setLayoutProperty(l,'visibility',c.on?'visible':'none');
 else{await cargarAportes();filtroAportes()}
 pintarPanel();
}
function pintarLeyenda(){
 const l=$('vv-leyenda');const on=GRUPOS.flatMap(g=>g.capas).filter(c=>c.on&&c.id!=='municipios');
 l.replaceChildren(...on.filter(c=>c.tipo!=='clases'&&!c.leyenda).map(c=>nodo('span',{},nodo('span',{class:'vv-punto',style:'background:'+c.color}),c.nombre)));
 // Capas con escala o clases propias: cada una en su renglón.
 for(const c of on.filter(c=>c.leyenda)){
  const z=c.leyenda,fila=nodo('div',{class:'vv-ley-fila'},nodo('strong',{},c.nombre));
  if(z.gradiente)fila.append(nodo('span',{class:'vv-ley-escala'},nodo('small',{},z.de),nodo('span',{class:'vv-ley-barra',style:'background:linear-gradient(90deg,'+z.gradiente.join(',')+')'}),nodo('small',{},z.a)));
  if(z.iconos)fila.append(...z.iconos.map(([t,id,act])=>{const img=nodo('img',{src:lienzoSimbolo(id,act).toDataURL(),alt:'',width:'22',height:'22',class:'vv-ley-icono'});return nodo('span',{},img,t)}));
  if(z.clases)fila.append(...z.clases.map(([t,col])=>nodo('span',{},nodo('span',{class:'vv-punto',style:'background:'+col}),t)));
  if(z.linea)fila.append(nodo('span',{},nodo('span',{class:'vv-ley-linea',style:'background:'+z.linea}),'Cauce'));
  if(z.texto)fila.append(nodo('small',{},z.texto));
  l.append(fila);
 }
 const vul=on.find(c=>c.tipo==='clases');
 if(vul)l.append(nodo('div',{class:'vv-ley-fila'},nodo('strong',{},vul.nombre),...[['Muy bajo','#f3ecc9'],['Bajo','#f2d58a'],['Medio','#eba25a'],['Alto','#d7603a'],['Muy alto','#9b2f2a']].map(([t,col])=>nodo('span',{},nodo('span',{class:'vv-punto',style:'background:'+col}),t))));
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
 if(localidades)return;localidades=await fetch('./datos/localidades.json?v='+V).then(r=>r.json()).catch(()=>[]);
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
// ── Capas propias del colectivo (publicadas desde el panel) ──
async function cargarPropias(){
 try{
  const h={headers:{apikey:CLAVE}};
  const [rc,re]=await Promise.all([fetch(SUPA+'/rest/v1/vv_mapa_capas_publicas?select=*&order=nombre',h),fetch(SUPA+'/rest/v1/vv_mapa_elementos_publicos?select=*',h)]);
  if(!rc.ok||!re.ok)return;const capas=await rc.json(),elementos=await re.json();
  if(!capas.length)return;
  GRUPOS.splice(GRUPOS.findIndex(g=>g.id==='vv')+1,0,{id:'propias',nombre:'Registro del colectivo',resumen:'Lo que documenta Volcán Vivo: industria, ecocidios y cuidados',c:'#e9e2d0',t:'#2c2c2c',capas:capas.map(k=>{
   const suyos=elementos.filter(e=>e.capa_id===k.id),usados=[...new Set(suyos.map(e=>e.simbolo))],activos=suyos.filter(e=>e.activo).length;
   return {id:'propia-'+k.id,nombre:k.nombre,color:'#2c2c2c',fuente:(k.fuente||'Volcán Vivo')+' · '+suyos.length+' lugares'+(activos?' · '+activos+' activos':''),listo:true,tipo:'propia',
    datos:{type:'FeatureCollection',features:suyos.map(e=>({type:'Feature',properties:e,geometry:{type:'Point',coordinates:[e.lon,e.lat]}}))},
    leyenda:{iconos:[...usados.map(s=>[(SIMBOLOS[s]||SIMBOLOS.otro)[0],s,false]),...(activos?[['Activo ahora',usados[0]||'otro',true]]:[])]},
    info:{que:k.descripcion||'Capa elaborada por Volcán Vivo.',como:'Registro propio del colectivo: recorridos, talleres, denuncias e investigación documental, revisado por el equipo antes de publicarse.',limite:'Las ubicaciones suelen ser aproximadas para proteger a las personas y los lugares. Puede no incluir todos los casos.',fecha:k.fecha||'Sin fecha registrada.',enlaces:[]}};
  })});
  pintarPanel();
 }catch{}
}
// ── Compartir lo que ves: guía paso a paso para el mapeo virtual ──
// Lo enviado llega al panel como borrador; el equipo lo revisa antes de publicarlo. No pide cuenta ni datos de quien envía.
const TIPOS_APORTE=[
 ['lugar','Un lugar que cuidamos','Un río, un parque, un manantial, un árbol o un espacio que es importante para ti o tu comunidad.','#4f7a4a'],
 ['problematica','Un problema que ves','Basura, contaminación, tala, falta de agua, obras que dañan, inundaciones o calor.','#d0603f'],
 ['accion','Algo que se está haciendo o que propones','Una limpieza, un huerto, una reforestación, una organización vecinal o una idea para mejorar.','#7a68c4']];
const dlgAporte=$('vv-aportar'),nuevo={};let pasoAporte=1,marcaNueva=null;
const reiniciarAporte=()=>{Object.assign(nuevo,{capa:'',tema:'',lugar:'',lat:null,lon:null,municipio:'',localidad:'',titulo:'',relato:'',acepto:false,trampa:''});pasoAporte=1};
function abrirAportar(){reiniciarAporte();pintarPasoAporte();dlgAporte.showModal()}
for(const b of [$('vv-aportar-abrir'),$('vv-aportar-flotante')])b.addEventListener('click',abrirAportar);
dlgAporte.addEventListener('close',()=>{if(!marcando&&marcaNueva){marcaNueva.remove();marcaNueva=null}});
let marcando=false;
function ponerMarca(lat,lon){
 nuevo.lat=lat;nuevo.lon=lon;if(marcaNueva)marcaNueva.remove();
 const el=nodo('div',{class:'vv-marca-nueva','aria-hidden':'true'});marcaNueva=new maplibregl.Marker({element:el}).setLngLat([lon,lat]).addTo(mapa);
 const m=municipios.features.find(f=>{const [x,y]=[lon,lat];const anillos=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;return anillos.some(p=>{let dentro=false;const r=p[0];for(let i=0,j=r.length-1;i<r.length;j=i++){if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])dentro=!dentro}return dentro})});
 if(m)nuevo.municipio=m.properties.nombre;
}
function marcarEnMapa(){
 marcando=true;dlgAporte.close();$('vv-marcar').hidden=false;mapa.getCanvas().style.cursor='crosshair';
 if(innerWidth<=760)ponerPanel(false);
 const terminar=e=>{marcando=false;$('vv-marcar').hidden=true;mapa.getCanvas().style.cursor='';if(e){ponerMarca(+e.lngLat.lat.toFixed(5),+e.lngLat.lng.toFixed(5));nuevo.lugar='punto'}dlgAporte.showModal();pintarPasoAporte()};
 mapa.once('click',terminar);
 $('vv-marcar-cancelar').onclick=()=>{mapa.off('click',terminar);terminar(null)};
}
function pintarPasoAporte(error=''){
 const titulos=['¿Qué quieres compartir?','¿De qué tema se trata?','¿Dónde pasa?','Cuéntanos qué pasa','Revisa y envía'];
 const cuerpo=nodo('form',{class:'vv-ap-cuerpo',novalidate:true});
 const cab=nodo('header',{class:'vv-ap-cab'},
  nodo('p',{class:'vv-ap-paso'},pasoAporte<=5?'Paso '+pasoAporte+' de 5':'Listo'),
  nodo('button',{type:'button',class:'vv-ap-cerrar','aria-label':'Cerrar sin enviar',onclick:()=>dlgAporte.close()},'×'));
 const barra=nodo('div',{class:'vv-ap-barra','aria-hidden':'true'},nodo('span',{style:'width:'+Math.min(pasoAporte,5)*20+'%'}));
 const h=nodo('h2',{id:'vv-aportar-titulo',tabindex:'-1'},pasoAporte<=5?titulos[pasoAporte-1]:'¡Gracias por compartir!');
 const aviso=nodo('p',{class:'vv-ap-error',role:'alert'},error);
 const contenido=nodo('div',{class:'vv-ap-contenido'});
 const opcion=(grupo,valor,actual,titulo,texto,color,cambio)=>{const id='vv-ap-'+grupo+'-'+valor;const inp=nodo('input',{type:'radio',name:grupo,id,value:valor});inp.checked=actual===valor;inp.addEventListener('change',()=>cambio(valor));
  return nodo('label',{class:'vv-ap-opcion',for:id},inp,color?nodo('span',{class:'vv-ap-color',style:'background:'+color}):null,nodo('span',{},nodo('strong',{},titulo),texto?nodo('small',{},texto):null))};
 if(pasoAporte===1){
  contenido.append(nodo('p',{class:'vv-ap-ayuda'},'Elige una opción. Puedes compartir varias cosas, una por una.'));
  const g=nodo('div',{class:'vv-ap-opciones',role:'radiogroup','aria-label':'Qué quieres compartir'});
  for(const [v,t,x,col] of TIPOS_APORTE)g.append(opcion('capa',v,nuevo.capa,t,x,col,val=>nuevo.capa=val));contenido.append(g);
 }else if(pasoAporte===2){
  contenido.append(nodo('p',{class:'vv-ap-ayuda'},'Elige el tema que más se acerca. Si no sabes, elige «No lo sé».'));
  const g=nodo('div',{class:'vv-ap-temas',role:'radiogroup','aria-label':'Tema'});
  for(const [v,t] of [...Object.entries(TEMAS),['','No lo sé']])g.append(opcion('tema',v,nuevo.tema,t,'',null,val=>nuevo.tema=val));contenido.append(g);
 }else if(pasoAporte===3){
  contenido.append(nodo('p',{class:'vv-ap-ayuda'},'Para cuidar a las personas y los lugares, en el mapa el punto se mostrará aproximado, a cerca de 1 km.'));
  const g=nodo('div',{class:'vv-ap-opciones',role:'radiogroup','aria-label':'Dónde pasa'});
  g.append(opcion('lugar','punto',nuevo.lugar,nuevo.lat!=null?'Lugar marcado ✓':'Un lugar en el mapa',nuevo.lat!=null?(nuevo.municipio?'En '+nuevo.municipio+'. ':'')+'Puedes cambiarlo abajo.':'Márcalo tocando el mapa o busca tu localidad.',null,val=>{nuevo.lugar=val;pintarPasoAporte()}));
  g.append(opcion('lugar','general',nuevo.lugar,'En todo Colima','Pasa en muchos lugares del estado.',null,val=>{nuevo.lugar=val;pintarPasoAporte()}));
  g.append(opcion('lugar','sin',nuevo.lugar,'No sé dónde exactamente','Igual nos sirve saberlo.',null,val=>{nuevo.lugar=val;pintarPasoAporte()}));
  contenido.append(g);
  if(nuevo.lugar==='punto'){
   const acciones=nodo('div',{class:'vv-ap-lugar'},nodo('button',{type:'button',class:'vv-ap-boton',onclick:marcarEnMapa},nuevo.lat!=null?'Marcar otro punto en el mapa':'Marcar en el mapa'));
   const lista=nodo('datalist',{id:'vv-ap-localidades'});
   const busca=nodo('input',{type:'search',id:'vv-ap-buscar',list:'vv-ap-localidades',placeholder:'Escribe tu localidad o colonia',autocomplete:'off'});
   busca.addEventListener('focus',async()=>{if(!localidades)localidades=await fetch('./datos/localidades.json?v='+V).then(r=>r.json()).catch(()=>[]);if(!lista.children.length)lista.replaceChildren(...localidades.map(l=>nodo('option',{value:l.n+', '+l.m})))});
   busca.addEventListener('change',()=>{const v=busca.value.toLowerCase(),l=(localidades||[]).find(x=>(x.n+', '+x.m).toLowerCase()===v);if(l){ponerMarca(l.lat,l.lon);nuevo.localidad=l.n;nuevo.municipio=l.m;mapa.flyTo({center:[l.lon,l.lat],zoom:12});pintarPasoAporte()}});
   acciones.append(nodo('label',{for:'vv-ap-buscar',class:'vv-ap-o'},'o busca tu localidad'),busca,lista);contenido.append(acciones);
  }
 }else if(pasoAporte===4){
  contenido.append(nodo('div',{class:'vv-ap-cuidado'},nodo('strong',{},'Para cuidarnos'),nodo('span',{},'No escribas nombres de personas, teléfonos, direcciones de casas ni datos de niñas, niños o adolescentes.')));
  const t=nodo('input',{id:'vv-ap-titulo',maxlength:'120',required:true,autocomplete:'off',placeholder:'Por ejemplo: Basura en el arroyo de mi colonia'});t.value=nuevo.titulo;t.addEventListener('input',()=>nuevo.titulo=t.value);
  const r=nodo('textarea',{id:'vv-ap-relato',maxlength:'1500',rows:'4',placeholder:'Desde cuándo pasa, cómo te afecta, qué has visto…'});r.value=nuevo.relato;r.addEventListener('input',()=>nuevo.relato=r.value);
  const trampa=nodo('input',{id:'vv-ap-web',tabindex:'-1',autocomplete:'off'});trampa.addEventListener('input',()=>nuevo.trampa=trampa.value);
  contenido.append(nodo('label',{for:'vv-ap-titulo'},'En pocas palabras, ¿qué pasa? (obligatorio)'),t,nodo('label',{for:'vv-ap-relato'},'Si quieres, cuéntanos más'),r,nodo('label',{class:'vv-ap-trampa','aria-hidden':'true'},'Sitio web',trampa));
 }else if(pasoAporte===5){
  const tipo=TIPOS_APORTE.find(x=>x[0]===nuevo.capa);
  contenido.append(nodo('dl',{class:'vv-ap-resumen'},...[['Qué compartes',tipo?.[1]],['Tema',TEMAS[nuevo.tema]||'Sin tema'],['Dónde',nuevo.lugar==='punto'?[nuevo.localidad,nuevo.municipio].filter(Boolean).join(', ')||'Lugar marcado en el mapa':nuevo.lugar==='general'?'En todo Colima':'No sé dónde exactamente'],['Qué pasa',nuevo.titulo],['Más detalles',nuevo.relato||'—']].flatMap(([k,v])=>[nodo('dt',{},k),nodo('dd',{},v)])));
  const c=nodo('input',{type:'checkbox',id:'vv-ap-acepto'});c.checked=nuevo.acepto;c.addEventListener('change',()=>nuevo.acepto=c.checked);
  contenido.append(nodo('label',{class:'vv-ap-acepto',for:'vv-ap-acepto'},c,nodo('span',{},'Entiendo que el equipo de Volcán Vivo revisa cada aporte antes de publicarlo y que no incluí datos personales.')));
 }else{
  contenido.append(nodo('p',{class:'vv-ap-ayuda'},'Recibimos tu aporte. El equipo lo revisará y, cuando se publique, aparecerá en el mapa con ubicación aproximada.'));
 }
 const pie=nodo('div',{class:'vv-ap-pie'});
 if(pasoAporte>1&&pasoAporte<=5)pie.append(nodo('button',{type:'button',class:'vv-ap-boton',onclick:()=>{pasoAporte--;pintarPasoAporte()}},'← Atrás'));
 if(pasoAporte<5)pie.append(nodo('button',{type:'submit',class:'vv-ap-boton vv-ap-primario'},'Siguiente →'));
 else if(pasoAporte===5)pie.append(nodo('button',{type:'submit',class:'vv-ap-boton vv-ap-primario'},'Enviar aporte'));
 else pie.append(nodo('button',{type:'button',class:'vv-ap-boton',onclick:()=>{reiniciarAporte();pintarPasoAporte()}},'Compartir otra cosa'),nodo('button',{type:'button',class:'vv-ap-boton vv-ap-primario',onclick:()=>dlgAporte.close()},'Volver al mapa'));
 cuerpo.append(cab,barra,h,aviso,contenido,pie);
 cuerpo.addEventListener('submit',async e=>{e.preventDefault();
  if(pasoAporte===1&&!nuevo.capa)return pintarPasoAporte('Elige una opción para continuar.');
  if(pasoAporte===3&&!nuevo.lugar)return pintarPasoAporte('Elige dónde pasa para continuar.');
  if(pasoAporte===3&&nuevo.lugar==='punto'&&nuevo.lat==null)return pintarPasoAporte('Marca el lugar en el mapa o busca tu localidad.');
  if(pasoAporte===4&&nuevo.titulo.trim().length<2)return pintarPasoAporte('Escribe en pocas palabras qué pasa.');
  if(pasoAporte===5){
   if(!nuevo.acepto)return pintarPasoAporte('Marca la casilla para enviar.');
   const enviar=cuerpo.querySelector('.vv-ap-primario');enviar.disabled=true;enviar.textContent='Enviando…';
   if(!nuevo.trampa){
    try{
     const r=await fetch(SUPA+'/rest/v1/rpc/vv_mapa_enviar_aporte',{method:'POST',headers:{apikey:CLAVE,'Content-Type':'application/json'},body:JSON.stringify({p_capa:nuevo.capa,p_tema:nuevo.tema,p_titulo:nuevo.titulo.trim(),p_relato:nuevo.relato.trim(),p_municipio:nuevo.municipio,p_localidad:nuevo.localidad,p_lat:nuevo.lugar==='punto'?nuevo.lat:null,p_lon:nuevo.lugar==='punto'?nuevo.lon:null,p_ubicacion:nuevo.lugar==='punto'?'aproximada':nuevo.lugar})});
     if(!r.ok){const x=await r.json().catch(()=>({}));return pintarPasoAporte(r.status===404?'El envío todavía no está activado. Intenta más tarde.':(x.message||'No se pudo enviar. Revisa tu conexión e intenta de nuevo.'))}
    }catch{return pintarPasoAporte('No se pudo enviar. Revisa tu conexión e intenta de nuevo.')}
   }
   if(marcaNueva){marcaNueva.remove();marcaNueva=null}
  }
  pasoAporte++;pintarPasoAporte();
 });
 dlgAporte.replaceChildren(cuerpo);
 requestAnimationFrame(()=>h.focus());
}

pintarPanel();
cargarPropias();
await cargarAportes();filtroAportes();
