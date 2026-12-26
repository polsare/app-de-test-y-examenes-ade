// Marcas: **clave** se ve en negrita y se tapa con «Ocultar claves»; __énfasis__ solo va en negrita.
// Convierte los resúmenes (man y mi-man) y las explicaciones completas (fon y mi-fon) en apartados listos para mostrar.
const MANUAL=(()=>{
  const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'), inl=t=>MATE.en(esc(t.trim())).replace(/(\d) (?=[%€])/g,'$1\u00a0').replace(/\*\*(.+?)\*\*/g,'<b class="k">$1</b>').replace(/__(.+?)__/g,'<b>$1</b>');
  const llano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const may=t=>t.replace(/^[*_]*./,x=>x.toUpperCase()),CAJA={'!':['cui','Cuidado'],'>':['eje','Ejemplo'],'+':['exa','En el examen'],'~':['mne','Para recordarlo']};
  const cuerpo=L=>{let h='',i=0;const lista=(re,tag)=>{const x=[],k=tag==='ol'?parseInt(L[i]):1;while(i<L.length&&re.test(L[i]))x.push(`<li>${inl(L[i++].replace(re,''))}</li>`);h+=`<${tag}${k>1?` start="${k}"`:''}>${x.join('')}</${tag}>`};
    while(i<L.length){const l=L[i],c=l[0];
      if(!l.trim()){i++;continue}
      if(l.startsWith('### ')){h+=`<h4>${inl(l.slice(4))}</h4>`;i++}
      else if(l.startsWith('= ')){const p=l.indexOf(': ');h+=`<p class="def"><dfn>${inl(l.slice(2,p))}.</dfn> <span>${inl(may(l.slice(p+2)))}</span></p>`;i++}
      else if(l.startsWith('- '))lista(/^- /,'ul');
      // «$$ a = b ;; b = c» es un bloque de fórmulas y «@ nombre», una figura de las que hay en GR.
      else if(l.startsWith('$$ ')){h+=MATE.bloque(l.slice(3));i++}
      else if(l.startsWith('@ ')){h+=GR[l.slice(2).trim()]();i++}
      // Marcas de los esquemas: filas «término: explicación», árboles de decisión y líneas de tiempo.
      else if(l.startsWith(': ')){h+='<dl class="fil">';for(;i<L.length&&L[i].startsWith(': ');i++){const p=L[i].indexOf(': ',2);h+=`<div>${p<0?'':`<dt>${inl(L[i].slice(2,p))}</dt>`}<dd>${inl(may(L[i].slice(p<0?2:p+2)))}</dd></div>`}h+='</dl>'}
      else if(l.startsWith('¿ ')){const q=l.slice(2);h+=`<div class="arb"><p>${/\?/.test(q)&&!/¿/.test(q)?'¿':''}${inl(q)}</p><ul>`;for(i++;i<L.length&&L[i].startsWith('→ ');i++){const p=L[i].indexOf(': ');h+=`<li><b>${inl(L[i].slice(2,p))}</b><span>${inl(may(L[i].slice(p+2)))}</span></li>`}h+='</ul></div>'}
      else if(l.startsWith('% ')){h+=`<ol class="lin">${l.slice(2).split('|').map(x=>{const p=x.indexOf(': ');return p<0?`<li><b>${inl(may(x.trim()))}</b></li>`:`<li><b>${inl(x.slice(0,p))}</b><span>${inl(may(x.slice(p+2).trim()))}</span></li>`}).join('')}</ol>`;i++}
      else if(/^\d+\. /.test(l))lista(/^\d+\. /,'ol');
      else if(c==='|'){const f=[];while(i<L.length&&L[i][0]==='|')f.push(L[i++].trim().slice(1,-1).split('|').map(inl));
        const [t,...r]=f;h+=`<div class="tw" tabindex="0"><table class="c${t.length}"><thead><tr>${t.map(x=>x?`<th scope="col">${x}</th>`:'<td></td>').join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map((y,j)=>j?`<td>${y}</td>`:`<th scope="row">${y}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`}
      else if(CAJA[c]&&l[1]===' '){h+=`<p class="av ${CAJA[c][0]}"><strong>${CAJA[c][1]}.</strong> ${inl(l.slice(2))}`;i++;if(c==='>')for(let op=0;L[i]?.startsWith('> ');i++){const [,a,b]=/^> ([abc]\) )?(.*)/.exec(L[i]);h+=a?`<span class="oab"><b>${a.trim()}</b> ${inl(b)}</span>`:(op?'':'<br>')+inl(b);op=!!a}h+='</p>'}
      else if(l.startsWith('? ')){const [q,r]=l.slice(2).split('::');h+=`<div class="rep"><p><strong>Compruébalo.</strong> ${inl(q)}</p><button data-ver aria-expanded="false">Ver respuesta</button><p hidden>${inl(r)}</p></div>`;i++}
      else{h+=`<p>${inl(l)}</p>`;i++}}
    return h};
  const hechos={},fon=typeof FON==='undefined'?{}:FON;
  const lee=n=>{if(hechos[n])return hechos[n];const caps=[],secs=[];let s;
    for(const l of MAN[n].split('\n')){
      if(l.startsWith('# ')){const [num,tit]=l.slice(2).split('|').map(x=>x.trim());caps.push({num,tit,secs:[]})}
      else if(l.startsWith('## ')){const [ap,tit,pri,pec]=l.slice(3).split('|').map(x=>x.trim());s={ap,tit,pri:+pri,pec,id:secs.length,key:ap+' '+tit,L:[]};secs.push(s);caps.at(-1).secs.push(s)}
      else if(s)s.L.push(l)}
    const F=[];for(const l of (fon[n]||'').split('\n')){const m=/^## (\d+)$/.exec(l);m?F[+m[1]]=[]:F.length&&F.at(-1).push(l)}
    const min=t=>Math.max(1,Math.round(t.split(/\s+/).length/180));
    for(const x of secs){const y=(F[x.id]||[]).join('\n');x.txt=x.L.join('\n').replace(/\*\*|__/g,'');x.busca=llano(x.tit+' '+x.txt+' '+y.replace(/\*\*|__/g,''));x.html=cuerpo(x.L);if(y.trim()){x.fondo=cuerpo(F[x.id]);x.fmin=min(y)}}
    return hechos[n]={n,caps,secs,min:min(MAN[n]),fmin:fon[n]?min(fon[n]):0}};
  // Esquemas de repaso (esq1.js a esq4.js). Cada bloque indica los apartados que resume, como [manual, apartado].
  const eh={},esquema=n=>{if(eh[n])return eh[n];const b=[];let tit,sub='',x;
    for(const l of ESQ[n].split('\n')){
      if(l.startsWith('# '))tit=l.slice(2);
      else if(l.startsWith('## ')){const [t,p,r]=l.slice(3).split('|').map(y=>y.trim());x={id:b.length,tit:t,pri:+p,de:(r||'').split(/\s+/).filter(Boolean).map(y=>y.includes('/')?y.split('/').map(Number):[n,+y]),L:[]};b.push(x)}
      else if(x)x.L.push(l);else if(l.trim())sub+=(sub?' ':'')+l}
        for(const y of b)y.html=cuerpo(y.L);
    return eh[n]={n,tit,sub,b,min:Math.max(1,Math.round(b.reduce((s,y)=>s+y.L.join(' ').split(/\s+/).length,0)/180))}};
  // Tarjetas de memoria: definiciones, preguntas de repaso, figuras que hay que reconocer y, en la chuleta, cada fila de las tablas de plazos y cifras.
  const tarjetas=n=>{const t=[],x=lee(n),mete=(s,f,d,r)=>t.push({n,sec:s.id,pri:s.pri,k:n+'|'+f+'|'+d.replace(/__/g,'**'),f,d:inl(d),r:inl(r)});
    for(const s of x.secs){let cab=null;for(const l of s.L){
      if(l.startsWith('= ')){const p=l.indexOf(': ');mete(s,'Define',l.slice(2,p),may(l.slice(p+2)))}
      else if(l.startsWith('? ')){const [q,r]=l.slice(2).split('::');mete(s,'Contesta',q.trim(),r)}
      if(/^(Plazos|Cifras|Fórmulas)/.test(s.ap)&&l[0]==='|'){const [a,b]=l.trim().slice(1,-1).split('|');if(cab)mete(s,{P:'¿Qué plazo?',C:'¿Qué cifra?',F:'¿Qué fórmula?'}[s.ap[0]],a.trim(),b);cab=true}}}
    // Identificar la figura a partir de su señal: lo que pide el examen.
    FAM.forEach((f,i)=>{if(f.man===n)f.figs.forEach((g,j)=>{const d=de({id:`t${i}-${j}`});mete(x.secs[d[1]],`¿Qué figura es? Tema: ${f.titulo}`,may(g[2])+'.',`**${g[0]}** (${g[4]}). ${g[3]}`)})});
    return t};
  // Dónde se explica cada figura del banco: [manual, un apartado o varios por figura]. Los números son la posición del apartado en el resumen.
  const FIG=[[1,1,1,1,2,2],[2,1,[3,1],[4,1],[6,5,1],[6,5,1]],[2,9,9,8,8,10],[2,13,13,13,13],[2,13,13,17,12],[2,16,16,11,[11,15]],[2,15,15,15,15,15],[2,19,19,19,19,19],
    [3,9,9,9,10,10],[3,[14,16],16,15,15,15],[3,17,17,17,17],[3,4,4,4,5,5],[3,1,1,2,2],[4,9,9,9,9,9],[4,7,7,[7,9],9],[4,[11,10],[12,10],[13,10],[15,10]],[3,21,21,20,21,21],
    [5,1,1,[16,0],1],[5,[5,8],8,8,8,8],[5,3,3,3,3,3],[5,11,12,17,15,18],[5,4,4,13,13],[6,5,6,7,9,2],[6,6,6,6,6,6],[6,10,10,10,10],[6,[2,13],[12,13],[11,13],11,11],
    [7,9,9,10,10,10],[7,16,16,16,16,17],[7,12,21,20,20,14],[7,6,6,6,8,6],[8,[7,6],[7,6],12,13,13],[8,11,11,11,10],[8,18,18,18,18],[8,23,23,23,23,23],[8,22,22,26,26,22]];
  const SUELTAS={ds1:[2,12],ds2:[4,9,17],ds3:[7,9],ds4:[4,12],ds5:[5,10],ds6:[4,13],ds7:[1,5],ds8:[5,3],ds9:[6,11],ds10:[6,10,5],ds11:[7,12],ds12:[8,2,3],dm1:[1,1,2],dm2:[2,4],dm3:[2,9],dm4:[2,16],dm5:[3,9],dm6:[4,15],dm7:[4,7],dm8:[4,18],dm9:[3,12],dm10:[5,4],dm11:[5,13],dm12:[6,2,10],dm13:[5,3],dm14:[7,9,12],dm15:[8,14],dm16:[8,12,13],dm17:[8,18,19],
    dA1:[2,8,10],dA2:[2,9],dA3:[2,13],dA4:[3,1,2,3],dA5:[4,11],dA6:[3,9],dA7:[6,6,10],dA8:[5,8],dA9:[7,9,12],dA10:[8,21,22,23],dB1:[2,8],dB2:[2,14,12],dB3:[2,11,15],dB4:[3,4],dB5:[4,7],dB6:[4,16],dB7:[5,16,17,1],dB8:[6,11],dB9:[7,6,9],dB10:[8,10,11],
    dD1:[1,5,6,7,9],dD2:[2,12],dD3:[2,16,13],dD4:[3,5],dD5:[3,20,21],dD6:[4,17,9],dD7:[6,5,9,10],dD8:[5,1,3],dD9:[7,12],dD10:[8,1,2],
    dE1:[1,2,3],dE2:[2,0,5,20],dE3:[2,19],dE4:[3,0],dE5:[3,9,10],dE6:[4,11],dE7:[5,4,8],dE8:[6,3,4,10],dE9:[7,16,9],dE10:[8,22,23,25],
    dF1:[1,7,8],dF2:[2,17],dF3:[2,13],dF4:[3,7],dF5:[3,15],dF6:[4,9,15],dF7:[5,18],dF8:[6,6,12],dF9:[7,3,6],dF10:[8,7,11,1],
    dG1:[1,6],dG2:[1,9],dG3:[2,12,15,16],dG4:[3,4],dG5:[3,14,17],dG6:[4,13],dG7:[5,11],dG8:[6,9,10],dG9:[7,20],dG10:[8,9],
    dH1:[1,10],dH2:[2,12],dH3:[2,5,15],dH4:[3,10],dH5:[3,1],dH6:[4,9],dH7:[5,17,16],dH8:[6,11],dH9:[7,14],dH10:[8,3],
    dC1:[4,4,3],dC2:[2,11],dC3:[2,17],dC4:[3,20,21],dC5:[4,9,17],dC6:[3,15],dC7:[6,7,12],dC8:[5,15],dC9:[7,21],dC10:[8,26]};
  // Manual y apartados donde se explica una pregunta. Las familias de der3.js ya llevan su apartado.
  const de=it=>{if(it.man)return it.man;const m=/^[tg](\d+)-(\d+)/.exec(it.id);if(m){const f=FIG[m[1]],n=FAM[m[1]];return f?[f[0],...[f[+m[2]+1]].flat()]:n?.sec&&[n.man,...[n.sec[+m[2]]].flat()]}return SUELTAS[it.id]};
  // Preguntas del banco de un apartado. Sin apartado, las de todo el manual.
  const banco=(a,n,i)=>a.banco.filter(b=>{const d=de(b);return d&&d[0]===n&&(i===undefined||d.indexOf(i,1)>0)});
  return{lee,esquema,banco,de,llano,tarjetas}})();
