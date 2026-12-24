// Microeconomía: registra la asignatura. El banco está en mi-test.js, mi-abi.js, mi-ej.js y mi-casos.js.
{
const M=[];M[11]='Introducción a la economía: demanda, oferta y mercado';M[12]='Comportamiento del consumidor';M[13]='La empresa: producción y costes';M[14]='Estructura de mercado';M[19]='Chuleta para el 10';
ASIG.push({id:'micro',nombre:'Microeconomía',unidad:'Módulo',manuales:M,esquemas:[10,11,12,13,14],graficos:MIPIZ,
 nota:'Resúmenes, gráficos y ejercicios escritos para esta app a partir de los manuales de la asignatura. No los sustituyen ni son material oficial. Muchos ejercicios cambian los números cada vez que salen. El reparto de puntos de cada respuesta es una estimación, no la rúbrica oficial.',
 txt:{num:'cuatro',pri:'las PEC',man:'Cada manual tiene un resumen con definiciones, fórmulas, gráficos, ejemplos resueltos y errores típicos.',esq:'frases cortas, tablas, gráficos y árboles de decisión',chu:'Método para cada tipo de ejercicio, todas las fórmulas, gráficos que hay que saber dibujar y plan de estudio',bus:'elasticidad, coste marginal, oligopolio',fin:'fórmulas sueltas',cla:'nombres de conceptos, resultados y la palabra que decide cada regla',mem:'las fórmulas',des:'Preguntas y ejercicios',porTema:[[11],[12],[13],[14]]},
 temas:['demanda, oferta y elasticidad','el consumidor','la empresa y sus costes','monopolio, oligopolio y competencia'],
 examen:{min:60,partes:[{tipo:'test',n:6,pts:.5,pen:0,txt:'6 preguntas de test'},{tipo:'desarrollo',n:2,pts:2,txt:'2 preguntas abiertas'},{tipo:'ejercicio',n:1,pts:3,txt:'1 ejercicio con cálculos'}],
  dado:'Una hora: 30 % test, 40 % preguntas abiertas y 30 % ejercicio.',supuesto:'Cuántas preguntas tiene cada parte y si los errores del test restan. Este simulacro pone 6 test, 2 abiertas y 1 ejercicio, sin restar.'},
 criterio:'Razona siempre. En las abiertas: define, explica el mecanismo y concluye. En los ejercicios, escribe cada fórmula antes de sustituir: un resultado sin desarrollo vale cero en las PEC. En los gráficos, pon nombre a los ejes, a las curvas y a los puntos.',
 banco:BANCO(10,'m',{test:MITEST,abiertas:MIABI,ejercicios:MIEJ,casos:MICASOS})});
}
