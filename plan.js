// Plan de estudio hasta los exámenes de enero de 2027. La lista de cada día sale de los apartados que faltan por marcar con «Ya me lo sé»: si un día se avanza menos, lo que queda se reparte entre los días que quedan.
// Solo guarda en el navegador (mem.plan): ini, cuántos apartados de cada asignatura ya estaban vistos al empezar; pri, prioridad mínima; d y l, el día y su lista.
const PLAN=({mem,save,esc,A,clave,volver})=>{
  const D=(m,d)=>Date.UTC(m>6?2026:2027,m-1,d)/864e5,D0=D(12,27),FLOJO=[D(12,31),D(1,1),D(1,2),D(1,3),D(1,4)],peso=d=>FLOJO.includes(d)?.5:1;
  const hoy=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
  const fecha=(d,o={weekday:'long',day:'numeric',month:'long'})=>new Date(d*864e5).toLocaleDateString('es-ES',{...o,timeZone:'UTC'}),corta=d=>fecha(d,{day:'numeric',month:'short'});
  // man: orden en que se estudian los manuales. fin: último día de teoría. min: minutos por apartado, con su test (estimación).
  const Q=[
    {id:'mates',man:[31,32,33,34,35,36],fin:D(1,11),min:15,ex:D(1,17),pl:'14 – 18 ene'},
    {id:'empresa',man:[24,26,21,22,23,25],fin:D(1,12),min:6,ex:D(1,19),pl:'16 – 20 ene'},
    {id:'micro',man:[11,12,13,14],fin:D(1,11),min:9,ex:D(1,18),pl:'15 – 19 ene'},
    {id:'derecho',man:[1,2,3,4,5,6,7,8],fin:D(1,14),min:7,ex:D(1,23),pl:'23 ene, 16.30 – 18.30'}];
  const FASE=[
    [D(12,27),D(12,30),'Teoría de las cuatro, a ritmo completo.'],
    [D(12,31),D(1,1),'Media jornada.'],
    [D(1,2),D(1,4),'Media jornada de teoría. El resto, la PEC Global de Empresa, que vence el 5.'],
    [D(1,5),D(1,10),'Teoría de las cuatro, a ritmo completo.'],
    [D(1,11),D(1,14),'Terminas la teoría. Al acabar cada asignatura, haz su primer simulacro.'],
    [D(1,15),D(1,16),'Solo Matemáticas: simulacros y fallos.'],
    [D(1,17),D(1,17),'Examen de Matemáticas por la mañana. Por la tarde, repaso de Micro.'],
    [D(1,18),D(1,18),'Examen de Micro. Por la tarde, repaso de Empresa.'],
    [D(1,19),D(1,19),'Examen de Empresa. Por la tarde, descansa o empieza con Derecho.'],
    [D(1,20),D(1,22),'Solo Derecho: un caso completo al día y tarjetas.'],
    [D(1,23),D(1,23),'Examen de Derecho a las 16.30.']];
  const listas={},lista=q=>listas[q.id]??=q.man.flatMap(n=>MANUAL.lee(n).secs.map(s=>({n,s,k:clave(q.id,n,s)})));
  const quedan=q=>{const P=mem.plan;return lista(q).filter((x,i)=>i>=(P.ini[q.id]||0)&&x.s.pri>=P.pri&&!mem.sabe.includes(x.k))};
  const cupo=(q,d,n)=>{if(d>q.fin)return 0;let w=0;for(let i=d;i<=q.fin;i++)w+=peso(i);return Math.ceil(n*peso(d)/w-1e-9)};
  const dia=()=>Math.max(hoy(),D0);
  const prepara=()=>{const P=mem.plan,d=dia();if(P.d===d&&P.l)return;P.d=d;P.l={};for(const q of Q){const r=quedan(q);P.l[q.id]=r.slice(0,cupo(q,d,r.length)).map(x=>x.k)}save()};
  const rehaz=()=>{delete mem.plan.l;prepara()};
  const hoyDe=q=>{const s=new Set(mem.plan.l[q.id]);return lista(q).filter(x=>s.has(x.k))};
  const cuenta=()=>{const t=Q.flatMap(hoyDe);return[t.filter(x=>mem.sabe.includes(x.k)).length,t.length]};
  // Algunos apartados no llevan número: se da el del anterior que lo tenga.
  const donde=x=>{const L=MANUAL.lee(x.n).secs;let i=x.s.id;while(i>=0&&!/^\d/.test(L[i].ap))i--;return`${x.n%10}${i<0?'':`, ${L[i].ap}`}`};
  // Dónde estará cada asignatura al acabar un día si se cumple el plan desde hoy.
  const futuro=()=>{const hitos=[D(12,30),D(1,4),D(1,10)].filter(d=>d>=dia()),F=Q.map(q=>{let r=quedan(q);const h=[];
      // Lo de hoy ya está repartido: se cuenta lo que falte de esa lista.
      let c=0,fin=null;for(let d=dia();d<=q.fin;d++){c+=d===dia()?hoyDe(q).filter(x=>r.includes(x)).length:cupo(q,d,r.length-c);if(hitos.includes(d))h.push(c?r[Math.min(c,r.length)-1]:null);if(c>=r.length&&fin===null)fin=d}
      return{q,h,fin,n:r.length}});return{hitos,F}};
  const eleccion=()=>Q.map(q=>{const L=lista(q),v=mem.plan?.ini[q.id]||0;return`<label class="plq">${esc(A(q.id).nombre)}<select id="pl-${q.id}"><option value="0">Todavía no he empezado</option>${q.man.map(n=>`<optgroup label="${n%10}. ${esc(A(q.id).manuales[n])}">${L.map((x,i)=>x.n===n?`<option value="${i+1}" ${v===i+1?'selected':''}>${n%10}. ${esc((/^\d/.test(x.s.ap)?x.s.ap+' ':'')+x.s.tit)}</option>`:'').join('')}</optgroup>`).join('')}</select></label>`}).join('');
  const guardaIni=()=>{const ini={};for(const q of Q)ini[q.id]=+document.querySelector('#pl-'+q.id).value;mem.plan={pri:mem.plan?.pri||1,ini};rehaz()};
  // Enlace con el punto de partida ya puesto: #plan/20-0-8-17 (Matemáticas, Empresa, Micro y Derecho). No toca un plan que ya exista.
  const enlace=t=>{const v=/^\d+(-\d+){3}$/.test(t||'')&&t.split('-').map(Number);if(v&&!mem.plan){mem.plan={pri:1,ini:{}};Q.forEach((q,i)=>mem.plan.ini[q.id]=Math.min(v[i],lista(q).length));rehaz()}};
  const examenes=()=>`<h2>Tus exámenes</h2><div class="tw"><table class="c3"><thead><tr><th scope="col">Examen</th><th scope="col">Plazo</th><th scope="col">Cuándo hacerlo</th></tr></thead><tbody>${[...Q].sort((a,b)=>a.ex-b.ex).map(q=>{const f=q.ex-hoy();return`<tr><th scope="row">${esc(A(q.id).nombre)}</th><td>${q.pl}</td><td><b>${fecha(q.ex,{weekday:'short',day:'numeric',month:'short'})}</b>${f>1?`, faltan ${f} días`:f===1?', es mañana':f===0?', es hoy':''}</td></tr>`}).join('')}</tbody></table></div><p class="mut">Exámenes de enero de 2027, con el turno de Derecho del día 23. «Cuándo hacerlo» es una propuesta: uno al día y un día de reserva en los tres con plazo. Comprueba tus fechas en el campus.</p>`;
  const pagina=app=>{
    if(!mem.plan){app.innerHTML=`${volver('#','Volver a materias')}<h1 class="tit">Plan de estudio</h1><p>Reparte la teoría que te falta entre los días que quedan hasta los exámenes. Antes, di cuál es el último apartado que has estudiado en cada asignatura.</p><div class="pls">${eleccion()}</div><p><button class="go" data-pg>Crear mi plan</button></p>${examenes()}`;return}
    prepara();const h=hoy(),d=dia(),[si,n]=cuenta(),fa=FASE.find(f=>d>=f[0]&&d<=f[1]),min=Q.reduce((s,q)=>s+hoyDe(q).length*q.min,0),fu=futuro(),tarde=Q.filter(q=>d>q.fin&&d<=q.ex&&quedan(q).length);
    app.innerHTML=`<div class="plan">${volver('#','Volver a materias')}<h1 class="tit">Plan de estudio</h1>
    ${h>D(1,23)?'<p>Los exámenes de este plan ya han pasado.</p>':`<div class="card row"><span><b>${h<D0?`El plan empieza el ${fecha(D0)}`:`Hoy, ${fecha(h)}`}</b><small>${fa?fa[2]:''}${n?` ${h<D0?'Ese día te tocan':'Te tocan'} ${n} apartados, unas ${Math.max(1,Math.round((min+30)/60))} horas con sus test y el repaso.`:''}</small></span>${n?`<span class="pln">${si} de ${n}</span>`:''}</div>`}
    ${n>=40?'<p class="av"><strong>Son muchos para un día.</strong> Abajo, en «Ajustar el plan», puedes saltar los apartados de prioridad baja.</p>':''}
    ${Q.map(q=>{const L=hoyDe(q);if(!L.length)return'';const c=L.filter(x=>mem.sabe.includes(x.k)).length;return`<section data-as="${q.id}" class="plb"><h2>${esc(A(q.id).nombre)} <small>${c===L.length?'hecho':`${c} de ${L.length}`}</small></h2><ul>${L.map(x=>{const s=mem.sabe.includes(x.k);return`<li><button class="plk" data-pt="${esc(x.k)}" aria-pressed="${s}" aria-label="Ya me lo sé: ${esc(x.s.tit)}">${s?'✓':''}</button><button class="pt" data-ir="#${q.id}/${x.n}/${x.s.id}" data-vp>${esc(x.s.tit)}<small>Resumen ${x.n%10}${/^\d/.test(x.s.ap)?`, ${esc(x.s.ap)}`:''}${x.s.pri===3?', prioridad alta':x.s.pri===1?', prioridad baja':''}</small></button></li>`}).join('')}</ul></section>`}).join('')}
    ${n&&si===n?'<p class="av"><strong>Lo de hoy está hecho.</strong> Termina con los fallos y las tarjetas. Lo que adelantes ahora se descuenta de mañana.</p>':''}
    ${tarde.map(q=>`<p>Te quedan <b>${quedan(q).length} apartados</b> de ${esc(A(q.id).nombre)} sin marcar. <a href="#${q.id}/progreso">Ver los importantes</a></p>`).join('')}
    ${d<=D(1,22)?`<h2>Para terminar el día</h2><ul class="uso"><li><b>Test de cada apartado</b> nada más leerlo, con el botón que tiene al final.</li><li><b>«Repasar fallos»</b>, 10 minutos.</li><li><b><a href="#derecho/tarjetas">Tarjetas de Derecho</a></b>, 20 minutos. Funcionan si las repites en días distintos.</li></ul>`:''}
    ${fu.F.some(f=>f.n)&&d<=D(1,14)?`<h2>Dónde deberías ir</h2><p class="mut">Resumen y apartado, si cumples desde hoy. Se recalcula con lo que vas marcando.</p><div class="tw"><table class="c5 plf"><thead><tr><th scope="col">Asignatura</th>${fu.hitos.map(x=>`<th scope="col">${corta(x)}</th>`).join('')}<th scope="col">Acabas</th></tr></thead><tbody>${fu.F.map(f=>`<tr><th scope="row">${esc(A(f.q.id).nombre)}</th>${f.h.map(x=>`<td>${x?esc(donde(x)):'—'}</td>`).join('')}<td>${f.n?f.fin?corta(f.fin):'fuera de plazo':'hecho'}</td></tr>`).join('')}</tbody></table></div>`:''}
    <h2>Calendario</h2><div class="tw"><table class="c2"><tbody>${FASE.map(f=>`<tr${f===fa&&h>=D0?' class="plh"':''}><th scope="row">${f[0]===f[1]?corta(f[0]):`${corta(f[0])} – ${corta(f[1])}`}</th><td>${f[2]}</td></tr>`).join('')}</tbody></table></div>
    ${examenes()}
    <details class="fondo"><summary>Ajustar el plan</summary><div class="txt"><label class="plq">Qué apartados entran<select id="pl-pri"><option value="1">Todos</option><option value="2" ${mem.plan.pri===2?'selected':''}>Sin los de prioridad baja</option><option value="3" ${mem.plan.pri===3?'selected':''}>Solo los de prioridad alta</option></select></label><p class="mut">La prioridad es una estimación a partir de las PEC. No garantiza lo que saldrá.</p>
    <h4>Último apartado que habías estudiado al empezar</h4>${eleccion()}<p><button class="go" data-pg>Guardar cambios</button></p></div></details>
    <p class="mut">Las horas son una estimación. El plan se guarda solo en este navegador: en el móvil y en el ordenador llevas cuentas separadas.</p></div>`};
  const portada=()=>{const h=hoy();if(h>D(1,23))return'';if(!mem.plan)return`<button class="seg" data-ir="#plan"><span><b>Plan de estudio</b>: qué hacer cada día hasta los exámenes<small>Di por dónde vas y te reparte lo que falta</small></span></button>`;
    prepara();const [si,n]=cuenta(),fa=FASE.find(f=>dia()>=f[0]&&dia()<=f[1]);return`<button class="seg" data-ir="#plan"><span><b>Plan de estudio</b>: ${h<D0?'empieza mañana':n?`hoy, ${si} de ${n} apartados`:'hoy'}<small>${n?Q.filter(q=>hoyDe(q).length).map(q=>`${hoyDe(q).length} de ${esc(A(q.id).nombre)}`).join(', '):fa?.[2]||''}</small></span></button>`};
  return{pagina,portada,enlace,guardaIni,rehaz}};
