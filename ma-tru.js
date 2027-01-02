// «Todos los trucos» de Fundamentos de matemáticas: un truco por cada apartado de los seis resúmenes, con un ejemplo resuelto y sus figuras (t-…).
Object.assign(GR,(()=>{
  const rej=(M,x,y,marca,c=40,al=32)=>M.flatMap((f,i)=>f.map((v,j)=>['b',x+j*c,y+i*al,c-4,al-4,v,'',{k:marca(i,j)}]));
  // Cadena de máquinas: valor, [máquina, qué hace, color], valor… Cada valor va encima de su flecha.
  const cad=(v,pie)=>()=>{const el=[],bw=88,g=(380-2*bw)/3;let x=0;
    v.forEach(z=>{if(Array.isArray(z)){el.push(['b',x,18,bw,46,z[0],z[1],{k:z[2]}]);x+=bw}else{el.push(['t',x+g/2,34,z,{b:1,z:15}],['l',[[x+6,46],[x+g-4,46]]]);x+=g}});
    return DIAG({w:380,h:80,el},pie)};
  return{
  't-signos':()=>DIAG({w:320,h:112,el:[['t',60,30,'5 −',{b:1,z:19}],['b',84,8,150,32,'(2x − 3)','',{k:1,z:19}],['l',[[130,42],[130,70]]],['l',[[196,42],[196,70]]],['t',60,96,'5',{b:1,z:19}],['b',100,74,62,32,'− 2x','',{k:2,z:19}],['b',170,74,56,32,'+ 3','',{k:2,z:19}]]},'El menos de delante entra en el paréntesis y cambia los **dos** signos de dentro, no solo el primero.'),
  't-ln':cad(['3',['e','elevado a 3',2],'20,09',['ln','de 20,09',1],'3'],'$e$ elevado a 3 da 20,09. El logaritmo de 20,09 devuelve el 3. Uno deshace lo que hace el otro.'),
  't-porc':cad(['100 €',['× 1,20','sube 20 %',2],'120 €',['× 0,80','baja 20 %',1],'96 €'],'Subir y bajar un 20 % no te deja igual: la bajada se calcula sobre 120, que es más que 100.'),
  't-trasp':()=>DIAG({w:330,h:126,el:[...rej([['1','2','3'],['4','5','6']],8,30,i=>i?1:2),['l',[[136,60],[176,60]]],...rej([['1','4'],['2','5'],['3','6']],190,14,(i,j)=>j?1:2),['t',66,112,'2 × 3'],['t',228,124,'3 × 2']]},'La primera fila, en azul, se convierte en la primera **columna**. La segunda fila, en la segunda columna.'),
  't-det2':()=>DIAG({w:360,h:104,el:[...rej([['4','3'],['2','5']],8,16,(i,j)=>i===j?2:1),['t',140,52,'=',{b:1,z:18}],['b',160,34,66,28,'4 · 5','',{k:2}],['t',238,54,'−',{b:1,z:18}],['b',250,34,66,28,'3 · 2','',{k:1}],['t',238,92,'20 − 6 = 14',{b:1,z:15}]]},'Azul: la diagonal que baja, que se multiplica y va primero. Rosa: la otra, que se **resta**.'),
  't-inv':()=>DIAG({w:380,h:150,el:[['t',46,14,'A',{b:1}],...rej([['4','3'],['2','2']],8,24,(i,j)=>i===j?2:1),['l',[[94,54],[132,54]]],['t',184,14,'cambiada',{b:1}],...rej([['2','−3'],['−2','4']],144,24,(i,j)=>i===j?2:1),['l',[[230,54],[268,54]]],['t',249,44,'÷ 2',{b:1}],['t',324,14,'inversa',{b:1}],...rej([['1','−1,5'],['−1','2']],282,24,(i,j)=>i===j?2:1),['t',8,112,'Azul: el 4 y el 2 cambian de sitio.',{a:'start'}],['t',8,130,'Rosa: el 3 y el 2 se quedan y cambian de signo.',{a:'start'}],['t',8,148,'Determinante: 4 · 2 − 3 · 2 = 2. Se divide todo entre 2.',{a:'start'}]]},'La receta de la inversa 2 × 2, en tres movimientos.'),
  't-adj':()=>DIAG({w:370,h:138,el:[['t',66,14,'A, sin fila 2 ni columna 1',{b:1,a:'start',z:12}],...rej([['1','2','0'],['0','1','3'],['1','0','1']],8,26,(i,j)=>i===1||j===0?1:2),['l',[[136,70],[170,70]]],...rej([['2','0'],['0','1']],182,42,()=>2),['t',276,62,'2 · 1 − 0 · 0 = 2',{a:'start',b:1,z:12}],['t',276,84,'signo: −',{a:'start',b:1,z:12}],['t',190,132,'−2, y se divide entre det(A) = 7: queda −2/7',{b:1,z:12}]]},'Piden la fila 1, columna 2 de la inversa. Das la vuelta y tachas, en rosa, la **fila 2 y la columna 1**. Lo azul se queda.'),
  't-cramer':()=>DIAG({w:380,h:118,el:[['t',46,14,'original',{b:1}],...rej([['2','1'],['3','−1']],8,24,(i,j)=>j?1:0),['t',122,14,'resultados',{b:1,z:12}],...rej([['7'],['8']],104,24,()=>2),['l',[[150,54],[192,54]]],['t',244,14,'para la y',{b:1}],...rej([['2','7'],['3','8']],206,24,(i,j)=>j?2:0),['t',8,112,'determinante: −5',{a:'start',z:12}],['t',206,112,'determinante: −5',{a:'start',z:12}],['t',296,62,'y = −5 / −5 = 1',{a:'start',b:1,z:11}]]},'Para hallar la $y$, su columna, en rosa, se cambia por la de los resultados, en azul. La de la $x$ no se toca.'),
  't-base':()=>PLANO([{x:[-1,5],y:[-1,5],el:[['v',[0,0],[4,2],'(4, 2)',{k:2,d:1,a:'end',dx:0,dy:-12}],['v',[0,0],[2,1],'(2, 1)',{k:1,dx:-6,dy:22}]],t:'k = 2: no es base',w:260,h:220},{x:[-1,5],y:[-1,5],el:[['v',[0,0],[4,4],'(4, 4)',{k:2,a:'end',dx:-10}],['v',[0,0],[2,1],'(2, 1)',{k:1,dx:6,dy:14}]],t:'k = 4: sí es base',w:260,h:220}],'Con $k = 2$ las dos flechas van por la **misma recta**: una sobra. Con cualquier otro valor apuntan a sitios distintos y forman base.'),
  't-traza':()=>DIAG({w:370,h:104,el:[...rej([['4','1'],['2','3']],8,16,(i,j)=>i===j?2:1),['t',112,38,'suma de la diagonal: 4 + 3 = 7',{a:'start',b:1}],['t',112,62,'determinante: 4 · 3 − 1 · 2 = 10',{a:'start',b:1}],['t',112,92,'λ² − 7λ + 10',{a:'start',b:1,z:17}]]},'Todo sale de la matriz: la suma de la diagonal entra **restando** y el determinante, **sumando**.'),
  't-inverf':cad(['2',['f','3x + 1',2],'7',['inversa','¿cuál?',1],'2'],'La función lleva el 2 al 7. Su inversa tiene que llevar el 7 otra vez al 2.'),
  't-rectas':()=>PLANO({x:[-3,6],y:[-4,6],w:340,h:300,el:[['f',1,x=>2*x+1,-2.5,2.4,'y = 2x + 1',{a:'end',dx:-16,dy:6}],['f',2,x=>2*x-3,-.5,4.4,''],['f',3,x=>2-x/2,-3,6,''],['t',4.2,2.7,'paralela'],['t',-1.7,4.7,'perpendicular'],['p',2,1,'(2, 1)',{dx:12,dy:4}]]},'La paralela, $y = 2x − 3$, tiene la misma inclinación. La perpendicular, $y = −[1/2]x + 2$, hace esquina con la recta. Las dos pasan por (2, 1).'),
  't-tangente':()=>PLANO({x:[-2,4],y:[-3,7],w:320,h:280,el:[['f',1,x=>x*x,-2,2.6,'f(x) = x^2',{a:'end',dx:-12,dy:8}],['f',2,x=>2*x-1,-1,3.8,''],['t',3.2,3.2,'y = 2x − 1'],['p',1,1,'(1, 1)',{dx:12,dy:8}]]},'La tangente toca la curva en (1, 1) y tiene allí su misma inclinación, que es 2.'),
  't-elast':()=>DIAG({w:360,h:92,el:[['t',24,52,'E =',{b:1,z:17}],['b',50,28,92,38,'20','el precio',{k:0}],['t',156,52,'·',{b:1,z:20}],['b',170,4,104,38,'−2','la derivada',{k:2}],['l',[[166,47],[278,47]],{n:1,g:2}],['b',170,52,104,38,'60','la cantidad',{k:1}],['t',318,52,'= −0,67',{b:1,z:15}]]},'La derivada va arriba y la cantidad, abajo. Si los cambias de sitio sale otra de las opciones.'),
  't-presup':()=>DIAG({w:380,h:104,el:[['t',190,14,'90 € de presupuesto',{b:1}],['b',6,24,122,40,'30 €','1 parte de 3',{k:2}],['b',132,24,242,40,'60 €','2 partes de 3',{k:1}],['t',67,82,'a 2 € cada una'],['t',67,99,'x = 15',{b:1}],['t',253,82,'a 3 € cada una'],['t',253,99,'y = 20',{b:1}]]},'En $x·y^2$ los exponentes son 1 y 2: tres partes en total. Una es para $x$ y dos, para $y$.')
  }})());
ESQ[37]=String.raw`
# Todos los trucos, explicados y con ejemplo
Un truco para cada uno de los 87 apartados, en el mismo orden que los resúmenes. Cada uno lleva su explicación y una pregunta resuelta, opción por opción.
La primera vez, léelo entero, un tema cada vez. Para el repaso diario, pulsa «Solo trucos»: se esconden los ejemplos y los dibujos, y queda en la mitad. Si uno no te sale, púlsalo otra vez y vuelven a aparecer.
## Tema 1. El examen | 3 | 31/0 31/1
### 1.1 Cinco formas de sacar cualquier pregunta
Antes de calcular, mira en qué se **diferencian** las tres opciones: eso es lo único que tienes que comprobar. Después elige una de estas pruebas:
- **Sustituir.** Metes la opción en el enunciado. ¿Solución de $2x + 1 = 7$? Con 3 sale $6 + 1 = 7$: sí.
- **Deshacer.** Haces la operación contraria. Si piden una integral, derivas las opciones.
- **Probar un número.** Si las opciones son fórmulas, pon $x = 1$ en el enunciado y en cada una. Tienen que dar lo mismo.
- **Mirar un solo dato.** Una casilla de la matriz, la pendiente de la recta, el signo.
- **Descartar lo imposible.** Un área negativa, un precio negativo, el logaritmo de un negativo.
> «¿A qué es igual $(x + 1)^2$?»
> a) $x^2 + 1$
> b) $x^2 + 2x + 1$
> c) $2x + 2$
> Pruebas con $x = 1$. El enunciado da $2^2 = 4$.
> a) $1 + 1 = 2$: no.
> b) $1 + 2 + 1 = 4$: sí.
> c) $2 + 2 = 4$: también. Cuando empatan dos, pruebas otro número.
> Con $x = 2$ el enunciado da $3^2 = 9$. La b) da $4 + 4 + 1 = 9$ y la c), 6.
> Es la **b)**.
### 1.2 Tiempo y puntos
Un acierto suma 1 y un fallo resta 0,5. Si a los dos minutos no ves el camino, márcala y sigue. Si has descartado **una** opción, contesta: de media ganas puntos.
@ a1-tiempo
> Imagina 10 preguntas en las que dudas entre dos opciones. Aciertas unas 5 y fallas otras 5: $5 − 2,5 = 2,5$ puntos.
> Si contestas a ciegas entre tres, de cada 3 aciertas 1 y fallas 2: $1 − 1 = 0$. Ni ganas ni pierdes.

## Tema 1. Cuentas sin errores | 3 | 31/2 31/3 31/4 31/5
### 2.1 Signos
Menos por menos da **más**. Un menos delante de un paréntesis cambia el signo de **todo** lo que hay dentro.
@ t-signos
> «¿Cuánto es $5 − (2x − 3)$?»
> a) $2 − 2x$
> b) $8 − 2x$
> c) $8 + 2x$
> Quitas el paréntesis: $5 − 2x + 3$. Juntas los números: $8 − 2x$.
> Es la **b)**. La a) cambió solo el primer signo.
! $(−3)^2 = 9$, porque el menos está dentro. Pero $−3^2 = −9$: ahí solo se eleva el 3.
### 2.2 Fracciones
Para **sumar**, las dos necesitan el mismo número abajo. Para **dividir**, das la **vuelta** a la segunda y multiplicas. En el test hay un camino más corto: pasarlo todo a **decimales**.
> «¿Cuánto es $[1/2] + [1/3]$?»
> a) $[2/5]$
> b) $[5/6]$
> c) $[1/6]$
> Con la calculadora: $0,5 + 0,333 = 0,833$.
> a) 0,4: no.
> b) 0,833: sí.
> c) 0,167: no.
> Es la **b)**. Con la cuenta: $[3/6] + [2/6] = [5/6]$.
> Una división: $[2/3]$ entre $[4/5]$ es $[2/3]·[5/4] = [10/12] = [5/6]$.
! Solo puedes tachar lo que **multiplica**. En $[x + 3/3]$ no se va ningún 3, porque arriba está sumando.
### 2.3 Potencias y raíces
Lo que está dividiendo sube con el exponente **negativo**. La raíz es un exponente **un medio**. Al multiplicar con la misma base, los exponentes se **suman**; al dividir, se **restan**.
$$ [1/x^n] = x^{−n} ;; √(x) = x^{1/2} ;; x^2·x^3 = x^5
> «¿A qué es igual $[6/x^2]$?»
> a) $6x^{−2}$
> b) $6x^{1/2}$
> c) $−6x^2$
> Pruebas con $x = 2$: el enunciado da $[6/4] = 1,5$.
> a) $6·2^{−2} = 6·0,25 = 1,5$: sí.
> b) $6·1,41 = 8,49$: no.
> c) $−24$: no.
> Es la **a)**. El exponente negativo no hace negativo el número.
! $(x + 3)^2$ no es $x^2 + 9$. Falta el del medio, el doble del primero por el segundo: $x^2 + 6x + 9$.
### 2.4 El número e y el logaritmo
Uno **deshace** al otro. Si la $x$ está en el exponente, pones **ln** en los dos lados y baja. Si está dentro de un $ln$, pones **e**.
@ t-ln
$$ ln(1) = 0 ;; e^0 = 1 ;; ln(a·b) = ln(a) + ln(b) ;; ln(a^n) = n·ln(a)
> «Resuelve $e^{2x} = 5$.»
> a) $x = [ln(5)/2]$
> b) $x = [5/2]$
> c) $x = ln([5/2])$
> Con la calculadora, la a) es 0,805. Entonces $e^{2·0,805} = 5$: sí.
> b) $e^5 = 148$: no.
> c) 0,916, y $e^{1,83} = 6,25$: no.
> Es la **a)**. Con la cuenta: $2x = ln(5)$ y divides entre 2.
! $ln(a + b)$ **no** se puede separar. $ln(2 + 3) = 1,61$, y $ln(2) + ln(3) = 1,79$.

## Tema 1. Ecuaciones | 3 | 31/6 31/7 31/8 31/9
### 3.1 Despejar
Mete cada opción en **los dos lados** y mira si dan lo mismo. Con la cuenta, lo que suma pasa **restando** y lo que multiplica pasa **dividiendo**, sin cambiar de signo.
> «Resuelve $3(x − 2) = x + 4$.»
> a) 1
> b) 3
> c) 5
> Pruebas una por una:
> a) Izquierda $3·(−1) = −3$; derecha 5: no.
> b) Izquierda 3; derecha 7: no.
> c) Izquierda 9; derecha 9: sí.
> Es la **c)**. Con la cuenta: $3x − 6 = x + 4$, así que $2x = 10$ y $x = 5$.
! Si tienes $−2x = 10$, el $−2$ pasa dividiendo con su signo: $x = −5$.
### 3.2 Ecuación con x al cuadrado
En el test, **sustituye**. Para resolverla, mira qué forma tiene:
- Están los tres términos: usas la **fórmula**.
- Falta el número, como $x^2 − 4x = 0$: sacas la $x$, $x·(x − 4) = 0$. Salen **0** y 4.
- Falta la $x$, como $x^2 = 9$: raíz con **±**. Salen 3 y −3.
$$ x = [−b ± √(b^2 − 4·a·c)/2·a]
> «Resuelve $2x^2 − 3x − 2 = 0$.»
> a) 2 y $−[1/2]$
> b) $−2$ y $[1/2]$
> c) 1 y 2
> Con 2: $8 − 6 − 2 = 0$: vale. Con $−2$: $8 + 6 − 2 = 12$: la b) fuera.
> Con 1: $2 − 3 − 2 = −3$: la c) fuera. Es la **a)**.
~ Si $x^2$ va sola, busca dos números que **multiplicados** den el último y **sumados** den el del medio con el signo cambiado. En $x^2 − 5x + 6 = 0$ son 2 y 3: $2·3 = 6$ y $2 + 3 = 5$.
! Del paréntesis $(x + 3)$ sale $x = −3$, con el signo cambiado.
### 3.3 Desigualdades
Busca primero dónde vale **0**. Esos números parten la recta en tramos. Prueba **un número de cada tramo**: todo el tramo tiene su mismo signo.
@ a1-signos
> «¿Dónde es $x^2 − x − 6 > 0$?»
> a) Entre $−2$ y 3
> b) Antes de $−2$ y después de 3
> c) Solo después de 3
> Pruebas el 0: da $−6$, negativo. La a), que contiene el 0, fuera.
> Pruebas el $−3$: $9 + 3 − 6 = 6$, positivo. La c) no lo incluye: fuera.
> Es la **b)**.
! Al multiplicar o dividir entre un negativo, el signo se da la **vuelta**. De $−2x < 6$ sale $x > −3$.
### 3.4 Dos ecuaciones con dos incógnitas
Mete cada pareja en **las dos** ecuaciones. Que cumpla la primera no basta: las opciones trampa suelen cumplir solo una.
@ a1-sistema
> «Resuelve $⟪2x + y = 7;3x − y = 8⟫$.»
> a) (2, 3)
> b) (3, 1)
> c) (4, −1)
> Las tres cumplen la primera. Decide la segunda, que tiene que dar 8:
> a) $6 − 3 = 3$: no.
> b) $9 − 1 = 8$: sí.
> c) $12 + 1 = 13$: no.
> Es la **b)**. Con la cuenta, las sumas y la $y$ se va: $5x = 15$, así que $x = 3$.

## Tema 1. Entender el enunciado | 3 | 31/10 31/11 31/12
### 4.1 Palabras que asustan
Casi siempre son el nombre de algo que ya sabes hacer. Tradúcelas antes de empezar:
: Marginal: es la **derivada**. «Coste marginal de 5 €» quiere decir que fabricar una unidad más cuesta unos 5 €.
: Creciente: sube. La derivada es **positiva**.
: Convexa: tiene forma de U. La **segunda** derivada es positiva.
: $k ≠ 3$: vale cualquier número **menos el 3**.
: $[0, 5)$: de 0 a 5. El corchete **incluye** el 0; el paréntesis deja fuera el 5.
> Te preguntan «el ingreso marginal de $I(x) = 50x − x^2$ con 10 unidades». Traducido: deriva y pon 10. $I'(x) = 50 − 2x$, y $50 − 20 = 30$.
### 4.2 Porcentajes y sumas que no acaban
Subir un 20 % es multiplicar por **1,20**. Bajarlo, por **0,80**. Si hay varios cambios seguidos, los números se **multiplican**; los porcentajes no se suman.
@ t-porc
> «Algo cuesta 50 €, sube un 20 % y luego baja un 20 %. ¿Cuánto vale?»
> a) 50 €
> b) 48 €
> c) 52 €
> $50·1,20 = 60$, y $60·0,80 = 48$. Es la **b)**.
En una suma infinita, divide el segundo término entre el primero. Eso es la razón, $r$. Si está entre −1 y 1, la suma es el primer término entre **$1 − r$**.
> $100 + 50 + 25 + …$ La razón es $[50/100] = 0,5$. La suma es $[100/1 − 0,5] = 200$.
### 4.3 La calculadora
Te da derivadas y límites sin saber hacerlos. Para una **derivada en 2**, calculas la función en 2,001 y en 2, restas y divides entre 0,001. Para un **límite en 3**, pones 3,001. Para un **límite en infinito**, 1000.
$$ f'(2) ≈ [f(2,001) − f(2)/0,001]
> «¿Cuánto vale la derivada de $x^3$ en 2?»
> a) 6
> b) 8
> c) 12
> $2,001^3 = 8,012006$ y $2^3 = 8$. La resta es 0,012006. Entre 0,001, da 12,006.
> El número de al lado es 12: es la **c)**. La b) es la función, no la derivada.
! Pon entre paréntesis todo lo negativo y redondea solo al final.

## Tema 2. Operar con matrices | 3 | 32/0 32/1 32/2 32/3
### 1.1 Tamaño y posición
Siempre se dice primero la **fila** y después la **columna**. Las filas van tumbadas; las columnas, de pie.
@ m2-matriz
> ¿Quién es $a_{21}$ en esa matriz? Fila 2, columna 1: el **0**.
> Y $a_{12}$ es fila 1, columna 2: el −1. No son el mismo.
La matriz identidad es la que no cambia nada al multiplicar: **unos** en la diagonal y ceros en lo demás, $⟦1 0;0 1⟧$.
### 1.2 Traspuesta
Las filas se ponen de pie. Comprueba dos cosas: el **tamaño**, que se da la vuelta, y que la primera fila sea ahora la primera **columna**.
@ t-trasp
> «¿Cuál es la traspuesta de $⟦1 2 3;4 5 6⟧$?»
> a) $⟦4 5 6;1 2 3⟧$
> b) $⟦1 4;2 5;3 6⟧$
> c) $⟦1 2;3 4;5 6⟧$
> Tamaño: tiene que ser 3 × 2. La a) sigue siendo 2 × 3: fuera.
> Primera columna: tiene que ser 1, 2, 3. En la c) es 1, 3, 5: fuera.
> Es la **b)**.
! Al trasponer un producto, el orden se cambia: $(A·B)^t = B^t·A^t$.
### 1.3 Sumar y restar matrices
Se hace casilla con casilla. No la calcules entera: busca **una casilla** en la que las opciones sean distintas y haz solo esa.
> «Con $A = ⟦4 1;3 5⟧$ y $B = ⟦1 −2;0 3⟧$, ¿cuánto es $A − B$?»
> a) $⟦3 −1;3 2⟧$
> b) $⟦3 3;3 2⟧$
> c) $⟦5 −1;3 8⟧$
> Casilla de la fila 1, columna 2: $1 − (−2) = 1 + 2 = 3$.
> Solo la **b)** tiene un 3 ahí.
! Al restar cambian los signos de **todas** las casillas de B. El −2 pasa a +2.
### 1.4 Multiplicar matrices
Coges una **fila** de la primera y una **columna** de la segunda. Multiplicas el primero con el primero, el segundo con el segundo, y **sumas**. De nuevo, basta la casilla que separe las opciones.
@ m2-producto
> «¿Cuánto es $⟦1 2;3 −1⟧·⟦4 0;5 2⟧$?»
> a) $⟦4 0;15 −2⟧$
> b) $⟦14 4;7 −2⟧$
> c) $⟦4 8;11 8⟧$
> Fila 1, columna 1: $1·4 + 2·5 = 14$. Es la **b)**.
> La a) multiplica casilla con casilla, que no se puede. La c) es el producto en el otro orden.
~ Tamaños: escribe $2 × 3$ y $3 × 4$, uno al lado del otro. Los de dentro, 3 y 3, tienen que **coincidir**. Los de fuera dan el resultado: $2 × 4$.
! $A·B$ casi nunca es igual que $B·A$.

## Tema 2. Determinante, inversa y rango | 3 | 32/4 32/5 32/6 32/7 32/8
### 1.5 Determinante
En una 2 × 2, multiplica la diagonal que **baja** y **resta** la otra.
@ t-det2
En una 3 × 3 es lo mismo con más diagonales: tres que bajan y **suman**, y tres que suben y **restan**.
@ m2-sarrus
> «¿Para qué $k$ vale 0 el determinante de $⟦2 k;3 9⟧$?»
> a) 3
> b) 6
> c) 9
> El determinante es $2·9 − k·3 = 18 − 3k$.
> a) $18 − 9 = 9$: no.
> b) $18 − 18 = 0$: sí.
> c) $18 − 27 = −9$: no.
> Es la **b)**.
~ Si una fila es el doble, el triple… de otra, vale **0** sin hacer cuentas. Pasa con (2, 6) y (3, 9): la segunda es la primera por 1,5.
! Si multiplicas por 2 una matriz 3 × 3, el determinante se multiplica por $2^3 =$ **8**, no por 2.
### 1.6 Inversa
En una 2 × 2, la receta es: los de la diagonal **cambian de sitio**, los otros dos **cambian de signo** y todo se **divide entre el determinante**.
@ t-inv
En el test, multiplica la **primera fila** de A por la primera columna de cada opción. Tiene que dar **1**.
> «¿Cuál es la inversa de $A = ⟦4 3;2 2⟧$?»
> a) $⟦1 −1,5;−1 2⟧$
> b) $⟦2 −3;−2 4⟧$
> c) $⟦−1 1,5;1 −2⟧$
> La primera fila de A es (4, 3).
> a) $4·1 + 3·(−1) = 1$: sí.
> b) $4·2 + 3·(−2) = 2$: no. Se olvidó de dividir.
> c) $4·(−1) + 3·1 = −1$: no.
> Es la **a)**. Si dos opciones dieran 1, mira la segunda columna: tiene que dar **0**.
Si la matriz es 3 × 3 y solo piden un número, son cuatro pasos: **da la vuelta** a la posición, **tacha** esa fila y esa columna, pon el **signo** y **divide** entre el determinante.
@ t-adj
~ Signo: suma la fila y la columna. Si sale par, **más**; si sale impar, **menos**. Para la fila 1, columna 2, $1 + 2 = 3$: impar, menos.
! Si el determinante es 0, **no hay inversa**.
### 1.7 Hallar la matriz X
Si piden X en $A·X = B$, multiplica **A por cada opción** y mira si sale **B**.
> «Con $A = ⟦2 1;1 1⟧$ y $B = ⟦5;3⟧$, ¿qué X cumple $A·X = B$?»
> a) $⟦1;2⟧$
> b) $⟦2;1⟧$
> c) $⟦3;−1⟧$
> Pruebas una por una:
> a) Arriba $2·1 + 1·2 = 4$, y tenía que dar 5: no.
> b) Arriba $2·2 + 1·1 = 5$. Abajo $2 + 1 = 3$: sí.
> c) Arriba $6 − 1 = 5$, bien. Abajo $3 − 1 = 2$, y tenía que dar 3: no.
> Es la **b)**.
Con letras, la inversa se pone en **el mismo lado** en el que estaba A. De $A·X = B$ sale $X = A^{−1}·B$. De $X·A = B$ sale $X = B·A^{−1}$.
### 1.8 Rango
El rango es cuántas filas aportan algo nuevo. Busca las que **sobran**: una repetida, el doble de otra o la suma de otras dos. El rango son **las que quedan**.
> «¿Qué rango tiene $⟦1 2 3;2 4 6;0 1 1⟧$?»
> a) 1
> b) 2
> c) 3
> La segunda fila es el doble de la primera: sobra.
> Quedan (1, 2, 3) y (0, 1, 1), que no son múltiplos. El rango es 2: es la **b)**.
~ El rango nunca pasa del **menor** de los dos tamaños. Una matriz 2 × 5 tiene rango 2 como mucho.
### 1.9 Rango con una letra
Mete el valor de las opciones y mira si alguna fila pasa a sobrar. En una matriz cuadrada, eso ocurre cuando el determinante es **0**.
> «¿Para qué $k$ tiene rango 2 la matriz $⟦1 2;3 k⟧$?»
> a) $k = 6$
> b) $k ≠ 6$
> c) Para cualquiera
> Con 6, la segunda fila es (3, 6), el triple de (1, 2): sobra y el rango es 1. La a) y la c), fuera.
> Es la **b)**.
! Mira qué rango piden. El valor suelto, como $k = 6$, es el de rango **menor**; todos los demás dan el rango máximo.

## Tema 2. Sistemas | 3 | 32/9 32/10 32/11 32/12 32/13 32/14 32/15
### 2.1 Del texto a la ecuación
No pienses en letras. **Inventa números** que cumplan la frase y mételos en cada opción.
> «Compra el triple de pan, $x$, que de leche, $z$.»
> a) $z = 3x$
> b) $x = 3z$
> c) $x = z + 3$
> Inventas: 2 de leche y 6 de pan. Entonces $z = 2$ y $x = 6$.
> a) $2 = 18$: no.
> b) $6 = 6$: sí.
> c) $6 = 5$: no.
> Es la **b)**. El 3 va con el **pequeño**, para igualarlo al grande.
### 2.2 Cuántas soluciones tiene
Con dos ecuaciones, divide cada número de abajo entre el que tiene **encima**: los de $x$, los de $y$ y los sueltos.
| Sistema | Divisiones | Soluciones |
| $⟪2x + 3y = 5;4x + y = 7⟫$ | 2 y 0,33: los de $x$ e $y$ son distintos | **Una** |
| $⟪2x + 3y = 5;4x + 6y = 10⟫$ | 2, 2 y 2: los tres iguales | **Infinitas** |
| $⟪2x + 3y = 5;4x + 6y = 7⟫$ | 2, 2 y 1,4: solo falla el suelto | **Ninguna** |
@ m2-rectas
Si te hablan de rangos, compara el de la matriz de las letras con el de la matriz ampliada, que lleva también los números sueltos:
- **Distintos:** ninguna solución.
- **Iguales**, y tantos como incógnitas: una.
- **Iguales**, pero menos que incógnitas: infinitas.
### 2.3 Sistema con una letra
Son las mismas divisiones. Busca el valor **raro**, el que hace iguales las de $x$ e $y$. Con ese pasa algo especial; con todos los demás hay una sola solución.
> «¿Cuándo tiene una sola solución $⟪x + 2y = 3;2x + my = 6⟫$?»
> a) $m = 4$
> b) $m ≠ 4$
> c) Nunca
> Con $m = 4$, las divisiones son 2, 2 y 2: infinitas soluciones. La a), fuera.
> Con otro, por ejemplo $m = 0$, son 2 y 0: distintas, una solución. La c), fuera.
> Es la **b)**.
~ «Una sola solución» suele llevar **≠**. «Ninguna» e «infinitas», **=**.
### 2.4 Tres incógnitas
Mete los tres números en las ecuaciones, de una en una. En cuanto falle **una**, esa opción está fuera.
> «Resuelve $⟪x + y + z = 6;x − y = 1;x + 2z = 8⟫$.»
> a) (1, 2, 3)
> b) (2, 1, 3)
> c) (3, 2, 1)
> La primera la cumplen todas. Segunda: a) da $−1$: fuera. b) y c) dan 1.
> Tercera: b) $2 + 6 = 8$: sí. c) $3 + 2 = 5$: fuera.
> Es la **b)**.
Si haces Gauss, mira la última fila. $0 = 0$ quiere decir que una ecuación **sobraba**. $0 = 5$ es imposible: **no hay solución**.
### 2.5 Cuando solo piden una letra: Cramer
Cambia la columna **de esa letra** por la de los resultados, calcula el determinante y divídelo entre el determinante **original**.
@ t-cramer
> Es $⟪2x + y = 7;3x − y = 8⟫$ y piden la $y$.
> Original: $2·(−1) − 1·3 = −5$.
> Con la columna cambiada: $2·8 − 7·3 = −5$.
> $y = [−5/−5] =$ **1**.
! La que se cambia es la columna de la letra que **piden**. Si cambias la otra, sale la $x$, que también está entre las opciones.
### 2.6 Soluciones con t
La $t$ es un número libre: cada valor da una solución distinta. Así que dale tú uno. Pon **$t = 1$** en cada opción y mete los números en las ecuaciones.
> «Soluciones de $⟪x + y + z = 5;y − z = 1⟫$.»
> a) $(4 − 2t, 1 + t, t)$
> b) $(4 − 2t, t, 1 + t)$
> c) $(5 − 2t, 1 + t, t)$
> Pruebas una por una:
> a) Con $t = 1$ es (2, 2, 1). Suma 5 y $2 − 1 = 1$: sí.
> b) Es (2, 1, 2). Suma 5, pero $1 − 2 = −1$: no.
> c) Es (3, 2, 1). Suma 6: no.
> Es la **a)**. Si quedaran dos, pruebas también $t = 0$.
~ Si todas las ecuaciones están igualadas a 0, siempre hay al menos una solución: **todo ceros**.
### 2.7 Precios y beneficio
Prueba los precios de cada opción con **un solo mes**. Si no da los ingresos de ese mes, fuera. Las que queden, con el otro mes.
> «Un mes vende 10 básicos y 5 completos e ingresa 700 €. Otro, 20 básicos y 4 completos e ingresa 920 €. ¿Precio del básico y del completo?»
> a) 30 € y 80 €
> b) 80 € y 30 €
> c) 40 € y 60 €
> Primer mes: a) $300 + 400 = 700$, bien. b) $800 + 150 = 950$: fuera. c) $400 + 300 = 700$, bien.
> Segundo mes: a) $600 + 320 = 920$: sí. c) $800 + 240 = 1040$: no.
> Es la **a)**. La b) tiene los precios cambiados de orden.
Para el beneficio, primero lo que deja cada unidad: precio **menos** coste. Después, por las unidades. Con un precio de 30 €, un coste de 18 € y 10 unidades: $(30 − 18)·10 = 120$ €.

## Tema 3. Vectores | 3 | 33/0 33/1 33/2 33/3 33/4 33/5
### 1.1 Operar con vectores
Un vector es una flecha y sus números dicen cuánto avanza en cada dirección. Se opera **el primero con el primero y el segundo con el segundo**.
@ m3-suma
> $2·(1, 3) − (0, 4)$. El 2 multiplica a **los dos**: (2, 6). Restas: $(2 − 0, 6 − 4) =$ **(2, 2)**.
### 1.2 Combinación lineal
Es formar un vector sumando otros, cada uno multiplicado por un número. Haz la suma de cada opción. Empieza por la **primera** componente, que ya descarta; después comprueba la segunda.
> «Con $u = (1, 3)$ y $v = (3, −1)$, ¿cómo se forma (7, 1)?»
> a) $2u + v$
> b) $u + 2v$
> c) $4u + v$
> Pruebas una por una:
> a) Primera: $2 + 3 = 5$, y tenía que ser 7: no.
> b) Primera: $1 + 6 = 7$. Segunda: $3 − 2 = 1$: sí.
> c) Primera: $4 + 3 = 7$, bien. Segunda: $12 − 1 = 11$: no.
> Es la **b)**.
! No pares en la primera componente: tienen que cuadrar **todas**.
### 1.3 Se puede o no, según k
Con dos vectores que apuntan a sitios distintos llegas a cualquier punto. Falla cuando uno es **múltiplo** del otro. Para hallar ese valor, divide las componentes de uno entre las del otro.
> «¿Para qué $k$ **no** se puede formar (1, 5) con (1, 2) y (3, k)?»
> a) $k = 6$
> b) $k ≠ 6$
> c) $k = 2$
> La primera componente es $[3/1] = 3$ veces mayor. Para que sea múltiplo, la segunda también: $k = 2·3 = 6$.
> Con 6, los dos van por la misma recta, y (1, 5) no está en ella. Es la **a)**.
! Lee si pone «no». «¿Cuándo **no** se puede?» pide el número suelto, como $k = 6$. «¿Cuándo se puede?» pide **todos los demás**, $k ≠ 6$.
### 1.4 Dependientes o independientes
Dependientes quiere decir que **uno sobra**: se saca de los demás. Busca un múltiplo, una suma de otros o el vector cero.
> «¿Qué vectores son dependientes?»
> a) (1, 2) y (2, 1)
> b) (1, 3) y (2, 6)
> c) (1, 0) y (0, 1)
> En la b), el segundo es el doble del primero. En las otras no hay ningún múltiplo. Es la **b)**.
Con la cuenta, ponlos en filas y calcula el determinante: si da 0, **dependientes**.
~ Cuatro vectores de tres números son **siempre** dependientes: sobran, porque con tres basta.
### 1.5 Base
Una base son los vectores **justos**: ni faltan ni sobran. Primero **cuenta**: hacen falta 2 si tienen dos números y 3 si tienen tres. Después mira que ninguno sobre: el determinante **no puede ser 0**.
@ t-base
> «¿Para qué $k$ forman base (2, 1) y (4, k)?»
> a) $k = 2$
> b) $k ≠ 2$
> c) Para cualquiera
> Con $k = 2$ sale (4, 2), el doble de (2, 1): no es base. La a) y la c), fuera.
> Es la **b)**. Con la cuenta: $2k − 4 = 0$ da $k = 2$, y te quedas con **todos los demás**.
! El número que calculas es el que **estropea** la base. Por eso la respuesta lleva ≠.
### 1.6 Subespacios
Prueba el vector **cero**. Si no cumple la condición, no es subespacio. Después desconfía de las letras al cuadrado, de las letras multiplicadas entre sí y de los números sueltos.
> «¿Cuál es un subespacio de ℝ²?»
> a) $x + y = 0$
> b) $x + y = 1$
> c) $x·y = 0$
> Con (0, 0), la b) da $0 = 1$: fuera.
> En la c), (1, 0) y (0, 1) cumplen, pero su suma, (1, 1), no: fuera.
> Es la **a)**.

## Tema 3. Coordenadas y aplicaciones | 3 | 33/6 33/7 33/8 33/9
### 2.1 De la base B a la canónica
Las coordenadas son una **receta**: cuánto coges de cada vector de la base. Multiplica cada coordenada por **su vector** y suma.
> «$B$ es {(1, 2), (−1, 1)} y las coordenadas en $B$ son (3, 2). ¿Qué vector es?»
> a) (1, 8)
> b) (3, 2)
> c) (5, 8)
> 3 del primero y 2 del segundo: $3·(1, 2) + 2·(−1, 1)$.
> Primera componente: $3 − 2 = 1$. Ya solo queda la **a)**. Segunda: $6 + 2 = 8$.
### 2.2 De la canónica a la base B
Ahora te dan el vector y piden la receta. Haz la misma cuenta de antes con **cada opción** y mira cuál devuelve el vector.
> «Con la misma $B$, ¿qué coordenadas tiene (1, 8)?»
> a) (2, 3)
> b) (3, 2)
> c) (1, 8)
> Pruebas una por una:
> a) Primera componente: $2 − 3 = −1$: no.
> b) $3 − 2 = 1$ y $6 + 2 = 8$: sí.
> c) $1 − 8 = −7$: no.
> Es la **b)**. La a) tiene los mismos números en otro **orden**.
### 3.1 Matriz de una aplicación
Cada componente de la fórmula es una **fila**. Escribe los números que llevan la $x$, la $y$ y la $z$, en ese orden. Si falta una letra, pon un **0**.
@ m3-aplicacion
> «¿Qué matriz tiene $f(x, y, z) = (2x − z, y + 3z)$?»
> a) $⟦2 0 −1;0 1 3⟧$
> b) $⟦2 0;0 1;−1 3⟧$
> c) $⟦2 −1 0;1 3 0⟧$
> Tamaño: dos componentes y tres letras, así que 2 filas y 3 columnas. La b) es la traspuesta: fuera.
> Primera fila: 2 de la $x$, 0 de la $y$, −1 de la $z$. La c) no dejó el hueco de la $y$: fuera.
> Es la **a)**.
### 3.2 Imagen y núcleo
La **imagen** de un vector es lo que sale al meterlo: cambias cada letra por su número. El **núcleo** son los vectores que dan **todo 0**.
> «¿Qué vector está en el núcleo de $f(x, y) = (x − 2y, 2x − 4y)$?»
> a) (1, 2)
> b) (2, 1)
> c) (−2, 1)
> Pruebas una por una:
> a) $1 − 4 = −3$: no.
> b) $2 − 2 = 0$ y $4 − 4 = 0$: sí.
> c) $−2 − 2 = −4$: no.
> Es la **b)**.
> Y la imagen de (3, 1) es $(3 − 2, 6 − 4) = (1, 2)$.

## Tema 3. Valores y vectores propios | 3 | 33/10 33/11 33/12 33/13 33/14 33/15
### 4.1 La idea
Un vector propio es el que, al multiplicarlo por la matriz, sale **él mismo estirado**. Cuántas veces se estira es el valor propio. Para hallarlo, multiplica **A por el vector** y divide lo que sale entre el vector.
@ m3-propio
> «(1, 1) es vector propio de $⟦2 1;0 3⟧$. ¿De qué valor propio?»
> a) 1
> b) 2
> c) 3
> $A·v$: arriba $2 + 1 = 3$, abajo $0 + 3 = 3$. Sale (3, 3), que es 3 veces (1, 1).
> Es la **c)**.
### 4.2 Polinomio característico
En una 2 × 2 no hay que desarrollar nada: $λ^2$, **menos** la suma de la diagonal por $λ$, **más** el determinante.
@ t-traza
> «¿Cuál es el polinomio característico de $⟦4 1;2 3⟧$?»
> a) $λ^2 − 7λ + 10$
> b) $λ^2 + 7λ + 10$
> c) $λ^2 − 7λ + 14$
> La suma es 7 y entra restando: la b), fuera.
> El determinante es $12 − 2 = 10$: la c), que sumó, fuera.
> Es la **a)**.
### 4.3 Valores propios
Dos comprobaciones rápidas: **sumados** dan la suma de la diagonal y **multiplicados** dan el determinante.
> «¿Cuáles son los valores propios de $⟦4 1;2 3⟧$?»
> a) 1 y 6
> b) 2 y 5
> c) −2 y −5
> Tienen que sumar 7 y multiplicar 10.
> a) Suman 7, pero multiplican 6: no.
> b) Suman 7 y multiplican 10: sí.
> c) Suman −7: no.
> Es la **b)**.
~ Si debajo de la diagonal todo son ceros, los valores propios son los números de la **diagonal**. Lo mismo si los ceros están encima.
### 4.4 Vectores propios
Multiplica A por cada opción. La buena sale **multiplicada por su valor propio**.
> «¿Qué vector propio de $⟦4 1;2 3⟧$ corresponde a $λ = 5$?»
> a) (1, 1)
> b) (1, 2)
> c) (1, −2)
> Pruebas una por una:
> a) Sale $(4 + 1, 2 + 3) = (5, 5)$, 5 veces (1, 1): sí.
> b) Sale (6, 8), que no es múltiplo de (1, 2): no es propio.
> c) Sale (2, −4), 2 veces (1, −2): es propio, pero de $λ = 2$.
> Es la **a)**. También valdrían (2, 2) o (−1, −1): cualquier múltiplo.
### 4.5 ¿Es diagonalizable?
Mira si los valores propios se repiten. Si son **distintos**, sí. Si la matriz es **simétrica**, también, sin mirar nada más. Si alguno se repite, hay que comprobarlo.
@ m3-arbol
> «¿Cuál **no** es diagonalizable?»
> a) $⟦2 5;0 4⟧$
> b) $⟦1 7;7 2⟧$
> c) $⟦3 1;0 3⟧$
> Pruebas una por una:
> a) Valores 2 y 4, distintos: lo es.
> b) Es simétrica: lo es.
> c) Valor 3 repetido, y no es una matriz diagonal: no lo es.
> Es la **c)**.
~ En una 2 × 2 con el valor repetido, solo es diagonalizable si **ya es diagonal**, como $⟦3 0;0 3⟧$.
### 4.6 Reparto a largo plazo
Si cada mes se mueve la misma parte de clientes, al final el reparto se queda quieto. La parte de A es lo que **entra** en A, dividido entre lo que entra más lo que **sale**.
@ m3-markov
> «¿Cómo se reparten A y B a largo plazo?»
> a) 50 % y 50 %
> b) 60 % y 40 %
> c) 40 % y 60 %
> En A entra un 30 % y sale un 20 %: $[0,3/0,3 + 0,2] = 0,6$. Es la **b)**.
> Compruébalo: A se queda con $0,8·0,6 = 0,48$ y recibe $0,3·0,4 = 0,12$. Suma 0,6, lo mismo que tenía.
! El reparto del principio **no influye**. Suelen dártelo para despistar.

## Tema 4. Leer funciones y dominio | 3 | 34/0 34/1 34/2
### 1.1 Un dibujo y tres fórmulas
Mira dónde corta la curva al eje **vertical**. Esa altura es **$f(0)$**: pon $x = 0$ en cada fórmula. Si empatan, coge otro punto fácil del dibujo.
@ m4-lectura
> «¿Qué función es la del dibujo?»
> a) $x^2 − 4x + 1$
> b) $x^2 − 4x − 1$
> c) $x^2 + 4x + 1$
> Con $x = 0$ tiene que dar 1. La b) da $−1$: fuera.
> Otro punto, el (2, −3): a) $4 − 8 + 1 = −3$: sí. c) $4 + 8 + 1 = 13$: no.
> Es la **a)**.
### 1.2 Dominio
El dominio son los números que puedes meter **sin que dé error**. Solo hay tres errores posibles: dividir entre **0**, la raíz de un **negativo** y el logaritmo de **0 o de un negativo**.
@ m4-dominio
> «¿Dominio de $[√(x − 2)/x − 5]$?»
> a) $x > 2$
> b) $x ≥ 2$, menos el 5
> c) Todos menos el 5
> Pruebas el 0: $√(−2)$, error. La c), que lo incluye, fuera.
> Pruebas el borde, el 2: $[0/−3] = 0$, sin error. Tiene que estar, así que la a), fuera.
> Es la **b)**. El 5 no entra porque abajo daría 0.
~ Raíz de 0, **sí** existe. Dividir entre 0, **no**. Logaritmo de 0, **no**.
### 1.3 Dominio cuando hay dos funciones
En $f(g(x))$, mete el número primero en **$g$** y lo que salga, en **$f$**. Si alguna de las dos da error, ese número está fuera. Da igual **cuánto** salga: solo importa que se pueda.
@ m4-cadena
> «$g(x) = x − 4$ y $f(x) = √(x)$. ¿Dominio de $f(g(x))$?»
> a) $x ≥ 0$
> b) $x ≥ 4$
> c) $x > 4$
> Con 0: $g$ da $−4$ y su raíz no existe. La a), fuera.
> Con 4: $g$ da 0 y su raíz es 0. Se puede, así que el 4 entra: la c), fuera.
> Es la **b)**.
! No simplifiques antes de mirar. $[x^2/x]$ parece $x$, pero el 0 sigue fuera: al principio está dividiendo.

## Tema 4. Componer e invertir | 3 | 34/3 34/4
### 2.1 Una función dentro de otra
En $f(g(x))$ empieza siempre por la que está **pegada a la $x$**. Prueba con $x = 1$: mételo en $g$, el resultado en $f$, y compara con las opciones.
@ m4-composicion
> «$g(x) = 2x − 3$ y $f(x) = x^2 + 1$. ¿Cuánto es $f(g(x))$?»
> a) $(2x − 3)^2 + 1$
> b) $2x^2 − 1$
> c) $4x^2 − 8$
> Con $x = 1$: $g$ da $−1$, y $f(−1) = 1 + 1 = 2$.
> a) $(−1)^2 + 1 = 2$: sí.
> b) $2 − 1 = 1$: no. Es $g(f(x))$, el orden contrario.
> c) $4 − 8 = −4$: no. Perdió el término del medio.
> Es la **a)**.
Con la cuenta, cambias la $x$ de $f$ por **todo** $g(x)$, con paréntesis, y **para ahí**. Como no hay ningún «= 0», no se resuelve nada.
### 2.2 Función inversa
La inversa **deshace** lo que hace la función. Mete un número en $f$ y el resultado en cada opción: la buena **te devuelve** el número del principio.
@ t-inverf
> «¿Cuál es la inversa de $f(x) = 3x + 1$?»
> a) $[x − 1/3]$
> b) $[1/3x + 1]$
> c) $3x − 1$
> $f(2) = 7$. Ahora metes el 7:
> a) $[6/3] = 2$: sí, vuelve al 2.
> b) $[1/22]$: no. Es «1 entre $f$», que es otra cosa.
> c) 20: no.
> Es la **a)**. Con la cuenta: $y = 3x + 1$, y despejas la $x$.
! $f^{−1}$ es la inversa; no es «1 entre $f$».

## Tema 4. Rectas, curvas y empresa | 3 | 34/5 34/6 34/7 34/8 34/9
### 3.1 Rectas
La pendiente es el número que lleva la $x$ cuando la **$y$ está sola**. Hay dos comprobaciones: la **pendiente** y que **pase por el punto**.
- **Paralelas:** pendientes **iguales**.
- **Perpendiculares:** multiplicadas dan **−1**. Le das la vuelta al número y le cambias el signo: de 2 pasas a $−[1/2]$.
@ t-rectas
> «¿Qué recta es perpendicular a $y = 2x + 1$ y pasa por (2, 1)?»
> a) $y = 2x − 3$
> b) $y = −[1/2]x + 2$
> c) $y = −[1/2]x + 1$
> La pendiente tiene que ser $−[1/2]$. La a) tiene 2, es paralela: fuera.
> Punto: con $x = 2$ tiene que salir 1. b) $−1 + 2 = 1$: sí. c) $−1 + 1 = 0$: no.
> Es la **b)**.
~ Con dos puntos, la pendiente es lo que **sube** entre lo que **avanza**. De (1, 5) a (3, 9) sube 4 y avanza 2: pendiente 2.
! En $3x + 2y = 8$ la pendiente no es 3. Despejas, $y = 4 − 1,5x$, y es **−1,5**.
### 3.2 Parábolas
El vértice es la punta. Su $x$ se calcula con esta fórmula, y su altura, **metiendo esa $x$** en la función.
$$ x = [−b/2·a]
@ m4-parabola
> «¿Cuál es el vértice de $y = x^2 − 6x + 5$?»
> a) (3, −4)
> b) (−3, 32)
> c) (6, 5)
> $x = [6/2] = 3$. Ya solo queda la **a)**. Altura: $9 − 18 + 5 = −4$.
> La b) olvidó que $−b$ cambia el signo del $−6$.
~ Con $x^2$ **positivo** es una U y el vértice es el **mínimo**. Con $x^2$ negativo está boca abajo y es el **máximo**.
### 3.3 La x en el exponente
Con la calculadora, **sustituye** cada opción.
> «Resuelve $2^{x + 1} = 16$.»
> a) 3
> b) 7
> c) 8
> Pruebas una por una:
> a) $2^4 = 16$: sí.
> b) $2^8 = 256$: no.
> c) $2^9 = 512$: no.
> Es la **a)**.
! Un 1 que suma en el exponente **multiplica** fuera: $2^{x + 1} = 2·2^x$. No es $2^x + 1$.
### 3.4 Ecuaciones con logaritmos
Antes de calcular, descarta las opciones que dejen **0 o un negativo** dentro de un logaritmo. Las que queden, sustitúyelas.
> «Resuelve $ln(x) + ln(x − 3) = ln(4)$.»
> a) −1
> b) 4
> c) 4 y −1
> Con $−1$ tendrías $ln(−1)$, que no existe. La a) y la c), fuera.
> Es la **b)**. Compruébalo: $ln(4) + ln(1) = ln(4) + 0$.
> La cuenta da los dos números; el $−1$ hay que tirarlo.
### 3.5 Ingreso, coste y beneficio
**Inventa** que se vende una unidad, haz la cuenta a mano y mira qué fórmula da lo mismo.
> «Vende a 12 €, cada unidad cuesta 7 € y hay 100 € fijos. ¿Beneficio?»
> a) $5x − 100$
> b) $5x + 100$
> c) $19x − 100$
> Con una unidad: cobra 12, paga 7 y paga 100. Queda $12 − 7 − 100 = −95$.
> a) $5 − 100 = −95$: sí.
> b) 105: no.
> c) $−81$: no.
> Es la **a)**.
Umbral de rentabilidad: cuántas hay que vender para no perder. Son los costes fijos **entre** lo que deja cada unidad: $[100/5] = 20$ unidades.
! El coste fijo también se **resta**. Al quitar el paréntesis de los costes, es el signo que más se olvida.

## Tema 4. Límites y continuidad | 3 | 34/10 34/11 34/12 34/13 34/14
### 4.1 Límite en infinito
Pregunta a qué número se acerca cuando la $x$ es enorme. Pon **1000** y redondea. También puedes comparar el exponente más alto de arriba con el de abajo:
| Quién gana | Ejemplo | Con 1000 | Límite |
| Empate | $[3x^2 + 5/x^2 − 1]$ | 3,00001 | **3**, los números de delante divididos |
| El de abajo | $[5x/x^2 + 1]$ | 0,005 | **0** |
| El de arriba | $[x^2/x + 1]$ | 999 | **∞** |
### 4.2 Cuando sale 0/0
Que salga 0 entre 0 no quiere decir que no haya límite: falta mirar **al lado**. Pon un número muy cercano.
> «¿Límite de $[x^2 − 9/x − 3]$ en 3?»
> a) 0
> b) 6
> c) No existe
> Con 3,001: arriba $9,006001 − 9 = 0,006001$ y abajo 0,001. Da 6,001.
> Es la **b)**.
> Con la cuenta: arriba es $(x − 3)·(x + 3)$. Tachas $(x − 3)$, queda $x + 3$ y pones 3.
! Si sale un número distinto de 0 entre 0, como $[5/0]$, se va a **infinito**. Con 3,001, $[5/x − 3]$ da 5000.
### 4.3 Límites con raíces
Impresionan, pero la **calculadora** los saca igual.
> «¿Límite de $√(x^2 + 6x) − x$ en infinito?»
> a) 0
> b) 3
> c) ∞
> Con 1000: $√(1006000) = 1002,996$. Le restas 1000 y queda 2,996.
> Se acerca a 3: es la **b)**.
Con la cuenta se multiplica arriba y abajo por el **conjugado**: lo mismo, con el signo del medio cambiado. El de $√(x^2 + 6x) − x$ es $√(x^2 + 6x) + x$.
### 4.4 ¿Es continua?
Continua es que puedes dibujarla **sin levantar el lápiz**. Si está hecha de dos trozos, mete el punto de corte en **los dos**. Tienen que dar **lo mismo**.
> $f(x) = 2x + 1$ antes de 2, y $f(x) = x^2 + 1$ desde 2.
> El corte es 2. Primer trozo: $4 + 1 = 5$. Segundo: $4 + 1 = 5$.
> Coinciden: es **continua**. Si uno diera 5 y otro 7, habría un salto.
@ m4-continuidad
### 4.5 Hallar a y b para que sea continua
Es lo mismo al revés: **igualas** los dos trozos en el punto de corte y despejas la letra. O metes cada opción.
> «$f(x) = ax + 1$ hasta 2, y $f(x) = x + 5$ después. ¿Qué $a$ la hace continua?»
> a) 2
> b) 3
> c) 4
> El segundo trozo en 2 da 7. El primero, $2a + 1$, tiene que dar 7.
> a) 5: no.
> b) 7: sí.
> c) 9: no.
> Es la **b)**.
~ Con dos letras hay dos cortes, y cada corte da **una ecuación**. Empieza por el corte en el que solo haya una letra.

## Tema 5. Derivar | 3 | 35/0 35/1 35/2 35/3 35/4 35/5
### 1.1 Qué te dice una derivada
$f(3)$ es la **altura** de la curva en 3. $f'(3)$ es su **inclinación**: cuánto sube por cada paso. Positiva, **sube**; negativa, **baja**; 0, está plana.
@ m5-derivada
> Un coste con $f(3) = 10$ y $f'(3) = 2$. Fabricar 3 cuesta 10, y la siguiente unidad añade unos 2. Así que fabricar 4 costará **unos 12**.
### 1.2 Reglas básicas
El exponente **baja multiplicando** y se le quita **1**. Las fracciones y las raíces, antes, se escriben como potencias.
| Función | Derivada |
| $x^3$ | $3x^2$ |
| $5x$ | 5 |
| 7 | 0 |
| $e^x$ | $e^x$ |
| $ln(x)$ | $[1/x]$ |
| $√(x) = x^{1/2}$ | $[1/2·√(x)]$ |
> «¿Cuál es la derivada de $[4/x^2]$?»
> a) $−[8/x^3]$
> b) $−[8/x]$
> c) $[8/x^3]$
> La escribes $4x^{−2}$. Baja el $−2$ y da $−8$. El exponente pasa a $−3$.
> Es la **a)**. Con la calculadora en $x = 2$ sale $−0,999$; la a) da $−1$, la b), $−4$, y la c), 1.
! A $−2$ le quitas 1 y queda **−3**, no −1.
### 1.3 Producto, cociente y cadena
Aquí manda la forma. ¿Dos funciones multiplicadas, una dividida entre otra, o una **dentro** de otra?
$$ (f·g)' = f'·g + f·g' ;; ([f/g])' = [f'·g − f·g'/g^2]
Si hay algo dentro, es la cadena: derivas por fuera y **multiplicas por la derivada de lo de dentro**.
> «¿Cuál es la derivada de $(3x + 1)^5$?»
> a) $5(3x + 1)^4$
> b) $15(3x + 1)^4$
> c) $15x^4$
> Por fuera: $5(3x + 1)^4$. Lo de dentro, $3x + 1$, tiene derivada 3. Multiplicas: $15(3x + 1)^4$.
> Es la **b)**. La a) olvidó el 3 de dentro: es la trampa de siempre.
> Un producto: la derivada de $x·e^x$ es $1·e^x + x·e^x$.
### 1.4 Derivada en un punto
Solo piden un número, así que puedes usar la calculadora. Con la cuenta, primero **derivas** y después **sustituyes**.
> «$f(x) = x^3 − 2x$. ¿Cuánto vale $f'(2)$?»
> a) 4
> b) 10
> c) 12
> Derivas: $3x^2 − 2$. Pones 2: $12 − 2 = 10$. Es la **b)**.
> Con la calculadora: $[4,010006 − 4/0,001] = 10,006$.
> La a) es $f(2)$, sin derivar. La c) olvidó el $−2$.
### 1.5 Derivada con una letra k
Trata la $k$ como **un número cualquiera**. Derivas, sustituyes la $x$ y miras qué $k$ cumple.
> «$f(x) = kx^2 + 3x$ y $f'(1) = 7$. ¿Cuánto vale $k$?»
> a) 2
> b) 4
> c) 7
> Derivada: $2kx + 3$. En 1: $2k + 3$, que tiene que dar 7.
> a) $4 + 3 = 7$: sí. Es la **a)**.
! Si piden que sea positiva o negativa, te queda una desigualdad. Al dividir entre un negativo se da la **vuelta**: de $−2k > 6$ sale $k < −3$.
### 1.6 Derivada implícita
Se usa cuando la $y$ no está despejada. Derivas los dos lados y, cada vez que derives una $y$, añades **$y'$**. Después despejas $y'$.
> «$x^2 + y^2 = 25$. ¿Cuánto vale $y'$ en (3, 4)?»
> a) $−[3/4]$
> b) $[3/4]$
> c) $−[4/3]$
> Derivas: $2x + 2y·y' = 0$. El 25 es un número y da 0.
> Pones el punto: $6 + 8y' = 0$, así que $y' = −[6/8] = −[3/4]$. Es la **a)**.

## Tema 5. Tangente, Taylor y elasticidad | 3 | 35/6 35/7 35/8 35/9
### 2.1 Recta tangente
Es la recta que roza la curva en un punto. Dos filtros: tiene que **pasar por el punto** y su pendiente tiene que ser **la derivada en ese punto**.
@ t-tangente
> «¿Tangente a $f(x) = x^2$ en $x = 1$?»
> a) $y = 2x − 1$
> b) $y = 2x + 1$
> c) $y = x$
> Punto: $f(1) = 1$. Con $x = 1$ tiene que salir 1. La b) da 3: fuera.
> Pendiente: $f'(x) = 2x$, y en 1 vale 2. La c) tiene 1: fuera.
> Es la **a)**.
! La pendiente es un **número**. Si la opción lleva $2x·(x − 1)$, olvidaron sustituir.
### 2.2 Polinomio de Taylor
Es una parábola que imita a la función cerca de un punto. Sus tres números salen directos: el suelto es **$f(a)$**, el de $(x − a)$ es **$f'(a)$** y el de $(x − a)^2$ es **la mitad** de $f''(a)$.
@ m5-taylor
> «¿Taylor de grado 2 de $e^{2x}$ en 0?»
> a) $1 + 2x + 4x^2$
> b) $1 + 2x + 2x^2$
> c) $1 + x + [1/2]x^2$
> $f(0) = 1$. $f'(x) = 2e^{2x}$, que en 0 vale 2. $f''(x) = 4e^{2x}$, que en 0 vale 4, y su mitad es 2.
> Es la **b)**. La a) olvidó partir por la mitad.
### 2.3 Elasticidad
Dice cuánto cambia la cantidad, en porcentaje, si el precio sube un 1 %. La derivada va **arriba** y la cantidad, **abajo**.
$$ E = p·[q'(p)/q(p)]
@ t-elast
> «$q = 100 − 2p$. ¿Elasticidad con $p = 20$?»
> a) −1,5
> b) −0,67
> c) 0,67
> $q = 100 − 40 = 60$ y la derivada es $−2$. Entonces $[20·(−2)/60] = −0,67$.
> Es la **b)**. La a) está al revés. La c) perdió el signo: si al subir el precio se compra menos, sale **negativa**.
~ Quita el signo y compara con 1. Más de 1, **elástica**: la gente reacciona mucho. Menos de 1, **inelástica**: reacciona poco.
### 2.4 Elasticidad con una condición
Te dan la elasticidad y piden el precio. Mete **cada precio** en la fórmula. «Unitaria» quiere decir que, sin el signo, vale **1**.
> «$q = 100 − 2p$. ¿Con qué precio es unitaria?»
> a) 20
> b) 25
> c) 50
> Pruebas una por una:
> a) $[20·2/60] = 0,67$: no.
> b) $q = 50$, y $[25·2/50] = 1$: sí.
> c) $q = 0$: no se puede dividir.
> Es la **b)**.

## Tema 5. Integrales | 3 | 35/10 35/11 35/12 35/13
### 3.1 Primitivas
Integrar es derivar al revés. Así que **deriva cada opción** y mira cuál da lo del enunciado.
> «¿Cuánto es $∫ (6x^2 − 4x) dx$?»
> a) $2x^3 − 2x^2 + C$
> b) $12x − 4 + C$
> c) $6x^3 − 4x^2 + C$
> Pruebas una por una:
> a) Su derivada es $6x^2 − 4x$: sí.
> b) Es 12: no. Derivó en vez de integrar.
> c) Es $18x^2 − 8x$: no. Olvidó dividir.
> Es la **a)**.
Con la cuenta, **suma 1** al exponente y **divide** entre el nuevo: $6x^2$ pasa a $[6x^3/3] = 2x^3$.
! $[1/x]$ no sigue la regla: su primitiva es **$ln|x|$**.
### 3.2 Integral con números
Calculas la primitiva. Metes el número de **arriba**, metes el de **abajo** y restas, en ese orden.
> «¿Cuánto es $∫_{−1}^2 3x^2 dx$?»
> a) 7
> b) 8
> c) 9
> La primitiva es $x^3$. Arriba: $2^3 = 8$. Abajo: $(−1)^3 = −1$.
> Restas: $8 − (−1) = 9$. Es la **c)**. La a) hizo $8 − 1$.
! Pon siempre el segundo resultado entre **paréntesis**. Si es negativo, acabas **sumando**.
### 3.3 Áreas
Casi siempre se saca descartando. Un área nunca es **negativa** y nunca mide más que el **rectángulo** que la encierra.
@ m5-area
> «¿Área entre $4 − x^2$ y el eje?»
> a) $−[32/3]$
> b) $[32/3]$
> c) 20
> La a) es negativa: fuera. El rectángulo mide $4·4 = 16$, y la c) lo supera: fuera.
> Es la **b)**.
~ Una parábola, entre sus dos cortes, ocupa **dos tercios** del rectángulo. Si mide 16, son $[2/3]·16 = [32/3]$.
Entre dos curvas, restas la de **arriba** menos la de **abajo**. Si se cruzan por el medio, se hace por partes.
### 3.4 Del marginal al total
Te dan el coste marginal y el coste fijo, y piden el coste total. Dos pruebas: al **derivar** la opción sale el marginal, y con **$x = 0$** sale el coste fijo.
> «Coste marginal $6x + 10$ y coste fijo 200. ¿Coste total?»
> a) $3x^2 + 10x$
> b) $3x^2 + 10x + 200$
> c) $6x^2 + 10x + 200$
> Con $x = 0$ tiene que dar 200. La a) da 0: fuera.
> Derivas la c): $12x + 10$, no es el marginal: fuera.
> Es la **b)**.

## Tema 6. Forma de la función | 3 | 36/0 36/1 36/2 36/3 36/4 36/5
### 1.1 Dónde sube y dónde baja
Elige un número que esté en unas opciones y en otras no. Mételo en **la derivada**. Positiva, ahí **crece**; negativa, **decrece**.
@ m6-signos
> «¿Dónde crece $f(x) = x^3 − 3x^2 − 9x + 4$?»
> a) Entre −1 y 3
> b) Antes de −1 y después de 3
> c) En todas partes
> $f'(x) = 3x^2 − 6x − 9$. Pruebas el 0: $−9$, negativa. Ahí baja.
> La a) y la c) contienen el 0: fuera. Es la **b)**.
> Fíjate: $f(0) = 4$ es positivo y, aun así, ahí la función baja.
! Mete el número en **$f'$**, no en $f$. Una función puede ser positiva y estar bajando.
### 1.2 Puntos de un polinomio
Para saber dónde puede haber picos y valles, mete cada número en la derivada: tiene que dar **0**.
@ m6-cuartica
> «¿Dónde se anula la derivada de $x^4 − 8x^2 + 3$?»
> a) −2, 0 y 2
> b) −2 y 2
> c) 0 y 4
> $f'(x) = 4x^3 − 16x$. Con 2: $32 − 32 = 0$. Con −2, también. Con 0, también.
> A la b) le falta el 0. En la c), con 4 sale $256 − 64 = 192$: fuera.
> Es la **a)**.
! No dividas entre $x$: se pierde la solución **0**. Saca factor común: $4x·(x^2 − 4) = 0$.
### 1.3 Máximos y mínimos
Dos pasos. Primero, **$f' = 0$** te dice dónde. Después, el signo de **$f''$** en ese punto te dice qué es: positiva, **mínimo**; negativa, **máximo**.
> «¿Dónde tiene un mínimo local $f(x) = x^3 − 12x$?»
> a) −2
> b) 2
> c) 0
> $f'(x) = 3x^2 − 12$. En 0 da $−12$: la c), fuera. En 2 y en −2 da 0.
> $f''(x) = 6x$. En 2 da 12, positiva: mínimo. En −2 da $−12$: máximo.
> Es la **b)**.
~ Positiva, cara contenta: la boca es una **U** y tiene el punto más bajo en el medio. Negativa, cara triste: el punto más **alto**.
! Si $f''$ también da 0, no decidas. Mira el signo de **$f'$** antes y después. En $x^3$, el 0 no es ni máximo ni mínimo.
### 1.4 Productos con potencias
No desarrolles $(x − 6)^4$. Calcula la función **en el punto** y **un poco a cada lado**, y compara las alturas.
> «¿Qué hay en $x = 6$ en $f(x) = (x − 1)·(x − 6)^4$?»
> a) Un máximo
> b) Un mínimo
> c) Ni una cosa ni la otra
> $f(6) = 0$. Con 5,9: $4,9·0,0001$, positivo. Con 6,1: $5,1·0,0001$, positivo.
> A los dos lados está más alta que en el 6: es un mínimo, la **b)**.
Con la cuenta, deriva y saca **factor común** $(x − 6)^3$. Así ves enseguida dónde vale 0.
### 1.5 Convexa, cóncava e inflexión
Todo lo decide **$f''$**. Positiva, **convexa**, forma de U. Negativa, **cóncava**, forma de ∩. En la inflexión vale **0** y además **cambia de signo**.
@ m6-concavidad
> «¿Dónde es convexa $f(x) = x^3 − 3x^2$?»
> a) Antes de 1
> b) Después de 1
> c) En todas partes
> $f''(x) = 6x − 6$. Pruebas el 0: $−6$, cóncava. La a) y la c), fuera.
> Es la **b)**, y en 1 hay un punto de inflexión.
! Que $f''$ valga 0 no basta. En $x^4$ vale 0 en el 0, pero no cambia de signo: no hay inflexión.
### 1.6 Hallar una letra para que haya un extremo o una inflexión
Traduce la palabra y mete el punto. **Extremo**, es decir, máximo o mínimo: **$f' = 0$**. **Inflexión**: **$f'' = 0$**.
> «¿Qué $a$ hace que $f(x) = x^3 + ax^2$ tenga una inflexión en 2?»
> a) −3
> b) −6
> c) 6
> Inflexión: segunda derivada. $f''(x) = 6x + 2a$. En 2: $12 + 2a = 0$, así que $a = −6$.
> Es la **b)**. La a) es la respuesta si pidieran un extremo: $f'(2) = 12 + 4a = 0$.

## Tema 6. Optimizar | 3 | 36/6 36/7 36/8 36/9 36/10 36/11 36/12
### 2.1 El mayor y el menor en un intervalo
No hace falta estudiar la función. Calcula **$f$** en todos los puntos que aparezcan, también en los **bordes**, y compara los resultados.
@ m6-absolutos
> «¿Dónde está el mínimo de $x^3 − 3x^2 − 9x + 4$ entre 0 y 5?»
> a) En 0
> b) En 3
> c) En 5
> $f(0) = 4$. $f(3) = 27 − 27 − 27 + 4 = −23$. $f(5) = 125 − 75 − 45 + 4 = 9$.
> El menor es $−23$: es la **b)**. Si preguntaran cuánto vale, sería −23.
> El máximo está en un borde, en 5.
! «¿**Dónde** está?» pide la $x$. «¿**Cuánto** vale?» pide $f$ en esa $x$.
### 2.2 Ingresos y beneficios
Calcula el **beneficio** con la cantidad de cada opción y quédate con la mayor. Beneficio es ingreso **menos** coste.
@ m6-beneficio
> «Ingreso $90x − 2x^2$ y coste $x^2 + 30x + 100$. ¿Qué cantidad da más beneficio?»
> a) 5
> b) 10
> c) 15
> El beneficio es $−3x^2 + 60x − 100$.
> a) $−75 + 300 − 100 = 125$.
> b) $−300 + 600 − 100 = 200$.
> c) $−675 + 900 − 100 = 125$.
> Es la **b)**. Con la cuenta: $−6x + 60 = 0$, así que $x = 10$.
> Si pidieran el beneficio, 200 €. Si pidieran el precio, el ingreso entre la cantidad: $[700/10] = 70$ €.
! Mira qué piden: la **cantidad**, el **precio** o el **beneficio**. Los tres números pueden estar en las opciones.
### 2.3 Coste medio mínimo
El coste medio es lo que sale cada unidad: el coste total **entre** la cantidad. Calcúlalo en cada opción y quédate con el **menor**.
> «$C(x) = 2x^2 + 6x + 200$. ¿Con cuántas unidades es mínimo el coste medio?»
> a) 5
> b) 10
> c) 20
> Pruebas una por una:
> a) Cuesta 280 en total; entre 5, 56 € cada una.
> b) Cuesta 460; entre 10, 46 €.
> c) Cuesta 1120; entre 20, 56 €.
> Es la **b)**.
Con la cuenta, divides cada término entre $x$, derivas e igualas a **0**.
### 2.4 Problema con texto
Hay una **condición** que se tiene que cumplir y algo que quieres que sea lo **mayor o lo menor** posible. Primero la condición: la opción que no la cumpla, fuera, aunque dé el mejor número.
@ m6-valla
> «Tienes 80 m de valla para tres lados. ¿Qué $x$ e $y$ dan más superficie?»
> a) 20 y 40
> b) 30 y 20
> c) 30 y 40
> Condición, $2x + y = 80$: a) $40 + 40 = 80$, bien. b) $60 + 20 = 80$, bien. c) $60 + 40 = 100$: no hay valla para tanto, fuera.
> Superficie: a) $20·40 = 800$. b) $30·20 = 600$.
> Es la **a)**.
Con la cuenta, despejas una letra en la condición, la metes en lo otro y derivas.
### 2.5 Repartir un presupuesto
Es lo mismo: la condición es gastar **justo** el presupuesto. De las que lo cumplen, la que produce más.
> «Con 90 €, $x$ cuesta 2 €, $y$ cuesta 3 € y produces $x·y^2$. ¿Qué compras?»
> a) 15 y 20
> b) 30 y 10
> c) 20 y 20
> Gasto: a) $30 + 60 = 90$. b) $60 + 30 = 90$. c) $40 + 60 = 100$: fuera.
> Producción: a) $15·400 = 6000$. b) $30·100 = 3000$.
> Es la **a)**.
Hay un atajo: reparte el **dinero** según los exponentes y divide cada parte entre su **precio**.
@ t-presup
! Lo que se reparte es el dinero, no las unidades. Falta siempre el último paso, **dividir entre el precio**.
### 2.6 Hallar la función con pistas
Traduce cada pista a una cuenta y empieza por la de **$x = 0$**, que es la más fácil: solo queda el número suelto.
: Pasa por (2, 3): **$f(2) = 3$**.
: Máximo o mínimo en 2: **$f'(2) = 0$**.
: Inflexión en 2: **$f''(2) = 0$**.
: Costes fijos de 5: en el beneficio, **$B(0) = −5$**, en negativo.
> «Costes fijos de 5, y beneficio máximo de 3 con 2 unidades. ¿Qué función es?»
> a) $−2x^2 + 8x − 5$
> b) $−2x^2 + 8x + 5$
> c) $2x^2 − 8x − 5$
> Con 0 tiene que dar $−5$: la b), fuera.
> Con 2 tiene que dar 3: a) $−8 + 16 − 5 = 3$: sí. c) $8 − 16 − 5 = −13$: no.
> Es la **a)**.
### 2.7 Leer el dibujo
Primero mira qué te han dibujado, **$f$** o **$f'$**. Donde $f$ tiene un pico o un valle, **$f'$ vale 0**. Donde $f$ sube, $f'$ está **por encima** del eje.
@ m6-lectura
> Si te enseñan solo el segundo dibujo, el de $f'$, y preguntan dónde tiene $f$ su máximo: busca dónde $f'$ corta el eje **bajando**, de positiva a negativa. Es en **−1**.
> En 3 lo corta subiendo: ahí $f$ tiene el mínimo.
! No contestes con el punto más bajo del dibujo de $f'$. Ese punto es la **inflexión** de $f$.
`;
