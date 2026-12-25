// Fórmulas. Lo escrito entre $…$ pasa a MathML: [a/b] es una fracción (sin barra, un intervalo), _ y ^ son subíndice y superíndice (con {…} si llevan más de un signo) y √(…) una raíz.
// ⟦1 2;3 4⟧ es una matriz (columnas separadas por espacios y filas por punto y coma) y ⟪x + y = 1;x − y = 3⟫, un sistema o una función a trozos.
// Las palabras que empiezan por mayúscula y tienen dos letras o más (CMg, RMS) son nombres. Entre comillas "…" va texto normal.
const MATE=(()=>{
  const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),memo={};
  const lee=s=>{let i=0;
    // Un corchete es una fracción si se cierra con otro corchete y lleva dentro una barra; si no, es el borde de un intervalo, como en [0, 5) o (1, 3].
    const par=k=>{let n=0,b=false;for(let j=k;j<s.length;j++){const c=s[j];if(c==='('||c==='[')n++;else if(c===')'||c===']'){if(!--n)return s[k]==='['?c===']'&&b:c===')'}else if(c==='/'&&n===1)b=true}return s[k]==='('};
    const fila=fin=>{let o='';while(i<s.length&&!fin.includes(s[i]))o+=pieza();return o};
    const grupo=()=>{if(s[i]==='{'){i++;const f=fila('}');i++;return`<mrow>${f}</mrow>`}return atomo()};
    const pieza=()=>{const a=atomo();let b='',c='';while(s[i]==='_'||s[i]==='^'){const t=s[i++];t==='_'?b=grupo():c=grupo()}
      return b&&c?`<msubsup>${a}${b}${c}</msubsup>`:b?`<msub>${a}${b}</msub>`:c?`<msup>${a}${c}</msup>`:a};
    const atomo=()=>{const c=s[i];let m;const r=s.slice(i);
      if(c===' '){i++;return''}
      if((c==='['||c==='(')&&!par(i)){i++;return`<mo stretchy="false" lspace="0" rspace="0">${c}</mo>`}
      if(c==='['){i++;const a=fila('/');i++;const b=fila(']');i++;return`<mfrac><mrow>${a}</mrow><mrow>${b}</mrow></mfrac>`}
      if(c==='⟦'||c==='⟪'){const m=c==='⟦',f=s.indexOf(m?'⟧':'⟫',i),t=s.slice(i+1,f).split(';').map(l=>m?l.trim().split(/ +/):[l]);i=f+1;
        return`<mtable class="${m?'mz':'si'}" displaystyle="false">${t.map(l=>`<mtr>${l.map(x=>`<mtd${m?'':' style="text-align:left"'}><mrow>${lee(x)}</mrow></mtd>`).join('')}</mtr>`).join('')}</mtable>`}
      if(c==='{'){i++;const f=fila('}');i++;return`<mrow>${f}</mrow>`}
      if(c==='√'){i+=2;const f=fila(')');i++;return`<msqrt>${f}</msqrt>`}
      if(c==='('){i++;const f=fila(')');i++;return`<mrow><mo stretchy="false">(</mo>${f}<mo stretchy="false">)</mo></mrow>`}
      if(c==='"'){const f=s.indexOf('"',i+1),t=(/\d\s*$/.test(s.slice(0,i))&&/^\p{L}/u.test(s[i+1])?' ':'')+s.slice(i+1,f);i=f+1;/* <mi> y no <mtext>: junto a un texto, el navegador quita el espacio de los signos. */return`<mi mathvariant="normal">${e(t).replace(/ /g,'\u00a0')}</mi>`}
      if(m=/^\d+(?:\.\d{3})*(?:,\d+)?/.exec(r)){i+=m[0].length;return`<mn>${m[0]}</mn>`}
      if(m=/^(?:min|máx|max|ln|log|lim|det|rg|Dom)(?![a-z])/.exec(r)){i+=m[0].length;return`<mi>${m[0]}</mi>`}
      if(m=/^[A-ZÁÉÍÓÚ][A-Za-zÁÉÍÓÚáéíóúñ]+/.exec(r)){i+=m[0].length;return`<mi>${m[0]}</mi>`}
      if(/[A-Za-zÁÉÍÓÚáéíóúñεπθαβλμφ]/.test(c)){i++;return`<mi>${c}</mi>`}
      if('Δ∂ℝ∞'.includes(c)){i++;return`<mi mathvariant="normal">${c}</mi>`}
      if(c==='%'||c==='€'){i++;return`<mspace width=".2em"></mspace><mi mathvariant="normal">${c}</mi>`}
      if(c==="'"||c==='′'||c==='″'){i++;return`<mo lspace="0" rspace="0">${c==='″'?'″':'′'}</mo>`}
      i++;return c==='-'||c==='−'?/(^|[=(\[{,<>≤≥≠·×→⟹∈/])$/.test(s.slice(0,i-1).trim())?'<mo form="prefix" lspace="0" rspace=".05em">−</mo>':'<mo>−</mo>':c==='|'?'<mo stretchy="false" lspace="0" rspace="0">|</mo>':`<mo>${e(c)}</mo>`};
    return fila('')};
  const f=(s,b)=>memo[s+(b?'|':'')]??=`<math${b?' display="block"':''}><mrow>${lee(s.trim())}</mrow></math>`;
  // Sustituye las fórmulas de un texto ya escapado o de HTML propio.
  // El signo de puntuación que sigue a una fórmula no se queda solo en la línea siguiente.
  const junta=(h,p)=>{if(!p)return h;const i=h.lastIndexOf('<math');return h.slice(0,i)+'<span class="mj">'+h.slice(i)+p+'</span>'};
  f.en=t=>t.replace(/\$([^$]+)\$([.,;:)»?!]*)/g,(_,x,p)=>junta(linea(x.replace(/&#39;/g,"'").replace(/&#34;/g,'"').replace(/&#60;/g,'<').replace(/&#62;/g,'>').replace(/&#38;/g,'&').replace(/\u00a0/g,' ')),p));
  // En bloque, cada fórmula va en trozos que saltan de línea en pantallas estrechas: se corta delante de los signos = ⟹ + − que no estén dentro de paréntesis o fracciones.
  const corta=(s,w)=>{const r=[''];let n=0,q=false,ig=0;for(const c of s.trim()){if(c==='"')q=!q;if(!q){if('([{⟦⟪'.includes(c))n++;if(')]}⟧⟫'.includes(c))n--;
      if(!n&&(c==='='&&(ig++||w)||w>1&&(c==='·'||c===' '&&r.at(-1).endsWith(','))||c==='⟹'||'+-−'.includes(c)&&r.at(-1).trim()&&!/[=⟹^_·×]\s*$/.test(r.at(-1))))r.push('');if(!n&&(c==='⟹'||c===','))ig=0}
    r[r.length-1]+=c}return r};
  f.bloque=t=>`<div class="fo" tabindex="0">${t.split(';;').map(x=>`<div>${corta(x,x.length>30?1:0).map((y,i)=>i?f(y,true).replace(/<mrow><mo[^>]*>/,'<mrow><mo form="infix" lspace=".22em" rspace=".22em">'):f(y,true)).join('')}</div>`).join('')}</div>`;
  // Dentro de una frase, las fórmulas largas también se parten, para que quepan en el móvil.
  const linea=s=>s.length<27?f(s):corta(s,s.length>44?2:1).map((y,i)=>i?f(y).replace(/<mrow><mo[^>]*>/,'<mrow><mo form="infix" lspace=".22em" rspace=".22em">'):f(y)).join('<wbr>');
  // Texto de las preguntas: fórmulas, bloques de fórmulas, figuras (@clave@ o, con datos, @clave:1:2.5@) y negritas.
  f.txt=t=>f.en(t.replace(/^\$\$ (.+)\n?/gm,(_,x)=>f.bloque(x)).replace(/@([\w-]+)((?::[-.\d]+)*)@\n?/g,(_,k,n)=>GR[k](...n.split(':').slice(1).map(Number)))).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(\d) (?=[%€])/g,'$1\u00a0');
  return f})();
