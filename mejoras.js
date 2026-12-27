/* OBRA·OS · Mejoras publicadas por Claude.
   Este archivo se carga después del programa (index.html).
   Aquí van los cambios nuevos sin tener que volver a subir el programa entero. */
(function(){
  window.OBRAOS_MEJORAS = "27/12/2026 · inicio nuevo con menú lateral · calendario limpio";

  /* ============ INICIO NUEVO ============ */
  var FRASES=[
    "Hoy también construimos algo bonito.",
    "Lo bien hecho no se nota: se siente.",
    "Cada detalle cuidado es una obra que habla por nosotras.",
    "Paso a paso, la obra se levanta.",
    "Un buen día de obra empieza con una buena lista.",
    "La calma también es una forma de avanzar.",
    "Hacemos espacios donde la gente quiere quedarse.",
    "Lo pequeño, bien resuelto, lo cambia todo.",
    "Hoy, una cosa menos y un detalle más.",
    "Construir es escuchar antes de levantar.",
    "Equipo que se cuida, obra que sale bien.",
    "La luz, el material y el tiempo: nuestro oficio.",
    "Orden en la obra, calma en la cabeza.",
    "Todo lo grande empezó como una idea pequeña.",
    "Hoy toca hacerlo sencillo y hacerlo bien.",
    "Cada obra entregada es una casa que empieza.",
    "Mirar dos veces, cortar una.",
    "El cliente recuerda cómo se sintió, no solo lo que vio.",
    "La constancia construye más que la prisa.",
    "Un espacio bonito empieza con una decisión clara.",
    "Lo natural también se diseña.",
    "Que hoy salga algo de lo que estemos orgullosas.",
    "Menos ruido, más oficio.",
    "Cuidar el proceso es cuidar el resultado.",
    "Buena semana para hacer las cosas bien.",
    "Detrás de cada acabado hay un equipo.",
    "Hoy avanzamos un poco más.",
    "La belleza está en lo bien terminado.",
    "Una obra bien coordinada se nota en el silencio.",
    "Gracias por cuidar cada detalle."
  ];
  var PAL=["#3f7d8c","#6f5a9a","#c98a3c","#4a7a4f","#a0675a","#5b6f8f","#8a867d"];
  var DIAS=["DOMINGO","LUNES","MARTES","MIÉRCOLES","JUEVES","VIERNES","SÁBADO"];
  var DCORTO=["DOM","LUN","MAR","MIÉ","JUE","VIE","SÁB"];
  var MESES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  var BV={sem:0};

  function e(s){try{return esc(s);}catch(_){return String(s||"").replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}}
  function iso(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
  function yo(){try{return getUser()||"";}catch(_){return "";}}
  function admin(){try{return isAdminUser(yo());}catch(_){return false;}}
  function activas(){try{return (OBRAS||[]).filter(function(o){return (o.status||"")==="En curso";});}catch(_){return [];}}
  function color(code){var a=activas();for(var i=0;i<a.length;i++)if(a[i].code===code)return PAL[i%PAL.length];return "#b0aca3";}
  function nombreObra(code){if(!code)return "Oficina";try{return tObraName(code);}catch(_){return code;}}
  function hecha(t){try{return gtEstado(t)==="Hecho";}catch(_){return (t.data||{}).estado==="Hecho";}}
  function misTareas(){var me=yo(),ad=admin();
    return (typeof GTASKS!=="undefined"?GTASKS:[]).filter(function(t){if(hecha(t))return false;if(ad)return true;try{return getAssignees(t).indexOf(me)>=0;}catch(_){return false;}});}
  var MENUD=["de","del","la","las","el","los","y","e","para","con","en","a"];
  var PROPIOS={"campoamor":"Campoamor","marqués":"Marqués","marques":"Marqués","salamanca":"Salamanca","emilio":"Emilio","innit":"INNIT","ecoalf":"ECOALF","valencia":"Valencia","gran":"Gran","vía":"Vía","via":"Vía","karol":"Karol","goya":"Goya","mallorca":"Mallorca","viriato":"Viriato","madrid":"Madrid","alexia":"Alexia","osuna":"Osuna","alameda":"Alameda","conforma":"Conforma","design":"Design","cement":"Cement","carpinteria":"carpintería"};
  function bonito(n){n=String(n||"").trim();if(n!==n.toUpperCase()||!/[A-ZÁÉÍÓÚÑ]/.test(n))return n;
    var r=n.toLowerCase().split(/(\s+)/).map(function(w){if(/^\s+$/.test(w))return w;var k=w.replace(/[^a-záéíóúñü]/g,"");return PROPIOS[k]?w.replace(k,PROPIOS[k]):w;}).join("");
    return r.charAt(0).toUpperCase()+r.slice(1);}
  function iniciales(n){n=String(n||"");if(/^Practicante\s*(\d)/i.test(n))return "P"+RegExp.$1;return n.slice(0,2).toUpperCase();}

  function css(){if(document.getElementById("bvCss"))return;var st=document.createElement("style");st.id="bvCss";st.textContent=
    "#bv{text-transform:none;max-width:1080px;margin:0 auto;padding:34px 28px 10px;color:#1c1b19}"
   +"#bv *{text-transform:none}"
   +".bv-ed{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding-bottom:24px;border-bottom:1px solid #1c1b19}"
   +".bv-g{font-family:Georgia,'Times New Roman',serif;font-size:50px;line-height:1.05;font-weight:400;letter-spacing:-.01em}"
   +".bv-g em{font-style:italic}"
   +".bv-q{font-family:Georgia,serif;font-style:italic;font-size:18px;color:#55524c;margin-top:14px}"
   +".bv-r{text-align:right;font-size:11.5px;letter-spacing:.16em;color:#8a867d;line-height:1.9;white-space:nowrap}"
   +".bv-r b{display:block;font-size:28px;letter-spacing:0;color:#1c1b19;font-family:Georgia,serif;font-weight:400}"
   +".bv-h{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;letter-spacing:.14em;font-weight:600;color:#8a867d;margin:34px 0 12px}"
   +".bv-h button{background:none;border:0;font:inherit;color:#8a867d;cursor:pointer;font-size:15px;padding:0 6px;letter-spacing:0}"
   +".bv-wk{display:grid;grid-template-columns:repeat(7,1fr);border-top:1px solid #dcd8cf;border-bottom:1px solid #dcd8cf}"
   +".bv-d{padding:14px 6px;text-align:center;border-right:1px solid #ebe8e1;cursor:pointer;background:none;border-top:0;border-bottom:0;border-left:0;font:inherit;color:inherit}"
   +".bv-d:last-child{border-right:0}.bv-d:hover{background:#f6f4ef}"
   +".bv-d .n{font-size:11px;letter-spacing:.12em;color:#8a867d}"
   +".bv-d .num{font-size:21px;font-weight:500;margin:4px auto 8px;width:38px;height:38px;line-height:38px;border-radius:50%}"
   +".bv-d.hoy .num{background:#1c1b19;color:#fff}"
   +".bv-d .dots{height:6px;display:flex;justify-content:center;gap:4px}.bv-d .dots i{width:6px;height:6px;border-radius:50%;display:inline-block}"
   +".bv-d .c{font-size:11.5px;color:#8a867d;margin-top:6px;min-height:14px}"
   +".bv-ob{display:grid;grid-template-columns:repeat(3,1fr);column-gap:28px}"
   +"@media(max-width:820px){.bv-ob{grid-template-columns:1fr 1fr}.bv-g{font-size:40px}}"
   +".bv-o{display:flex;align-items:center;gap:12px;padding:15px 2px;border-bottom:1px solid #e3e0d8;font-size:15px;cursor:pointer;background:none;border-top:0;border-left:0;border-right:0;font-family:inherit;color:inherit;text-align:left}"
   +".bv-o:hover{background:#f6f4ef}.bv-o i{width:8px;height:8px;border-radius:50%;flex:none;display:inline-block}.bv-o span{margin-left:auto;color:#b0aca3}"
   +".bv-mas{margin:18px 0 8px;background:none;border:0;font:inherit;font-size:13px;color:#55524c;text-decoration:underline;cursor:pointer;padding:0}"
   +"#bvOv{position:fixed;inset:0;background:rgba(28,27,25,.32);z-index:9998;display:none}"
   +"#bvSh{position:fixed;right:24px;top:24px;bottom:24px;width:min(470px,calc(100vw - 48px));background:#fff;border-radius:18px;box-shadow:0 20px 50px rgba(0,0,0,.25);padding:22px 24px;display:none;flex-direction:column;z-index:9999;text-transform:none;color:#1c1b19;font-family:inherit}"
   +"#bvSh .x{position:absolute;right:16px;top:12px;background:none;border:0;font-size:20px;color:#8a867d;cursor:pointer}"
   +"#bvSh .dn{font-size:11.5px;letter-spacing:.12em;color:#8a867d}#bvSh .dt{font-size:24px;font-weight:600;margin-top:2px}#bvSh .ds{font-size:13px;color:#7a766e;margin-top:2px}"
   +"#bvSh .lst{overflow:auto;flex:1;margin-top:6px}"
   +"#bvSh .og{margin-top:18px;font-size:11.5px;letter-spacing:.1em;color:#55524c;font-weight:700;display:flex;align-items:center;gap:7px}#bvSh .og i{width:8px;height:8px;border-radius:50%;display:inline-block}"
   +"#bvSh .tk{display:flex;align-items:flex-start;gap:11px;padding:10px 0;border-bottom:1px solid #f0ede7;font-size:14px}"
   +"#bvSh .tk input{width:18px;height:18px;margin-top:1px;accent-color:#1c1b19;flex:none}"
   +"#bvSh .tk .w{margin-left:auto;font-size:11px;font-weight:700;color:#7a766e;background:#f3f0ea;border-radius:6px;padding:2px 6px;flex:none}"
   +"#bvSh .tk.done span.t{text-decoration:line-through;color:#a4a097}"
   +"#bvSh .vac{color:#8a867d;font-size:14px;margin-top:22px}"
   +"#bvSh .bts{display:flex;gap:10px;padding-top:16px}#bvSh .bts button{flex:1;border:1px solid #d9d5cc;border-radius:10px;padding:11px;font:inherit;font-size:14px;font-weight:600;background:#fff;cursor:pointer;color:#1c1b19}#bvSh .bts button.k{background:#1c1b19;color:#fff;border-color:#1c1b19}"
   +"#home.bv-on>.hero{display:none}"
   +"#home.bv-on{padding-left:64px}"
   +"#home.bv-on .obras .obras-head{display:none}"
   +"body.bv-home #menuHam,body.bv-home .home-logout,body.bv-home #btnPerms{display:none!important}"
   +"#bvSide{position:fixed;left:0;top:0;bottom:0;width:64px;background:#1c1b19;display:flex;flex-direction:column;align-items:center;padding:calc(16px + env(safe-area-inset-top)) 0 calc(14px + env(safe-area-inset-bottom));gap:4px;z-index:50;text-transform:none}"
   +"#bvSide .lg{color:#fff;font-weight:800;font-size:12.5px;letter-spacing:.12em;margin:0 0 16px}"
   +"#bvSide button{width:42px;height:42px;border:0;border-radius:10px;background:none;color:#bdb9b0;display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative}"
   +"#bvSide button:hover{background:#2a2826;color:#fff}#bvSide button.on{background:#33312d;color:#fff}"
   +"#bvSide button svg{width:20px;height:20px}"
   +"#bvSide button span{position:absolute;left:52px;top:50%;transform:translateY(-50%);background:#1c1b19;color:#fff;font-size:12.5px;padding:5px 9px;border-radius:7px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .15s}"
   +"#bvSide button:hover span{opacity:1}"
   +"#bvSide .sp{flex:1}"
   +".bv-lk{display:flex;gap:22px;align-items:center}"
   +"#home.bv-on .obras.bv-cerrado #obrasBody{display:none}"
   +"#home.bv-on .obras .obras-head h2{display:none}";
   document.head.appendChild(st);}

  function lunes(off){var d=new Date();d.setHours(0,0,0,0);var w=(d.getDay()+6)%7;d.setDate(d.getDate()-w+7*(off||0));return d;}
  function semanaHtml(){var L=lunes(BV.sem),hoy=iso(new Date()),T=misTareas(),h="";
    for(var i=0;i<7;i++){var d=new Date(L);d.setDate(L.getDate()+i);var k=iso(d);
      var ts=T.filter(function(t){return ((t.data||{}).fecha||"")===k;});
      var cods=[];ts.forEach(function(t){var c=(t.data||{}).obraCode||"";if(cods.indexOf(c)<0)cods.push(c);});
      h+='<button class="bv-d'+(k===hoy?' hoy':'')+'" onclick="bvDia(\''+k+'\')"><div class="n">'+DCORTO[d.getDay()]+'</div><div class="num">'+d.getDate()+'</div><div class="dots">'+cods.slice(0,4).map(function(c){return '<i style="background:'+color(c)+'"></i>';}).join("")+'</div><div class="c">'+(ts.length?ts.length+(ts.length>1?" cosas":" cosa"):"")+'</div></button>';}
    return h;}
  function obrasHtml(){var a=activas();if(!a.length)return '<div style="color:#8a867d;font-size:14px;padding:12px 0">No hay obras en curso ahora mismo.</div>';
    return a.map(function(o,i){return '<button class="bv-o" onclick="bvObra(\''+e(o.code)+'\')"><i style="background:'+PAL[i%PAL.length]+'"></i>'+e(bonito(o.name))+'<span>›</span></button>';}).join("");}
  function render(){var home=document.getElementById("home");if(!home)return;css();
    var ofic=false;try{ofic=esOficina();}catch(_){}
    home.classList.add("bv-on");lado();vigila();
    var sec=home.querySelector("section.obras");
    if(sec&&!ofic&&!sec.dataset.bvInit){sec.classList.add("bv-cerrado");sec.dataset.bvInit="1";}
    var bv=document.getElementById("bv");
    if(!bv){bv=document.createElement("div");bv.id="bv";if(sec)home.insertBefore(bv,sec);else home.appendChild(bv);}
    var d=new Date(),hr=d.getHours();var sal=hr<14?"Buenos días":(hr<21?"Buenas tardes":"Buenas noches");
    var doy=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);var fr=FRASES[doy%FRASES.length];
    var nom=yo().split(" ")[0]||"";var n=activas().length;
    var L=lunes(BV.sem),Lf=new Date(L);Lf.setDate(L.getDate()+6);
    var titSem=BV.sem===0?"ESTA SEMANA":(L.getDate()+" "+MESES[L.getMonth()]+" – "+Lf.getDate()+" "+MESES[Lf.getMonth()]).toUpperCase();
    bv.innerHTML='<div class="bv-ed"><div><div class="bv-g">'+sal+',<br><em>'+e(nom)+'.</em></div><div class="bv-q">'+e(fr)+'</div></div>'
      +'<div class="bv-r">'+DIAS[d.getDay()]+'<b>'+d.getDate()+' '+MESES[d.getMonth()]+'</b>'+n+' OBRA'+(n===1?'':'S')+' EN CURSO</div></div>'
      +'<div class="bv-h"><span>'+titSem+'</span><span><button onclick="bvSem(-1)" title="Semana anterior">‹</button><button onclick="bvSem(1)" title="Semana siguiente">›</button></span></div>'
      +'<div class="bv-wk">'+semanaHtml()+'</div>'
      +'<div class="bv-h"><span>OBRAS EN CURSO</span></div><div class="bv-ob">'+obrasHtml()+'</div>'
      +(sec&&!ofic?'<div class="bv-lk"><button class="bv-mas" onclick="bvTodas()">'+(sec.classList.contains("bv-cerrado")?"Ver todas las obras":"Ocultar todas las obras")+'</button>'+(document.getElementById("btnNewObra")&&document.getElementById("btnNewObra").style.display!=="none"?'<button class="bv-mas" onclick="bvNueva()">+ Nueva obra</button>':'')+'</div>':'');
  }
  window.bvSem=function(k){BV.sem+=k;render();};
  window.bvTodas=function(){var s=document.querySelector("#home section.obras");if(s)s.classList.toggle("bv-cerrado");render();};
  window.bvObra=function(code){var o=(OBRAS||[]).filter(function(x){return x.code===code;})[0];if(o)try{openObra(o);}catch(_){}};


  var IC={
    inicio:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    obras:'<path d="M4 21V8l8-5 8 5v13M9 21v-7h6v7"/>',
    tareas:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12l3 3 5-6"/>',
    agenda:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    clientes:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    prov:'<path d="M3 7h13v10H3zM16 10h3l2 3v4h-5"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    dinero:'<path d="M17 6a6 6 0 1 0 0 12M5 10h9M5 14h9"/>',
    docs:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/>',
    equipo:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.5-3.5 3-5 6-5s5.5 1.5 6 5M15 15c3 0 5 1.5 5.5 4"/>',
    pap:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    ajustes:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    salir:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>'};
  function btn(k,t,fn){return '<button title="'+t+'" onclick="'+fn+'"'+(k==="inicio"?' class="on"':'')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+IC[k]+'</svg><span>'+t+'</span></button>';}
  function lado(){var home=document.getElementById("home");if(!home||document.getElementById("bvSide"))return;var d=document.createElement("nav");d.id="bvSide";
    d.innerHTML='<div class="lg">S·K</div>'+btn("inicio","Inicio","bvNav('inicio')")+btn("obras","Obras","bvNav('obras')")+btn("tareas","Tareas","bvNav('tareas')")+btn("agenda","Agenda","bvNav('agenda')")
      +btn("clientes","Clientes","bvNav('clientes')")+btn("prov","Proveedores","bvNav('prov')")+btn("dinero","Dinero","bvNav('dinero')")+btn("docs","Documentos","bvNav('docs')")+btn("equipo","Equipo","bvNav('equipo')")
      +'<div class="sp"></div>'+btn("pap","Papelera","bvNav('pap')")+btn("ajustes","Más opciones","bvNav('ajustes')")+btn("salir","Salir","bvNav('salir')");
    home.appendChild(d);}
  function clic(id){var b=document.getElementById(id);if(b){b.click();return true;}return false;}
  window.bvNav=function(k){try{
    if(k==="inicio"){enterHome();return;}
    if(k==="obras"){var s=document.querySelector("#home section.obras");if(s){s.classList.remove("bv-cerrado");render();s.scrollIntoView({behavior:"smooth"});}return;}
    if(k==="tareas"){if(!clic("btnTareas"))openTareas();return;}
    if(k==="agenda"){if(!clic("btnTareas"))openTareas();setTimeout(function(){try{tSetView("calendario");}catch(_){}} ,60);return;}
    if(k==="clientes"){openClientes();return;}
    if(k==="prov"){clic("btnDir");return;}
    if(k==="dinero"){if(admin())openControlEco();else openCobros();return;}
    if(k==="docs"){if(!clic("btnDocs"))openDocumentos();return;}
    if(k==="equipo"){openCarga();return;}
    if(k==="pap"){openPapelera();return;}
    if(k==="ajustes"){menuOpen();return;}
    if(k==="salir"){clic("btnLogoutHome");return;}
  }catch(err){try{alert("Esta sección todavía no está disponible.");}catch(_){}}};
  window.bvNueva=function(){var s=document.querySelector("#home section.obras");if(s){s.classList.remove("bv-cerrado");}clic("btnNewObra");render();var f=document.getElementById("newObraForm");if(f)f.scrollIntoView({behavior:"smooth"});};
  function vigila(){var h=document.getElementById("home");if(!h||h.dataset.bvObs)return;h.dataset.bvObs="1";
    var sync=function(){document.body.classList.toggle("bv-home",h.style.display!=="none"&&h.classList.contains("bv-on"));};
    try{new MutationObserver(sync).observe(h,{attributes:true,attributeFilter:["style","class"]});}catch(_){}sync();}

  /* ventana del día */
  function sheet(){var ov=document.getElementById("bvOv");if(!ov){ov=document.createElement("div");ov.id="bvOv";ov.onclick=cerrar;document.body.appendChild(ov);
    var sh=document.createElement("div");sh.id="bvSh";document.body.appendChild(sh);}return document.getElementById("bvSh");}
  function cerrar(){var a=document.getElementById("bvOv"),b=document.getElementById("bvSh");if(a)a.style.display="none";if(b)b.style.display="none";BV.dia=null;render();}
  function pintaDia(k){var sh=sheet();var p=k.split("-");var d=new Date(+p[0],+p[1]-1,+p[2]);
    var todas=(typeof GTASKS!=="undefined"?GTASKS:[]).filter(function(t){return ((t.data||{}).fecha||"")===k;});
    var me=yo(),ad=admin();if(!ad)todas=todas.filter(function(t){try{return getAssignees(t).indexOf(me)>=0;}catch(_){return false;}});
    var hechas=todas.filter(hecha).length;
    var grupos={},orden=[];todas.forEach(function(t){var c=(t.data||{}).obraCode||"";if(!grupos[c]){grupos[c]=[];orden.push(c);}grupos[c].push(t);});
    var h='<button class="x" onclick="bvCerrar()">✕</button><div class="dn">'+DIAS[d.getDay()]+'</div><div class="dt">'+d.getDate()+' de '+MESES[d.getMonth()]+'</div>'
      +'<div class="ds">'+(todas.length?todas.length+' tarea'+(todas.length>1?'s':'')+' · '+hechas+' hecha'+(hechas===1?'':'s'):'Sin tareas')+'</div><div class="lst">';
    if(!todas.length)h+='<div class="vac">Día libre. Nada apuntado para este día.</div>';
    orden.forEach(function(c){h+='<div class="og"><i style="background:'+color(c)+'"></i>'+e(bonito(nombreObra(c))).toUpperCase()+' · '+grupos[c].length+'</div>';
      grupos[c].forEach(function(t){var a=[];try{a=getAssignees(t);}catch(_){}var dn=hecha(t);
        h+='<label class="tk'+(dn?' done':'')+'"><input type="checkbox"'+(dn?' checked':'')+' onchange="bvTick(\''+t.id+'\',this.checked)"><span class="t">'+e(gtTitle(t))+'</span>'+(a[0]?'<span class="w">'+e(iniciales(a[0]))+'</span>':'')+'</label>';});});
    h+='</div><div class="bts"><button onclick="bvIr(\'calendario\')">Ver en el calendario</button><button class="k" onclick="bvIr(\'hoja\')">Ver en Tareas</button></div>';
    sh.innerHTML=h;document.getElementById("bvOv").style.display="block";sh.style.display="flex";}
  window.bvDia=async function(k){BV.dia=k;try{if(typeof GTASKS==="undefined"||!GTASKS.length)await loadGTasks();}catch(_){}pintaDia(k);};
  window.bvCerrar=cerrar;
  window.bvTick=async function(id,ok){var t=(GTASKS||[]).filter(function(x){return String(x.id)===String(id);})[0];if(!t)return;
    try{await updateGTask(t.id,{estado:ok?"Hecho":"Pendiente"});}catch(_){}if(BV.dia)pintaDia(BV.dia);};
  window.bvIr=function(v){var a=document.getElementById("bvOv"),b=document.getElementById("bvSh");if(a)a.style.display="none";if(b)b.style.display="none";
    try{openTareas();}catch(_){}try{if(v==="calendario"&&typeof tSetView==="function")tSetView("calendario");}catch(_){}};

  /* calendario limpio: sin la lista «SIN DÍA» debajo (esas tareas están en la Hoja, en «Sin fecha») */
  try{var cs=document.createElement("style");cs.id="bvCal";cs.textContent=".cal-sin{display:none!important}";document.head.appendChild(cs);}catch(_){}

  /* engancharse al inicio del programa */
  async function arranca(){try{if(typeof GTASKS==="undefined"||!GTASKS.length)await loadGTasks();}catch(_){}render();}
  try{var orig=window.renderHome||renderHome;
    window.renderHome=function(){var r=orig.apply(this,arguments);try{arranca();}catch(_){}return r;};
    try{renderHome=window.renderHome;}catch(_){}
  }catch(_){}
  try{var h=document.getElementById("home");if(h&&h.style.display!=="none")arranca();}catch(_){}
})();

/* ===== Proveedores · facturas de cada partida (varias empresas por partida) =====
   Cada gasto con data.partida = código de la partida aparece debajo de ella:
   empresa, nº de factura, importe sin IVA, si está pagada y el enlace al PDF.
   Así una partida puede tener varios proveedores (obra + Amazon + …). */
(function(){
  if(window.__bvPartFac)return;window.__bvPartFac=1;
  function e(s){return (""+(s==null?"":s)).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function eur(n){try{return fmtEur(n);}catch(_){return (Math.round(n*100)/100).toFixed(2).replace(".",",")+" €";}}
  function fdate(d){try{return fmtDate(d);}catch(_){return d||"";}}
  function base(d){var b=(d.base===null||d.base===undefined||d.base==="")?(Number(d.amount)||0):(Number(d.base)||0);return Math.round(b*100)/100;}
  function pagada(d){var s=((d.estado||"")+"").toLowerCase();if(s.indexOf("pendiente")>=0||d.pagado===false)return false;return true;}
  try{var cs=document.createElement("style");cs.id="bvPF";cs.textContent=
    ".bv-pf{margin:6px 11px 14px;border:1px solid #EFEDE7;border-radius:10px;background:#fff;overflow:hidden}"
   +".bv-pf-h{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:#8A857B;background:#FAFAF8;border-bottom:1px solid #F2F0EA}"
   +".bv-pf-r{display:grid;grid-template-columns:minmax(0,1fr) 110px 120px 130px 96px;column-gap:24px;align-items:center;padding:13px 16px;border-bottom:1px solid #F5F4F0;font-size:12.5px}"
   +".bv-pf-r:last-of-type{border-bottom:0}"
   +".bv-pf-n b{display:block;font-weight:600;color:#1A1A1A}.bv-pf-n span{display:block;margin-top:3px;font-size:11.5px;color:#8A857B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
   +".bv-pf-g{color:#8A857B;font-size:11.5px}.bv-pf-r .r{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}"
   +".bv-pf-r .r small{display:block;font-size:10px;color:#A39D92;margin-top:2px}"
   +".bv-pf-e{white-space:nowrap;font-size:11.5px}.bv-pf-e small{display:block;font-size:10.5px;color:#A39D92;margin-top:2px}"
   +".bv-pf-ok{color:#2F7A4F}.bv-pf-pd{color:#A8412F}"
   +".bv-pf-r a{justify-self:end;color:#1A1A1A;font-size:11.5px;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}"
   +".bv-pf-t{display:flex;justify-content:flex-end;gap:48px;padding:14px 16px;border-top:1px solid #EFEDE7;background:#FAFAF8}"
   +".bv-pf-t div{text-align:right;font-variant-numeric:tabular-nums}"
   +".bv-pf-t div span{display:block;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:#8A857B;margin-bottom:4px}"
   +".bv-pf-t div b{font-size:14px;font-weight:600;color:#1A1A1A}.bv-pf-t div.ok b{color:#2F7A4F}.bv-pf-t div.pd b{color:#A8412F}";
    document.head.appendChild(cs);}catch(_){}
  function bloque(code){
    var L=((typeof STATE!=="undefined"&&STATE.gastos)||[]).filter(function(x){return (((x.data||{}).partida||"")+"")===(""+code);});
    if(!L.length)return "";
    var tot=0,pg=0,emp={},rows="";
    L.forEach(function(x){var d=x.data||{};var b=base(d);tot+=b;var ok=pagada(d);if(ok)pg+=b;emp[(d.supplier||"?").toLowerCase()]=1;
      rows+='<div class="bv-pf-r">'
        +'<div class="bv-pf-n"><b>'+e(d.supplier||"Proveedor")+'</b><span>'+e(d.concept||"")+'</span></div>'
        +'<span class="bv-pf-g">'+e(d.invoice||"s/n")+'</span>'
        +'<span class="r">'+eur(b)+'<small>sin IVA</small></span>'
        +'<span class="bv-pf-e '+(ok?'bv-pf-ok':'bv-pf-pd')+'">'+(ok?'Pagada':'Pendiente')+(ok&&d.date?('<small>'+e(fdate(d.date))+'</small>'):'')+'</span>'
        +(d.link?('<a href="'+e(d.link)+'" target="_blank" rel="noopener">Ver factura</a>'):'<span class="bv-pf-g" style="justify-self:end">Sin PDF</span>')+'</div>';});
    var n=Object.keys(emp).length,falta=tot-pg;
    return '<div class="bv-pf"><div class="bv-pf-h"><span>Facturas de esta partida</span><span>'+(n>1?(n+' proveedores'):'1 proveedor')+'</span></div>'
      +rows
      +'<div class="bv-pf-t"><div><span>Total proveedores</span><b>'+eur(tot)+'</b></div>'
      +'<div class="ok"><span>Pagado</span><b>'+eur(pg)+'</b></div>'
      +(falta>0.005?('<div class="pd"><span>Falta por pagar</span><b>'+eur(falta)+'</b></div>'):'')
      +'</div></div>';
  }
  function engancha(){
    var orig=window.ofiDetalle;if(typeof orig!=="function"||orig.__bv)return false;
    var nuevo=function(o){var html=orig.apply(this,arguments);
      try{var t=document.createElement("div");t.innerHTML=html;
        t.querySelectorAll(".opt-w").forEach(function(w){var b=w.querySelector(".opt-d b.mono");if(!b)return;
          var x=bloque(b.textContent.trim());if(!x)return;w.insertAdjacentHTML("beforeend",x);});
        return t.innerHTML;}catch(_){return html;}};
    nuevo.__bv=1;window.ofiDetalle=nuevo;try{ofiDetalle=nuevo;}catch(_){}
    return true;
  }
  if(!engancha()){var n=0,iv=setInterval(function(){if(engancha()||++n>40)clearInterval(iv);},250);}
})();

/* ===== Pie del inicio: razón social y CIF siempre a mano (toca para copiar) ===== */
(function(){
  if(window.__bvFis)return;window.__bvFis=1;
  try{var cs=document.createElement("style");cs.textContent=
    ".bv-fis{margin-top:8px;font-size:11px;letter-spacing:.14em;color:#8a867d;text-transform:uppercase}"
   +".bv-fis button{background:none;border:0;font:inherit;letter-spacing:inherit;color:inherit;cursor:pointer;padding:2px 4px;border-radius:6px}"
   +".bv-fis button:hover{background:#ebe8e1;color:#1c1b19}.bv-fis .ok{color:#2F7A4F}";document.head.appendChild(cs);}catch(_){}
  function copia(b,t){try{navigator.clipboard.writeText(t);}catch(_){}var o=b.textContent;b.textContent="Copiado ✓";b.classList.add("ok");setTimeout(function(){b.textContent=o;b.classList.remove("ok");},1400);}
  window.bvCopia=copia;
  function pon(){var f=document.querySelector("#home .home-foot");if(!f||f.querySelector(".bv-fis"))return;
    var d=document.createElement("div");d.className="bv-fis";
    d.innerHTML='<button onclick="bvCopia(this,\'RL CLINIC SL\')">RL CLINIC SL</button> · <button onclick="bvCopia(this,\'B16714776\')">CIF B16714776</button>';
    f.appendChild(d);}
  pon();setInterval(pon,1500);
})();

/* ===== Contratos siempre cargados: así la comprobación de cuentas encuentra la señal del contrato ===== */
(function(){
  if(window.__bvCt)return;window.__bvCt=1;
  var ult=0;
  async function carga(){
    try{if(typeof getUser!=="function"||!getUser()||typeof sb==="undefined"||!sb)return;}catch(_){return;}
    if(typeof loadContratos!=="function")return;
    if(Date.now()-ult<60000&&typeof CONTRATOS!=="undefined"&&CONTRATOS.length)return;
    ult=Date.now();try{await loadContratos();}catch(_){}
  }
  carga();setInterval(carga,5000);
})();

/* ===== Contratos · apartados extra con casillas =====
   Cada obra puede llevar cláusulas propias sin escribirlas: se marcan y se
   añaden al final como «ADICIONAL PRIMERA, SEGUNDA…». Se quitan desmarcando. */
(function(){
  if(window.__bvCtx)return;window.__bvCtx=1;
  var ORD=["PRIMERA","SEGUNDA","TERCERA","CUARTA","QUINTA","SEXTA","SÉPTIMA","OCTAVA","NOVENA","DÉCIMA","UNDÉCIMA","DUODÉCIMA","DECIMOTERCERA","DECIMOCUARTA","DECIMOQUINTA"];
  var LIB=[
   {id:"anexos",t:"CAMBIOS SOLO CON ANEXO FIRMADO",r:"Cualquier cambio sobre el presupuesto, tanto si añade como si quita trabajos, se recogerá en un anexo con su importe y lo firmarán ambas partes antes de ejecutarlo. El importe final de la obra será el del presupuesto más los anexos firmados.",
    b:"Cualquier cambio sobre el presupuesto aceptado, tanto si supone trabajos adicionales como la supresión o sustitución de partidas, se recogerá en un anexo escrito con su descripción e importe, que firmarán ambas partes antes de su ejecución. El importe final de la obra será el resultante del presupuesto aceptado más los anexos firmados. No se ejecutará ningún cambio sin anexo firmado."},
   {id:"comunidad",t:"COMUNIDAD DE VECINOS Y HORARIOS",r:"Normas de la comunidad, horarios de ruido y uso de zonas comunes.",
    b:"Los trabajos se realizarán respetando las normas de la comunidad de propietarios y los horarios permitidos para trabajos ruidosos. EL CLIENTE informará a EL CONTRATISTA de dichas normas antes del inicio de la obra y gestionará, en su caso, el permiso de la comunidad para el uso de zonas comunes, ascensor o acopio de material. Las limitaciones horarias impuestas por la comunidad podrán ampliar el plazo de ejecución."},
   {id:"licencias",t:"LICENCIAS Y PERMISOS",r:"Quién tramita y paga licencias, tasas y ocupación de vía pública.",
    b:"Salvo que el presupuesto indique lo contrario, la obtención de licencias, declaraciones responsables, tasas e impuestos municipales y permisos de ocupación de vía pública corresponde a EL CLIENTE. EL CONTRATISTA no iniciará los trabajos que requieran dichos permisos hasta que EL CLIENTE acredite su obtención, y los retrasos derivados ampliarán el plazo de ejecución."},
   {id:"suministros",t:"MATERIALES CON PLAZOS DE SUMINISTRO",r:"Materiales a medida o de importación con plazos largos.",
    b:"Determinados materiales y elementos fabricados a medida tienen plazos de suministro que dependen del fabricante. Los retrasos en dichos suministros no imputables a EL CONTRATISTA ampliarán el plazo de ejecución en el tiempo correspondiente, lo que se comunicará por escrito a EL CLIENTE. Una vez realizado el pedido de un material a medida, su anulación por parte de EL CLIENTE conllevará el abono del coste ya comprometido."},
   {id:"materialescli",t:"MATERIALES APORTADOS POR EL CLIENTE",r:"Si el cliente compra algún material o mueble.",
    b:"Los materiales, aparatos o elementos aportados directamente por EL CLIENTE deberán estar en obra en la fecha indicada por EL CONTRATISTA. EL CONTRATISTA solo responde de su correcta colocación, no de su calidad, defectos de fábrica ni garantía, y los retrasos en su entrega ampliarán el plazo de ejecución."},
   {id:"decisiones",t:"PLAZO PARA DECISIONES DEL CLIENTE",r:"Elecciones de acabados, colores y modelos a tiempo.",
    b:"EL CLIENTE comunicará por escrito sus elecciones de acabados, colores, modelos y demás decisiones pendientes en un plazo máximo de 5 días naturales desde que EL CONTRATISTA se lo solicite. El retraso en dichas decisiones ampliará el plazo de ejecución en el tiempo equivalente."},
   {id:"arquitecto",t:"DIRECCIÓN FACULTATIVA DEL CLIENTE",r:"Cuando la obra la dirige un arquitecto o estudio del cliente.",
    b:"Cuando EL CLIENTE cuente con un arquitecto, estudio o dirección facultativa propios, las instrucciones técnicas, planos y mediciones facilitados por estos serán responsabilidad de quien los emite. Los cambios que indiquen sobre el presupuesto aceptado se tramitarán mediante anexo firmado por EL CLIENTE."},
   {id:"fases",t:"OBRA POR FASES",r:"La obra se hace en varias fases con plazos y pagos propios.",
    b:"La obra se ejecutará por fases, según el cronograma anexo. Cada fase tendrá su propio plazo y se certificará de forma independiente. El inicio de cada fase queda condicionado a la finalización y pago de la anterior, salvo acuerdo escrito entre LAS PARTES."},
   {id:"ocupada",t:"VIVIENDA O LOCAL OCUPADO DURANTE LA OBRA",r:"El cliente sigue viviendo o trabajando allí.",
    b:"EL CLIENTE seguirá ocupando el inmueble durante la obra. EL CLIENTE retirará o protegerá sus enseres y objetos de valor de las zonas de trabajo, y facilitará el acceso en el horario acordado. EL CONTRATISTA protegerá las zonas en las que trabaje, sin responder de los objetos no retirados."},
   {id:"llaves",t:"ACCESO Y LLAVES",r:"Entrega y custodia de llaves durante la obra.",
    b:"EL CLIENTE entregará a EL CONTRATISTA las llaves o medios de acceso necesarios para la obra, que se devolverán a la entrega. EL CONTRATISTA será responsable de su custodia durante la ejecución de los trabajos."},
   {id:"garantia2",t:"GARANTÍA AMPLIADA",r:"Dos años de garantía en lugar de uno.",
    b:"Para esta obra, el plazo de garantía por defectos de ejecución se amplía a dos (2) años desde la entrega, en las mismas condiciones indicadas en la cláusula de garantías."},
   {id:"recepcion",t:"ENTREGA Y REVISIÓN FINAL",r:"Visita de entrega, acta y plazo para indicar repasos.",
    b:"A la finalización de la obra, LAS PARTES realizarán una visita conjunta y firmarán el acta de entrega, en la que se anotarán los repasos pendientes, si los hubiera. EL CONTRATISTA realizará dichos repasos en un plazo máximo de 15 días. Los repasos menores no impedirán la entrega ni el pago final."},
   {id:"imagenes",t:"FOTOGRAFÍAS DE LA OBRA",r:"Permiso para usar fotos de la obra terminada (sin datos personales).",
    b:"EL CLIENTE autoriza a EL CONTRATISTA a tomar fotografías del proceso y del resultado final de la obra y a utilizarlas en su web y redes sociales, sin mostrar datos personales, la dirección exacta ni objetos personales del CLIENTE. EL CLIENTE podrá retirar esta autorización por escrito en cualquier momento."}
  ];
  var PRE={
   "Vivienda":["anexos","comunidad","decisiones","llaves","recepcion"],
   "Vivienda ocupada":["anexos","comunidad","decisiones","ocupada","recepcion"],
   "Local comercial":["anexos","licencias","comunidad","decisiones","recepcion"],
   "Carpintería a medida":["anexos","suministros","decisiones","recepcion"],
   "Terraza / exterior":["anexos","comunidad","suministros","recepcion"]
  };
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function marcados(){var d=(typeof CT!=="undefined"&&CT.d)||{};return ((d.clausulas||[]).filter(function(c){return c&&c.ext;}).map(function(c){return c.ext;}));}
  function renumera(){var n=0;(CT.d.clausulas||[]).forEach(function(c){if(c&&c.ext){var L=LIB.filter(function(x){return x.id===c.ext;})[0];c.t="ADICIONAL "+(ORD[n]||String(n+1))+". "+(L?L.t:c.t.replace(/^ADICIONAL [^.]*\.\s*/,""));n++;}});}
  function guarda(){renumera();try{ctSave(false);}catch(_){}try{ctRender();}catch(_){}}
  window.bvCtxTog=function(id){if(!CT||!CT.d)return;CT.d.clausulas=CT.d.clausulas||[];
    var i=-1;CT.d.clausulas.forEach(function(c,k){if(c&&c.ext===id)i=k;});
    if(i>=0)CT.d.clausulas.splice(i,1);
    else{var L=LIB.filter(function(x){return x.id===id;})[0];if(!L)return;CT.d.clausulas.push({t:L.t,b:L.b,ext:id});}
    guarda();};
  window.bvCtxPre=function(k){if(!CT||!CT.d)return;var ids=PRE[k]||[];CT.d.clausulas=CT.d.clausulas||[];
    var ya=marcados();ids.forEach(function(id){if(ya.indexOf(id)<0){var L=LIB.filter(function(x){return x.id===id;})[0];if(L)CT.d.clausulas.push({t:L.t,b:L.b,ext:id});}});
    guarda();};
  try{var cs=document.createElement("style");cs.textContent=
    ".bvx{border:1px solid #E4E1DA;border-radius:14px;background:#fff;padding:16px 18px;margin:4px 0 18px}"
   +".bvx-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:4px}"
   +".bvx-h b{font-size:13px;letter-spacing:.02em}.bvx-h span{font-size:11.5px;color:#9a958c}"
   +".bvx-p{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 12px}"
   +".bvx-p button{border:1px solid #E4E1DA;background:#FAFAF8;border-radius:18px;padding:6px 12px;font:inherit;font-size:12px;color:#5F5C56;cursor:pointer}"
   +".bvx-p button:hover{border-color:#141312;color:#141312}"
   +".bvx-g{display:grid;grid-template-columns:1fr 1fr;gap:6px 18px}"
   +"@media(max-width:760px){.bvx-g{grid-template-columns:1fr}}"
   +".bvx-i{display:flex;gap:10px;align-items:flex-start;padding:8px 6px;border-radius:9px;cursor:pointer}"
   +".bvx-i:hover{background:#F6F4EF}.bvx-i input{width:17px;height:17px;margin-top:2px;accent-color:#141312;flex:none}"
   +".bvx-i b{display:block;font-size:12.5px;font-weight:600;color:#141312}.bvx-i small{display:block;font-size:11.5px;color:#8a867d;margin-top:2px;line-height:1.35}";
    document.head.appendChild(cs);}catch(_){}
  function panel(){
    var d=CT.d;if(!d||d.tipo==="constructor"||d.tipo==="proveedor")return "";
    var m=marcados();
    return '<div class="bvx" id="bvx"><div class="bvx-h"><b>Apartados extra de esta obra</b><span>'+(m.length?(m.length+' marcado'+(m.length>1?'s':'')):'Marca los que necesite')+'</span></div>'
     +'<div class="bvx-p"><span style="font-size:11.5px;color:#9a958c;align-self:center">Según el tipo de obra:</span>'
     +Object.keys(PRE).map(function(k){return '<button type="button" onclick="bvCtxPre(&#39;'+esc(k)+'&#39;)">'+esc(k)+'</button>';}).join("")+'</div>'
     +'<div class="bvx-g">'+LIB.map(function(L){var on=m.indexOf(L.id)>=0;
        return '<label class="bvx-i"><input type="checkbox"'+(on?' checked':'')+' onchange="bvCtxTog(&#39;'+L.id+'&#39;)"><span><b>'+esc(L.t.charAt(0)+L.t.slice(1).toLowerCase())+'</b><small>'+esc(L.r)+'</small></span></label>';}).join("")
     +'</div></div>';
  }
  window.bvCtxPanel=panel;
  function engancha(){
    var orig=window.ctRender;if(typeof orig!=="function"||orig.__bvx)return false;
    var nuevo=function(){var r=orig.apply(this,arguments);
      try{var root=document.getElementById("ctBody");if(root&&CT&&CT.d){var bar=root.querySelector(".ct-bar");var x=panel();
        if(x){var old=document.getElementById("bvx");if(old)old.remove();
          if(bar)bar.insertAdjacentHTML("afterend",x);else root.insertAdjacentHTML("afterbegin",x);}}}catch(_){}
      return r;};
    nuevo.__bvx=1;window.ctRender=nuevo;try{ctRender=nuevo;}catch(_){}
    return true;
  }
  if(!engancha()){var n=0,iv=setInterval(function(){if(engancha()||++n>40)clearInterval(iv);},250);}
})();
/* ===== Contratos y anexos · una sola copia en Drive =====
   El contrato se firma una vez: con «Contrato listo para firmar» se cierra,
   se deja una copia en PDF en Drive (GESTIÓN › CLIENTE › CONTRATO) y ya no se
   edita: los cambios van en anexos. Cada anexo aceptado deja también una sola
   copia en GESTIÓN › CLIENTE › ANEXOS. El paso a PDF y la subida los hace
   Claude desde la cola «_drivecola» (tres veces al día). */
(function(){
  if(window.__bvDrv)return;window.__bvDrv=1;
  var COLA="_drivecola",CACHE={},CONF=false;
  function e(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function fd(iso){try{var d=new Date(iso);return ("0"+d.getDate()).slice(-2)+"/"+("0"+(d.getMonth()+1)).slice(-2)+"/"+d.getFullYear();}catch(_){return "";}}
  function hash(s){var h=5381,i=s.length;while(i)h=(h*33)^s.charCodeAt(--i);return (h>>>0).toString(36)+"-"+s.length;}
  function adm(){try{return isAdminUser(getUser());}catch(_){return false;}}
  function cerrado(d){d=d||{};return !!((d.cerrado||d.linkFirmado)&&!d.reabierto);}
  window.bvCtCerrado=function(){try{return cerrado(CT.d);}catch(_){return false;}};

  async function fila(id){
    if(CACHE[id]&&Date.now()-CACHE[id].t<45000)return CACHE[id].r;
    var r=null;try{var q=await sb.from("items").select("id,data").eq("obra",COLA).eq("area",id).limit(1);r=(q.data&&q.data[0])||null;}catch(_){}
    CACHE[id]={t:Date.now(),r:r};return r;
  }
  async function encola(id,info,html){
    var r=await fila(id),old=(r&&r.data)||{},d={};
    for(var k in old)if(k!=="html")d[k]=old[k];
    for(var k2 in info)d[k2]=info[k2];
    d.html=html;d.hash=hash(html);d.estado="pendiente";d.solicitado=new Date().toISOString();d.error=null;
    try{d.por=getUser()||"";}catch(_){}
    if(r)await sb.from("items").update({data:d}).eq("id",r.id);
    else await sb.from("items").insert({obra:COLA,kind:"pdf",area:id,data:d});
    CACHE[id]=null;
  }

  /* ---------- CONTRATO ---------- */
  function capturaCt(){
    var html=null,orig=window.ctVista,fake=function(h){html=h;};
    try{window.ctVista=fake;try{ctVista=fake;}catch(_){}ctPrint();}catch(_){html=null;}
    finally{window.ctVista=orig;try{ctVista=orig;}catch(_){}}
    return html;
  }
  function infoCt(){
    var d=CT.d||{},tipo=d.tipo||"cliente";
    var nombre=(tipo==="constructor"||tipo==="proveedor")?(d.constructor||""):(d.cliente||"");
    return {doc:"contrato",ctId:d.__id,obraCode:CT.obra||d.obraCode||"",obrasMas:d.obrasMas||[],tipo:tipo,nombre:String(nombre).trim(),titulo:String(d.tituloObra||"").trim()};
  }
  var guardaOrig=null;
  async function guardaYa(){if(guardaOrig)return guardaOrig("forzar_no");}
  window.bvCtCerrarPide=function(){CONF=true;pinta();};
  window.bvCtCerrarNo=function(){CONF=false;pinta();};
  window.bvCtCerrar=async function(){
    CONF=false;
    try{
      if(typeof ctFaltan==="function"&&ctFaltan().length){alertaBox("Faltan datos del contrato. Complétalos antes de cerrarlo.");return;}
      if(!CT.d.__id)await guardaYa();
      if(!CT.d.__id){alertaBox("No se ha podido guardar el contrato. Inténtalo otra vez.");return;}
      var html=capturaCt();if(!html){alertaBox("No se ha podido preparar el documento.");return;}
      CT.d.cerrado=new Date().toISOString();CT.d.reabierto=false;
      await guardaYa();
      await encola(CT.d.__id,infoCt(),html);
      try{ctRender();}catch(_){pinta();}
    }catch(_){alertaBox("No se ha podido cerrar el contrato. Inténtalo otra vez.");}
  };
  window.bvCtReabrir=async function(){
    if(!adm())return;
    CT.d.reabierto=true;CT.d.cerrado=null;await guardaYa();try{ctRender();}catch(_){}
  };
  window.bvCtAnexo=async function(){
    var code=CT.obra||(CT.d&&CT.d.obraCode)||"";
    try{await openAnexos();}catch(_){return;}
    try{if(typeof blankAnexo==="function"&&typeof renderAnexoEditor==="function"){
      ANEXO=blankAnexo();if(code)ANEXO.obra=code;ANEXO.cliente=(CT.d&&CT.d.cliente)||ANEXO.cliente;renderAnexoEditor();}}catch(_){}
  };
  function alertaBox(t){var b=document.getElementById("bvDrv");if(b){var x=b.querySelector(".msg");if(x)x.textContent=t;}}

  try{var cs=document.createElement("style");cs.textContent=
    ".bvdrv{border:1px solid #E4E1DA;border-radius:12px;background:#fff;padding:12px 16px;margin:4px 0 14px;font-size:12.5px;color:#5F5C56}"
   +".bvdrv .row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}"
   +".bvdrv i{width:8px;height:8px;border-radius:50%;background:#C9A227;flex:none}.bvdrv.ok i{background:#2F7A4F}.bvdrv.cl i{background:#141312}"
   +".bvdrv b{color:#141312;font-weight:600}.bvdrv .sp{flex:1}.bvdrv .sub{margin:6px 0 0 20px;font-size:11.5px;color:#8a867d}"
   +".bvdrv .msg{margin:6px 0 0 20px;font-size:11.5px;color:#A8412F}"
   +".bvdrv a,.bvdrv .lk{color:#141312;font:inherit;font-size:12px;text-decoration:underline;text-underline-offset:3px;background:none;border:0;padding:0;cursor:pointer;white-space:nowrap}"
   +".bvdrv .bt{border:1px solid #141312;background:#141312;color:#fff;border-radius:10px;padding:8px 14px;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;white-space:nowrap}"
   +".bvdrv .bt.sec{background:#fff;color:#141312;border-color:#D9D5CC}"
   +"#ctBody.bv-cerrado .ct-bar .ct-b:not(.main),#ctBody.bv-cerrado #bvx,#ctBody.bv-cerrado .ct-vars,#ctBody.bv-cerrado .ct-falta{display:none!important}"
   +"#ctBody.bv-cerrado input,#ctBody.bv-cerrado textarea,#ctBody.bv-cerrado select{pointer-events:none;background:#F6F4EF!important;color:#5F5C56!important}"
   +"#ctBody.bv-cerrado button,#ctBody.bv-cerrado .ct-ok{display:none!important}#ctBody.bv-cerrado .ct-bar .ct-b.main,#ctBody.bv-cerrado #bvDrv button{display:inline-block!important}";
    document.head.appendChild(cs);}catch(_){}

  async function pinta(){
    try{
      var root=document.getElementById("ctBody");if(!root||typeof CT==="undefined"||!CT.d)return;
      var d=CT.d,cl=cerrado(d);
      root.classList.toggle("bv-cerrado",cl);
      if(cl)root.querySelectorAll("input,textarea,select").forEach(function(x){if(!x.closest("#bvDrv")){x.readOnly=true;if(x.tagName==="SELECT")x.disabled=true;}});
      var box=document.getElementById("bvDrv");
      if(!box){box=document.createElement("div");box.id="bvDrv";
        var bar=root.querySelector(".ct-bar");if(bar)bar.insertAdjacentElement("afterend",box);else root.insertAdjacentElement("afterbegin",box);}
      var firm=d.linkFirmado?'<a href="'+e(d.linkFirmado)+'" target="_blank" rel="noopener">Ver firmado</a>':'';
      if(!cl){
        box.className="bvdrv";
        if(CONF){box.innerHTML='<div class="row"><i></i><span><b>¿Cerrar el contrato?</b> Se guarda una copia en Drive y ya no se podrá cambiar. Los cambios se harán con anexos.</span><span class="sp"></span>'
          +'<button class="bt sec" type="button" onclick="bvCtCerrarNo()">Cancelar</button><button class="bt" type="button" onclick="bvCtCerrar()">Sí, está listo</button></div><div class="msg"></div>';return;}
        box.innerHTML='<div class="row"><i></i><span><b>Borrador</b> · cuando esté revisado, ciérralo para firmar</span><span class="sp"></span>'+firm
          +'<button class="bt" type="button" onclick="bvCtCerrarPide()">Contrato listo para firmar</button></div>'
          +(d.reabierto?'<div class="sub">Reabierto para corregir. Al cerrarlo otra vez se sustituye la copia de Drive.</div>':'')+'<div class="msg"></div>';
        return;
      }
      var r=d.__id?await fila(d.__id):null,q=(r&&r.data)||{};
      var drive='';
      if(q.estado==="guardado"&&q.link)drive='<a href="'+e(q.link)+'" target="_blank" rel="noopener">Ver PDF en Drive</a>'+(q.carpetaLink?'<a href="'+e(q.carpetaLink)+'" target="_blank" rel="noopener">Abrir carpeta</a>':'');
      var est=q.estado==="guardado"?'copia en Drive del '+e(fd(q.guardado))
        :(q.estado==="pendiente"?'la copia llega a Drive en la próxima pasada (hacia las 10, 14 o 19 h)'
        :(q.estado==="error"?'<span style="color:#A8412F">no se pudo guardar en Drive: '+e(q.error||"")+'</span>'
        :(d.linkFirmado?'firmado':'')));
      box.className="bvdrv "+(q.estado==="guardado"||d.linkFirmado?"ok":"cl");
      box.innerHTML='<div class="row"><i></i><span><b>Contrato cerrado'+(d.cerrado?' el '+e(fd(d.cerrado)):'')+'</b>'+(est?' · '+est:'')+'</span><span class="sp"></span>'+drive+firm
        +'<button class="bt" type="button" onclick="bvCtAnexo()">+ Anexo de cambios</button></div>'
        +'<div class="sub">Los cambios se hacen con un anexo firmado; el contrato no se vuelve a firmar.'+(adm()?' <button class="lk" type="button" onclick="bvCtReabrir()">Reabrir para corregir</button>':'')+'</div>';
    }catch(_){}
  }
  window.bvDrvPinta=pinta;

  /* ---------- ANEXOS ACEPTADOS ---------- */
  function capturaAnx(){
    var html=null,ow=window.open;
    window.open=function(){return {document:{write:function(h){html=(html||"")+h;},close:function(){}},focus:function(){},print:function(){},close:function(){}};};
    try{anexoPDF();}catch(_){html=null;}finally{window.open=ow;}
    return html;
  }
  async function anexoADrive(intento){
    try{
      if(typeof ANEXO==="undefined"||!ANEXO||!ANEXO.aprobado)return;
      if(!ANEXO._id){if((intento||0)<6)setTimeout(function(){anexoADrive((intento||0)+1);},2500);return;}
      var r=await fila(ANEXO._id);if(r&&r.data&&(r.data.estado==="guardado"||r.data.estado==="pendiente"))return;
      var html=capturaAnx();if(!html)return;
      await encola(ANEXO._id,{doc:"anexo",anexoId:ANEXO._id,obraCode:ANEXO.obra||"",num:ANEXO.num||"",titulo:ANEXO.titulo||ANEXO.title||"",nombre:ANEXO.cliente||"",tipo:"cliente"},html);
      try{toastQuiet("Anexo aceptado: se guardará en Drive (carpeta ANEXOS)");}catch(_){}
    }catch(_){}
  }

  /* ---------- enganches ---------- */
  function engancha(){
    var ok=0;
    var oS=window.ctSave;
    if(typeof oS==="function"&&!oS.__drv){guardaOrig=oS;
      var nS=async function(ind){
        /* contrato cerrado: no se guardan cambios, salvo los del propio cierre */
        if(ind!=="forzar_no"&&CT&&CT.d&&cerrado(CT.d))return;
        return oS.apply(this,[ind==="forzar_no"?true:ind]);};
      nS.__drv=1;window.ctSave=nS;try{ctSave=nS;}catch(_){}ok++;}else if(oS&&oS.__drv)ok++;
    var oR=window.ctRender;
    if(typeof oR==="function"&&!oR.__drv){var nR=function(){var r=oR.apply(this,arguments);try{pinta();}catch(_){}return r;};
      nR.__drv=1;nR.__bvx=oR.__bvx;window.ctRender=nR;try{ctRender=nR;}catch(_){}ok++;}else if(oR&&oR.__drv)ok++;
    var oA=window.anEstadoSet;
    if(typeof oA==="function"&&!oA.__drv){var nA=function(v){
        if(v==="Aceptado"||v==="Finalizado")setTimeout(function(){anexoADrive(0);},3000);return oA.apply(this,arguments);};
      nA.__drv=1;window.anEstadoSet=nA;try{anEstadoSet=nA;}catch(_){}ok++;}else if(oA&&oA.__drv)ok++;
    return ok===3;
  }
  if(!engancha()){var n=0,iv=setInterval(function(){if(engancha()||++n>40)clearInterval(iv);},250);}
})();

window.OBRAOS_MEJORAS="27/12/2026 · inicio nuevo · calendario limpio · facturas por partida · CIF en el inicio · señal del contrato · apartados de contrato · contrato cerrado y anexos a Drive";
