// Fundamentos de matemáticas: registra la asignatura. Las preguntas están en ma-test1.js a ma-test4.js y los 30 conceptos del examen, en ma-con.js.
{
const M=[];M[31]='Método y cuentas básicas';M[32]='Matrices y sistemas';M[33]='Vectores, aplicaciones y valores propios';M[34]='Funciones, límites y continuidad';M[35]='Derivadas e integrales';M[36]='Optimización';M[39]='Chuleta para el examen';
const cu={},CO=Object.fromEntries(MACON.map(c=>[c[0],c])),x=MATE.txt;
const banco=MT.map(({con,man,gen})=>{const k=(con||'0').replace('.','');cu[k]=(cu[k]||0)+1;
  const id=`x${k}-${cu[k]}`;return{id,tema:man[0]-30,tipo:'test',con,man,gd:()=>{const p=mtr(gen),c=CO[con];
    return{q:x(p.q),ops:p.o.map(o=>x(String(o[0]))),exps:p.o.map((o,i)=>x(i?o[2]:'Es la correcta. '+p.d)),exp:x(`<b>Mirando las opciones.</b> ${p.v}\n\n<b>Haciendo la cuenta.</b> ${p.d}${p.f?'\n\n'+p.f:''}`),pistas:(MAPIS[id]||MAPIS[man[0]+'/'+man[1]]||(c?c.slice(3):MABAS)).map(x)}}}});
ASIG.push({id:'mates',nombre:'Fundamentos de matemáticas',unidad:'Tema',manuales:M,esquemas:[30,31,32,33,34,35,36],lab:LABO,
 niv:[['1','Nivel 1',[1,2,3]],['2','Nivel 2',[4,5,6]],['g','Global',null]],
 nota:'Resúmenes, esquemas y preguntas escritos para esta app a partir de los manuales de la asignatura. No los sustituyen ni son material oficial. Casi todas las preguntas cambian los números cada vez que salen.',
 txt:{num:'seis',pri:'las PEC y el cuaderno de preparación de la asignatura',man:'Cada resumen explica el tema con palabras normales y da siempre dos caminos: mirar las opciones y hacer la cuenta. Si las matemáticas se te resisten, empieza por el 1.',esq:'frases cortas, fórmulas, dibujos y árboles de decisión',chu:'Método de test, un mapa de los 30 conceptos, fórmulas y plan de estudio',bus:'inversa, dominio, tangente',fin:'fórmulas sueltas',cla:'nombres, resultados y la palabra que decide cada regla',mem:'las fórmulas',des:'Ejercicios',porTema:[[31],[32],[33],[34],[35],[36]],pis:['Qué te piden','Qué mirar en las opciones']},
 temas:['método de test, fracciones, potencias, ecuaciones y signos','matrices, determinantes, inversa, rango y sistemas','bases, coordenadas, aplicaciones y valores propios','dominio, composición, rectas, parábolas, límites y continuidad','derivadas, tangente, Taylor, elasticidad, integrales y áreas','crecimiento, extremos, concavidad y problemas de empresa'],
 examen:{min:150,partes:[{tipo:'test',n:30,pts:1,pen:.5,con:MACON.map(c=>c[0]),txt:'30 preguntas de test'}],
  dado:'30 preguntas tipo test con 3 opciones, en 2 h 30 min. Cada acierto suma 1 punto y cada fallo resta 0,5. Puedes usar calculadora científica (la tuya o la de Canvas), hasta 5 hojas en blanco y bolígrafos. No se permiten apuntes.',supuesto:'Que salga una pregunta de cada uno de los 30 conceptos de la lista oficial. El aviso solo dice que las preguntas están relacionadas con las de las PEC, aunque no son exactamente iguales.'},
 criterio:'Tienes 5 minutos por pregunta. Si has descartado una opción, contesta: de media ganas. Si no has podido descartar ninguna, da igual contestar o dejarla en blanco. Antes de calcular, mira si puedes comprobar las opciones una por una. Deja las largas para la segunda vuelta.',
 banco});
}
