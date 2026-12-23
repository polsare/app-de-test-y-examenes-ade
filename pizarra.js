// Pizarra para dibujar gráficos a mano, sin ayuda. Un dibujo es {ex, ey, mx, my, cu, o}: nombres de los ejes, valor máximo de cada eje (opcional), cuadrícula y objetos.
// Objetos: t = r recta, c curva, f flecha, p punto, a zona, x texto; k = color (0 a 3); d = discontinua; p = puntos en coordenadas de 0 a 100; n = nombre.
const PIZ=(()=>{
  const W=480,H=360,L=48,R=452,T=30,B=316,X=v=>L+(R-L)*v/100,Y=v=>B-(B-T)*v/100,e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),r1=v=>Math.round(v*10)/10;
  const nuevo=()=>({ex:'q',ey:'p',mx:'',my:'',cu:true,o:[]}),num=v=>(Math.round(v*100)/100).toLocaleString('es-ES');
  const UT=[['r','Recta'],['c','Curva'],['p','Punto'],['a','Zona'],['f','Flecha'],['x','Texto'],['m','Mover']],COL=['Gris','Rosa','Azul','Ocre'];
  const AY={r:'Arrastra de un extremo al otro.',c:'Arrastra de un extremo al otro. Con «Mover» puedes doblarla por el punto central.',p:'Toca donde va el punto. Lleva líneas discontinuas a los ejes.',a:'Toca cada esquina de la zona y pulsa «Cerrar zona».',f:'Arrastra en el sentido de la flecha.',x:'Toca donde quieres escribir.',m:'Toca un elemento para elegirlo y arrastra sus puntos.'};
  let mk=0;
  const sub=s=>e(s).replace(/_(\w+)/g,'<tspan dy="4" font-size="10">$1</tspan><tspan dy="-4">\u200b</tspan>');
  const cur=p=>{const q=[2*p[1][0]-(p[0][0]+p[2][0])/2,2*p[1][1]-(p[0][1]+p[2][1])/2];return`M${X(p[0][0])},${Y(p[0][1])}Q${X(q[0])},${Y(q[1])} ${X(p[2][0])},${Y(p[2][1])}`};
  const pinta=(d,sel=-1,tmp)=>{let g='',s='';const M='pzf'+(++mk);
    if(d.cu)for(let i=1;i<=10;i++)g+=`<path class="pzc" d="M${X(i*10)},${B}V${T}M${L},${Y(i*10)}H${R}"/>`;
    for(const [m,x] of [[+d.mx,1],[+d.my,0]])if(m>0)for(let i=2;i<=10;i+=2)g+=x?`<text x="${X(i*10)}" y="${B+16}" text-anchor="middle" class="gm">${num(m*i/10)}</text>`:`<text x="${L-6}" y="${Y(i*10)+4}" text-anchor="end" class="gm">${num(m*i/10)}</text>`;
    const O=tmp?[...d.o,tmp]:d.o;
    O.forEach((o,i)=>{const p=o.p,q=p.at(-1),c=`gc c${o.k}${i===sel?' pzs':''}`,da=o.d?' stroke-dasharray="6 5"':'';
      if(o.t==='a')s=`<polygon class="ga a${o.k}${i===sel?' pzs':''}" points="${p.map(z=>X(z[0])+','+Y(z[1])).join(' ')}"/>`+s;
      else if(o.t==='p')s+=`<path class="gg" d="M${L},${Y(q[1])}H${X(q[0])}V${B}"/>`;
      else if(o.t==='c')s+=`<path class="${c}" d="${cur(p)}"${da}/>`;
      else if(o.t==='r'||o.t==='f')s+=`<path class="${c}" d="M${X(p[0][0])},${Y(p[0][1])}L${X(q[0])},${Y(q[1])}"${da}${o.t==='f'?' marker-end="url(#'+M+')"':''}/>`});
    O.forEach((o,i)=>{const p=o.p,q=p.at(-1);let x=X(q[0])+7,y=Y(q[1])-7;if(o.t==='p')s+=`<circle class="gp" cx="${X(q[0])}" cy="${Y(q[1])}" r="5"/>`;if(o.t==='a'){x=p.reduce((u,z)=>u+X(z[0]),0)/p.length;y=p.reduce((u,z)=>u+Y(z[1]),0)/p.length+4}if(o.t==='x'){x=X(q[0]);y=Y(q[1])+4}if(x>R)x=R+4;
      if(o.n||o.t==='x')s+=`<text x="${r1(x)}" y="${r1(Math.max(12,y))}"${o.t==='a'?' text-anchor="middle"':''} font-weight="700">${sub(o.n||'…')}</text>`;
      if(i===sel)for(const z of p)s+=`<circle class="pzp" cx="${X(z[0])}" cy="${Y(z[1])}" r="9"/>`});
    return`<svg viewBox="0 0 ${W} ${H}" class="pzv"><defs><marker id="${M}" viewBox="0 0 8 8" refX="7" refY="4" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0,0L8,4L0,8z" class="gf"/></marker></defs>${g}<path class="ge" d="M${L},${T-10}V${B}H${R+10}"/>${s}<text x="${L-8}" y="${T-12}" text-anchor="end" font-weight="700">${sub(d.ey)}</text><text x="${R+12}" y="${B+32}" text-anchor="end" font-weight="700">${sub(d.ex)}</text></svg>`};
  // Dibujo ya hecho, para enseñarlo junto al modelo.
  const ver=(d,pie='Tu gráfico')=>d?.o?.length?`<figure class="gr"><div class="gw" role="img" aria-label="${pie}">${pinta(d)}</div><figcaption>${pie}</figcaption></figure>`:'';
  // Editor dentro de un elemento. cambia(d) se llama tras cada cambio.
  const pon=(z,d0,cambia)=>{const d=d0||nuevo(),st={u:'r',k:1,dis:false,sel:-1,tmp:null,ar:null,pas:[]};
    z.classList.add('piz');
    z.innerHTML=`<div class="pzb" role="toolbar" aria-label="Herramientas">${UT.map(([k,n])=>`<button type="button" data-u="${k}" aria-pressed="${k==='r'}">${n}</button>`).join('')}</div>
    <div class="pzb"><span class="pzk" role="group" aria-label="Color">${[1,2,3,0].map(k=>`<button type="button" data-k="${k}" aria-label="${COL[k]}" aria-pressed="${k===1}"><i class="pk${k}"></i></button>`).join('')}</span><button type="button" data-dis aria-pressed="false">Discontinua</button><button type="button" data-des>Deshacer</button><button type="button" data-bor disabled>Borrar elegido</button><button type="button" data-cer hidden>Cerrar zona</button></div>
    <p class="mut pza" aria-live="polite"></p><div class="gr pzl"></div>
    <div class="pzn"><label>Nombre del elemento <input class="pzi" data-n maxlength="24" placeholder="D, O, E, EC…" disabled></label></div>
    <details class="pze"><summary>Ejes y escala</summary><div class="pzn"><label>Eje horizontal <input class="pzi" data-e="ex" maxlength="16"></label><label>Eje vertical <input class="pzi" data-e="ey" maxlength="16"></label><label>Máximo horizontal <input class="pzi" data-e="mx" inputmode="decimal" placeholder="Sin escala"></label><label>Máximo vertical <input class="pzi" data-e="my" inputmode="decimal" placeholder="Sin escala"></label><button type="button" data-cu aria-pressed="${d.cu}">Cuadrícula</button><button type="button" data-lim>Borrar todo</button></div></details>`;
    const q=s=>z.querySelector(s),li=q('.pzl');
    const dib=()=>{li.innerHTML=pinta(d,st.sel,st.tmp);q('[data-bor]').disabled=st.sel<0;q('[data-cer]').hidden=!(st.tmp?.t==='a'&&st.tmp.p.length>2);const i=q('[data-n]');i.disabled=st.sel<0;if(document.activeElement!==i)i.value=st.sel<0?'':d.o[st.sel].n||''};
    const av=t=>q('.pza').textContent=t,guarda=()=>cambia?.(d),copia=()=>{st.pas.push(JSON.stringify(d.o));if(st.pas.length>40)st.pas.shift()};
    const pos=ev=>{const m=li.firstElementChild,b=m.getBoundingClientRect(),x=(ev.clientX-b.left)*W/b.width,y=(ev.clientY-b.top)*H/b.height,f=v=>{v=Math.max(0,Math.min(100,v));return v<1.5?0:r1(v)};return[f((x-L)/(R-L)*100),f((B-y)/(B-T)*100)]};
    const di=(a,b)=>Math.hypot(X(a[0])-X(b[0]),Y(a[1])-Y(b[1]));
    const seg=(p,a,b)=>{const ax=X(a[0]),ay=Y(a[1]),dx=X(b[0])-ax,dy=Y(b[1])-ay,px=X(p[0])-ax,py=Y(p[1])-ay,t=Math.max(0,Math.min(1,(px*dx+py*dy)/(dx*dx+dy*dy||1)));return Math.hypot(px-t*dx,py-t*dy)};
    const cerca=p=>{let m=22,k=-1;d.o.forEach((o,i)=>{let v=Math.min(...o.p.map(z=>di(p,z)));if(o.t==='r'||o.t==='f')v=Math.min(v,seg(p,o.p[0],o.p[1]));if(o.t==='c')v=Math.min(v,seg(p,o.p[0],o.p[1]),seg(p,o.p[1],o.p[2]));if(o.t==='a')v=Math.min(v+4,...o.p.map((z,j)=>seg(p,z,o.p[(j+1)%o.p.length])+4),di(p,[o.p.reduce((s,z)=>s+z[0],0)/o.p.length,o.p.reduce((s,z)=>s+z[1],0)/o.p.length]));if(v<m){m=v;k=i}});return k};
    const mete=o=>{copia();d.o.push(o);st.sel=d.o.length-1;st.tmp=null;guarda();dib();av(o.t==='x'?'Escribe el texto en «Nombre del elemento».':'Ponle nombre abajo, si lo necesita.');if(matchMedia('(pointer:fine)').matches||o.t==='x')q('[data-n]').focus({preventScroll:true})};
    const lee=p=>+d.mx>0||+d.my>0?` (${num(p[0]*(+d.mx||100)/100)}; ${num(p[1]*(+d.my||100)/100)})`:'';
    li.addEventListener('pointerdown',ev=>{if(ev.button)return;ev.preventDefault();document.activeElement?.blur?.();li.setPointerCapture(ev.pointerId);const p=pos(ev);
      if('rcf'.includes(st.u)){st.sel=-1;st.tmp={t:st.u,k:st.k,d:st.dis,p:st.u==='c'?[p,p,p]:[p,p],n:''};st.ar='n'}
      else if(st.u==='p')mete({t:'p',k:0,p:[p],n:''});else if(st.u==='x')mete({t:'x',k:0,p:[p],n:''});
      else if(st.u==='a'){st.sel=-1;st.tmp?st.tmp.p.push(p):st.tmp={t:'a',k:st.k,p:[p,p].slice(0,1),n:''};dib()}
      else{let k=-1,j=-1;if(st.sel>=0){const o=d.o[st.sel];j=o.p.findIndex(v=>di(v,p)<20);if(j>=0)k=st.sel}if(k<0){k=cerca(p);j=k<0?-1:d.o[k].p.findIndex(v=>di(v,p)<20)}st.sel=k;if(k>=0){copia();st.ar={j,p,o:JSON.parse(JSON.stringify(d.o[k].p))}}dib()}});
    li.addEventListener('pointermove',ev=>{if(!st.ar)return;const p=pos(ev);
      if(st.ar==='n'){const t=st.tmp;t.p[t.p.length-1]=p;if(t.t==='c'){const a=t.p[0],mx=(a[0]+p[0])/2,my=(a[1]+p[1])/2;t.p[1]=[r1(mx-(p[0]-a[0])*.1),r1(my-Math.abs(p[1]-a[1])*.18)]}av('Extremo'+(lee(p)||'')+'.')}
      else{const o=d.o[st.sel],f=v=>Math.max(0,Math.min(100,r1(v)));if(st.ar.j>=0)o.p[st.ar.j]=p;else o.p=st.ar.o.map(v=>[f(v[0]+p[0]-st.ar.p[0]),f(v[1]+p[1]-st.ar.p[1])]);av('Posición'+(lee(p)||'')+'.')}
      dib()});
    const fin=()=>{if(st.ar==='n'){const t=st.tmp;st.ar=null;if(di(t.p[0],t.p.at(-1))>12)mete(t);else{st.tmp=null;dib();av(AY[st.u])}}else if(st.ar){st.ar=null;guarda()}};
    li.addEventListener('pointerup',fin);li.addEventListener('pointercancel',()=>{st.ar=null;st.tmp=null;dib()});
    z.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||!z.contains(b))return;const s=b.dataset;
      if(s.u){st.u=s.u;st.tmp=null;if(s.u!=='m')st.sel=-1;z.querySelectorAll('[data-u]').forEach(x=>x.setAttribute('aria-pressed',x===b));av(AY[s.u]);dib()}
      else if(s.k!==undefined){st.k=+s.k;z.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(st.sel>=0){copia();d.o[st.sel].k=st.k;guarda()}dib()}
      else if('dis' in s){st.dis=!st.dis;b.setAttribute('aria-pressed',st.dis);if(st.sel>=0){copia();d.o[st.sel].d=st.dis;guarda()}dib()}
      else if('des' in s){if(st.tmp)st.tmp=null;else if(st.pas.length)d.o=JSON.parse(st.pas.pop());st.sel=-1;guarda();dib()}
      else if('bor' in s){copia();d.o.splice(st.sel,1);st.sel=-1;guarda();dib()}
      else if('cer' in s)mete(st.tmp);
      else if('cu' in s){d.cu=!d.cu;b.setAttribute('aria-pressed',d.cu);guarda();dib()}
      else if('lim' in s){copia();d.o=[];st.sel=-1;st.tmp=null;guarda();dib()}});
    z.addEventListener('input',ev=>{const s=ev.target.dataset;if('n' in s&&st.sel>=0)d.o[st.sel].n=ev.target.value;else if(s.e)d[s.e]=s.e[0]==='m'?ev.target.value.replace(',','.'):ev.target.value;ev.stopPropagation();guarda();dib()});
    z.addEventListener('keydown',ev=>{if(ev.target.matches('input')){if(ev.key==='Enter')ev.target.blur();return}if((ev.key==='Delete'||ev.key==='Backspace')&&st.sel>=0){ev.preventDefault();q('[data-bor]').click()}});
    for(const k of ['ex','ey','mx','my'])q(`[data-e=${k}]`).value=d[k];
    av(AY.r);dib()};

  // Página de práctica: enunciado, pizarra en blanco y tiempo. El modelo solo aparece al terminar.
  const K='ade1piz',mem=(()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return{}}})(),save=()=>{try{localStorage.setItem(K,JSON.stringify(mem))}catch{}};
  let reloj;
  const pagina=(app,a,i)=>{clearInterval(reloj);const h='#'+a.id,G=a.graficos,g=G[i];
    if(i===null||!(g||i===99)){const hechos=G.filter(x=>mem[x.id]?.n!==undefined).length;
      app.innerHTML=`<div class="top row barra"><button class="vol" data-ir="${h}">Volver a la ruta</button></div><h1 class="tit">Pizarra</h1><p>Lee el enunciado y dibuja el gráfico desde cero, como en el examen: sin pistas y con tiempo. Al terminar lo comparas con el modelo y te corriges con una lista de comprobación.</p><p class="mut">${hechos?`Has hecho ${hechos} de ${G.length}.`:`${G.length} gráficos para practicar.`}</p>
      <button class="man" data-ir="${h}/graficos/99"><b>✎</b><span>Pizarra libre<small>Sin enunciado, para ensayar cualquier gráfico</small></span></button>
      ${[...new Set(G.map(x=>x.man[0]))].map(n=>`<h3 class="pzh">${a.manuales[n]}</h3><div class="par">${G.map((x,j)=>x.man[0]!==n?'':`<button class="man" data-ir="${h}/graficos/${j}"><b>${j+1}</b><span>${x.t}<small>${x.min} min${mem[x.id]?.n!==undefined?`. Última vez: ${mem[x.id].n} de ${x.crit.length}`:''}</small></span></button>`).join('')}</div>`).join('')}`;return}
    if(!g){app.innerHTML=`<div class="top row barra"><button class="vol" data-ir="${h}/graficos">Pizarra</button></div><h1 class="tit">Pizarra libre</h1><div id="pz"></div>`;pon(app.querySelector('#pz'),mem.libre,d=>{mem.libre=d;save()});return}
    const ini=Date.now();let dib=nuevo(),fin=false;
    app.innerHTML=`<div class="top row barra"><button class="vol" data-ir="${h}/graficos">Pizarra</button><span class="tm" id="ptm" role="timer"></span></div><h1 class="tit">Gráfico ${i+1}</h1><div class="q">${MATE.txt(g.q)}</div><div id="pz"></div><p><button class="go" id="pfin">He terminado: comparar con el modelo</button></p><div id="pmod"></div>`;
    pon(app.querySelector('#pz'),dib,d=>dib=d);
    const tic=()=>{const t=app.querySelector('#ptm');if(!t||fin)return clearInterval(reloj);const s=Math.round(g.min*60-(Date.now()-ini)/1000),v=Math.abs(s);t.textContent=(s<0?'+':'')+String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');t.classList.toggle('low',s<30)};tic();reloj=setInterval(tic,1000);
    app.querySelector('#pfin').onclick=ev=>{ev.stopPropagation();if(!dib.o.length){ev.target.textContent='Dibuja algo antes de ver el modelo';return}fin=true;clearInterval(reloj);const mi=Math.max(1,Math.round((Date.now()-ini)/6e4));
      app.querySelector('#pz').hidden=true;ev.target.parentNode.hidden=true;
      app.querySelector('#pmod').innerHTML=`<p class="mut">Has tardado ${mi} min. Tiempo recomendado: ${g.min} min.</p><div class="pzm">${ver(dib)}${GR[g.fig](g.pan,g.pie)}</div><div class="caja"><h3>Marca lo que tiene tu gráfico</h3>${g.crit.map((c,j)=>`<label><input type="checkbox" data-pc="${j}"><span>${MATE.txt(c)}</span></label>`).join('')}<strong id="pnt">0 de ${g.crit.length}</strong></div>${g.exp?`<div class="caja"><h3>Cómo se explica</h3>${MATE.txt(g.exp)}</div>`:''}<div class="row"><button data-ir="${h}/${g.man[0]}/${g.man[1]}">Leer su apartado</button><button id="prep">Repetir</button>${G[i+1]?`<button class="go" data-ir="${h}/graficos/${i+1}">Siguiente gráfico</button>`:''}</div>`;
      const cu=()=>{const n=app.querySelectorAll('[data-pc]:checked').length;app.querySelector('#pnt').textContent=`${n} de ${g.crit.length}`;mem[g.id]={n,t:Date.now()};save()};cu();
      app.querySelector('#pmod').onchange=cu;app.querySelector('#prep').onclick=ev=>{ev.stopPropagation();pagina(app,a,i)};scrollTo(0,0)}};
  return{pon,ver,pagina,nuevo}})();
