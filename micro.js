// Microeconomía: lee el banco escrito en texto (mi-test.js, mi-abi.js, mi-ej.js y mi-casos.js) y registra la asignatura.
// Bloque de pregunta, separado de los demás por una línea en blanco:
//   ? manual apartado[,apartado] tipo      tipo: t test, d desarrollo, e ejercicio
//   enunciado (una o varias líneas)
//   + opción correcta :: por qué     - opción incorrecta :: por qué no        (solo test)
//   | tabla | (primera fila, cabecera)
//   = respuesta modelo (sigue en las líneas siguientes)     * criterio :: condiciones     % pista
{
const TI={t:'test',d:'desarrollo',e:'ejercicio'};
const lee=t=>{const o={q:[],ops:[],exps:[],modelo:[],rub:[],det:[],pistas:[]};let en=o.q;
  for(const l of t.trim().split('\n').slice(1)){const c=l.slice(0,2),r=l.slice(2);
    if(c==='+ '||c==='- '){const [a,b]=r.split(' :: ');c==='+ '?(o.ops.unshift(a),o.exps.unshift('Es la correcta. '+b)):(o.ops.push(a),o.exps.push(b))}
    else if(c==='= '){en=o.modelo;en.push(r)}
    else if(c==='* '){const [a,b]=r.split(' :: ');o.rub.push(a);o.det.push(b||'')}
    else if(c==='% ')o.pistas.push(r);
    else en.push(l)}
  const x=MATE.txt,fi=(l,t)=>'<tr>'+l.slice(1,-1).split('|').map(c=>`<${t}>${c.trim()}</${t}>`).join('')+'</tr>',
    j=a=>x(a.join('\n').trim().replace(/(?:^\|.*\|\n?)+/gm,b=>{const [h,...f]=b.trim().split('\n');return `<div class="tw"><table>${fi(h,'th')}${f.map(l=>fi(l,'td')).join('')}</table></div>`}));
  return o.ops.length?{q:j(o.q),ops:o.ops.map(x),exps:o.exps.map(x)}:{q:j(o.q),modelo:j(o.modelo),rub:o.rub.map(x),det:o.det,pistas:o.pistas.length?o.pistas.map(x):undefined}};
const B=[],cu={};
// Cada bloque es un texto o una función que lo devuelve con números nuevos.
const mete=(pre,bl,extra={})=>{const t=typeof bl==='function'?bl():bl,[,n,s,k]=/^\? (\d+) ([\d,]+) ([tde])/.exec(t.trim()),m=+n,c=pre+m;cu[c]=(cu[c]||0)+1;
  const g=()=>lee(typeof bl==='function'?bl():bl);
  B.push({id:`${c}-${cu[c]}`,tema:m-10,tipo:extra.grupo?'caso':TI[k],man:[m,...s.split(',').map(Number)],fig:c+s,gd:extra.ctx?()=>({...g(),ctx:MATE.txt(extra.ctx)}):g,...(extra.grupo?{grupo:extra.grupo}:{})})};
const par=t=>t.split(/\n\s*\n(?=\? )/).filter(x=>x.trim());
for(const t of MITEST)par(t).forEach(b=>mete('mt',b));
for(const t of MIABI)par(t).forEach(b=>mete('ma',b));
MIEJ.forEach(f=>mete('me',f));
for(const [g,ctx,t] of MICASOS)par(t).forEach(b=>mete('mc',b,{grupo:g,ctx}));

const M=[];M[11]='Introducción a la economía: demanda, oferta y mercado';M[12]='Comportamiento del consumidor';M[13]='La empresa: producción y costes';M[14]='Estructura de mercado';M[19]='Chuleta para el 10';
ASIG.push({id:'micro',nombre:'Microeconomía',unidad:'Módulo',manuales:M,esquemas:[10,11,12,13,14],graficos:MIPIZ,
 nota:'Resúmenes, gráficos y ejercicios escritos para esta app a partir de los manuales de la asignatura. No los sustituyen ni son material oficial. Muchos ejercicios cambian los números cada vez que salen. El reparto de puntos de cada respuesta es una estimación, no la rúbrica oficial.',
 txt:{num:'cuatro',pri:'las PEC',man:'Cada manual tiene un resumen con definiciones, fórmulas, gráficos, ejemplos resueltos y errores típicos.',esq:'frases cortas, tablas, gráficos y árboles de decisión',chu:'Método para cada tipo de ejercicio, todas las fórmulas, gráficos que hay que saber dibujar y plan de estudio',bus:'elasticidad, coste marginal, oligopolio',fin:'fórmulas sueltas',cla:'nombres de conceptos, resultados y la palabra que decide cada regla',mem:'las fórmulas',des:'Preguntas y ejercicios',porTema:[[11],[12],[13],[14]]},
 temas:['demanda, oferta y elasticidad','el consumidor','la empresa y sus costes','monopolio, oligopolio y competencia'],
 examen:{min:60,partes:[{tipo:'test',n:6,pts:.5,pen:0,txt:'6 preguntas de test'},{tipo:'desarrollo',n:2,pts:2,txt:'2 preguntas abiertas'},{tipo:'ejercicio',n:1,pts:3,txt:'1 ejercicio con cálculos'}],
  dado:'Una hora: 30 % test, 40 % preguntas abiertas y 30 % ejercicio.',supuesto:'Cuántas preguntas tiene cada parte y si los errores del test restan. Este simulacro pone 6 test, 2 abiertas y 1 ejercicio, sin restar.'},
 criterio:'Razona siempre. En las abiertas: define, explica el mecanismo y concluye. En los ejercicios, escribe cada fórmula antes de sustituir: un resultado sin desarrollo vale cero en las PEC. En los gráficos, pon nombre a los ejes, a las curvas y a los puntos.',
 banco:B});
}
