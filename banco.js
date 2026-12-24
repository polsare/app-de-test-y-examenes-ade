// Lee los bancos de preguntas escritos en texto (mi-*.js y em-*.js). Lo usan micro.js y empresa.js.
// Bloque de pregunta, separado de los demás por una línea en blanco:
//   ? manual apartado[,apartado] tipo      tipo: t test, d desarrollo, e ejercicio
//   enunciado (una o varias líneas)
//   + opción correcta :: por qué     - opción incorrecta :: por qué no        (solo test)
//   | tabla | (primera fila, cabecera)
//   = respuesta modelo (sigue en las líneas siguientes)     * criterio :: condiciones     % pista
// BANCO(base, letra, {test, abiertas, ejercicios, casos}): «base» es el número del que parten los manuales (10, 20…) y «letra», la inicial de los identificadores.
const BANCO=(base,letra,{test,abiertas,ejercicios,casos})=>{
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
const mete=(pre,bl,extra={})=>{const t=typeof bl==='function'?bl():bl,[,n,s,k]=/^\? (\d+) ([\d,]+) ([tde])/.exec(t.trim()),m=+n,c=letra+pre+m;cu[c]=(cu[c]||0)+1;
  const g=()=>lee(typeof bl==='function'?bl():bl);
  B.push({id:`${c}-${cu[c]}`,tema:m-base,tipo:extra.grupo?'caso':TI[k],man:[m,...s.split(',').map(Number)],fig:c+s,gd:extra.ctx?()=>({...g(),ctx:MATE.txt(extra.ctx)}):g,...(extra.grupo?{grupo:extra.grupo}:{})})};
const par=t=>t.split(/\n\s*\n(?=\? )/).filter(x=>x.trim());
for(const t of test)par(t).forEach(b=>mete('t',b));
for(const t of abiertas)par(t).forEach(b=>mete('a',b));
ejercicios.forEach(f=>mete('e',f));
for(const [g,ctx,t] of casos)par(t).forEach(b=>mete('c',b,{grupo:g,ctx}));
return B};
