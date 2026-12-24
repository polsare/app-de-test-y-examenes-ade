// Ejercicios de Introducción a la empresa. Cada función devuelve un bloque (mismo formato que mi-abi.js) con números nuevos cada vez.
const EMEJ=[];
{
const {r,el,n}=AZAR;
// Además del redondeo a uno o dos decimales, vale el redondeo a la unidad en cantidades grandes y tres o cuatro decimales en las pequeñas.
const D=x=>{const a=Math.abs(x);return AZAR.D(x).replace(/\)$/,(a>=100?'|#'+Math.round(a):`|#${+a.toFixed(3)}|#${+a.toFixed(4)}`)+')')};
const E=(...f)=>EMEJ.push(...f);
const sg=x=>(x>0?'+':'')+n(x),pc=(a,b)=>(b-a)/a*100;
// ---------- Módulo 1 ----------
E(()=>{const [q,F]=el([['Una cadena de panaderías',['Paso de gente','Alquiler','Aparcamiento']],['Un laboratorio de análisis',['Cercanía al hospital','Precio del local','Transporte público']],['Una tienda de instrumentos',['Escuelas de música cerca','Alquiler','Visibilidad']]]),w=el([[50,30,20],[40,35,25],[45,35,20],[50,25,25]]);
let N,S;do{N=[0,1,2].map(()=>[r(4,9),r(3,9),r(3,9)]);S=N.map(v=>v.reduce((a,x,i)=>a+x*w[i]/100,0));}while(new Set(S.map(x=>x.toFixed(2))).size<3||Math.max(...S)-[...S].sort((a,b)=>b-a)[1]>.9||Math.max(...S)-[...S].sort((a,b)=>b-a)[1]<.15);
const L='ABC',g=S.indexOf(Math.max(...S)),k=S.indexOf([...S].sort((a,b)=>b-a)[1]),up=Math.min(10,N[k][0]+1),S2=S[k]+(up-N[k][0])*w[0]/100;
return`? 21 10,11 e
${q} compara tres locales. Ha dado un peso a cada factor y una nota de 0 a 10 a cada local. En «${F[1].toLowerCase()}», una nota alta significa mejores condiciones.
| Factor | Peso | A | B | C |
${F.map((f,i)=>`| ${f} | ${w[i]} % | ${N[0][i]} | ${N[1][i]} | ${N[2][i]} |`).join('\n')}
a) Calcula la puntuación de cada local y elige uno.
b) Una visita nueva sube a ${up} la nota del local ${L[k]} en «${F[0].toLowerCase()}». ¿Cambia la decisión?
c) ¿Qué límite tiene este método?
= **a) Puntuaciones**
Se multiplica cada nota por su peso en tanto por uno y se suma.
${[0,1,2].map(j=>`${L[j]}: ${F.map((_,i)=>`${n(w[i]/100)} · ${N[j][i]}`).join(' + ')} = **${n(S[j])}**`).join('\n')}
Se elige el local **${L[g]}**, con ${n(S[g])} puntos.
**b) Cambio de nota**
La nota sube ${up-N[k][0]} y pesa ${n(w[0]/100)}: ${n(S[k])} + ${n(S2-S[k])} = **${n(S2)}**. ${S2>S[g]+1e-9?`Ahora gana el local **${L[k]}**.`:Math.abs(S2-S[g])<1e-9?'Ahora **empatan**: hay que mirar otro factor.':`Sigue ganando **${L[g]}**.`}
**c) Límite**
Los pesos y las notas son opiniones. Cuando dos locales quedan tan cerca, un pequeño cambio decide. Conviene repetir la cuenta con otros pesos antes de firmar.
* Puntuaciones: A ${n(S[0])}, B ${n(S[1])} y C ${n(S[2])} :: ${S.map(D).join('&')}
* Elige el local ${L[g]} porque suma más :: (local |elij|eleg|elig|gana|mejor)[^.]*${L[g].toLowerCase()}\\b
* Nueva puntuación de ${n(S2)} y comparación con ${n(S[g])} :: ${D(S2)}
* Explica que los pesos o las notas son subjetivos :: subjetiv|opinion|peso|depende|estima
% Pasa los pesos a tanto por uno: ${w[0]} % es ${n(w[0]/100)}.`},
()=>{const vn=el([10,20,50,100]),N=el([1200,2000,3000,4000,6000,8000]),C=Math.max(60000,vn*N),A=C/vn,mn=C*.25,pa=el([.1,.15,.2]),ac=A*pa,div=el([24000,30000,40000,50000]),pg=C*el([.4,.5]);
return`? 21 20 e
Se crea una sociedad anónima con un capital de ${n(C)} €, dividido en ${n(A)} acciones iguales. Los socios han pagado ya ${n(pg)} €. Vera tiene ${n(ac)} acciones.
a) ¿Cuál es el valor nominal de cada acción?
b) ¿Cumple los mínimos legales de capital y de desembolso? ¿Cuánto queda por pagar?
c) Se reparten ${n(div)} € en dividendos. ¿Cuánto cobra Vera y qué porcentaje de votos tiene?
d) La empresa acaba debiendo ${n(C*3)} €. ¿Qué arriesga Vera?
= **a) Valor nominal**
${n(C)} / ${n(A)} = **${n(vn)} €** por acción.
**b) Mínimos**
Capital mínimo: 60.000 €. Tiene ${n(C)} €: cumple. Desembolso mínimo: 25 % de ${n(C)} = ${n(mn)} €. Han pagado ${n(pg)} €: cumple. Quedan **${n(C-pg)} €**, que se deben a la sociedad (dividendos pasivos).
**c) Vera**
Tiene ${n(ac)} / ${n(A)} = **${n(pa*100)} %** de los votos. Cobra ${n(div)} · ${n(pa)} = **${n(div*pa)} €**.
**d) Riesgo**
Responde solo con lo aportado o comprometido: ${n(ac)} · ${n(vn)} = **${n(ac*vn)} €** como máximo, incluida la parte que aún no haya pagado. Su casa y sus ahorros no responden.
* Valor nominal de ${n(vn)} € :: ${D(vn)}
* Mínimo de 60.000 € y desembolso mínimo de ${n(mn)} € (25 %) :: #60000&(${D(mn)}|#25)
* Quedan ${n(C-pg)} € por desembolsar :: ${D(C-pg)}
* Vera: ${n(pa*100)} % de los votos y ${n(div*pa)} € :: ${D(pa*100)}&${D(div*pa)}
* Responsabilidad limitada a lo aportado: ${n(ac*vn)} € :: ${D(ac*vn)}|limitada|solo (con )?lo (que )?(ha )?aporta
% El 25 % se calcula sobre todo el capital.`});
// ---------- Módulo 4 ----------
E(()=>{const [e,u]=el([['Una fábrica de velas','velas'],['Un taller de cerámica','tazas'],['Una encuadernadora','cuadernos'],['Una conservera','botes']]),h=el([1600,1700,1750,1800]),p1=r(4,9),p2=p1+el([-1,1,2]),a=el([2,2.5,4,5,8]),dv=el([-.12,-.06,.05,.1,.15]),H1=p1*h,H2=p2*h,Q1=a*H1,Q2=Math.round(a*(1+dv)*H2),b=Q2/H2,v=pc(a,b),vq=pc(Q1,Q2);
return`? 24 2 e
${e} tuvo ${p1} personas el año pasado e hizo ${n(Q1)} ${u}. Este año tiene ${p2} y ha hecho ${n(Q2)}. Cada persona trabaja ${n(h)} horas al año.
a) Calcula la productividad del trabajo de cada año.
b) Calcula en qué porcentaje ha cambiado.
c) ¿En qué porcentaje ha cambiado la producción? Explica la diferencia y propón una causa.
= **a) Productividad**
Horas del año pasado: ${p1} · ${n(h)} = ${n(H1)}. Horas de este año: ${p2} · ${n(h)} = ${n(H2)}.
$$ "Año pasado" = [${n(Q1)}/${n(H1)}] = ${n(a,4)} ;; "Este año" = [${n(Q2)}/${n(H2)}] = ${n(b,4)}
En ${u} por hora trabajada.
**b) Variación**
$$ [${n(b,4)}-${n(a,4)}/${n(a,4)}]·100=${n(v)} %
La productividad ha **${v>0?'subido':'bajado'}** un ${n(Math.abs(v))} %.
**c) Producción**
$$ [${n(Q2)}-${n(Q1)}/${n(Q1)}]·100=${n(vq)} %
No es lo mismo: la producción también depende de cuántas horas se trabajan, y las horas han cambiado un ${n(pc(H1,H2))} %. ${v>0?'Cada hora rinde más. Puede deberse a mejores máquinas, formación o menos errores.':'Cada hora rinde menos. Puede deberse a personal nuevo sin formar, averías o más piezas defectuosas.'}
* Productividades de ${n(a)} y ${n(b)} ${u} por hora :: ${D(a)}&${D(b)}
* Variación de la productividad: ${n(v)} % :: ${D(v)}
* Variación de la producción: ${n(vq)} % :: ${D(vq)}
* Explica que la producción depende también de las horas o del personal :: hora|persona|plantilla|trabajador
* Propone una causa razonable :: maquin|formac|error|averi|defect|nuev|organiz|motiv|tecnolog|experien
% Primero, las horas totales de cada año. Divide siempre entre el valor antiguo.`},
()=>{const q=el([4000,5000,8000,10000]),p=el([5,6,8,12]),h=el([800,1000,1200]),s=el([15,16,18,20]),m=el([1500,2000,2500]),c=el([3,4,5]),o=r(2,6)*1000,V=q*p,K=h*s+m*c+o,g=V/K,p2=p*1.1,V2=q*1.05*p,K2=K+h*s*.02,g2=V2/K2;
return`? 24 2,3 e
Un taller de jabones hizo ${n(q)} pastillas y las valora a ${n(p)} € cada una. Usó ${n(h)} horas de trabajo a ${s} €, ${n(m)} kg de aceite a ${c} € y ${n(o)} € de máquinas y energía.
a) Calcula la productividad del trabajo.
b) Calcula la productividad global e interprétala.
c) Un curso que cuesta un 2 % del gasto en salarios haría que la producción subiera un 5 % con las mismas horas y materiales. ¿Mejora la productividad global?
= **a) Trabajo**
$$ [${n(q)}/${n(h)}]=${n(q/h)} "pastillas por hora"
**b) Global**
Valor de lo producido: ${n(q)} · ${n(p)} = ${n(V)} €.
Factores: ${n(h)} · ${s} + ${n(m)} · ${c} + ${n(o)} = ${n(h*s)} + ${n(m*c)} + ${n(o)} = ${n(K)} €.
$$ [${n(V)}/${n(K)}]=${n(g)}
Cada euro gastado produce ${n(g)} € de valor. ${g>1?'Al ser mayor que 1, lo producido vale más que los recursos usados.':'Al ser menor que 1, lo producido no cubre los recursos usados.'}
**c) Con el curso**
Valor: ${n(V)} · 1,05 = ${n(V2)} €. Coste: ${n(K)} + ${n(h*s*.02)} = ${n(K2)} €.
$$ [${n(V2)}/${n(K2)}]=${n(g2)}
**Sí, mejora**: el valor sube un 5 % y el coste, solo un ${n(pc(K,K2))} %.
* Productividad del trabajo: ${n(q/h)} pastillas por hora :: ${D(q/h)}
* Coste total de los factores: ${n(K)} € :: ${D(K)}
* Productividad global: ${n(g)} :: ${D(g)}
* La interpreta en euros de valor por euro gastado o frente a 1 :: euro|mayor que 1|menor que 1|por cada
* Con el curso, ${n(g2)}: mejora :: ${D(g2)}&(si|mejora|sube|aumenta|conviene)
% No puedes sumar horas con kilos: pásalo todo a euros.`},
()=>{const [e,u]=el([['Una escuela de vela','cursos'],['Una empresa de rutas en kayak','salidas'],['Un estudio de fotografía','sesiones'],['Un taller de tapicería','sillones']]),v=el([20,30,40,50]),m=el([25,30,40,50,60]),p=v+m,Q=r(20,60)*10,F=m*Q,q1=Q+r(3,9)*10,q2=Q-r(2,8)*10,F2=Math.round(F*1.1),Q2=Math.ceil(F2/m-1e-9),ob=m*r(5,15)*10;
return`? 24 6,8 e
${e} tiene ${n(F)} € de costes fijos al año. Cobra ${p} € por unidad y cada una le cuesta ${v} € de coste variable. El año pasado vendió ${n(q1)} ${u} y este año ${n(q2)}.
a) Calcula el umbral de rentabilidad en unidades y en euros.
b) Calcula el beneficio o la pérdida de cada año.
c) ¿Cuánto tendría que vender para ganar ${n(ob)} €?
d) Si los costes fijos suben un 10 %, ¿cuál es el nuevo umbral?
= **a) Umbral**
Cada unidad deja ${p} − ${v} = ${m} € para pagar los costes fijos.
$$ Q^{*}=[${n(F)}/${p}-${v}]=${n(Q)} ${`"${u}"`} ;; ${n(Q)}·${p}=${n(Q*p)} €
**b) Resultado**
$$ B=${m}·${n(q1)}-${n(F)}=${n(m*q1-F)} € ;; B=${m}·${n(q2)}-${n(F)}=${n(m*q2-F)} €
El año pasado vendió por encima del umbral y ganó. Este año está por debajo y pierde.
**c) Objetivo**
$$ Q=[${n(F)}+${n(ob)}/${m}]=${n((F+ob)/m)} ${`"${u}"`}
**d) Más costes fijos**
$$ [${n(F2)}/${m}]=${n(F2/m)}
${Number.isInteger(F2/m)?`El umbral sube a **${n(Q2)}**.`:`Se redondea hacia arriba: **${n(Q2)}**.`} Hay que vender más para cubrirlos.
${(GR['e-umb']=()=>UMBRAL(F,p,v,u),'@e-umb@')}
* Umbral de ${n(Q)} ${u} y ${n(Q*p)} € :: ${D(Q)}&${D(Q*p)}
* Año pasado: beneficio de ${n(m*q1-F)} € :: ${D(m*q1-F)}
* Este año: pérdida de ${n(F-m*q2)} € :: ${D(m*q2-F)}&(perdida|pierde|negativ|[-−])
* Para ganar ${n(ob)} €: ${n((F+ob)/m)} ${u} :: ${D((F+ob)/m)}
* Nuevo umbral: ${n(Q2)} :: ${D(Q2)}
% El margen de cada unidad es precio menos coste variable.
% El beneficio que quieres ganar se suma a los costes fijos.`},
()=>{const v=el([6,8,10]),p=v+el([6,8,10]),m=p-v,Q=r(6,15)*100,F=m*Q,q=Math.round(Q*1.3/100)*100,up=el([2,3]),cae=el([10,15,20,30]),q2=Math.round(q*(1-cae/100)),B1=m*q-F,B2=(m+up)*q2-F;
return`? 24 6,7,8 e
Una empresa vende ${n(q)} entradas de un museo de ciencias al mes a ${p} €. Cada visitante le cuesta ${v} € y los costes fijos son de ${n(F)} € al mes. Quiere subir el precio a ${p+up} € y cree que perderá el ${cae} % de los visitantes.
a) Calcula el coste total, el coste medio y el beneficio actuales.
b) Calcula el umbral de rentabilidad antes y después de la subida.
c) ¿Le conviene subir el precio? ¿De qué depende la respuesta?
= **a) Ahora**
$$ CT=${n(F)}+${v}·${n(q)}=${n(F+v*q)} € ;; "Coste medio"=[${n(F+v*q)}/${n(q)}]=${n((F+v*q)/q)} € ;; B=${p}·${n(q)}-${n(F+v*q)}=${n(B1)} €
**b) Umbrales**
$$ [${n(F)}/${p}-${v}]=${n(Q)} ;; [${n(F)}/${p+up}-${v}]=${n(F/(m+up))}
Después de la subida hacen falta **${n(Math.ceil(F/(m+up)-1e-9))}** visitantes, menos que antes, porque cada uno deja más margen.
**c) Decisión**
Visitantes nuevos: ${n(q2)}.
$$ B=${m+up}·${n(q2)}-${n(F)}=${n(B2)} €
${B2>B1?`**Sí conviene**: gana ${n(B2-B1)} € más.`:B2<B1?`**No conviene**: gana ${n(B1-B2)} € menos.`:'Le da **igual**: gana lo mismo.'} Todo depende de cuánta gente deje de ir, es decir, de la elasticidad de la demanda. Antes de decidir, convendría probarlo un mes. Un umbral más bajo no significa por sí solo ganar más.
* Coste total de ${n(F+v*q)} €, medio de ${n((F+v*q)/q)} € y beneficio de ${n(B1)} € :: ${D(F+v*q)}&${D((F+v*q)/q)}&${D(B1)}
* Umbral actual: ${n(Q)} :: ${D(Q)}
* Umbral nuevo: ${n(Math.ceil(F/(m+up)-1e-9))} :: ${D(Math.ceil(F/(m+up)-1e-9))}|${D(F/(m+up))}
* Beneficio nuevo de ${n(B2)} € y decisión :: ${D(B2)}
* Depende de cuántos clientes se pierdan (elasticidad) :: elastic|cuant(a|o)s? (gente|visitantes|clientes)|reaccion|demanda
% Calcula el beneficio con el precio nuevo y los visitantes nuevos.`});
// Redes PERT: actividades [letra, qué es, precedencias, nudo inicial, nudo final], ficticias y posición de los nudos.
const RD=[{t:'abrir una academia de baile',a:[['A','Firmar el alquiler','–',1,2],['B','Diseñar la web','–',1,3],['C','Hacer obras en la sala','A',2,4],['D','Hacer fotos del local','A',2,3],['E','Publicar la web','B y D',3,5],['F','Pasar la inspección','C',4,5],['G','Inaugurar','E y F',5,6]],f:[],p:{1:[32,110],2:[118,40],3:[150,184],4:[232,40],5:[290,130],6:[378,130]}},
{t:'organizar una feria de cocina',a:[['A','Reservar el recinto','–',1,2],['B','Elegir a los cocineros','A',2,3],['C','Pedir el permiso sanitario','A',2,4],['D','Cerrar los menús','B',3,5],['E','Montar las cocinas','B y C',4,5],['F','Abrir al público','D y E',5,6]],f:[[3,4]],p:{1:[32,110],2:[112,110],3:[200,36],4:[200,184],5:[292,110],6:[378,110]}},
{t:'grabar un pódcast con público',a:[['A','Confirmar a los invitados','–',1,2],['B','Alquilar el equipo','–',1,3],['C','Vender las entradas','–',1,4],['D','Preparar el guion','A',2,5],['E','Probar el sonido','B',3,5],['F','Colocar los asientos','C',4,6],['G','Ensayar','D y E',5,6],['H','Grabar','F y G',6,7]],f:[],p:{1:[32,110],2:[124,34],3:[124,110],4:[160,192],5:[224,72],6:[300,132],7:[380,132]}}];
// Sortea duraciones hasta que haya un único camino crítico y alguna holgura.
const red=()=>{for(;;){const T=el(RD),act=T.a.map(a=>[a[0],a[3],a[4],r(2,12)]);act[act.length-1][3]=r(1,3);const R=[...act,...T.f.map(([i,j],k)=>['f'+(k+1),i,j,0])],X=RED(R),cr=act.filter(a=>!X.H[a[0]]),li=act.filter(a=>X.H[a[0]]>1);
  let k=1,ok=1;const cam=[];while(k<X.N&&ok){const s=R.filter(a=>a[1]===k&&!X.H[a[0]]);if(s.length!==1)ok=0;else{cam.push(s[0][0]);k=s[0][2]}}
  if(ok&&li.length>1&&li.some(a=>X.H[a[0]]<9))return{T,act,R,X,cam:cam.filter(x=>x[0]!=='f'),li:li.sort((a,b)=>X.H[b[0]]-X.H[a[0]])}}};
const dib=(k,x,o)=>{GR[k]=()=>PERT(x.R,x.T.p,o.sin?'Cada flecha es una actividad con su duración en días. La discontinua, si la hay, es ficticia.':`Camino crítico en trazo grueso: **${x.cam.join('-')}**. Dura ${x.X.dur} días.`,'Red PERT de '+x.T.t,o);return`@${k}@`};
const hol=x=>`| Actividad | Last de llegada | Early de salida | Días | Holgura |\n${x.act.map(([a,i,j,d])=>`| ${a} | ${x.X.L[j]} | ${x.X.E[i]} | ${d} | ${x.X.H[a]} |`).join('\n')}`;
E(()=>{const x=red(),{X,act,cam,T}=x,no=el(x.li),h=X.H[no[0]],re=h+r(1,3),co=el(cam.slice(0,-1)),cc=act.find(a=>a[0]===co);
return`? 24 9,10,11,12 e
Un equipo quiere ${T.t}. Estas son las tareas, lo que hay que terminar antes y los días que tarda cada una:
| Tarea | Qué es | Antes | Días |
${T.a.map((a,i)=>`| ${a[0]} | ${a[1]} | ${a[2]} | ${act[i][3]} |`).join('\n')}
a) Dibuja el grafo y calcula los tiempos early y last.
b) Calcula la holgura de cada actividad, el camino crítico y la duración.
c) La tarea ${no[0]} se retrasa ${re} días. ¿Cuánto se retrasa el proyecto?
d) Solo se puede acortar un día una tarea: ${no[0]} o ${cc[0]}. ¿Cuál eliges?
= **a) Grafo**
${dib('e-red-a',x,{})}
Early: de izquierda a derecha, sumando y quedándote con el **mayor**. Last: de derecha a izquierda, restando y quedándote con el **menor**.
**b) Holguras**
${hol(x)}
Camino crítico: **${cam.join('-')}**, las que tienen holgura cero. El proyecto dura **${X.dur} días**.
**c) Retraso**
${no[0]} tiene ${h} días de holgura. Se retrasa ${re}: el proyecto termina **${re-h} ${re-h===1?'día':'días'}** más tarde, el día ${X.dur+re-h}.
**d) Acortar**
**${cc[0]}**, porque es crítica. Acortar ${no[0]} solo aumentaría su holgura.
* El proyecto dura ${X.dur} días :: ${D(X.dur)}
* Camino crítico ${cam.join('-')} :: ${cam.join('[ ,y→>–-]*').toLowerCase()}
* Holgura de ${no[0]}: ${h} días :: ${D(h)}
* El proyecto se retrasa ${re-h} días (termina el ${X.dur+re-h}) :: ${D(re-h)}|${D(X.dur+re-h)}
* Elige ${cc[0]} porque es crítica :: ${cc[0].toLowerCase()}\\b[^.]*critic|critic[^.]*\\b${cc[0].toLowerCase()}\\b
% Una tarea empieza cuando terminan todas las que tiene antes.
% Holgura = last de llegada − early de salida − duración.`},
()=>{const x=red(),{X,act,cam,T}=x,no=x.li[0],n2=x.li[x.li.length-1],h=X.H[no[0]],h2=X.H[n2[0]],c=act.find(a=>a[0]===cam[0]);
const V=[[`El proyecto dura ${X.dur} días.`,1,`El early del último nudo es ${X.dur}.`],
[`La tarea ${c[0]} se puede retrasar un día sin cambiar el final.`,0,`Es crítica: su holgura es 0. El proyecto terminaría el día ${X.dur+1}.`],
el([[`La tarea ${no[0]} tiene ${h} días de margen.`,1,`Holgura: ${X.L[no[2]]} − ${X.E[no[1]]} − ${no[3]} = ${h}.`],[`La tarea ${no[0]} tiene ${h+no[3]} días de margen.`,0,`Falta restar la duración: ${X.L[no[2]]} − ${X.E[no[1]]} − ${no[3]} = ${h}.`]]),
[`Si ${n2[0]} se retrasa ${h2+2} días, el proyecto termina 2 días más tarde.`,1,`Tiene ${h2} de holgura: absorbe ${h2} y quedan 2.`]];
return`? 24 11,12 e
Esta red muestra cómo ${T.t}. Los días están en cada flecha.
${dib('e-red-b',x,{sin:1})}
Di si cada frase es verdadera o falsa y justifícalo con un número:
a) ${V[0][0]}
b) ${V[1][0]}
c) ${V[2][0]}
d) ${V[3][0]}
= Primero, los tiempos y las holguras:
${hol(x)}
Camino crítico: **${cam.join('-')}**.
${V.map((v,i)=>`**${'abcd'[i]}) ${v[1]?'Verdadera':'Falsa'}.** ${v[2]}`).join('\n')}
* Calcula la duración: ${X.dur} días :: ${D(X.dur)}
* Identifica el camino crítico ${cam.join('-')} :: ${cam.join('[ ,y→>–-]*').toLowerCase()}|critic
* a) Verdadera y b) falsa, con motivo :: verdader&fals
* c) Holgura de ${no[0]}: ${h} días :: ${D(h)}
* d) Holgura de ${n2[0]}: ${h2} días, así que quedan 2 de retraso :: ${D(h2)}
% No contestes a ojo: calcula antes todas las holguras.`});
E(()=>{const [e,u]=el([['Una tienda de bicicletas','cascos'],['Una papelería','mochilas'],['Una óptica','estuches'],['Una ferretería','taladros']]),[k,g,Q]=el([[50,4,300],[40,4,200],[30,3,200],[90,5,300],[60,3,600],[80,10,120],[25,2,300]]),D0=Q*Q*g/(2*k),nn=D0/Q,t=el([4,6,8,12]),ss=el([20,30,40,50]),dd=D0/360,pp=dd*t;
return`? 24 15,16 e
${e} vende ${n(D0)} ${u} al año, a un ritmo constante. Hacer un pedido cuesta ${k} € y guardar una unidad un año, ${g} €. El proveedor tarda ${t} días. El año tiene 360 días.
a) ¿Cuántas unidades debe pedir cada vez?
b) ¿Cuántos pedidos hará al año y cada cuántos días?
c) ¿Con cuántas unidades en el almacén debe hacer el pedido?
d) ¿Cuánto cuesta esta gestión al año?
e) Decide guardar ${ss} unidades de seguridad. ¿Qué cambia?
= **a) Pedido óptimo**
$$ Q^{*}=√(2·${k}·${n(D0)}/${g})=√(${n(Q*Q)})=${n(Q)} ${`"${u}"`}
**b) Número de pedidos**
$$ [${n(D0)}/${n(Q)}]=${n(nn)} "pedidos" ;; [360/${n(nn)}]=${n(360/nn)} "días entre pedidos"
**c) Punto de pedido**
Vende ${n(D0)} / 360 = ${n(dd)} al día. En ${t} días, ${n(pp)}: pide cuando quedan **${n(Math.ceil(pp-1e-9))}**.
**d) Coste**
$$ CT=${k}·${n(nn)}+${g}·[${n(Q)}/2]=${n(k*nn)}+${n(g*Q/2)}=${n(k*nn+g*Q/2)} €
Los dos costes salen iguales: señal de que Q está bien calculado.
**e) Con stock de seguridad**
Q y el número de pedidos **no cambian**. El punto de pedido sube a ${n(Math.ceil(pp-1e-9))} + ${ss} = **${n(Math.ceil(pp-1e-9)+ss)}**. El coste sube ${g} · ${ss} = ${n(g*ss)} €, hasta **${n(k*nn+g*Q/2+g*ss)} €**.
${(GR['e-sie']=()=>SIERRA(Q,ss,Math.round(360/nn*10)/10,t,Math.ceil(pp-1e-9)+ss),'@e-sie@')}
* Pedido óptimo de ${n(Q)} ${u} :: ${D(Q)}
* ${n(nn)} pedidos, uno cada ${n(360/nn)} días :: ${D(nn)}&${D(360/nn)}
* Punto de pedido: ${n(Math.ceil(pp-1e-9))} :: ${D(pp)}|${D(Math.ceil(pp-1e-9))}
* Coste anual de ${n(k*nn+g*Q/2)} € :: ${D(k*nn+g*Q/2)}
* Con seguridad: punto de pedido ${n(Math.ceil(pp-1e-9)+ss)} y coste ${n(k*nn+g*Q/2+g*ss)} €, con el mismo Q :: ${D(k*nn+g*Q/2+g*ss)}&(${D(Math.ceil(pp-1e-9)+ss)}|${D(pp+ss)})
% La Q óptima es la raíz de 2 · k · D / g.`},
()=>{const [k,g,Q]=el([[50,4,300],[40,4,200],[30,3,200],[60,3,600],[80,10,120]]),D0=Q*Q*g/(2*k),Q0=el([2,3])*Q,c0=k*D0/Q0+g*Q0/2,c1=k*D0/Q+g*Q/2,g2=g*4;
return`? 24 14,16 e
Un vivero compra ${n(D0)} macetas al año. Hoy pide ${n(Q0)} cada vez «para no estar siempre llamando». Cada pedido cuesta ${k} € y guardar una maceta un año, ${g} €. No tiene stock de seguridad.
a) ¿Cuánto le cuesta ahora la gestión del almacén?
b) ¿Cuánto ahorraría con el pedido óptimo?
c) Se traslada a una zona más cara y guardar cada maceta cuesta ${g2} €. ¿Cuál es ahora el pedido óptimo? Explica por qué cambia en ese sentido.
= **a) Ahora**
$$ CT=${k}·[${n(D0)}/${n(Q0)}]+${g}·[${n(Q0)}/2]=${n(k*D0/Q0)}+${n(g*Q0/2)}=${n(c0)} €
**b) Óptimo**
$$ Q^{*}=√(2·${k}·${n(D0)}/${g})=${n(Q)} ;; CT=${n(k*D0/Q)}+${n(g*Q/2)}=${n(c1)} €
Ahorra **${n(c0-c1)} €** al año. Ahora hace pocos pedidos, pero guarda demasiado.
**c) Almacén más caro**
$$ Q^{*}=√(2·${k}·${n(D0)}/${g2})=${n(Q/2)}
Baja a la mitad: si guardar es más caro, conviene pedir menos cada vez, más a menudo. El coste se ha multiplicado por 4 y la cantidad se divide solo entre 2, porque hay una raíz.
* Coste actual de ${n(c0)} € :: ${D(c0)}
* Pedido óptimo de ${n(Q)} :: ${D(Q)}
* Ahorro de ${n(c0-c1)} € :: ${D(c0-c1)}
* Nuevo óptimo: ${n(Q/2)} :: ${D(Q/2)}
* Explica que guardar más caro lleva a pedir menos cada vez :: guardar|almacen|menos|mas a menudo|mas pedidos
% Suma siempre dos costes: pedir y guardar. Se guarda de media la mitad del pedido.`});
// ---------- Módulo 5 ----------
E(()=>{const c=el([25,30,35,40]),mv=el([10,12,15]),an=r(2,4),m1=c-mv,V=m1*12*an,cap=el([90,120,150,180]),re=el([10,12,15]),N=el([100,200,300]);
return`? 25 10,12 e
Una plataforma de clases de yoga cobra ${c} € al mes. Atender a cada cliente le cuesta ${mv} € al mes. De media, cada persona sigue ${an} años. Conseguir un cliente nuevo cuesta ${cap} € en anuncios.
a) ¿Cuánto margen deja un cliente durante todo el tiempo que se queda, sin descontar los anuncios?
b) ¿Cuántos meses hacen falta para recuperar lo gastado en captarlo?
c) Una campaña para que se queden ${re} meses más cuesta ${n(m1*4)} € por persona. ¿Conviene?
d) Tiene ${N} clientes nuevos al mes y un objetivo de ${N+50}. ¿Qué tipo de control es comparar esas dos cifras?
= **a) Valor del cliente**
Margen mensual: ${c} − ${mv} = ${m1} €.
$$ ${m1}·12·${an}=${n(V)} €
**b) Recuperación**
$$ [${cap}/${m1}]=${n(cap/m1)} "meses"
${cap/m1<=12*an?'Lo recupera mucho antes de que se vaya.':'No llega a recuperarlo.'}
**c) Fidelizar**
Ganaría ${m1} · ${re} = ${n(m1*re)} € más y costaría ${n(m1*4)} €: quedan **${n(m1*(re-4))} €** por persona. **Conviene.** Conservar a un cliente suele costar menos que conseguir otro.
**d) Control**
De **objetivos generales** (o del plan anual): compara lo conseguido con lo previsto. Faltan 50.
* Margen de todo el tiempo: ${n(V)} € :: ${D(V)}
* Recupera la captación en ${n(cap/m1)} meses :: ${D(cap/m1)}|${D(Math.ceil(cap/m1))}
* La campaña deja ${n(m1*(re-4))} € más: conviene :: ${D(m1*(re-4))}|${D(m1*re)}
* Control de objetivos o del plan anual :: objetivo|plan anual
% Trabaja con el margen, no con lo que cobra.`},
()=>{const f=r(4,9),t=r(3,8)*10,m=el([1,2,3]),mp=el([4,5,6]),pv=el([10,12,15]),a=pv*(1-.3),b=a*(1-.1),cp=mp;
return`? 25 18,19 e
Hay ${f} queserías y ${t} tiendas. Un queso se vende al público a ${pv} €. La tienda se queda el 30 % de ese precio. Si hay un mayorista, este se queda el 10 % de lo que le paga la tienda. Hacer cada queso cuesta ${cp} €.
a) ¿Cuántos tratos comerciales hacen falta sin mayorista y con ${m===1?'un mayorista':m+' mayoristas que trabajan con todos'}?
b) ¿Cuánto recibe la quesería por queso con cada canal: directo, corto y largo?
c) ¿Por qué podría elegir el canal largo si recibe menos?
= **a) Tratos**
Sin mayorista: cada quesería con cada tienda, ${f} · ${t} = **${n(f*t)}**. Con ${m}: cada una trata con el mayorista, ${m===1?'':m+' · '}(${f} + ${t}) = **${n(m*(f+t))}**.
**b) Lo que recibe**
Directo: **${n(pv)} €**. Corto: ${n(pv)} · 0,70 = **${n(a)} €**. Largo: ${n(a)} · 0,90 = **${n(b)} €**.
Quitando los ${cp} € de coste, quedan ${n(pv-cp)}, ${n(a-cp)} y ${n(b-cp)} €.
**c) Por qué el largo**
Llega a muchas más tiendas, hace menos gestiones y comparte el riesgo y el almacén. Vender muchos con poco margen puede dar más que vender pocos con mucho. En el directo, además, la quesería paga la tienda o los envíos: ese margen no es todo beneficio.
* ${n(f*t)} tratos sin mayorista y ${n(m*(f+t))} con mayorista :: ${D(f*t)}&${D(m*(f+t))}
* Recibe ${n(pv)}, ${n(a)} y ${n(b)} € según el canal :: ${D(a)}&${D(b)}
* Explica qué aportan los intermediarios :: mas (tiendas|clientes|ventas|cantidad)|menos (gestion|tratos|contactos)|riesgo|almacen|volumen|llega
% El 10 % del mayorista se calcula sobre lo que paga la tienda.`});
// ---------- Módulo 6 ----------
E(()=>{const k=1000,maq=r(20,60)*k,loc=r(40,90)*k,soft=r(1,5)*k,am=r(5,15)*k,ex=r(8,20)*k,cl=r(6,18)*k,bk=r(2,9)*k,A=maq+loc+soft-am+ex+cl+bk,pr=r(20,45)*k,c1=r(3,8)*k,pv=r(6,15)*k,hp=r(2,5)*k,P=pr+pv+hp,res=r(4,12)*k,N=A-P,cap=Math.floor((N-res)*.8/k)*k,rs=N-cap-res;if(cap<10*k)return EMEJ.bal();
const anc=maq+loc+soft-am,ac=ex+cl+bk,pc1=c1+pv+hp;
return`? 26 5,7,9,12 e
Una empresa de cometas tiene, a 31 de diciembre, estos datos en euros: local ${n(loc)}, máquinas ${n(maq)}, programa de diseño ${n(soft)}, amortización acumulada ${n(am)}, telas y cometas en el almacén ${n(ex)}, facturas pendientes de cobro ${n(cl)}, banco ${n(bk)}, capital ${n(cap)}, reservas ${n(rs)}, préstamo ${n(pr)} (devolverá ${n(c1)} el año que viene), proveedores ${n(pv)} y Hacienda ${n(hp)}.
a) Ordena el balance y calcula el resultado del ejercicio, que falta.
b) Calcula el fondo de maniobra por los dos caminos e interprétalo.
= **a) Balance**
| Activo | € | Neto y pasivo | € |
| **No corriente** | **${n(anc)}** | **Patrimonio neto** | **${n(N)}** |
| Programa | ${n(soft)} | Capital | ${n(cap)} |
| Local | ${n(loc)} | Reservas | ${n(rs)} |
| Máquinas | ${n(maq)} | Resultado | ${n(res)} |
| Amortización acumulada | −${n(am)} | **Pasivo no corriente** | **${n(pr-c1)}** |
| **Corriente** | **${n(ac)}** | Préstamo largo plazo | ${n(pr-c1)} |
| Existencias | ${n(ex)} | **Pasivo corriente** | **${n(pc1)}** |
| Clientes | ${n(cl)} | Préstamo corto plazo | ${n(c1)} |
| Banco | ${n(bk)} | Proveedores | ${n(pv)} |
| | | Hacienda | ${n(hp)} |
| **Total** | **${n(A)}** | **Total** | **${n(A)}** |
Resultado: ${n(A)} − ${n(P)} (deudas) − ${n(cap)} − ${n(rs)} = **${n(res)} €**.
**b) Fondo de maniobra**
$$ ${n(ac)}-${n(pc1)}=${n(ac-pc1)} € ;; ${n(N)}+${n(pr-c1)}-${n(anc)}=${n(ac-pc1)} €
${ac-pc1>0?'**Positivo**: lo que cobrará este año cubre lo que vence este año, y le queda un colchón.':ac===pc1?'**Cero**: llega justo.':'**Negativo**: lo que cobrará este año no cubre lo que vence. Convendría pasar deuda a largo plazo o ampliar capital.'}
* Activo total de ${n(A)} €, con la amortización restando :: ${D(A)}
* Parte el préstamo: ${n(c1)} a corto y ${n(pr-c1)} a largo plazo :: ${D(pr-c1)}
* Resultado de ${n(res)} € :: ${D(res)}
* Fondo de maniobra de ${n(ac-pc1)} € :: ${D(ac-pc1)}
* Lo interpreta :: positiv|negativ|colchon|cubre|liquidez|equilibri|paga|cero|just
% La amortización acumulada resta en el activo.
% El total de las dos columnas tiene que coincidir.`});
EMEJ.bal=EMEJ[EMEJ.length-1];
E(()=>{const k=1000,V=r(80,160)*k,c=Math.round(V*el([.3,.35,.4])/100)*100,s=Math.round(V*el([.28,.32,.36])/100)*100,al=r(6,12)*k,su=r(2,5)*k,ed=el([100,150,200])*k,te=ed*el([.2,.3,.4]),am=(ed-te)*.05,rep=r(6,20)*100,pr=el([20,30,40])*k,i=pr*.05,cob=V-r(5,15)*k,B=V-c-s-al-su-am-rep,C=B-i,T=C>0?C*.25:0,R=C-T;
return`? 26 10,11 e
Una clínica de fisioterapia ha tenido este año: servicios por ${n(V)} €, de los que ha cobrado ${n(cob)} €; material por ${n(c)} €; sueldos y Seguridad Social por ${n(s)} €; alquiler de máquinas por ${n(al)} €; suministros por ${n(su)} €.
Además, pidió un préstamo de ${n(pr)} € el 1 de enero, al 5 % anual, y ha pagado los intereses del año. Su edificio costó ${n(ed)} €, de los que ${n(te)} € son el terreno, y lo amortiza un 5 % al año. En diciembre reparó una puerta por ${n(rep)} € y la pagará en febrero.
a) Calcula la amortización.
b) Prepara la cuenta de pérdidas y ganancias, con un impuesto del 25 % si hay beneficio.
c) Explica qué has hecho con el préstamo, con lo que falta por cobrar y con la reparación.
= **a) Amortización**
El terreno no se amortiza: (${n(ed)} − ${n(te)}) · 0,05 = **${n(am)} €**.
**b) Pérdidas y ganancias**
| Concepto | € |
| Ventas de servicios | ${n(V)} |
| Material | −${n(c)} |
| Sueldos y Seguridad Social | −${n(s)} |
| Alquiler | −${n(al)} |
| Suministros | −${n(su)} |
| Reparación | −${n(rep)} |
| Amortización | −${n(am)} |
| **Resultado de explotación (BAII)** | **${n(B)}** |
| Intereses (5 % de ${n(pr)}) | −${n(i)} |
| **Resultado antes de impuestos** | **${n(C)}** |
| Impuesto, 25 % | ${T?'−'+n(T):'0'} |
| **Resultado del ejercicio** | **${n(R)}** |
${C>0?'':'Con pérdidas no hay impuesto este año.\n'}**c) Tres trampas**
**Préstamo:** no es un ingreso; es una deuda. Solo los intereses son gasto. **Lo pendiente de cobro:** se cuentan los ${n(V)} € vendidos, no los cobrados. Los ${n(V-cob)} € que faltan van al balance, en clientes. **Reparación:** es gasto de este año aunque se pague en febrero (devengo); en el balance aparece como deuda.
* Amortización de ${n(am)} €, sin el terreno :: ${D(am)}
* BAII de ${n(B)} € :: ${D(B)}
* Intereses de ${n(i)} € como único gasto del préstamo :: ${D(i)}
* Resultado del ejercicio de ${n(R)} € :: ${D(R)}
* Explica el devengo: cuenta lo vendido y lo gastado, no lo cobrado o pagado :: devengo|aunque (se pague|no se haya)|no (los |lo )?cobrad|deuda
% Pregunta en cada dato: ¿es un ingreso o gasto de este año?`},
()=>{const k=1000;let bk,ex,cl,pcr,A,P;do{bk=r(2,14)*k;ex=r(5,30)*k;cl=r(5,25)*k;pcr=r(12,40)*k;A=bk+ex+cl+r(30,90)*k;P=pcr+r(5,60)*k}while(P>=A*.92||P<A*.3);
const ac=bk+ex+cl,di=bk/pcr,li=ac/pcr,ga=A/P,en=P/A,ds=x=>x<.1?'baja: apenas tiene dinero disponible':x>.5?'alta: puede tener dinero parado':'dentro de lo recomendable (0,1 a 0,5)',ls=x=>x<1?'por debajo de 1: riesgo de no poder pagar a corto plazo':x>2?'por encima de 2: hay recursos ociosos':'dentro de lo recomendable (1 a 2)',gs=x=>x<1.5?'bajo: queda poco margen frente a las deudas':x>2.5?'alto: muy segura, quizá con poca deuda':'dentro de lo recomendable (1,5 a 2,5)',es=x=>x>.6?'alto: depende demasiado de otros':x<.5?'bajo: tiene poca deuda':'dentro de lo recomendable (0,5 a 0,6)';
return`? 26 12,13 e
Una cadena de lavanderías presenta estos datos: efectivo ${n(bk)} €, existencias ${n(ex)} €, clientes ${n(cl)} €, activo total ${n(A)} €, pasivo corriente ${n(pcr)} € y pasivo total ${n(P)} €.
a) Calcula el fondo de maniobra.
b) Calcula los ratios de disponibilidad, liquidez, garantía y endeudamiento.
c) Explica qué dice cada uno y propón una medida.
= Activo corriente: ${n(bk)} + ${n(ex)} + ${n(cl)} = ${n(ac)} €.
**a) Fondo de maniobra**
$$ ${n(ac)}-${n(pcr)}=${n(ac-pcr)} €
**b) y c) Ratios**
| Ratio | Cálculo | Resultado | Lectura |
| Disponibilidad | ${n(bk)} / ${n(pcr)} | ${n(di)} | ${ds(di)} |
| Liquidez | ${n(ac)} / ${n(pcr)} | ${n(li)} | ${ls(li)} |
| Garantía | ${n(A)} / ${n(P)} | ${n(ga)} | ${gs(ga)} |
| Endeudamiento | ${n(P)} / ${n(A)} | ${n(en)} | ${es(en)} |
**Medida:** ${li<1?'pasar deuda a largo plazo o ampliar capital, porque el problema urgente es pagar este año.':en>.6?'ampliar capital o no repartir beneficios, para depender menos de otros.':li>2?'usar el dinero parado: pagar deuda cara o invertir.':'mantener la situación y vigilar los cobros; podría pedir algo de deuda si tiene una buena inversión.'}
Los márgenes son una guía: hay que compararlos con otros años y con el sector.
* Fondo de maniobra de ${n(ac-pcr)} € :: ${D(ac-pcr)}
* Disponibilidad ${n(di)} y liquidez ${n(li)} :: ${D(di)}&${D(li)}
* Garantía ${n(ga)} y endeudamiento ${n(en)} :: ${D(ga)}&${D(en)}
* Interpreta la liquidez con sus límites (1 y 2) :: liquid
* Interpreta el endeudamiento con sus límites (0,5 y 0,6) :: endeud
* Propone una medida coherente :: capital|largo plazo|refinanc|invert|cobr|pagar deuda|reserva|vender|mantener
% El activo corriente suma efectivo, existencias y clientes.`},
()=>{const k=1000,f=()=>{const A=r(20,50)*10*k,N=Math.round(A*el([.35,.4,.5,.6])/k)*k,B=Math.round(A*el([.06,.08,.1,.12,.15])/100)*100,i=Math.round((A-N)*el([.03,.04,.05])/100)*100;return{A,N,B,i,R:(B-i)*.75}};let a,b;do{a=f();b=f();b.A=Math.round(a.A*1.1/k)*k;b.N=Math.round(a.N*1.02/k)*k;b.B=Math.round(a.B*el([.85,1.05,1.25])/100)*100;b.i=Math.round(a.i*el([1.1,1.6])/100)*100;b.R=(b.B-b.i)*.75}while(a.R<=0||b.R<=0);
const g=x=>[x.B/x.A*100,x.R/x.N*100],[e1,f1]=g(a),[e2,f2]=g(b);
return`? 26 14 e
Una empresa de autobuses eléctricos presenta estos datos de dos años, en euros:
| | Año 1 | Año 2 |
| Activo total | ${n(a.A)} | ${n(b.A)} |
| Patrimonio neto | ${n(a.N)} | ${n(b.N)} |
| BAII | ${n(a.B)} | ${n(b.B)} |
| Intereses | ${n(a.i)} | ${n(b.i)} |
El impuesto es del 25 %.
a) Calcula el beneficio neto de cada año.
b) Calcula la rentabilidad económica y la financiera.
c) Explica qué ha pasado.
= **a) Beneficio neto**
$$ (${n(a.B)}-${n(a.i)})·0,75=${n(a.R)} € ;; (${n(b.B)}-${n(b.i)})·0,75=${n(b.R)} €
**b) Rentabilidades**
| | Año 1 | Año 2 |
| Económica: BAII / activo | ${n(e1)} % | ${n(e2)} % |
| Financiera: beneficio neto / patrimonio neto | ${n(f1)} % | ${n(f2)} % |
**c) Lectura**
La económica ha ${e2>e1+.005?'subido: cada euro invertido rinde más':e2<e1-.005?'bajado: el activo ha crecido más que el resultado de explotación':'quedado igual'}. La financiera ha ${f2>f1?'subido: las dueñas ganan más por cada euro suyo':'bajado: las dueñas ganan menos por cada euro suyo'}.
Los intereses han crecido un ${n(pc(a.i,b.i))} %. ${pc(a.i,b.i)>30?'Pesan mucho más: afectan a la financiera, pero no a la económica.':'Pesan algo más: afectan a la financiera, pero no a la económica.'}
* Beneficios netos de ${n(a.R)} € y ${n(b.R)} € :: ${D(a.R)}&${D(b.R)}
* Rentabilidad económica: ${n(e1)} % y ${n(e2)} % :: ${D(e1)}&${D(e2)}
* Rentabilidad financiera: ${n(f1)} % y ${n(f2)} % :: ${D(f1)}&${D(f2)}
* Explica qué mide cada una o por qué cambian :: activo|propietari|duen|soci|interes|invertid
% La económica usa el BAII; la financiera, el beneficio neto.`},
()=>{const [m,ro]=el([[4,3],[5,2.5],[8,1.5],[10,1.2],[6,2]]),A=r(10,30)*10000,V=A*ro,B=V*m/100,ap=el([1.6,2,2.5]),N=A/ap,mn=el([.5,.6]),R=B*mn,f=R/N*100,m2=el([1,2]);
return`? 26 14,15 e
Una tienda de muebles vende ${n(V)} € al año. Su activo es de ${n(A)} €, su patrimonio neto, de ${n(N)} €, su BAII, de ${n(B)} €, y su beneficio neto, de ${n(R)} €.
a) Descompón la rentabilidad económica en margen y rotación.
b) Descompón la financiera con el modelo DuPont.
c) ¿Qué pasa con la económica si el margen sube ${m2===1?'un punto':'dos puntos'}? Propón otra manera de mejorarla sin subir precios.
= **a) Económica**
$$ [${n(B)}/${n(V)}]=${n(m)} % ;; [${n(V)}/${n(A)}]=${n(ro)} ;; ${n(m)} %·${n(ro)}=${n(m*ro)} %
Gana ${n(m)} céntimos de cada euro vendido y vende ${n(ro)} veces el valor de su activo.
**b) Financiera**
$$ "Margen neto"=[${n(R)}/${n(V)}]=${n(R/V*100)} % ;; "Apalancamiento"=[${n(A)}/${n(N)}]=${n(ap)}
$$ ${n(R/V*100)} %·${n(ro)}·${n(ap)}=${n(f)} %
Comprobación: ${n(R)} / ${n(N)} = ${n(f)} %.
**c) Mejorar**
Con un margen del ${n(m+m2)} %: ${n(m+m2)} · ${n(ro)} = **${n((m+m2)*ro)} %**. Sin subir precios puede bajar costes, que también mejora el margen, o aumentar la **rotación**: vender lo mismo con menos muebles parados.
* Margen de ${n(m)} % y rotación de ${n(ro)} :: ${D(m)}&${D(ro)}
* Rentabilidad económica de ${n(m*ro)} % :: ${D(m*ro)}
* Apalancamiento de ${n(ap)} y rentabilidad financiera de ${n(f)} % :: ${D(ap)}&${D(f)}
* Nueva económica de ${n((m+m2)*ro)} % :: ${D((m+m2)*ro)}
* Propone aumentar la rotación o bajar costes :: rotacion|coste|vender mas|menos (activo|stock|existencias)
% Margen: beneficio entre ventas. Rotación: ventas entre activo.`},
()=>{const C=el([50,60,80,100,200])*1000,tp=C*.2,B=el([20,30,40,60])*1000,ya=el([.05,.12,.18,.2])*C,fa=tp-ya,d=Math.min(B*.1,fa),vo=B*el([.3,.4,.5]),dv=B-d-vo,ac=C/10,s=el([200,500,800]);
return`? 26 16,17 e
Una sociedad tiene ${n(C)} € de capital, dividido en acciones de 10 €, y ${n(ya)} € de reserva legal. Este año gana ${n(B)} € después de impuestos. La junta decide llevar ${n(vo)} € a reservas voluntarias y repartir el resto.
a) ¿Cuánto debe llevar a la reserva legal?
b) ¿Cuánto se reparte en total y por acción? ¿Cuánto cobra quien tiene ${s} acciones?
c) ¿Qué tipo de financiación son estas reservas? Da una ventaja y un inconveniente.
= **a) Reserva legal**
Regla: el 10 % del beneficio hasta que la reserva llegue al 20 % del capital.
10 % de ${n(B)} = ${n(B*.1)} €. Tope: 20 % de ${n(C)} = ${n(tp)} €. Faltan ${n(fa)} €.
${fa<=0?'Ya ha llegado al tope: **0 €**.':`Se dota **${n(d)} €**${fa<B*.1?', lo que falta para el tope':''}.`}
**b) Dividendos**
$$ ${n(B)}-${n(d)}-${n(vo)}=${n(dv)} €
Hay ${n(C)} / 10 = ${n(ac)} acciones: ${n(dv/ac)} € por acción. Con ${s}: **${n(dv/ac*s)} €**.
**c) Tipo**
Autofinanciación de **enriquecimiento**: propia e interna. Ventaja: independencia y sin intereses. Inconveniente: los socios cobran menos ahora y ese dinero tiene un coste de oportunidad.
* Tope de ${n(tp)} € y dotación de ${n(d)} € :: ${D(d)}
* Dividendo total de ${n(dv)} € :: ${D(dv)}
* ${n(dv/ac)} € por acción y ${n(dv/ac*s)} € para quien tiene ${s} :: ${D(dv/ac*s)}
* Financiación propia e interna, o autofinanciación de enriquecimiento :: autofinanc|enriquec|propia e interna|interna
* Una ventaja y un inconveniente :: (interes|independ)&(dividend|menos|oportunidad|cobran)
% Compara dos cifras: el 10 % del beneficio y lo que falta para el tope.`},
()=>{const h=el([10,12,20]),oc=[.6,.7,.8],p=el([400,450,500]),pa=el([24,30,36])*1000,A=el([40,50,60])*1000,fz=el([2,3])*1000,k=el([.05,.06,.08]),co=oc.map(o=>Math.round(h*o)*p*12),pg=[0,1,2].map(i=>pa*1.02**i),Q=co.map((c,i)=>c-pg[i]+(i===2?fz:0)),I=A+fz,va=Q.map((q,i)=>q/(1+k)**(i+1)),V=va.reduce((a,b)=>a+b,0)-I;
return`? 26 22,25 e
Una empresa quiere abrir una residencia para mascotas con ${h} plazas. Hoy pagaría ${n(A)} € de obras y una fianza de ${n(fz)} €, que recuperará al final del tercer año. Cobrará ${p} € al mes por plaza ocupada. Prevé ocupar ${oc.map(o=>Math.round(h*o)).join(', ').replace(/, (\d+)$/,' y $1')} plazas en los años 1, 2 y 3. Los pagos serán de ${n(pa)} € el primer año y subirán un 2 % cada año. El coste del dinero es del ${n(k*100)} %.
a) Calcula los flujos de caja.
b) Calcula el VAN y decide.
c) ¿Qué dato te parece más arriesgado y qué comprobarías?
= **a) Flujos**
| | Hoy | Año 1 | Año 2 | Año 3 |
| Cobros | 0 | ${co.map(x=>n(x)).join(' | ')} |
| Pagos | −${n(I)} | ${pg.map(x=>'−'+n(x)).join(' | ')} |
| Fianza recuperada | 0 | 0 | 0 | ${n(fz)} |
| **Flujo** | **−${n(I)}** | ${Q.map(x=>`**${n(x)}**`).join(' | ')} |
Cobros del año 1: ${Math.round(h*oc[0])} · ${p} · 12 = ${n(co[0])} €. Pagos del año 2: ${n(pa)} · 1,02 = ${n(pg[1])} €.
**b) VAN**
$$ ${Q.map((q,i)=>`[${n(q)}/${n(1+k)}${i?'^'+(i+1):''}]=${n(va[i])}`).join(' ;; ')}
Suma: ${n(V+I)} €. Menos ${n(I)} = **${n(V)} €**. ${V>0?'Positivo: **se acepta**, porque crea valor.':'Negativo: **no se acepta** en estas condiciones.'}
**c) Riesgo**
La **ocupación**: es una previsión y todos los cobros dependen de ella. Comprobaría la demanda en la zona y repetiría la cuenta con una plaza menos cada año.
* Cobros por ocupación: ${co.map(x=>n(x)).join(', ')} € :: ${co.map(D).join('&')}
* Pagos que suben un 2 %: ${n(pg[1])} y ${n(pg[2])} € :: ${D(pg[1])}&${D(pg[2])}
* Suma la fianza al último flujo: ${n(Q[2])} € :: ${D(Q[2])}
* VAN de ${n(V)} € :: ${D(V)}|#${Math.floor(Math.abs(V))}|#${Math.ceil(Math.abs(V))}
* Decide según el signo del VAN :: ${V>0?'acept|invert|conviene|positiv|si\\b':'no (se )?(acept|inv|conv|hac)|rechaz|negativ'}
* Señala un riesgo y cómo comprobarlo :: ocupac|demanda|previs|plaza|precio|cliente
% Cobros = plazas ocupadas × precio × 12.
% La fianza sale hoy y vuelve en el último año.`},
()=>{const t=el([.05,.1,.2,.25]),x=1+t,A=el([10000,20000,40000]),a=el([.5,.6,.7]),q1=Math.round(A*a*x),q2=Math.round((A-A*a)*x*x),k=el([.04,.08,.12,.15].filter(z=>Math.abs(z-t)>.005)),dis=q1*q1+4*A*q2,s=Math.sqrt(dis),v=-A+q1/(1+k)+q2/(1+k)**2;
return`? 26 25,26 e
Un proyecto cuesta ${n(A)} € y devuelve ${n(q1)} € el primer año y ${n(q2)} € el segundo.
a) Calcula la TIR.
b) El dinero cuesta un ${n(k*100)} %. ¿Se hace? Compruébalo con el VAN.
c) Explica con palabras qué significa esa TIR.
= **a) TIR**
Se busca el interés que hace que el VAN sea cero. Llamamos x a (1 + r).
$$ -${n(A)}+[${n(q1)}/x]+[${n(q2)}/x^2]=0 ;; ${n(A)}x^2-${n(q1)}x-${n(q2)}=0
$$ x=[${n(q1)}+√(${n(dis)})/${n(2*A)}]=[${n(q1)}+${n(s)}/${n(2*A)}]=${n(x,3)}
r = ${n(x,3)} − 1 = ${n(t,3)}: **TIR del ${n(t*100)} %**. La otra solución es negativa y se descarta.
**b) Decisión**
${n(t*100)} % es ${t>k?'mayor':'menor'} que ${n(k*100)} %: ${t>k?'**se hace**':'**no se hace**'}.
$$ VAN=-${n(A)}+[${n(q1)}/${n(1+k)}]+[${n(q2)}/${n(1+k)}^2]=${n(v)} €
Sale ${v>0?'positivo':'negativo'}: los dos criterios coinciden.
**c) Significado**
El proyecto rinde cada año un ${n(t*100)} % sobre el dinero que sigue invertido. Es el interés más alto que se podría pagar por ese dinero sin perder.
* Plantea el VAN igual a cero :: (= ?0|igual a (cero|0)|cero)
* TIR del ${n(t*100)} % :: ${D(t*100)}|${D(t)}
* Decide comparando con el ${n(k*100)} % :: ${t>k?'mayor|se hace|acept|supera|invert|si\\b':'menor|no (se )?(hace|acept|inv|conv)|rechaz'}
* VAN de ${n(v)} € :: ${D(v)}
* Explica qué significa la TIR :: rinde|rentabilidad|interes|rendimiento
% Multiplica todo por x² para quitar los denominadores.`},
()=>{const A=el([12000,15000,18000]),a=[A*.5,A*.5,A*.1,A*.05],b=[A*.25,A*.35,A*.5,A*.5],k=el([.05,.08,.1]),pb=f=>{let s=0;for(let i=0;i<f.length;i++){if(s+f[i]>=A-1e-9)return i+(A-s)/f[i];s+=f[i]}},v=f=>-A+f.reduce((z,q,i)=>z+q/(1+k)**(i+1),0),P=pb(b),me=(P-Math.floor(P))*12,va=v(a),vb=v(b);
return`? 26 23,25 e
Una empresa puede hacer solo uno de estos proyectos. Los dos cuestan ${n(A)} €. El dinero cuesta un ${n(k*100)} %.
| | Año 1 | Año 2 | Año 3 | Año 4 |
| Proyecto Rayo | ${a.map(x=>n(x)).join(' | ')} |
| Proyecto Roble | ${b.map(x=>n(x)).join(' | ')} |
a) Calcula el payback de cada uno. ¿Cuál elegirías con ese criterio?
b) Calcula el VAN de cada uno. ¿Cuál elegirías ahora?
c) Explica por qué los dos criterios no coinciden.
= **a) Payback**
Rayo: ${n(a[0])} + ${n(a[1])} = ${n(A)}. Recupera en **2 años**.
Roble: tras dos años lleva ${n(b[0]+b[1])} €. Faltan ${n(A-b[0]-b[1])} € y el tercero trae ${n(b[2])}: ${n(A-b[0]-b[1])} / ${n(b[2])} · 12 = ${n(me)} meses. **2 años y ${n(me)} meses**.
Con el payback gana **Rayo**.
**b) VAN**
$$ "Rayo: "-${n(A)}+${a.map((q,i)=>`[${n(q)}/${n(1+k)}${i?'^'+(i+1):''}]`).join('+')}=${n(va)} €
$$ "Roble: "-${n(A)}+${b.map((q,i)=>`[${n(q)}/${n(1+k)}${i?'^'+(i+1):''}]`).join('+')}=${n(vb)} €
Con el VAN gana **Roble**.
**c) Por qué**
El payback solo mira la rapidez. No cuenta lo que Roble gana después de recuperar la inversión ni que el dinero pierde valor. Si la empresa no tiene problemas de liquidez, mejor Roble.
* Payback de Rayo: 2 años :: #2
* Payback de Roble: 2 años y ${n(me)} meses :: ${D(me)}|${D(P)}
* VAN de Rayo: ${n(va)} € :: ${D(va)}
* VAN de Roble: ${n(vb)} €, el mayor :: ${D(vb)}&roble
* Explica que el payback ignora los flujos posteriores o el valor del dinero :: despues|posterior|valor del dinero|tiempo|rapid
% Payback: ve sumando los flujos hasta llegar a la inversión.`},
()=>{const C=el([2000,5000,8000,10000]),i=el([.03,.04,.05]),t=r(2,4),F=C*(1+i)**t,X=el([3000,6000,9000]),j=el([.04,.06]),u=r(2,3),V=X/(1+j)**u,of=Math.round(V*el([.95,1.04])/10)*10;
return`? 26 24 e
a) Una empresa guarda ${n(C)} € al ${n(i*100)} % de interés compuesto durante ${t} años. ¿Cuánto tendrá?
b) Un cliente le pagará ${n(X)} € dentro de ${u} años. Si el dinero rinde un ${n(j*100)} %, ¿cuánto vale hoy ese cobro?
c) El mismo cliente ofrece pagar ${n(of)} € hoy mismo. ¿Le conviene aceptar?
= **a) Capitalizar**
$$ ${n(C)}·${n(1+i)}^${t}=${n(F)} €
**b) Actualizar**
$$ [${n(X)}/${n(1+j)}^${u}]=${n(V)} €
**c) Comparar**
Solo se comparan cantidades del **mismo momento**. Hoy, ${n(X)} € futuros valen ${n(V)} €. La oferta es de ${n(of)} €: ${of>V?'**conviene aceptar**, porque es más.':'**no conviene**, porque es menos, salvo que necesite el dinero o dude de que el cliente pague.'}
* ${n(F)} € dentro de ${t} años :: ${D(F)}
* Valor actual de ${n(V)} € :: ${D(V)}
* ${of>V?'Acepta':'No acepta'} al comparar las dos cifras de hoy :: ${of>V?'acept|conviene|si\\b|mayor|mas':'no |menos|rechaz|menor'}
% Al futuro se multiplica; al presente se divide.`},
()=>{const k=1000,A=r(20,40)*10*k,en=el([.45,.5,.55,.66]),P=Math.round(A*en/k)*k,N=A-P,I=el([40,60,80,100])*k,e0=P/A,e1=(P+I)/(A+I),e2=P/(A+I),m=I/2,e3=(P+m)/(A+I),i=.05;
return`? 26 13,16,20 e
Una empresa de ascensores tiene un activo de ${n(A)} € y deudas de ${n(P)} €. Quiere una nave de ${n(I)} €. Duda entre: 1) un préstamo a 12 años al 5 %; 2) ampliar capital; 3) mitad y mitad.
a) Calcula el endeudamiento actual y el que tendría con cada opción.
b) ¿Cuántos intereses pagaría el primer año con las opciones 1 y 3?
c) Recomienda una y justifícala.
= **a) Endeudamiento**
$$ "Ahora"=[${n(P)}/${n(A)}]=${n(e0)}
En las tres opciones el activo sube a ${n(A+I)} €.
| Opción | Deudas | Endeudamiento |
| 1. Préstamo | ${n(P+I)} | ${n(e1)} |
| 2. Capital | ${n(P)} | ${n(e2)} |
| 3. Mitad y mitad | ${n(P+m)} | ${n(e3)} |
**b) Intereses**
Opción 1: ${n(I)} · 0,05 = **${n(I*i)} €**. Opción 3: ${n(m)} · 0,05 = **${n(m*i)} €**.
**c) Recomendación**
${e1<=.6?`Con el préstamo quedaría en ${n(e1)}, sin pasar de 0,6. Es **posible** y mantiene el control de los socios actuales. La opción 3 es más cómoda si los ingresos son inseguros.`:e3<=.6?`El préstamo entero lo llevaría a ${n(e1)}, por encima de 0,6. La **mitad y mitad** lo deja en ${n(e3)}: aceptable y con menos socios nuevos que la opción 2.`:`Ya está muy endeudada. Con más deuda pasaría de 0,6 (${n(e1)} o ${n(e3)}). Lo más prudente es **ampliar capital**: ${n(e2)}.`}
En todo caso, el plazo debe ser largo, porque la nave durará muchos años. Ampliar capital no paga intereses, pero reparte el poder y los beneficios con más socios.
* Endeudamiento actual de ${n(e0)} :: ${D(e0)}
* Con préstamo ${n(e1)}, con capital ${n(e2)} y a medias ${n(e3)} :: ${D(e1)}&${D(e2)}&${D(e3)}
* Intereses de ${n(I*i)} € y ${n(m*i)} € :: ${D(I*i)}&${D(m*i)}
* Recomienda con el límite de 0,6 o con el riesgo :: 0\\.6|limite|muy endeud|endeudamiento|riesgo|prudent
* Habla del plazo o del reparto de poder con socios nuevos :: largo plazo|socio|control|dividend|independ
% La nave aumenta el activo en las tres opciones; las deudas, solo si hay préstamo.`});
}
