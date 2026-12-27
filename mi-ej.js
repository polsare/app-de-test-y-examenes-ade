// Ejercicios de Microeconomía. Cada función devuelve un bloque (mismo formato que mi-abi.js) con números nuevos cada vez.
const MIEJ=[];
{
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),el=a=>a[r(0,a.length-1)];
const n=(x,d=2)=>{x=+x.toFixed(d);if(Object.is(x,-0))x=0;const [e,f]=Math.abs(x).toString().split('.');return(x<0?'−':'')+e.replace(/\B(?=(\d{3})+$)/g,'.')+(f?','+f:'')};
// Condición de la corrección automática para un número: admite el redondeo a uno o dos decimales.
const D=x=>{x=Math.abs(x);const s=new Set([x.toFixed(2),x.toFixed(1),String(+x.toFixed(2)),String(+x.toFixed(1))]);if(Math.abs(x-Math.round(x))<1e-9)s.add(String(Math.round(x)));else if(Math.abs(x-+x.toFixed(1))>1e-9)s.add(String(Math.floor(x*100)/100));return'(?:'+[...s].map(v=>'#'+v).join('|')+')'};
var AZAR={r,el,n,D}; // Los usa también em-ej.js.
const E=(...f)=>MIEJ.push(...f.map(g=>()=>g().replace(/(^|[^\d,.·])1([qQxy](?![\d]))/g,'$1$2')));
// ---------- Manual 1 ----------
E(()=>{const P=r(8,20),b=r(2,5),c=r(2,5),Q=b*c*r(2,Math.max(2,Math.floor((c*P-c)/(b*c)))),a=Q+b*P,d=c*P-Q,q=el([1,2,3]),T=P-q,X=a-b*T,O=c*T-d,pm=a/b,pn=d/c,EC=(pm-P)*Q/2,EP=(P-pn)*Q/2;if(d<=0||O<=0)return MIEJ[0]();
return`? 11 6,7,9 e
En un mercado de abonos de piscina, la demanda es $Q_d=${a}-${b}P$ y la oferta es $Q_s=${c}P-${d}$.
a) Calcula el precio y la cantidad de equilibrio.
b) Calcula el excedente del consumidor y el del productor.
c) El ayuntamiento fija un precio máximo de ${T} €. ¿Qué desequilibrio aparece y de cuántas unidades?
= **a) Equilibrio**
En el equilibrio, lo que se quiere comprar es igual a lo que se quiere vender. Se igualan las dos funciones y se despeja P.
$$ ${a}-${b}P=${c}P-${d} ;; ${a+d}=${b+c}P ⟹ P=${P} ;; Q=${a}-${b}·${P}=${n(Q)}
Comprobación con la oferta: ${c} · ${P} − ${d} = ${n(Q)}.
**b) Excedentes**
La demanda corta el eje de precios en ${a}/${b} = ${n(pm)} y la oferta en ${d}/${c} = ${n(pn)}. Cada excedente es un triángulo: su altura va del precio de equilibrio a ese corte, y su base es la cantidad.
$$ EC=[(${n(pm)}-${P})·${n(Q)}/2]=${n(EC)} € ;; EP=[(${P}-${n(pn)})·${n(Q)}/2]=${n(EP)} €
@x-exc:${a/b}:${1/b}:${d/c}:${1/c}@
**c) Precio máximo**
Está por debajo del equilibrio, así que tiene efecto.
$$ Q_d=${a}-${b}·${T}=${n(X)} ;; Q_s=${c}·${T}-${d}=${n(O)} ;; ${n(X)}-${n(O)}=${n(X-O)}
Hay un **exceso de demanda** de ${n(X-O)} unidades. Solo se venden las ${n(O)} que se ofrecen.
@x-tope:${a/b}:${1/b}:${d/c}:${1/c}:${T}@
* Equilibrio: P = ${P} € y Q = ${n(Q)} :: ${D(P)}&${D(Q)}
* Excedente del consumidor de ${n(EC)} € :: ${D(EC)}
* Excedente del productor de ${n(EP)} €, empezando donde la oferta corta el eje :: ${D(EP)}
* A ${T} € hay un exceso de demanda de ${n(X-O)} unidades :: ${D(X-O)}&(exceso|escasez|faltan)
% Iguala oferta y demanda.
% Los excedentes son triángulos: busca dónde corta cada curva el eje de precios.`},
()=>{const b=el([1,2]),d=el([1,2,3]),Q=r(5,12)*4,Pe=r(20,40)+b*0,A=Pe+b*Q,c=Math.max(1,Pe-d*Q),k=el([2,3,4]);const AA=c+(b+d)*Q,P0=AA-b*Q,t=(b+d)*k,Q1=Q-k,Pc=AA-b*Q1,Pv=c+d*Q1,R=t*Q1,L=t*k/2;
return`? 11 8,9,13 e
La demanda de un refresco es $P=${AA}-${b===1?'':b}Q$ y la oferta es $P=${c}+${d===1?'':d}Q$. El Gobierno pone un impuesto de ${t} € por unidad.
a) Calcula el equilibrio sin impuesto.
b) Calcula la nueva cantidad, lo que paga el comprador y lo que recibe el vendedor.
c) Calcula la recaudación y la pérdida irrecuperable de eficiencia.
d) ¿Quién soporta más parte del impuesto? ¿Por qué?
= **a) Sin impuesto**
Las dos funciones dan el precio, así que se igualan los precios.
$$ ${AA}-${b===1?'':b}Q=${c}+${d===1?'':d}Q ⟹ Q=[${AA-c}/${b+d}]=${Q} ;; P=${AA}-${b}·${Q}=${P0} €
**b) Con impuesto**
El comprador paga ${t} € más de lo que recibe el vendedor.
$$ ${AA}-${b===1?'':b}Q=${c}+${d===1?'':d}Q+${t} ⟹ Q=[${AA-c-t}/${b+d}]=${Q1} ;; P_c=${AA}-${b}·${Q1}=${Pc} € ;; P_v=${c}+${d}·${Q1}=${Pv} €
Comprobación: ${Pc} − ${Pv} = ${t}.
**c) Recaudación y pérdida**
El Gobierno cobra el impuesto en cada unidad que **se vende**. La pérdida de eficiencia (PIE) es el triángulo de las ${k} unidades que ya no se venden.
$$ R=${t}·${Q1}=${n(R)} € ;; PIE=[${t}·(${Q}-${Q1})/2]=${n(L)} €
**d) Quién lo paga**
El comprador paga ${Pc-P0} € más que antes y el vendedor recibe ${P0-Pv} € menos. ${b===d?'Se lo reparten a medias, porque las dos curvas tienen la misma pendiente.':(b>d?'Lo soporta más el comprador, porque su curva tiene más pendiente: reacciona menos al precio.':'Lo soporta más el vendedor, porque su curva tiene más pendiente: reacciona menos al precio.')}
@x-imp:${AA}:${b}:${c}:${d}:${t}@
* Equilibrio inicial: Q = ${Q} y P = ${P0} € :: ${D(Q)}&${D(P0)}
* Con impuesto: Q = ${Q1}, el comprador paga ${Pc} € y el vendedor recibe ${Pv} € :: ${D(Q1)}&${D(Pc)}&${D(Pv)}
* Recaudación de ${n(R)} € :: ${D(R)}
* Pérdida de eficiencia de ${n(L)} € :: ${D(L)}
* ${b===d?'Se reparte a medias':'Lo soporta más el '+(b>d?'comprador':'vendedor')}, y lo razona con la elasticidad o la pendiente :: ${b===d?'mitad|medias|igual':(b>d?'comprador|consumidor':'vendedor|productor|empresa')}
% Precio del comprador = precio del vendedor + impuesto.
% La pérdida es un triángulo con base igual a las unidades que dejan de venderse.`},
()=>{const b=el([2,4,5]),pm=el([20,30,40,50]),a=b*pm,P=el([.2,.3,.6,.7,.8].map(x=>x*pm)),Q=a-b*P,e=-b*P/Q,s=el([5,10]),PM=pm/2,QM=a/2,el1=Math.abs(e)>1;
return`? 11 13,14 e
La demanda semanal de una sala de escape es $Q=${a}-${b}P$. Ahora cobra ${n(P)} € por persona.
a) Calcula la elasticidad precio en ese punto y di cómo es la demanda.
b) Con esa elasticidad, ¿qué tanto por ciento cambiaría la cantidad, de forma aproximada, si sube el precio un ${s} %?
c) ¿Le conviene subir o bajar el precio para ingresar más?
d) ¿Con qué precio ingresaría lo máximo posible y cuánto?
= **a) Elasticidad**
Dice en qué porcentaje cambia la cantidad si el precio sube un 1 %. Primero se halla la cantidad con ese precio; después se multiplica la derivada por P/Q.
$$ Q=${a}-${b}·${n(P)}=${n(Q)} ;; ε=[dQ/dP]·[P/Q]=-${b}·[${n(P)}/${n(Q)}]=${n(e)}
En valor absoluto es ${el1?'mayor':'menor'} que 1: demanda **${el1?'elástica':'inelástica'}**.
**b) Cambio de la cantidad**
$$ ${n(e)}·${s} %=${n(e*s)} %
La cantidad bajaría aproximadamente un ${n(-e*s)} %.
**c) Decisión**
${el1?'Conviene **bajar** el precio: la cantidad aumenta más, en porcentaje, de lo que baja el precio.':'Conviene **subir** el precio: la cantidad baja menos, en porcentaje, de lo que sube el precio.'}
**d) Ingreso máximo**
El ingreso es precio por cantidad. Es máximo donde su derivada vale cero.
$$ IT=P·Q=${a}P-${b}P^2 ;; [dIT/dP]=${a}-${2*b}P=0 ⟹ P=${n(PM)} € ;; Q=${n(QM)} ;; IT=${n(PM)}·${n(QM)}=${n(PM*QM)} €
En ese punto la elasticidad vale 1 en valor absoluto.
@x-it:${a}:${b}:${P}@
* Elasticidad de ${n(e)} con la fórmula y la sustitución :: ${D(e)}
* La clasifica como ${el1?'elástica':'inelástica'} :: ${el1?'(^|[^n])elastica':'inelastic'}
* La cantidad baja un ${n(-e*s)} % :: ${D(e*s)}
* Conviene ${el1?'bajar':'subir'} el precio, con el motivo :: ${el1?'baj':'sub'}
* Ingreso máximo con P = ${n(PM)} €: ${n(PM*QM)} € :: ${D(PM)}&${D(PM*QM)}
% Derivada de Q respecto a P, multiplicada por P/Q.`},
()=>{const p=el([10,20,40,50]),u=el([10,20,25]),q=el([200,400,500,800]),e=el([.4,.5,.6,1.4,1.5,1.8]),p1=p*(1+u/100),q1=q*(1-e*u/100),I0=p*q,I1=p1*q1,cu=el([['un museo','entradas'],['un gimnasio','pases de día'],['una academia','clases sueltas']]);
return`? 11 13,14 e
${cu[0][0].toUpperCase()+cu[0].slice(1)} sube el precio de ${n(p)} € a ${n(p1)} € y las ventas mensuales de ${cu[1]} pasan de ${n(q)} a ${n(q1)}. No ha cambiado nada más.
a) Calcula la variación porcentual del precio y de la cantidad.
b) Calcula la elasticidad precio e interprétala.
c) Calcula el ingreso antes y después. ¿Coincide con lo que se espera de esa elasticidad?
= **a) Variaciones**
Siempre se compara el cambio con el valor **inicial**: el nuevo menos el antiguo, entre el antiguo.
$$ [${n(p1)}-${n(p)}/${n(p)}]·100=${u} % ;; [${n(q1)}-${n(q)}/${n(q)}]·100=${n(-e*u)} %
**b) Elasticidad**
Se divide el cambio de la cantidad entre el cambio del precio, los dos en porcentaje.
$$ ε=[${n(-e*u)}/${u}]=${n(-e)}
Por cada 1 % que sube el precio, la cantidad baja un ${n(e)} %. La demanda es **${e>1?'elástica':'inelástica'}**.
**c) Ingreso**
$$ "Antes: "${n(p)}·${n(q)}=${n(I0)} € ;; "Después: "${n(p1)}·${n(q1)}=${n(I1)} €
El ingreso ${I1>I0?'sube':'baja'} ${n(Math.abs(I1-I0))} €. Es lo que se espera: con demanda ${e>1?'elástica, subir el precio reduce el ingreso':'inelástica, subir el precio aumenta el ingreso'}.
* El precio sube un ${u} % y la cantidad baja un ${n(e*u)} % :: ${D(u)}&${D(e*u)}
* Elasticidad de ${n(-e)} :: ${D(e)}
* La interpreta: demanda ${e>1?'elástica':'inelástica'} :: ${e>1?'(^|[^n])elastica':'inelastic'}
* Ingresos de ${n(I0)} € y ${n(I1)} €, con la conclusión :: ${D(I0)}&${D(I1)}
% El tanto por ciento se calcula siempre sobre el valor inicial.`},
()=>{const c=el([2,3,4]),d=el([1,2]),k=el([.05,.1]),P=el([10,20]),O=el([15,30]),m=el([1000,2000]),K=el([50,100]),s=el([1,-1]),Q=K-c*P+s*d*O+k*m,e1=-c*P/Q,e2=s*d*O/Q,e3=k*m/Q;if(Q<30)return MIEJ[4]();
return`? 11 13,15,16 e
La demanda de un bien es $Q=${K}-${c}P${s>0?'+':'-'}${d===1?'':d}P_o+${n(k)}m$, donde $P$ es su precio, $P_o$ el de otro bien y $m$ la renta. Ahora $P=${P}$, $P_o=${O}$ y $m=${n(m)}$.
a) Calcula la cantidad demandada.
b) Calcula las elasticidades precio, cruzada y renta.
c) Clasifica el bien y di qué relación tiene con el otro.
= **a) Cantidad**
$$ Q=${K}-${c}·${P}${s>0?'+':'-'}${d}·${O}+${n(k)}·${n(m)}=${n(Q)}
**b) Elasticidades**
Las tres se calculan igual: el número que acompaña a la variable en la función, multiplicado por esa variable y dividido entre la cantidad.
$$ "Precio: " -${c}·[${P}/${n(Q)}]=${n(e1)} ;; "Cruzada: " ${s>0?'':'-'}${d}·[${O}/${n(Q)}]=${n(e2)} ;; "Renta: " ${n(k)}·[${n(m)}/${n(Q)}]=${n(e3)}
**c) Clasificación**
La demanda es ${Math.abs(e1)>1?'elástica':'inelástica'} respecto a su precio. La cruzada es ${s>0?'positiva: son **sustitutivos**':'negativa: son **complementarios**'}. La renta es positiva y ${e3>1?'mayor que 1: bien **normal de lujo**':'menor que 1: bien **normal de primera necesidad**'}.
* Cantidad demandada: ${n(Q)} :: ${D(Q)}
* Elasticidad precio de ${n(e1)} :: ${D(e1)}
* Elasticidad cruzada de ${n(e2)}: ${s>0?'sustitutivos':'complementarios'} :: ${D(e2)}&${s>0?'sustitut':'complement'}
* Elasticidad renta de ${n(e3)}: bien normal ${e3>1?'de lujo':'de primera necesidad'} :: ${D(e3)}&${e3>1?'lujo':'necesidad|normal'}
% Cada elasticidad es una derivada por un cociente: arriba la variable que cambia, abajo la cantidad.`},
()=>{const N=el([100,200,500]),M=el([20,25,50]),b=el([2,5,10]),Pe=r(8,18),f=r(2,6),A=Pe+b*f/1,q=(A-Pe)/b,Qt=N*q,qs=Qt/M,c=el([1,2]),d=(Pe-c)/qs;
const kD=N*A/b,sD=N/b,sS=M/d,kS=M*c/d;if(Math.abs(sS-Math.round(sS))>1e-9||Math.abs(kS-Math.round(kS))>1e-9)return MIEJ[5]();
return`? 11 4,6 e
En un mercado hay ${N} consumidores iguales, cada uno con la demanda $p=${n(A)}-${b}q$, y ${M} productores iguales, cada uno con la oferta $q=${n(sS/M)}p-${n(kS/M)}$.
a) Halla la demanda y la oferta del mercado.
b) Calcula el equilibrio.
c) ¿Cuánto compra cada consumidor y cuánto vende cada productor?
= **a) Curvas del mercado**
Primero se despeja la cantidad de cada consumidor y después se multiplica.
$$ q=${n(A/b)}-${n(1/b)}p ⟹ Q_d=${N}·(${n(A/b)}-${n(1/b)}p)=${n(kD)}-${n(sD)}p ;; Q_s=${M}·(${n(sS/M)}p-${n(kS/M)})=${n(sS)}p-${n(kS)}
**b) Equilibrio**
$$ ${n(kD)}-${n(sD)}p=${n(sS)}p-${n(kS)} ⟹ p=[${n(kD+kS)}/${n(sD+sS)}]=${Pe} € ;; Q=${n(kD)}-${n(sD)}·${Pe}=${n(Qt)}
**c) Cada uno**
$$ "Consumidor: "[${n(Qt)}/${N}]=${n(q)} ;; "Productor: "[${n(Qt)}/${M}]=${n(qs)}
@x-suma:${A}:${b}:${N}:${c}:${d}:${M}@
* Demanda del mercado: Q = ${n(kD)} − ${n(sD)}p, despejando antes q :: ${D(kD)}&${D(sD)}
* Oferta del mercado: Q = ${n(sS)}p − ${n(kS)} :: ${D(sS)}&${D(kS)}
* Equilibrio: p = ${Pe} € y Q = ${n(Qt)} :: ${D(Pe)}&${D(Qt)}
* Cada consumidor compra ${n(q)} y cada productor vende ${n(qs)} :: ${D(q)}&${D(qs)}
% Se suman cantidades, nunca precios.`},
()=>{const b=el([1,2]),d=el([1,2]),Q=r(10,20),c=r(4,12),A=c+(b+d)*Q,k=el([2,3,4]),s=(b+d)*k,P0=A-b*Q,Q1=Q+k,Pc=A-b*Q1,Pv=c+d*Q1;if(Pc<=0)return MIEJ[6]();
return`? 11 6,8 e
La demanda de clases de natación para mayores es $P=${A}-${b===1?'':b}Q$ y la oferta, $P=${c}+${d===1?'':d}Q$, con Q en miles. Se aprueba una subvención de ${s} € por clase que cobran las piscinas.
a) Calcula el equilibrio sin subvención.
b) Calcula la nueva cantidad, el precio que paga el usuario y lo que recibe en total la piscina por clase.
c) ¿Cuánto cuesta la medida? ¿Quién se beneficia?
= **a) Sin subvención**
$$ ${A}-${b===1?'':b}Q=${c}+${d===1?'':d}Q ⟹ Q=${Q} ;; P=${P0} €
**b) Con subvención**
La piscina recibe ${s} € más de lo que paga el usuario: la oferta baja ${s} € en vertical.
$$ ${A}-${b===1?'':b}Q=${c}+${d===1?'':d}Q-${s} ⟹ Q=[${A-c+s}/${b+d}]=${Q1} ;; "Usuario: "${A}-${b}·${Q1}=${Pc} € ;; "Piscina: "${Pc}+${s}=${Pv} €
**c) Coste y beneficiados**
$$ ${s} €·${n(Q1*1000)}=${n(s*Q1*1000)} €
Se benefician los dos: el usuario paga ${P0-Pc} € menos y la piscina recibe ${Pv-P0} € más por clase. Lo financian los contribuyentes, incluidas ${n(k*1000)} clases adicionales cuyo coste es mayor que lo que valoran los usuarios si no hay efectos externos.
@x-sub:${A}:${b}:${c}:${d}:${s}@
* Equilibrio inicial: Q = ${Q} (miles) y P = ${P0} € :: ${D(Q)}&${D(P0)}
* Con subvención se dan ${Q1} mil clases :: ${D(Q1)}
* El usuario paga ${Pc} € y la piscina recibe ${Pv} € :: ${D(Pc)}&${D(Pv)}
* Coste público de ${n(s*Q1*1000)} € :: ${D(s*Q1*1000)}|${D(s*Q1)} mil
% Lo que recibe la piscina = lo que paga el usuario + la subvención.`},
()=>{const y=el([[100,90,70,40],[60,55,45,30],[80,74,60,36],[120,108,84,48]]),x=el([10,5,20]),C=[y[0]-y[1],y[1]-y[2],y[2]-y[3]];
return`? 11 0,23 e
Una cooperativa puede dedicar su tiempo a producir vino o aceite. Con todos sus recursos bien usados puede obtener estas combinaciones:
| | A | B | C | D |
| Vino (cajas) | 0 | ${x} | ${2*x} | ${3*x} |
| Aceite (cajas) | ${y[0]} | ${y[1]} | ${y[2]} | ${y[3]} |
a) Calcula el coste de oportunidad de cada caja de vino en cada tramo.
b) ¿Cómo es la forma de la frontera y por qué?
c) ¿Qué dirías de producir ${x} cajas de vino y ${y[1]-8} de aceite? ¿Y ${2*x} de vino y ${y[1]} de aceite?
= **a) Coste de oportunidad por caja de vino**
En cada tramo se divide el aceite que se pierde entre el vino que se gana.
$$ "De A a B: "[${y[0]}-${y[1]}/${x}]=${n(C[0]/x)} ;; "De B a C: "[${y[1]}-${y[2]}/${x}]=${n(C[1]/x)} ;; "De C a D: "[${y[2]}-${y[3]}/${x}]=${n(C[2]/x)}
Son cajas de aceite a las que renuncia por cada caja más de vino.
**b) Forma**
El coste de oportunidad es creciente, así que la frontera es curva, abombada hacia fuera. Los recursos no sirven igual para las dos cosas: primero se pasan al vino los que mejor lo hacen.
**c) Dos puntos**
(${x}, ${y[1]-8}) está dentro de la frontera: es ineficiente, porque con ${x} de vino puede hacer ${y[1]} de aceite. (${2*x}, ${y[1]}) está fuera: no se puede alcanzar con los recursos y la tecnología actuales.
@x-fpp:${x}:${y.join(':')}@
* Costes de oportunidad: ${C.map(v=>n(v/x)).join('; ')} cajas de aceite por caja de vino :: ${C.map(v=>D(v/x)).join('&')}
* La frontera es curva porque el coste de oportunidad es creciente :: crecient|aumenta|cada vez (mas|mayor)
* El primer punto es ineficiente :: ineficient|dentro|interior
* El segundo punto es inalcanzable :: inalcanz|fuera|imposible|no se puede
% Divide lo que pierdes de aceite entre lo que ganas de vino.`},
()=>{const b=el([2,3]),c=el([2,3]),P=r(8,15),Q=r(4,8)*10,a=Q+b*P,d=Q-c*P,k=(b+c)*el([2,3,4]),P1=P+k/(b+c),Q1=Q+c*k/(b+c),f=v=>v<0?'-'+(-v):'+'+v;if(d>=0||d<-60)return MIEJ[8]();const es=c*P/Q;
return`? 11 6,18,20 e
El mercado de una fruta tiene la demanda $Q_d=${a}-${b}P$ y la oferta $Q_s=${c}P${f(d)}$. Un estudio sobre sus beneficios para la salud aumenta la cantidad demandada en ${k} unidades a cada precio.
a) Calcula el equilibrio inicial y la elasticidad de la oferta en ese punto.
b) Escribe la nueva demanda y calcula el nuevo equilibrio.
c) ¿Se ha desplazado la oferta? Explícalo.
= **a) Inicial**
Se igualan oferta y demanda. Para la elasticidad de la oferta se usa el número que acompaña a P en la oferta, multiplicado por P/Q.
$$ ${a}-${b}P=${c}P${f(d)} ⟹ P=${P} € ;; Q=${Q} ;; ε_s=${c}·[${P}/${Q}]=${n(es)}
La oferta es ${es>1?'elástica':es<1?'inelástica':'unitaria'} en ese punto.
**b) Final**
«A cada precio» quiere decir que el aumento de ${k} se suma a la función de demanda. La oferta es la misma.
$$ Q_d=${a+k}-${b}P ;; ${a+k}-${b}P=${c}P${f(d)} ⟹ P=${n(P1)} € ;; Q=${n(Q1)}
**c) Oferta**
No se ha desplazado. Los productores venden más porque el precio ha subido: es un movimiento a lo largo de la curva. Lo que se ha desplazado es la demanda, por un cambio de gustos.
@x-dem2:${a/b}:${(a+k)/b}:${1/b}:${-d/c}:${1/c}@
* Equilibrio inicial: P = ${P} € y Q = ${Q} :: ${D(P)}&${D(Q)}
* Elasticidad de la oferta de ${n(es)} :: ${D(es)}
* Nueva demanda, con ${a+k} como término independiente :: ${D(a+k)}
* Nuevo equilibrio: P = ${n(P1)} € y Q = ${n(Q1)} :: ${D(P1)}&${D(Q1)}
* La oferta no se desplaza: hay movimiento a lo largo :: a lo largo|no se (ha )?(desplaz|mov|muev)|cantidad ofrecida
% «A cada precio» significa sumar a la función de demanda.`},
()=>{const b=el([2,4]),c=el([2,4]),P=r(6,12)*2,Q=r(4,7)*20,a=Q+b*P,d=c*P-Q,f=d<0?'+'+(-d):'-'+d,k=el([4,6]),M=P+k,X=a-b*M,O=c*M-d,G=M*(O-X);
return`? 11 7,8 e
El mercado de la leche de una región tiene la demanda $Q_d=${a}-${b}P$ y la oferta $Q_s=${c}P${f}$, con el precio en céntimos y la cantidad en miles de litros. El Gobierno garantiza un precio mínimo de ${M} céntimos.
a) Calcula el equilibrio sin intervención. ¿Tiene efecto el precio mínimo?
b) ¿Qué desequilibrio aparece y de cuánto?
c) Si el Gobierno compra lo que sobra al precio garantizado, ¿cuánto gasta?
= **a) Equilibrio**
$$ ${a}-${b}P=${c}P${f} ⟹ P=${P} "céntimos" ;; Q=${Q} "mil litros"
El mínimo está por encima, así que sí tiene efecto.
**b) Con precio mínimo**
$$ Q_d=${a}-${b}·${M}=${X} ;; Q_s=${c}·${M}${f}=${O} ;; ${O}-${X}=${O-X}
Hay un **exceso de oferta** de ${O-X} mil litros.
@x-tope:${a/b}:${1/b}:${d/c}:${1/c}:${M}@
**c) Gasto**
$$ ${n((O-X)*1000)} "litros"·${n(M/100)} €=${n(G*10)} €
* Equilibrio: ${P} céntimos y ${Q} mil litros :: ${D(P)}&${D(Q)}
* El mínimo tiene efecto porque está por encima del equilibrio :: encima|mayor|superior|si tiene|tiene efecto
* Exceso de oferta de ${O-X} mil litros :: ${D(O-X)}&(exceso|excedente|sobra)
* Gasto público de ${n(G*10)} € :: ${D(G*10)}
% Pasa los céntimos a euros antes de multiplicar.`});
// ---------- Manual 2 ----------
const i2=MIEJ.length;
E(()=>{const px=el([4,5,6,8,10]),py=el([2,3,4,5]),k=r(3,6),m=px*py*k,nx=el([px*2,px/2].filter(v=>Number.isInteger(m/v))),c=[r(1,2),r(1,3)],g=px*c[0]+py*c[1];
return`? 12 9,10 e
Una persona gasta ${m} € al mes en escalada (x), a ${px} € la sesión, y en cómics (y), a ${py} € cada uno.
a) Escribe la recta de balance, sus cortes con los ejes y su pendiente. ¿Qué significa la pendiente?
b) ¿Puede comprar la cesta (${c[0]}, ${c[1]})? ¿Agota la renta?
c) El precio de la escalada pasa a ${n(nx)} €. Escribe la nueva recta y explica cómo se mueve.
= **a) Recta de balance**
Lo gastado en los dos bienes suma toda la renta. Cada corte sale de gastarla entera en un solo bien. La pendiente es el precio de x entre el de y, con signo menos.
$$ ${px}x+${py}y=${m} ;; "Cortes: " x=[${m}/${px}]=${n(m/px)}, y=[${m}/${py}]=${n(m/py)} ;; "Pendiente: " -[${px}/${py}]=${n(-px/py)}
Cada sesión de escalada le cuesta renunciar a ${n(px/py)} ${px===py?"cómic":"cómics"}. Es el coste de oportunidad.
**b) Cesta (${c[0]}, ${c[1]})**
$$ ${px}·${c[0]}+${py}·${c[1]}=${g} €
Puede comprarla, pero no agota la renta: le sobran ${m-g} €. Está por debajo de la recta.
**c) Nuevo precio**
$$ ${n(nx)}x+${py}y=${m} ;; "Corte: " x=[${m}/${n(nx)}]=${n(m/nx)}
La recta **gira** hacia ${nx<px?'fuera':'dentro'} sobre el corte de los cómics, que sigue en ${n(m/py)}. Es ${nx<px?'menos':'más'} inclinada.
@x-recta:${px}:${py}:${m}:${nx}:${c.join(':')}@
* Escribe ${px}x + ${py}y = ${m}, con cortes en ${n(m/px)} y ${n(m/py)} :: ${D(m/px)}&${D(m/py)}
* Pendiente de ${n(-px/py)}, interpretada como renuncia :: ${D(px/py)}
* La cesta cuesta ${g} €: se puede comprar y sobran ${m-g} € :: ${D(g)}|${D(m-g)}
* La recta gira hacia ${nx<px?'fuera':'dentro'} y el nuevo corte es ${n(m/nx)} :: ${D(m/nx)}&(gira|rota|pivota|inclin|pendiente)
% Los cortes salen de gastar toda la renta en un solo bien.`},
()=>{const [a,b]=el([[1,1],[2,1],[1,2],[3,1],[1,3]]),px=el([2,3,4,5]),py=el([1,2,4,5]),k=r(4,8),m=(a+b)*px*py*k,x=a*m/((a+b)*px),y=b*m/((a+b)*py),U=x**a*y**b,p=(v,e)=>e===1?v:`${v}^${e}`,rm=a===b?'[y/x]':a===1?`[y/${b}x]`:`[${a}y/${b===1?'':b}x]`,co=b*px/(a*py);if(!Number.isInteger(+(co*20).toFixed(6)))return MIEJ[i2+1]();
return`? 12 6,12,13 e
La utilidad de una persona es $U=${p('x',a)}${p('y',b)}$. Tiene ${n(m)} €, y los precios son $p_x=${px}$ € y $p_y=${py}$ €.
a) Calcula la relación marginal de sustitución.
b) Halla la cesta óptima desarrollando la condición de tangencia.
c) Comprueba que agota la renta y calcula la utilidad.
= **a) Relación marginal de sustitución**
Dice a cuántas unidades de y renunciaría por una más de x sin quedar ni mejor ni peor. Es el cociente entre las dos utilidades marginales, es decir, las derivadas de U.
$$ RMS=[UMg_x/UMg_y]=${rm}
**b) Cesta óptima**
Tangencia: la relación marginal de sustitución es igual al cociente de precios.
$$ ${rm}=[${px}/${py}] ⟹ y=${n(co)}x
Se sustituye en la recta de balance.
$$ ${px}x+${py}·${n(co)}x=${n(m)} ⟹ ${n(px+py*co)}x=${n(m)} ⟹ x=${n(x)} ;; y=${n(y)}
**c) Comprobación**
$$ ${px}·${n(x)}+${py}·${n(y)}=${n(m)} € ;; U=${n(U)}
En x gasta ${n(px*x)} € y en y, ${n(py*y)} €: el reparto sigue los exponentes.
@x-opt:${a}:${b}:${px}:${py}:${m}@
* Relación marginal de sustitución, con las dos utilidades marginales :: rms|umg|marginal|y ?/ ?x|y/
* Iguala la relación marginal al cociente de precios (${n(px/py)}) y relaciona x e y :: ${D(px/py)}|${px} ?/ ?${py}|${D(co)}
* Cesta óptima: x = ${n(x)}, y = ${n(y)} :: ${D(x)}&${D(y)}
* Comprueba el gasto o calcula la utilidad, ${n(U)} :: ${D(U)}|${D(px*x)}&${D(py*y)}
% Dos ecuaciones: tangencia y recta de balance.`},
()=>{const [a,b,q]=el([[1,2,['café','churro','desayuno']],[2,1,['rebanada de pan','loncha de queso','bocadillo']],[3,1,['huevo','patata grande','tortilla']],[1,4,['mesa','silla','juego de comedor']]]),px=el([1,2,3]),py=el([1,2,4]),t=r(5,12),c=a*px+b*py,m=c*t,sx=a*t+2;
return`? 12 3,15 e
Para una persona, cada ${q[2]} lleva ${a} unidad${a>1?'es':''} de «${q[0]}» (x) y ${b} de «${q[1]}» (y), siempre en esa proporción. Los precios son $p_x=${px}$ € y $p_y=${py}$ €, y tiene ${m} €.
a) Escribe su función de utilidad y di cómo son sus curvas de indiferencia.
b) Halla la cesta óptima.
c) Si le regalan dos unidades de x, ¿aumenta su utilidad con esa cesta? ¿Por qué?
= **a) Utilidad**
$$ U=min(${a===1?'x':`[x/${a}]`}, ${b===1?'y':`[y/${b}]`})
Son complementarios perfectos: curvas en forma de L, con los vértices donde se cumple la proporción.
**b) Cesta óptima**
En el vértice, ${a===1?'x':`x/${a}`} = ${b===1?'y':`y/${b}`}. Llama t al número de ${q[2]==='juego de comedor'?'juegos':q[2]+'s'}: x = ${a===1?'':a}t, y = ${b===1?'':b}t.
$$ ${px}·${a}t+${py}·${b}t=${m} ⟹ ${c}t=${m} ⟹ t=${t} ;; x=${a*t}, y=${b*t}
Comprobación: ${px} · ${a*t} + ${py} · ${b*t} = ${m} €.
**c) Regalo**
No. Con x = ${sx} e y = ${b*t}, el mínimo sigue siendo ${t}. Las unidades que sobran no sirven sin su complemento. Podría aumentar si vuelve a repartir su dinero.
@x-min:${a}:${b}:${px}:${py}:${m}@
* Función del mínimo con la proporción correcta :: min
* Curvas en forma de L o ángulo recto :: (forma de |en )l|angulo|vertice|escuadra
* Cesta óptima: x = ${a*t}, y = ${b*t} :: ${D(a*t)}&${D(b*t)}
* El regalo no aumenta la utilidad, porque falta el complemento :: \\bno\\b
% No derives: iguala lo que hay dentro del mínimo.`},
()=>{const [a,b]=el([[3,2],[2,1],[4,3],[1,2],[5,2]]),px=el([2,3,4,5]),py=el([1,2,3,4]),m=px*py*r(3,6),X=a*m/px,Y=b*m/py;if(Math.abs(X-Y)<1e-9)return MIEJ[i2+3]();const g=X>Y,s=el([1,2]),np=a*py/b;
return`? 12 3,14,15 e
Para una persona, dos bebidas son sustitutivas perfectas con $U=${a===1?'':a}x+${b===1?'':b}y$. Tiene ${m} €, y los precios son $p_x=${px}$ € y $p_y=${py}$ €.
a) ¿Cuál es su relación marginal de sustitución? ¿Cambia al variar la cesta?
b) Halla la cesta óptima y su utilidad.
c) ¿Con qué precio de x le daría igual cualquier cesta de la recta de balance?
= **a) Relación marginal de sustitución**
Es el cociente de las utilidades marginales, que aquí son los números que acompañan a x y a y.
$$ RMS=[${a}/${b}]=${n(a/b)}
Es constante: siempre cambiaría ${n(a/b)} de y por una de x. Las curvas de indiferencia son rectas.
**b) Cesta óptima**
Se compara la utilidad por euro.
$$ [UMg_x/p_x]=[${a}/${px}]=${n(a/px)} ;; [UMg_y/p_y]=[${b}/${py}]=${n(b/py)}
${g?'x':'y'} da más por euro, así que lo gasta todo en ${g?'x':'y'}: (${g?n(m/px)+', 0':'0, '+n(m/py)}), con U = ${n(Math.max(X,Y))}. Con todo en ${g?'y':'x'} tendría ${n(Math.min(X,Y))}.
@x-sus:${a}:${b}:${px}:${py}:${m}@
**c) Precio que lo iguala**
Le da igual cuando los dos bienes dan lo mismo por euro. Es decir, cuando la relación marginal de sustitución es igual al cociente de precios.
$$ [${a}/${b}]=[p_x/${py}] ⟹ p_x=${n(np)} €
La recta de balance coincidiría con una curva de indiferencia.
* Relación marginal constante de ${n(a/b)} :: ${D(a/b)}|${a} ?/ ?${b}
* Compara la utilidad por euro: ${n(a/px)} y ${n(b/py)} :: ${D(a/px)}&${D(b/py)}|${a} ?/ ?${px}
* Lo gasta todo en ${g?'x':'y'}: ${n(g?m/px:m/py)} unidades :: ${D(g?m/px:m/py)}
* Precio de indiferencia: ${n(np)} € :: ${D(np)}
% ¿Cuál le da más utilidad por cada euro?`},
()=>{const [p0,p1]=el([[4,1],[9,4],[9,1],[8,2],[16,4],[12,3]]),R=Math.sqrt(p0*p1),py=el([1,2]),k=r(1,3),L=2*p0*p1*R/ (p0%R||p1%R?1:R),m=L*k*(L*k<60?2:1),x0=m/(2*p0),y0=m/(2*py),xs=m/(2*R),ys=p1*xs/py,x1=m/(2*p1),U=x0*y0;
return`? 12 17,18 e
La utilidad de una persona es $U=xy$ y tiene ${n(m)} €. El precio de y es ${py} € y el de x baja de ${p0} € a ${p1} €.
a) Halla la cesta inicial C y la final E.
b) Halla la cesta auxiliar S con el criterio de Hicks.
c) Calcula los efectos sustitución, renta y total sobre x. ¿Qué tipo de bien es x?
= **a) Cestas inicial y final**
Con U = xy, la tangencia es y/x = p_x/p_y, y se gasta la mitad de la renta en cada bien.
$$ "C: " x=[${n(m)}/2·${p0}]=${n(x0)}, y=[${n(m)}/2·${py}]=${n(y0)} ⟹ U=${n(U)} ;; "E: " x=[${n(m)}/2·${p1}]=${n(x1)}, y=${n(y0)}
**b) Cesta auxiliar**
Es la cesta que compraría con los precios nuevos si su bienestar no hubiera cambiado. Por eso se usan los precios nuevos y la utilidad inicial.
$$ [y/x]=[${p1}/${py}] ⟹ y=${n(p1/py)}x ;; x·${n(p1/py)}x=${n(U)} ⟹ x^2=${n(U*py/p1)} ⟹ x=${n(xs)} ;; y=${n(ys)}
**c) Efectos**
El efecto sustitución (ES) va de la cesta C a la S. El efecto renta (ER), de la S a la E. El total (ET) es la suma.
$$ ES=${n(xs)}-${n(x0)}=${n(xs-x0)} ;; ER=${n(x1)}-${n(xs)}=${n(x1-xs)} ;; ET=${n(x1-x0)}
Los dos efectos van en el mismo sentido: al ganar poder de compra, consume más. x es un bien **normal**.
@x-hicks:${p0}:${p1}:${py}:${m}@
* Cesta inicial: (${n(x0)}, ${n(y0)}), con utilidad ${n(U)} :: ${D(x0)}&${D(y0)}
* Cesta final: x = ${n(x1)} :: ${D(x1)}
* Cesta auxiliar: x = ${n(xs)}, con la utilidad inicial y los precios nuevos :: ${D(xs)}
* Sustitución ${n(xs-x0)}, renta ${n(x1-xs)} y total ${n(x1-x0)} :: ${D(xs-x0)}&${D(x1-xs)}&${D(x1-x0)}
* x es un bien normal :: normal
% En la cesta auxiliar no uses la renta: usa la utilidad de C.`},
()=>{const m=el([120,240,360]),py=el([2,3]),p=el([[2,3,5],[1,2,4],[3,4,6]]),q=p.map(v=>m/(2*v));
return`? 12 13,16 e
Una persona con $U=xy$ dedica ${m} € a dos bienes. El precio de y es ${py} €.
a) Obtén la función de demanda de x a partir de la tangencia y la recta de balance.
b) Calcula cuánto compra si $p_x$ vale ${p.join(', ').replace(/, (\d+)$/,' o $1')} €.
c) Calcula la elasticidad precio de esa demanda. ¿Qué pasa con su gasto en x cuando cambia el precio?
= **a) Función de demanda**
Se deja p_x como letra: el resultado dirá cuánto compra con **cualquier** precio. De la tangencia sale que gasta lo mismo en los dos bienes.
$$ [y/x]=[p_x/${py}] ⟹ ${py}y=p_x·x ;; p_x·x+p_x·x=${m} ⟹ x=[${m}/2p_x]=[${m/2}/p_x]
**b) Cantidades**
$$ ${p.map((v,i)=>`p_x=${v} ⟹ x=${n(q[i])}`).join(' ;; ')}
La relación es inversa: es una demanda decreciente.
**c) Elasticidad**
$$ [dx/dp_x]=-[${m/2}/p_x^2] ;; ε=-[${m/2}/p_x^2]·[p_x/x]=-1
La elasticidad es siempre −1: si el precio sube un 1 %, compra un 1 % menos. Su gasto en x no cambia: ${m/2} €.
@x-dem:${m/2}:${p.join(':')}@
* Función de demanda: x = ${m/2}/p, con su desarrollo :: ${D(m/2)}
* Cantidades: ${q.map(v=>n(v)).join('; ')} :: ${q.map(D).join('&')}
* Elasticidad igual a −1 :: ${D(1)}|unitaria
* El gasto en x es constante, ${m/2} € :: (gasto|gasta)&(constante|no cambia|igual|mismo|${D(m/2)})
% Deja p_x como letra.`},
()=>{const px=el([4,6,8]),py=el([2,1]),x=r(3,6),y=r(8,14)*(py===1?2:1),m=px*x+py*y,ra=y/x,pr=px/py;if(Math.abs(ra-pr)<.3)return MIEJ[i2+6]();const g=ra>pr,X=m/(2*px),Y=m/(2*py);
return`? 12 6,12,14 e
Una persona con $U=xy$ compra la cesta (${x}, ${y}). Los precios son $p_x=${px}$ € y $p_y=${py}$ €.
a) ¿Cuánto gasta y qué utilidad obtiene?
b) Calcula su relación marginal de sustitución y compárala con el cociente de precios. ¿Está en su cesta óptima?
c) ¿Qué debería cambiar? Halla la cesta óptima con el mismo gasto y compara la utilidad.
= **a) Situación actual**
$$ ${px}·${x}+${py}·${y}=${m} € ;; U=${x}·${y}=${x*y}
**b) Comparación**
$$ RMS=[y/x]=[${y}/${x}]=${n(ra)} ;; [p_x/p_y]=[${px}/${py}]=${n(pr)}
No son iguales: no es la cesta óptima. Está dispuesta a ceder ${n(ra)} de y por una de x y el mercado le pide ${n(pr)}.
**c) Mejora**
Le conviene comprar **${g?'más x y menos y':'menos x y más y'}**. Con U = xy, lo mejor es gastar la mitad del dinero en cada bien.
$$ x=[${m}/2·${px}]=${n(X)} ;; y=[${m}/2·${py}]=${n(Y)} ;; U=${n(X*Y)}
Con el mismo dinero pasa de ${x*y} a ${n(X*Y)}.
* Gasta ${m} € y obtiene ${x*y} de utilidad :: ${D(m)}&${D(x*y)}
* Relación marginal de ${n(ra)} frente a un cociente de precios de ${n(pr)} :: ${D(ra)}&${D(pr)}
* Concluye que no es óptima y que conviene ${g?'más x':'más y'} :: ${g?'mas (de |unidades de )?x|menos (de )?y':'mas (de |unidades de )?y|menos (de )?x'}
* Cesta óptima: x = ${n(X)}, y = ${n(Y)}, con utilidad ${n(X*Y)} :: ${D(X)}&${D(Y)}
% Compara lo que cedería con lo que le piden.`},
()=>{const v=el([{c:10,l:5,C:[60,50,40,30,20],L:[35,30,25,20,15],m:40,x:2,y:4},{c:8,l:4,C:[64,48,40,24,16],L:[40,28,24,20,12],m:40,x:3,y:4},{c:20,l:10,C:[120,100,60,40,20],L:[70,60,50,30,10],m:70,x:2,y:3}]);const uc=v.C[v.x-1],ul=v.L[v.y-1],s=a=>a.reduce((p,q)=>p+q,0),U=s(v.C.slice(0,v.x))+s(v.L.slice(0,v.y));
return`? 12 14 e
Esta tabla recoge la utilidad que añade cada unidad de conciertos (${v.c} € cada uno) y de libros (${v.l} € cada uno) para una persona con ${v.m} €.
| Unidad | 1.ª | 2.ª | 3.ª | 4.ª | 5.ª |
| Conciertos | ${v.C.join(' | ')} |
| Libros | ${v.L.join(' | ')} |
a) Calcula la utilidad por euro de cada unidad.
b) ¿Qué cesta le conviene?
c) Comprueba que cumple la ley de las utilidades marginales ponderadas y calcula la utilidad total.
= **a) Utilidad por euro**
| Unidad | 1.ª | 2.ª | 3.ª | 4.ª | 5.ª |
| Conciertos | ${v.C.map(z=>n(z/v.c)).join(' | ')} |
| Libros | ${v.L.map(z=>n(z/v.l)).join(' | ')} |
**b) Cesta**
Se compra cada vez la unidad que más da por euro, hasta gastar ${v.m} €: **${v.x} conciertos y ${v.y} libros**.
$$ ${v.c}·${v.x}+${v.l}·${v.y}=${v.m} €
**c) Comprobación**
$$ [${uc}/${v.c}]=${n(uc/v.c)} ;; [${ul}/${v.l}]=${n(ul/v.l)}
El último euro da ${uc/v.c===ul/v.l?'lo mismo en los dos bienes':'casi lo mismo en los dos bienes; no hay otra compra posible que mejore la cesta'}. Utilidad total: ${U}.
* Calcula la utilidad por euro, no la utilidad a secas :: ${D(v.C[0]/v.c)}&${D(v.L[0]/v.l)}
* Cesta: ${v.x} conciertos y ${v.y} libros :: ${D(v.x)}&${D(v.y)}
* Comprueba que gasta ${v.m} € y que el último euro da lo mismo :: ${D(uc/v.c)}&(igual|mismo|${D(v.m)})
* Utilidad total de ${U} :: ${D(U)}
% Divide cada utilidad entre el precio y elige siempre la mayor.`},
()=>{const px=el([4,6,8]),py=el([1,2]),m=el([120,240]),p1=px/2,x1=m/(2*p1),y1=m/(2*py),C=(px-p1)*x1,M=m+C,x2=M/(2*px),y2=M/(2*py);
return`? 12 10,13,17 e
Una persona con $U=xy$ y ${m} € compra viajes en bicicleta pública (x), a ${px} €, y otros bienes (y), a ${py} €. El ayuntamiento duda entre rebajar el viaje a la mitad o darle un cheque que cueste lo mismo.
a) Halla la cesta óptima con la rebaja y lo que le cuesta al ayuntamiento.
b) Halla la cesta óptima con un cheque de ese importe y sin rebaja.
c) ¿Con qué medida hace más viajes? ¿Con cuál obtiene más utilidad? Explica por qué.
= **a) Rebaja a ${p1} €**
Con U = xy gasta la mitad de la renta en cada bien. El ayuntamiento paga la parte rebajada de cada viaje.
$$ x=[${m}/2·${p1}]=${n(x1)} ;; y=[${m}/2·${py}]=${n(y1)} ;; U=${n(x1*y1)}
$$ "Coste: "(${px}-${p1})·${n(x1)}=${n(C)} €
**b) Cheque de ${n(C)} €**
La renta sube a ${n(M)} € y los precios son los de antes.
$$ x=[${n(M)}/2·${px}]=${n(x2)} ;; y=[${n(M)}/2·${py}]=${n(y2)} ;; U=${n(x2*y2)}
**c) Comparación**
Hace más viajes con la **rebaja** (${n(x1)} frente a ${n(x2)}) y obtiene más utilidad con el **cheque** (${n(x2*y2)} frente a ${n(x1*y1)}). La rebaja añade un efecto sustitución: abarata el viaje respecto a lo demás. El cheque deja elegir con libertad.
* Con rebaja: x = ${n(x1)}, y = ${n(y1)} :: ${D(x1)}&${D(y1)}
* La medida cuesta ${n(C)} € :: ${D(C)}
* Con cheque: x = ${n(x2)}, y = ${n(y2)} :: ${D(x2)}&${D(y2)}
* Más viajes con la rebaja y más utilidad con el cheque :: rebaja&cheque
* Lo explica con el efecto sustitución o la libertad de elegir :: sustituc|libert|relativ
% El cheque se suma a la renta y no toca los precios.`},
()=>{const B=el([600,800,1000]),M=el([200,300,400]),g=el([.5,.6,.4]),e=g*B+(1-g)*M,vb=B-50,vm=M-50;
return`? 12 20,21 e
En una web de portátiles usados, un ${n(g*100)} % son buenos y valen ${n(B)} € para un comprador; el resto son defectuosos y valen ${M} €. Los compradores no los distinguen. Los dueños de los buenos no venden por menos de ${n(vb)} €, y los de los malos, por menos de ${vm} €.
a) ¿Cuánto pagaría como máximo un comprador que solo mira el valor medio?
b) ¿Quién vende a ese precio? ¿Cómo acaba el mercado?
c) ¿Qué problema es? Propón una solución y calcula cuánto podría costar como máximo certificar un portátil bueno para que siga compensando a las dos partes.
= **a) Valor medio**
Se multiplica cada valor por la parte de portátiles que lo tiene y se suma.
$$ ${n(g)}·${n(B)}+${n(1-g)}·${M}=${n(e)} €
**b) Quién vende**
${n(e)} € es menos que ${n(vb)} €: los dueños de los buenos se retiran. Quedan solo los defectuosos y los compradores, al saberlo, pagan como mucho ${M} €.
**c) Problema y solución**
Es la **selección adversa**, causada por la información asimétrica. Un certificado o una garantía permite distinguirlos. Con un portátil bueno, la ganancia del intercambio es:
$$ ${n(B)}-${n(vb)}=50 €
El certificado compensa si cuesta menos de 50 €.
* Valor medio de ${n(e)} € :: ${D(e)}
* Los buenos se retiran porque ${n(e)} € es menos que ${n(vb)} € :: (retir|no vend|se van|salen|abandon)
* Nombra la selección adversa o la información asimétrica :: adversa|asimetric
* Propone una señal, y calcula el máximo de 50 € :: ${D(50)}
% El valor medio pondera cada valor por su porcentaje.`});
// ---------- Manual 3 ----------
const i3=MIEJ.length;
E(()=>{const Iv=r(9,16)*10000,g=r(4,7)*10000,w=el([18000,21000,24000,27000]),K=el([40000,60000,80000]),i=el([3,4,5]),BC=Iv-g,co=w+K*i/100,BE=BC-co;
return`? 13 1 e
Una veterinaria deja un empleo en el que cobraba ${n(w)} € al año para abrir su clínica. Pone ${n(K)} € suyos, que tenía al ${i} % anual. El primer año ingresa ${n(Iv)} € y paga ${n(g)} € entre alquiler, material y ayudante.
a) Calcula el beneficio contable.
b) Calcula sus costes de oportunidad y el beneficio económico.
c) Interpreta el resultado. ¿Con qué beneficio contable le daría igual seguir o volver a su empleo?
= **a) Beneficio contable**
$$ ${n(Iv)}-${n(g)}=${n(BC)} €
**b) Beneficio económico**
Renuncia al sueldo y a lo que rendirían sus ahorros.
$$ ${n(w)}+${n(i/100)}·${n(K)}=${n(w)}+${n(K*i/100)}=${n(co)} € ;; ${n(BC)}-${n(co)}=${n(BE)} €
**c) Interpretación**
${BE>0?`Gana ${n(BE)} € más que en su mejor alternativa: es un beneficio extraordinario.`:BE<0?`Gana ${n(-BE)} € menos que en su mejor alternativa, aunque el contable sea ${BC>0?'positivo':'negativo'}.`:'Gana lo mismo que en su mejor alternativa.'} Le daría igual con un beneficio contable de ${n(co)} €, que hace cero el económico.
! No se restan los ${n(K)} €, sino su rendimiento de un año.
* Beneficio contable de ${n(BC)} € :: ${D(BC)}
* Costes de oportunidad de ${n(co)} €: sueldo y rendimiento de los ahorros :: ${D(co)}|${D(w)}&${D(K*i/100)}
* Beneficio económico de ${n(BE)} € :: ${D(BE)}
* Lo interpreta respecto a la mejor alternativa :: alternativ|mas que|menos que|empleo
% ¿Qué tendría si no hubiera abierto la clínica?`.replace(/^! /m,'**Cuidado.** ')},
()=>{const b=el([1,2]),d=el([1,2]),q=r(6,14),c=r(4,12),a=c+2*(b+d)*q,F=r(2,8)*10,p=a-b*q,IT=p*q,CT=F+c*q+d*q*q,qi=a/(2*b);if(IT-CT<35)return MIEJ[i3+1]();
return`? 13 4,5,6 e
Un taller de joyas tiene la demanda $p=${a}-${b===1?'':b}q$ y el coste total $CT=${F}+${c}q+${d===1?'':d}q^2$.
a) Halla el ingreso marginal y el coste marginal.
b) Calcula la cantidad, el precio y el beneficio máximos.
c) ¿Qué cantidad daría el mayor ingreso? ¿Por qué no le conviene?
d) ¿Qué cambia si el coste fijo sube a ${F+30} €?
= **a) Marginales**
El ingreso marginal es lo que añade a los ingresos una unidad más; el coste marginal, lo que añade a los costes. Son las derivadas del ingreso total y del coste total.
$$ IT=p·q=${a}q-${b===1?'':b}q^2 ⟹ IMg=${a}-${2*b}q ;; CMg=${c}+${2*d}q
**b) Beneficio máximo**
Interesa producir más mientras la siguiente unidad aporte más de lo que cuesta. Se para donde IMg = CMg. El precio sale de la demanda.
$$ ${a}-${2*b}q=${c}+${2*d}q ⟹ q=[${a-c}/${2*(b+d)}]=${q} ;; p=${a}-${b}·${q}=${p} € ;; B=${p}·${q}-(${F}+${c}·${q}+${d}·${q}^2)=${n(IT)}-${n(CT)}=${n(IT-CT)} €
**c) Ingreso máximo**
El ingreso deja de crecer cuando una unidad más ya no aporta nada.
$$ IMg=0 ⟹ q=${n(qi)}
Desde ${q} hasta ${n(qi)}, cada unidad cuesta más de lo que aporta: el ingreso sube, pero el beneficio baja.
**d) Coste fijo mayor**
Ni la cantidad ni el precio cambian, porque el coste marginal es el mismo. El beneficio baja 30 €, hasta ${n(IT-CT-30)} €.
@x-mon:${a}:${b}:${c}:${d}:${F}@
* IMg = ${a} − ${2*b}q y CMg = ${c} + ${2*d}q :: ${D(2*b)}q&${D(2*d)}q
* q = ${q} y p = ${p} € :: ${D(q)}&${D(p)}
* Beneficio de ${n(IT-CT)} € :: ${D(IT-CT)}
* El ingreso es máximo con ${n(qi)} unidades, pero no el beneficio :: ${D(qi)}
* Con más coste fijo no cambia la cantidad, solo el beneficio :: no cambia|misma|igual|${D(IT-CT-30)}
% Multiplica la demanda por q antes de derivar.`},
()=>{const s=el([1,2,5]),A=[2,9],B=[4,5],C=[7,3],X=[4,7],m=[A,X,B,C].map(v=>v.map(z=>z*s)),k=el([10,20,30]),w=el([10,20,15]),ct=(v,k,w)=>v[0]*k+v[1]*w,E3=[0,2,3],g=(k,w)=>E3.reduce((p,j)=>ct(m[j],k,w)<ct(m[p],k,w)?j:p,0),L='ABCD',w2=w*4,g1=g(k,w),g2=g(k,w2),cs=(k,w)=>m.map(v=>ct(v,k,w));if(new Set(E3.map(j=>ct(m[j],k,w))).size<3||g1===g2)return MIEJ[i3+2]();
return`? 13 8,9 e
Para producir 100 cajas de zumo, una empresa conoce cuatro métodos. La tabla indica las unidades de capital (K) y de trabajo (L) que usa cada uno.
| | A | B | C | D |
| Capital | ${m.map(v=>v[0]).join(' | ')} |
| Trabajo | ${m.map(v=>v[1]).join(' | ')} |
a) ¿Hay algún método técnicamente ineficiente?
b) Con el capital a ${k} € y el trabajo a ${w} € por unidad, ¿cuál es económicamente eficiente?
c) ¿Qué ocurre si el trabajo pasa a ${w2} €? ¿Cómo cambia la intensidad de los factores?
= **a) Eficiencia técnica**
El **B** es ineficiente: usa el mismo capital que C y más trabajo. Los demás no quedan superados por ninguno.
**b) Eficiencia económica**
$$ CT=rK+wL ;; ${[0,2,3].map(j=>`"${L[j]}: "${k}·${m[j][0]}+${w}·${m[j][1]}=${n(cs(k,w)[j])}`).join(' ;; ')}
El más barato es el **${L[g1]}**, con ${n(cs(k,w)[g1])} €.
**c) Trabajo más caro**
$$ ${[0,2,3].map(j=>`"${L[j]}: "${k}·${m[j][0]}+${w2}·${m[j][1]}=${n(cs(k,w2)[j])}`).join(' ;; ')}
Ahora el más barato es el **${L[g2]}**, con ${n(cs(k,w2)[g2])} €. Pasa de K/L = ${n(m[g1][0]/m[g1][1])} a ${n(m[g2][0]/m[g2][1])}: un método más intensivo en capital, porque el trabajo se ha encarecido.
* El método B es técnicamente ineficiente, comparado con C :: \\bb\\b&ineficient
* Costes correctos: ${[0,2,3].map(j=>n(cs(k,w)[j])).join(', ')} € :: ${[0,2,3].map(j=>D(cs(k,w)[j])).join('&')}
* El económicamente eficiente es ${L[g1]} :: \\b${L[g1].toLowerCase()}\\b
* Con el trabajo a ${w2} € es ${L[g2]}, con ${n(cs(k,w2)[g2])} € :: ${D(cs(k,w2)[g2])}
* El cambio lleva a un método más intensivo en capital :: capital|maquin
% Descarta primero el que usa más de algo y no menos de nada.`},
()=>{const F=r(3,9)*10,M=el([[30,20,16,24,40],[24,18,12,26,40],[40,28,22,30,50]]),T=M.reduce((o,v)=>[...o,o.at(-1)+v],[F]),j=el([3,4]);
return`? 13 10,11 e
Esta tabla muestra el coste total diario de un obrador según las tartas que hace.
| Tartas | 0 | 1 | 2 | 3 | 4 | 5 |
| Coste total (€) | ${T.join(' | ')} |
a) ¿Cuánto es el coste fijo? ¿Y el variable de cada cantidad?
b) Calcula el coste marginal de cada tarta y el coste medio de cada cantidad.
c) ¿Con cuántas tartas es mínimo el coste medio de la tabla? ¿Se cumple la relación entre coste medio y marginal?
= **a) Fijo y variable**
El fijo es el coste de no producir: **${F} €**. El variable es el resto.
| Tartas | 0 | 1 | 2 | 3 | 4 | 5 |
| Variable | ${T.map(v=>v-F).join(' | ')} |
| Marginal | | ${M.join(' | ')} |
| Medio | | ${T.slice(1).map((v,i)=>n(v/(i+1))).join(' | ')} |
**b) Cálculos**
El marginal es la diferencia entre dos costes totales seguidos. El medio, el total entre las tartas. Por ejemplo, con ${j}:
$$ CMg=${T[j]}-${T[j-1]}=${M[j-1]} ;; CMe=[${T[j]}/${j}]=${n(T[j]/j)}
**c) Mínimo**
${(()=>{const me=T.slice(1).map((v,i)=>v/(i+1)),mi=me.indexOf(Math.min(...me));return`El coste medio es mínimo con **${mi+1} tartas**: ${n(me[mi])} €. Mientras el marginal está por debajo del medio, el medio baja${mi<4?`; la tarta ${mi+2} cuesta ${M[mi+1]} €, más que la media, y el medio sube`:'. En esta tabla todavía no ha empezado a subir'}.`})()}
* Coste fijo de ${F} € :: ${D(F)}
* Costes marginales: ${M.join(', ')} :: ${M.map(D).join('&')}
* Costes medios bien calculados (con ${j} tartas, ${n(T[j]/j)} €) :: ${D(T[j]/j)}
* Mínimo del coste medio con ${(()=>{const me=T.slice(1).map((v,i)=>v/(i+1));return me.indexOf(Math.min(...me))+1})()} tartas, y lo relaciona con el marginal :: ${(()=>{const me=T.slice(1).map((v,i)=>v/(i+1));return D(me.indexOf(Math.min(...me))+1)})()}&(minim|baja|sube|marginal)
% El coste con cero tartas te da el fijo.`},
()=>{const f=r(4,9),F=f*f,c=r(3,10),p1=c+2*r(2,f-1),q1=(p1-c)/2,b1=p1*q1-(F+c*q1+q1*q1),pm=c+2*f;
return`? 13 10,12,14,17 e
Una empresa que no influye en el precio tiene el coste total $CT=q^2+${c}q+${F}$ a corto plazo.
a) Escribe su coste fijo, variable, total medio, variable medio y marginal.
b) Halla la cantidad y el valor del coste total medio mínimo. Comprueba que coincide con el marginal.
c) El precio es ${p1} €. ¿Cuánto produce, cuánto gana o pierde y qué le conviene a corto plazo?
d) Si nada cambia, ¿qué hará a largo plazo?
= **a) Costes**
El fijo es lo que no depende de q; el variable, el resto. Los medios se dividen entre q y el marginal es la derivada.
$$ CF=${F} ;; CV=q^2+${c}q ;; CTMe=q+${c}+[${F}/q] ;; CVMe=q+${c} ;; CMg=2q+${c}
**b) Mínimo del coste total medio**
Se deriva el coste total medio y se iguala a cero.
$$ 1-[${F}/q^2]=0 ⟹ q=${f} ;; CTMe=${f}+${c}+${f}=${pm} ;; CMg=2·${f}+${c}=${pm}
**c) Con P = ${p1} €**
Una empresa que no influye en el precio produce hasta que P = CMg. El resultado es lo que ingresa menos su coste total.
$$ 2q+${c}=${p1} ⟹ q=${q1} ;; B=${p1}·${q1}-(${q1}^2+${c}·${q1}+${F})=${n(p1*q1)}-${n(p1*q1-b1)}=${n(b1)} €
Pierde ${n(-b1)} €. Si cerrara perdería el coste fijo, ${F} €. El precio cubre el coste variable medio (${q1+c} €), así que le conviene **producir**.
**d) Largo plazo**
El precio es menor que el coste medio mínimo (${pm} €). A largo plazo **saldrá** del mercado, suponiendo que sus costes medios mínimos sigan siendo esos.
@x-cost:0:1:${c}:${F}:${p1}@
* Las funciones de costes son correctas: CMg = 2q + ${c}, CVMe = q + ${c} :: 2q ?\\+ ?${c}&q ?\\+ ?${c}
* Mínimo del coste total medio: q = ${f}, ${pm} € :: ${D(f)}&${D(pm)}
* Produce ${q1} unidades y pierde ${n(-b1)} € :: ${D(q1)}&${D(b1)}
* A corto plazo produce, porque pierde menos que cerrando (${F} €) :: (produc|sigue|seguir|abiert)&(fijo|variable|cerr)
* A largo plazo sale del mercado :: largo plazo&(sal|cierr|abandon|deja)
% P = CMg da la cantidad. Después compara con el coste variable medio.`},
()=>{const a=el([4,6,8]),q0=a/2,b=q0*q0+r(4,12),F=r(2,6)*10,mi=b-q0*q0;const q=q0+el([1,2]),p=3*q*q-2*a*q+b,pr=p*q-(q**3-a*q*q+b*q+F);
return`? 13 10,16,17 e
El coste total a corto plazo de una empresa competitiva es $CT=q^3-${a}q^2+${b}q+${F}$.
a) Obtén el coste variable medio y el marginal.
b) Halla el precio por debajo del cual le conviene cerrar.
c) Con un precio de ${p} €, comprueba que produce ${q} unidades y calcula su beneficio.
= **a) Funciones**
El variable medio es el coste variable, sin los ${F} €, dividido entre q. El marginal es la derivada del coste total.
$$ CVMe=q^2-${a}q+${b} ;; CMg=3q^2-${2*a}q+${b}
**b) Punto de cierre**
Es el mínimo del coste variable medio.
$$ 2q-${a}=0 ⟹ q=${q0} ;; CVMe=${q0*q0}-${a*q0}+${b}=${mi} €
Con q = ${q0}, el coste marginal también vale ${3*q0*q0} − ${2*a*q0} + ${b} = ${mi} €. Cierra si el precio baja de ${mi} €.
**c) Con P = ${p} €**
$$ CMg(${q})=3·${q*q}-${2*a}·${q}+${b}=${p} € ;; B=${p}·${q}-(${q**3}-${a*q*q}+${b*q}+${F})=${n(p*q)}-${n(p*q-pr)}=${n(pr)} €
El precio es mayor que ${mi} €, así que produce${pr<0?`: pierde ${n(-pr)} €, menos que los ${F} € del coste fijo`:''}. Está en la parte creciente del coste marginal.
@x-cost:1:${-a}:${b}:${F}:${p}@
* CVMe = q² − ${a}q + ${b} y CMg = 3q² − ${2*a}q + ${b} :: ${D(a)}q&${D(2*a)}q
* Mínimo del coste variable medio con q = ${q0} :: ${D(q0)}
* Precio de cierre: ${mi} € :: ${D(mi)}
* Con P = ${p} € produce ${q} y su resultado es ${n(pr)} € :: ${D(q)}&${D(pr)}
% Divide el coste variable entre q y busca su mínimo.`},
()=>{const V=el([[10,18,14,8,4],[12,20,16,10,5],[8,16,12,6,2]]),w=el([80,60,120]),T=V.reduce((o,v)=>[...o,o.at(-1)+v],[0]),F=el([100,150]);
return`? 13 15,16 e
Un vivero con una sola nave contrata personas a ${w} € al día. La nave cuesta ${F} € diarios. Esta es la producción diaria de plantas:
| Personas | 0 | 1 | 2 | 3 | 4 | 5 |
| Plantas | ${T.join(' | ')} |
a) Calcula cuánto añade cada persona (productividad marginal).
b) ¿Desde qué persona hay rendimientos decrecientes? ¿Por qué aparecen?
c) Calcula el coste marginal de una planta con la 2.ª y con la 5.ª persona.
d) Calcula el coste total medio con 3 personas.
= **a) Productividad marginal**
${V.map((v,i)=>`Persona ${i+1}: ${v}`).join('; ')}.
**b) Rendimientos decrecientes**
Desde la **3.ª**: añade ${V[2]}, menos que la 2.ª (${V[1]}). La nave es un factor fijo: hay que repartir el mismo espacio entre más personas. La producción total sigue subiendo.
**c) Coste marginal por planta**
Una persona más cuesta ${w} €. Se reparte ese dinero entre las plantas que **añade** esa persona.
$$ "2.ª: "[${w}/${V[1]}]=${n(w/V[1])} € ;; "5.ª: "[${w}/${V[4]}]=${n(w/V[4])} €
Cuando la productividad baja, el coste marginal sube.
**d) Coste medio con 3 personas**
Es todo lo que se paga, la nave y los tres sueldos, entre todas las plantas.
$$ [${F}+3·${w}/${T[3]}]=[${F+3*w}/${T[3]}]=${n((F+3*w)/T[3])} €
* Productividades marginales: ${V.join(', ')} :: ${V.map(D).join('&')}
* Decrecientes desde la tercera persona, por el factor fijo :: (tercer|3)&(fij|nave|espacio)
* Costes marginales de ${n(w/V[1])} € y ${n(w/V[4])} € :: ${D(w/V[1])}&${D(w/V[4])}
* Coste medio de ${n((F+3*w)/T[3])} € :: ${D((F+3*w)/T[3])}
% El salario de una persona se reparte entre las plantas que añade.`},
()=>{const G=r(4,9),f=r(2,4),I=f+el([1,1.5,-.5]),m=G+f-I;const s=I>f,v=el([.5,.8]);
return`? 13 7 e
Una constructora ha gastado ${G} millones de euros en un hotel. Para acabarlo faltan ${f} millones. Una cadena lo compraría terminado por ${n(I)} millones.
a) ¿Cuál es el coste hundido? ¿Debe acabarlo? Compara las dos opciones.
b) Ahora le ofrecen ${n(v)} millones por el edificio sin terminar. ¿Cambia la decisión?
c) ¿Qué falacia cometería si dijera «hay que terminarlo porque ya llevamos ${G} millones»?
= **a) Decisión**
El coste hundido son los ${G} millones: no se recuperan en ningún caso.
$$ "Terminar: "${n(I)}-${f}=${n(I-f)} "millones" ;; "Abandonar: "0
${s?`Conviene **terminarlo**: pierde ${n(m)} millones en total en vez de ${G}.`:`Conviene **abandonarlo**: si lo termina pierde ${n(m)} millones en total, más que los ${G} de ahora.`}
**b) Con la oferta**
Ahora abandonar da ${n(v)} millones. Terminar da ${n(I-f)}. Conviene **${I-f>v?'terminarlo':'venderlo sin terminar'}**. Como puede recuperar ${n(v)} millones, el coste hundido baja a ${n(G-v)}.
**c) Falacia**
La del coste hundido: usar un gasto irrecuperable para justificar que se siga gastando. Solo importan los costes y los ingresos que aún se pueden cambiar.
* El coste hundido son los ${G} millones :: ${D(G)}&(hundid|recuper)
* Compara ${f} con ${n(I)} y decide ${s?'terminarlo':'abandonarlo'} :: ${s?'termin|acab':'abandon|par(a|ar)|no (debe|conviene)'}
* Con la oferta, compara ${n(I-f)} con ${n(v)} :: ${D(I-f)}&${D(v)}
* Nombra o explica la falacia del coste hundido :: falacia|irrecuper|no se (puede )?recuper|ya gastad
% Escribe qué ganas desde hoy con cada opción.`},
()=>{const A=[r(8,12),r(3,6)],B=[r(5,7),r(1,2)],a=r(6,9),b=r(1,3),nA=A[0]-A[1],nB=B[0]-B[1],sA=nA-a,sB=nB-b;if(nA<=nB||sA>=sB)return MIEJ[i3+8]();
return`? 13 2,3 e
Un municipio compara dos usos de un terreno, con importes anuales en miles de euros. Una cantera (A) ingresaría ${A[0]*10} y gastaría ${A[1]*10}. Una granja ecológica (B) ingresaría ${B[0]*10} y gastaría ${B[1]*10}. La cantera contamina un acuífero, con un daño valorado en ${a*10}; la granja usa agua con un precio sombra de ${b*10}, que hoy no paga.
a) ¿Qué proyecto tiene mayor beneficio contable?
b) ¿Cuál es mejor para la sociedad? Calcula el beneficio social de cada uno.
c) ¿Qué es un precio sombra y qué límite tiene este análisis?
= **a) Beneficio contable**
$$ "A: "${A[0]*10}-${A[1]*10}=${nA*10} ;; "B: "${B[0]*10}-${B[1]*10}=${nB*10}
La cantera, con ${nA*10} mil euros.
**b) Beneficio social**
Se resta también el daño o el recurso que nadie paga.
$$ "A: "${nA*10}-${a*10}=${n(sA*10)} ;; "B: "${nB*10}-${b*10}=${n(sB*10)}
Para la sociedad es mejor la **granja**.
**c) Precio sombra y límite**
Es el valor que se asigna a un recurso cuando el mercado no recoge su verdadero coste para la sociedad. El límite es que el valor del daño es una estimación y que hay bienes difíciles de traducir a dinero, como la salud o el paisaje.
* Beneficios contables de ${nA*10} y ${nB*10}: gana la cantera :: ${D(nA*10)}&${D(nB*10)}
* Beneficios sociales de ${n(sA*10)} y ${n(sB*10)} :: ${D(sA*10)}&${D(sB*10)}
* Para la sociedad es mejor la granja :: granja|(proyecto|opcion) b
* Define el precio sombra y señala un límite :: (valor|coste|social)&(limit|dificil|estimac|discut|dinero)
% Resta también lo que nadie paga.`},
()=>{const c1=r(16,24),c2=c1-r(3,6),c3=c2,c4=c2+r(2,5),P=el([c2+1,c1-1]);
return`? 13 13,14 e
Una fábrica de sillas puede elegir entre cuatro tamaños de planta. Estos son sus costes medios a largo plazo:
| Sillas al mes | 100 | 200 | 400 | 800 |
| Coste medio (€) | ${c1} | ${c2} | ${c3} | ${c4} |
a) Señala dónde hay economías de escala, rendimientos constantes y deseconomías. Da una causa de cada extremo.
b) ¿Cuál es la escala mínima eficiente?
c) En el país se venden 1.000 sillas al mes. ¿Cuántas plantas eficientes caben, como máximo?
d) Una planta de 100 sillas vende a ${P} €. ¿Qué le ocurrirá a largo plazo?
= **a) Tramos**
De 100 a 200: **economías de escala**, el coste medio baja de ${c1} a ${c2} € (especialización, máquinas mejor aprovechadas). De 200 a 400: **rendimientos constantes**. De 400 a 800: **deseconomías**, sube a ${c4} € (cuesta más dirigir y coordinar).
**b) Escala mínima eficiente**
200 sillas: la menor cantidad en la que el coste medio deja de bajar.
**c) Plantas**
$$ [1.000/200]=5
Caben hasta cinco: el mercado puede tener varias empresas.
**d) Planta pequeña**
Su coste medio es ${c1} € y cobra ${P} €: pierde ${c1-P} € en cada silla. A largo plazo tiene que crecer hasta 200 sillas o salir del mercado.
@x-esc:${c1}:${c2}:${c3}:${c4}:${P}@
* Economías de 100 a 200, constantes de 200 a 400 y deseconomías de 400 a 800 :: economias&(constante|igual)&deseconom
* Da una causa razonable :: especializ|maquin|indivis|gestion|coordin|direc|burocra|reparti
* Escala mínima eficiente: 200 sillas :: ${D(200)}
* Caben cinco plantas :: ${D(5)}|cinco
* La planta pequeña pierde ${c1-P} € por silla y debe crecer o salir :: (crec|ampli|sal|cerr)
% La escala mínima eficiente es el principio del tramo más bajo.`});
// ---------- Manual 4 ----------
const i4=MIEJ.length;
E(()=>{const b=el([1,2]),k=r(5,12),c=r(6,20),a=c+2*b*k,Qm=k,Pm=a-b*k,Qc=2*k,ECm=b*k*k/2,EPm=(Pm-c)*k,PIE=(Pm-c)*k/2,ECc=b*Qc*Qc/2,L=(Pm-c)/Pm;
return`? 14 2,6,8 e
La demanda de un medicamento es $P=${a}-${b===1?'':b}Q$ y producir cada unidad cuesta siempre ${c} €, sin costes fijos.
a) Calcula precio y cantidad si el mercado es competitivo.
b) Calcula precio, cantidad y beneficio si lo vende un monopolio.
c) Calcula el excedente del consumidor en los dos casos y la pérdida irrecuperable de eficiencia.
d) Calcula el índice de Lerner del monopolio e interprétalo.
= **a) Competencia**
El precio baja hasta lo que cuesta producir una unidad más. Se mete ese precio en la demanda.
$$ P=CMg=${c} ;; ${a}-${b===1?'':b}Q=${c} ⟹ Q=${Qc}
**b) Monopolio**
El ingreso marginal tiene el doble de pendiente que la demanda. Se iguala al coste marginal para hallar la cantidad, y el precio se lee en la demanda.
$$ IMg=${a}-${2*b}Q ;; ${a}-${2*b}Q=${c} ⟹ Q=${Qm} ;; P=${a}-${b}·${Qm}=${Pm} € ;; B=(${Pm}-${c})·${Qm}=${n(EPm)} €
**c) Excedentes**
El excedente del consumidor (EC) es el triángulo entre la demanda y el precio. La pérdida de eficiencia (PIE) es el triángulo de las unidades que el monopolio deja de vender.
$$ "Competencia: "EC=[(${a}-${c})·${Qc}/2]=${n(ECc)} € ;; "Monopolio: "EC=[(${a}-${Pm})·${Qm}/2]=${n(ECm)} € ;; PIE=[(${Pm}-${c})·(${Qc}-${Qm})/2]=${n(PIE)} €
Los consumidores pierden ${n(ECc-ECm)} €: ${n(EPm)} pasan a la empresa y ${n(PIE)} desaparecen.
**d) Lerner**
Compara el margen (precio menos coste marginal) con el precio.
$$ L=[${Pm}-${c}/${Pm}]=${n(L)}
De cada euro del precio, ${n(L)} € son margen sobre el coste marginal. En competencia sería cero.
@x-dwl:${a}:${b}:${c}@
* Competencia: P = ${c} € y Q = ${Qc} :: ${D(c)}&${D(Qc)}
* Monopolio: Q = ${Qm}, P = ${Pm} € y beneficio de ${n(EPm)} € :: ${D(Qm)}&${D(Pm)}&${D(EPm)}
* Excedentes del consumidor de ${n(ECc)} € y ${n(ECm)} € :: ${D(ECc)}&${D(ECm)}
* Pérdida de eficiencia de ${n(PIE)} € :: ${D(PIE)}&(perdida|pie|eficiencia)
* Índice de Lerner de ${n(L)}, con su significado :: ${D(L)}
% El precio del monopolio se lee en la demanda.`},
()=>{const s=el([[2,.5],[4,.25],[1,1],[5,.2]]),b=s[1],e=s[0],d=el([1,.5]),q=r(4,10)*2,c=r(4,12),F=r(2,8)*10,a=c+2*(b+d)*q,A=a/b,P=a-b*q,CT=d*q*q+c*q+F,B=P*q-CT,ep=-e*P/q;if(B<=0)return MIEJ[i4+1]();
return`? 14 6,7 e
Una única empresa gestiona el teleférico de una ciudad. Su demanda diaria, en cientos de viajes, es $Q=${n(A)}-${n(e)}P$ y su coste es $CT=${d===1?'':n(d)}Q^2+${c}Q+${F}$, en cientos de euros.
a) Despeja el precio y halla el ingreso marginal.
b) Calcula la cantidad, el precio y el beneficio.
c) Calcula la elasticidad precio en ese punto. ¿Es lógico que no sea menor que 1 en valor absoluto?
= **a) Ingreso marginal**
La demanda da la cantidad en función del precio. Hace falta al revés: se despeja P, se multiplica por Q y se deriva.
$$ P=${n(a)}-${n(b)}Q ;; IT=${n(a)}Q-${n(b)}Q^2 ;; IMg=${n(a)}-${n(2*b)}Q
**b) Beneficio máximo**
Se iguala el ingreso marginal al coste marginal, que es la derivada del coste. Con la cantidad, el precio se lee en la demanda.
$$ CMg=${n(2*d)}Q+${c} ;; ${n(a)}-${n(2*b)}Q=${n(2*d)}Q+${c} ⟹ Q=[${n(a-c)}/${n(2*(b+d))}]=${q} ;; P=${n(a)}-${n(b)}·${q}=${n(P)} € ;; B=${n(P)}·${q}-(${n(d*q*q)}+${n(c*q)}+${F})=${n(P*q)}-${n(CT)}=${n(B)} "cientos de euros"
**c) Elasticidad**
$$ ε=-${n(e)}·[${n(P)}/${q}]=${n(ep)}
Es lógico: en el tramo inelástico, vender menos aumentaría los ingresos y reduciría los costes. Un monopolio nunca se queda ahí.
@x-mon:${a}:${b}:${c}:${d}:${F}@
* Despeja P = ${n(a)} − ${n(b)}Q y obtiene IMg = ${n(a)} − ${n(2*b)}Q :: ${D(a)}&${b===.5?'- ?q|− ?q':D(2*b)}
* Q = ${q} y P = ${n(P)} € :: ${D(q)}&${D(P)}
* Beneficio de ${n(B)} (en cientos de euros) :: ${D(B)}|${D(B*100)}
* Elasticidad de ${n(ep)} :: ${D(ep)}
* Explica por qué no produce en el tramo inelástico :: inelastic&(ingres|coste|menos)
% Nunca derives Q respecto a P para hallar el ingreso marginal.`},
()=>{const q=r(4,8),c=r(2,8),f=r(2,q-1),F=f*f,P=2*q+c,N=el([50,100,200]),Q=N*q,s=el([10,20]),A=Q+s*P,B=P*q-(q*q+c*q+F),Pl=2*f+c,Ql=A-s*Pl,Nl=Ql/f;if(Math.abs(Nl-Math.round(Nl))>1e-9)return MIEJ[i4+2]();
return`? 14 12,13,14 e
En un mercado competitivo hay ${N} empresas iguales con $CT=q^2+${c}q+${F}$. La demanda es $Q=${n(A)}-${s}P$.
a) Halla la oferta de cada empresa y la de la industria.
b) Calcula el equilibrio a corto plazo, la producción de cada empresa y su beneficio.
c) Calcula el precio, la cantidad y el número de empresas a largo plazo, si las que entran tienen los mismos costes.
= **a) Oferta**
Cada empresa produce hasta que P = CMg. Se despeja q y se multiplica por el número de empresas.
$$ P=CMg=2q+${c} ⟹ q=[P-${c}/2] ;; Q_s=${N}·[P-${c}/2]=${n(N/2)}P-${n(N*c/2)}
Vale para P mayor que ${c} €, el mínimo del coste variable medio.
**b) Corto plazo**
El número de empresas todavía no cambia. Se iguala la demanda a la oferta de la industria y se reparte la cantidad entre las ${N}.
$$ ${n(A)}-${s}P=${n(N/2)}P-${n(N*c/2)} ⟹ P=${P} € ;; Q=${n(Q)} ;; q=[${n(Q)}/${N}]=${q} ;; B=${P}·${q}-(${q*q}+${c*q}+${F})=${n(B)} €
**c) Largo plazo**
Hay beneficios, así que entran empresas hasta que el precio llega al mínimo del coste medio.
$$ CMe=q+${c}+[${F}/q] ;; 1-[${F}/q^2]=0 ⟹ q=${f} ;; P=${f}+${c}+${f}=${Pl} € ;; Q=${n(A)}-${s}·${Pl}=${n(Ql)} ;; "Empresas: "[${n(Ql)}/${f}]=${n(Nl)}
El beneficio económico de cada una es cero.
@x-lp:${A}:${s}:${N}:${c}:${F}@
* Oferta de la industria: Q = ${n(N/2)}P − ${n(N*c/2)} :: ${D(N/2)}p&${D(N*c/2)}
* Corto plazo: P = ${P} €, Q = ${n(Q)} y q = ${q} :: ${D(P)}&${D(Q)}&${D(q)}
* Beneficio de ${n(B)} € por empresa :: ${D(B)}
* Largo plazo: P = ${Pl} € y q = ${f}, en el mínimo del coste medio :: ${D(Pl)}&${D(f)}
* Número de empresas a largo plazo: ${n(Nl)} :: ${D(Nl)}
% A largo plazo, el precio es el mínimo del coste medio.`},
()=>{const c=el([4,6,10]),b1=el([1,2]),q1=r(8,15),b2=el([.5,1]),q2=r(6,14)*2,a1=c+2*b1*q1,a2=c+2*b2*q2,p1=a1-b1*q1,p2=a2-b2*q2;if(p1<=p2)return MIEJ[i4+3]();const B=(p1-c)*q1+(p2-c)*q2,e1=p1/(b1*q1),e2=p2/(b2*q2);
return`? 14 7,9 e
Un parque acuático vende entradas a adultos y a estudiantes, y comprueba el carné al entrar. Las demandas son $P_A=${a1}-${b1===1?'':b1}Q_A$ y $P_E=${n(a2)}-${b2===1?'':n(b2)}Q_E$. Cada visitante cuesta ${c} €.
a) ¿Qué tipo de discriminación puede hacer? ¿Por qué necesita comprobar el carné?
b) Calcula la cantidad y el precio de cada grupo y el beneficio, sin costes fijos.
c) Calcula la elasticidad de cada grupo en su punto y relaciónala con el precio.
= **a) Tipo**
De tercer grado: precios distintos según el grupo. El carné impide la reventa y que un adulto se haga pasar por estudiante.
**b) Precios**
Se iguala el ingreso marginal de cada grupo al coste marginal.
$$ "Adultos: "${a1}-${2*b1}Q=${c} ⟹ Q=${q1}, P=${p1} € ;; "Estudiantes: "${n(a2)}-${n(2*b2)}Q=${c} ⟹ Q=${q2}, P=${n(p2)} € ;; B=(${p1}-${c})·${q1}+(${n(p2)}-${c})·${q2}=${n(B)} €
**c) Elasticidades**
Primero se despeja Q en cada demanda. El número que acompaña al precio queda como 1 entre la pendiente.
$$ "Adultos: "-[1/${b1}]·[${p1}/${q1}]=${n(-e1)} ;; "Estudiantes: "-[1/${n(b2)}]·[${n(p2)}/${q2}]=${n(-e2)}
En valor absoluto, la de los adultos es menor. Reaccionan menos al precio y por eso pagan más.
@x-dis:${a1}:${b1}:${a2}:${b2}:${c}:0@
* Tercer grado, e impedir la reventa :: tercer&(revent|carne|identific|hacerse pasar)
* Adultos: ${q1} entradas a ${p1} € :: ${D(q1)}&${D(p1)}
* Estudiantes: ${q2} entradas a ${n(p2)} € :: ${D(q2)}&${D(p2)}
* Beneficio de ${n(B)} € :: ${D(B)}
* Paga más el grupo menos elástico (${n(-e1)} frente a ${n(-e2)}) :: menos elastic|mas inelastic|${D(e1)}&${D(e2)}
% Dos mercados, dos ingresos marginales y un solo coste marginal.`},
()=>{const V=el([[50,30,10,10],[40,40,10,10],[60,20,10,10],[30,30,20,20]]),T=el([200,400,500]),W=V.map(v=>v*T/100),H=V.reduce((s,v)=>s+(v/100)**2,0),f=(V[2]+V[3])/100,H2=H-(V[2]/100)**2-(V[3]/100)**2+f*f;
return`? 14 2 e
En una región hay cuatro empresas de recogida de residuos. Sus ventas, en millones de euros, son:
| Empresa | A | B | C | D |
| Ventas | ${W.join(' | ')} |
a) Calcula la cuota de cada empresa.
b) Calcula C₂ y el índice de Hirschman-Herfindahl.
c) Las dos más pequeñas se fusionan. ¿Cómo cambian los dos índices? ¿Qué enseña eso?
d) ¿Miden estos índices el poder de mercado?
= **a) Cuotas**
El total es ${T}. Cuotas: ${V.map(v=>n(v/100)).join('; ')}.
**b) Índices**
C₂ suma las dos cuotas mayores. El HHI suma los cuadrados de **todas**, para que las grandes pesen más.
$$ C_2=${n(V[0]/100)}+${n(V[1]/100)}=${n((V[0]+V[1])/100)} ;; HHI=${V.map(v=>n(v/100)+'^2').join('+')}=${n(H,4)}
**c) Fusión**
La nueva empresa tiene una cuota de ${n(f)}.
$$ HHI=${n(V[0]/100)}^2+${n(V[1]/100)}^2+${n(f)}^2=${n(H2,4)}
El HHI sube. C₂ ${f*100>V[1]?`pasa a ${n(V[0]/100+f)}, porque la nueva es una de las dos mayores`:'no cambia, porque las dos primeras son las mismas'}. ${f*100>V[1]?'':'C₂ no ve lo que ocurre fuera de las mayores; el HHI, sí.'}
**d) Poder de mercado**
No directamente. Miden cómo se reparten las ventas. El poder de mercado es la capacidad de cobrar por encima del coste marginal y se mide con el índice de Lerner. También importa si es fácil entrar.
* Cuotas: ${V.map(v=>n(v/100)).join('; ')} :: ${[...new Set(V)].map(v=>`(${D(v/100)}|${D(v)})`).join('&')}
* C₂ = ${n((V[0]+V[1])/100)} :: ${D((V[0]+V[1])/100)}|${D(V[0]+V[1])}
* HHI = ${n(H,4)} :: ${D(H)}|#${+H.toFixed(4)}|${D(H*10000)}
* Tras la fusión, HHI = ${n(H2,4)} :: ${D(H2)}|#${+H2.toFixed(4)}|${D(H2*10000)}
* No miden el poder de mercado: para eso está Lerner :: lerner|coste marginal|barrera|entrar
% El HHI suma los cuadrados de todas las cuotas.`},
()=>{const k=r(4,10),b=el([1,2]),c=r(4,20),a=c+6*b*k/2*1,z=(a-c)/b,Qm=z/2,Qc=2*z/3,Pm=a-b*Qm,Pc=a-b*Qc,Bm=(Pm-c)*Qm,Bc=(Pc-c)*Qc;
return`? 14 10,11 e
Dos empresas iguales venden sal con un coste de ${c} € por tonelada. La demanda del mercado es $P=${a}-${b===1?'':b}Q$, con $Q=q_1+q_2$.
a) Calcula el precio y el beneficio total si forman un cartel.
b) Calcula el equilibrio de Cournot.
c) ¿Qué precio habría en Bertrand?
d) Ordena los tres precios. ¿Por qué el cartel es inestable?
= **a) Cartel**
Actúan como un monopolio.
$$ ${a}-${2*b}Q=${c} ⟹ Q=${n(Qm)} ;; P=${n(Pm)} € ;; B=(${n(Pm)}-${c})·${n(Qm)}=${n(Bm)} €
A cada una le tocan ${n(Bm/2)} €.
**b) Cournot**
La empresa 1 maximiza suponiendo fija la cantidad de la 2.
$$ IMg_1=${a}-${2*b}q_1-${b===1?'':b}q_2=${c}
Como son iguales, $q_1=q_2=q$:
$$ ${a}-${3*b}q=${c} ⟹ q=${n(Qc/2)} ;; Q=${n(Qc)} ;; P=${a}-${b}·${n(Qc)}=${n(Pc)} €
Cada una gana (${n(Pc)} − ${c}) · ${n(Qc/2)} = ${n(Bc/2)} €.
**c) Bertrand**
Con el mismo producto se rebajan hasta el coste marginal: P = ${c} € y beneficio cero.
**d) Comparación**
Cartel (${n(Pm)} €) > Cournot (${n(Pc)} €) > Bertrand (${c} €). En el cartel, cada una ganaría más produciendo un poco más mientras la otra cumple. Por eso se rompe, y además está prohibido.
* Cartel: Q = ${n(Qm)} y P = ${n(Pm)} € :: ${D(Qm)}&${D(Pm)}
* Cournot: cada una produce ${n(Qc/2)} y P = ${n(Pc)} € :: ${D(Qc/2)}&${D(Pc)}
* Bertrand: P = ${c} €, igual al coste marginal :: ${D(c)}&(bertrand|marginal|cero)
* Explica por qué a cada una le conviene incumplir el cartel :: incumpl|tentac|producir (un poco )?mas|romp|inestab|enganar|bajar
% En Cournot, deriva solo respecto a tu cantidad.`},
()=>{const c=r(8,12),t=c+r(2,4),p=r(4,6),s=p-r(2,3);
return`? 14 11 e
Dos empresas de comida a domicilio, Norte y Sur, deciden si hacen una campaña de descuentos. Los beneficios, en miles de euros (Norte, Sur), son:
| | Sur sin descuentos | Sur con descuentos |
| Norte sin descuentos | (${c}, ${c}) | (${s}, ${t}) |
| Norte con descuentos | (${t}, ${s}) | (${p}, ${p}) |
a) ¿Tiene cada empresa una estrategia dominante?
b) ¿Cuál es el equilibrio de Nash? ¿Es el mejor resultado para las dos?
c) ¿Qué podría cambiar si juegan muchas veces?
= **a) Estrategia dominante**
Mira a Norte. Si Sur no hace descuentos, ${t} > ${c}. Si Sur los hace, ${p} > ${s}. En los dos casos le conviene hacer descuentos: es su estrategia dominante. Para Sur es igual.
**b) Equilibrio**
Las dos hacen descuentos y ganan **${p}** cada una. Es un equilibrio de Nash: si una cambia sola, baja a ${s}. No es lo mejor para ellas: sin descuentos ganarían ${c} cada una. Es un dilema del prisionero. Los clientes, en cambio, salen ganando.
**c) Repetición**
Si se repite, cada una puede castigar a la otra haciendo descuentos en los periodos siguientes. Ganar ${t} una vez puede no compensar perder después la diferencia entre ${c} y ${p}. La cooperación es más fácil, sobre todo si no se sabe cuándo acaba el juego.
* Hacer descuentos es dominante: ${t} > ${c} y ${p} > ${s} :: dominante|${D(t)}&${D(c)}&${D(p)}&${D(s)}
* Equilibrio: las dos con descuentos, (${p}, ${p}) :: ${D(p)}&(nash|equilibrio)
* No es el mejor resultado: podrían ganar ${c} :: ${D(c)}&(mejor|podrian|prisionero|mas)
* Con repetición puede haber castigo y cooperación :: castig|represal|cooper|reputac|repet
% Fija lo que hace una y mira qué le conviene a la otra.`},
()=>{const M=r(9,14),g=r(1,3),A=r(4,6),a=r(2,3),e=r(1,2);
return`? 14 4,11 e
Una operadora de cruceros es la única en un puerto y gana ${M} millones. Una rival puede entrar. Si entra y la operadora acepta la competencia, la operadora gana ${A} y la rival ${a}. Si hay guerra de precios, la operadora gana ${g} y la rival pierde ${e}. Si no entra, la rival gana 0.
a) Resuelve el juego empezando por el final. ¿Entrará la rival?
b) ¿Es creíble la amenaza de una guerra de precios?
c) La operadora puede gastar 1 millón en más barcos. Eso haría que con guerra ganara ${A+1}, ya descontado el gasto, y con competencia pacífica, ${A-1}. ¿Cambia el resultado? ¿Le conviene?
= **a) Desde el final**
Si la rival entra, la operadora compara ${A} (aceptar) con ${g} (guerra) y acepta. La rival lo sabe: entrando gana ${a}, más que 0. **Entra**.
**b) Amenaza**
No es creíble: cuando llegue el momento, a la operadora no le conviene cumplirla.
**c) Más barcos**
Ahora, si entra, ${A+1} > ${A-1}: le conviene la guerra. La rival perdería ${e}, así que **no entra**. La operadora gana ${M} − 1 = ${M-1} millones, más que ${A}. Le conviene. El exceso de capacidad es una barrera estratégica: hace creíble la amenaza porque es difícil de deshacer.
* Si entra, la operadora acepta: ${A} > ${g} :: ${D(A)}&${D(g)}
* La rival entra porque gana ${a} :: \\bentra&${D(a)}
* La amenaza no es creíble :: no (es|seria|resulta) creible|no la cumpl|no creible|no le conviene
* Con más barcos la amenaza es creíble y la rival no entra: gana ${M-1} millones :: ${D(M-1)}|no entra
% Pregúntate qué hará la operadora una vez que la rival ya esté dentro.`},
()=>{const t=el([2,4]),p=r(5,9),d=el([1,2]),pB=p+d,x=.5+d/(2*t),y=el([.3,.6,.7,.8]),ea=p+t*y,eb=pB+t*(1-y),N=el([200,400]);if(Math.abs(ea-eb)<.05)return MIEJ[i4+8]();
return`? 14 16 e
Un paseo marítimo mide 1 km. El quiosco A está al principio (0) y el B al final (1). Venden el mismo granizado: A a ${p} € y B a ${pB} €. Cada kilómetro que camina una persona le supone un coste de ${t} €. Hay ${N} personas repartidas por igual y cada una compra uno.
a) ¿Dónde compra alguien que está en el punto ${n(y)}?
b) Halla el punto en el que a una persona le da igual A que B, y cuántas ventas hace cada quiosco.
c) ¿Qué pasaría con un mismo precio en los dos? ¿Qué movimiento de sitio predice Hotelling si no pueden cambiar el precio?
= **a) Persona en ${n(y)}**
Lo que de verdad le cuesta es el precio más el paseo. Hasta A camina ${n(y)} km y hasta B, el resto.
$$ "A: "${p}+${t}·${n(y)}=${n(ea)} € ;; "B: "${pB}+${t}·(1-${n(y)})=${n(eb)} €
Compra en **${ea<eb?'A':'B'}**, con el precio efectivo más bajo.
**b) Persona indiferente**
Se llama x al punto donde los dos quioscos salen igual de caros.
$$ ${p}+${t}x=${pB}+${t}(1-x) ⟹ ${2*t}x=${pB+t-p} ⟹ x=${n(x)}
Las que están antes de ${n(x)} compran en A: ${n(x*N)} ventas. Las demás, en B: ${n((1-x)*N)}.
**c) Mismo precio**
El punto indiferente sería 0,5 y venderían ${N/2} cada uno. Con el precio fijo, cada uno ganaría clientes acercándose al otro, y los dos acabarían en el centro: mínima diferenciación.
@x-hot:${p}:${pB}:${t}:${y}@
* Precios efectivos de ${n(ea)} € y ${n(eb)} €: compra en ${ea<eb?'A':'B'} :: ${D(ea)}&${D(eb)}
* Punto indiferente: ${n(x)} :: ${D(x)}
* Ventas: ${n(x*N)} en A y ${n((1-x)*N)} en B :: ${D(x*N)}&${D((1-x)*N)}
* Con el mismo precio se repartirían a medias y se irían al centro :: centro|minima
% Precio efectivo = precio + coste de llegar.`},
()=>{const k=r(3,7),b=el([1,2]),d=el([1,2]),c=r(4,10),a=c+2*(b+d)*k,F=el([10,20,30]),p=a-b*k,B=p*k-(d*k*k+c*k+F),F0=(b+d)*k*k,cm=d*k+c+F0/k,qe=Math.sqrt(F0/d);if(B<=0)return MIEJ[i4+9]();
return`? 14 5,15 e
Una heladería artesana en competencia monopolística tiene la demanda $P=${a}-${b===1?'':b}q$ y el coste $CT=${d===1?'':d}q^2+${c}q+${F}$, en cientos de unidades y de euros.
a) Calcula cantidad, precio y beneficio a corto plazo.
b) ¿Qué ocurrirá a largo plazo y por qué?
c) Imagina que, sin moverse la demanda, su coste fijo fuera ${F0}. Comprueba que la demanda sería tangente al coste medio. ¿Hay exceso de capacidad?
= **a) Corto plazo**
Decide como un monopolio pequeño, porque su helado no es igual que los demás: iguala el ingreso marginal al coste marginal.
$$ IMg=${a}-${2*b}q ;; CMg=${2*d}q+${c} ;; ${a}-${2*b}q=${2*d}q+${c} ⟹ q=${k} ;; P=${p} € ;; B=${p*k}-${d*k*k+c*k+F}=${n(B)}
**b) Largo plazo**
Gana, así que abrirán otras heladerías. Se repartirán los clientes: su demanda irá hacia la izquierda y será más elástica, hasta que el beneficio económico sea cero.
**c) Tangencia**
$$ CMe=${d===1?'':d}q+${c}+[${F0}/q] ;; CMe(${k})=${d*k}+${c}+${n(F0/k)}=${n(cm)}
Coincide con el precio, ${p} €: beneficio cero en la cantidad donde IMg = CMg. Esa es la tangencia. El coste medio mínimo está en
$$ ${d}-[${F0}/q^2]=0 ⟹ q=${n(qe)}
Produce ${k}, menos que ${n(qe)}: hay **exceso de capacidad**.
@x-cm:${a}:${b}:${c}:${d}:${F}@
* q = ${k} y P = ${p} € :: ${D(k)}&${D(p)}
* Beneficio de ${n(B)} :: ${D(B)}
* A largo plazo entran empresas y el beneficio económico llega a cero :: (entra|abr)&(cero|desaparec|elimin)
* Comprueba que el coste medio es igual al precio, ${p} € :: tangen|coste medio|cme
* Exceso de capacidad: el mínimo está en ${n(qe)} :: ${D(qe)}|capacidad
% La empresa se comporta como un monopolio a corto plazo.`});
// ---------- Con la forma del modelo de examen ----------
E(()=>{const [k,s,t]=el([[2,4,5],[2,4,10],[2,5,8],[3,4,6],[3,5,10],[3,6,12],[4,5,8],[4,8,10],[4,5,10],[6,3,5],[6,4,8],[6,5,10]]),m=k*t+r(3,20),p=k/s,z=k/t,y=m-k*s,w=m-k*t;
return`? 12 6,13,16 e
La utilidad de una persona es $U=${2*k}√(x)+y$, donde x son litros de zumo e y, lo que gasta en todo lo demás. Tiene ${m} €, y los precios son $p_x=${n(p)}$ € y $p_y=1$ €.
a) Calcula la relación marginal de sustitución y la cesta óptima.
b) El precio del zumo baja a ${n(z)} €. Halla la nueva cesta óptima y explica qué ha cambiado respecto a la anterior.
= **a) Relación marginal de sustitución y cesta óptima**
Primero, las utilidades marginales: se deriva U respecto a cada bien. La derivada de √x es 1/(2√x), y la de y es 1.
$$ UMg_x=${2*k}·[1/2√(x)]=[${k}/√(x)] ;; UMg_y=1 ;; RMS=[UMg_x/UMg_y]=[${k}/√(x)]
En la cesta óptima, la relación marginal de sustitución es igual al cociente de precios.
$$ [${k}/√(x)]=[${n(p)}/1] ⟹ √(x)=[${k}/${n(p)}]=${s} ⟹ x=${s}^2=${n(s*s)}
La y se saca de la recta de balance: lo que queda después de pagar el zumo.
$$ ${n(p)}·${n(s*s)}+y=${m} ⟹ y=${m}-${n(k*s)}=${n(y)}
La cesta óptima es (${n(s*s)}, ${n(y)}).
**b) Con el nuevo precio**
La relación marginal de sustitución es la misma, porque los gustos no cambian. Solo cambia el precio.
$$ [${k}/√(x)]=${n(z)} ⟹ √(x)=${t} ⟹ x=${n(t*t)} ;; y=${m}-${n(z)}·${n(t*t)}=${n(w)}
**Interpretación.** El zumo es más barato y compra mucho más: pasa de ${n(s*s)} a ${n(t*t)} litros. Aunque cada litro cuesta menos, en total gasta más en zumo: de ${n(k*s)} € pasa a ${n(k*t)} €. Por eso le queda menos para lo demás: y baja de ${n(y)} a ${n(w)}.
* Deriva la utilidad y obtiene la relación marginal de sustitución, ${k}/√x :: rms|umg|marginal
* Iguala la relación marginal al cociente de precios y halla x = ${n(s*s)} :: ${D(s*s)}
* Usa la recta de balance y halla y = ${n(y)} :: ${D(y)}
* Nueva cesta: x = ${n(t*t)}, y = ${n(w)} :: ${D(t*t)}&${D(w)}
* Explica que compra más x y que le queda menos para y :: (mas barat|baja|reduc|dismin)&(mas|aument|sube|increment)
% La x sale sola de la tangencia. La renta solo hace falta para la y.`},
()=>{const [quien,u,us]=el([['Un servicio de patinetes eléctricos','viaje','viajes'],['Una cadena de lavanderías','lavado','lavados'],['Una piscina privada','baño','baños']]),N=el([[10,40,100],[20,50,120],[10,30,80]]),c=el([[2,1.5,1],[2.5,2,1.4],[1.8,1.2,.9],[3,2.2,1.5]]),T=N.map((x,i)=>x*c[i]),L=Math.ceil(T[2]*1.4/5)*5;
return`? 14 9 e
${quien} ofrece estos bonos mensuales. Atender cada ${u} cuesta lo mismo con cualquiera de ellos.
| Bono | Precio |
| ${N[0]} ${us} | ${n(T[0])} € |
| ${N[1]} ${us} | ${n(T[1])} € |
| ${N[2]} ${us} | ${n(T[2])} € |
| ${us[0].toUpperCase()+us.slice(1)} ilimitados | ${n(L)} € |
a) ¿Hay discriminación de precios? Si la hay, di de qué tipo es y demuéstralo con números.
b) El bono ilimitado es personal: está prohibido prestarlo o revender los ${us}. ¿Qué motivos económicos tiene esa prohibición?
= **a) Tipo de discriminación**
Se divide el precio de cada bono entre los ${us} que incluye.
$$ [${n(T[0])}/${N[0]}]=${n(c[0])} € ;; [${n(T[1])}/${N[1]}]=${n(c[1])} € ;; [${n(T[2])}/${N[2]}]=${n(c[2])} €
El mismo ${u} se paga a precios distintos y a la empresa le cuesta igual: **sí hay discriminación de precios**. Es de **segundo grado**, o por volumen: el precio de cada ${u} depende de **cuántos** compras y baja al comprar más. No es de tercer grado, porque cualquiera puede elegir cualquier bono: no se separa a la gente por edad ni por otro grupo.
**b) Por qué se prohíbe la reventa**
Hay dos motivos.
**Evitar el arbitraje**, que es comprar barato para vender más caro. Una persona podría pagar ${n(L)} € y vender ${us} sueltos a menos de ${n(c[2])} €. Nadie compraría los otros bonos y la empresa perdería la diferencia de precios.
**Mantener el precio del bono ilimitado.** Ese precio está pensado para el uso normal de **una** persona. Si lo usaran muchas, la empresa tendría que subirlo, y dejaría de interesar a casi todos los clientes.
* Compara los precios por unidad: ${c.map(x=>n(x)+' €').join('; ')} :: ${D(c[0])}&${D(c[2])}
* Es de segundo grado: el precio depende de la cantidad :: segundo|volumen
* La reventa acabaría con la diferencia de precios :: revent|revend|arbitraje|vender
* El precio ilimitado cuenta con un uso normal y habría que subirlo :: uso|subir|normal|una persona
% Divide cada precio entre las unidades del bono.`},
()=>{const [neg,dia,otro]=el([['Una bolera','los lunes','una academia de baile'],['Un gimnasio','los domingos','un club de judo'],['Una cafetería','los domingos','una asociación de vecinos']]),I=r(6,12)*1000,M=I*el([.2,.25,.3]),G=r(4,9)*100,W=I-M-G,F=G+r(3,10)*100,X=F-G,S=r(2,5)*100,N=G+el([-200,-100,0,100,200]),A=N+S,mej=N>G?'alquilar':N<G?'abrir':'da igual';
return`? 13 1,7,17 e
${neg} cierra ${dia} y su dueña estudia abrir. Con esos días ingresaría ${n(I)} € al mes. Gastaría ${n(M)} € más en materiales y suministros, y ${n(W)} € en personal para esos días. El contable añade ${n(F)} € al mes: es la parte del alquiler y de la amortización que reparte a esos días. Con esas cuentas, aconseja no abrir.
a) ¿Tiene razón el contable? Haz los cálculos.
b) Además, ${otro} ofrece ${n(A)} € al mes por usar el local ${dia}. La dueña tendría que pagar ${n(S)} € de suministros y seguro. Compara tres opciones: cerrar, abrir o alquilar.
c) Si abre, la dueña trabajaría esos días en persona, y nadie lo ha contado. ¿Cambia eso tu consejo?
= **a) Abrir o no**
La cuenta del contable está bien hecha:
$$ ${n(I)}-${n(M)}-${n(W)}-${n(F)}=-${n(X)} €
Pero los ${n(F)} € de alquiler y amortización son un **coste fijo**: los paga igual, abra o no abra. No deben influir en esta decisión. Solo cuentan los ingresos y los costes que aparecen **por abrir**:
$$ ${n(I)}-${n(M)}-${n(W)}=${n(G)} €
Abrir le deja ${n(G)} € más al mes que cerrar. El contable **no tiene razón**: entre esas dos opciones, conviene abrir.
**b) Tres opciones**
Se compara lo que añade cada una respecto a cerrar.
$$ "Cerrar: "0 € ;; "Abrir: "${n(G)} € ;; "Alquilar: "${n(A)}-${n(S)}=${n(N)} €
${N>G?`Lo mejor es **alquilar**: deja ${n(N-G)} € más que abrir.`:N<G?`Con estos números, lo mejor es **abrir**: deja ${n(G-N)} € más que alquilar.`:'Abrir y alquilar dejan lo mismo: con estos números, le da igual una opción que otra. Las dos son mejores que cerrar.'}
**c) El tiempo de la dueña**
Sus horas tienen un **coste de oportunidad**: lo que valdría para ella ese tiempo en otra cosa, como descansar o cobrar por otro trabajo. Hay que restarlo de la opción de abrir.
${N>G?'Eso refuerza el consejo: alquilar ya ganaba y, además, le deja los días libres.':N<G?`Abrir solo compensa si valora el trabajo de esos días en menos de ${n(G-N)} € al mes, que es la ventaja sobre alquilar. Es muy poco por varios días de trabajo, así que lo más probable es que prefiera **alquilar**.`:'Eso deshace el empate: abrir le quita esos días y alquilar no. Lo más probable es que prefiera **alquilar**.'}
* La cuenta del contable da ${n(X)} € de pérdidas :: ${D(X)}
* El alquiler y la amortización se pagan igual: no cuentan en la decisión :: fij|igual|de todas formas|aunque
* Abrir añade ${n(G)} € al mes :: ${D(G)}
* Alquilar añade ${n(N)} €, y compara las tres opciones :: ${D(N)}&alquil
* El tiempo de la dueña tiene un coste de oportunidad :: oportunidad|tiempo|horas
% Pregúntate qué costes desaparecerían si no abre.`});
}
