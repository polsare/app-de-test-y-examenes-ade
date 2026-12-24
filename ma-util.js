// Ayudas de Fundamentos de matemáticas: números al azar, escritura de fórmulas y cálculo exacto con fracciones.
const MU=(()=>{
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),nz=(a,b)=>{let x;do x=r(a,b);while(!x);return x},el=a=>a[r(0,a.length-1)];
  // Repite el generador hasta que se cumpla la condición. Así cada bloque puede pedir números «bonitos».
  const hasta=(g,ok)=>{for(let i=0;i<4000;i++){const x=g();if(ok(x))return x}throw Error('sin solución: '+g)};
  const mcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
  // Fracciones: [numerador, denominador] con denominador positivo. Todas las operaciones admiten también enteros.
  const F=(n,d=1)=>{if(Array.isArray(n))return n;const g=mcd(n,d)||1;return d<0?[-n/g||0,-d/g]:[n/g||0,d/g]};
  const mas=(a,b)=>{a=F(a);b=F(b);return F(a[0]*b[1]+b[0]*a[1],a[1]*b[1])},por=(a,b)=>{a=F(a);b=F(b);return F(a[0]*b[0],a[1]*b[1])},men=(a,b)=>mas(a,por(-1,b)),entre=(a,b)=>{b=F(b);return por(a,F(b[1],b[0]))},val=a=>{a=F(a);return a[0]/a[1]};
  const n=(x,d=2)=>{const y=Math.round(x*10**d)/10**d;return(Object.is(y,-0)?0:y).toLocaleString('es-ES',{maximumFractionDigits:d,useGrouping:'always'}).replace('-','−')};
  // Escribe una fracción en el lenguaje de MATE: 3, −2, [1/2], −[3/4].
  const q=a=>{a=F(a);return a[1]===1?n(a[0]):(a[0]<0?'−':'')+`[${n(Math.abs(a[0]))}/${n(a[1])}]`};
  const neg=a=>val(a)<0,ab=a=>neg(a)?por(-1,a):F(a),cero=a=>F(a)[0]===0,uno=a=>{a=F(a);return a[0]===1&&a[1]===1};
  // Suma de términos [[coeficiente, letra], …]: escribe 2x − y + 3 sin ceros ni unos sobrantes.
  const suma=t=>{let o='';for(const [c,l] of t){if(cero(c))continue;const a=ab(c),z=l?(uno(a)?'':q(a))+l:q(a);o+=o?(neg(c)?' − ':' + ')+z:(neg(c)?'−':'')+z}return o||'0'};
  // Polinomio a partir de sus coeficientes, del grado mayor al término independiente.
  const pol=(c,x='x')=>suma(c.map((a,i)=>{const g=c.length-1-i;return[a,g?x+(g>1?`^${g>9?`{${g}}`:g}`:''):'']}));
  const ev=(c,x)=>c.reduce((s,a)=>mas(por(s,x),a),F(0)),der=c=>c.slice(0,-1).map((a,i)=>por(a,c.length-1-i)),prim=c=>[...c.map((a,i)=>entre(a,c.length-i)),F(0)];
  const pp=(a,b)=>{const o=Array(a.length+b.length-1).fill(0).map(()=>F(0));a.forEach((x,i)=>b.forEach((y,j)=>o[i+j]=mas(o[i+j],por(x,y))));return o};
  const vec=v=>`(${v.map(q).join(', ')})`,mat=M=>`⟦${M.map(f=>f.map(x=>typeof x==='string'?x.replace(/ /g,''):q(x)).join(' ')).join(';')}⟧`;
  const mul=(A,B)=>A.map(f=>B[0].map((_,j)=>f.reduce((s,x,k)=>mas(s,por(x,B[k][j])),F(0)))),tr=A=>A[0].map((_,j)=>A.map(f=>f[j])),sm=(A,B,k=1)=>A.map((f,i)=>f.map((x,j)=>mas(x,por(k,B[i][j])))),esc=(k,A)=>A.map(f=>f.map(x=>por(k,x)));
  const det=A=>A.length===1?F(A[0][0]):A[0].reduce((s,x,j)=>mas(s,por(por(j%2?-1:1,x),det(A.slice(1).map(f=>f.filter((_,k)=>k!==j))))),F(0));
  const inv=A=>{const d=det(A),m=A.length;if(cero(d))return null;return tr(A.map((f,i)=>f.map((_,j)=>entre(por((i+j)%2?-1:1,m===1?1:det(A.filter((_,k)=>k!==i).map(g=>g.filter((_,k)=>k!==j)))),d))))};
  const rango=A=>{const M=A.map(f=>f.map(x=>F(x)));let k=0;for(let c=0;c<M[0].length&&k<M.length;c++){const p=M.findIndex((f,i)=>i>=k&&!cero(f[c]));if(p<0)continue;[M[k],M[p]]=[M[p],M[k]];for(let i=k+1;i<M.length;i++){const t=entre(M[i][c],M[k][c]);M[i]=M[i].map((x,j)=>men(x,por(t,M[k][j])))}k++}return k};
  const id=m=>Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>+(i===j)));
  const ec=(f,b,l='xyz')=>suma(f.map((c,i)=>[c,l[i]]))+` = ${typeof b==='string'?b:q(b)}`,sis=(A,b,l)=>`⟪${A.map((f,i)=>ec(f,b[i],l)).join(';')}⟫`;
  // (x − a): escribe el factor con el signo correcto. x0(3) da «x − 3».
  const x0=(a,x='x')=>cero(a)?x:`${x} ${neg(a)?'+':'−'} ${q(ab(a))}`,par=a=>neg(a)?`(${q(a)})`:q(a),mix=a=>{a=[...a];for(let i=a.length;i-->1;){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
  // Explica cómo se resuelve ax + by = e; cx + dy = f por reducción, con números enteros.
  const red=(A,B,l='xy')=>{const [[a,b],[c,d]]=A,[e,f]=B,D=a*d-b*c,[X,Y]=l,x=F(e*d-b*f,D),y=F(a*f-e*c,D),ig=(k,z,v)=>k===1?`$${z} = ${q(v)}$`:`$${suma([[k,z]])} = ${n(val(por(k,v)))}$, así que $${z} = ${q(v)}$`;
    // Ya se sabe una letra (s = 1, la segunda): se despeja la otra en la ecuación i.
    const otra=(i,s)=>{const [p,r]=A[i],k=s?p:r,o=s?r:p,v=s?y:x,w=s?x:y,z=s?X:Y;return`Al sustituir en la ${i?'segunda':'primera'}, $${suma([[k,z]])} ${o<0?'−':'+'} ${Math.abs(o)===1?'':Math.abs(o)+'·'}${par(v)} = ${n(B[i])}$, y sale $${z} = ${q(w)}$.`};
    for(const i of [0,1]){const [p,r]=A[i],o=1-i,t=`La ${i?'segunda':'primera'} ecuación solo tiene una letra: `;
      if(!p)return t+ig(r,Y,y)+(A[o][0]&&A[o][1]?'. '+otra(o,1):`. La otra: ${ig(A[o][0],X,x)}.`);
      if(!r)return t+ig(p,X,x)+(A[o][0]&&A[o][1]?'. '+otra(o,0):`. La otra: ${ig(A[o][1],Y,y)}.`)}
    const g=Math.abs(a*c)/mcd(a,c),m=g/Math.abs(a),k=g/Math.abs(c),s=Math.sign(a)===Math.sign(c)?-1:1,mu=[m>1&&`la primera por ${m}`,k>1&&`la segunda por ${k}`].filter(Boolean).join(' y ');
    return`${mu?`Multiplica ${mu}, para que las dos lleven el mismo número de $${X}$. `:''}${s<0?'Resta':'Suma'} las dos ecuaciones y la $${X}$ desaparece: ${ig(m*b+s*k*d,Y,y)}. ${otra(0,1)}`};
  return{red,r,nz,el,hasta,mcd,F,mas,por,men,entre,val,n,q,neg,ab,cero,uno,suma,pol,ev,der,prim,pp,vec,mat,mul,tr,sm,esc,det,inv,rango,id,ec,sis,x0,par,mix}})();
