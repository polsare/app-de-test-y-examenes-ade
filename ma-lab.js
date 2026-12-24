// Laboratorio de matemáticas: mover una función y ver su derivada, y resolver una matriz paso a paso.
const LABO=(()=>{
  const {F,n,q,val,cero,pol,ev,der,mat,det,inv,rango,id,sm,esc,vec,par,mul,men,por,entre,mas}=MU,x=s=>MATE.txt(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
  // —— Funciones ——
  const FU=[
   {t:'Parábola',c:['a','b','c'],v:[1,-4,1],f:([a,b,c])=>u=>a*u*u+b*u+c,d:([a,b])=>u=>2*a*u+b,s:([a])=>()=>2*a,e:([a,b,c])=>pol([a,b,c]),g:([a,b])=>pol([2*a,b])},
   {t:'Grado 3',c:['a','b','c','d'],v:[1,-3,-2,4],f:([a,b,c,d])=>u=>a*u**3+b*u*u+c*u+d,d:([a,b,c])=>u=>3*a*u*u+2*b*u+c,s:([a,b])=>u=>6*a*u+2*b,e:v=>pol(v),g:v=>pol(der(v))},
   {t:'Exponencial',c:['a','k'],v:[1,1],f:([a,k])=>u=>a*Math.exp(k*u),d:([a,k])=>u=>a*k*Math.exp(k*u),s:([a,k])=>u=>a*k*k*Math.exp(k*u),e:([a,k])=>MU.suma([[a,`e^{${MU.suma([[k,'x']])}}`]]),g:([a,k])=>MU.suma([[a*k,`e^{${MU.suma([[k,'x']])}}`]])},
   {t:'Logaritmo',c:['a','b'],v:[1,0],f:([a,b])=>u=>u>0?a*Math.log(u)+b:NaN,d:([a])=>u=>u>0?a/u:NaN,s:([a])=>u=>u>0?-a/u/u:NaN,e:([a,b])=>MU.suma([[a,'ln(x)'],[b,'']]),g:([a])=>a?`[${n(a)}/x]`:'0'}];
  let E={k:0,v:[...FU[0].v],u:3,M:[['2','1'],['1','2']],p:0};
  const dib=()=>{const w=FU[E.k],f=w.f(E.v),d=w.d(E.v),y=f(E.u),m=d(E.u),ok=isFinite(y),X=[-6,6],r=ok&&Math.abs(y)>9?Math.ceil(Math.abs(y)*1.25):10;
    const el=[['f',1,f,-6,6,'',{k:240}],...(ok?[['f',2,t=>y+m*(t-E.u),-6,6,''],['p',E.u,y,`(${n(E.u)}, ${n(y)})`,E.u>2?{a:'end',dx:-10}:{}]]:[])];
    return PLANO({x:X,y:[-r,r],h:300,el},ok?`Rosa, la función. Azul, su recta tangente en $x = ${n(E.u)}$.`:'Rosa, la función.')};
  const texto=()=>{const w=FU[E.k],y=w.f(E.v)(E.u),m=w.d(E.v)(E.u),z=w.s(E.v)(E.u),ok=isFinite(y),p=Math.abs(m)<.005?0:m,c=Math.abs(z)<.005?0:z;
    return `<p>${x(`$f(x) = ${w.e(E.v)}$. Su derivada es $f'(x) = ${w.g(E.v)}$.`)}</p><ul>${ok?`<li>${x(`Altura: $f(${n(E.u)}) = ${n(y)}$.`)}</li><li>${x(`Primera derivada: $f'(${n(E.u)}) = ${n(m)}$. ${p>0?'Es positiva: la función **sube**.':p<0?'Es negativa: la función **baja**.':'Es 0: la función está **plana**.'}`)}</li><li>${x(`Segunda derivada: $f''(${n(E.u)}) = ${n(z)}$. ${c>0?'Es positiva: forma de **U**.':c<0?'Es negativa: forma de **∩**.':'Es 0: ni U ni ∩ en este punto.'}`)}</li>${p?'':`<li>${x(c>0?'Plana y con forma de U: aquí hay un **mínimo**.':c<0?'Plana y con forma de ∩: aquí hay un **máximo**.':'Plana, pero la segunda derivada no decide.')}</li>`}`:`<li>${x('El logaritmo no existe para $x ≤ 0$. Mueve el punto a la derecha.')}</li>`}</ul>`};
  const des=(i,t,v,a,b,p)=>`<label>${t} <output id="lo${i}">${n(v)}</output><input type="range" data-l="${i}" min="${a}" max="${b}" step="${p}" value="${v}"></label>`;
  // —— Matrices ——
  const lee=t=>{const m=/^\s*([-−]?\d+(?:[.,]\d+)?)(?:\s*\/\s*(\d+))?\s*$/.exec(t);if(!m||+m[2]===0)return null;const s=m[1].replace('−','-').replace(',','.'),k=(s.split('.')[1]||'').length;return entre(F(Math.round(+s*10**k),10**k),m[2]?+m[2]:1)};
  const raices=(A,T,D)=>{if(A.length===2){const t=val(T),d=val(D),z=t*t-4*d;if(z<-1e-9)return null;const r=Math.sqrt(Math.max(z,0));return[(t-r)/2,(t+r)/2]}
    // Grado 3: se buscan primero raíces enteras, como en clase.
    const S2=[[0,1],[0,2],[1,2]].reduce((s,[i,j])=>mas(s,men(por(A[i][i],A[j][j]),por(A[i][j],A[j][i]))),F(0)),p=u=>-(u**3)+val(T)*u*u-val(S2)*u+val(D);for(let k=0;k<=60;k++)for(const u of [k,-k])if(Math.abs(p(u))<1e-9){const b=val(T)-u,c=val(S2)-u*b,z=b*b-4*c;return z<-1e-9?[u]:[u,(b-Math.sqrt(Math.max(z,0)))/2,(b+Math.sqrt(Math.max(z,0)))/2].sort((a,b)=>a-b)}return 0};
  // Vector propio con números enteros: una fila libre del sistema (A − λI)v = 0.
  const prop=(A,l)=>{const B=sm(A,esc(l,id(A.length)),-1),f=B.map(r=>r.map(z=>F(z))),m=A.length,piv=[];let k=0;for(let c=0;c<m&&k<m;c++){const p=f.findIndex((r,i)=>i>=k&&!cero(r[c]));if(p<0)continue;[f[k],f[p]]=[f[p],f[k]];const d=f[k][c];f[k]=f[k].map(z=>entre(z,d));f.forEach((r,i)=>{if(i!==k){const t=r[c];f[i]=r.map((z,j)=>men(z,por(t,f[k][j])))}});piv.push(c);k++}
    return[...Array(m).keys()].filter(c=>!piv.includes(c)).map(c=>{const v=Array(m).fill(F(0));v[c]=F(1);piv.forEach((p,i)=>v[p]=por(-1,f[i][c]));const g=v.reduce((s,z)=>s*z[1]/MU.mcd(s,z[1]),1);return v.map(z=>por(z,g))})};
  const calc=()=>{const A=E.M.map(f=>f.map(lee));if(A.flat().some(z=>!z))return'<p>Escribe un número en cada casilla. Valen negativos, decimales y fracciones como 1/2.</p>';
    const m=A.length,D=det(A),R=rango(A),T=A.reduce((s,f,i)=>mas(s,f[i]),F(0)),S=A.every((f,i)=>f.every((z,j)=>val(z)===val(A[j][i]))),o=[],P=(t,...b)=>o.push(`<h3>${t}</h3><p>${b.map(x).join('</p><p>')}</p>`),pr=(...i)=>i.map(([a,b],k)=>k?par(A[a][b]):q(A[a][b])).join('·');
    if(m===2)P('Determinante',`Diagonal que baja menos diagonal que sube: $${pr([0,0],[1,1])} − ${val(A[0][1])<0?`(${pr([0,1],[1,0])})`:pr([0,1],[1,0])} = ${q(D)}$.`);
    else{const s=[[[0,0],[1,1],[2,2]],[[0,1],[1,2],[2,0]],[[0,2],[1,0],[2,1]]],t=[[[0,2],[1,1],[2,0]],[[0,1],[1,0],[2,2]],[[0,0],[1,2],[2,1]]],h=l=>l.map(i=>i.reduce((z,[a,b])=>por(z,A[a][b]),F(1))),a=h(s),b=h(t),z=l=>l.reduce(mas);P('Determinante, por Sarrus',`Suman: $${s.map(i=>pr(...i)).join('$; $')}$. En total, $${q(z(a))}$.`,`Restan: $${t.map(i=>pr(...i)).join('$; $')}$. En total, $${q(z(b))}$.`,`$${q(z(a))} − ${par(z(b))} = ${q(D)}$.`)}
    P('Rango',cero(D)?`El determinante es 0, así que alguna fila sobra. El rango es **${R}**.`:`El determinante no es 0: todas las filas aportan algo. El rango es **${m}**.`);
    if(cero(D))P('Inversa','No tiene, porque el determinante es 0.');
    else{const I=inv(A);P('Inversa',`$A^{−1} = ${mat(I)}$.`,m===2?`Se intercambian los números de la diagonal, se cambia el signo de los otros dos y se divide entre $${q(D)}$.`:`Cada casilla es el determinante pequeño que queda al tachar, con su signo, dado la vuelta y dividido entre $${q(D)}$.`,`Prueba: primera fila de A por primera columna de la inversa, $${A[0].map((z,k)=>`${k?par(z):q(z)}·${par(I[k][0])}`).join(' + ')} = 1$.`)}
    const L=raices(A,T,D),en=L&&L.every(z=>Math.abs(z*2-Math.round(z*2))<1e-7),su=`Suman lo mismo que la diagonal, $${q(T)}$, y multiplican lo mismo que el determinante, $${q(D)}$.`;
    if(m===2)P('Polinomio característico',`$${MU.suma([[1,'λ^2'],[por(-1,T),'λ'],[D,'']])}$`);
    if(L===0)P('Valores propios','Ninguno es un número entero. En esta calculadora no se muestran.');
    else if(!L)P('Valores propios','No tiene valores propios reales: la ecuación lleva dentro la raíz de un número negativo.','Por eso **no es diagonalizable** con números reales.');
    else if(L.length<m)P('Valores propios',`Solo tiene uno real: $${n(L[0])}$.`,'Por eso **no es diagonalizable** con números reales.');
    else{P('Valores propios',`$${L.map(z=>n(z)).join('$, $')}$${en?'':', redondeados'}. ${su}`);
      const u=[...new Set(L.map(z=>Math.round(z*1e6)/1e6))];if(en){const V=u.map(l=>[l,prop(A,F(Math.round(l*2),2))]),c=V.reduce((s,[,v])=>s+v.length,0);
        P('Vectores propios',...V.map(([l,v])=>`Para $λ = ${n(l)}$: $${v.map(vec).join('$ y $')}$${v.length>1?', y sus combinaciones':', y sus múltiplos'}. ${v.length===1?`Prueba: $A·v = ${vec(mul(A,v[0].map(z=>[z])).map(z=>z[0]))}$.`:''}`));
        P('¿Es diagonalizable?',S?'**Sí**, porque es simétrica.':u.length===m?'**Sí**, porque todos los valores propios son distintos.':c===m?`**Sí**. Se repite un valor propio, pero hay ${m} vectores independientes.`:`**No**. Se repite un valor propio y solo hay ${c===1?'un vector independiente':c+' vectores independientes'}. Hacen falta ${m}.`)}
      else P('¿Es diagonalizable?',S?'**Sí**, porque es simétrica.':u.length===m?'**Sí**, porque todos los valores propios son distintos.':'Se repite un valor propio: hay que contar los vectores.')}
    return o.join('')};
  const casillas=()=>`<div class="lmz" style="grid-template-columns:repeat(${E.M.length},1fr)">${E.M.flatMap((f,i)=>f.map((z,j)=>`<input data-z="${i},${j}" value="${String(z).replace(/[&"<]/g,'')}" inputmode="text" autocomplete="off" aria-label="Fila ${i+1}, columna ${j+1}">`)).join('')}</div>`;
  const pagina=(app,a)=>{
    const w=()=>FU[E.k];
    app.innerHTML=`<div class="top row barra"><button class="vol" data-ir="#${a.id}">Volver a la ruta</button></div><h1 class="tit">Laboratorio</h1><p>Para ver lo que los resúmenes cuentan. Cambia los números y mira qué pasa.</p>
    <section class="lab"><h2>Mueve una función</h2><div class="row" role="group" aria-label="Tipo de función">${FU.map((f,i)=>`<button data-fu="${i}" aria-pressed="${i===E.k}">${f.t}</button>`).join('')}</div>
    <div class="ldo"><div id="lf"></div><div class="lde" id="ld"></div></div><div id="lt"></div>
    <p class="mut">Prueba a llevar el punto a lo más bajo de la curva: la recta azul se queda horizontal y la derivada vale 0.</p></section>
    <section class="lab"><h2>Resuelve una matriz paso a paso</h2><div class="row"><button data-tm2="2" aria-pressed="${E.M.length===2}">2 × 2</button><button data-tm2="3" aria-pressed="${E.M.length===3}">3 × 3</button><button data-az>Otra matriz al azar</button></div><div id="lz">${casillas()}</div><div id="lr" aria-live="polite"></div></section>`;
    const $=s=>app.querySelector(s),des2=()=>{$('#ld').innerHTML=des('u','Punto, x =',E.u,-6,6,.25)+w().c.map((c,i)=>des(i,c+' =',E.v[i],-6,6,E.k===2&&i===1?.25:.5)).join('')},f=()=>{$('#lf').innerHTML=dib();$('#lt').innerHTML=texto()},r=()=>{$('#lr').innerHTML=calc()};
    des2();f();r();
    app.querySelectorAll('.lab').forEach(s=>{s.addEventListener('input',e=>{const t=e.target,l=t.dataset.l;if(l!==undefined){if(l==='u')E.u=+t.value;else E.v[+l]=+t.value;$('#lo'+l).textContent=n(+t.value);f()}else if(t.dataset.z){const [i,j]=t.dataset.z.split(',');E.M[i][j]=t.value;r()}});
     s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
      if(d.fu){E.k=+d.fu;E.v=[...w().v];E.u=E.k===3?1:E.k===2?0:3;app.querySelectorAll('[data-fu]').forEach(z=>z.setAttribute('aria-pressed',z===b));des2();f()}
      else{const m=+(d.tm2||E.M.length);if('az' in d)E.M=azar(m);else if(m!==E.M.length)E.M=m===2?[['2','1'],['1','2']]:[['2','0','0'],['1','3','0'],['1','1','3']];app.querySelectorAll('[data-tm2]').forEach(z=>z.setAttribute('aria-pressed',+z.dataset.tm2===m));$('#lz').innerHTML=casillas();r()}})})};
  // Matriz al azar con valores propios enteros, para que las cuentas salgan limpias.
  const azar=m=>{const P=MU.hasta(()=>Array.from({length:m},()=>Array.from({length:m},()=>MU.r(-1,2))),P=>[1,-1].includes(val(det(P)))),L=id(m).map(f=>{const l=MU.r(-3,4);return f.map(z=>z*l)});return mul(mul(P,L),inv(P)).map(f=>f.map(z=>n(val(z))))};
  return{pagina,calc:M=>{const g=E.M;E.M=M;const o=calc();E.M=g;return o},azar}})();
