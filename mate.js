// Fórmulas. Lo escrito entre $…$ pasa a MathML: [a/b] es una fracción, _ y ^ son subíndice y superíndice (con {…} si llevan más de un signo) y √(…) una raíz.
// Las palabras que empiezan por mayúscula y tienen dos letras o más (CMg, RMS) son nombres. Entre comillas "…" va texto normal.
const MATE=(()=>{
  const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),memo={};
  const lee=s=>{let i=0;
    const fila=fin=>{let o='';while(i<s.length&&!fin.includes(s[i]))o+=pieza();return o};
    const grupo=()=>{if(s[i]==='{'){i++;const f=fila('}');i++;return`<mrow>${f}</mrow>`}return atomo()};
    const pieza=()=>{const a=atomo();let b='',c='';while(s[i]==='_'||s[i]==='^'){const t=s[i++];t==='_'?b=grupo():c=grupo()}
      return b&&c?`<msubsup>${a}${b}${c}</msubsup>`:b?`<msub>${a}${b}</msub>`:c?`<msup>${a}${c}</msup>`:a};
    const atomo=()=>{const c=s[i];let m;const r=s.slice(i);
      if(c===' '){i++;return''}
      if(c==='['){i++;const a=fila('/');i++;const b=fila(']');i++;return`<mfrac><mrow>${a}</mrow><mrow>${b}</mrow></mfrac>`}
      if(c==='{'){i++;const f=fila('}');i++;return`<mrow>${f}</mrow>`}
      if(c==='√'){i+=2;const f=fila(')');i++;return`<msqrt>${f}</msqrt>`}
      if(c==='('){i++;const f=fila(')');i++;return`<mrow><mo stretchy="false">(</mo>${f}<mo stretchy="false">)</mo></mrow>`}
      if(c==='"'){const f=s.indexOf('"',i+1),t=(/\d\s*$/.test(s.slice(0,i))&&/^\p{L}/u.test(s[i+1])?' ':'')+s.slice(i+1,f);i=f+1;return`<mtext>${e(t).replace(/ /g,'\u00a0')}</mtext>`}
      if(m=/^\d+(?:\.\d{3})*(?:,\d+)?/.exec(r)){i+=m[0].length;return`<mn>${m[0]}</mn>`}
      if(m=/^(?:min|máx|max|ln|log)(?![a-z])/.exec(r)){i+=m[0].length;return`<mi>${m[0]}</mi>`}
      if(m=/^[A-ZÁÉÍÓÚ][A-Za-zÁÉÍÓÚáéíóúñ]+/.exec(r)){i+=m[0].length;return`<mi>${m[0]}</mi>`}
      if(/[A-Za-zÁÉÍÓÚáéíóúñεπθαβ]/.test(c)){i++;return`<mi>${c}</mi>`}
      if(c==='Δ'||c==='∂'){i++;return`<mi mathvariant="normal">${c}</mi>`}
      if(c==='%'||c==='€'){i++;return`<mspace width=".2em"></mspace><mi mathvariant="normal">${c}</mi>`}
      if(c==="'"){i++;return'<mo lspace="0" rspace="0">′</mo>'}
      i++;return c==='-'||c==='−'?'<mo>−</mo>':c==='|'?'<mo stretchy="false" lspace="0" rspace="0">|</mo>':`<mo>${e(c)}</mo>`};
    return fila('')};
  const f=(s,b)=>memo[s+(b?'|':'')]??=`<math${b?' display="block"':''}><mrow>${lee(s.trim())}</mrow></math>`;
  // Sustituye las fórmulas de un texto ya escapado o de HTML propio.
  f.en=t=>t.replace(/\$([^$]+)\$/g,(_,x)=>f(x.replace(/&#39;/g,"'").replace(/&#34;/g,'"').replace(/&#60;/g,'<').replace(/&#62;/g,'>').replace(/&#38;/g,'&').replace(/\u00a0/g,' ')));
  // En bloque, cada fórmula va en trozos que saltan de línea en pantallas estrechas: se corta delante de los signos = ⟹ + − que no estén dentro de paréntesis o fracciones.
  const corta=s=>{const r=[''];let n=0,q=false,ig=0;for(const c of s.trim()){if(c==='"')q=!q;if(!q){if('([{'.includes(c))n++;if(')]}'.includes(c))n--;
      if(!n&&(c==='='&&ig++||c==='⟹'||'+-−'.includes(c)&&r.at(-1).trim()&&!/[=⟹^_·×]\s*$/.test(r.at(-1))))r.push('');if(!n&&(c==='⟹'||c===','))ig=0}
    r[r.length-1]+=c}return r};
  f.bloque=t=>`<div class="fo" tabindex="0">${t.split(';;').map(x=>`<div>${corta(x).map((y,i)=>i?f(y,true).replace('<mrow><mo>','<mrow><mo form="infix">'):f(y,true)).join('')}</div>`).join('')}</div>`;
  // Texto de las preguntas: fórmulas, bloques de fórmulas, figuras (@clave@) y negritas.
  f.txt=t=>f.en(t.replace(/^\$\$ (.+)\n?/gm,(_,x)=>f.bloque(x)).replace(/@([\w-]+)@\n?/g,(_,k)=>GR[k]())).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(\d) (?=[%€])/g,'$1\u00a0');
  return f})();
