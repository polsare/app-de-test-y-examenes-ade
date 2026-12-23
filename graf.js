// Motor de figuras: cada una se describe con curvas, puntos y zonas, y se dibuja en SVG con los colores del tema.
// x, y: [máximo, nombre del eje]. Colores: 1 rosa, 2 azul, 3 ocre, 0 gris. Las etiquetas admiten subíndices: p_1.
const GR={},GRAF=(()=>{
  const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
  const n1=x=>Math.round(x*10)/10,sub=s=>e(s).replace(/_(\{[^}]+\}|[\wáéíóú*]+)/g,(_,x)=>`<tspan dy="3" font-size="10">${x.replace(/[{}]/g,'')}</tspan><tspan dy="-3">\u200b</tspan>`);
  const num=v=>v.toLocaleString('es-ES',{maximumFractionDigits:2,useGrouping:'always'});
  let nid=0;
  const panel=({x,y,el,w=360,h=270,t,ml=46})=>{
    const L=ml,B=h-38,R=w-34,T=t?42:28,X=v=>n1(L+(R-L)*v/x[0]),Y=v=>n1(B-(B-T)*v/y[0]),id='fl'+nid++;let a='',g='',c='',p='',s='';
    const txt=(px,py,q,o={})=>`<text x="${n1(px)}" y="${n1(py)}" text-anchor="${o.a||'middle'}"${o.b?' font-weight="700"':''}${o.m?' class="gm"':''}>${sub(q)}</text>`;
    const tx=(v,q)=>txt(X(v),B+16,q??num(v)),ty=(v,q)=>txt(L-6,Y(v)+4,q??num(v),{a:'end'});
    const curva=(k,pts,q,o)=>{c+=`<polyline class="gc c${k}" points="${pts.map(z=>X(z[0])+','+Y(z[1])).join(' ')}"${o.d?` stroke-dasharray="${o.d===1?'6 4':o.d}"`:''}${o.op?` opacity="${o.op}"`:''}/>`;
      if(q){const z=o.en==='ini'?pts[0]:pts.at(-1),ax=X(z[0])+(o.dx??6),ay=Y(z[1])+(o.dy??4);s+=txt(ax,ay,q,{a:o.a||'start',b:1})}};
    const muestra=(f,x0,x1)=>{const r=[],k=60;for(let i=0;i<=k;i++){const v=x0+(x1-x0)*i/k,w=f(v);if(isFinite(w)&&w<=y[0]*1.001&&w>=-1e-9)r.push([v,w])}return r};
    for(const [k,...r] of el){
      if(k==='r'){const [col,p0,p1,q,o={}]=r;curva(col,[p0,p1],q,o)}
      else if(k==='f'){const [col,f,x0,x1,q,o={}]=r;curva(col,muestra(f,x0,x1),q,o)}
      else if(k==='l'){const [col,pts,q,o={}]=r;curva(col,pts,q,o)}
      else if(k==='p'){const [px,py,q,o={}]=r;if(o.g!==0){g+=`<path class="gg" d="M${L},${Y(py)}H${X(px)}V${B}"/>`;if(o.y!==0)s+=ty(py,o.y);if(o.x!==0)s+=tx(px,o.x)}
        p+=`<circle class="gp" cx="${X(px)}" cy="${Y(py)}" r="4.5"/>`;if(q)s+=txt(X(px)+(o.dx??9),Y(py)+(o.dy??-8),q,{a:o.a||'start',b:1})}
      else if(k==='a'){const [col,pts,q,o={}]=r;a+=`<polygon class="ga a${col}" points="${pts.map(z=>X(z[0])+','+Y(z[1])).join(' ')}"/>`;if(q){const m=o.en||[pts.reduce((u,z)=>u+z[0],0)/pts.length,pts.reduce((u,z)=>u+z[1],0)/pts.length];s+=txt(X(m[0]),Y(m[1])+4,q,{b:1})}}
      else if(k==='af'){const [col,f,h2,x0,x1,q,o={}]=r,u=[],d=[];for(let i=0;i<=40;i++){const v=x0+(x1-x0)*i/40;u.push([v,f(v)]);d.unshift([v,h2(v)])}a+=`<polygon class="ga a${col}" points="${[...u,...d].map(z=>X(z[0])+','+Y(z[1])).join(' ')}"/>`;if(q)s+=txt(X(o.en[0]),Y(o.en[1])+4,q,{b:1})}
      else if(k==='v'){const [p0,p1,q,o={}]=r;p+=`<line class="gv" x1="${X(p0[0])}" y1="${Y(p0[1])}" x2="${X(p1[0])}" y2="${Y(p1[1])}" marker-end="url(#${id})"/>`;if(q)s+=txt((X(p0[0])+X(p1[0]))/2+(o.dx||0),(Y(p0[1])+Y(p1[1]))/2+(o.dy??-6),q,{a:o.a})}
      else if(k==='t'){const [px,py,q,o={}]=r;s+=txt(X(px),Y(py)+4,q,o)}
      else if(k==='h'){const [py,q,x1=x[0]]=r;g+=`<path class="gg" d="M${L},${Y(py)}H${X(x1)}"/>`;s+=ty(py,q)}
      else if(k==='u'){const [px,q,y1=y[0]]=r;g+=`<path class="gg" d="M${X(px)},${B}V${Y(y1)}"/>`;s+=tx(px,q)}
      else if(k==='x')r.forEach(v=>s+=Array.isArray(v)?tx(...v):tx(v));else if(k==='y')r.forEach(v=>s+=Array.isArray(v)?ty(...v):ty(v))}
    return`<svg viewBox="0 0 ${w} ${h}" style="max-width:${w*1.25}px" aria-hidden="true"><defs><marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L8,4L0,8z" class="gf"/></marker></defs>${a}${g}<path class="ge" d="M${L},${T-8}V${B}H${R+8}"/>${c}${p}${s}${t?txt(w/2,16,t,{b:1}):''}${txt(L-4,T-12,y[1],{b:1,a:L>40?'middle':'start'})}${txt(R+12,B+32,x[1],{b:1,a:'end'})}</svg>`};
  // pie: lo que se ve debajo. alt: descripción para lector de pantalla (si falta, sirve el pie).
  return (pan,pie,alt)=>{pan=[pan].flat();return`<figure class="gr"><div class="gw${pan.length>1?' gn':''}" role="img" aria-label="${e((alt||pie).replace(/[*_$]/g,''))}">${pan.map(panel).join('')}</div><figcaption>${MATE.en(pie).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</figcaption></figure>`}})();
