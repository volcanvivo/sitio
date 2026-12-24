let vvVisualEditor=null;
let vvVisualToken=0;
let vvVisualAutosaveTimer=null;
const vvVisualDraftKey='vv-home-layout-v1';
const vvDraftKey=()=>vvVisualDraftKey+'-'+String(user||'local');
const vvGrapesVersion='0.23.9';
const vvSupabaseVersion='2.120.0';
const vvPageColumns='id,slug,titulo,datos,estado,actualizado,actualizado_por,alcance,proyecto_id';

// Al cerrar el editor, interrumpe la limpieza diferida del lienzo temporal de GrapesJS.
function vvDesmontar29(editor){
 const temporal=editor.Components?.shallow
 if(temporal){
  for(const grupo of Object.values(temporal._events||{}))for(const ev of grupo)ev.callback?.cancel?.()
  temporal.off()
 }
 editor.destroy()
}
function destroyVisualEditor(){
 root.antesSalir30=null
 vvVisualToken++;
 if(window.__vvEditorCloudChannel){try{window.__vvEditorClient?.removeChannel(window.__vvEditorCloudChannel)}catch{}window.__vvEditorCloudChannel=null}
 if(window.__vvEditorPresenceChannel){try{window.__vvEditorClient?.removeChannel(window.__vvEditorPresenceChannel)}catch{}window.__vvEditorPresenceChannel=null}
 window.vvEditorPageActions=null;window.vvOpenPublicPreview=null;
 document.body.classList.remove('vv-visual-shell');
 document.getElementById('screen')?.classList.remove('vv-visual-proyecto','vv-visual-app','vv-faq-solo','vv-sin-paneles','vv-sin-barras','compact29');
 clearTimeout(vvVisualAutosaveTimer);
 if(vvVisualEditor){
  try{vvDesmontar29(vvVisualEditor)}catch{}
  vvVisualEditor=null;
 }
}

function vvLoadGrapesJS(){
 if(window.grapesjs)return Promise.resolve(window.grapesjs);
 if(window.__vvGrapesPromise)return window.__vvGrapesPromise;
 const sources=[
  {name:'copia local',js:'./vendor-grapes.min.js',css:'./vendor-grapes.min.css'},
  {name:'jsDelivr',js:'https://cdn.jsdelivr.net/npm/grapesjs@'+vvGrapesVersion+'/dist/grapes.min.js',css:'https://cdn.jsdelivr.net/npm/grapesjs@'+vvGrapesVersion+'/dist/css/grapes.min.css'},
  {name:'unpkg',js:'https://unpkg.com/grapesjs@'+vvGrapesVersion+'/dist/grapes.min.js',css:'https://unpkg.com/grapesjs@'+vvGrapesVersion+'/dist/css/grapes.min.css'}
 ];
 const loadCss=url=>new Promise(resolve=>{
  const existing=[...document.querySelectorAll('link[data-vv-grapesjs]')].find(link=>link.href===new URL(url,document.baseURI).href);
  if(existing?.dataset.loaded==='true'){resolve(true);return}
  if(existing?.dataset.failed==='true'){resolve(false);return}
  const link=existing||document.createElement('link');
  link.rel='stylesheet';link.href=url;link.dataset.vvGrapesjs='1';
  link.onload=()=>{link.dataset.loaded='true';resolve(true)};
  link.onerror=()=>{link.dataset.failed='true';link.remove();resolve(false)};
  if(!existing)document.head.append(link);
 });
 const loadScript=url=>new Promise(resolve=>{
  const script=document.createElement('script');
  script.src=url;script.async=true;script.dataset.vvGrapesjs='1';
  script.onload=()=>resolve(!!window.grapesjs);
  script.onerror=()=>{script.remove();resolve(false)};
  document.head.append(script);
 });
 window.__vvGrapesPromise=(async()=>{
  for(const source of sources){
   const cssReady=await loadCss(source.css);
   const jsReady=await loadScript(source.js);
   if(jsReady){
    // The editor can run without the stylesheet, but continue attempting the
    // matching stylesheet so its panels and canvas look correct.
    if(!cssReady)console.warn('No se pudo cargar el estilo de GrapesJS desde '+source.name);
    return window.grapesjs;
   }
  }
  throw Error('No se pudo cargar GrapesJS desde los archivos locales ni desde los servidores alternativos.');
 })().catch(error=>{
  window.__vvGrapesPromise=null;
  document.querySelectorAll('script[data-vv-grapesjs]').forEach(script=>script.remove());
  throw error;
 });
 return window.__vvGrapesPromise;
}

function vvVisualDownload(filename,content,type){
 const blob=new Blob([content],{type:type||'application/octet-stream'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),10000);
}

// Los stickers vienen en hojas con varias figuras: estas reglas recortan la figura correcta,
// igual que frontend/web/base.css. Se aplican a la portada del editor y a los borradores que ya existían.
const vvStickerRules=[[".printArt .st", {"display": "block", "aspect-ratio": "1", "filter": "drop-shadow(1px 4px 0 #18243026)"}], [".printArt .st img", {"position": "absolute", "width": "100%", "height": "auto"}], [".printArt .s8 img", {"width": "205%", "top": "-27%", "clip-path": "polygon(0 54%,6% 45%,13% 40%,14% 34%,20% 26%,24% 24%,30% 25%,34% 32%,35% 40%,34% 47%,40% 49%,44% 57%,44% 66%,47% 70%,47% 77%,44% 83%,27% 84%,20% 81%,4% 82%,0 80%)"}], [".printArt .s5 img", {"width": "291%", "left": "-137%", "top": "8%", "clip-path": "polygon(49% 0,54% 0,61% 12%,64% 17%,68% 10%,73% 12%,76% 15%,80% 15%,81% 21%,79% 28%,73% 31%,70% 41%,67% 54%,64% 59%,60% 62%,55% 79%,52% 86%,49% 85%,48% 78%,49% 67%,55% 45%,51% 37%,49% 22%)"}], [".printArt .s1 img", {"width": "130%", "left": "-13%", "top": "12%", "clip-path": "polygon(11% 65%,12% 59%,16% 55%,20% 51%,24% 34%,31% 21%,39% 15%,51% 12%,63% 13%,70% 18%,74% 24%,78% 23%,80% 27%,79% 34%,86% 57%,84% 66%,78% 67%,74% 72%,62% 72%,56% 68%,51% 59%,48% 62%,50% 67%,46% 72%,34% 72%,30% 69%,19% 72%,14% 70%)"}]];
const vvStickerCss=vvStickerRules.map(([sel,st])=>sel+'{'+Object.entries(st).map(([k,v])=>k+':'+v).join(';')+'}').join('');

// Réplica editable de la portada que realmente genera home() en frontend/web/portada.js.
// La navegación global permanece fuera del lienzo, igual que en el sitio público.
const vvHomeMarkup=[
 '<div class="front">',
  '<div class="landscape">',
   '<div class="manifesto">',
    '<strong class="eyebrow">COLIMA, MÉXICO　 ✳　 VOLCÁN VIVO</strong>',
    '<h1>¡Revolucionemos nuestra forma de habitar el territorio!</h1>',
    '<p>En Colima nos organizamos para cuidar el agua, los parques y la vida en comunidad. Las niñeces también deciden cómo hacerlo.</p>',
    '<a class="pill" href="#/cartografia">Explorar Colima ↗</a>',
    '<a class="pill outline" href="#/proyectos">Conocer los proyectos →</a>',
   '</div>',

  '</div>',
  '<section class="kidsBand">',
   '<div><strong class="eyebrow">CARTOGRAFÍA VIVA　 /　 COLIMA</strong><h2>¿Qué está pasando en tu territorio?</h2><p>Explora las capas del mapa, encuentra iniciativas y comparte lo que observas en tu comunidad.</p><a class="pill" href="#/cartografia">Abrir Cartografía Viva →</a></div>',
   '<div class="routeList"><a class="pill" href="#/observatorio">Observatorio <small>↗</small></a><a class="pill" href="#/proyectos">Proyectos en Colima <small>↗</small></a><a class="pill" href="#/saberes">Saberes compartidos <small>↗</small></a></div>',
  '</section>',
  '<section class="explore"><h2>Más formas de participar</h2><div class="vv-explore-links"><a class="pill" href="#/cartografia">Explorar el mapa ↗</a><a class="pill" href="#/saberes">Compartir saberes ↗</a><a class="pill" href="#/explora">Cartografía de niñeces ↗</a><a class="pill" href="#/escuela">Invitarnos a tu escuela ↗</a><a class="pill" href="#/observatorio">Conocer el observatorio ↗</a><a class="pill" href="#/sumate">Sumarte al colectivo ↗</a></div></section>',
 '</div>'
].join('');

const vvHomeStyles=[
 '*{box-sizing:border-box}',
 '@font-face{font-family:Inter;src:url(assets/8909904ab6c872eb.woff2) format("woff2");font-weight:400}',
 '@font-face{font-family:Fraunces;src:url(assets/08ebf8f161a2f649.woff2) format("woff2");font-weight:700}',
 '@font-face{font-family:Viva;src:url(assets/260485eb7d18e5d7.woff2) format("woff2");font-weight:700}',
 'body{margin:0;background:#f5f1e8;color:#182430;font:400 18px/1.42 Inter,Arial,sans-serif}',
 'a{color:inherit;text-decoration:none}',
 '.front{color:#183f37;background:#fcf6e7}',
 '.landscape{display:block;padding:4% 5% 5%}.landscape .manifesto{max-width:960px}',
 '.kidsBand{display:grid;grid-template-columns:1fr 1fr;gap:3%;align-items:center;padding:3% 5% 5%}',
 '.manifesto h1{font:700 clamp(42px,4.7vw,86px)/1.03 Fraunces,Georgia,serif;margin:22px 0;letter-spacing:-.045em}',
 '.manifesto p,.kidsBand p{font-size:clamp(18px,1.5vw,24px)}',
 '.eyebrow{font-size:13px;letter-spacing:.13em;font-weight:700}',
 '.pill{display:inline-flex;align-items:center;gap:8px;margin:8px 10px 8px 0;padding:13px 20px;border:2px solid #183f37;border-radius:999px;background:#ffdc82;color:#183f37;font-weight:700}',
 '.outline{background:transparent}',
 '.printArt{position:relative;isolation:isolate;min-height:370px}',
 '.printArt svg{display:block;width:100%}',
 '.printArt .st{position:absolute;display:block}',
 
 '.printArt .s5{width:31%;top:3%;left:0;transform:rotate(12deg)}',
 '.printArt .s8{width:44%;left:6%;bottom:5%;transform:rotate(-6deg)}',
 '.printArt .s1{width:38%;right:0;bottom:-2%;transform:rotate(6deg)}',
 '.kidsBand{background:#d7c7f2;padding-block:5%;border-top:3px solid;gap:7%}',
 '.kidsBand h2,.explore h2{font:700 clamp(35px,3.6vw,65px)/1.07 Fraunces,Georgia,serif;margin:16px 0}',
 '.routeList .pill{display:flex;justify-content:space-between;align-items:center;background:#ffdc82;font:700 clamp(18px,1.7vw,28px) Fraunces,Georgia,serif;border-radius:16px;box-shadow:3px 4px #173d35;padding:20px;width:100%}',
 '.routeList .pill:nth-child(2){background:#d3eaae;transform:rotate(-1deg)}',
 '.routeList .pill:nth-child(3){background:#f9b9ac}',
 '.routeList small{font:14px Inter,Arial,sans-serif;white-space:nowrap}',
 '.explore{padding:4% 5%}',
 '.vv-explore-links{display:flex;flex-wrap:wrap;gap:8px}',
 '.vv-explore-links .pill{background:#fff0c5}',
 'img{max-width:100%}',
 '@media(max-width:760px){.landscape,.kidsBand{display:block;padding:32px 5%}.manifesto h1{font-size:clamp(35px,9vw,56px);overflow-wrap:anywhere}.printArt{width:90%;margin:14px auto;min-height:260px}.routeList{margin-top:24px}.eyebrow{letter-spacing:.055em}.routeList .pill{font-size:18px;padding:16px}.explore{padding:32px 5%}}'
] .join('')+vvStickerCss;

// Plantillas HTML y CSS originales del sitio público, inyectadas por build.cjs.
const vvDatosSitioCargados=window.__vvDatosSitio||{};
const vvPublicPages=vvDatosSitioCargados.paginas||null;
const vvSiteAssets=vvDatosSitioCargados.recursos||[];
// Bloques para las páginas de proyecto: fotos de talleres presenciales, resultados, actividades para replicar y colaboraciones.
const vvBloquesProyecto=[["vv-proyecto-cabecera", "Portada del proyecto", "Páginas de proyecto", "<section style=\"padding:64px 5% 48px;background:#d7cdf3\"><p style=\"margin:0 0 8px;font-size:14px;letter-spacing:.08em;font-weight:700\">PROYECTO · COLIMA</p><h1 style=\"font-family:Fraunces,Georgia,serif;font-size:clamp(40px,6vw,72px);line-height:1;margin:0 0 16px\">Nombre del proyecto</h1><p style=\"max-width:60ch;font-size:20px;margin:0\">En una o dos frases, qué hacemos y con quién.</p></section>"], ["vv-carrusel", "Carrusel de fotos de talleres", "Páginas de proyecto", "<section style=\"padding:48px 5%\"><h2 style=\"font-family:Fraunces,Georgia,serif;font-size:clamp(28px,4vw,44px);margin:0 0 8px\">Talleres realizados</h2><p style=\"margin:0 0 18px;max-width:60ch\">Encuentros presenciales que hicimos con la comunidad.</p><div style=\"display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:14px\"><figure style=\"flex:0 0 min(82%,420px);scroll-snap-align:start;margin:0\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNlNmVhZDkiLz48dGV4dCB4PSI0MDAiIHk9IjMwMCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjM0IiBmaWxsPSIjMTc0NjNiIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Gb3RvIGRlbCB0YWxsZXI8L3RleHQ+PHRleHQgeD0iNDAwIiB5PSIzNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMiIgZmlsbD0iIzE3NDYzYiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U2VsZWNjacOzbmFsYSB5IHVzYSDCq0HDsWFkaXIgaW1hZ2Vuwrs8L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\" style=\"width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:18px;border:2px solid #17463b;display:block\"><figcaption style=\"margin-top:8px;font-size:15px\">Taller 1 · lugar · mes y año</figcaption></figure><figure style=\"flex:0 0 min(82%,420px);scroll-snap-align:start;margin:0\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNlNmVhZDkiLz48dGV4dCB4PSI0MDAiIHk9IjMwMCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjM0IiBmaWxsPSIjMTc0NjNiIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Gb3RvIGRlbCB0YWxsZXI8L3RleHQ+PHRleHQgeD0iNDAwIiB5PSIzNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMiIgZmlsbD0iIzE3NDYzYiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U2VsZWNjacOzbmFsYSB5IHVzYSDCq0HDsWFkaXIgaW1hZ2Vuwrs8L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\" style=\"width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:18px;border:2px solid #17463b;display:block\"><figcaption style=\"margin-top:8px;font-size:15px\">Taller 2 · lugar · mes y año</figcaption></figure><figure style=\"flex:0 0 min(82%,420px);scroll-snap-align:start;margin:0\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9IiNlNmVhZDkiLz48dGV4dCB4PSI0MDAiIHk9IjMwMCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjM0IiBmaWxsPSIjMTc0NjNiIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Gb3RvIGRlbCB0YWxsZXI8L3RleHQ+PHRleHQgeD0iNDAwIiB5PSIzNTAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMiIgZmlsbD0iIzE3NDYzYiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U2VsZWNjacOzbmFsYSB5IHVzYSDCq0HDsWFkaXIgaW1hZ2Vuwrs8L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\" style=\"width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:18px;border:2px solid #17463b;display:block\"><figcaption style=\"margin-top:8px;font-size:15px\">Taller 3 · lugar · mes y año</figcaption></figure></div><p style=\"margin:6px 0 0;font-size:14px\">Desliza para ver más fotos →</p></section>"], ["vv-resultados", "Resultados en cifras", "Páginas de proyecto", "<section style=\"padding:48px 5%;background:#d3eaae\"><h2 style=\"font-family:Fraunces,Georgia,serif;font-size:clamp(28px,4vw,44px);margin:0 0 18px\">Resultados</h2><div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px\"><article style=\"background:#fff8e9;border:2px solid #17463b;border-radius:18px;padding:20px;box-shadow:4px 5px 0 #17463b\"><strong style=\"display:block;font-family:Fraunces,Georgia,serif;font-size:40px;line-height:1\">00</strong><p style=\"margin:8px 0 0\">personas participaron</p></article><article style=\"background:#fff8e9;border:2px solid #17463b;border-radius:18px;padding:20px;box-shadow:4px 5px 0 #17463b\"><strong style=\"display:block;font-family:Fraunces,Georgia,serif;font-size:40px;line-height:1\">00</strong><p style=\"margin:8px 0 0\">talleres en territorio</p></article><article style=\"background:#fff8e9;border:2px solid #17463b;border-radius:18px;padding:20px;box-shadow:4px 5px 0 #17463b\"><strong style=\"display:block;font-family:Fraunces,Georgia,serif;font-size:40px;line-height:1\">00</strong><p style=\"margin:8px 0 0\">escribe aquí otro resultado</p></article></div></section>"], ["vv-actividad", "Actividad para replicar", "Páginas de proyecto", "<section style=\"padding:48px 5%\"><h2 style=\"font-family:Fraunces,Georgia,serif;font-size:clamp(28px,4vw,44px);margin:0 0 8px\">Saberes compartidos</h2><p style=\"margin:0 0 18px;max-width:60ch\">Actividades que hacemos en nuestros talleres, para que puedas replicarlas en tu escuela, colectivo o comunidad.</p><article style=\"background:#fff;border:2px solid #17463b;border-radius:18px;padding:24px;max-width:760px\"><h3 style=\"margin:0 0 6px;font-size:24px\">Nombre de la actividad</h3><p style=\"margin:0 0 14px\"><strong>Duración:</strong> 45 minutos · <strong>Para:</strong> grupos de 10 a 25 personas · <strong>Materiales:</strong> hojas, colores</p><ol style=\"margin:0;padding-left:22px;line-height:1.6\"><li>Primer paso, en una frase.</li><li>Segundo paso.</li><li>Cierre: qué conversamos al final.</li></ol></article></section>"], ["vv-aliados", "Logotipos de colaboraciones", "Páginas de proyecto", "<section style=\"padding:40px 5%;border-top:2px solid #17463b\"><h2 style=\"font-size:22px;margin:0 0 16px\">Colaboran con este proyecto</h2><div style=\"display:flex;flex-wrap:wrap;gap:18px;align-items:center\"><div class=\"vv-logo-placeholder\" style=\"width:150px;height:80px;border:2px dashed #82938b;border-radius:14px;display:grid;place-items:center;font-size:14px\">Logotipo</div><div class=\"vv-logo-placeholder\" style=\"width:150px;height:80px;border:2px dashed #82938b;border-radius:14px;display:grid;place-items:center;font-size:14px\">Logotipo</div><div class=\"vv-logo-placeholder\" style=\"width:150px;height:80px;border:2px dashed #82938b;border-radius:14px;display:grid;place-items:center;font-size:14px\">Logotipo</div><div class=\"vv-logo-placeholder\" style=\"width:150px;height:80px;border:2px dashed #82938b;border-radius:14px;display:grid;place-items:center;font-size:14px\">Logotipo</div></div></section>"]];
const vvBloquesInicio=[["vvb-portada", "Portada con volcanes de Colima", "Secciones para Inicio", "<section class=\"vvb vvb-portada\"><span class=\"vvb-sol\" aria-hidden=\"true\"></span><p class=\"vvb-etiqueta-top\">Colima · colectivo socioambiental</p><h1 class=\"vvb-mega\">¡Revolucionemos nuestra forma de <span>habitar el territorio</span>!</h1><p class=\"vvb-texto\">Juventudes, infancias y personas adultas que cuidamos el agua, los parques y la vida en comunidad.</p><div class=\"vvb-botones\"><a class=\"vvb-btn\" href=\"#/proyectos\">Conoce los proyectos →</a><a class=\"vvb-btn vvb-btn-claro\" href=\"#/quienes-somos\">Quiénes somos</a></div><svg class=\"vvb-colinas vvb-volcanes\" viewBox=\"0 0 1440 340\" preserveAspectRatio=\"xMidYMax slice\" role=\"img\" aria-label=\"Silueta del Volcán de Fuego y el Nevado de Colima\"><g class=\"vvb-fumarola\" fill=\"#d9cff3\"><path d=\"M548 92c-10-22 6-40 26-36 4-22 34-28 46-10 18-12 44 0 40 22 22 2 28 30 8 40-6 14-30 16-40 6-14 12-38 8-44-6-18 6-38-2-36-16z\" opacity=\".55\"/><path d=\"M600 40c-6-16 10-30 26-24 8-14 32-12 36 4 16-2 26 16 14 28-10 10-30 8-36-2-12 8-34 6-40-6z\" opacity=\".35\"/></g><path d=\"M640 340L860 120Q900 70 935 62Q962 56 990 82L1040 120Q1110 170 1440 300V340Z\" fill=\"#5d5296\"/><path d=\"M880 102Q910 70 935 62Q962 56 990 82L1022 108Q1000 112 986 102Q972 120 956 104Q940 122 924 106Q906 118 880 102Z\" fill=\"#f3ecdf\"/><path d=\"M250 340L520 128Q548 104 562 104L600 104Q614 104 640 128L930 340Z\" fill=\"#8d7bd0\"/><path d=\"M520 128Q548 104 562 104L600 104Q614 104 640 128L612 140Q596 128 580 138Q566 128 548 140Z\" fill=\"#6f62b4\"/><path d=\"M0 250C180 196 330 240 470 222S760 176 900 214 1210 196 1440 168V340H0Z\" fill=\"#a9c8ec\"/><path d=\"M0 280C260 238 420 296 640 266S1000 236 1200 272 1380 262 1440 266V340H0Z\" fill=\"#f4cf6e\"/><path d=\"M0 300C200 280 360 316 560 300S900 278 1120 304 1350 298 1440 302V340H0Z\" fill=\"#7f9f7a\"/><path d=\"M0 320C240 306 480 330 760 316S1180 308 1440 318V340H0Z\" fill=\"#f3ecdf\"/></svg></section>"], ["vvb-presenta", "Presentación con fotos orgánicas", "Secciones para Inicio", "<section class=\"vvb vvb-sec vvb-papel vvb-presenta\"><div><p class=\"vvb-etiqueta-top\">Quiénes somos</p><h2 class=\"vvb-titulo\">Tejemos comunidad para <em>cuidar la vida</em></h2><p class=\"vvb-texto\">Escribe aquí, en dos o tres frases, qué hace el colectivo y desde dónde lo hace.</p><div class=\"vvb-botones\"><a class=\"vvb-btn vvb-btn-claro\" href=\"#/quienes-somos\">Nuestra historia →</a></div></div><div class=\"vvb-mosaico\"><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"><figcaption class=\"vvb-pastilla\">Taller en El Rodeo</figcaption></figure><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"></figure><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"><figcaption class=\"vvb-pastilla\">Parques Vivos</figcaption></figure></div></section>"], ["vvb-cinta", "Cinta de frases", "Secciones para Inicio", "<div class=\"vvb vvb-cinta\" role=\"presentation\"><p> ✿ Cuidamos el agua ✿ Parques vivos ✿ Saberes compartidos ✿ Ecofeminismo y cuidados ✿ Colima ✿ Cuidamos el agua ✿ Parques vivos ✿ Saberes compartidos ✿ Ecofeminismo y cuidados ✿ Colima ✿ Cuidamos el agua ✿ Parques vivos ✿ Saberes compartidos ✿ Ecofeminismo y cuidados ✿ Colima ✿ Cuidamos el agua ✿ Parques vivos ✿ Saberes compartidos ✿ Ecofeminismo y cuidados ✿ Colima</p></div>"], ["vvb-colores", "Piedras de color con enlace", "Secciones para Inicio", "<nav class=\"vvb vvb-colores vvb-papel\" aria-label=\"Secciones del sitio\"><a class=\"vvb-color vvb-lavanda\" href=\"#/quienes-somos\"><h3>Quiénes somos</h3><p>Nuestra historia y cómo nos organizamos.</p><span class=\"vvb-flecha\">→</span></a><a class=\"vvb-color vvb-azul\" href=\"#/proyectos\"><h3>Proyectos</h3><p>Lo que hacemos en parques, escuelas y barrios.</p><span class=\"vvb-flecha\">→</span></a><a class=\"vvb-color vvb-amarillo\" href=\"#/proyectos\"><h3>Talleres</h3><p>Fotos y aprendizajes de nuestros encuentros.</p><span class=\"vvb-flecha\">→</span></a></nav>"], ["vvb-cifras", "Cifras en círculos", "Secciones para Inicio", "<section class=\"vvb vvb-sec vvb-lavanda vvb-centro\"><p class=\"vvb-etiqueta-top\" style=\"background:#fbf5ea\">Lo que llevamos</p><h2 class=\"vvb-titulo\">Lo que hemos <em>sembrado</em></h2><div class=\"vvb-cifras\"><div class=\"vvb-cifra\"><strong>00</strong><p>talleres presenciales</p></div><div class=\"vvb-cifra\"><strong>00</strong><p>personas participantes</p></div><div class=\"vvb-cifra\"><strong>00</strong><p>escuelas y colectivos aliados</p></div></div></section>"], ["vvb-tarjetas", "Tarjetas con foto", "Secciones para Inicio", "<section class=\"vvb vvb-sec vvb-papel\"><h2 class=\"vvb-titulo\">Talleres <em>recientes</em></h2><p class=\"vvb-texto\">Lo que vivimos en nuestros encuentros presenciales.</p><div class=\"vvb-tarjetas\"><a class=\"vvb-tarjeta\" href=\"#/proyectos\"><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"></figure><div class=\"vvb-tarjeta-pie\"><span>Nombre del taller</span><span class=\"vvb-flecha\">→</span></div></a><a class=\"vvb-tarjeta\" href=\"#/proyectos\"><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"></figure><div class=\"vvb-tarjeta-pie\"><span>Nombre del taller</span><span class=\"vvb-flecha\">→</span></div></a><a class=\"vvb-tarjeta\" href=\"#/proyectos\"><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"></figure><div class=\"vvb-tarjeta-pie\"><span>Nombre del taller</span><span class=\"vvb-flecha\">→</span></div></a></div></section>"], ["vvb-manifiesto", "Frase destacada sobre ríos", "Secciones para Inicio", "<section class=\"vvb vvb-sec vvb-manifiesto\"><blockquote><p>Queremos que las decisiones sobre el ambiente incluyan a quienes viven en cada lugar.</p><cite>Volcán Vivo</cite></blockquote></section>"], ["vvb-preguntas", "Preguntas frecuentes", "Secciones para Inicio", "<section class=\"vvb vvb-sec vvb-papel\"><h2 class=\"vvb-titulo vvb-centro\">Preguntas <em>frecuentes</em></h2><div class=\"vvb-preguntas\"><details><summary>¿Cómo puedo participar?</summary><p>Escribe aquí la respuesta.</p></details><details><summary>¿Tienen talleres para escuelas?</summary><p>Escribe aquí la respuesta.</p></details><details><summary>¿Dónde trabajan?</summary><p>Escribe aquí la respuesta.</p></details></div></section>"], ["vvb-llamado", "Llamado a participar", "Secciones para Inicio", "<section class=\"vvb vvb-llamado vvb-lavanda\"><h2 class=\"vvb-titulo\">¿Te sumas a <em>cuidar en colectivo</em>?</h2><p class=\"vvb-texto\">Escríbenos si quieres llevar un taller a tu escuela, colectivo o comunidad.</p><div class=\"vvb-botones\"><a class=\"vvb-btn\" href=\"mailto:volcanvivocolima@gmail.com\">Escríbenos ✉</a><a class=\"vvb-btn vvb-btn-claro\" href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Instagram ↗</a></div></section>"], ["vvb-ola", "Ola para separar secciones", "Secciones para Inicio", "<div class=\"vvb vvb-ola\" aria-hidden=\"true\"><svg viewBox=\"0 0 1440 80\" preserveAspectRatio=\"none\"><path d=\"M0 40C240 90 480 0 720 30S1200 80 1440 20V80H0Z\" fill=\"#d9cff3\"/></svg></div>"]];
// Propuesta de Inicio armada con esas secciones, para empezar a diseñar.
const vvPlantillaInicio="<section class=\"vvb vvb-portada\"><span class=\"vvb-sol\" aria-hidden=\"true\"></span><p class=\"vvb-etiqueta-top\">Colima · colectivo socioambiental</p><h1 class=\"vvb-mega\">¡Revolucionemos nuestra forma de <span>habitar el territorio</span>!</h1><p class=\"vvb-texto\">Juventudes, infancias y personas adultas que cuidamos el agua, los parques y la vida en comunidad.</p><div class=\"vvb-botones\"><a class=\"vvb-btn\" href=\"#/proyectos\">Conoce los proyectos →</a><a class=\"vvb-btn vvb-btn-claro\" href=\"#/quienes-somos\">Quiénes somos</a></div><svg class=\"vvb-colinas vvb-volcanes\" viewBox=\"0 0 1440 340\" preserveAspectRatio=\"xMidYMax slice\" role=\"img\" aria-label=\"Silueta del Volcán de Fuego y el Nevado de Colima\"><g class=\"vvb-fumarola\" fill=\"#d9cff3\"><path d=\"M548 92c-10-22 6-40 26-36 4-22 34-28 46-10 18-12 44 0 40 22 22 2 28 30 8 40-6 14-30 16-40 6-14 12-38 8-44-6-18 6-38-2-36-16z\" opacity=\".55\"/><path d=\"M600 40c-6-16 10-30 26-24 8-14 32-12 36 4 16-2 26 16 14 28-10 10-30 8-36-2-12 8-34 6-40-6z\" opacity=\".35\"/></g><path d=\"M640 340L860 120Q900 70 935 62Q962 56 990 82L1040 120Q1110 170 1440 300V340Z\" fill=\"#5d5296\"/><path d=\"M880 102Q910 70 935 62Q962 56 990 82L1022 108Q1000 112 986 102Q972 120 956 104Q940 122 924 106Q906 118 880 102Z\" fill=\"#f3ecdf\"/><path d=\"M250 340L520 128Q548 104 562 104L600 104Q614 104 640 128L930 340Z\" fill=\"#8d7bd0\"/><path d=\"M520 128Q548 104 562 104L600 104Q614 104 640 128L612 140Q596 128 580 138Q566 128 548 140Z\" fill=\"#6f62b4\"/><path d=\"M0 250C180 196 330 240 470 222S760 176 900 214 1210 196 1440 168V340H0Z\" fill=\"#a9c8ec\"/><path d=\"M0 280C260 238 420 296 640 266S1000 236 1200 272 1380 262 1440 266V340H0Z\" fill=\"#f4cf6e\"/><path d=\"M0 300C200 280 360 316 560 300S900 278 1120 304 1350 298 1440 302V340H0Z\" fill=\"#7f9f7a\"/><path d=\"M0 320C240 306 480 330 760 316S1180 308 1440 318V340H0Z\" fill=\"#f3ecdf\"/></svg></section><section class=\"vvb vvb-sec vvb-papel vvb-presenta\"><div><p class=\"vvb-etiqueta-top\">Quiénes somos</p><h2 class=\"vvb-titulo\">Tejemos comunidad para <em>cuidar la vida</em></h2><p class=\"vvb-texto\">Escribe aquí, en dos o tres frases, qué hace el colectivo y desde dónde lo hace.</p><div class=\"vvb-botones\"><a class=\"vvb-btn vvb-btn-claro\" href=\"#/quienes-somos\">Nuestra historia →</a></div></div><div class=\"vvb-mosaico\"><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"><figcaption class=\"vvb-pastilla\">Taller en El Rodeo</figcaption></figure><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"></figure><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"><figcaption class=\"vvb-pastilla\">Parques Vivos</figcaption></figure></div></section><div class=\"vvb vvb-cinta\" role=\"presentation\"><p> ✿ Cuidamos el agua ✿ Parques vivos ✿ Saberes compartidos ✿ Ecofeminismo y cuidados ✿ Colima ✿ Cuidamos el agua ✿ Parques vivos ✿ Saberes compartidos ✿ Ecofeminismo y cuidados ✿ Colima ✿ Cuidamos el agua ✿ Parques vivos ✿ Saberes compartidos ✿ Ecofeminismo y cuidados ✿ Colima ✿ Cuidamos el agua ✿ Parques vivos ✿ Saberes compartidos ✿ Ecofeminismo y cuidados ✿ Colima</p></div><nav class=\"vvb vvb-colores vvb-papel\" aria-label=\"Secciones del sitio\"><a class=\"vvb-color vvb-lavanda\" href=\"#/quienes-somos\"><h3>Quiénes somos</h3><p>Nuestra historia y cómo nos organizamos.</p><span class=\"vvb-flecha\">→</span></a><a class=\"vvb-color vvb-azul\" href=\"#/proyectos\"><h3>Proyectos</h3><p>Lo que hacemos en parques, escuelas y barrios.</p><span class=\"vvb-flecha\">→</span></a><a class=\"vvb-color vvb-amarillo\" href=\"#/proyectos\"><h3>Talleres</h3><p>Fotos y aprendizajes de nuestros encuentros.</p><span class=\"vvb-flecha\">→</span></a></nav><section class=\"vvb vvb-sec vvb-lavanda vvb-centro\"><p class=\"vvb-etiqueta-top\" style=\"background:#fbf5ea\">Lo que llevamos</p><h2 class=\"vvb-titulo\">Lo que hemos <em>sembrado</em></h2><div class=\"vvb-cifras\"><div class=\"vvb-cifra\"><strong>00</strong><p>talleres presenciales</p></div><div class=\"vvb-cifra\"><strong>00</strong><p>personas participantes</p></div><div class=\"vvb-cifra\"><strong>00</strong><p>escuelas y colectivos aliados</p></div></div></section><section class=\"vvb vvb-sec vvb-papel\"><h2 class=\"vvb-titulo\">Talleres <em>recientes</em></h2><p class=\"vvb-texto\">Lo que vivimos en nuestros encuentros presenciales.</p><div class=\"vvb-tarjetas\"><a class=\"vvb-tarjeta\" href=\"#/proyectos\"><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"></figure><div class=\"vvb-tarjeta-pie\"><span>Nombre del taller</span><span class=\"vvb-flecha\">→</span></div></a><a class=\"vvb-tarjeta\" href=\"#/proyectos\"><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"></figure><div class=\"vvb-tarjeta-pie\"><span>Nombre del taller</span><span class=\"vvb-flecha\">→</span></div></a><a class=\"vvb-tarjeta\" href=\"#/proyectos\"><figure class=\"vvb-foto\"><img src=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iODAwIiB2aWV3Qm94PSIwIDAgODAwIDgwMCI+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI4MDAiIGZpbGw9IiNkOWNmZjMiLz48Y2lyY2xlIGN4PSI1NDAiIGN5PSIyNTAiIHI9IjkwIiBmaWxsPSIjZjJhOThlIi8+PHBhdGggZD0iTTAgNjIwQzE2MCA0ODAgMzAwIDU2MCA0MjAgNTAwUzY2MCA0MjAgODAwIDUyMFY4MDBIMFoiIGZpbGw9IiNhOWM4ZWMiLz48cGF0aCBkPSJNMCA3MDBDMjAwIDYwMCAzNjAgNjkwIDUyMCA2NDBTNzIwIDYwMCA4MDAgNjUwVjgwMEgwWiIgZmlsbD0iIzhkN2JkMCIvPjx0ZXh0IHg9IjQwMCIgeT0iNDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+\" alt=\"Describe qué muestra la foto\"></figure><div class=\"vvb-tarjeta-pie\"><span>Nombre del taller</span><span class=\"vvb-flecha\">→</span></div></a></div></section><section class=\"vvb vvb-sec vvb-manifiesto\"><blockquote><p>Queremos que las decisiones sobre el ambiente incluyan a quienes viven en cada lugar.</p><cite>Volcán Vivo</cite></blockquote></section><section class=\"vvb vvb-sec vvb-papel\"><h2 class=\"vvb-titulo vvb-centro\">Preguntas <em>frecuentes</em></h2><div class=\"vvb-preguntas\"><details><summary>¿Cómo puedo participar?</summary><p>Escribe aquí la respuesta.</p></details><details><summary>¿Tienen talleres para escuelas?</summary><p>Escribe aquí la respuesta.</p></details><details><summary>¿Dónde trabajan?</summary><p>Escribe aquí la respuesta.</p></details></div></section><section class=\"vvb vvb-llamado vvb-lavanda\"><h2 class=\"vvb-titulo\">¿Te sumas a <em>cuidar en colectivo</em>?</h2><p class=\"vvb-texto\">Escríbenos si quieres llevar un taller a tu escuela, colectivo o comunidad.</p><div class=\"vvb-botones\"><a class=\"vvb-btn\" href=\"mailto:volcanvivocolima@gmail.com\">Escríbenos ✉</a><a class=\"vvb-btn vvb-btn-claro\" href=\"https://www.instagram.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Instagram ↗</a></div></section>";
const vvPlantillaProyecto=vvBloquesProyecto.map(b=>b[3]).join('');
// Tipografías libres agregadas (frontend/web/fuentes.css), parecidas a las que el colectivo usa en Canva.
const vvFuentesExtra=[["'Montserrat', sans-serif", "Montserrat"], ["'Poppins', sans-serif", "Poppins"], ["'League Spartan', sans-serif", "League Spartan"], ["'Bebas Neue', sans-serif", "Bebas Neue"], ["'Anton', sans-serif", "Anton"], ["'Archivo Black', sans-serif", "Archivo Black"], ["'Open Sans', sans-serif", "Open Sans"], ["'Nunito', sans-serif", "Nunito"], ["'Quicksand', sans-serif", "Quicksand"], ["'Raleway', sans-serif", "Raleway"], ["'Playfair Display', serif", "Playfair Display"], ["'DM Serif Display', serif", "DM Serif Display"], ["'Lora', serif", "Lora"], ["'Caveat', cursive", "Caveat"], ["'Pacifico', cursive", "Pacifico"], ["'Amatic SC', cursive", "Amatic SC"]];
// Páginas del editor que tienen lugar en el sitio público, con su ruta (#/ruta).
const vvRutasSitio={'inicio':'index','quienes-somos':'quienes-somos','proyectos':'proyectos','sumate':'sumate','parques-vivos':'parques-vivos'};
// Cada página del sitio tiene dos versiones. La de niñeces y adolescencias usa el mismo nombre con «-ninez» al final.
const vvVersionDe=page=>page&&/-ninez$/.test(page.slug||'')?'ninez':'general';
const vvBaseDe=page=>String(page?.slug||'').replace(/-ninez$/,'');
// Las páginas nuevas del sitio se publican con su propio nombre interno, por ejemplo #/parques-vivos.
const vvRutaDe=page=>page&&page.alcance!=='proyecto'&&page.slug?vvRutasSitio[vvBaseDe(page)]||vvBaseDe(page):null;
const vvVersiones={ninez:'Niñeces y adolescencias',general:'Juventudes y personas adultas'};
// Por ahora solo se trabaja la versión para juventudes y personas adultas. Cambia a true para mostrar los botones de versión.
const vvVersionesActivas=false;
// Prepara un borrador para publicarlo: quita la etiqueta body y cambia las imágenes y tipografías
// incrustadas que ya existen en assets/ por un enlace al archivo (el nombre es el inicio de su SHA-256).
// Así la página publicada pesa poco y el navegador guarda las imágenes en caché.
// Reduce una foto a 1600 px por lado como máximo y la convierte a WebP (calidad 0.82).
// Una foto de celular de 4 MB suele quedar en 150 a 300 KB.
async function vvComprimirImagen(file,max=1600,recortarPNG=false){
 const url=URL.createObjectURL(file);
 try{
  const img=await new Promise((ok,fallo)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=fallo;i.src=url});
  const escala=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*escala);c.height=Math.round(img.naturalHeight*escala);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  if(recortarPNG){
   const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
   let minX=c.width,minY=c.height,maxX=-1,maxY=-1;
   for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>0){
    minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);
   }
   if(maxX<0)throw Error('El PNG está vacío.');
   const corte=document.createElement('canvas');corte.width=maxX-minX+1;corte.height=maxY-minY+1;
   corte.getContext('2d').drawImage(c,minX,minY,corte.width,corte.height,0,0,corte.width,corte.height);
   const png=corte.toDataURL('image/png'),webp=corte.toDataURL('image/webp',.86);
   return webp.startsWith('data:image/webp')&&webp.length<png.length?webp:png;
  }
  const webp=c.toDataURL('image/webp',0.82);
  return webp.startsWith('data:image/webp')?webp:c.toDataURL('image/jpeg',0.82);
 }finally{URL.revokeObjectURL(url)}
}
async function vvParaPublicar(html,css){
 html=String(html||'').replace(/^\s*<body[^>]*>|<\/body>\s*$/gi,'');css=String(css||'');
 const porHash=new Map(vvSiteAssets.map(n=>[n.split('.')[0],n]));
 const enlazar=async texto=>{
  const encontrados=[...new Set(texto.match(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+\/=]+/gi)||[])];
  for(const uri of encontrados){
   try{
    const bin=atob(uri.slice(uri.indexOf(',')+1)),bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    const hex=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,16);
    const nombre=porHash.get(hex);
    if(nombre)texto=texto.split(uri).join('assets/'+nombre);
   }catch{}
  }
  return texto;
 };
 return {html:await enlazar(html),css:await enlazar(css)};
}
const vvDecodeBase64=value=>new TextDecoder().decode(Uint8Array.from(atob(value),char=>char.charCodeAt(0)));
const vvPublicCss=vvDecodeBase64(vvDatosSitioCargados.cssPublico||'');
const vvPublicTemplate=async()=>await window.vvPlantillaSitio?.()||vvDecodeBase64('');
const vvPublicCatalog=vvDatosSitioCargados.catalogo||null;

function editorVisual(contextoWeb=null){
 const alcanceWeb=contextoWeb?.proyecto||null;
 const rotular=(el,txt,ico,solo=false)=>typeof vvRotularIcono==='function'?vvRotularIcono(el,txt,ico,solo):(el.textContent=txt,el);
 if(!window.__vvEditorAuthorized){
  root.replaceChildren();
  const client=window.__vvEditorClient||(window.__vvEditorClient=window.supabase?.createClient('https://ivbaydrnnjqrsljzjhkd.supabase.co','sb_publishable_EKXVsBZuxJd3Y0pdiwnYbA_xjWe6DAb',{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}));
  const wrap=add(root,'section','','vv-cloud-login');wrap.style.cssText='max-width:460px;margin:8vh auto;padding:28px;background:#fff;border:1px solid #d8e1da;border-radius:18px;color:#26382f;box-shadow:0 8px 28px #183f3712';
  add(wrap,'h2','Editor colaborativo de Volcán Vivo');add(wrap,'p','Inicia sesión con la cuenta autorizada para abrir los borradores compartidos. Esta entrada es independiente del acceso al panel de demostración.');
  const status=add(wrap,'p','Comprobando acceso…');status.setAttribute('role','status');
  const form=add(wrap,'form');form.style.cssText='display:grid;gap:12px';
  const emailLabel=add(form,'label','Correo electrónico'),email=add(emailLabel,'input');email.type='email';email.required=true;email.autocomplete='username';email.style.cssText='display:block;width:100%;padding:12px;border:1px solid #aebdb3;border-radius:8px';
  const passLabel=add(form,'label','Contraseña'),pass=add(passLabel,'input');pass.type='password';pass.required=true;pass.autocomplete='current-password';pass.style.cssText='display:block;width:100%;padding:12px;border:1px solid #aebdb3;border-radius:8px';
  const submit=add(form,'button','Entrar');submit.type='submit';submit.style.cssText='padding:12px 18px;background:#1c5c45;color:white;border:0;border-radius:9px;font-weight:700;cursor:pointer';
  const verify=async user=>{
    const {data,error}=await client.rpc('vv_editor_acceso_actual');
    if(error)throw error;
    if(!data?.permitido)throw Error('Esta cuenta todavía no tiene permiso para entrar al editor.');
    const ids=data.proyectos||[];
    let projects=[];
    // Solo la cuenta de administración ve todos los proyectos; la coordinación general, los suyos.
    if(data.rol==='admin'){
     const result=await client.from('vv_proyectos_equipo').select('id,nombre,slug').order('nombre');
     if(result.error)throw result.error;projects=result.data||[];
    }else if(ids.length){
     const result=await client.from('vv_proyectos_equipo').select('id,nombre,slug').in('id',ids).order('nombre');
     if(result.error)throw result.error;projects=result.data||[];
    }
    window.__vvEditorAuthorized={user,rol:data.rol,proyectos:projects,proyectoIds:ids,coordina:data.coordina||[]};
   };
  const open=async()=>{const {data:{session},error}=await client.auth.getSession();if(error)throw error;if(!session)return false;await verify(session.user);return true;};
  if(!client){status.textContent='No se pudo cargar el servicio de acceso. Comprueba tu conexión e inténtalo de nuevo.';form.hidden=true;return;}
  open().then(ok=>{if(ok)editorVisual();else status.textContent='Ingresa con tu correo y contraseña.'}).catch(async error=>{await client.auth.signOut();status.textContent=vvNetworkHint(error)||'No se pudo verificar el acceso.';});
  form.onsubmit=async event=>{event.preventDefault();submit.disabled=true;status.textContent='Verificando cuenta…';try{const {data,error}=await client.auth.signInWithPassword({email:email.value.trim(),password:pass.value});if(error)throw error;await verify(data.user);editorVisual();}catch(error){status.textContent=vvNetworkHint(error)||'No se pudo iniciar sesión.'}finally{submit.disabled=false}};
  return;
 }
 const esAdminProyecto=!!alcanceWeb&&window.__vvEditorAuthorized.rol==='admin';
 // publicar: directo. pedir: puede proponer. activar: falta aplicar la migración 03100. ninguno: el proyecto no tiene página web.
 const permisoWeb=!alcanceWeb?null:typeof vvPermisoPublicarWeb==='function'?vvPermisoPublicarWeb(alcanceWeb):esAdminProyecto?'publicar':'pedir';
 const accesoWeb=alcanceWeb?{...window.__vvEditorAuthorized,rol:'proyecto',proyectos:[alcanceWeb],proyectoIds:[alcanceWeb.id]}:window.__vvEditorAuthorized;
 const cloudClient=window.__vvEditorClient,cloudUser=accesoWeb.user;
 root.replaceChildren();
 if(accesoWeb.rol==='revisa'){root.replaceChildren();const box=add(root,'section');add(box,'h2','Acceso de revisión');add(box,'p','Tu cuenta puede consultar borradores, pero no modificarlos. La vista de revisión estará disponible en la siguiente etapa.');button(box,'Cerrar sesión',async()=>{await cloudClient.auth.signOut();window.__vvEditorAuthorized=null;editorVisual()});return;}
 document.body.classList.add('vv-visual-shell');
 root.classList.add('vv-visual-app');root.classList.toggle('vv-visual-proyecto',!!alcanceWeb);
 const topbar=add(root,'div','','vv-visual-topbar')
 let salirWeb=()=>true
 if(alcanceWeb)button(topbar,'← '+alcanceWeb.nombre,()=>vvNav30.anterior(),'soft')
 button(topbar,'Cerrar sesión',async()=>{if(window.__vvAccesoReal)return vvAccesoSalir();await cloudClient.auth.signOut();window.__vvEditorAuthorized=null;destroyVisualEditor();editorVisual()},'soft');
 const brand=add(topbar,'div','','vv-visual-brand')
 if(window.__vvAccesoReal)vvNav30.marca(brand)
 const brandLogo=document.createElement('img');brandLogo.className='vv-visual-brand-logo';brandLogo.src='assets/logo-volcan-vivo-oscuro.svg';brandLogo.alt='Logotipo de Volcán Vivo';brand.append(brandLogo)
 const brandText=document.createElement('div');brandText.className='vv-visual-brand-text';brand.append(brandText)
 add(brandText,'strong','VOLCÁN VIVO')
 add(brandText,'span','Editor visual · Sitio público en integración')
 // Con la entrada general, estas secciones se abren desde «Mi inicio».
 if(!window.__vvAccesoReal){if(accesoWeb.rol==='admin')button(topbar,'Equipo y permisos',()=>{destroyVisualEditor();vvEquipoAdmin()},'soft');
  else if(accesoWeb.rol==='general'){
   button(topbar,'Coordinación de proyectos',()=>{destroyVisualEditor();vvEquipoAmbito()},'soft');
   button(topbar,'Responsabilidades especiales',()=>{destroyVisualEditor();vvEquipoEspeciales()},'soft');
  }
  else if(accesoWeb.rol==='proyecto'&&(accesoWeb.coordina||[]).length)button(topbar,'Mi equipo de proyecto',()=>vvEquipoAmbito(),'soft');}
 if(!window.__vvAccesoReal&&['admin','general','proyecto'].includes(accesoWeb.rol))button(topbar,'Tablero de actividades y tareas del equipo',()=>{destroyVisualEditor();vvOperacionesProyectos()},'soft');
 // Ocultar barras y paneles para ver la página con más espacio.
 const vista=add(topbar,'div','','vv-visual-vista');
 const barrasBtn=button(vista,'⤢ Más espacio',()=>{const on=root.classList.toggle('vv-sin-barras');barrasBtn.textContent=on?'⤡ Ver barras':'⤢ Más espacio';barrasBtn.setAttribute('aria-pressed',on)},'soft');
 const panelesBtn=button(vista,'◧ Ocultar paneles',()=>{const on=root.classList.toggle('vv-sin-paneles');panelesBtn.textContent=on?'◨ Ver paneles':'◧ Ocultar paneles';panelesBtn.setAttribute('aria-pressed',on);setTimeout(()=>window.vvVisualEditor?.refresh?.(),50)},'soft');
 barrasBtn.title='Oculta la barra de páginas y los avisos';panelesBtn.title='Oculta los paneles de la izquierda y la derecha';
 button(topbar,window.__vvAccesoReal?'Volver a mi inicio':'Volver al panel',()=>{if(window.__vvAccesoReal)return vvNav30.casa();view='Co-coordinación';render()},'soft');
 const pagebar=add(root,'div','','vv-page-manager');
 const pageLabel=add(pagebar,'label','Estás editando','vv-page-manager-label');
 const pageSelect=document.createElement('select');pageSelect.setAttribute('aria-label','Cambiar de página');pagebar.append(pageSelect);
 pageSelect.append(new Option('Cargando páginas…',''))
 const pageAdd=button(pagebar,'+ Nueva página',()=>window.vvEditorPageActions?.createCloudPage(),'soft');
  let pageProjectSelect=null;
  if(accesoWeb.rol==='proyecto'){
   const scopeLabel=add(pagebar,'label','Proyecto para nueva página','vv-page-manager-label');
   pageProjectSelect=document.createElement('select');pageProjectSelect.setAttribute('aria-label','Proyecto de la nueva página');
   (accesoWeb.proyectos||[]).forEach(project=>{const option=document.createElement('option');option.value=project.id;option.textContent=project.nombre;pageProjectSelect.append(option)});
   scopeLabel.append(pageProjectSelect);
  }
 const pageRename=button(pagebar,'Renombrar',()=>window.vvEditorPageActions?.renameCloudPage(),'soft');
 const pageDuplicate=button(pagebar,'Duplicar',()=>window.vvEditorPageActions?.duplicateCloudPage(),'soft');
 const pageDelete=button(pagebar,'Eliminar página',()=>window.vvEditorPageActions?.deleteCloudPage(),'soft');
  if(accesoWeb.rol!=='admin')pageDelete.hidden=true;
 pageAdd.disabled=pageRename.disabled=pageDuplicate.disabled=true;
 const templateSelect=document.createElement('select');templateSelect.setAttribute('aria-label','Elegir una página existente del sitio');
 for(const [slug,label] of [['quienes-somos','Quiénes somos'],['proyectos','Proyectos']]){const option=document.createElement('option');option.value=slug;option.textContent='Página del sitio: '+label;templateSelect.append(option)}
 pagebar.append(templateSelect);
 const pageImport=button(pagebar,'＋ Traer al editor',()=>window.vvEditorPageActions?.importPublicPage(templateSelect.value),'soft');
  if(accesoWeb.rol==='proyecto'){pageImport.hidden=true;templateSelect.hidden=true;}
 pageImport.disabled=true;
 const sitePreviewSelect=document.createElement('select');sitePreviewSelect.setAttribute('aria-label','Elegir vista del sitio público');
 for(const [slug,label] of [['','Inicio'],['quienes-somos','Quiénes somos'],['proyectos','Proyectos'],['cartografia','Cartografía viva'],['observatorio','Observatorio'],['saberes','Saberes compartidos'],['sumate','Súmate'],['parques-vivos','Parques Vivos'],['explora','Cartografía de niñeces'],['escuela','Escuela'],['juegos','Juegos']]){const option=document.createElement('option');option.value=slug;option.textContent='Vista pública: '+label;sitePreviewSelect.append(option)}
 pagebar.append(sitePreviewSelect);
 const sitePreviewButton=button(pagebar,'Ver sitio completo ↗',()=>window.vvOpenPublicPreview?.(sitePreviewSelect.value),'soft');
 sitePreviewButton.disabled=true;
 if(alcanceWeb){for(const control of [pageAdd,pageProjectSelect,pageRename,pageDuplicate,pageDelete,sitePreviewSelect,sitePreviewButton])if(control)control.hidden=true;}
 const warning=add(root,'div',alcanceWeb?'Estás editando solo la página de '+alcanceWeb.nombre+'. Guardar conserva un borrador. La web pública solo cambia al publicar la página.':'Los borradores no cambian el sitio público hasta que alguien de coordinación general presiona «Publicar en el sitio». «Ver sitio completo» muestra el sitio con tu borrador abierto, sin publicarlo.','vv-visual-note')
 // Guía breve para empezar, a la vista desde el inicio.
 const help=document.createElement('details');help.className='vv-visual-help';warning.append(help);
 add(help,'summary','¿Cómo empiezo?');
 const helpList=add(help,'ol');
 for(const t of [
  'Para cambiar un texto, haz doble clic sobre él en la página. Para mover o borrar algo, haz un clic para seleccionarlo y usa la barra de Edición.',
  'Para responder una pregunta frecuente, haz clic en la pregunta. Se abre en la página y puedes escribir en el campo Respuesta, en «Editar elemento». Ahí también agregas, quitas y ordenas preguntas.',
  'Para agregar una pieza (título, imagen, botón), arrástrala desde «Añadir elementos», a la izquierda.',
  'Para agrupar piezas, mantén Shift y haz clic en cada una; luego presiona «▣ Agrupar». Así se mueven, se copian o se les pone fondo y bordes juntas. «▢ Desagrupar» las vuelve a soltar.',
  'Para editar otra página, elígela en «Estás editando». Si aún no está, elige «Página del sitio» y presiona «Traer al editor». Para la primera publicación se pueden traer Quiénes somos y Proyectos. En Proyectos, la lista de proyectos se agrega sola debajo de tu diseño. Inicio ya está. Las demás secciones del sitio (mapa, juegos, observatorio) funcionan con programación y no se editan aquí.',
  'Para una página nueva, presiona «+ Nueva página».',
  '«Vista previa» abre solo tu borrador en otra pestaña. «Ver sitio completo» abre el sitio entero con tu borrador en su lugar, para revisarlo con el menú y las demás páginas.',
  'Cuando el diseño esté listo, coordinación general presiona «Publicar en el sitio». Desde ese momento cualquier persona lo ve en el sitio. Si alguna vez hace falta quitar una página del sitio, está en «⋯ Más» → «Quitar esta página del sitio público» y pide escribir su nombre. Cada publicación anterior queda guardada.',
  'Cada página del sitio tiene dos versiones: una para niñeces y adolescencias y otra para juventudes y personas adultas. Cambia entre ellas con los botones de «Versión». La primera vez que abres la versión para niñeces, el editor la prepara a partir de lo que hoy muestra el sitio. Cada versión se publica por separado.',
  '«Más espacio» y «Ocultar paneles», arriba, dan más espacio a la página mientras editas.',
  'Los cambios se guardan solos. «Guardar borrador» además crea una copia de respaldo. Si algo sale mal, «↺ Copias de respaldo», arriba junto a «Estás editando», te deja ver y recuperar versiones anteriores.'
 ].filter((_,i)=>!alcanceWeb||[0,1,2,3,8].includes(i)))add(helpList,'li',t);
 if(alcanceWeb)add(helpList,'li','Guardar borrador no cambia la página pública. '+(permisoWeb==='pedir'?'Pedir publicación avisa a quienes pueden publicar.':'Publicar página pone tu borrador en la web pública, después de confirmar.')+' Historial recupera un borrador anterior.');
 const toolbar=add(root,'div','','vv-visual-toolbar')
 const layout=add(root,'div','','vv-visual-layout')
 const left=add(layout,'aside','','vv-visual-sidebar')
 add(left,'h3','Añadir elementos')
 add(left,'p','Haz clic para añadir al final o arrastra la pieza al lugar que quieras.')
 const blocks=add(left,'div','','vv-visual-blocks');blocks.id='vv-gjs-blocks';blocks.setAttribute('aria-label','Biblioteca de elementos para añadir')
 const center=add(layout,'div','','vv-visual-center')
 const actions=add(center,'div','','vv-device-actions')
 const canvas=add(center,'div','','vv-visual-canvas');canvas.id='vv-gjs';canvas.setAttribute('aria-label','Vista editable de la página')
 const right=add(layout,'aside','','vv-visual-sidebar vv-visual-properties');right.setAttribute('aria-label','Opciones para editar el elemento seleccionado')
 add(right,'h3','Editar elemento')
 add(right,'p','Selecciona algo en la página para cambiar sus opciones.')
 const styleDetails=document.createElement('details');styleDetails.open=true
 const styleSummary=document.createElement('summary');styleSummary.textContent='Colores, texto, tamaños y bordes'
 styleDetails.append(styleSummary);const styles=add(styleDetails,'div');styles.id='vv-gjs-styles';right.append(styleDetails)
 const layerDetails=document.createElement('details')
 const layerSummary=document.createElement('summary');layerSummary.textContent='Orden de elementos'
 layerDetails.append(layerSummary);const layers=add(layerDetails,'div');layers.id='vv-gjs-layers';right.append(layerDetails)
 const traitDetails=document.createElement('details')
 const traitSummary=document.createElement('summary');traitSummary.textContent='Contenido y enlaces'
 traitDetails.append(traitSummary);const traits=add(traitDetails,'div');traits.id='vv-gjs-traits';right.append(traitDetails)
 const status=add(root,'p','Preparando el editor…','vv-visual-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite')
 new MutationObserver(()=>{if(/TypeError|failed to fetch|networkerror|load failed|Postgrest|permission denied|undefined|cannot read|violates |duplicate key|invalid input|\bError:|JWT|PGRST/i.test(status.textContent))status.textContent='No se pudo completar la acción. Revisa tu conexión y tus permisos e inténtalo de nuevo.'}).observe(status,{childList:true,characterData:true,subtree:true})
 const token=++vvVisualToken;
 const reintentar28=button(pagebar,'Intentar de nuevo',()=>{window.__vvGrapesPromise=null;destroyVisualEditor();editorVisual(contextoWeb)},'soft');reintentar28.hidden=true
 status.textContent='Preparando el editor… Nueva página y Publicar dependen de la carga y de tus permisos.'
 setTimeout(()=>{if(token!==vvVisualToken||!status.isConnected||pageSelect.value)return;reintentar28.hidden=false;if(status.textContent.startsWith('Preparando el editor'))status.textContent='El editor tardó demasiado. Revisa la conexión e intenta de nuevo.'},18000)
 vvLoadGrapesJS().then(grapesjs=>{
  if(token!==vvVisualToken||!document.getElementById('vv-gjs'))return;
  const ed=grapesjs.init({
   container:'#vv-gjs',
   height:'100%',
   fromElement:false,
   components:vvHomeMarkup,
   style:vvHomeStyles,
   storageManager:false,
   telemetry:false,
   noticeOnUnload:false,
   panels:{defaults:[]},
   blockManager:{appendTo:'#vv-gjs-blocks'},
   styleManager:{appendTo:'#vv-gjs-styles',clearProperties:true,sectors:[
    {name:'Tamaño',open:true,properties:[
     {type:'number',label:'Ancho',property:'width',units:['px','%','vw'],min:0},
     {type:'number',label:'Alto',property:'height',units:['px','%','vh'],min:0},
     'min-width','min-height','max-width','max-height','aspect-ratio',
     {type:'slider',label:'Girar (grados)',property:'rotate',units:['deg'],defaults:'0deg',min:-180,max:180,step:1}
    ]},
    {name:'Distribución y espacios',open:false,properties:[
     {type:'select',label:'Tipo de disposición',property:'display',default:'block',options:[
      {id:'block',label:'Bloque'},{id:'flex',label:'Flexible'},{id:'grid',label:'Cuadrícula'},{id:'inline-block',label:'En línea'}
     ]},
     {type:'select',label:'Dirección',property:'flex-direction',options:[
      {id:'row',label:'Horizontal'},{id:'column',label:'Vertical'},{id:'row-reverse',label:'Horizontal inversa'},{id:'column-reverse',label:'Vertical inversa'}
     ]},
     'flex-wrap','grid-template-columns','grid-template-rows','justify-content','align-items',
     'align-content','gap','column-gap','row-gap','margin','padding'
    ]},
    {name:'Tipografía',open:true,properties:[
     {type:'select',label:'Tipo de letra',property:'font-family',default:'Inter, sans-serif',options:[
      {id:'Inter, sans-serif',label:'Inter (Volcán Vivo)'},{id:'Fraunces, Georgia, serif',label:'Fraunces (títulos)'},{id:'Viva, Georgia, serif',label:'Viva'},
      ...vvFuentesExtra.map(([id,label])=>({id,label})),
      {id:'Arial, sans-serif',label:'Arial'},{id:'Georgia, serif',label:'Georgia'},
      {id:'Verdana, sans-serif',label:'Verdana'},{id:'"Trebuchet MS", sans-serif',label:'Trebuchet'},
      {id:'"Times New Roman", serif',label:'Times New Roman'},{id:'"Courier New", monospace',label:'Courier New'},
      {id:'Impact, sans-serif',label:'Impact'},{id:'system-ui, sans-serif',label:'Sistema'}
     ]},
     {type:'number',label:'Tamaño de letra',property:'font-size',units:['px','rem','em','vw'],min:8},
     'font-weight','font-style','text-decoration','line-height','letter-spacing','text-align','text-transform'
    ]},
    {name:'Colores y fondos',open:false,properties:[
     'color','background-color','background-image','background-size','background-position',
     'background-repeat','background','opacity'
    ]},
    {name:'Bordes y sombras',open:false,properties:[
     'border-width','border-style','border-color','border-radius','box-shadow'
    ]},
    {name:'Imágenes y medios',open:false,properties:[
     {type:'select',label:'Ajuste de imagen',property:'object-fit',default:'contain',options:[
      {id:'contain',label:'Completa sin recortar (stickers y PNG)'},{id:'cover',label:'Recortar para llenar (fotos)'},{id:'fill',label:'Estirar para llenar'}
     ]},
     'object-position','filter','mix-blend-mode','overflow'
    ]},
    {name:'Efectos',open:false,properties:['opacity','filter','backdrop-filter','box-shadow','text-shadow','border-radius','transform','transition','animation']},
    {name:'Posición y capas',open:false,properties:[
     {type:'select',label:'Forma de colocar',property:'position',default:'static',options:[
      {id:'static',label:'En el flujo de la página'},{id:'relative',label:'Desplazable'},{id:'absolute',label:'Libre'}
     ]},
     'top','right','bottom','left','z-index','transform','transition','cursor'
    ]}
   ]},
   layerManager:{appendTo:'#vv-gjs-layers'},
   traitManager:{appendTo:'#vv-gjs-traits'},
   deviceManager:{devices:[
    {name:'Computadora',width:''},
    {name:'Tableta',width:'768px'},
    {name:'Celular',width:'390px'}
   ]},
   assetManager:{upload:false,assets:[]}
  });
  vvVisualEditor=ed;
  ed.on('run:core:component-delete:before',opts=>{if(!alcanceWeb&&!confirm('¿Borrar el elemento seleccionado del borrador?'))opts.abort=true})
  let vvRestoring=false;
  let vvCloudPage=null,vvCloudDirty=false,vvCloudChannel=null;
  // Protección contra pérdida de cambios cuando dos personas editan la misma página.
  // Cada guardado indica la hora de la versión sobre la que se trabajó (actualizado).
  // Si otra persona guardó después, no se sobrescribe: se respaldan ambas versiones y se pregunta.
  let vvConflict=null,vvLastAutoBackup={};
  // Contenido que coincide con la nube. GrapesJS avisa de «cambios» también al cargar una versión recibida;
  // comparar evita guardar de vuelta lo que llegó de la otra persona (eso generaba un ciclo de guardados).
  let vvSyncedJson='';
  const markSynced=()=>{vvSyncedJson=JSON.stringify(ed.getProjectData())};
  const hasRealChanges=()=>JSON.stringify(ed.getProjectData())!==vvSyncedJson;
  // Presencia: cada persona anuncia en qué página está, para repartirse el trabajo sin cruzar cambios.
  // Es un aviso, no un bloqueo: una pestaña olvidada abierta no debe impedir que la otra persona trabaje.
  const vvMyName=vvAccesoPersona?.nombre||(cloudUser.user_metadata&&(cloudUser.user_metadata.nombre||cloudUser.user_metadata.full_name))||String(cloudUser.email||'Otra persona').split('@')[0];
  let vvPresence={},vvPresenceReady=false;
  const presenceBar=document.createElement('div');presenceBar.className='vv-visual-presence';presenceBar.setAttribute('role','status');presenceBar.hidden=true;
  // Los avisos comparten una sola fila de la cuadrícula del editor para no descomponer el acomodo.
  const notices=document.createElement('div');notices.className='vv-visual-notices';warning.replaceWith(notices);notices.append(warning,presenceBar);
  const presenceChannel=cloudClient.channel('vv-editor-presencia',{config:{presence:{key:cloudUser.id}}});
  window.__vvEditorPresenceChannel=presenceChannel;
  const trackPresence=()=>{if(!vvPresenceReady)return;Promise.resolve(presenceChannel.track({nombre:vvMyName,pagina:vvCloudPage?.id||null})).catch(()=>{})};
  const renderPresence=()=>{
   const state=presenceChannel.presenceState?.()||{};vvPresence={};
   for(const [key,metas] of Object.entries(state)){
    if(key===cloudUser.id)continue;
    const meta=metas[metas.length-1];if(!meta?.pagina)continue;
    const names=vvPresence[meta.pagina]||(vvPresence[meta.pagina]=[]);
    if(!names.includes(meta.nombre))names.push(meta.nombre);
   }
   const here=vvCloudPage?vvPresence[vvCloudPage.id]||[]:[];
   presenceBar.hidden=!here.length;
   presenceBar.textContent=here.length?here.join(' y ')+(here.length>1?' también están':' también está')+' en esta página. Para no cruzar cambios, pueden repartirse páginas distintas. Si las dos guardan aquí, el editor les pedirá elegir y conservará ambas versiones.':'';
   renderPageSelect();
   // Si la otra persona abrió una página creada después de cargar la lista, se actualiza la lista.
   if(Object.keys(vvPresence).some(id=>!vvCloudPages.some(page=>page.id===id)))refreshCloudPages().catch(()=>{});
  };
  presenceChannel.on('presence',{event:'sync'},renderPresence).subscribe(status=>{if(status==='SUBSCRIBED'){vvPresenceReady=true;trackPresence()}});
  const vvAutoBackupMs=10*60*1000;
  const conflictBar=document.createElement('div');conflictBar.className='vv-visual-conflict';warning.after(conflictBar);conflictBar.hidden=true;conflictBar.setAttribute('role','alert');
  const conflictText=add(conflictBar,'p','');
  const conflictActions=add(conflictBar,'div','','vv-visual-conflict-actions');
  const hideConflict=()=>{vvConflict=null;conflictBar.hidden=true};
  const saveVersion=async(pageId,datos,nota)=>{
   if(alcanceWeb)return; // 01300 registra cada cambio en la misma transacción.
   for(let intento=0;intento<3;intento++){
    const {data:last,error:lastError}=await cloudClient.from('vv_diseno_versiones').select('numero').eq('pagina',pageId).order('numero',{ascending:false}).limit(1).maybeSingle();
    if(lastError)throw lastError;
    const {error}=await cloudClient.from('vv_diseno_versiones').insert({pagina:pageId,numero:(last?.numero||0)+1,datos,nota});
    if(!error)return;
    if(error.code!=='23505')throw error;
   }
   throw Error('No se pudo crear la copia de respaldo. Intenta guardar de nuevo.');
  };

  // Permitir seleccionar, mover y redimensionar los elementos como objetos de diseño.
  const vvResizable=c=>c.is?.('image')?{ratioDefault:true}:true;
  ed.getWrapper().onAll(component=>{
   if(component!==ed.getWrapper())component.set('resizable',vvResizable(component));
  });
  ed.on('component:add',component=>component.set('resizable',vvResizable(component)));
  // Conservar el tamaño elegido: ancho explícito en px y alto automático, para que no se encoja al guardar/recargar.
  ed.on('component:resize component:drag:end',ev=>{
   const c=ev?.target||ev;if(!c?.is?.('image'))return;
   const el=c.getEl?.();if(!el?.offsetWidth)return;
   c.addStyle({width:el.offsetWidth+'px',height:'auto','max-width':'100%','object-fit':(c.getStyle()||{})['object-fit']||'contain'});
  });

  // Barra rápida de formato para no depender únicamente del panel de la derecha.
  const textTools=add(toolbar,'div','','vv-text-tools');
  add(textTools,'strong','Formato de texto','vv-text-tools-title');
  const editTools=add(toolbar,'div','','vv-toolbar-group vv-toolbar-edit');
  add(editTools,'span','Edición','vv-toolbar-group-label');
  const fileTools=add(toolbar,'div','','vv-toolbar-group vv-toolbar-file');
  add(fileTools,'span','Acciones','vv-toolbar-group-label');
  const selectedStyle=styles=>{
   const selected=ed.getSelected();
   if(!selected){status.textContent='Primero selecciona un texto o una forma en la página.';return}
   // addStyle suma estos valores a los que ya tiene el elemento, sin borrar los demás.
   selected.addStyle(styles);
  };
  const fontPicker=document.createElement('select');
  fontPicker.title='Tipo de letra';
  [
   ['Inter, sans-serif','Inter (Volcán Vivo)'],['Fraunces, Georgia, serif','Fraunces (títulos)'],['Viva, Georgia, serif','Viva'],...vvFuentesExtra,['Arial, sans-serif','Arial'],['Georgia, serif','Georgia'],['Verdana, sans-serif','Verdana'],
   ['"Trebuchet MS", sans-serif','Trebuchet'],['"Times New Roman", serif','Times New Roman'],
   ['"Courier New", monospace','Courier New'],['Impact, sans-serif','Impact'],['system-ui, sans-serif','Sistema']
  ].forEach(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;fontPicker.append(option)});
  fontPicker.onchange=()=>selectedStyle({'font-family':fontPicker.value});
  textTools.append(fontPicker);
  const sizePicker=document.createElement('select');
  sizePicker.title='Tamaño de letra';
  [12,14,16,18,20,24,28,32,40,48,56,64,72,88].forEach(size=>{const option=document.createElement('option');option.value=size+'px';option.textContent=size+' px';if(size===18)option.selected=true;sizePicker.append(option)});
  sizePicker.onchange=()=>selectedStyle({'font-size':sizePicker.value});
  textTools.append(sizePicker);
  const textColor=document.createElement('input');
  textColor.type='color';textColor.value='#183f37';textColor.title='Color de texto';
  textColor.oninput=()=>selectedStyle({color:textColor.value});
  textTools.append(textColor);
  button(textTools,'Negrita',()=>selectedStyle({'font-weight':'800'}),'soft');
  button(textTools,'Cursiva',()=>selectedStyle({'font-style':'italic'}),'soft');
  button(textTools,'Subrayado',()=>selectedStyle({'text-decoration':'underline'}),'soft');
  button(textTools,'Izquierda',()=>selectedStyle({'text-align':'left'}),'soft');
  button(textTools,'Centro',()=>selectedStyle({'text-align':'center'}),'soft');
  button(textTools,'Derecha',()=>selectedStyle({'text-align':'right'}),'soft');
  button(textTools,'Justificar',()=>selectedStyle({'text-align':'justify'}),'soft');
  [...textTools.querySelectorAll('button')].forEach((control,index)=>{
   const symbols=['B','I','U','≡','☷','≡','▤'];
   const labels=['Negrita','Cursiva','Subrayado','Alinear a la izquierda','Centrar texto','Alinear a la derecha','Justificar texto'];
   control.textContent=symbols[index]||control.textContent;
   control.title=labels[index]||'Formato de texto';
   control.setAttribute('aria-label',control.title);
   control.classList.add('vv-format-icon');
  });
  let freeDrag=false;
  button(editTools,'Mover libremente',()=>{
   const selected=ed.getSelected();
   if(!selected&&!freeDrag){status.textContent='Selecciona primero el elemento que quieres mover.';return}
   freeDrag=!freeDrag;
   ed.setDragMode(freeDrag?'absolute':'');
   status.textContent=freeDrag?'Movimiento libre activado para el elemento seleccionado.':'Movimiento libre desactivado.';
  },'soft');
  // Girar: usa la propiedad rotate, aparte de la posición, así no choca con ✥ Mover.
  const vvGirar=grados=>{
   const c=ed.getSelected();if(!c){status.textContent='Selecciona primero el elemento que quieres girar.';return}
   const actual=parseFloat(String(c.getStyle().rotate||'0'))||0;
   let nuevo=Math.round(actual+grados);if(nuevo>180)nuevo-=360;if(nuevo<-180)nuevo+=360;
   const st={...c.getStyle()};if(nuevo)st.rotate=nuevo+'deg';else delete st.rotate;c.setStyle(st);
   status.textContent=nuevo?'Girado '+nuevo+'°. Para ajustarlo fino usa «Girar» en Estilo → Tamaño.':'Sin giro.';
  };
  const girarIzq=button(editTools,'↺ Girar',()=>vvGirar(-15),'soft');girarIzq.title='Girar a la izquierda 15°';girarIzq.setAttribute('aria-label',girarIzq.title);
  const girarDer=button(editTools,'↻ Girar',()=>vvGirar(15),'soft');girarDer.title='Girar a la derecha 15°';girarDer.setAttribute('aria-label',girarDer.title);
  // Solo se cambia lo que se acaba de soltar con ✥ Mover; nunca se toca una página al abrirla.
  const VV_BLOQUES=/^(div|section|article|aside|figure|header|footer|main|nav|ul|ol|li|form)$/i;
  const vvAnclaPara=(c,el)=>{
   const doc=el.ownerDocument,r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
   const debajo=doc.elementsFromPoint(cx,cy).find(n=>n!==el&&!el.contains(n)&&doc.body.contains(n)&&!n.closest('#vv-encabezado-sitio,#vv-pie-sitio'));
   const wrapperEl=ed.getWrapper().getEl();
   for(let n=debajo;n&&n!==wrapperEl&&n!==doc.body;n=n.parentElement){
    if(!VV_BLOQUES.test(n.tagName))continue;
    const comp=ed.getWrapper().find('*').find(x=>x.getEl()===n);if(!comp||['text','link','image','textnode'].includes(comp.get('type')))continue;
    const nr=n.getBoundingClientRect();if(nr.width>=r.width*2&&nr.height>=r.height*1.2)return comp;
   }
   return null;
  };
  ed.on('component:drag:end',ev=>{setTimeout(()=>{try{
   if(!freeDrag)return;
   const c=ev?.target||ev,el=c?.getEl?.();if(!el||el.nodeType!==1)return;
   if(el.ownerDocument.defaultView.getComputedStyle(el).position!=='absolute'||el.closest('.printArt'))return;
   const ancla=vvAnclaPara(c,el);if(!ancla)return;
   const r=el.getBoundingClientRect(),ar=ancla.getEl().getBoundingClientRect();if(!ar.width||!ar.height)return;
   const top=(r.top-ar.top)/ar.height*100,left=(r.left-ar.left)/ar.width*100;
   if(c.parent()!==ancla){c.remove({temporary:true});ancla.append(c)}
   c.addAttributes({'data-vv-ancla':''});
   c.addStyle({position:'absolute',top:top.toFixed(2)+'%',left:left.toFixed(2)+'%',right:'auto',bottom:'auto',transform:'none','z-index':(c.getStyle()||{})['z-index']||'2'});
   ed.select(c);
  }catch{}},0)});
  const units=add(right,'details','','unidades29')
  add(units,'summary','¿Qué significan las medidas?')
  add(units,'p','px mide píxeles. % toma una parte del espacio disponible. 1 vw y 1 vh equivalen al 1 % del ancho y alto de la ventana. rem usa el tamaño de letra base de la página y em el del elemento. deg indica grados de giro.')
  const dic29={'Min width':'Ancho mínimo','Max width':'Ancho máximo','Min height':'Alto mínimo','Max height':'Alto máximo','Aspect ratio':'Proporción','Font weight':'Grosor de letra','Font style':'Estilo de letra','Text decoration':'Decoración','Line height':'Interlineado','Letter spacing':'Espaciado entre letras','Text align':'Alineación','Text transform':'Mayúsculas y minúsculas','Background color':'Color de fondo','Background image':'Imagen de fondo','Background size':'Tamaño del fondo','Background position':'Posición del fondo','Background repeat':'Repetición del fondo','Background':'Fondo','Opacity':'Opacidad','Border width':'Grosor del borde','Border style':'Estilo del borde','Border color':'Color del borde','Border radius':'Esquinas','Box shadow':'Sombra','Object fit':'Ajuste de imagen','Object position':'Posición de imagen','Padding':'Espacio interior','Margin':'Margen','Gap':'Separación','Position':'Posición','Top':'Arriba','Bottom':'Abajo','Right':'Derecha','Left':'Izquierda','Text':'Texto','Link':'Enlace','Image':'Imagen','Wrapper':'Página','Body':'Página','Box':'Caja','Heading':'Título','Section':'Sección','Bold':'Negrita','Italic':'Cursiva','Underline':'Subrayar','Strikethrough':'Tachar','Insert link':'Insertar enlace','Wrap for style':'Agrupar para dar estilo','Select Parent':'Seleccionar contenedor','Move':'Mover','Delete':'Borrar','Clone':'Duplicar','None':'Ninguno','Default':'Predeterminado','Solid':'Continuo','Dashed':'Guiones','Dotted':'Puntos','Center':'Centro','Normal':'Normal','Justify':'Justificar','Uppercase':'Mayúsculas','Lowercase':'Minúsculas','Capitalize':'Inicial mayúscula','Float':'Flotación','Overflow':'Desbordamiento','Direction':'Dirección','Display':'Distribución','Flex wrap':'Ajustar filas','Justify content':'Distribuir contenido','Align items':'Alinear elementos','Align content':'Alinear contenido'}
  const traducir29=n=>{
   if(n.nodeType===3){
    const t=n.data.trim();if(Object.hasOwn(dic29,t)&&dic29[t]!==t)n.data=n.data.replace(t,dic29[t])
   }else if(n.nodeType===1){
    for(const k of ['title','aria-label','data-tooltip']){const x=n.getAttribute(k);if(x&&Object.hasOwn(dic29,x)&&dic29[x]!==x)n.setAttribute(k,dic29[x])}
    for(const c of n.childNodes)traducir29(c)
   }
  }
  const obs29=new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList'){for(const n of m.addedNodes)traducir29(n)}else traducir29(m.target)}})
  for(const el of [right,canvas]){traducir29(el);obs29.observe(el,{childList:true,subtree:true,attributes:true,attributeFilter:['title','aria-label','data-tooltip']})}
  ed.on('destroy',()=>obs29.disconnect())
  const medir29=()=>{
   const x=ed.getSelected()?.getEl?.()
   if(!x?.ownerDocument?.defaultView)return
   const s=x.ownerDocument.defaultView.getComputedStyle(x)
   for(const [p,v,t] of [[fontPicker,s.fontFamily,s.fontFamily.split(',')[0].replaceAll('"','')],[sizePicker,s.fontSize,parseFloat(parseFloat(s.fontSize).toFixed(2))+' px']]){
    p.querySelector('[data-real]')?.remove()
    if(![...p.options].some(o=>o.value===v)){const o=new Option(t,v);o.dataset.real='1';p.prepend(o)}p.value=v
   }
   const rgb=s.color.match(/\d+/g);if(rgb)textColor.value='#'+rgb.slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join('')
  }
  ed.on('component:selected component:styleUpdate device:select',()=>requestAnimationFrame(medir29))
  let lastDrag29=0
  ed.on('block:drag:stop',(_,b)=>{lastDrag29=Date.now()})
  const pieces29=document.getElementById('vv-gjs-blocks')
  const clickable29=()=>pieces29.querySelectorAll('.gjs-block').forEach(n=>{n.tabIndex=0;n.setAttribute('role','button');n.removeAttribute('title')})
  const ob29=new MutationObserver(clickable29);ob29.observe(pieces29,{childList:true,subtree:true});clickable29();ed.on('destroy',()=>ob29.disconnect())
  const insertar29=e=>{
   const n=e.target.closest('.gjs-block');if(!n||e.type==='keydown'&&!['Enter',' '].includes(e.key))return
   if(e.type==='click'&&Date.now()-lastDrag29<300)return
   e.preventDefault();e.stopPropagation()
   if(!vvCloudPage||changing29||publishing29)return
   const block=ed.BlockManager.getAll().find(b=>b.view?.el===n||b.get('label')===n.querySelector('.gjs-block-label')?.textContent.trim())
   if(!block)return
   // Con una pregunta elegida, los textos y las imágenes van dentro de su respuesta y no al final de la página.
   const categoria=block.get('category'),enPregunta=faqDe(ed.getSelected());
   if(enPregunta&&(['Texto','Multimedia'].includes(categoria?.get?.('label')||categoria?.id||categoria))&&!/<section/.test(block.get('content'))){
    const nuevo=faqMeter(enPregunta,ed.getWrapper().append(block.get('content'))[0]);
    ed.select(nuevo);nuevo.getEl()?.scrollIntoView({block:'center'});status.textContent='Se añadió «'+block.get('label')+'» dentro de la respuesta.';return
   }
   const c=(ed.getWrapper().find('main')[0]||ed.getWrapper()).append(block.get('content'))[0]
   if(c){ed.select(c);c.getEl()?.scrollIntoView({block:'center'});status.textContent='Se añadió «'+block.get('label')+'» al final del contenido.'}
  }
  // ── Preguntas frecuentes ──
  // En el lienzo GrapesJS detiene el clic de <summary>, así que aquí se abre y se cierra cada pregunta.
  // Abrir es solo de la vista: no se guarda, y en el sitio las preguntas empiezan cerradas.
  const FAQ_RESPUESTA='Escribe aquí la respuesta.',FAQ_PREGUNTA='Escribe aquí la pregunta';
  const faqTag=c=>String(c?.get?.('tagName')||'').toLowerCase();
  const faqDe=c=>{for(;c;c=c.parent?.())if(faqTag(c)==='details')return c;return null};
  const faqEsGrupo=c=>!!c?.getClasses?.().includes('vvb-preguntas');
  const faqGrupoDe=c=>{
   const q=faqDe(c);if(q)return q.parent();
   for(let x=c;x;x=x.parent?.())if(faqEsGrupo(x))return x;
   return c&&faqTag(c)==='section'?c.find('.vvb-preguntas')[0]||null:null;
  };
  const faqLista=g=>g?g.components().models.filter(c=>faqTag(c)==='details'):[];
  const faqTitulo=q=>q.components().models.find(c=>faqTag(c)==='summary');
  const faqTexto=c=>{
   if(!c)return '';if(c.get('type')==='textnode')return String(c.get('content')||'').replace(/\s+/g,' ').trim();
   const t=document.createElement('template');t.innerHTML=c.getInnerHTML().replace(/<br\s*\/?>|<\/(div|p|li)>/gi,' ');
   return t.content.textContent.replace(/\s+/g,' ').trim();
  };
  // Párrafos y títulos de la respuesta. Imágenes, listas y otras piezas no se tocan desde el campo.
  const faqParrafos=q=>q.components().models.filter(c=>faqTag(c)!=='summary'&&(c.get('type')==='text'||c.get('type')==='textnode'&&faqTexto(c)));
  const faqPoner=(c,texto)=>c.get('type')==='textnode'?c.set('content',texto):c.components([{type:'textnode',content:texto}]);
  const faqLeer=q=>{const l=faqParrafos(q).map(faqTexto);return l.length===1&&l[0]===FAQ_RESPUESTA?'':l.join('\n')};
  const faqEscribir=(q,valor)=>{
   if(faqLeer(q)===valor)return;
   const nuevas=valor.split(/\n+/).map(x=>x.trim()).filter(Boolean),comps=faqParrafos(q),antes=comps.map(faqTexto);
   // Solo cambia los párrafos distintos, para conservar negritas y enlaces de los demás.
   let a=0;while(a<antes.length&&a<nuevas.length&&antes[a]===nuevas[a])a++;
   let z=0;while(z<antes.length-a&&z<nuevas.length-a&&antes[antes.length-1-z]===nuevas[nuevas.length-1-z])z++;
   const viejos=comps.slice(a,comps.length-z),textos=nuevas.slice(a,nuevas.length-z);
   let ultimo=viejos[0]||comps[a-1]||null;
   textos.forEach((t,i)=>{
    if(viejos[i]){faqPoner(viejos[i],t);ultimo=viejos[i];return}
    const at=ultimo?ultimo.index()+1:(faqTitulo(q)?.index()??-1)+1;
    ultimo=q.components().add({tagName:'p',type:'text',components:[{type:'textnode',content:t}]},{at});
   });
   viejos.slice(textos.length).forEach((c,i)=>{if(!nuevas.length&&i===0)faqPoner(c,'');else c.remove()});
  };
  const faqAbiertas=new Set();let faqListoT=0;
  const faqEnMas=(s,e)=>e.detail===0||e.clientX>s.getBoundingClientRect().right-52;
  const faqMostrar=(q,abierta)=>{
   if(abierta)faqAbiertas.add(q);else faqAbiertas.delete(q);
   const el=q.getEl?.();if(el&&el.open!==abierta)el.open=abierta;
   requestAnimationFrame(()=>{if(token===vvVisualToken)ed.refresh()});
  };
  const faqReabrir=()=>{for(const q of faqAbiertas){const el=q.getEl?.();if(!q.parent?.()||!el){faqAbiertas.delete(q);continue}if(!el.open)el.open=true}};
  const faqLienzo=()=>{
   const doc=ed.Canvas.getDocument();if(!doc?.head||!doc.body)return;
   if(!doc.getElementById('vv-faq-lienzo')){const st=doc.createElement('style');st.id='vv-faq-lienzo';
   st.textContent='details>summary{cursor:pointer}details>p:empty{min-height:1.6em}details>p:empty::before{content:"'+FAQ_RESPUESTA+'";opacity:.6}';doc.head.append(st)}
   // El lienzo se vuelve a crear cuando llega el borrador: los clics se conectan en cada documento, una sola vez.
   if(doc.vvFaqClics)return;doc.vvFaqClics=true;
   doc.addEventListener('click',e=>{
    const s=e.target.closest?.('summary'),d=s?.parentElement;if(d?.tagName!=='DETAILS')return;
    e.preventDefault();if(e.shiftKey||e.ctrlKey||e.metaKey)return;
    const q=ed.getWrapper().find('details').find(c=>c.getEl()===d);if(!q)return;
    const enMas=faqEnMas(s,e),abrir=!enMas&&e.detail>1?true:!d.open;clearTimeout(faqListoT);
    // El signo responde al momento. En el texto se espera a saber si era doble clic para editar: si la pregunta se
    // cerrara con el primer clic, la página se encogería y el segundo clic caería en otra parte.
    if(abrir||enMas)faqMostrar(q,abrir);else faqListoT=setTimeout(()=>{if(token===vvVisualToken&&q.parent())faqMostrar(q,false)},420);
    // Se elige la pregunta completa, no su texto suelto, y el campo Respuesta queda listo.
    setTimeout(()=>{if(token===vvVisualToken&&q.parent())ed.select(q)},0);
    if(abrir&&(enMas||e.detail<2))faqListoT=setTimeout(()=>{if(token===vvVisualToken&&faqActual===q)faqPreparar(!matchMedia('(pointer:coarse)').matches)},enMas?60:420);
   },true);
   // Un clic con el pulso movido empezaba un arrastre y la pregunta no abría. Para ordenar están Subir y Bajar.
   doc.addEventListener('dragstart',e=>{if(e.target.closest?.('details>summary')||e.target.nodeType===3&&e.target.parentElement?.closest('details>summary')){e.preventDefault();e.stopImmediatePropagation()}},true);
   // Chrome no escribe bien dentro de <summary> (pierde espacios y el cursor): el doble clic abre un campo encima.
   doc.addEventListener('dblclick',e=>{
    const el=e.target.closest?.('summary'),d=el?.parentElement;if(d?.tagName!=='DETAILS'||faqEnMas(el,e))return;clearTimeout(faqListoT);
    const q=ed.getWrapper().find('details').find(c=>c.getEl()===d),s=q&&faqTitulo(q);if(!s)return;
    e.preventDefault();e.stopPropagation();faqMostrar(q,true);
    const r=el.getBoundingClientRect(),cs=doc.defaultView.getComputedStyle(el),t=doc.createElement('textarea'),antes=faqTexto(s);
    t.className='vv-faq-escribir';t.setAttribute('aria-label','Escribir la pregunta');t.value=antes===FAQ_PREGUNTA?'':antes;t.placeholder=FAQ_PREGUNTA;
    t.style.cssText='position:absolute;z-index:9999;box-sizing:border-box;margin:0;padding:4px 6px;border:2px solid #6A4C93;border-radius:10px;background:#fff;color:#26215c;resize:none;overflow:auto;left:'+(r.left+doc.defaultView.scrollX-8)+'px;top:'+(r.top+doc.defaultView.scrollY-6)+'px;width:'+(r.width+16)+'px;height:'+Math.max(r.height+12,48)+'px;font:'+cs.fontWeight+' '+cs.fontSize+'/1.3 '+cs.fontFamily;
    for(const n of ['mousedown','mouseup','click','dblclick','pointerdown','keyup','keypress','input','paste','copy','cut'])t.addEventListener(n,x=>x.stopPropagation());
    let listo=false;const cerrar=guardar=>{
     if(listo)return;listo=true;const v=t.value.replace(/\s+/g,' ').trim();t.remove();
     if(guardar&&v&&v!==antes&&s.parent())faqPoner(s,v);
    };
    t.addEventListener('keydown',x=>{x.stopPropagation();if(x.isComposing)return;if(x.key==='Enter'||x.key==='Escape'){x.preventDefault();cerrar(x.key==='Enter')}});
    t.addEventListener('blur',()=>cerrar(true));doc.body.append(t);t.focus();t.select();
   },true);
  };
  ed.on('load canvas:frame:load canvas:frame:load:body',faqLienzo);faqLienzo();setTimeout(()=>{if(token===vvVisualToken)faqLienzo()},500);
  // Un texto suelto entre preguntas se guarda dentro de la pregunta de arriba.
  const faqMeter=(q,c)=>{
   const p=faqParrafos(q);if(p.length===1&&faqTexto(p[0])===FAQ_RESPUESTA&&c.get('type')==='text')p[0].remove();
   if(c.parent()){c.remove({temporary:true})}
   const r=q.append(c)[0];faqMostrar(q,true);return r;
  };
  const faqSueltos=g=>faqEsGrupo(g)?g.components().models.filter(c=>faqTag(c)!=='details'&&!(c.get('type')==='textnode'&&!faqTexto(c))):[];
  const faqRescatar=c=>{
   const g=c.parent(),i=c.index(),l=faqLista(g),q=l.filter(x=>x.index()<i).pop()||l[0];if(!q)return;
   ed.select(faqMeter(q,c));status.textContent='El elemento quedó dentro de la respuesta de «'+faqTexto(faqTitulo(q))+'».';
  };
  const faqSoltar=c=>setTimeout(()=>{if(token!==vvVisualToken||freeDrag||!c?.parent?.())return;if(faqEsGrupo(c.parent())&&faqTag(c)!=='details')faqRescatar(c)},0);
  ed.on('block:drag:stop',c=>faqSoltar(Array.isArray(c)?c[0]:c));
  ed.on('component:drag:end',ev=>faqSoltar(ev?.target||ev));

  const faqPanel=add(right,'div','','vv-faq-panel');faqPanel.hidden=true;faqPanel.setAttribute('role','group');faqPanel.setAttribute('aria-label','Preguntas frecuentes');
  const faqPreparar=(enfocar=true)=>{
   if(root.classList.contains('vv-sin-paneles')){panelesBtn.click();
    // En pantallas chicas solo se abre el panel de la pregunta, para que la página siga a la vista.
    if(matchMedia('(max-width:980px)').matches)root.classList.add('vv-faq-solo')}
   if(enfocar)faqR.focus({preventScroll:true});right.scrollTop+=faqR.getBoundingClientRect().top-right.getBoundingClientRect().top-90;
   setTimeout(()=>{if(token===vvVisualToken){ed.refresh();faqActual?.getEl()?.scrollIntoView({block:'nearest'})}},60);
  };
  const faqIr=button(actions,'Escribir respuesta',()=>faqPreparar(),'soft');faqIr.classList.add('vv-faq-ir');faqIr.style.visibility='hidden';
  panelesBtn.addEventListener('click',()=>root.classList.remove('vv-faq-solo'));
  add(faqPanel,'h4','Preguntas frecuentes');
  const faqNav=add(faqPanel,'div','','vv-faq-lista');faqNav.setAttribute('role','group');faqNav.setAttribute('aria-label','Elegir pregunta');
  const faqCampos=add(faqPanel,'div','','vv-faq-campos');
  const faqCampo=(texto,filas)=>{const l=add(faqCampos,'label',texto),t=add(l,'textarea');t.rows=filas;return t};
  const faqP=faqCampo('Pregunta',2),faqR=faqCampo('Respuesta',5);
  faqP.placeholder=FAQ_PREGUNTA;faqR.placeholder=FAQ_RESPUESTA;
  const faqExtra=add(faqCampos,'p','La respuesta también tiene imágenes, listas u otras piezas. Edítalas en la página.','vv-faq-nota');
  const faqBotones=add(faqCampos,'div','','vv-faq-botones');
  let faqActual=null,faqTimer=0,faqPendiente=null;
  const faqAplicar=()=>{
   clearTimeout(faqTimer);const x=faqPendiente;faqPendiente=null;if(!x||!x.q.parent())return;
   if(x.campo===faqP){const s=faqTitulo(x.q),v=x.valor.replace(/\s+/g,' ').trim();
    if(!s)x.q.components().add({tagName:'summary',type:'text',components:[{type:'textnode',content:v}]},{at:0});
    else if(faqTexto(s)!==v)faqPoner(s,v);
   }else faqEscribir(x.q,x.valor);
  };
  for(const campo of [faqP,faqR]){
   campo.oninput=()=>{if(!faqActual)return;if(faqPendiente&&(faqPendiente.q!==faqActual||faqPendiente.campo!==campo))faqAplicar();
    faqPendiente={q:faqActual,campo,valor:campo.value};clearTimeout(faqTimer);faqTimer=setTimeout(faqAplicar,250)};
   campo.onfocus=()=>{if(faqActual)faqMostrar(faqActual,true)};
   campo.onblur=()=>{faqAplicar();faqPintar()};
  }
  const faqMover=paso=>{
   faqAplicar();const q=faqActual,g=q?.parent(),l=faqLista(g),otra=l[l.indexOf(q)+paso];if(!otra)return;
   const abierta=faqAbiertas.has(q);q.remove({temporary:true});
   const m=g.components().add(q,{at:otra.index()+(paso>0?1:0)});
   ed.select(m);faqMostrar(m,abierta);status.textContent=paso<0?'La pregunta subió un lugar.':'La pregunta bajó un lugar.';
  };
  const faqSubir=button(faqBotones,'Subir',()=>faqMover(-1),'soft'),faqBajar=button(faqBotones,'Bajar',()=>faqMover(1),'soft');
  button(faqBotones,'Quitar pregunta',async()=>{
   faqAplicar();const q=faqActual,g=q?.parent();if(!g)return;
   if(!await vvPreguntarEnPagina('Se quitan la pregunta y su respuesta. Puedes deshacer esta acción.','Sí, quitar','¿Quitar esta pregunta?'))return;
   if(token!==vvVisualToken||q.parent()!==g)return;
   const l=faqLista(g),i=l.indexOf(q);q.remove();ed.select(l[i+1]||l[i-1]||g);status.textContent='Pregunta eliminada. Puedes deshacer esta acción.';
  },'soft');
  button(faqPanel,'Agregar pregunta',()=>{
   faqAplicar();const g=faqGrupoDe(ed.getSelected());if(!g)return;
   const at=faqActual?faqActual.index()+1:g.components().length;
   const q=g.append('<details><summary>'+FAQ_PREGUNTA+'</summary><p>'+FAQ_RESPUESTA+'</p></details>',{at})[0];
   ed.select(q);faqMostrar(q,true);q.getEl()?.scrollIntoView({block:'center'});faqP.focus();faqP.select();
   status.textContent='Pregunta agregada. Escribe la pregunta y su respuesta.';
  },'soft').classList.add('vv-faq-agregar');
  const faqRescate=button(faqPanel,'Meter el texto suelto en su pregunta',()=>{
   faqAplicar();for(const c of faqSueltos(faqGrupoDe(ed.getSelected())))faqRescatar(c);
  },'soft');
  const faqAyuda=add(faqPanel,'details','','vv-faq-ayuda');add(faqAyuda,'summary','Cómo agregar respuestas');
  const faqPasos=add(faqAyuda,'ol');
  for(const t of ['Haz clic en una pregunta de la página o en su signo +. Se abre y el campo Respuesta queda listo. Otro clic la cierra.','Escribe en el campo Respuesta, o haz doble clic en el texto de la respuesta en la página.','Usa Agregar pregunta, Subir, Bajar o Quitar pregunta para ordenar la lista.','Guarda el borrador y revisa la vista previa. En el sitio, las preguntas empiezan cerradas.'])add(faqPasos,'li',t);
  right.querySelector('h3').nextElementSibling.after(faqPanel);
  function faqPintar(){
   if(token!==vvVisualToken)return;
   const sel=ed.getSelected(),g=faqGrupoDe(sel),q=faqDe(sel);
   if(q!==faqActual){faqAplicar();faqActual=q}
   faqPanel.hidden=!g;faqCampos.hidden=!q;faqIr.style.visibility=q?'visible':'hidden';if(!g)return;
   const l=faqLista(g),activo=document.activeElement;
   if(!faqNav.contains(activo)||faqNav.children.length!==l.length){
    faqNav.replaceChildren(...l.map(()=>{const b=document.createElement('button');b.type='button';return b}));
   }
   l.forEach((x,i)=>{const b=faqNav.children[i];b.textContent=(i+1)+'. '+(faqTexto(faqTitulo(x))||'Pregunta sin texto');b.setAttribute('aria-pressed',String(x===q));b.onclick=()=>{ed.select(x);faqMostrar(x,true);x.getEl()?.scrollIntoView({block:'center'})}});
   faqRescate.hidden=!faqSueltos(g).length;
   if(!q)return;
   if(activo!==faqP){const t=faqTexto(faqTitulo(q));faqP.value=t===FAQ_PREGUNTA?'':t}
   if(activo!==faqR)faqR.value=faqLeer(q);
   const editables=new Set(faqParrafos(q));
   faqExtra.hidden=!q.components().models.some(c=>faqTag(c)!=='summary'&&c.get('type')!=='textnode'&&!editables.has(c));
   const i=l.indexOf(q);faqSubir.disabled=i<=0;faqBajar.disabled=i>=l.length-1;
  }
  let faqCuadro=0;const faqPronto=()=>{cancelAnimationFrame(faqCuadro);faqCuadro=requestAnimationFrame(()=>{if(token!==vvVisualToken)return;faqLienzo();faqReabrir();faqPintar()})};
  ed.on('component:selected component:deselected component:add component:remove component:update rte:disable undo redo',faqPronto);
  ed.on('component:selected',c=>{const q=faqDe(c);if(q&&c!==q&&faqTag(c)!=='summary')faqMostrar(q,true)});
  pieces29.addEventListener('click',insertar29,true);pieces29.addEventListener('keydown',insertar29,true)
  if(matchMedia('(max-width: 980px), (max-height: 620px)').matches&&!root.classList.contains('vv-sin-paneles')){root.classList.add('vv-sin-paneles');panelesBtn.textContent='◨ Ver paneles';panelesBtn.setAttribute('aria-pressed','true')}
  const compact=add(vista,'button','Ocultar herramientas','soft')
  compact.type='button';compact.onclick=()=>{const on=root.classList.toggle('compact29');compact.textContent=on?'Ver herramientas':'Ocultar herramientas';compact.setAttribute('aria-expanded',String(!on))}
  function menu29(doc){
   if(!doc?.head||doc.getElementById('vv-mobile29'))return
   const style=doc.createElement('style');style.id='vv-mobile29'
   style.textContent='.menu29{display:none!important}@media(max-width:620px){header:has(.menu29){flex-wrap:wrap!important;height:auto!important}header .menu29{display:inline-flex!important;padding:10px 16px;border-radius:24px;background:#31295d;color:white;font:bold 16px sans-serif}header:has(.menu29) nav{display:none!important}header:has(.menu29[aria-expanded=true]) nav{display:flex!important;width:100%!important;flex-direction:column!important}}'
   doc.head.append(style)
   const actualizar=()=>{for(const nav of doc.querySelectorAll('header nav')){
    const h=nav.closest('header');if(h.querySelector('.menu29,button[aria-controls]'))continue
    const b=doc.createElement('button');b.type='button';b.contentEditable='false';b.className='menu29';b.textContent='☰ Menú';b.setAttribute('aria-expanded','false')
    b.onclick=e=>{e.preventDefault();e.stopPropagation();b.setAttribute('aria-expanded',String(b.getAttribute('aria-expanded')!=='true'))}
    nav.before(b)
   }}
   actualizar();new MutationObserver(actualizar).observe(doc.body,{childList:true,subtree:true})
  }
  const resumen29=(old,html,css)=>{
   if(!old)return 'No hay una versión publicada disponible para comparar.'
   const datos=v=>{const t=document.createElement('template');t.innerHTML=v;return [t.content.textContent.trim().replace(/\\s+/g,' '),...['h1,h2,h3','img','a'].map(k=>t.content.querySelectorAll(k).length)]}
   const a=datos(old.html),b=datos(html)
   return [a[0]===b[0]?'Texto sin cambios':'Texto modificado',...['Títulos','Imágenes','Enlaces'].map((x,i)=>x+' '+a[i+1]+' → '+b[i+1]),old.css===css?'Estilos sin cambios':'Estilos modificados'].join(' · ')
  }
  const giro29=()=>{
   const h=[...ed.Canvas.getDocument().querySelectorAll('h1,h2')].find(x=>/somos volcán vivo/i.test(x.textContent))
   for(let n=h;n;n=n.parentElement){const s=n.ownerDocument.defaultView.getComputedStyle(n)
    if(s.rotate&&s.rotate!=='none'&&parseFloat(s.rotate)||s.transform!=='none'&&Math.abs(new DOMMatrix(s.transform).b)>.001)return 'El título «Somos Volcán Vivo» se ve girado. Confirma con el equipo si es intencional antes de publicar.\n'}
   return ''
  }







  const blocks=[
   ['vv-site-header','Cabecera del sitio','Identidad y marca','<header class="vv-page-header"><div class="vv-site-brand"><div class="vv-logo-placeholder">AÑADIR LOGO</div><strong>VOLCÁN VIVO</strong></div><nav class="vv-site-nav"><a href="#">Inicio</a><a href="#">Proyectos</a><a href="#">Participa</a></nav></header>'],
   ['vv-logo','Logotipo oscuro','Identidad y marca','<img src="assets/logo-volcan-vivo-oscuro.svg" alt="Volcán Vivo" style="display:block;width:180px;height:auto;object-fit:contain">'],
   ['vv-logo-light','Logotipo claro','Identidad y marca','<img src="assets/logo-volcan-vivo-claro.svg" alt="Volcán Vivo" style="display:block;width:180px;height:auto;object-fit:contain">'],
   ['vv-title-main','Título grande','Texto','<h1 style="font-size:56px;line-height:1.05;font-weight:800">Escribe un título principal</h1>'],
   ['vv-title-medium','Título mediano','Texto','<h2 style="font-size:38px;line-height:1.1;font-weight:750">Escribe un título</h2>'],
   ['vv-subtitle','Subtítulo','Texto','<h3 style="font-size:26px;line-height:1.25;font-weight:650">Escribe un subtítulo</h3>'],
   ['vv-paragraph','Párrafo','Texto','<p style="font-size:18px;line-height:1.6">Escribe aquí tu texto. Haz doble clic para editar las palabras directamente.</p>'],
   ['vv-small-text','Texto pequeño','Texto','<p style="font-size:14px;line-height:1.5">Texto breve, descripción o nota.</p>'],
   ['vv-quote','Cita destacada','Texto','<blockquote style="font-size:24px;line-height:1.4;font-family:Fraunces,Georgia,serif;border-left:5px solid #d59d3b;padding:12px 22px;margin:18px 0">“Escribe aquí una frase importante.”</blockquote>'],
   ['vv-list','Lista','Texto','<ul style="font-size:18px;line-height:1.8"><li>Primer punto</li><li>Segundo punto</li><li>Tercer punto</li></ul>'],
   ['vv-label','Etiqueta','Texto','<span style="display:inline-block;padding:7px 13px;border-radius:999px;background:#d7e8bc;font-size:13px;font-weight:800;letter-spacing:.08em">ETIQUETA</span>'],
   ['vv-text-box','Caja de texto','Texto','<div style="width:100%;min-height:90px;padding:18px"><p style="font-size:20px">Escribe aquí. Puedes cambiar la fuente, el tamaño y el color.</p></div>'],
   ['vv-rect','Rectángulo','Formas','<div style="width:220px;height:130px;background:#d7c7f2;border:2px solid #183f37"></div>'],
   ['vv-rounded','Rectángulo redondeado','Formas','<div style="width:220px;height:130px;border-radius:28px;background:#ffdc82;border:2px solid #183f37"></div>'],
   ['vv-circle','Círculo','Formas','<div style="width:150px;height:150px;border-radius:50%;background:#a8c77d;border:2px solid #183f37"></div>'],
   ['vv-ellipse','Óvalo','Formas','<div style="width:230px;height:125px;border-radius:50%;background:#f5b7a8;border:2px solid #183f37"></div>'],
   ['vv-triangle','Triángulo','Formas','<div style="width:170px;height:150px;background:#ffbd58;clip-path:polygon(50% 0,0 100%,100% 100%)"></div>'],
   ['vv-star','Estrella','Formas','<div style="width:160px;height:160px;background:#e6a94c;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 94%,50% 72%,21% 94%,32% 57%,2% 35%,39% 35%)"></div>'],
   ['vv-arrow','Flecha','Formas','<div style="font-size:100px;line-height:1;color:#183f37">➜</div>'],
   ['vv-line','Línea horizontal','Formas','<hr style="width:100%;border:0;border-top:3px solid #183f37;margin:16px 0">'],
   ['vv-vline','Línea vertical','Formas','<div style="height:180px;width:0;border-left:3px solid #183f37"></div>'],
   ['vv-section','Sección de página','Secciones','<section class="vv-section"><div class="vv-container"><h2>Una nueva sección</h2><p>Agrega y organiza aquí el contenido.</p></div></section>'],
   ['vv-container','Contenedor centrado','Secciones','<div class="vv-container" style="max-width:1100px;margin:0 auto;padding:24px"><h2>Contenido centrado</h2><p>Organiza aquí elementos relacionados.</p></div>'],
   ['vv-columns','Dos columnas','Secciones','<div class="vv-columns"><div class="vv-box"><h2>Columna izquierda</h2><p>Agrega contenido.</p></div><div class="vv-box"><h2>Columna derecha</h2><p>Agrega contenido.</p></div></div>'],
   ['vv-spacer','Espacio en blanco','Secciones','<div style="height:48px;width:100%" aria-hidden="true"></div>'],
   ['vv-card','Tarjeta','Componentes','<div class="vv-card"><h3>Título de tarjeta</h3><p>Descripción breve.</p><a class="pill" href="#">Conocer más →</a></div>'],
   ['vv-button','Botón o enlace','Componentes','<a class="pill" href="#">Escribe aquí →</a>'],
   ['vv-banner','Franja de color','Componentes','<section style="padding:36px 24px;background:#d7c7f2;text-align:center"><h2>Mensaje destacado</h2><p>Escribe una invitación o anuncio.</p></section>'],
   ['vv-footer','Pie de página','Componentes','<footer style="padding:32px;background:#183f37;color:#fff"><strong>VOLCÁN VIVO</strong><p>Información de contacto y enlaces.</p></footer>'],
   ['vv-image','Imagen','Multimedia','<img src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22800%22 height=%22450%22 viewBox=%220 0 800 450%22%3E%3Crect width=%22800%22 height=%22450%22 fill=%22%23d7c7f2%22/%3E%3Ctext x=%22400%22 y=%22230%22 text-anchor=%22middle%22 font-size=%2230%22 fill=%22%23183f37%22%3EReemplaza esta imagen%3C/text%3E%3C/svg%3E" alt="Descripción de la imagen" style="width:100%;max-width:100%">'],
   ['vv-gallery','Galería de imágenes','Multimedia','<div class="vv-gallery"><img src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect width=%22400%22 height=%22300%22 fill=%22%23d7c7f2%22/%3E%3C/svg%3E" alt="Imagen 1"><img src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect width=%22400%22 height=%22300%22 fill=%22%23d7e8bc%22/%3E%3C/svg%3E" alt="Imagen 2"><img src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22%3E%3Crect width=%22400%22 height=%22300%22 fill=%22%23ffdc82%22/%3E%3C/svg%3E" alt="Imagen 3">']
  ];
  // Recursos de muestra reutilizables y componentes de la siguiente etapa.
  const starterAssets=[
   {src:'assets/ec73bc034e6ae1d6.webp',name:'Sticker comunidad 1',category:'Stickers'},
   {src:'assets/e63ffe818b48d04b.webp',name:'Sticker comunidad 2',category:'Stickers'},
   {src:'assets/d8578338b7b077d4.webp',name:'Sticker territorio',category:'Stickers'},
   {src:'assets/logo-volcan-vivo-oscuro.svg',name:'Logotipo oscuro · fondo claro',category:'Logotipos'},
   {src:'assets/logo-volcan-vivo-claro.svg',name:'Logotipo claro · fondo oscuro',category:'Logotipos'}
  ];
  starterAssets.forEach(asset=>{if(!ed.AssetManager.getAll().some(existing=>existing.get('name')===asset.name))ed.AssetManager.add(asset)});
  blocks.push(
   ['vv-navigation','Barra de navegación','Encabezado y menú','<header class="vv-editable-nav" style="display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;padding:16px 22px;background:#fffdf5;border-bottom:1px solid #d9dfda"><a href="#" style="display:flex;align-items:center;gap:10px;text-decoration:none;color:#193d35;font-weight:800"><img src="assets/logo-volcan-vivo-oscuro.svg" alt="Volcán Vivo" style="width:42px;height:46px;object-fit:contain"><span>Volcán Vivo</span></a><nav aria-label="Menú principal" style="display:flex;align-items:center;gap:10px 20px;flex-wrap:wrap"><a href="#" style="color:#193d35;text-decoration:none;font-weight:650">Inicio</a><a href="#/proyectos" style="color:#193d35;text-decoration:none;font-weight:650">Proyectos</a><a href="#/cartografia" style="color:#193d35;text-decoration:none;font-weight:650">Cartografía</a><a href="#/saberes" style="color:#193d35;text-decoration:none;font-weight:650">Saberes</a><a href="#/sumate" style="color:#193d35;text-decoration:none;font-weight:650">Participa</a></nav></header>'],
   ['vv-brand-logo','Logotipo Volcán Vivo','Identidad y marca','<img src="assets/logo-volcan-vivo-oscuro.svg" alt="Volcán Vivo" style="display:block;width:150px;height:auto;object-fit:contain">'],
   ['vv-grid-3','Cuadrícula de 3 columnas','Secciones','<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px"><article class="vv-card"><h3>Elemento 1</h3><p>Descripción breve.</p></article><article class="vv-card"><h3>Elemento 2</h3><p>Descripción breve.</p></article><article class="vv-card"><h3>Elemento 3</h3><p>Descripción breve.</p></article></div>'],
   ['vv-divider','Divisor de sección','Secciones','<hr style="width:100%;border:0;border-top:1px solid #b9c3bd;margin:28px 0">'],
   ['vv-video','Video de YouTube','Multimedia','<div class="vv-embed-placeholder" style="width:100%;aspect-ratio:16/9;background:#e8eeea;border:1px solid #b9c3bd;border-radius:16px;display:grid;place-items:center;padding:24px;text-align:center"><div><strong>Video de YouTube</strong><p>Pega el enlace del video en las opciones del elemento.</p><small>La integración se configura antes de publicar.</small></div></div>'],
   ['vv-instagram','Publicación de Instagram','Multimedia','<div class="vv-embed-placeholder" style="width:100%;min-height:260px;background:#f3f4f2;border:1px dashed #82938b;border-radius:16px;display:grid;place-items:center;padding:24px;text-align:center"><div><strong>Publicación de Instagram</strong><p>Añade el enlace de una publicación pública.</p><small>La vista previa necesita conexión y permisos de Instagram.</small></div></div>'],
   ['vv-form','Formulario de contacto','Volcán Vivo','<form style="display:grid;gap:12px;max-width:620px;padding:24px;border:1px solid #b9c3bd;border-radius:16px;background:#fff"><h3>Escríbenos</h3><label>Nombre<input type="text" placeholder="Tu nombre" style="display:block;width:100%;padding:12px;border:1px solid #aab6af;border-radius:8px"></label><label>Correo electrónico<input type="email" placeholder="tu@correo.com" style="display:block;width:100%;padding:12px;border:1px solid #aab6af;border-radius:8px"></label><label>Mensaje<textarea placeholder="Cuéntanos..." style="display:block;width:100%;min-height:100px;padding:12px;border:1px solid #aab6af;border-radius:8px"></textarea></label><button type="button" class="pill">Enviar (demostración)</button><small>Formulario visual: requiere conexión segura antes de recibir datos reales.</small></form>'],
['vvb-carrusel','Carrusel de imágenes','Multimedia','<section class="vvb vvb-sec"><div class="vvb-carrusel"><button type="button" class="vvb-carrusel-flecha vvb-ant" aria-label="Foto anterior">‹</button><div class="vvb-carrusel-pista" tabindex="0" aria-label="Fotos (desliza para ver más)"><figure class="vvb-carrusel-foto"><img src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27800%27 height=%27600%27%3E%3Crect width=%27800%27 height=%27600%27 fill=%27%23d7cdf3%27/%3E%3Ctext x=%27400%27 y=%27315%27 font-family=%27sans-serif%27 font-size=%2740%27 text-anchor=%27middle%27 fill=%27%232b2552%27%3EFoto 1%3C/text%3E%3C/svg%3E" alt="Describe esta foto"><figcaption>Pie de foto 1</figcaption></figure><figure class="vvb-carrusel-foto"><img src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27800%27 height=%27600%27%3E%3Crect width=%27800%27 height=%27600%27 fill=%27%23d3eaae%27/%3E%3Ctext x=%27400%27 y=%27315%27 font-family=%27sans-serif%27 font-size=%2740%27 text-anchor=%27middle%27 fill=%27%232b2552%27%3EFoto 2%3C/text%3E%3C/svg%3E" alt="Describe esta foto"><figcaption>Pie de foto 2</figcaption></figure><figure class="vvb-carrusel-foto"><img src="data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27800%27 height=%27600%27%3E%3Crect width=%27800%27 height=%27600%27 fill=%27%23bfe0f2%27/%3E%3Ctext x=%27400%27 y=%27315%27 font-family=%27sans-serif%27 font-size=%2740%27 text-anchor=%27middle%27 fill=%27%232b2552%27%3EFoto 3%3C/text%3E%3C/svg%3E" alt="Describe esta foto"><figcaption>Pie de foto 3</figcaption></figure></div><button type="button" class="vvb-carrusel-flecha vvb-sig" aria-label="Foto siguiente">›</button></div></section>'],
   ['vv-instagram-link','Enlace a Instagram','Multimedia','<a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" class="pill">Síguenos en Instagram ↗</a>']
  );
    blocks.push(...vvBloquesInicio,...vvBloquesProyecto,['vvb-equipo','Equipo del colectivo (se llena solo)','Secciones para Inicio','<section class="vvb vvb-sec vvb-papel"><h2 class="vvb-titulo">Quiénes <em>hacemos</em> Volcán Vivo</h2><p class="vvb-texto">Aquí aparecen solas las semblanzas y fotos que cada integrante decide mostrar desde su perfil.</p><div data-vv-equipo class="vvb-equipo"><article class="vvb-persona"><span class="vvb-persona-inicial">A</span><h3>Nombre de ejemplo</h3><p class="vvb-persona-rol">Rol en el colectivo</p><p>Semblanza de ejemplo. En el sitio se cambia por las del equipo.</p></article></div></section>']);
    // Dibujito y explicación de cada pieza de Añadir elementos. Los logotipos muestran su miniatura real.
    const ic=d=>'<svg class="vv-bloque-icono" viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
    const mini=(src,fondo)=>'<span class="vv-bloque-logo" style="background:'+fondo+'"><img src="'+src+'" alt="" width="40" height="28"></span>';
    const T=(x,y,z)=>'<text x="'+x+'" y="'+y+'" font-size="'+z+'" font-weight="800" fill="currentColor" stroke="none" font-family="system-ui,sans-serif">';
    const dibujos={
     'vv-title-main':[ic(T(5,25,22)+'H</text>'),'Título principal de la página (H1). Úsalo una vez por página.'],
     'vv-title-medium':[ic(T(3,23,15)+'H1</text>'),'Título de sección (H2).'],
     'vv-subtitle':[ic(T(3,23,15)+'H2</text>'),'Subtítulo bajo un título (H3).'],
     'vv-paragraph':[ic('<path d="M5 9h22M5 15h22M5 21h16"/>'),'Párrafo de texto corrido.'],
     'vv-text-box':[ic('<rect x="4" y="6" width="24" height="20" rx="3"/><path d="M9 13h14M9 19h9"/>'),'Caja con texto y fondo.'],
     'vv-small-text':[ic(T(6,22,12)+'aa</text>'),'Texto pequeño para notas o créditos.'],
     'vv-label':[ic('<path d="M5 11l7-6h13v13l-7 7z"/><circle cx="20" cy="11" r="1.6"/>'),'Etiqueta corta, como una categoría.'],
     'vv-list':[ic('<circle cx="7" cy="9" r="1.5"/><circle cx="7" cy="16" r="1.5"/><circle cx="7" cy="23" r="1.5"/><path d="M12 9h14M12 16h14M12 23h14"/>'),'Lista con viñetas.'],
     'vv-quote':[ic('<path d="M7 12h6v6H9l-2 4M18 12h6v6h-4l-2 4"/>'),'Cita destacada.'],
     'vv-divider':[ic('<path d="M4 16h24"/>'),'Línea que separa secciones.'],
     'vv-line':[ic('<path d="M4 16h24"/>'),'Línea horizontal.'],
     'vv-vline':[ic('<path d="M16 4v24"/>'),'Línea vertical.'],
     'vv-rect':[ic('<rect x="5" y="8" width="22" height="16"/>'),'Rectángulo.'],
     'vv-rounded':[ic('<rect x="5" y="8" width="22" height="16" rx="5"/>'),'Rectángulo con esquinas redondas.'],
     'vv-circle':[ic('<circle cx="16" cy="16" r="10"/>'),'Círculo.'],
     'vv-ellipse':[ic('<ellipse cx="16" cy="16" rx="12" ry="8"/>'),'Óvalo.'],
     'vv-triangle':[ic('<path d="M16 6l11 20H5z"/>'),'Triángulo.'],
     'vv-star':[ic('<path d="M16 5l3.4 7 7.6 1-5.5 5.3 1.3 7.7L16 22.4 9.2 26l1.3-7.7L5 13l7.6-1z"/>'),'Estrella.'],
     'vv-arrow':[ic('<path d="M5 16h20M19 10l6 6-6 6"/>'),'Flecha.'],
     'vv-image':[ic('<rect x="4" y="6" width="24" height="20" rx="2"/><circle cx="11" cy="13" r="2.5"/><path d="M4 23l8-7 6 5 4-3 6 5"/>'),'Una imagen. Después eliges el archivo.'],
     'vv-gallery':[ic('<rect x="4" y="4" width="11" height="11" rx="2"/><rect x="17" y="4" width="11" height="11" rx="2"/><rect x="4" y="17" width="11" height="11" rx="2"/><rect x="17" y="17" width="11" height="11" rx="2"/>'),'Varias imágenes en cuadrícula.'],
     'vvb-carrusel':[ic('<rect x="8" y="7" width="16" height="18" rx="2"/><path d="M4 12l-1 4 1 4M28 12l1 4-1 4"/>'),'Imágenes que se pasan una tras otra.'],
     'vv-video':[ic('<rect x="3" y="7" width="26" height="18" rx="4"/><path d="M14 12l6 4-6 4z" fill="currentColor"/>'),'Video de YouTube con su enlace.'],
     'vv-instagram':[ic('<rect x="5" y="5" width="22" height="22" rx="6"/><circle cx="16" cy="16" r="5"/><circle cx="22.5" cy="9.5" r="1" fill="currentColor"/>'),'Publicación de Instagram.'],
     'vv-instagram-link':[ic('<rect x="5" y="5" width="22" height="22" rx="6"/><circle cx="16" cy="16" r="5"/>'),'Botón que lleva a Instagram.'],
     'vv-button':[ic('<rect x="3" y="10" width="26" height="12" rx="6"/><path d="M10 16h12"/>'),'Botón o enlace a otra página.'],
     'vv-card':[ic('<rect x="6" y="4" width="20" height="24" rx="3"/><path d="M6 13h20M10 18h12M10 22h8"/>'),'Tarjeta con imagen y texto.'],
     'vv-banner':[ic('<rect x="3" y="10" width="26" height="12" fill="currentColor" opacity=".3"/>'),'Franja de color a todo lo ancho.'],
     'vv-footer':[ic('<rect x="4" y="5" width="24" height="22" rx="2"/><path d="M4 21h24"/>'),'Pie de página.'],
     'vv-navigation':[ic('<rect x="4" y="5" width="24" height="22" rx="2"/><path d="M4 11h24M8 8h4M15 8h4"/>'),'Menú con enlaces.'],
     'vv-section':[ic('<rect x="4" y="7" width="24" height="18" rx="2"/>'),'Sección nueva de la página.'],
     'vv-container':[ic('<rect x="4" y="7" width="24" height="18" rx="2"/><rect x="10" y="11" width="12" height="10"/>'),'Caja centrada para contenido.'],
     'vv-columns':[ic('<rect x="4" y="7" width="11" height="18" rx="2"/><rect x="17" y="7" width="11" height="18" rx="2"/>'),'Dos columnas lado a lado.'],
     'vv-grid-3':[ic('<rect x="3" y="9" width="7" height="14" rx="1"/><rect x="12.5" y="9" width="7" height="14" rx="1"/><rect x="22" y="9" width="7" height="14" rx="1"/>'),'Tres columnas lado a lado.'],
     'vv-spacer':[ic('<path d="M16 6v20M11 10l5-5 5 5M11 22l5 5 5-5"/>'),'Espacio vacío entre partes.'],
     'vv-form':[ic('<rect x="5" y="4" width="22" height="24" rx="2"/><path d="M9 10h14M9 16h14M9 22h7"/>'),'Formulario de contacto.'],
     'vvb-equipo':[ic('<circle cx="11" cy="12" r="4"/><circle cx="22" cy="12" r="4"/><path d="M4 26c1-5 13-5 14 0M15 26c1-5 13-5 14 0"/>'),'Semblanzas del equipo. Se llenan solas.'],
     'vv-site-header':['<span class="vv-bloque-cabecera">'+mini('assets/logo-volcan-vivo-oscuro.svg','#fffdf6')+'<svg viewBox="0 0 24 10" width="24" height="10" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 2h20M2 8h12"/></svg></span>','Cabecera con logotipo y menú del sitio.'],
     'vv-logo':[mini('assets/logo-volcan-vivo-oscuro.svg','#fffdf6'),'Logotipo oscuro, para fondos claros.'],
     'vv-logo-light':[mini('assets/logo-volcan-vivo-claro.svg','#2b2141'),'Logotipo claro, para fondos oscuros.'],
     'vv-brand-logo':[mini('assets/logo-volcan-vivo-oscuro.svg','#fffdf6'),'Logotipo Volcán Vivo en tamaño pequeño.']
    };
    blocks.forEach(item=>{const [media,ayuda]=dibujos[item[0]]||[ic('<rect x="4" y="5" width="24" height="22" rx="3"/><path d="M4 12h24M9 17h14M9 21h9"/>'),'Sección ya armada. Cambia textos y fotos después.'];ed.BlockManager.add(item[0],{label:item[1],category:item[2],content:item[3],media,attributes:{'data-ayuda':ayuda||'','aria-description':ayuda||'',tabindex:'0'}})});
    // Ayuda breve al pasar el ratón, con el foco del teclado o al mantener el dedo. Aparece dentro del panel, nunca sobre el lienzo.
    const globo=document.createElement('div');globo.className='vv-bloque-ayuda';globo.setAttribute('role','tooltip');globo.id='vv-bloque-ayuda';globo.hidden=true;
    let toque=0;
    const mostrar=b=>{const t=b?.dataset.ayuda;const panel=b?.closest('.gjs-blocks-c')?.parentElement;if(!t||!panel)return;
     if(globo.parentElement!==panel){panel.style.position=panel.style.position||'relative';panel.append(globo)}
     globo.textContent=t;globo.hidden=false;b.setAttribute('aria-describedby','vv-bloque-ayuda');
     const r=b.getBoundingClientRect(),q=panel.getBoundingClientRect();
     globo.style.left=(r.left-q.left+panel.scrollLeft)+'px';globo.style.width=r.width+'px';
     const abajo=r.bottom-q.top+panel.scrollTop+4;globo.style.top=(r.bottom+globo.offsetHeight+8>q.bottom?r.top-q.top+panel.scrollTop-globo.offsetHeight-4:abajo)+'px'};
    const ocultar=()=>{globo.hidden=true;document.querySelectorAll('.gjs-block[aria-describedby="vv-bloque-ayuda"]').forEach(b=>b.removeAttribute('aria-describedby'))};
    root.addEventListener('mouseover',e=>{const b=e.target.closest?.('.gjs-block');if(b)mostrar(b)});
    root.addEventListener('mouseout',e=>{const b=e.target.closest?.('.gjs-block');if(b&&!b.contains(e.relatedTarget))ocultar()});
    root.addEventListener('focusin',e=>{const b=e.target.closest?.('.gjs-block');b?mostrar(b):ocultar()});
    root.addEventListener('focusout',e=>{if(e.target.closest?.('.gjs-block'))ocultar()});
    root.addEventListener('touchstart',e=>{const b=e.target.closest?.('.gjs-block');clearTimeout(toque);if(!b){ocultar();return}toque=setTimeout(()=>mostrar(b),450)},{passive:true});
    root.addEventListener('touchend',()=>{clearTimeout(toque);setTimeout(ocultar,2500)},{passive:true});
    root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!globo.hidden)ocultar()});
  ed.setDevice('Computadora');
  let vvCloudPages=[],vvTrasPagina=()=>{};
  const claveActual=()=>vvCloudPage?.alcance==='proyecto'?'proyecto:'+vvCloudPage.proyecto_id:vvCloudPage?'sitio:'+String(vvCloudPage.slug||'').replace(/^(adultos|ninez|adolescencia)-/,''):'';
  const renderPageSelect=()=>{
   pageSelect.replaceChildren();
   const verActual=vvVersionDe(vvCloudPage);
   // Misma lista y mismo orden que el selector «Editar mi página web»: cuatro del Sitio y los proyectos con página web.
   const base=slug=>String(slug||'').replace(/^(adultos|ninez|adolescencia)-/,'');
   const actual=claveActual();
   const grupos=new Map();
   (typeof vvListaPaginasWeb==='function'?vvListaPaginasWeb():[]).forEach(item=>{
    let g=grupos.get(item.grupo);if(!g){g=document.createElement('optgroup');g.label=item.grupo;grupos.set(item.grupo,g);pageSelect.append(g)}
    const guardada=item.proyecto?vvCloudPages.find(page=>page.alcance==='proyecto'&&page.proyecto_id===item.proyecto.id):vvCloudPages.find(page=>page.alcance!=='proyecto'&&base(page.slug)===item.slug&&vvVersionDe(page)===verActual);
    const option=document.createElement('option');option.value=item.clave;const others=guardada?vvPresence[guardada.id]||[]:[];
    option.textContent=item.nombre+(others.length?' · aquí: '+others.join(', '):'');g.append(option)});
   pageSelect.value=actual;
   pageDelete.disabled=!vvCloudPage||vvCloudPage.slug==='inicio'||accesoWeb.rol!=='admin';
   vvTrasPagina();
  };
  const subscribeCurrentPage=()=>{
   trackPresence();
   if(vvCloudChannel){cloudClient.removeChannel(vvCloudChannel);vvCloudChannel=null}
   if(!vvCloudPage)return;
   vvCloudChannel=cloudClient.channel('vv-editor-page-'+vvCloudPage.id)
    .on('postgres_changes',{event:'UPDATE',schema:'public',table:'vv_diseno_paginas',filter:'id=eq.'+vvCloudPage.id},payload=>{
     const incoming=payload.new;if(token!==vvVisualToken||incoming.id!==vvCloudPage?.id||changing29||publishing29||incoming.actualizado_por===cloudUser.id)return;
     if((vvCloudDirty&&hasRealChanges())||vvConflict){status.textContent='Otra persona guardó cambios. Al guardar los tuyos se conservarán ambas versiones.';return}
     vvRestoring=true;ed.loadProjectData(incoming.datos||{});vvRestoring=false;markSynced();vvCloudPage=incoming;status.textContent='Se actualizaron los cambios compartidos.';
    }).subscribe();
   window.__vvEditorCloudChannel=vvCloudChannel;
  };
  let changing29=false, saving29=null, publishing29=false
  const retry29=add(status.parentNode,'button','Intentar de nuevo','retry29')
  retry29.hidden=true;retry29.type='button'
  const lock29=on=>{toolbar.inert=on;layout.inert=on;pagebar.inert=on;topbar.inert=on;pageSelect.disabled=on;root.setAttribute('aria-busy',String(on))}
  const switchCloudPage=async page=>{
   pageSelect.value=claveActual()
   if(!page||changing29||publishing29||page.id===vvCloudPage?.id)return false
   changing29=true;lock29(true);retry29.hidden=true
   let previous,backup
   try{
    ed.Canvas.getDocument()?.activeElement?.blur();clearTimeout(vvVisualAutosaveTimer)
    if(saving29&&await saving29===false)return false
    if(vvConflict){status.textContent='Resuelve la edición simultánea antes de cambiar de página.';return false}
    if(vvCloudPage&&hasRealChanges()&&await saveCloudPage(false)===false)return false
    status.textContent='Abriendo «'+page.titulo+'»…'
    const {data:fresh,error}=await cloudClient.from('vv_diseno_paginas').select(vvPageColumns).eq('id',page.id).single()
    if(token!==vvVisualToken)return false
    if(error||!fresh?.datos||fresh.id!==page.id||!fresh.datos.pages?.length)throw Error()
    previous=vvCloudPage;backup=structuredClone(ed.getProjectData())
    vvRestoring=true
    ed.loadProjectData(asegurarDatosProyecto(fresh.datos))
    vvCloudPage=fresh;vvCloudPages=vvCloudPages.map(x=>x.id===fresh.id?fresh:x)
    markSynced();vvCloudDirty=false;hideConflict()
    renderPageSelect();subscribeCurrentPage()
    status.textContent='Editando «'+fresh.titulo+'». Los cambios se guardan automáticamente.'
    return true
   }catch{
    if(token!==vvVisualToken)return false
    if(backup){vvCloudPage=previous;ed.loadProjectData(backup);markSynced();renderPageSelect();subscribeCurrentPage()}
    pageSelect.value=claveActual()
    status.textContent='No se pudo cargar la página. Revisa tu conexión e inténtalo de nuevo.'
    retry29.hidden=false;retry29.onclick=()=>switchCloudPage(page)
    return false
   }finally{vvRestoring=false;changing29=false;lock29(false)}
  };












  const refreshCloudPages=async()=>{
   let listaWeb=cloudClient.from('vv_diseno_paginas').select(vvPageColumns)
   if(alcanceWeb)listaWeb=listaWeb.eq('alcance','proyecto').eq('proyecto_id',alcanceWeb.id).neq('estado','archivado');
   else listaWeb=listaWeb.eq('alcance','general');
   const {data,error}=await listaWeb.order('creado',{ascending:true});
   if(error)throw error;vvCloudPages=data||[];renderPageSelect();
  };
  const loadCloudPage=async()=>{
   await refreshCloudPages();
   if(alcanceWeb){
    if(token!==vvVisualToken)return
    vvCloudPage=contextoWeb.pagina?vvCloudPages.find(x=>x.id===contextoWeb.pagina):vvCloudPages[0]
    if(!vvCloudPage&&contextoWeb.pagina)throw Error('Página no disponible en este proyecto')
    if(!vvCloudPage){
     const nombre=alcanceWeb.nombre.replace(/[<>&]/g,'').slice(0,120)
     vvRestoring=true
     try{
      ed.setStyle('body{margin:0;background:#fcf6e7;color:#183f37;font-family:Inter,Arial,sans-serif}')
      ed.setComponents('<main>'+vvPlantillaProyecto.replaceAll('Nombre del proyecto',()=>nombre)+'</main>')
      const alta=await cloudClient.from('vv_diseno_paginas').insert({slug:'proyecto-'+alcanceWeb.id,titulo:nombre,alcance:'proyecto',proyecto_id:alcanceWeb.id,estado:'borrador',datos:ed.getProjectData()}).select(vvPageColumns).single()
      if(alta.error)throw Error('Revisa tus permisos o vuelve a abrir el proyecto si alguien ya creó la página.')
      vvCloudPage=alta.data;vvCloudPages=[alta.data]
     }finally{vvRestoring=false}
    }
   }else{
    // Una página del sitio que todavía no tiene borrador se crea al entrar, igual que Inicio y las de proyecto.
    const pedida=contextoWeb?.sitio;
    if(pedida&&pedida!=='inicio'&&accesoWeb.rol!=='proyecto'&&!vvCloudPages.some(page=>page.slug===pedida)){
     const titulo={'quienes-somos':'Quiénes somos','proyectos':'Proyectos','contacto':'Contacto'}[pedida];
     if(!titulo)throw Error('Esa página del sitio no está disponible.');
     vvRestoring=true;
     try{
      const publica=vvPublicPages?.[pedida];
      ed.setStyle(publica?vvPublicCss:'body{margin:0;background:#fcf6e7;color:#183f37;font-family:Inter,Arial,sans-serif}');
      ed.setComponents(publica||'<main style="min-height:60vh;padding:5%"><h1>'+titulo+'</h1></main>');
      const alta=await cloudClient.from('vv_diseno_paginas').insert({slug:pedida,titulo,datos:ed.getProjectData(),estado:'borrador',alcance:'general',proyecto_id:null}).select(vvPageColumns).single();
      if(alta.error||!alta.data)throw Error('No se pudo crear el borrador de '+titulo+'. Revisa tu conexión y tus permisos.');
      vvCloudPages.push(alta.data);
     }finally{vvRestoring=false}
    }
    vvCloudPage=accesoWeb.rol==='proyecto'?(vvCloudPages[0]||null):vvCloudPages.find(page=>page.slug===(contextoWeb?.sitio||'inicio'))||vvCloudPages.find(page=>page.slug==='inicio');
   }
   if(!vvCloudPage&&accesoWeb.rol==='proyecto'){
    vvRestoring=true;ed.setComponents('<main style="max-width:1000px;margin:0 auto;padding:56px 6%;color:#183f37"><h1>Comienza la página de tu proyecto</h1><p>Elige el proyecto en la barra superior y crea un borrador. Este espacio no modifica el sitio público.</p></main>');vvRestoring=false;
    renderPageSelect();subscribeCurrentPage();status.textContent='Todavía no hay una página de borrador para tus proyectos. Puedes crear una nueva página de proyecto.';
    return;
   }
   if(!vvCloudPage){
    const {data,error}=await cloudClient.from('vv_diseno_paginas').insert({slug:'inicio',titulo:'Inicio',datos:ed.getProjectData(),estado:'borrador',alcance:'general',proyecto_id:null}).select(vvPageColumns).single();
    if(error)throw error;vvCloudPage=data;vvCloudPages.push(data);markSynced();
   }else{vvRestoring=true;ed.loadProjectData(asegurarDatosProyecto(vvCloudPage.datos||{}));vvRestoring=false;markSynced()}
   renderPageSelect();subscribeCurrentPage();
   status.textContent='Borrador conectado. Estás editando “'+vvCloudPage.titulo+'”.';
  };
  const saveCloudPage=(...args)=>{if(saving29)return saving29;return saving29=save29(...args).finally(()=>{saving29=null})}
  const save29=async(makeVersion=false,forceOverServer=null)=>{
   if(!vvCloudPage)throw Error('Todavía no se ha cargado la página.');
   if(vvConflict&&!forceOverServer){status.textContent='Hay una edición simultánea sin resolver. Elige una opción en el aviso para seguir guardando.';return false}
   const snapshot=asegurarDatosProyecto(ed.getProjectData()),base=forceOverServer||vvCloudPage;
   // Respaldo periódico del propio trabajo y respaldo de la versión de otra persona antes de reemplazarla.
   const now=Date.now();
   if(base.actualizado_por&&base.actualizado_por!==cloudUser.id&&!forceOverServer)await saveVersion(base.id,base.datos||{},'Respaldo automático de la versión anterior de otra persona');
   else if(!makeVersion&&now-(vvLastAutoBackup[base.id]||0)>vvAutoBackupMs){await saveVersion(base.id,snapshot,'Respaldo automático periódico');vvLastAutoBackup[base.id]=now}
   let query=cloudClient.from('vv_diseno_paginas').update({datos:snapshot,estado:'borrador'}).eq('id',base.id);
   if(base.actualizado)query=query.eq('actualizado',base.actualizado);
   const {data,error}=await query.select(vvPageColumns).maybeSingle();
   if(error)throw error;
   if(!data){
    // Otra persona guardó desde que se abrió esta versión.
    const {data:server,error:serverError}=await cloudClient.from('vv_diseno_paginas').select(vvPageColumns).eq('id',base.id).single();
    if(serverError)throw serverError;
    await saveVersion(base.id,server.datos||{},'Versión guardada por otra persona al detectar edición simultánea');
    await saveVersion(base.id,snapshot,'Tus cambios al detectar edición simultánea');
    showConflict(server);
    return false;
   }
   if(token!==vvVisualToken||base.id!==vvCloudPage?.id)return false;vvCloudPage=data;vvSyncedJson=JSON.stringify(snapshot);vvCloudDirty=hasRealChanges();hideConflict();vvTrasPagina();
   vvCloudPages=vvCloudPages.map(page=>page.id===data.id?data:page);
   if(makeVersion)await saveVersion(vvCloudPage.id,snapshot,'Guardado manual desde el editor');
   status.textContent=makeVersion?'Página guardada. Se creó una copia de seguridad.':'Cambios guardados automáticamente.';
   return true;
  };
  function showConflict(server){
   clearTimeout(vvVisualAutosaveTimer);
   vvConflict={server};
   conflictText.textContent='Otra persona guardó cambios en «'+server.titulo+'» mientras editabas. Elige con cuál seguir. Descarga una copia antes de descartar cambios que no se guardaron.';
   conflictActions.replaceChildren();
   button(conflictActions,'Ver la versión de la otra persona',async()=>{
    vvRestoring=true;ed.loadProjectData(asegurarDatosProyecto(vvConflict.server.datos||{}));vvRestoring=false;markSynced();
    vvCloudPage=vvConflict.server;vvCloudDirty=false;
    vvCloudPages=vvCloudPages.map(page=>page.id===vvCloudPage.id?vvCloudPage:page);
    hideConflict();const msg='Cargaste la versión compartida. Tus cambios están en las copias de respaldo.';status.textContent=msg;setTimeout(()=>{if(!vvCloudDirty||!hasRealChanges())status.textContent=msg},1500);
   },'soft');
   button(conflictActions,'Conservar mi versión',async()=>{
    const ok=await saveCloudPage(false,vvConflict.server);
    if(ok)status.textContent='Se guardó tu versión. La de la otra persona está en las copias de respaldo.';
   });
   conflictBar.hidden=false;
   status.textContent='Edición simultánea detectada. Revisa el aviso.';
  }
  async function openPublicPreview(route){
   // La ventana se abre con el clic; el sitio completo se descarga después.
   const opened=window.open('','_blank');
   if(!opened){status.textContent='El navegador bloqueó la ventana. Permite ventanas emergentes para este archivo y vuelve a intentarlo.';return}
   try{
    status.textContent='Preparando el sitio completo…';try{opened.document.body.textContent='Preparando la vista previa…'}catch{}
    const plantilla=await vvPublicTemplate();
    const catalog=JSON.stringify(vvPublicCatalog).replaceAll('<','\\u003c');
    let html=plantilla.replace('PUBLIC_DATA',()=>catalog);
    const hash=route?'#/'+route:'#/';
    const ruta=vvRutaDe(vvCloudPage);
    const version=vvVersionDe(vvCloudPage),borrador=ruta&&(route||'index')===ruta?JSON.stringify({ruta,version,html:ed.getHtml(),css:ed.getCss()}).replaceAll('<','\\u003c'):'null';
    html=html.replace('\x3cscript>',()=>'\x3cscript>window.__vvVistaPrevia='+borrador+';window.__vvEdadInicial='+(version==='ninez'?0:3)+';location.hash='+JSON.stringify(hash)+';');
    // Se escribe en una ventana en blanco: así funciona también cuando el panel se abre como archivo
    // descargado, donde Chrome no deja abrir direcciones blob: en otra pestaña.
    try{opened.document.open();opened.document.write(html);opened.document.close();menu29(opened.document)}
    catch{const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));opened.location.href=url;setTimeout(()=>URL.revokeObjectURL(url),60000)}
    status.textContent=ruta&&(route||'index')===ruta?'Se abrió el sitio completo con tu borrador de «'+vvCloudPage.titulo+'» en su lugar. No se publicó nada.':'Se abrió el sitio completo tal como está publicado.';
   }catch(error){try{opened.close()}catch{}status.textContent='No se pudo abrir el sitio: '+(error.message||'intenta de nuevo')}
  }
  window.vvOpenPublicPreview=openPublicPreview;
  const importPublicPage=async(slug)=>{
   const titles={'quienes-somos':'Quiénes somos','proyectos':'Proyectos','sumate':'Súmate','parques-vivos':'Parques Vivos'};
   const title=titles[slug],markup=vvPublicPages?.[slug];
   if(!title||!markup){status.textContent='Esta vista no tiene una plantilla estática segura para editar.';return}
   try{
    clearTimeout(vvVisualAutosaveTimer);
    if(vvCloudDirty&&await saveCloudPage(false)===false)return;
    const existing=vvCloudPages.find(page=>page.slug===slug);
    if(existing){if(!await switchCloudPage(existing))return;status.textContent='Esta página ya estaba importada. Se abrió su borrador.';return}
    const previousData=ed.getProjectData();
    vvRestoring=true;
    try{ed.setStyle(vvPublicCss);ed.setComponents(markup);var importedData=ed.getProjectData()}
    finally{ed.loadProjectData(previousData);vvRestoring=false}
    const {data,error}=await cloudClient.from('vv_diseno_paginas').insert({slug,titulo:title,datos:importedData,estado:'borrador'}).select(vvPageColumns).single();
    if(error)throw error;
    vvCloudPages.push(data);
    if(!await switchCloudPage(data))return;
    status.textContent='«'+title+'» se importó desde la página pública y ahora es un borrador editable. La versión pública no cambió.';
   }catch(error){vvRestoring=false;status.textContent='No se pudo importar la página: '+(error.message||'revisa los permisos')}
  };
  const makePageSlug=title=>String(title||'pagina').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'pagina';
  const createCloudPage=async plantilla=>{
   if(alcanceWeb||changing29||publishing29)return
   const d=add(document.body,'dialog','','nueva29')
   d.setAttribute('aria-label','Crear página')
   add(d,'h2','Nueva página')
   const f=add(d,'form'),l=add(f,'label','Nombre de la página'),nombre=add(l,'input')
   nombre.required=true;nombre.maxLength=100;nombre.autofocus=true
   const t=add(f,'label','Punto de partida'),tipo=add(t,'select')
   tipo.append(new Option('Página en blanco','blanco'),new Option('Plantilla de proyecto','proyecto'),new Option('Propuesta de Inicio','inicio'))
   tipo.value=plantilla||'blanco'
   add(f,'p','Se guardará un borrador privado. El sitio público seguirá igual.')
   const aviso=add(f,'p');aviso.setAttribute('role','alert')
   const botones=add(f,'div'),cancel=add(botones,'button','Cancelar'),ok=add(botones,'button','Crear borrador')
   cancel.type='button';cancel.onclick=()=>d.close();ok.type='submit'
   d.onclose=()=>d.remove();d.oncancel=e=>{if(ok.disabled)e.preventDefault()}
   f.onsubmit=async e=>{
    e.preventDefault();if(ok.disabled)return
    const title=nombre.value.trim();plantilla=tipo.value
    if(!title||!makePageSlug(title)){aviso.textContent='Escribe un nombre con letras o números.';return}
    if(accesoWeb.rol==='proyecto'&&!pageProjectSelect?.value){aviso.textContent='Elige primero el proyecto en la barra de páginas.';return}
    cancel.disabled=ok.disabled=true;aviso.textContent='Creando el borrador…'
    try{
     clearTimeout(vvVisualAutosaveTimer)
     if(saving29)await saving29
     if(vvConflict||vvCloudPage&&hasRealChanges()&&await saveCloudPage(false)===false){d.close();return}
     const base=makePageSlug(title);let slug=base,n=2
     while(vvCloudPages.some(page=>page.slug===slug)||['inicio','encabezado','pie','quienes-somos','proyectos'].includes(slug))slug=base+'-'+n++
     const tmp=document.createElement('div')
     const temp=grapesjs.init({container:tmp,headless:true,storageManager:false,telemetry:false})
     let starterData
     try{
      temp.setStyle('body{margin:0;background:#fcf6e7;color:#183f37;font-family:Inter,Arial,sans-serif}')
      temp.setComponents(plantilla==='inicio'?vvPlantillaInicio:plantilla==='proyecto'?'<main>'+vvPlantillaProyecto.replaceAll('Nombre del proyecto',()=>title.replace(/[<>&]/g,''))+'</main>':'<main style="min-height:60vh;padding:5%"></main>')
      starterData=temp.getProjectData()
     }finally{vvDesmontar29(temp)}
     const {data,error}=await cloudClient.from('vv_diseno_paginas').insert({slug,titulo:title,datos:starterData,estado:'borrador',alcance:accesoWeb.rol==='proyecto'?'proyecto':'general',proyecto_id:accesoWeb.rol==='proyecto'?pageProjectSelect.value:null}).select(vvPageColumns).single()
     if(error||!data)throw Error()
     vvCloudPages.push(data);renderPageSelect();d.close()
     if(await switchCloudPage(data))status.textContent='Borrador creado · '+title
    }catch{aviso.textContent='No se pudo crear el borrador. Revisa tu conexión, el nombre y tus permisos.';cancel.disabled=ok.disabled=false}
   }
   d.showModal();nombre.focus()
  };















  const renameCloudPage=async()=>{
   if(!vvCloudPage)return;const title=prompt('Nuevo nombre para esta página:',vvCloudPage.titulo);if(!title||!title.trim()||title.trim()===vvCloudPage.titulo)return;
   const base=makePageSlug(title.trim());let slug=base,n=2;while(vvCloudPages.some(page=>page.id!==vvCloudPage.id&&page.slug===slug)){slug=base+'-'+n++}
   // Las páginas del sitio conservan su nombre interno para seguir publicándose en su lugar.
   if(vvRutaDe(vvCloudPage))slug=vvCloudPage.slug;
   const {data,error}=await cloudClient.from('vv_diseno_paginas').update({titulo:title.trim(),slug}).eq('id',vvCloudPage.id).select(vvPageColumns).single();
   if(error){status.textContent='No se pudo renombrar: '+error.message;return}
   vvCloudPage=data;vvCloudPages=vvCloudPages.map(page=>page.id===data.id?data:page);renderPageSelect();status.textContent='Nombre de página actualizado.';
  };
  const duplicateCloudPage=async()=>{
   if(!vvCloudPage)return;
   try{
    clearTimeout(vvVisualAutosaveTimer);if(vvCloudDirty&&await saveCloudPage(false)===false)return;
    const title=prompt('Nombre de la copia:',vvCloudPage.titulo+' (copia)');if(!title||!title.trim())return;
    const base=makePageSlug(title.trim());let slug=base,n=2;while(vvCloudPages.some(page=>page.slug===slug)){slug=base+'-'+n++}
    const {data,error}=await cloudClient.from('vv_diseno_paginas').insert({slug,titulo:title.trim(),datos:ed.getProjectData(),estado:'borrador',alcance:vvCloudPage.alcance||'general',proyecto_id:vvCloudPage.proyecto_id||null}).select(vvPageColumns).single();
    if(error)throw error;vvCloudPages.push(data);if(!await switchCloudPage(data))return;
   }catch(error){status.textContent='No se pudo duplicar: '+(error.message||'revisa los permisos')}
  };
  const deleteCloudPage=async()=>{
   if(!vvCloudPage||vvCloudPage.slug==='inicio'||accesoWeb.rol!=='admin')return;
   if(!confirm('¿Eliminar la página “'+vvCloudPage.titulo+'”? Esta acción no se puede deshacer.'))return;
   try{
    clearTimeout(vvVisualAutosaveTimer);if(vvCloudDirty&&await saveCloudPage(false)===false)return;
    const deleting=vvCloudPage;const home=vvCloudPages.find(x=>x.slug==='inicio'&&x.id!==deleting.id)||vvCloudPages.find(x=>x.id!==deleting.id);if(!home||!await switchCloudPage(home))return;const {data:removed,error}=await cloudClient.from('vv_diseno_paginas').delete().eq('id',deleting.id).eq('actualizado',deleting.actualizado).select('id').single();if(error||!removed)throw error;
    vvCloudPages=vvCloudPages.filter(page=>page.id!==deleting.id)
    renderPageSelect();status.textContent='Página eliminada.'
   }catch{status.textContent='No se pudo eliminar la página. Comprueba si alguien la actualizó y revisa tus permisos.'}
  };
  pageSelect.onchange=()=>{
   const item=(typeof vvListaPaginasWeb==='function'?vvListaPaginasWeb():[]).find(x=>x.clave===pageSelect.value);if(!item)return;
   const base=slug=>String(slug||'').replace(/^(adultos|ninez|adolescencia)-/,''),verActual=vvVersionDe(vvCloudPage);
   const guardada=item.proyecto?vvCloudPages.find(page=>page.alcance==='proyecto'&&page.proyecto_id===item.proyecto.id):vvCloudPages.find(page=>page.alcance!=='proyecto'&&base(page.slug)===item.slug&&vvVersionDe(page)===verActual);
   if(guardada){switchCloudPage(guardada);return}
   // Sin página guardada todavía: entra igual que desde el selector.
   void editorVisual(item.proyecto?{proyecto:{...item.proyecto,nombre:item.nombre}}:{sitio:item.slug})}
  if(alcanceWeb){
   pageAdd.hidden=pageDuplicate.hidden=true
   salirWeb=async()=>{if(!vvCloudPage||!vvCloudDirty)return true;try{return await saveCloudPage(false)!==false}catch{status.textContent='No se guardaron los cambios. Revisa tu conexión antes de salir.';return false}}
  }
  root.antesSalir30=async()=>{
   if(changing29||publishing29||vvConflict){status.textContent='Termina la operación o resuelve la edición simultánea antes de salir.';return false}
   if(!vvCloudPage)return true
   try{
    ed.Canvas.getDocument()?.activeElement?.blur()
    clearTimeout(vvVisualAutosaveTimer)
    if(saving29&&await saving29===false)return false
    if(hasRealChanges()&&await saveCloudPage(false)===false)return false
    if(hasRealChanges()){status.textContent='Todavía hay cambios pendientes. Guarda antes de salir.';return false}
    return true
   }catch{status.textContent='No se pudo guardar el borrador. Revisa la conexión y pulsa Guardar antes de salir.';return false}
  }
  loadCloudPage().then(()=>{pageAdd.disabled=!!alcanceWeb;pageRename.disabled=pageDuplicate.disabled=!vvCloudPage;pageImport.disabled=accesoWeb.rol==='proyecto';sitePreviewButton.disabled=false;reintentar28.hidden=true;if(alcanceWeb)pageAdd.title='Para crear una página, vuelve a Administración del proyecto.';}).catch(error=>{reintentar28.hidden=false;status.textContent='No se pudo cargar la página. '+(error?.message||'Revisa tu conexión e inténtalo de nuevo.')});
  // Los botones de la barra de páginas se crean antes de cargar GrapesJS; llegan a estas funciones por aquí.
  window.vvEditorPageActions={createCloudPage,renameCloudPage,duplicateCloudPage,deleteCloudPage,importPublicPage};
  pageAdd.onclick=()=>createCloudPage()
  ed.on('update',()=>{if(token!==vvVisualToken||vvRestoring||changing29||publishing29||!vvCloudPage||!hasRealChanges())return;vvCloudDirty=true;if(alcanceWeb){status.textContent='Cambios pendientes. Usa Guardar borrador.';return}status.textContent='Cambios pendientes de guardar en la nube…';clearTimeout(vvVisualAutosaveTimer);vvVisualAutosaveTimer=setTimeout(()=>{if(token!==vvVisualToken)return;if(!vvConflict&&!hasRealChanges()){vvCloudDirty=false;if(status.textContent.startsWith('Cambios pendientes'))status.textContent='Todo está guardado.';return}saveCloudPage(false).catch(error=>{status.textContent='No se pudo guardar. Revisa tu conexión y vuelve a pulsar Guardar.'})},900);});
  const tamanos=add(actions,'div','','vv-tamanos');tamanos.setAttribute('role','group');tamanos.setAttribute('aria-label','Ver la página como en');
  const botonesTamano=[['Computadora','🖥'],['Tableta','▭'],['Celular','📱']].map(([nombre,icono])=>{
   const b=button(tamanos,icono,()=>{ed.setDevice(nombre);botonesTamano.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))},'soft');
   b.classList.add('vv-tamano');b.title='Ver como en '+nombre.toLowerCase();b.setAttribute('aria-label','Ver como en '+nombre.toLowerCase());b.setAttribute('aria-pressed',String(nombre==='Computadora'));if(typeof vvRotularIcono==='function')rotular(b,b.title,{'Computadora':'monitor','Tableta':'tablet','Celular':'smartphone'}[nombre],true);return b});
  const undoButton=button(editTools,'↶',()=>ed.runCommand('core:undo'),'soft');undoButton.title='Deshacer';undoButton.setAttribute('aria-label','Deshacer');if(typeof vvRotularIcono==='function')rotular(undoButton,'Deshacer','undo-2',true);
  const duplicateButton=button(editTools,'▢',()=>{
   const selected=ed.getSelected();
   if(!selected||!selected.parent())return;
   selected.parent().append(selected.clone());
   status.textContent='Elemento duplicado.';
  },'soft');duplicateButton.title='Duplicar elemento';duplicateButton.setAttribute('aria-label','Duplicar elemento');if(typeof vvRotularIcono==='function')rotular(duplicateButton,'Duplicar elemento','copy',true);
  // Agrupar: junta varios elementos (elegidos con Shift + clic) en un solo bloque «Grupo» en el mismo lugar,
  // para moverlos, copiarlos o darles fondo y bordes juntos. Desagrupar los vuelve a soltar en su lugar.
  const agrupar=()=>{
   const elegidos=ed.getSelectedAll().filter(c=>c.parent());
   if(elegidos.length<2){status.textContent='Para agrupar, mantén Shift y haz clic en dos o más elementos.';return}
   const padre=elegidos[0].parent();
   if(!elegidos.every(c=>c.parent()===padre)){status.textContent='Solo se pueden agrupar elementos que están dentro del mismo bloque. Elige piezas que estén una junto a otra.';return}
   const orden=[...elegidos].sort((x,y)=>x.index()-y.index());
   const grupo=padre.components().add({tagName:'div',name:'Grupo',attributes:{class:'vv-grupo'}},{at:orden[0].index()});
   for(const c of orden){c.remove({temporary:true});grupo.append(c)}
   ed.select(grupo);setTimeout(()=>{status.textContent='Listo: '+orden.length+' elementos quedaron en un grupo. Muévelo o dale fondo y bordes como una sola pieza.'},120);
  };
  const desagrupar=()=>{
   const grupo=ed.getSelected();
   if(!grupo||!grupo.parent()||!grupo.components().length){status.textContent='Elige un grupo (o un bloque con piezas adentro) para desagrupar.';return}
   const padre=grupo.parent();let at=grupo.index();const hijos=[...grupo.components().models];
   for(const c of hijos){c.remove({temporary:true});padre.components().add(c,{at:at++})}
   grupo.remove();ed.select(hijos);setTimeout(()=>{status.textContent='Listo: el grupo se deshizo y sus '+hijos.length+' piezas quedaron sueltas en el mismo lugar.'},120);
  };
  const grupoBoton=button(editTools,'▣ Agrupar',agrupar,'soft');grupoBoton.title='Agrupar los elementos elegidos (Shift + clic para elegir varios) · Ctrl+G';grupoBoton.setAttribute('aria-label','Agrupar los elementos elegidos');
  const desgrupoBoton=button(editTools,'▢ Desagrupar',desagrupar,'soft');desgrupoBoton.title='Soltar las piezas del grupo elegido · Ctrl+Shift+G';desgrupoBoton.setAttribute('aria-label','Desagrupar el grupo elegido');
  ed.Keymaps.add('vv:agrupar','⌘+g, ctrl+g',()=>agrupar(),{prevent:true});
  ed.Keymaps.add('vv:desagrupar','⌘+shift+g, ctrl+shift+g',()=>desagrupar(),{prevent:true});
  const frontButton=button(editTools,'⇧',()=>{const selected=ed.getSelected();if(!selected){status.textContent='Selecciona un elemento primero.';return}selected.setStyle({position:'relative','z-index':'999'});status.textContent='Elemento al frente.'},'soft');frontButton.title='Traer al frente';frontButton.setAttribute('aria-label','Traer al frente');
  const backButton=button(editTools,'⇩',()=>{const selected=ed.getSelected();if(!selected){status.textContent='Selecciona un elemento primero.';return}selected.setStyle({position:'relative','z-index':'0'});status.textContent='Enviar al fondo';},'soft');backButton.title='Enviar al fondo';backButton.setAttribute('aria-label','Enviar al fondo');
  button(editTools,'Eliminar elemento',async()=>{
   const selected=ed.getSelected();
   if(!selected)return;
   if(!(alcanceWeb?await vvPreguntarEnPagina('Puedes deshacer esta acción.','Sí, eliminar','¿Eliminar el elemento?'):confirm('¿Eliminar el elemento seleccionado?')))return;
   selected.remove();
   status.textContent='Elemento eliminado. Puedes deshacer esta acción.';
  },'soft');
  add(left,'h3','Mis imágenes y stickers','vv-library-heading');
  add(left,'p','Haz clic o arrastra una imagen a la página. Si la sueltas sobre otra imagen, te preguntaremos antes de reemplazarla; si cancelas, se añade como nueva.','vv-library-hint');
  const vvAlinear=(margen,etiqueta)=>{
   const c=ed.getSelected();
   if(!c?.is?.('image')){status.textContent='Selecciona primero la imagen que quieres alinear.';return}
   c.addStyle({display:'block','margin-left':margen[0],'margin-right':margen[1]});
   status.textContent='Imagen alineada a la '+etiqueta+'.';
  };
  const vvFilaAlinear=add(left,'div','','vv-library-hint');
  for(const [texto,margen,etiqueta] of [['⇤ Izquierda',['0','auto'],'izquierda'],['↔ Centro',['auto','auto'],'centro'],['⇥ Derecha',['auto','0'],'derecha']]){
   const b=document.createElement('button');b.type='button';b.textContent=texto;b.title='Alinear la imagen seleccionada a la '+etiqueta;
   b.onclick=()=>vvAlinear(margen,etiqueta);vvFilaAlinear.append(b);
  }
  const assetShelf=add(left,'div','','vv-asset-shelf');
  // Colocar desde la biblioteca, por clic o arrastrando: nunca reemplazar en silencio.
  // Al reemplazar se conserva el ancho de la caja y la imagen se ve completa (contain,
  // alto automático, sin proporción forzada), para que un sticker no se recorte ni se amplíe.
  let vvArrastrandoImagen=null;
  const vvColocarImagen=async(src,alt,destino,usarSeleccionada=false)=>{
   const objetivo=destino?.is?.('image')?destino:(usarSeleccionada&&ed.getSelected()?.is?.('image')?ed.getSelected():null);
   if(objetivo&&(alcanceWeb?await vvPreguntarEnPagina('Si cancelas, la imagen se agrega como una nueva.','Reemplazar','¿Reemplazar la imagen seleccionada?'):confirm('¿Reemplazar la imagen de la página por «'+alt+'»? Si cancelas, se añade como imagen nueva sin borrar la anterior.'))){
    objetivo.set('src',src);objetivo.addAttributes({src,alt});
    objetivo.addStyle({'object-fit':'contain','object-position':'center',height:'auto','aspect-ratio':'auto','max-width':'100%'});
    ed.select(objetivo);requestAnimationFrame(()=>objetivo.getEl()?.scrollIntoView({block:'center',behavior:'smooth'}));
    status.textContent='Imagen reemplazada y seleccionada, completa sin recortar. Puedes deshacer si no era lo que querías.';
    return;
   }
   const [nueva]=ed.addComponents({type:'image',src,alt,style:{display:'block',width:'320px','max-width':'100%',height:'auto','aspect-ratio':'auto','object-fit':'contain','object-position':'center',margin:'16px auto'}});
   if(nueva){ed.select(nueva);requestAnimationFrame(()=>nueva.getEl()?.scrollIntoView({block:'center',behavior:'smooth'}))}
   status.textContent='Imagen nueva añadida y seleccionada, completa sin recortar. Arrástrala desde una esquina para cambiar su tamaño sin deformarla.';
  };
  // Soltar sobre el lienzo: se intercepta antes de que GrapesJS reemplace la imagen destino.
  const vvEscucharSoltarImagen=()=>{
   const doc=ed.Canvas?.getDocument?.();if(!doc||doc.__vvSoltarImagen)return;doc.__vvSoltarImagen=true;
   doc.addEventListener('dragover',e=>{if(!vvArrastrandoImagen)return;e.preventDefault();e.stopPropagation();if(e.dataTransfer)e.dataTransfer.dropEffect='copy'},true);
   doc.addEventListener('drop',e=>{
    if(!vvArrastrandoImagen)return;
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation?.();
    const {src,alt}=vvArrastrandoImagen;vvArrastrandoImagen=null;
    const el=e.target?.closest?.('img');
    const destino=el?ed.getWrapper().find('*').find(c=>c.getEl?.()===el):null;
    vvColocarImagen(src,alt,destino);
   },true);
  };
  ed.on('canvas:frame:load',vvEscucharSoltarImagen);vvEscucharSoltarImagen();setTimeout(vvEscucharSoltarImagen,500);
  const renderAssetShelf=()=>{
   assetShelf.replaceChildren();
   // Las imágenes de la página y las de la biblioteca común (vv_editor_imagenes), sin repetir.
   const lista=ed.AssetManager.getAll().map(a=>({src:a.get('src'),name:a.get('name')}));
   const ya=new Set(lista.map(x=>x.src));
   for(const x of window.vvBibliotecaImagenes||[])if(!ya.has(x.src))lista.push({src:x.src,name:x.nombre});
   lista.forEach(({src,name:nombre})=>{
    if(!src)return;const asset={get:k=>k==='name'?nombre:src};
    const tile=document.createElement('button');tile.type='button';tile.className='vv-asset-tile';
    tile.title='Colocar '+(asset.get('name')||'imagen')+' en la página';
    tile.setAttribute('aria-label',tile.title);
    const image=document.createElement('img');image.src=src;image.alt='';image.draggable=false;
    const name=document.createElement('span');name.textContent=asset.get('name')||'Imagen';
    tile.append(image,name);
    const alt=asset.get('name')||'Imagen de Volcán Vivo';
    tile.onclick=()=>vvColocarImagen(src,alt,null,true);
    // Arrastre propio de la miniatura completa: el arrastre nativo de la <img> hacía que
    // GrapesJS reemplazara la imagen destino sin preguntar y recortada en la misma caja.
    tile.draggable=true;
    tile.addEventListener('dragstart',e=>{
     vvArrastrandoImagen={src,alt};
     if(e.dataTransfer){e.dataTransfer.effectAllowed='copy';try{e.dataTransfer.setData('text/plain',alt)}catch{}}
     status.textContent='Suelta «'+alt+'» en la página. Si la sueltas sobre otra imagen, te preguntaremos antes de reemplazarla.';
    });
    tile.addEventListener('dragend',()=>setTimeout(()=>{vvArrastrandoImagen=null},50));
    assetShelf.append(tile);
   });
   if(!assetShelf.children.length){const empty=document.createElement('p');empty.className='vv-library-empty';empty.textContent='Todavía no hay imágenes guardadas.';assetShelf.append(empty)}
  };
  renderAssetShelf();
  const imagePicker=document.createElement('input');
  imagePicker.type='file';imagePicker.accept='image/png,image/jpeg,image/webp';
  imagePicker.hidden=true;left.append(imagePicker);
  const imageButton=add(left,'button','Añadir imagen o logotipo','vv-image-add-button');
  imageButton.type='button';imageButton.title='Añade una foto o el logotipo al elemento seleccionado';imageButton.setAttribute('aria-label','Añadir una imagen o logotipo al elemento seleccionado');
  imageButton.onclick=()=>imagePicker.click();
  imagePicker.onchange=()=>{
   const file=imagePicker.files?.[0];if(!file)return;
   if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>20000000){
    status.textContent='Usa una foto JPG, PNG o WebP de hasta 20 MB.';
    imagePicker.value='';return;
   }
   // Las fotos se reducen a 1600 px por lado y se guardan en WebP, para que la página cargue rápido.
   status.textContent='Preparando la imagen…';
   const reader={readAsDataURL:f=>vvComprimirImagen(f,1600,!!alcanceWeb&&f.type==='image/png').then(src=>reader.onload({src})).catch(()=>reader.onerror())};
   reader.onload=async({src})=>{
    const selected=ed.getSelected();
    const alt=file.name.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ')||'Imagen de Volcán Vivo';
    const image={type:'image',src,alt,style:{display:'block',width:'480px','max-width':'100%',height:'auto','object-fit':'contain',margin:'16px auto'}};
    ed.AssetManager.add({src,name:alt,category:/logo/i.test(file.name)?'Logotipos':'Mis imágenes'});
    if(!alcanceWeb)window.vvGuardarImagenBiblioteca?.(src,alt,/logo/i.test(file.name)?'Logotipos':'Mis imágenes');
    renderAssetShelf();
    try{if(!alcanceWeb)localStorage.setItem(vvDraftKey(),JSON.stringify(ed.getProjectData()))}catch(error){status.textContent='La imagen se añadió a la biblioteca, pero el navegador no pudo guardar el borrador completo. Descarga un respaldo.'}
    if(selected?.is('image')&&(alcanceWeb?await vvPreguntarEnPagina('Si cancelas, la imagen se agrega como una nueva.','Reemplazar','¿Reemplazar la imagen seleccionada?'):confirm('Tienes una imagen seleccionada. ¿Reemplazarla por la que acabas de subir? Si cancelas, se añade como imagen nueva.'))){
     // La imagen de GrapesJS guarda su dirección en «src» (no basta el atributo). Se conserva la descripción si ya tenía una.
     selected.set('src',src);selected.addAttributes({src,alt:selected.getAttributes().alt||alt});
     selected.addStyle({'object-fit':'contain',height:'auto'});
     status.textContent='Imagen reemplazada. Escribe qué muestra en su descripción («Editar elemento» → Atributos).';
    }else if(selected?.getClasses?.().includes('vv-logo-placeholder')){
     selected.components().models.slice().forEach(child=>child.remove());
     selected.append({...image,style:{width:'100%',height:'auto',maxWidth:'190px'}});
     selected.setStyle({display:'inline-flex',width:'auto',height:'auto',minWidth:'0',minHeight:'0',padding:'0',border:'0',background:'transparent',flex:'0 0 auto'});
     selected.addAttributes({role:'img','aria-label':'Logotipo de Volcán Vivo'});
     status.textContent='Logotipo agregado. Comprueba el tamaño y la descripción de la imagen.';
    }else{
     const [nueva]=ed.addComponents(image);
     if(nueva){ed.select(nueva);requestAnimationFrame(()=>nueva.getEl()?.scrollIntoView({block:'center',behavior:'smooth'}))}
     status.textContent='Imagen nueva agregada y seleccionada. Revisa su texto alternativo.';
    }
    imagePicker.value='';
   };
   reader.onerror=()=>{status.textContent='No se pudo procesar la imagen. Revisa que el PNG no esté vacío ni dañado.';imagePicker.value=''};
   reader.readAsDataURL(file);
  };
  const redoButton=button(editTools,'↷',()=>ed.runCommand('core:redo'),'soft');redoButton.title='Rehacer';redoButton.setAttribute('aria-label','Rehacer');
  const asegurarDatosProyecto=datos=>{
   if(!alcanceWeb)return datos;
   const revisar=x=>{
    if(Array.isArray(x)){x.forEach(revisar);return}
    if(typeof x==='string'){
     if(/<\s*(script|iframe|embed|object|base|meta)\b|javascript\s*:|<[^>]+\son[a-z]+\s*=/i.test(x))throw Error('El borrador contiene un elemento activo no permitido.');
     return;
    }
    if(!x||typeof x!=='object')return;
    for(const [k,v] of Object.entries(x)){
     if((/^(script(?:-export)?|on[a-z]+|srcdoc)$/i.test(k)&&v)||(['tagName','type'].includes(k)&&typeof v==='string'&&/^(script|iframe|embed|object|base|meta)$/i.test(v)))throw Error('El borrador contiene un elemento activo no permitido.');
     revisar(v);
    }
   };
   revisar(datos);return datos;
  };
  // La vista previa usa los mismos estilos de secciones que el sitio publicado.
  const vvReglasBloques=()=>[...document.styleSheets].flatMap(h=>{try{return [...h.cssRules]}catch{return []}}).filter(r=>/\.vvb|vvb-cinta/.test(r.cssText)).map(r=>r.cssText).join('').replace(/<\/?style/gi,'');
  const htmlProyecto=(html,css)=>{
   const doc=new DOMParser().parseFromString(String(html||''),'text/html');
   doc.querySelectorAll('script,iframe,object,embed,base,meta,link,form,style,svg,math,template').forEach(x=>x.remove());
   for(const el of doc.body.querySelectorAll('*'))for(const a of [...el.attributes]){
    const n=a.name,v=a.value.trim();
    if(/^on|^srcdoc$|^srcset$|^data-/.test(n)||n==='style'&&/url\(/i.test(v))el.removeAttribute(n);
    if(n==='href'&&!/^(https:\/\/|mailto:|#)/i.test(v))el.removeAttribute(n);
    if(n==='src'&&!/^(data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$|assets\/[a-z0-9._-]+$)/i.test(v))el.removeAttribute(n);
    if(n==='target')el.setAttribute('rel','noopener noreferrer');
   }
   const seguro=String(css||'').replace(/<\/?style/gi,'').replace(/@import[^;{}]*(?:;|$)/gi,'').replace(/url\(.*?\)/gis,'none');
   return {html:'<div class="vv-pagina-proyecto">'+doc.body.innerHTML+'</div>',css:'@scope (.vv-pagina-proyecto){'+seguro+'}'+'\n.vv-pagina-proyecto{max-width:100%;overflow-wrap:anywhere}.vv-pagina-proyecto img{max-width:100%;height:auto}'};
  };
  const vistaProyecto=(html,css,titulo='Vista previa del borrador')=>{
   const d=document.createElement('dialog');d.className='vv-proyecto-vista';document.body.append(d);
   add(d,'h2',titulo);const controles=add(d,'div');const f=add(d,'iframe');f.title=titulo;
   f.setAttribute('sandbox','');const {html:seguro,css:estilo}=htmlProyecto(html,css);
   f.srcdoc='<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; base-uri \'none\'"><style>body{margin:0;font:1rem/1.6 system-ui}'+vvReglasBloques()+estilo+'</style>'+seguro;
   button(controles,'Celular',()=>f.style.maxWidth='390px','soft');button(controles,'Escritorio',()=>f.style.maxWidth='100%','soft');
   button(controles,'Cerrar',()=>d.close(),'soft');d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();
  };
  let previewing=false;
  // Vista previa: abre el borrador completo en otra pestaña, sin los controles del editor.
  button(fileTools,'Vista previa ↗',()=>{
   // Las páginas del sitio se ven dentro del sitio real (encabezado, pie, menú y estilos), sin publicar nada.
   if(alcanceWeb){vistaProyecto(ed.getHtml(),ed.getCss());return}
   const rutaSitio=vvRutaDe(vvCloudPage);
   if(rutaSitio&&!['encabezado','pie'].includes(rutaSitio)){openPublicPreview(rutaSitio==='index'?'':rutaSitio);return}
   const w=window.open('','_blank');
   if(!w){status.textContent='El navegador bloqueó la ventana. Permite ventanas emergentes y vuelve a intentarlo.';return}
   const titulo=(vvCloudPage?.titulo||'Borrador').replace(/[<>&]/g,'');
   const fuentes=[ed.Canvas.getDocument()?.getElementById('vv-fuentes')?.textContent||'',document.getElementById('vv-fuentes-propias')?.textContent||''];
   w.document.open();
   w.document.write('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vista previa · '+titulo+'</title><style>'+fuentes.join('')+'body{margin:0}'+VV_CSS_ANCLAS+ed.getCss()+'</style></head><body><div style="position:sticky;top:0;z-index:99;background:#ffd177;color:#13261f;font:600 15px/1.4 Inter,system-ui,sans-serif;padding:8px 16px;border-bottom:2px solid #17463b">Vista previa del borrador «'+titulo+'». Todavía no está publicado.</div>'+ed.getHtml()+'</body></html>');
   w.document.close();menu29(w.document);
   status.textContent='Se abrió la vista previa del borrador en otra pestaña.';
  },'soft');
  // Guardar muestra en qué estado está: cambios por guardar, guardando o guardado.
  let vvGuardarTimer=0;
  const saveButton=button(fileTools,'Guardar borrador',async()=>{
   clearTimeout(vvGuardarTimer);saveButton.classList.remove('vv-guardado','vv-por-guardar');saveButton.classList.add('vv-guardando');rotular(saveButton,'Guardando…','hourglass');saveButton.disabled=true;
   let ok=false;
   try{ok=await saveCloudPage(true)!==false}catch(error){status.textContent='No se pudo guardar: '+(error.message||'revisa tu conexión')}
   saveButton.disabled=false;saveButton.classList.remove('vv-guardando');
   if(ok){saveButton.classList.add('vv-guardado');rotular(saveButton,'Guardado','check');status.textContent=alcanceWeb?'Borrador guardado. La web pública no cambió.':'✓ Guardado en el panel. Solo el equipo lo ve; para que salga en el sitio usa 🌐 Publicar.'}
   else{saveButton.classList.add('vv-por-guardar');rotular(saveButton,'No se guardó','shield')}
   vvGuardarTimer=setTimeout(()=>{saveButton.classList.remove('vv-guardado');rotular(saveButton,'Guardar','save');pintarGuardar()},3000);
  });
  saveButton.classList.add('vv-guardar');if(alcanceWeb)saveButton.setAttribute('aria-label','Guardar borrador');
  const pintarGuardar=()=>{if(saveButton.classList.contains('vv-guardando')||saveButton.classList.contains('vv-guardado'))return;
   saveButton.classList.toggle('vv-por-guardar',!!vvCloudDirty);rotular(saveButton,vvCloudDirty?'Guardar •':'Guardar','save');
   saveButton.title=vvCloudDirty?'Hay cambios sin guardar. Se guardan solos en unos segundos, o presiona para guardar ya.':'Todo está guardado en el panel.'};
  // También el guardado automático se nota: después de guardarse solo, el botón se pone verde un momento.
  // Solo cuenta un cambio real: elegir una pieza o abrir una pregunta también avisa «update» y hacía alternar el botón sin editar.
  let vvHuboCambios=false;
  const relojGuardar=setInterval(()=>{
   if(!saveButton.isConnected){clearInterval(relojGuardar);return}
   if(vvCloudDirty)vvHuboCambios=true;
   if(vvHuboCambios&&!vvCloudDirty&&!saveButton.classList.contains('vv-guardando')){vvHuboCambios=false;clearTimeout(vvGuardarTimer);
    saveButton.classList.remove('vv-por-guardar');saveButton.classList.add('vv-guardado');rotular(saveButton,'Guardado','check');
    vvGuardarTimer=setTimeout(()=>{saveButton.classList.remove('vv-guardado');rotular(saveButton,'Guardar','save');pintarGuardar()},2000);return}
   pintarGuardar()},400);

  // Las tipografías del sitio y las agregadas se cargan también dentro del lienzo.
  // Encabezado fijo del sitio dentro del lienzo: solo se muestra (no se edita ni se guarda en la página),
  // para que el diseño se vea con el mismo encabezado que tendrá en el sitio.
  // Encabezado y pie del sitio dentro del lienzo: se muestran (no se editan aquí) para ver la página como quedará.
  // Se editan una sola vez en «⋯ Más → 🧭 Encabezado del sitio / ▁ Pie del sitio» y valen para todas las páginas.
  window.vvMarcoPublicado=window.vvMarcoPublicado||{};
  // Stickers anclados: el contenedor que los tiene se vuelve su referencia. :where() no suma especificidad.
  const VV_CSS_ANCLAS=':where(:has(> [data-vv-ancla])){position:relative}';
  const vvMarcoBase=tag=>{const m=document.createElement('template');m.innerHTML=String(vvPublicPages?.index||'');return m.content.querySelector(tag)?.outerHTML||''};
  const vvEncabezadoCanvas=()=>{try{
   const doc=ed.Canvas.getDocument();if(!doc?.body)return;
   const enMarco=['encabezado','pie'].includes(vvCloudPage?.slug);
   for(const [ruta,tag,id] of [['encabezado','header','vv-encabezado-sitio'],['pie','footer','vv-pie-sitio']]){
    const viejo=doc.getElementById(id);if(viejo)viejo.remove();if(enMarco)continue;
    menu29(doc)
    if(tag==='header'&&doc.querySelector('header nav,.vv-page-header,.site-header,nav[aria-label*="principal" i]')||tag==='footer'&&doc.querySelector('footer'))continue;
    const caja=doc.createElement('div');caja.id=id;caja.setAttribute('aria-hidden','true');caja.contentEditable='false';
    caja.style.cssText='position:relative;pointer-events:none;user-select:none';
    const sombra=caja.attachShadow({mode:'open'}),pub=window.vvMarcoPublicado[ruta];
    const menu=(window.vvMenuSitioEditor||[{texto:'Inicio'},{texto:'Quiénes somos'},{texto:'Proyectos'}]).map(x=>x.texto||x.titulo||x.ruta);
    const estilo=doc.createElement('style');
    estilo.textContent=':host{all:initial;display:block;font-family:Inter,Arial,sans-serif;color:#2b2552}header,footer{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;padding:12px 5%}header{background:#fff;border-bottom:1px solid #ece6f4}footer{background:#2b2552;color:#f3ecdf}a{color:inherit;text-decoration:none}nav{display:flex;gap:22px;font-weight:600}.marca{display:flex;align-items:center;gap:10px;font:800 17px Fraunces,Georgia,serif}img{max-height:56px}.vv-nota{position:absolute;right:8px;bottom:-11px;padding:2px 10px;border-radius:99px;background:#d9cff3;color:#2b2552;font:700 11px Inter,Arial,sans-serif;z-index:5}'+(pub?.css||'');
    sombra.append(estilo);
    const t=doc.createElement('template');t.innerHTML=pub?.html||vvMarcoBase(tag);sombra.append(t.content);
    const nav=sombra.querySelector('nav');if(ruta==='encabezado'&&nav){nav.replaceChildren(...menu.map(x=>{const a=doc.createElement('a');a.textContent=x;return a}))}
    if(ruta==='encabezado'&&nav){
     const menu=doc.createElement('button');menu.type='button';menu.textContent='☰ Menú';menu.setAttribute('aria-expanded','false');menu.className='menu29';menu.style.pointerEvents='auto';caja.removeAttribute('aria-hidden')
     menu.onclick=()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'));nav.before(menu)
     estilo.textContent+='.menu29{display:none}@media(max-width:620px){.menu29{display:block;padding:10px 18px;border-radius:24px;background:#31295d;color:white}.menu29[aria-expanded=false]+nav{display:none!important}nav{flex-direction:column;width:100%}}'
    }
    const nota=doc.createElement('span');nota.className='vv-nota';nota.textContent=(ruta==='encabezado'?'Encabezado':'Pie')+' del sitio · se edita en ⋯ Más';sombra.append(nota);
    if(ruta==='encabezado')doc.body.prepend(caja);else doc.body.append(caja);
   }
   if(!doc.getElementById('vv-anclas')){const a=doc.createElement('style');a.id='vv-anclas';a.textContent=VV_CSS_ANCLAS;doc.head.append(a)}
  }catch{}};
  // Abre (o crea a partir del actual) el diseño del encabezado o del pie.
  const abrirMarco=async ruta=>{
   const existente=vvCloudPages.find(pg=>pg.slug===ruta&&pg.alcance!=='proyecto');
   try{
    clearTimeout(vvVisualAutosaveTimer);if(vvCloudDirty&&await saveCloudPage(false)===false)return;
    if(existente){await switchCloudPage(existente);return}
    const titulo=ruta==='encabezado'?'Encabezado del sitio':'Pie del sitio';
    const base=vvMarcoBase(ruta==='encabezado'?'header':'footer')||(ruta==='encabezado'?'<header><span>VOLCÁN VIVO</span><nav></nav></header>':'<footer><span>Volcán Vivo · Colima</span></footer>');
    const nota=ruta==='encabezado'?'<!-- El menú se llena solo con las páginas elegidas en ☰ Menú del sitio. -->':'';
    const previo=ed.getProjectData();vvRestoring=true;
    ed.setStyle('header,footer{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;padding:14px 5%;font-family:Inter,Arial,sans-serif}header{background:#fff;color:#2b2552}footer{background:#2b2552;color:#f3ecdf}header nav{display:flex;gap:22px;font-weight:600}header nav a,footer a{color:inherit;text-decoration:none}.marca{display:flex;align-items:center;gap:10px;font:800 18px Fraunces,Georgia,serif;color:inherit;text-decoration:none}');
    ed.setComponents(base+nota);const datos=ed.getProjectData();ed.loadProjectData(previo);vvRestoring=false;markSynced();
    const {data,error}=await cloudClient.from('vv_diseno_paginas').insert({slug:ruta,titulo,datos,estado:'borrador',alcance:'general'}).select(vvPageColumns).single();
    if(error)throw error;vvCloudPages.push(data);if(!await switchCloudPage(data))return;
    status.textContent=ruta==='encabezado'?'Diseña el encabezado: cambia letras, colores y logo. El menú se llena solo con las páginas de ☰ Menú del sitio. Publica para que se vea en todas las páginas.':'Diseña el pie del sitio. Publica para que se vea en todas las páginas.';
   }catch(error){status.textContent='No se pudo abrir: '+(vvNetworkHint(error)||error.message||'intenta de nuevo')}
  };
  const vvFuentesCanvas=()=>{if(token!==vvVisualToken)return;try{
   const doc=ed.Canvas.getDocument();if(!doc||!doc.head||doc.getElementById('vv-fuentes'))return;
   const st=doc.createElement('style');st.id='vv-fuentes';
   st.textContent=([...document.querySelectorAll('style')].map(x=>x.textContent).join('\n').match(/@font-face\{[^}]*\}/g)||[]).join('')
    +[...document.styleSheets].flatMap(h=>{try{return [...h.cssRules]}catch{return []}}).filter(r=>/\.vvb|vvb-cinta/.test(r.cssText)).map(r=>r.cssText).join('');
   doc.head.append(st);
   const propias=document.getElementById('vv-fuentes-propias');
   if(propias&&!doc.getElementById('vv-fuentes-propias')){const c=doc.createElement('style');c.id='vv-fuentes-propias';c.textContent=propias.textContent;doc.head.append(c)}
  }catch{}};
  ed.on('load',vvFuentesCanvas);ed.on('canvas:frame:load',vvFuentesCanvas);setTimeout(vvFuentesCanvas,500);

  // ── Tipografías propias ──
  // Se guardan en vv_editor_fuentes. Se cargan en el panel y en el lienzo, y se agregan a los menús de letra.
  // Al publicar, las que usa la página viajan dentro de su CSS.
  const vvFuentesPropias=[];
  const vvCaraDe=f=>"@font-face{font-family:'"+f.familia+"';src:url(data:font/"+f.formato+";base64,"+f.datos+") format('"+({ttf:'truetype',otf:'opentype'}[f.formato]||f.formato)+"');font-weight:"+f.peso+";font-style:"+f.estilo+";font-display:swap}";
  const vvRegistrarFuente=f=>{
   if(vvFuentesPropias.some(x=>x.familia===f.familia&&x.peso===f.peso&&x.estilo===f.estilo))return;
   vvFuentesPropias.push(f);
   const cara=vvCaraDe(f);
   let st=document.getElementById('vv-fuentes-propias');if(!st){st=document.createElement('style');st.id='vv-fuentes-propias';document.head.append(st)}st.textContent+=cara;
   try{const d=ed.Canvas.getDocument();let c=d.getElementById('vv-fuentes-propias');if(!c){c=d.createElement('style');c.id='vv-fuentes-propias';d.head.append(c)}c.textContent+=cara}catch{}
   const valor="'"+f.familia+"', sans-serif";
   if(![...fontPicker.options].some(o=>o.value===valor)){const o=document.createElement('option');o.value=valor;o.textContent=f.familia+' (subida)';fontPicker.insertBefore(o,fontPicker.options[3]||null)}
   try{ed.StyleManager.getSectors().forEach(sec=>sec.getProperties().forEach(p=>{if(p.getName?.()==='font-family'&&!p.getOptions?.().some(o=>o.id===valor))p.addOption?.({id:valor,label:f.familia+' (subida)'})}))}catch{}
  };
  const cargarFuentesPropias=async()=>{
   const {data,error}=await cloudClient.from('vv_editor_fuentes').select('familia,peso,estilo,formato,datos').order('familia');
   if(!error)(data||[]).forEach(vvRegistrarFuente);
  };
  const subirFuente=()=>{
   const input=document.createElement('input');input.type='file';input.accept='.woff2,.woff,.ttf,.otf';
   input.onchange=async()=>{
    const file=input.files[0];if(!file)return;
    const formato=(file.name.split('.').pop()||'').toLowerCase();
    if(!['woff2','woff','ttf','otf'].includes(formato)){status.textContent='Ese archivo no es una tipografía. Usa un archivo .woff2, .woff, .ttf u .otf.';return}
    if(file.size>1400000){status.textContent='La tipografía pesa más de 1.4 MB. Busca la versión .woff2, que es mucho más ligera.';return}
    const sugerido=file.name.replace(/\.[^.]+$/,'').replace(/[-_](regular|bold|black|light|medium|italic|\d+)$/i,'').replace(/[-_]+/g,' ').trim();
    const familia=(prompt('¿Con qué nombre quieres verla en el menú de letras?',sugerido)||'').trim().replace(/[<>{};"\\]/g,'').slice(0,60);
    if(!familia)return;
    const gruesa=confirm('¿Es la versión gruesa (negrita) de la letra? Acepta si es negrita; cancela si es la normal.');
    if(!confirm('Antes de subirla, confirma que su licencia permite usarla en sitios web (por ejemplo, la licencia SIL OFL de Google Fonts). Muchas tipografías de Canva solo se pueden usar dentro de Canva. ¿La licencia lo permite?'))return;
    try{
     const datos=await new Promise((ok,fallo)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=fallo;r.readAsDataURL(file)});
     const fila={familia,peso:gruesa?700:400,estilo:'normal',formato,datos,licencia_confirmada:true};
     const {error}=await cloudClient.from('vv_editor_fuentes').insert(fila);
     if(error)throw error;
     vvRegistrarFuente(fila);fontPicker.value="'"+familia+"', sans-serif";
     status.textContent='Se agregó «'+familia+'». Ya aparece en el menú de letras para todo el equipo.';
    }catch(error){status.textContent='No se pudo subir la tipografía: '+(/duplicate|unique/i.test(error.message||'')?'ya existe una con ese nombre y grosor.':vvNetworkHint(error)||'intenta de nuevo')}
   };
   input.click();
  };
  // ── Barra «Forma»: bordes, sombras, esquinas y fondo del elemento seleccionado ──
  const formaTools=add(toolbar,'div','','vv-text-tools vv-forma-tools');formaTools.setAttribute('aria-label','Forma del elemento');
  const opciones=(titulo,lista,aplicar)=>{
   const sel=document.createElement('select');sel.title=titulo;sel.setAttribute('aria-label',titulo);
   const o0=document.createElement('option');o0.value='';o0.textContent=titulo;sel.append(o0);
   for(const [v,t] of lista){const o=document.createElement('option');o.value=v;o.textContent=t;sel.append(o)}
   sel.onchange=()=>{if(sel.value)aplicar(sel.value);sel.value=''};formaTools.append(sel);return sel;
  };
  const tinta='#2b2552';
  opciones('▢ Borde',[['0','Sin borde'],['1.5px solid '+tinta,'Borde fino'],['3px solid '+tinta,'Borde grueso'],['2px dashed '+tinta,'Borde punteado']],v=>selectedStyle({border:v}));
  opciones('◐ Sombra',[['none','Sin sombra'],['0 14px 32px rgba(43,37,82,.16)','Sombra suave'],['6px 7px 0 '+tinta,'Sombra marcada']],v=>selectedStyle({'box-shadow':v}));
  opciones('◠ Esquinas',[['0','Rectas'],['14px','Poco redondeadas'],['32px','Redondeadas'],['46% 54% 44% 56% / 52% 44% 56% 48%','Orgánicas (mancha)'],['58% 42% 52% 48% / 44% 58% 42% 56%','Orgánicas (piedra)'],['50%','Círculo'],['999px','Pastilla']],v=>selectedStyle({'border-radius':v,overflow:v==='0'?'visible':'hidden'}));
  opciones('🎨 Fondo',[['#fbf5ea','Crema'],['#f3ecdf','Papel'],['#d9cff3','Lavanda'],['#8d7bd0','Morado'],['#2f2a5c','Noche'],['#a9c8ec','Azul'],['#5f86c9','Azul hondo'],['#cfe3a8','Lima'],['#f4cf6e','Amarillo'],['#f2a98e','Durazno'],['transparent','Sin fondo']],v=>selectedStyle({'background-color':v,...(['#8d7bd0','#2f2a5c','#5f86c9'].includes(v)?{color:'#fbf5ea'}:{})}));
  opciones('↔ Espacio interior',[['0','Sin espacio'],['12px','Poco'],['28px','Medio'],['56px','Mucho']],v=>selectedStyle({padding:v}));
  const otroColor=document.createElement('input');otroColor.type='color';otroColor.value='#d9cff3';otroColor.title='Otro color de fondo';otroColor.setAttribute('aria-label','Otro color de fondo');
  otroColor.oninput=()=>selectedStyle({'background-color':otroColor.value});formaTools.append(otroColor);
  const fontUpload=button(textTools,'＋ Aa',subirFuente,'soft');fontUpload.title='Subir una tipografía nueva';fontUpload.setAttribute('aria-label','Subir una tipografía nueva');
  textTools.insertBefore(fontUpload,fontPicker.nextSibling);fontUpload.hidden=!!alcanceWeb;
  cargarFuentesPropias().catch(()=>{});
  // ── Publicar en el sitio ──
  // Copia el borrador abierto a vv_sitio_publicado. Solo coordinación general o la cuenta de acceso general.
  const vvPuedePublicar=['admin','general'].includes(accesoWeb.rol);
  let vvPublicadas={};
  const publishTools=add(toolbar,'div','','vv-toolbar-group vv-toolbar-publish');
  const publishButton=button(publishTools,'Publicar en el sitio',()=>publicar());
  const retireButton=button(publishTools,'Retirar del sitio',()=>retirar(),'soft');
  const revisionProyecto=async(accion,extra={})=>{
   if(!vvCloudPage||!alcanceWeb||vvCloudPage.proyecto_id!==alcanceWeb.id)throw Error('No hay un borrador del proyecto abierto.');
   const {data,error}=await cloudClient.rpc('vv_web_revision_01300',{p_proyecto:alcanceWeb.id,p_pagina:vvCloudPage.id,p_accion:accion,p_revision:vvCloudPage.actualizado,...extra});
   if(error)throw error;return data;
  };
  // Contenido de ejemplo de las plantillas (Inicio y Proyecto): fotos, logotipos y textos que nadie ha cambiado todavía.
  const ejemplosEnBorrador=html=>{
   const l=[],plantillas=[...(typeof vvBloquesInicio!=='undefined'?vvBloquesInicio:[]),...vvBloquesProyecto];
   const fotos=plantillas.flatMap(b=>[...String(b[3]).matchAll(/src="(data:image\/svg\+xml;base64,[^"]{40})/g)].map(m=>m[1]));
   if(html.includes('NDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IG')||fotos.some(f=>html.includes(f)))l.push('fotos de ejemplo');
   if(/vv-logo-placeholder/.test(html))l.push('logotipos de ejemplo');
   if(/Nombre de la actividad|En una o dos frases, qué hacemos|escribe aquí otro resultado|Primer paso, en una frase|Escribe aquí la respuesta|Escribe aquí la pregunta|Nombre del taller|Taller en El Rodeo/.test(html))l.push('textos de ejemplo');
   return l;
  };
  // Si quedan ejemplos, primero se pregunta si se quieren revisar; publicar así es una decisión explícita, sin culpa.
  const reconocerEjemplos=async(l,titulo)=>!l.length||vvPreguntarEnPagina('«'+titulo+'» todavía tiene '+new Intl.ListFormat('es',{type:'conjunction'}).format(l)+'. Si publicas ahora, también se verán en la web.\n\nPuedes cancelar y revisarlos primero, o seguir si así lo decidieron.','Seguir con los ejemplos','Esta página tiene contenido de ejemplo');
  let estadoWeb=null;
  const leerEstadoWeb=async()=>{
   if(!alcanceWeb||!vvCloudPage)return;const id=vvCloudPage.id;
   try{const r=await revisionProyecto('estado');if(token===vvVisualToken&&vvCloudPage?.id===id){estadoWeb=r;pintarEstadoPublicacion()}}catch{}
  };
  const faltantes=()=>{
   const html=ed.getHtml(),l=[];
   if(/Escribe aquí la respuesta|Escribe aquí la pregunta/.test(html))l.push('preguntas frecuentes sin completar');
   if(/Nombre de la actividad|En una o dos frases, qué hacemos|escribe aquí otro resultado|Primer paso, en una frase|Nombre del taller/.test(html))l.push('textos de ejemplo');
   if(vvBloquesProyecto.some(b=>{const m=b[3].match(/src="(data:image\/svg\+xml;base64,[^"]{40})/);return m&&html.includes(m[1])}))l.push('fotos de ejemplo');
   return l;
  };
  const flujoProyecto=async(accion)=>{
   if(!vvCloudPage||changing29||publishing29)return;
   if(permisoWeb==='activar'){vvPreguntarEnPagina('Tu cuenta podrá publicar directo cuando se aplique la actualización 03100 en Supabase. Tu borrador está a salvo.','Entendido','Falta activar Publicar página');return}
   try{
    ed.Canvas.getDocument()?.activeElement?.blur();document.activeElement?.blur?.();clearTimeout(vvVisualAutosaveTimer);
    await new Promise(r=>setTimeout(r,60));
    if(saving29&&await saving29===false)return;
    if(vvConflict){status.textContent='Resuelve la edición simultánea antes de publicar.';return}
    if(hasRealChanges()&&await saveCloudPage(false)===false)return;
    if(accion==='solicitar'){
     await revisionProyecto('solicitar');
     status.textContent='Solicitud registrada. El borrador sigue sin publicarse.';await leerEstadoWeb();return;
    }
    if(permisoWeb!=='publicar')return;
    const pagina=vvCloudPage,falta=[...new Set([...faltantes(),...ejemplosEnBorrador(ed.getHtml())])];
    status.textContent='Esperando tu confirmación';
    if(!await reconocerEjemplos(falta.filter(x=>/ejemplo/.test(x)),pagina.titulo)){status.textContent='No se publicó. El borrador sigue a salvo.';return}
    if(!await vvPreguntarEnPagina('Página: '+pagina.titulo+'\nProyecto: '+alcanceWeb.nombre+(falta.length?'\n\nTodavía tiene '+falta.join(', ')+'.':'')+'\n\nSaldrá en la web pública y cualquier persona podrá verla. Lo que guardes después seguirá siendo borrador hasta que vuelvas a publicar.','Sí, publicar página','¿Publicar esta página en la web pública?')){status.textContent='Publicación cancelada. No se publicó nada.';return}
    if(token!==vvVisualToken)return;
    if(vvCloudPage?.id!==pagina.id||vvCloudPage.actualizado!==pagina.actualizado||hasRealChanges())throw Error('El borrador cambió. Revísalo y vuelve a publicar.');
    publishing29=true;lock29(true);status.textContent='Publicando…';
    const {html,css}=htmlProyecto(ed.getHtml(),ed.getCss());let r;
    if(typeof vvPermisosWeb!=='undefined'&&vvPermisosWeb){
     const x=await cloudClient.rpc('vv_web_publicar_03100',{p_proyecto:alcanceWeb.id,p_pagina:pagina.id,p_revision:pagina.actualizado,p_html:html,p_css:css});
     if(x.error)throw x.error;r=x.data;
    }else{
     // Antes de 03100 solo Administración publica, y la base pide registrar la solicitud de esa misma versión.
     await revisionProyecto('solicitar');r=await revisionProyecto('publicar',{p_html:html,p_css:css});
    }
    await leerEstadoWeb();
    status.textContent='Página publicada en la web pública (#/'+r.ruta+'). No cambió ninguna otra página.';
   }catch(error){status.textContent='No se completó la acción: '+(error?.message||'vuelve a intentar.')}
   finally{if(publishing29){publishing29=false;lock29(false)}}
  };
  if(alcanceWeb){
   if(['publicar','activar'].includes(permisoWeb)){const b=button(publishTools,'Publicar página',()=>flujoProyecto('publicar'));b.classList.add('vv-publicar-pagina');b.title='Pone este borrador en la web pública, después de confirmar'}
   else if(permisoWeb==='pedir')button(publishTools,'Pedir publicación',()=>flujoProyecto('solicitar'),'soft').title='Avisa que este borrador está listo para revisarse y publicarse';
  }
  const publishState=add(publishTools,'span','','vv-publish-state');publishState.setAttribute('role','status');
  publishButton.title='Cualquier persona que abra el sitio verá este diseño';
  retireButton.title='El sitio vuelve a mostrar su versión original';
  pagebar.append(publishState);right.prepend(formaTools);right.prepend(units)
  const sinCambiosPublicar=()=>{const pub=vvPublicadas[vvRutaDe(vvCloudPage)+'|'+vvVersionDe(vvCloudPage)];return !!(pub&&pub.pagina_id===vvCloudPage?.id&&!vvCloudDirty&&!hasRealChanges()&&vvCloudPage.actualizado&&new Date(vvCloudPage.actualizado)<=new Date(pub.publicado))};
  const pintarEstadoPublicacion=()=>{
   const ruta=vvRutaDe(vvCloudPage),pub=ruta&&vvPublicadas[ruta+'|'+vvVersionDe(vvCloudPage)];
   publishButton.hidden=!vvPuedePublicar;retireButton.hidden=!vvPuedePublicar||!pub;
   publishButton.disabled=!ruta||publishing29;retireButton.disabled=!pub;
   publishState.className='vv-publish-state';
   publishButton.title=publishButton.disabled?'Esta página no es parte del sitio público.':'Revisar cambios y confirmar publicación';publishState.title='💾 Guardar: guarda tu avance en el panel; solo el equipo lo ve. 🌐 Publicar: lo muestra en el sitio público para todo el mundo.';
   if(alcanceWeb){
    publishState.title='Guardar conserva el borrador. Publicar página lo pone en la web pública.';
    const f=estadoWeb?.publicada&&new Date(estadoWeb.publicada);
    if(!f){publishState.classList.add('vv-estado-borrador');publishState.textContent=estadoWeb?.pendiente?'Borrador · publicación pedida':'Borrador · sin publicar';return}
    const cambios=vvCloudDirty||new Date(vvCloudPage?.actualizado)>f;
    publishState.classList.add(cambios?'vv-estado-cambios':'vv-estado-aldia');publishState.textContent=cambios?'Publicada · tu borrador tiene cambios sin publicar':'Publicada · al día';return}
   if(!ruta){publishState.textContent=vvCloudPage?'📝 Borrador del panel (no es parte del sitio)':'';return}
   if(!pub){publishState.classList.add('vv-estado-borrador');publishState.textContent='📝 Solo en el panel · aún no está en el sitio';return}
   const fecha=new Date(pub.publicado).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'});
   const otro=pub.pagina_id&&pub.pagina_id!==vvCloudPage.id;
   const cambios=!otro&&(vvCloudDirty||(vvCloudPage.actualizado&&new Date(vvCloudPage.actualizado)>new Date(pub.publicado)));
   publishState.classList.add(cambios||otro?'vv-estado-cambios':'vv-estado-aldia');
   publishState.textContent=(cambios||otro?'🌐 En el sitio desde el '+fecha+' · tus cambios nuevos aún no se publican':'🌐 En el sitio · al día ('+fecha+')');
  };
  const cargarPublicadas=async()=>{
   let {data,error}=await cloudClient.from('vv_sitio_publicado').select('ruta,version,pagina_id,publicado');
   if(error)({data,error}=await cloudClient.from('vv_sitio_publicado').select('ruta,pagina_id,publicado'));
   if(!error)vvPublicadas=Object.fromEntries((data||[]).map(x=>[x.ruta+'|'+(x.version||'general'),x]));
   pintarEstadoPublicacion();
  };
  // Un clic en Publicar siempre responde con una ventana dentro del panel. La del navegador puede no mostrarse.
  const avisoPublicar=(texto,titulo)=>vvPreguntarEnPagina(texto,'Entendido',titulo);
  const publicar=async()=>{
   ed.Canvas.getDocument()?.activeElement?.blur();const ruta=vvRutaDe(vvCloudPage);if(!ruta||!vvPuedePublicar||changing29||publishing29)return;
   if(vvConflict){await avisoPublicar('Otra persona guardó cambios en esta página. Resuelve ese aviso antes de publicar.','Todavía no se puede publicar');return}
   if(sinCambiosPublicar()){await avisoPublicar('«'+vvCloudPage.titulo+'» ya está publicada y tu borrador no tiene cambios nuevos.','No hay cambios por publicar');return}
   // Aviso de piezas de plantilla sin completar, para que nada se publique a medias.
   const borrador=ed.getHtml(),pendientes=[];
   if(borrador.includes("NDIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iNDAiIGZvbnQtd2VpZ2h0PSI3MDAiIGZpbGw9IiMyYjI1NTIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlR1IGZvdG8gYXF1w608L3RleHQ+PC9zdmc+")||vvBloquesProyecto.some(b=>{const m=b[3].match(/src="(data:image\/svg\+xml;base64,[^"]{40})/);return m&&borrador.includes(m[1])}))pendientes.push('fotos de ejemplo («Foto del taller»)');
   if(/vv-logo-placeholder/.test(borrador))pendientes.push('recuadros de «Logotipo» vacíos');
   if(/Nombre de la actividad|En una o dos frases, qué hacemos|escribe aquí otro resultado|Primer paso, en una frase|Escribe aquí la respuesta|Escribe aquí la pregunta|Nombre del taller/.test(borrador))pendientes.push('textos de ejemplo');
   for(const x of ejemplosEnBorrador(borrador))if(!pendientes.some(p=>p.startsWith(x.split(' ')[0])))pendientes.push(x);
      publishing29=true;lock29(true)
   publishButton.disabled=true;status.textContent='Preparando la revisión…';
   try{
    clearTimeout(vvVisualAutosaveTimer);
    if(saving29&&await saving29===false)return
    if((vvCloudDirty||hasRealChanges())&&await saveCloudPage(false)===false){status.textContent='Antes de publicar, resuelve el aviso de edición simultánea.';await avisoPublicar('El borrador no se pudo guardar. Revisa el aviso del editor y vuelve a intentarlo. No se publicó nada.','Todavía no se puede publicar');return}
    vvArreglarStickers();
    let {html,css}=await vvParaPublicar(ed.getHtml(),ed.getCss());
    const usadas=vvFuentesPropias.filter(f=>(html+css).includes(f.familia));
    if(usadas.length)css=usadas.map(vvCaraDe).join('')+css;
    if(html.length+css.length>5500000)throw Error('la página pesa demasiado. Usa imágenes más ligeras e inténtalo de nuevo.');
    const pagina=vvCloudPage
    const {data:pub,error:errPub}=await cloudClient.from('vv_sitio_publicado').select('html,css,publicado').eq('ruta',ruta).eq('version',vvVersionDe(pagina)).maybeSingle()
    if(errPub)throw errPub
    const {data:actual,error:errActual}=await cloudClient.from('vv_diseno_paginas').select('actualizado').eq('id',pagina.id).single()
    if(errActual||!actual||actual.actualizado!==pagina.actualizado||vvCloudPage!==pagina||vvConflict){status.textContent='El borrador cambió. Revisa la última versión antes de publicar.';await avisoPublicar('El borrador cambió mientras se preparaba. Revisa la última versión y vuelve a intentarlo. No se publicó nada.','Todavía no se puede publicar');return}
    if(pub&&pub.html===html&&pub.css===css){status.textContent='El borrador coincide con la página publicada. No hay nada nuevo que publicar.';await avisoPublicar('«'+pagina.titulo+'» ya está publicada y tu borrador no tiene cambios nuevos.','No hay cambios por publicar');return}
    const aviso=giro29()+resumen29(pub,html,css)
    status.textContent='Esperando tu confirmación';
    if(!await reconocerEjemplos(pendientes,pagina.titulo)){status.textContent='No se publicó. El borrador sigue a salvo.';return}
    if(!await vvPreguntarEnPagina('Página: '+pagina.titulo+'\nSitio Volcán Vivo, versión para '+vvVersiones[vvVersionDe(pagina)].toLowerCase()+(pendientes.length?'\n\nTodavía tiene '+pendientes.join(', ')+'.':'')+'\n\n'+aviso+'\n\nSaldrá en la web pública y cualquier persona podrá verla. Lo que guardes después seguirá siendo borrador hasta que vuelvas a publicar.','Sí, publicar página','¿Publicar esta página en la web pública?')){status.textContent='Publicación cancelada. El borrador sigue en el panel.';return}

    status.textContent='Publicando…';
    const {error}=await cloudClient.rpc('vv_publicar_pagina',{p_pagina:vvCloudPage.id,p_ruta:ruta,p_version:vvVersionDe(vvCloudPage),p_html:html,p_css:css});
    if(error)throw error;
    await cargarPublicadas();
    if(['encabezado','pie'].includes(ruta))window.vvMarcoPublicado[ruta]={html,css};
    status.textContent='Listo: «'+vvCloudPage.titulo+'» ya se ve en el sitio'+(['encabezado','pie'].includes(ruta)?', en todas las páginas':'')+'. Quien lo tenga abierto lo verá al recargar.';
   }catch(error){status.textContent='No se pudo publicar: '+(vvNetworkHint(error)||'intenta de nuevo');await avisoPublicar('No se pudo publicar «'+(vvCloudPage?.titulo||'la página')+'». Revisa tu conexión e intenta de nuevo.','No se publicó')}
   finally{publishing29=false;lock29(false);pintarEstadoPublicacion()}
  };
  const retirar=async()=>{
   const ruta=vvRutaDe(vvCloudPage),version=vvVersionDe(vvCloudPage);if(!ruta||!vvPublicadas[ruta+'|'+version])return;
   const escrito=prompt('Esto quita «'+vvCloudPage.titulo+'» del sitio público: la gente verá la versión original. No deshace cambios del borrador.\n\nPara confirmar, escribe el nombre de la página: '+vvCloudPage.titulo);
   if(escrito===null)return;
   if(escrito.trim().toLowerCase()!==vvCloudPage.titulo.trim().toLowerCase()){status.textContent='No se quitó nada: el nombre no coincide.';return}
   try{
    const {error}=await cloudClient.rpc('vv_retirar_publicacion',{p_ruta:ruta,p_version:version});
    if(!error&&['encabezado','pie'].includes(ruta))delete window.vvMarcoPublicado[ruta];
    if(error)throw error;
    await cargarPublicadas();status.textContent='Se retiró la publicación. El sitio muestra su versión original.';
   }catch(error){status.textContent='No se pudo retirar: '+(vvNetworkHint(error)||'intenta de nuevo')}
  };
  // Recorta los stickers de la portada (borradores que se crearon antes de este arreglo).
  const vvArreglarStickers=()=>{
   if(!/printArt/.test(ed.getHtml()))return;
   const antes=vvRestoring;vvRestoring=true;
   try{for(const [sel,st] of vvStickerRules){const r=ed.Css.getRule(sel);if(r)r.addStyle(st);else ed.Css.setRule(sel,st)}}
   finally{vvRestoring=antes}
  };
  // Al cambiar de página el lienzo se vuelve a crear: se recargan sus estilos y tipografías.
  // ── Biblioteca común de imágenes ──
  // Lo que alguien sube se guarda en vv_editor_imagenes y aparece en todas las páginas,
  // aunque una página se reemplace o se recupere una copia vieja. Nadie la borra desde el editor.
  window.vvGuardarImagenBiblioteca=async(src,nombre,categoria)=>{
   if(alcanceWeb||!window.vvBibliotecaImagenes||!/^data:image\//.test(src||'')||window.vvBibliotecaImagenes.some(x=>x.src===src))return;
   const x={src,nombre:String(nombre||'Imagen').slice(0,200),categoria:categoria==='Logotipos'?'Logotipos':'Mis imágenes'};
   window.vvBibliotecaImagenes.push(x);
   const {error}=await cloudClient.from('vv_editor_imagenes').insert(x);
   if(error&&!/duplicate|23505/i.test((error.message||'')+(error.code||''))){window.vvBibliotecaImagenes=window.vvBibliotecaImagenes.filter(y=>y!==x);status.textContent='La imagen quedó en esta página, pero no se pudo guardar en la biblioteca común. Vuelve a subirla más tarde.'}
  };
  // Si una página trae imágenes subidas que aún no están en la biblioteca, se guardan ahí.
  const vvRescatarImagenes=()=>{for(const a of ed.AssetManager.getAll()){const c=a.get('category');if(['Mis imágenes','Logotipos'].includes(c))window.vvGuardarImagenBiblioteca(a.get('src'),a.get('name'),c)}};
  if(alcanceWeb)window.vvBibliotecaImagenes=[];
  else cloudClient.from('vv_editor_imagenes').select('nombre,categoria,src').order('creado').then(({data,error})=>{if(error)return;window.vvBibliotecaImagenes=data||[];renderAssetShelf();vvRescatarImagenes()},()=>{});
  // ── Semblanzas en el lienzo ──
  // Se muestran las de «Mi perfil» para ver el diseño real. No se guardan en la página:
  // el sitio las vuelve a leer de «Mi perfil», así cada persona sigue editando la suya.
  let vvPerfilesEditor=null;
  cloudClient.from('vv_perfiles_sitio').select('nombre_publico,rol_publico,pronombres,semblanza,foto,orden').order('orden',{ascending:true}).order('nombre_publico',{ascending:true})
   .then(({data})=>{vvPerfilesEditor=Array.isArray(data)?data:[];vvEquipoCanvas()},()=>{});
  const vvEquipoCanvas=()=>{
   if(token!==vvVisualToken||!ed.Canvas)return;const doc=ed.Canvas.getDocument();if(!doc||!vvPerfilesEditor?.length)return;
   if(!doc.getElementById('vv-equipo-vista-css')){const s=doc.createElement('style');s.id='vv-equipo-vista-css';s.textContent='[data-vv-equipo]>.vvb-persona:not([data-vv-vista]){display:none!important}[data-vv-vista]{pointer-events:none}.vv-equipo-auto{opacity:.92;outline:2px dashed #8a7fd0;outline-offset:6px}';doc.head.append(s)}
   const tarjetas=()=>vvPerfilesEditor.map(p=>{
    const a=doc.createElement('article');a.className='vvb-persona';a.setAttribute('data-vv-vista','');
    if(/^data:image\/(webp|jpeg|png);base64,/.test(p.foto||'')){const f=doc.createElement('img');f.src=p.foto;f.alt='';a.append(f)}
    else{const f=doc.createElement('span');f.className='vvb-persona-inicial';f.textContent=(p.nombre_publico||'?').trim().charAt(0).toUpperCase();a.append(f)}
    const h=doc.createElement('h3');h.textContent=p.nombre_publico||'';a.append(h);
    for(const [k,c] of [['pronombres','vvb-persona-pron'],['rol_publico','vvb-persona-rol'],['semblanza','']])if(p[k]){const x=doc.createElement('p');if(c)x.className=c;x.textContent=p[k];a.append(x)}
    return a;
   });
   const cajas=[...doc.querySelectorAll('[data-vv-equipo]')].filter(c=>!c.closest('.vv-equipo-auto'));
   doc.querySelectorAll('.vv-equipo-auto').forEach(n=>{if(cajas.length||vvRutaDe(vvCloudPage)!=='quienes-somos')n.remove()});
   for(const caja of cajas){caja.querySelectorAll('[data-vv-vista]').forEach(n=>n.remove());caja.append(...tarjetas());caja.title='Las semblanzas se editan en «Mi perfil» de cada persona. Aquí puedes cambiar el diseño de la sección.'}
   // Si «Quiénes somos» no tiene el bloque, el sitio agrega la sección al final: se muestra igual aquí.
   if(!cajas.length&&vvRutaDe(vvCloudPage)==='quienes-somos'){
    const w=ed.getWrapper()?.getEl();if(!w)return;let sec=w.querySelector(':scope>.vv-equipo-auto');
    if(!sec){sec=doc.createElement('section');sec.className='vvb vvb-sec vvb-papel vv-equipo-auto';sec.setAttribute('data-vv-vista','');sec.innerHTML='<h2 class="vvb-titulo">Quiénes <em>hacemos</em> Volcán Vivo</h2><p class="vvb-texto">Así se agrega sola al final del sitio. Para cambiar su lugar o su diseño, arrastra el bloque «Equipo del colectivo».</p>';w.append(sec)}
    let caja=sec.querySelector('.vvb-equipo');if(!caja){caja=doc.createElement('div');caja.className='vvb-equipo';sec.append(caja)}
    caja.replaceChildren(...tarjetas());
   }
  };
  let vvEquipoT=0;const vvEquipoPronto=()=>{clearTimeout(vvEquipoT);vvEquipoT=setTimeout(vvEquipoCanvas,300)};
  ed.on('component:add component:remove canvas:frame:load',vvEquipoPronto);
  vvTrasPagina=()=>{renderAssetShelf();vvEquipoPronto();if(window.vvBibliotecaImagenes)vvRescatarImagenes();vvArreglarStickers();pintarEstadoPublicacion();[50,400,1500].forEach(t=>setTimeout(()=>{if(token!==vvVisualToken)return;faqLienzo();vvFuentesCanvas();vvEncabezadoCanvas()},t))};
  const revisarTitulo29=()=>{if(vvBaseDe(vvCloudPage)==='quienes-somos'&&giro29())status.textContent=giro29()}
  ed.on('canvas:frame:load',()=>setTimeout(revisarTitulo29,400))
  ed.on('update',()=>{if(!vvRestoring)pintarEstadoPublicacion()});
  vvTrasPagina();
  cargarPublicadas().catch(()=>{});

  // ── Dos versiones por página ──
  // El sitio pregunta la edad al entrar. Cada página del sitio se diseña dos veces:
  // una para niñeces y adolescencias y otra para juventudes y personas adultas.
  const versionBox=document.createElement('div');versionBox.className='vv-version';versionBox.setAttribute('role','group');versionBox.setAttribute('aria-label','Versión de la página');
  add(versionBox,'span','Versión','vv-page-manager-label');
  const versionBtns={};
  for(const [v,icono] of [['ninez','🧒'],['general','🧑']]){
   const b=button(versionBox,icono+' '+vvVersiones[v],()=>cambiarVersion(v),'soft');b.dataset.version=v;versionBtns[v]=b;
  }
  pagebar.insertBefore(versionBox,pageSelect.nextSibling);
  const versionAviso=document.createElement('div');versionAviso.className='vv-version-aviso';actions.append(versionAviso);
  const pintarVersion=()=>{
   const v=vvVersionDe(vvCloudPage),sitio=!!vvRutaDe(vvCloudPage);
   versionBox.hidden=!sitio||!vvVersionesActivas;versionAviso.hidden=!sitio||!vvVersionesActivas;
   for(const [k,b] of Object.entries(versionBtns)){b.setAttribute('aria-pressed',String(k===v));b.classList.toggle('vv-version-activa',k===v)}
   root.classList.toggle('vv-version-ninez',sitio&&v==='ninez');
   versionAviso.textContent=sitio?'Estás diseñando la versión para '+vvVersiones[v].toLowerCase()+'. '+(v==='ninez'?'La ven quienes eligen «Niñeces» o «Adolescencias» al entrar al sitio.':'La ven quienes eligen «Juventudes», «Personas adultas» o «Explorar sin elegir».'):'';
  };
  // Muestra la página del sitio tal como la ve una niña, un niño o una adolescente, para usarla como punto de partida.
  const vistaInfantil=async ruta=>{const plantilla=await vvPublicTemplate();return new Promise((ok,fallo)=>{
   const catalog=JSON.stringify(vvPublicCatalog).replaceAll('<','\\u003c');
   let html=plantilla.replace('PUBLIC_DATA',()=>catalog);
   html=html.replace('\x3cscript>',()=>'\x3cscript>window.__vvEdadInicial=0;location.hash='+JSON.stringify('#/'+(ruta==='index'?'':ruta))+';');
   const f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.tabIndex=-1;f.style.cssText='position:fixed;left:-10000px;top:0;width:1280px;height:900px;border:0';
   document.body.append(f);
   try{const d=f.contentDocument;d.open();d.write(html);d.close()}catch(e){f.remove();fallo(e);return}
   setTimeout(()=>{try{const r=f.contentDocument.getElementById('root'),out=r?r.innerHTML:'';f.remove();out.trim()?ok(out):fallo(Error('la vista salió vacía'))}catch(e){f.remove();fallo(e)}},3600);
  })};
  const crearVersion=async(base,v)=>{
   const ruta=vvRutasSitio[base],slug=v==='ninez'?base+'-ninez':base;
   const titulo=(vvCloudPage.titulo||base).replace(/ · niñeces y adolescencias$/,'')+(v==='ninez'?' · niñeces y adolescencias':'');
   let markup;
   if(v==='ninez'){status.textContent='Preparando la versión para niñeces y adolescencias a partir de la que hoy muestra el sitio…';markup=await vistaInfantil(ruta)}
   else markup=base==='inicio'?vvHomeMarkup:vvPublicPages?.[ruta];
   if(!markup)throw Error('no hay una plantilla para esta página');
   const antes=ed.getProjectData();vvRestoring=true;let datos;
   try{ed.setStyle(base==='inicio'&&v==='general'?vvHomeStyles:vvPublicCss);ed.setComponents(markup);datos=ed.getProjectData()}
   finally{ed.loadProjectData(antes);vvRestoring=false;markSynced()}
   const {data,error}=await cloudClient.from('vv_diseno_paginas').insert({slug,titulo,datos,estado:'borrador',alcance:'general',proyecto_id:null}).select(vvPageColumns).single();
   if(error)throw error;
   vvCloudPages.push(data);return data;
  };
  const cambiarVersion=async v=>{
   if(!vvCloudPage||vvVersionDe(vvCloudPage)===v)return;
   const base=vvBaseDe(vvCloudPage);if(!vvRutasSitio[base])return;
   Object.values(versionBtns).forEach(b=>b.disabled=true);
   try{
    clearTimeout(vvVisualAutosaveTimer);
    if(vvCloudDirty&&await saveCloudPage(false)===false)return;
    const slug=v==='ninez'?base+'-ninez':base;
    const destino=vvCloudPages.find(page=>page.slug===slug)||await crearVersion(base,v);
    if(!await switchCloudPage(destino))return;
    status.textContent='Estás en la versión para '+vvVersiones[v].toLowerCase()+' de «'+destino.titulo.replace(/ · niñeces y adolescencias$/,'')+'».';
   }catch(error){status.textContent='No se pudo abrir esa versión: '+(vvNetworkHint(error)||'intenta de nuevo')}
   finally{Object.values(versionBtns).forEach(b=>b.disabled=false);pintarVersion()}
  };
  const trasPaginaAntes=vvTrasPagina;let estadoWebDe='';vvTrasPagina=()=>{trasPaginaAntes();pintarVersion();if(alcanceWeb&&vvCloudPage&&estadoWebDe!==vvCloudPage.id){estadoWebDe=vvCloudPage.id;leerEstadoWeb()}};
  pintarVersion();

  // ── Inicio con el diseño nuevo ──
  // Si el Inicio abierto aún es la portada anterior, ofrece cambiarlo a la propuesta orgánica (con volcanes).
  // Antes guarda una copia de respaldo; el sitio no cambia hasta publicar.
  const avisoInicio=document.createElement('div');avisoInicio.className='vv-aviso-inicio';avisoInicio.hidden=true;avisoInicio.setAttribute('role','note');
  pagebar.after(avisoInicio);
  const pintarAvisoInicio=()=>{
   const esInicio=vvCloudPage&&vvCloudPage.slug==='inicio';
   avisoInicio.hidden=!esInicio||ed.getHtml().includes('vvb-portada');
   if(avisoInicio.hidden)return;
   avisoInicio.replaceChildren();
   add(avisoInicio,'span','Este Inicio todavía tiene la portada anterior.');
   button(avisoInicio,'✿ Cambiar al diseño nuevo',async()=>{
    if(!confirm('Inicio tendrá el diseño nuevo con los volcanes de Colima. El diseño actual se guardará en sus copias de respaldo. El sitio no cambia hasta que publiques. ¿Continuar?'))return;
    try{
     clearTimeout(vvVisualAutosaveTimer);if(vvCloudDirty&&await saveCloudPage(false)===false)return;
     await saveVersion(vvCloudPage.id,ed.getProjectData(),'Respaldo antes del diseño nuevo de Inicio');
     ed.setStyle('body{margin:0;background:#fcf6e7;color:#2b2552;font-family:Inter,Arial,sans-serif}');ed.setComponents(vvPlantillaInicio);
     vvCloudDirty=true;if(await saveCloudPage(false)===false)return;
     vvTrasPagina();status.textContent='Listo: Inicio tiene el diseño nuevo. Cambia fotos y textos, y presiona 🌐 Publicar cuando esté listo.';
    }catch(error){status.textContent='No se pudo cambiar el diseño: '+(vvNetworkHint(error)||'intenta de nuevo')}
   },'soft');
  };
  const trasPaginaInicio=vvTrasPagina;vvTrasPagina=()=>{trasPaginaInicio();pintarAvisoInicio()};
  pintarAvisoInicio();
  if(!alcanceWeb)cloudClient.from('vv_sitio_publicado').select('ruta,html,css').in('ruta',['encabezado','pie']).then(r=>{for(const x of r?.data||[])window.vvMarcoPublicado[x.ruta]={html:x.html,css:x.css};vvEncabezadoCanvas()}).catch(()=>{});
  if(!alcanceWeb)cloudClient.from('vv_sitio_ajustes').select('valor').eq('clave','menu').maybeSingle().then(r=>{if(Array.isArray(r?.data?.valor)){window.vvMenuSitioEditor=r.data.valor;vvEncabezadoCanvas()}}).catch(()=>{});

  // ── Menú del sitio ──
  // Coordinación general decide qué páginas aparecen en el menú, con qué nombre y en qué orden.
  // Se guarda en vv_sitio_ajustes; el sitio lo lee al abrir, sin volver a subir nada a Codeberg.
  const vvMenuInicial=[{ruta:'index',texto:'Inicio'},{ruta:'quienes-somos',texto:'Quiénes somos'},{ruta:'proyectos',texto:'Proyectos'}];
  const vvPaginasConocidas=[['index','Inicio'],['quienes-somos','Quiénes somos'],['proyectos','Proyectos'],['sumate','Súmate'],['parques-vivos','Parques Vivos'],['cartografia','Cartografía viva'],['observatorio','Observatorio'],['saberes','Saberes compartidos']];
  const abrirMenuSitio=async()=>{
   let actual=vvMenuInicial;
   try{const r=await cloudClient.from('vv_sitio_ajustes').select('valor').eq('clave','menu').maybeSingle();if(!r.error&&Array.isArray(r.data?.valor))actual=r.data.valor}catch{}
   await cargarPublicadas().catch(()=>{});
   const opciones=new Map(vvPaginasConocidas.map(([ruta,texto])=>[ruta,texto]));
   vvCloudPages.filter(pg=>pg.alcance!=='proyecto'&&vvVersionDe(pg)==='general'&&['contacto'].includes(pg.slug)).forEach(pg=>{const r=vvRutaDe(pg);if(r&&!opciones.has(r))opciones.set(r,pg.titulo)});
   const filas=[...actual.filter(x=>opciones.has(x.ruta)).map(x=>({...x,activa:true})),...[...opciones].filter(([r])=>!actual.some(x=>x.ruta===r)).map(([ruta,texto])=>({ruta,texto,activa:false}))];
   const d=document.createElement('dialog');d.className='vv-respaldos vv-menu-sitio';document.body.append(d);
   add(d,'h3','Menú del sitio');
   add(d,'p','Marca las páginas que quieres mostrar en el menú, cambia su nombre y ordénalas con las flechas. Una página marcada que todavía no está publicada muestra su versión original o queda fuera si es nueva.');
   const lista=add(d,'ol');
   const pintar=()=>{
    lista.replaceChildren();
    filas.forEach((f,i)=>{
     const li=add(lista,'li');li.className='vv-menu-fila';
     const caja=document.createElement('input');caja.type='checkbox';caja.checked=f.activa;caja.disabled=f.ruta==='index';caja.setAttribute('aria-label','Mostrar en el menú');caja.onchange=()=>{f.activa=caja.checked};
     const texto=document.createElement('input');texto.type='text';texto.value=f.texto;texto.maxLength=30;texto.setAttribute('aria-label','Nombre en el menú');texto.oninput=()=>{f.texto=texto.value};
     const pub=vvPublicadas[f.ruta+'|general'],nueva=!vvPaginasConocidas.some(([r])=>r===f.ruta);
     const estado=add(li,'span',pub?'Publicada':nueva?'Sin publicar':'Versión original','vv-menu-estado');
     li.prepend(caja,texto);li.append(estado);
     const mover=add(li,'span','','vv-menu-mover');
     const arriba=button(mover,'↑',()=>{if(i>0){[filas[i-1],filas[i]]=[filas[i],filas[i-1]];pintar()}},'soft');arriba.setAttribute('aria-label','Subir');arriba.disabled=i===0;
     const abajo=button(mover,'↓',()=>{if(i<filas.length-1){[filas[i+1],filas[i]]=[filas[i],filas[i+1]];pintar()}},'soft');abajo.setAttribute('aria-label','Bajar');abajo.disabled=i===filas.length-1;
    });
   };
   pintar();
   const acciones=add(d,'div','','vv-menu-acciones');
   button(acciones,'💾 Guardar menú',async()=>{
    const menu=filas.filter(f=>f.activa||f.ruta==='index').map(f=>({ruta:f.ruta,texto:(f.texto||'').trim().slice(0,30)||opciones.get(f.ruta)}));
    const sinPublicar=menu.filter(f=>!vvPaginasConocidas.some(([r])=>r===f.ruta)&&!vvPublicadas[f.ruta+'|general']);
    if(sinPublicar.length&&!confirm('Estas páginas nuevas todavía no están publicadas y no aparecerán hasta que las publiques: '+sinPublicar.map(f=>f.texto).join(', ')+'. ¿Guardar de todos modos?'))return;
    const {error}=await cloudClient.rpc('vv_guardar_menu_sitio',{p_menu:menu});
    if(error){status.textContent='No se pudo guardar el menú: '+(vvNetworkHint(error)||'intenta de nuevo');return}
    d.close();status.textContent='Menú guardado. El sitio lo muestra en cuanto alguien lo abre o recarga.';
   });
   button(acciones,'Cerrar',()=>d.close(),'soft');
   d.addEventListener('close',()=>d.remove());d.showModal();
  };
  if(vvPuedePublicar){const b=button(publishTools,'☰ Menú del sitio',abrirMenuSitio,'soft');b.title='Elegir qué páginas aparecen en el menú del sitio y en qué orden';b.setAttribute('aria-label','Menú del sitio')}
  const nuevaProyecto=button(pagebar,'＋ Página de proyecto',()=>createCloudPage('proyecto'),'soft');
  const nuevaInicio=button(pagebar,'＋ Propuesta de Inicio',()=>createCloudPage('inicio'),'soft');nuevaInicio.title='Crear una página de prueba con secciones para Inicio, sin cambiar el Inicio actual';
  // Copia el diseño abierto al Inicio. Antes guarda una copia de respaldo del Inicio.
  const usarInicio=button(pagebar,'⇄ Usar este diseño como Inicio',async()=>{
   const inicio=vvCloudPages.find(pg=>pg.slug==='inicio');
   if(!inicio||!vvCloudPage||vvCloudPage.id===inicio.id){status.textContent='Abre primero la propuesta que quieres usar como Inicio.';return}
   if(!confirm('El diseño de «'+vvCloudPage.titulo+'» reemplazará el borrador de Inicio. El Inicio actual se guardará en sus copias de respaldo. El sitio no cambia hasta que publiques Inicio. ¿Continuar?'))return;
   try{
    clearTimeout(vvVisualAutosaveTimer);if(vvCloudDirty&&await saveCloudPage(false)===false)return;
    const actual=await cloudClient.from('vv_diseno_paginas').select('datos,actualizado').eq('id',inicio.id).single();if(actual.error)throw actual.error;
    await saveVersion(inicio.id,actual.data.datos,'Respaldo antes de usar «'+vvCloudPage.titulo+'» como Inicio');
    const {data,error}=await cloudClient.from('vv_diseno_paginas').update({datos:ed.getProjectData()}).eq('id',inicio.id).eq('actualizado',actual.data.actualizado).select(vvPageColumns).single();if(error)throw error;
    vvCloudPages=vvCloudPages.map(pg=>pg.id===data.id?data:pg);if(!await switchCloudPage(data))return;
    status.textContent='Listo: Inicio tiene el nuevo diseño. Revísalo y presiona 🌐 Publicar cuando quieras que se vea en el sitio.';
   }catch(error){status.textContent='No se pudo copiar el diseño: '+(vvNetworkHint(error)||'intenta de nuevo')}
  },'soft');nuevaProyecto.title='Crear una página de proyecto con fotos de talleres, resultados y actividades';

  // ── Barras compactas ──
  // Botones con icono y nombre corto (el nombre completo queda como descripción al pasar el cursor).
  // Las acciones de página menos usadas van en «⋯ Más», y la guía en «？ Ayuda».
  const vvIconos={
   'Cerrar sesión':['⏻ Salir','Cerrar sesión'],'Volver a mi inicio':['⌂ Mi inicio','Volver a mi inicio'],'Volver al panel':['⌂ Panel','Volver al panel'],
   '↺ Copias de respaldo':['↺ Copias','Ver y recuperar versiones anteriores de esta página'],'+ Nueva página':['＋ Nueva','Crear una página nueva'],
   'Renombrar':['✎ Renombrar','Cambiar el nombre de esta página'],'Duplicar':['⧉ Duplicar','Hacer una copia de esta página'],'Eliminar página':['🗑 Eliminar página','Eliminar esta página'],
   '＋ Traer al editor':['＋ Traer al editor','Traer al editor la página del sitio elegida'],'Ver sitio completo ↗':['🌎 Ver sitio completo','Abrir el sitio entero con tu borrador, sin publicarlo'],
   'Mover libremente':['✥ Mover','Mover libremente el elemento seleccionado'],'Eliminar elemento':['🗑 Borrar','Borrar el elemento seleccionado'],
   'Vista previa ↗':['👁 Vista previa','Ver este borrador en otra pestaña'],'Guardar borrador':['💾 Guardar','Guardar ahora y crear una copia de respaldo'],
   'Publicar en el sitio':['🌐 Publicar página','Publicar esta página en el sitio de Volcán Vivo'],'Retirar del sitio':['🚫 Quitar esta página del sitio público','Dejar de mostrarla en el sitio (no deshace cambios del borrador)']
  };
  for(const b of root.querySelectorAll('button')){const m=vvIconos[b.textContent.trim()];if(m&&!(alcanceWeb&&['Vista previa ↗','Guardar borrador'].includes(b.textContent.trim()))){rotular(b,m[0]);b.title=b.title||m[1];b.setAttribute('aria-label',m[1])}}
  const mas=document.createElement('details');mas.className='vv-mas';
  const masTitulo=rotular(add(mas,'summary',''),'Más','ellipsis');masTitulo.title='Más acciones de página';
  const masCaja=add(mas,'div','','vv-mas-caja');
  const marcoEnc=button(pagebar,'🧭 Encabezado del sitio',()=>abrirMarco('encabezado'),'soft');marcoEnc.title='Diseñar el encabezado que se usa en todas las páginas';
  const marcoPie=button(pagebar,'▁ Pie del sitio',()=>abrirMarco('pie'),'soft');marcoPie.title='Diseñar el pie que se usa en todas las páginas';
  for(const el of [marcoEnc,marcoPie,retireButton,nuevaInicio,usarInicio,nuevaProyecto,pageRename,pageDuplicate,pageDelete,templateSelect,pageImport,sitePreviewSelect,sitePreviewButton])masCaja.append(el);
  pagebar.append(mas);mas.hidden=!!alcanceWeb;
  document.addEventListener('click',e=>{if(mas.open&&!mas.contains(e.target))mas.open=false});
  // Se abre debajo de las barras, para no tapar Guardar ni Publicar.
  const ubicarMas=()=>{if(!mas.open)return;const y=Math.max(pagebar.getBoundingClientRect().bottom,toolbar.getBoundingClientRect().bottom)+6,x=mas.getBoundingClientRect();
   masCaja.style.setProperty('--mas-y',y+'px');masCaja.style.setProperty('--mas-x',Math.max(8,Math.min(x.left,innerWidth-masCaja.offsetWidth-8))+'px')};
  mas.addEventListener('toggle',ubicarMas);window.addEventListener('resize',ubicarMas);
  // Al elegir una acción, el menú se cierra para no tapar la barra.
  masCaja.addEventListener('click',e=>{if(e.target.closest('button'))mas.open=false});
  rotular(help.querySelector('summary'),'Ayuda','circle-help');help.classList.add('vv-ayuda');pagebar.append(help);
  warning.textContent='';warning.classList.add('vv-nota-vacia');

  // ── Copias de respaldo ──
  // Lista las copias guardadas de la página abierta. Se pueden ver en otra pestaña o recuperar.
  // Antes de recuperar se guarda una copia del borrador actual, así nada se pierde.
  const backupButton=button(pagebar,alcanceWeb?'Historial':'↺ Copias de respaldo',()=>abrirRespaldos(),'soft');pagebar.insertBefore(backupButton,pageAdd);backupButton.classList.add('vv-boton-respaldos');
  backupButton.title='Ver y recuperar versiones anteriores de esta página';
  const htmlDeDatos=datos=>{
   const actual=ed.getProjectData();vvRestoring=true;
   try{ed.loadProjectData(datos||{});return {html:ed.getHtml(),css:ed.getCss()}}
   finally{ed.loadProjectData(actual);vvRestoring=false}
  };
  const verDatos=(datos,titulo)=>{
   const {html,css}=htmlDeDatos(asegurarDatosProyecto(datos));if(alcanceWeb){vistaProyecto(html,css,titulo);return}const w=window.open('','_blank');
   if(!w){status.textContent='El navegador bloqueó la ventana. Permite ventanas emergentes y vuelve a intentarlo.';return}
   const fuentes=[...document.querySelectorAll('style')].map(x=>x.textContent).join('\n').match(/@font-face\{[^}]*\}/g)||[];
   w.document.open();w.document.write('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+titulo.replace(/[<>&]/g,'')+'</title><style>'+fuentes.join('')+'body{margin:0}'+css+'</style></head><body><div style="position:sticky;top:0;z-index:99;background:#d7cdf3;color:#13261f;font:600 15px/1.4 Inter,system-ui,sans-serif;padding:8px 16px;border-bottom:2px solid #17463b">'+titulo.replace(/[<>&]/g,'')+'. Es una copia de respaldo: no está publicada.</div>'+html+'</body></html>');w.document.close();
  };
  const abrirRespaldos=async()=>{
   if(!vvCloudPage)return;
   const pagina=vvCloudPage;
   const {data,error}=await cloudClient.from('vv_diseno_versiones').select('id,numero,nota,creado,creado_por').eq('pagina',pagina.id).order('numero',{ascending:false}).limit(40);
   if(error){status.textContent='No se pudieron leer las copias: '+(vvNetworkHint(error)||'intenta de nuevo');return}
   const d=document.createElement('dialog');d.className='vv-respaldos';document.body.append(d);
   add(d,'h3',(alcanceWeb?'Historial de «':'Copias de respaldo de «')+pagina.titulo+'»');
   add(d,'p',alcanceWeb?'Los cambios con fecha y autoría se conservan en el historial. Revertir solo cambia el borrador.':data?.length?'La más reciente va primero. «Ver» la abre en otra pestaña. «Recuperar» la vuelve a poner en el editor; antes se guarda una copia de lo que tienes ahora.':'Esta página todavía no tiene copias de respaldo. Se crean al presionar «Guardar borrador», cada cierto tiempo mientras editas y cuando dos personas editan al mismo tiempo.');
   const lista=add(d,'ol');
   let autores={};if(alcanceWeb){try{autores=await revisionProyecto('autores')||{}}catch{}}
   for(const v of data||[]){
    const li=add(lista,'li');
    const fecha=new Date(v.creado).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'});
    add(li,'strong','Copia '+v.numero+' · '+fecha);add(li,'span',(v.nota||'Sin nota')+(alcanceWeb?' · '+(autores[v.creado_por]||'Autoría anterior no disponible'):''));
    const fila=add(li,'div');
    const leer=async()=>{const r=await cloudClient.from('vv_diseno_versiones').select('datos').eq('id',v.id).single();if(r.error)throw r.error;return r.data.datos};
    button(fila,'Ver ↗',async()=>{try{verDatos(await leer(),'Copia '+v.numero+' de «'+pagina.titulo+'» · '+fecha)}catch(e){status.textContent='No se pudo abrir la copia: '+(vvNetworkHint(e)||'intenta de nuevo')}},'soft');
    button(fila,alcanceWeb?'Revertir a esta versión':'Recuperar',async()=>{
     if(alcanceWeb){
      try{
       if(!await vvPreguntarEnPagina('Se crea otro borrador; no cambia lo publicado.','Sí, revertir','¿Revertir a esta versión?'))return;
       clearTimeout(vvVisualAutosaveTimer);if(saving29&&await saving29===false)return;
       if(hasRealChanges())throw Error('Guarda primero los cambios pendientes.');
       await revisionProyecto('revertir',{p_copia:v.id});d.close();await loadCloudPage();status.textContent='Borrador restaurado. No se publicó.';
      }catch(e){status.textContent='No se pudo revertir: '+(e.message||'vuelve a intentar');d.close()}
      return;
     }
     if(!confirm('Se pondrá en el editor la copia '+v.numero+' ('+fecha+'). Lo que tienes ahora se guardará antes como copia de respaldo. ¿Recuperar?'))return;
     try{
      const datos=await leer();clearTimeout(vvVisualAutosaveTimer);
      await saveVersion(pagina.id,ed.getProjectData(),'Respaldo antes de recuperar la copia '+v.numero);
      vvRestoring=true;try{ed.loadProjectData(datos||{})}finally{vvRestoring=false}
      vvCloudDirty=true;if(await saveCloudPage(false)===false)return;
      d.close();status.textContent='Se recuperó la copia '+v.numero+'. Lo que tenías antes quedó guardado como copia de respaldo.';
     }catch(e){status.textContent='No se pudo recuperar: '+(vvNetworkHint(e)||'intenta de nuevo')}
    });
   }
   button(d,'Cerrar',()=>d.close(),'soft');
   d.addEventListener('close',()=>d.remove());d.showModal();
  };

 }).catch(error=>{
  if(token!==vvVisualToken)return;
  status.textContent='No se pudo iniciar el editor. Revisa tu conexión y vuelve a intentarlo.';reintentar28.hidden=false;
  warning.textContent='La portada y el panel siguen protegidos. Esta vista de prueba no guarda ni publica cambios si el editor no carga.';
 });
}
window.__vvEditorVisualReal=editorVisual;
