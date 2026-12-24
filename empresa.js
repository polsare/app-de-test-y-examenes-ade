// Introducción a la empresa: registra la asignatura. El banco está en em-test.js, em-abi.js, em-ej.js y em-casos.js.
{
const M=[];M[21]='La empresa y el empresario';M[22]='La empresa y su entorno';M[23]='Dirección, organización y personas';M[24]='Producción y logística';M[25]='Marketing';M[26]='Finanzas';M[29]='Chuleta para el 10';
ASIG.push({id:'empresa',nombre:'Introducción a la empresa',unidad:'Módulo',manuales:M,esquemas:[20,21,22,23,24,25,26],graficos:EMPIZ,
 niv:[['1','Nivel 1',[1,2,3]],['2','Nivel 2',[4,5,6]],['g','Global',null]],
 nota:'Resúmenes, esquemas, casos y ejercicios escritos para esta app a partir de los manuales de la asignatura. No los sustituyen ni son material oficial. Muchos ejercicios cambian los números cada vez que salen. El reparto de puntos de cada respuesta es una estimación, no la rúbrica oficial.',
 txt:{num:'seis',pri:'las PEC',man:'Cada módulo tiene un resumen con el vocabulario explicado, un ejemplo que sigues de principio a fin, dibujos y errores típicos.',esq:'frases cortas, tablas, dibujos y árboles de decisión',chu:'Método para cada tipo de caso, todas las fórmulas, cifras, parejas que se confunden y plan de estudio',bus:'umbral, DAFO, fondo de maniobra',fin:'fórmulas y cifras sueltas',cla:'nombres de conceptos, resultados y la palabra que decide cada regla',mem:'las fórmulas y cifras',des:'Preguntas y ejercicios',porTema:[[21],[22],[23],[24],[25],[26]]},
 temas:['la empresa, el empresario y las formas jurídicas','entorno, Porter y responsabilidad social','estrategia, organización, personas y control','procesos, costes, PERT y almacén','investigación, plan de marketing y las 4 P','balance, resultados, ratios, financiación e inversión'],
 examen:{min:90,partes:[{tipo:'test',n:20,pts:.25,pen:.0625,txt:'20 preguntas de test'},{tipo:'caso',n:1,pts:5,entero:true,txt:'1 caso práctico con varias preguntas'}],
  dado:'1 h 30 min: test, en el que los errores restan, y un caso práctico.',supuesto:'Cuántas preguntas tiene el test y cuánto vale cada parte. Este simulacro pone 20 preguntas y un caso, a 5 puntos cada parte. Interpreta el −0,25 como un cuarto de pregunta por cada error.'},
 criterio:'Una respuesta breve no basta: nombra el concepto, explícalo con datos del caso y concluye. En los cálculos, escribe la fórmula, cada paso y una frase que diga qué significa el resultado.',
 banco:BANCO(20,'e',{test:EMTEST,abiertas:EMABI,ejercicios:EMEJ,casos:EMCASOS})});
}
