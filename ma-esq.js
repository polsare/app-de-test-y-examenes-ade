// Esquemas de Fundamentos de matemáticas para antes del examen. Mismas marcas que esq1.js.
ESQ[30]=String.raw`
# Matemáticas enteras de un vistazo
La asignatura hace dos cosas: resolver con tablas de números (matrices) y buscar lo mejor (funciones).
## El hilo de la asignatura | 3 |
% 1. Cuentas básicas: signos, fracciones, ecuaciones | 2. Matrices: ordenar datos y resolver sistemas | 3. Vectores: qué direcciones hay y cuáles no cambian | 4. Funciones: leerlas y ver dónde existen | 5. Derivadas: cuánto cambian | 6. Optimizar: el punto mejor

## ¿Qué prueba uso? | 3 |
¿ ¿Qué son las opciones?
→ Soluciones de una ecuación o un sistema: **sustituye** en el enunciado.
→ Una matriz: calcula **una casilla** en la que se diferencien.
→ Una función: prueba con **$x = 0$ o $x = 1$**.
→ Una primitiva o una inversa: haz la cuenta **contraria**.
→ Un intervalo: prueba un número **de dentro** y el del **borde**.
→ «Si $k = 4$» o «si $k ≠ 4$»: mete el **4** y mira qué pasa.
→ Un beneficio, un área, una producción: calcula el resultado de cada opción y elige el **mejor**.

## Descartes en cinco segundos | 3 |
: Área negativa: **fuera**.
: Elasticidad de la demanda positiva: **fuera**.
: Matriz de tamaño distinto del que toca: **fuera**.
: Primitiva sin $C$, si las demás la llevan: **sospechosa**.
: «y =» cuando piden asíntota vertical: **fuera**.
: Base de $ℝ^3$ con dos o con cuatro vectores: **fuera**.
: Recta tangente que no pasa por el punto: **fuera**.

## Los errores que más restan | 3 |
: Un **signo** perdido al quitar un paréntesis.
: Contestar **dónde** está el máximo cuando piden **cuánto** vale.
: Olvidar los **bordes** del intervalo.
: Usar **filas** donde van columnas.
: Dejar en blanco una pregunta en la que ya habías descartado una opción.
`;
ESQ[31]=String.raw`
# 1. Método y cuentas básicas
El hilo: antes de aprender matemáticas nuevas, que las viejas no te quiten puntos.
## El examen | 3 | 0 1
@ a1-tiempo
: Regla de los **3 minutos**: si no ves el camino, marca y sigue.
: Las opciones son datos. **Úsalas**.

## Signos, fracciones y potencias | 3 | 2 3 4
: Menos por menos, **más**. $(−3)^2 = 9$, pero $−3^2 = −9$.
: Sumar fracciones: mismo **denominador** primero.
: Dividir fracciones: se multiplica por la **vuelta**.
: $x^a·x^b = x^{a+b}$. $[1/x^n] = x^{−n}$. $√(x) = x^{1/2}$.
: $(a + b)^2 = a^2 + 2ab + b^2$. No olvides el **del medio**.

## Exponencial y logaritmo | 3 | 5
: $ln$ deshace a $e$, y al revés.
: $ln(1) = 0$; $ln(e) = 1$; $e^0 = 1$.
: $ln(a·b)$ es la **suma** de los dos; $ln(a^n)$, el **exponente** por el logaritmo.
: El logaritmo de 0 o de un negativo **no existe**.

## Ecuaciones y desigualdades | 3 | 6 7 8
: Lo que suma pasa restando; lo que multiplica, **dividiendo**.
: Segundo grado con $x^2$ solo: las soluciones **suman** el número de $x$ con el signo cambiado y **multiplican** el último.
: Desigualdad: al dividir entre un negativo, se da la **vuelta**.
@ a1-signos

## Sistemas de dos ecuaciones | 3 | 9
@ a1-sistema
: En el test, **mete las opciones** en las dos ecuaciones.

## Palabras y calculadora | 2 | 10 11 12
: Parámetro: letra que hace de número. $k ≠ 3$: **cualquiera menos** el 3.
: Paréntesis, el borde no entra; corchete, **sí entra**.
: Subir un 20 % es multiplicar por **1,2**; bajar un 20 %, por **0,8**.
: Derivada con calculadora: $[f(a + 0,001) − f(a)/0,001]$.
`;
ESQ[32]=String.raw`
# 2. Matrices y sistemas
El hilo: una matriz es una tabla; el determinante dice si sus filas aportan todas algo.
## Operar | 3 | 0 1 2 3
@ m2-producto
: Tamaño: **filas × columnas**. Para multiplicar, (a × **b**)·(**b** × c) da a × c.
: Trasponer: la primera fila pasa a ser la primera **columna**.
: $(A·B)^t = B^t·A^t$. $A·B$ no es $B·A$.

## Determinante e inversa | 3 | 4 5 6
: 2 × 2: la diagonal que baja **menos** la que sube.
: 3 × 3: **Sarrus**. Antes mira si una fila sale de otras: vale 0.
: Hay inversa si el determinante **no es 0**.
: Comprobar una inversa: fila por columna, **1** en la diagonal y 0 fuera.
: $A·X = B$: $X = A^{−1}·B$. La inversa entra por **el mismo lado**.

## Rango | 3 | 7 8
: Filas que aportan algo **nuevo**.
: Rango máximo si el determinante **no es 0**.
: Con $k$: iguala el determinante a 0. En esos valores el rango **baja**; en los demás, es el máximo.

## ¿Cuántas soluciones tiene? | 3 | 10 11 14
@ m2-rectas
¿ ¿Coinciden los rangos de A y de la ampliada?
→ No: **incompatible**, ninguna solución.
→ Sí, y son tantos como incógnitas: **compatible determinado**, una.
→ Sí, pero son menos: **compatible indeterminado**, infinitas.
: Homogéneo (todo igualado a 0): **siempre** tiene al menos la solución cero.

## Resolver | 3 | 12 13
: En el test, sustituye las opciones en las **tres** ecuaciones.
: Si solo piden una letra, **Cramer**: cambia su columna y divide determinantes.
: Gauss: haz **ceros** debajo de la diagonal y resuelve de abajo arriba.

## Del texto a las ecuaciones | 3 | 9 15
: Una frase, una ecuación. Una **letra** para cada cosa desconocida.
: «El doble de A que de B»: $A = 2B$. Prueba con **2 y 1**.
: Beneficio: (precio − coste) por **cantidad**, y se suma todo.
`;
ESQ[33]=String.raw`
# 3. Vectores, aplicaciones y valores propios
El hilo: con pocos vectores se construyen todos; y en cada matriz hay direcciones que no cambian.
## Combinar vectores | 3 | 0 1 2
@ m3-suma
: Combinación lineal: **números** por vectores, y se suma.
: En el test, haz la cuenta de cada opción con la **primera componente**.
: Con $k$: las primeras componentes fijan los números; la última da **$k$**.

## Independientes y base | 3 | 3 4 5
: Dependientes: alguno **sale** de los otros. Determinante 0.
: Base de $ℝ^n$: exactamente **$n$** vectores e independientes.
: Subespacio: pasa por el **origen** y no tiene cuadrados ni productos de letras.

## Cambiar de coordenadas | 3 | 6 7
: De B a la canónica: **multiplica y suma**.
: De la canónica a B: resuelve un sistema o **prueba las opciones**.
: Los vectores de la base van en **columnas**.

## Aplicación y matriz | 3 | 8 9
@ m3-aplicacion
: Las columnas son las **imágenes** de los vectores canónicos.
: Núcleo: lo que va a parar a **cero**.

## Valores y vectores propios | 3 | 10 11 12 13
@ m3-propio
: $A·v = λ·v$: el vector solo se **alarga** o cambia de signo.
: Los valores **suman** la diagonal y **multiplican** el determinante.
: Matriz triangular: los valores propios son los de la **diagonal**.
: Comprobar un vector: multiplica por A y mira si sale un **múltiplo**.

## ¿Es diagonalizable? | 3 | 14
@ m3-arbol

## Repartos que cambian cada mes | 2 | 15
@ m3-markov
: Las **columnas** suman 1. En la diagonal, los que se quedan.
: A largo plazo, la parte de A es lo que **entra** en A entre lo que entra más lo que sale: $[0,3/0,3 + 0,2] = 0,6$, el 60 %.
`;
ESQ[34]=String.raw`
# 4. Funciones, límites y continuidad
El hilo: dónde existe una función, qué forma tiene y si tiene roturas.
## Leer una función | 2 | 0
@ m4-lectura
: Corte con el eje vertical: **$x = 0$**. Cortes con el horizontal: **$f(x) = 0$**.

## Dominio | 3 | 1 2
@ m4-dominio
: Raíz en el denominador: **mayor** que 0, sin igual.
: Prueba el número del **borde** y uno a cada lado.

## Componer e invertir | 3 | 3 4
@ m4-composicion
: Prueba con un número: calcula $f(g(1))$ y pon **1** en cada opción.
: Inversa: si $f(2) = 5$, la inversa cumple $f^{−1}(5) = 2$. Pon un **5** en cada opción.

## Formas que hay que reconocer | 3 | 5 6 7 8
: Recta: $y = mx + n$. La $m$ es la **pendiente** y la $n$, el corte vertical.
: Parábola: vértice en $x = [−b/2a]$. Número de $x^2$ positivo, **U**.
@ m4-explog

## Funciones de empresa | 2 | 9
: Ingreso: precio por **cantidad**. Beneficio: ingreso **menos** coste.
: Umbral: costes fijos entre lo que deja cada **unidad**.

## Límites | 3 | 10 11 12
¿ ¿Qué sale al sustituir?
→ Un número: **ese es**.
→ $[0/0]$: factoriza y **simplifica**; con raíces, multiplica por el conjugado.
→ Un número entre 0: se **dispara**, asíntota vertical.
→ En infinito: compara los **grados**. Iguales, se dividen los coeficientes.
: Atajo: pon un número muy cercano en la **calculadora**.

## Continuidad | 3 | 13 14
@ m4-continuidad
: Mete el punto en los **dos trozos** e iguala.
: Para hallar $a$ o $b$: una **condición** por letra.
`;
ESQ[35]=String.raw`
# 5. Derivadas e integrales
El hilo: la derivada mide cuánto cambia; la integral junta todos los cambios.
## Qué es la derivada | 3 | 0 3 4
@ m5-derivada
: Es la **pendiente** de la recta tangente, lo que cambia con una unidad más.
: En un punto: primero **deriva** y después sustituye.
: Con $k$: deriva, sustituye y **despeja** la $k$.

## Reglas | 3 | 1 2
| Función | Derivada |
| $x^n$ | $n·x^{n−1}$ |
| Un número | 0 |
| $e^{g}$ | $g'·e^{g}$ |
| $ln(g)$ | $[g'/g]$ |
| $f·g$ | $f'·g + f·g'$ |
| $[f/g]$ | $[f'·g − f·g'/g^2]$ |

## Recta tangente y Taylor | 3 | 6 7
@ m5-taylor
: Tangente: pasa por el **punto** y tiene la pendiente de la derivada.
: Taylor: lo mismo, más **$[f''(a)/2]·(x − a)^2$**.

## Elasticidad | 3 | 8 9
$$ E = q'(p)·[p/q]
: Sale **negativa**. Sin signo: mayor que 1, elástica; menor que 1, inelástica.
: $q = [k/p^n]$: siempre vale **$−n$**.
: Demanda recta: vale −1 en la **mitad** del precio máximo.

## Primitivas e integral | 3 | 10 11
: En el test, **deriva** las opciones.
: $x^n$ pasa a $[x^{n+1}/n + 1]$. $[1/x]$ pasa a **$ln|x|$**.
: Entre $a$ y $b$: primitiva en **el de arriba** menos primitiva en el de abajo.

## Áreas y totales | 3 | 12 13
@ m5-area
: Entre dos curvas: la de **arriba** menos la de abajo.
: Parábola y recta: **dos tercios** del rectángulo que las encierra.
: Del marginal al total: se integra, y la $C$ son los **costes fijos**.
`;
ESQ[36]=String.raw`
# 6. Optimización
El hilo: la derivada dice si subes o bajas; donde deja de subir está lo mejor.
## Sube o baja | 3 | 0 1
@ m6-signos
: Deriva, iguala a **0** y prueba un número en cada tramo.
: Al resolver $x·(…) = 0$ no pierdas el **0**.

## Máximos y mínimos locales | 3 | 2 3
¿ $f'(x) = 0$. ¿Y la segunda derivada?
→ Positiva: U, **mínimo**.
→ Negativa: ∩, **máximo**.
→ Cero: mira los signos de **$f'$**.
: $(x − a)·(x − b)^4$: uno de los puntos es **$b$** y el otro está entre los dos.

## Forma e inflexión | 3 | 4 5
@ m6-concavidad
: Convexa es la **U** en esta asignatura.
: Con parámetro: extremo, **$f' = 0$**; inflexión, **$f'' = 0$**.

## El más alto de un intervalo | 3 | 6
@ m6-absolutos
: Calcula $f$ en los puntos de derivada 0 de **dentro** y en los dos **bordes**.
: Pérdida máxima: el **mínimo** del beneficio, en positivo.

## Beneficio y costes | 3 | 7 8
@ m6-beneficio
: Beneficio: $x·p(x) − C(x)$. Deriva, iguala a 0. O **calcula** el de cada opción.
: Coste medio: $[C(x)/x]$, dividiendo **término a término**, y se deriva.
: Fíjate en si piden cantidad, **precio** o beneficio.

## Problemas con texto | 3 | 9 10 11
% Dibujo y letras | Qué quiero hacer máximo o mínimo | Condición | Dejar una sola letra | Derivar e igualar a 0
: Presupuesto con $x^a·y^b$: reparte el **dinero** según los exponentes.
: Hallar una función: cada pista es una **ecuación**. Empieza por $x = 0$.

## Leer el dibujo | 2 | 12
@ m6-lectura
`;
// Repaso diario: una fila por cada apartado de los seis resúmenes.
ESQ[37]=String.raw`
# Todos los trucos, apartado por apartado
Un truco para cada uno de los 87 apartados, en el mismo orden que los resúmenes. Cada fila empieza por lo que te preguntan y sigue con lo que haces.
Para repasar a diario: pulsa «Ocultar claves», lee el principio de cada fila y di el truco antes de destaparlo. Los que falles, ábrelos en su apartado con los enlaces del final de cada bloque.
## Tema 1. El examen | 3 | 31/0 31/1
: 1.1 Cualquier pregunta: mira en qué se **diferencian** las opciones. Después elige prueba: **sustituir**, **deshacer**, **probar un número**, **mirar un solo dato** o **descartar lo imposible**.
: 1.2 Tiempo y puntos: un acierto suma 1 y un fallo resta 0,5. Si no ves el camino, marca la pregunta y sigue. Si has descartado **una** opción, contesta.

## Tema 1. Cuentas sin errores | 3 | 31/2 31/3 31/4 31/5
: 2.1 Signos: menos por menos, **más**. Un menos delante de un paréntesis cambia el signo de **todo** lo de dentro. __Trampa:__ $(−3)^2 = 9$, pero $−3^2 = −9$.
: 2.2 Fracciones: para sumar, mismo **denominador**. Para dividir, se multiplica por la segunda dada la **vuelta**. Si las opciones son feas, pásalas a **decimal**.
: 2.3 Potencias y raíces: $[1/x^n] = x^{−n}$ y $√(x) = x^{1/2}$. Al multiplicar potencias de la misma base, los exponentes se **suman**; al dividir, se **restan**. __Trampa:__ en $(a + b)^2$ no olvides el del medio, **$2ab$**.
: 2.4 El número e y el logaritmo: uno **deshace** al otro. $ln(1) = 0$ y $e^0 = 1$. $ln(a·b)$ es la **suma** de los dos; en $ln(a^n)$, el exponente **baja multiplicando**. __Trampa:__ $ln(a + b)$ no se puede separar.

## Tema 1. Ecuaciones | 3 | 31/6 31/7 31/8 31/9
: 3.1 Despejar: mete cada opción en **los dos lados**. Con la cuenta, lo que suma pasa **restando** y lo que multiplica pasa **dividiendo**, con su signo.
: 3.2 Ecuación con $x^2$: $x = [−b ± √(b^2 − 4ac)/2a]$. Si $x^2$ va solo, busca dos números que multiplicados den $c$ y sumados den **$−b$**. Si falta el número, saca la $x$ y no pierdas el **0**. Si falta la $x$, pon **±**.
: 3.3 Desigualdades: halla dónde vale 0 y prueba **un número de cada tramo**. Al dividir entre un negativo, el signo **se da la vuelta**.
: 3.4 Sistema de dos ecuaciones: mete cada pareja en **las dos**. Con la cuenta, multiplica una ecuación para que, al sumarlas, se vaya una letra.

## Tema 1. Entender el enunciado | 3 | 31/10 31/11 31/12
: 4.1 Palabras que asustan: «Marginal» es **derivada**. «Creciente», derivada **positiva**. «Convexa», **segunda** derivada positiva. «$k ≠ 3$», **todos menos el 3**. El corchete incluye el borde; el paréntesis, no.
: 4.2 Porcentajes y series: subir un 20 % es multiplicar por **1,20**; bajarlo, por **0,80**. Seguidos, se **multiplican**. Suma infinita con razón $r$ entre −1 y 1: el primer término entre **$1 − r$**.
: 4.3 Calculadora: para una derivada en 2, $[f(2,001) − f(2)/0,001]$. Para un límite en 3, pon **3,001**; en infinito, **1000**. Paréntesis a todo lo negativo.

## Tema 2. Operar con matrices | 3 | 32/0 32/1 32/2 32/3
: 1.1 Tamaño y posición: siempre primero la **fila** y después la columna. $a_{23}$ está en la fila 2, columna 3. La identidad tiene **unos** en la diagonal y ceros en lo demás.
: 1.2 Traspuesta: mira el **tamaño**: una 2 × 3 pasa a 3 × 2. La primera fila tiene que ser la primera **columna**. __Trampa:__ $(A·B)^t = B^t·A^t$, con el orden cambiado.
: 1.3 Sumar o restar matrices: calcula **una sola casilla** en la que las opciones sean distintas. __Trampa:__ al restar, cambia el signo de todas las casillas.
: 1.4 Multiplicar matrices: **fila por columna**, y solo la casilla que separe las opciones. Tamaños: los de dentro tienen que **coincidir** y quedan los de **fuera**. __Trampa:__ $A·B$ no es $B·A$.

## Tema 2. Determinante, inversa y rango | 3 | 32/4 32/5 32/6 32/7 32/8
: 1.5 Determinante: en 2 × 2, **$a·d − b·c$**. En 3 × 3, las tres que bajan **menos** las tres que suben. Con dos filas proporcionales vale **0**. __Trampa:__ en una 3 × 3, $det(2A)$ es **8** veces $det(A)$.
: 1.6 Inversa: la fila 1 de A por la columna 1 de la opción da **1**; por la columna 2, **0**. Receta en 2 × 2: los de la diagonal **cambian de sitio**, los otros dos **cambian de signo** y se divide entre el **determinante**. Si el determinante es 0, no hay inversa.
: 1.7 Hallar X en $A·X = B$: multiplica A por cada opción y mira si sale **B**. Basta una casilla. Con la cuenta, $X = A^{−1}·B$: la inversa va en **el mismo lado** en el que estaba A.
: 1.8 Rango: busca filas que **sobren**: repetidas, múltiplo de otra o suma de otras. El rango son las que quedan. Nunca pasa del **menor** de los dos tamaños.
: 1.9 Rango con $k$: mete cada valor. En una matriz cuadrada, el rango baja cuando el determinante es **0**. Con los demás valores es el máximo.

## Tema 2. Sistemas | 3 | 32/9 32/10 32/11 32/12 32/13 32/14 32/15
: 2.1 Del texto a la ecuación: **inventa números** que cumplan la frase y mételos en cada opción. __Trampa:__ «el triple de $x$ que de $z$» es **$x = 3z$**.
: 2.2 ¿Cuántas soluciones?: divide los números de abajo entre los de arriba. Si los de $x$ e $y$ son distintos, **una**. Si los tres son iguales, **infinitas**. Si solo falla el número suelto, **ninguna**. Con rangos: si son distintos, **ninguna**; si son iguales, una cuando hay tantos como incógnitas, e infinitas cuando son menos.
: 2.3 Sistema con $m$: mete cada valor y haz las mismas divisiones. «Una solución» suele llevar **≠**; «incompatible» o «infinitas», **=**.
: 2.4 Tres incógnitas: mete los valores en las ecuaciones; en cuanto falle una, **fuera**. Si haces Gauss, $0 = 0$ es una ecuación que **sobra** y $0 = 5$ es **incompatible**.
: 2.5 Solo piden una letra: Cramer. Cambia **su columna** por los números de la derecha, calcula el determinante y divídelo entre el **original**.
: 2.6 Soluciones con $t$: pon **$t = 1$** en cada opción y mete esos números en las ecuaciones. Si quedan dos, prueba $t = 0$. Si todo está igualado a 0, siempre vale la solución **cero**.
: 2.7 Precios y beneficio: prueba los precios de cada opción con los datos de **un solo mes**. Beneficio: precio **menos** coste, por las unidades. __Trampa:__ mira en qué orden van los precios.

## Tema 3. Vectores | 3 | 33/0 33/1 33/2 33/3 33/4 33/5
: 1.1 Operar con vectores: se hace **componente a componente**. Si un número multiplica, multiplica a **todas**.
: 1.2 Combinación lineal: haz la suma que propone cada opción, empezando por la **primera componente**. Al final tienen que cuadrar **todas**.
: 1.3 ¿Se puede o no, según $k$?: divide las componentes de un vector entre las del otro. El valor de $k$ que los hace **proporcionales** es el que no sirve. «¿Cuándo no se puede?»: ese. «¿Cuándo sí?»: **todos los demás**.
: 1.4 ¿Dependientes?: busca uno que **sobre**: múltiplo de otro, suma de otros o el vector cero. Con la cuenta, determinante 0 es **dependientes**. Cuatro vectores en ℝ³ lo son siempre.
: 1.5 ¿Forman base?: primero **cuenta**: dos en ℝ², tres en ℝ³. Después, que el determinante **no sea 0**. Con $k$, iguala a 0 y quédate con **todos los demás** valores.
: 1.6 ¿Es subespacio?: prueba el vector **cero**: si no cumple, fuera. Desconfía de cuadrados, productos de letras y números sueltos.

## Tema 3. Coordenadas y aplicaciones | 3 | 33/6 33/7 33/8 33/9
: 2.1 De la base B a la canónica: cada coordenada por **su vector**, y se suma. Calcula primero una sola componente.
: 2.2 De la canónica a B: haz esa misma cuenta con **cada opción** y mira cuál devuelve el vector del enunciado. __Trampa:__ el orden cuenta.
: 3.1 Matriz de una aplicación: la primera **fila** son los números de la primera componente. Si falta una letra, va un **0**. __Trampa:__ la traspuesta, con los números en columnas.
: 3.2 Imagen y núcleo: para la imagen, cambia cada letra por su número. Para el núcleo, mete el vector de cada opción: tiene que salir todo **0**.

## Tema 3. Valores y vectores propios | 3 | 33/10 33/11 33/12 33/13 33/14 33/15
: 4.1 Valor propio de un vector: multiplica **A por el vector** y divide el resultado **entre el vector**.
: 4.2 Polinomio característico: en 2 × 2, $λ^2$ **menos** la suma de la diagonal por $λ$, **más** el determinante.
: 4.3 Valores propios: **suman** la diagonal y **multiplican** el determinante. Si la matriz es triangular, son los de la **diagonal**.
: 4.4 Vectores propios: multiplica A por cada opción. El bueno sale **multiplicado por un número**. Cualquier múltiplo suyo también vale.
: 4.5 ¿Diagonalizable?: valores propios distintos o matriz simétrica, **sí**. Con valores repetidos hay que **comprobarlo**: en 2 × 2, solo lo es si ya es diagonal.
: 4.6 Reparto a largo plazo: la parte de A es lo que **entra** en A, entre lo que entra más lo que **sale**. El reparto inicial **no influye**.

## Tema 4. Leer funciones y dominio | 3 | 34/0 34/1 34/2
: 1.1 Un dibujo y tres fórmulas: calcula **$f(0)$** en cada una: es la altura a la que corta el eje vertical. Después, otro punto fácil. Los cortes con el eje horizontal salen de **$f(x) = 0$**.
: 1.2 Dominio: busca los números que dan **error**. Abajo, **distinto de 0**. Dentro de una raíz, **mayor o igual** que 0. Dentro de un logaritmo, **mayor** que 0. Prueba siempre el **borde**.
: 1.3 Dominio de $f(g(x))$: mete el número primero en **$g$** y el resultado en $f$. Si alguna da error, fuera. Da igual **cuánto** salga. __Trampa:__ no simplifiques antes de mirar.

## Tema 4. Componer e invertir | 3 | 34/3 34/4
: 2.1 ¿Cuánto es $f(g(x))$?: prueba con **$x = 1$**. Empieza por la que está **pegada a la $x$**. Con la cuenta, cambia la $x$ de $f$ por todo $g(x)$, con paréntesis, y **para ahí**: no se iguala a nada.
: 2.2 Función inversa: mete un número en $f$ y el resultado en cada opción. La buena **te devuelve** el número. __Trampa:__ $f^{−1}$ no es $[1/f]$.

## Tema 4. Rectas, curvas y empresa | 3 | 34/5 34/6 34/7 34/8 34/9
: 3.1 Rectas: la pendiente es el número de la $x$, con la **$y$ despejada**. Paralelas: pendientes **iguales**. Perpendiculares: multiplicadas dan **−1**. Con dos puntos, lo que sube **entre** lo que avanza. Si pasa por un punto, mételo.
: 3.2 Parábolas: vértice en **$x = [−b/2a]$**; mete esa $x$ para saber la altura. Con $x^2$ positivo es una U y el vértice es el **mínimo**.
: 3.3 La $x$ en el exponente: **sustituye** cada opción con la calculadora. __Trampa:__ $2^{x + 1}$ es **$2·2^x$**, no $2^x + 1$.
: 3.4 Ecuación con logaritmos: descarta las que dejen **0 o un negativo** dentro de un logaritmo. Las que queden, sustitúyelas.
: 3.5 Ingreso, coste y beneficio: **inventa** que se vende una unidad, haz la cuenta a mano y mira qué fórmula da lo mismo. Umbral: costes fijos **entre** lo que deja cada unidad. __Trampa:__ el coste fijo también se resta.

## Tema 4. Límites y continuidad | 3 | 34/10 34/11 34/12 34/13 34/14
: 4.1 Límite en infinito: pon **1000** en la calculadora. O mira los grados: iguales, se **dividen** los números que llevan delante; gana el de abajo, **0**; gana el de arriba, **infinito**.
: 4.2 Sale 0/0: pon un número muy cercano, como **3,001**. Con la cuenta, factoriza y **simplifica**. Si sale un número distinto de 0 entre 0, se va a **infinito**.
: 4.3 Límite con raíces: también sale con la **calculadora**. Con la cuenta, multiplica arriba y abajo por el **conjugado**, que es lo mismo con el signo del medio cambiado.
: 4.4 ¿Es continua?: mete el punto de corte en **los dos trozos**. Tiene que dar **lo mismo**.
: 4.5 Hallar $a$ y $b$: en cada punto de corte, iguala los dos trozos: sale **una ecuación** por corte. O mete los valores de cada opción y mira si cuadran.

## Tema 5. Derivar | 3 | 35/0 35/1 35/2 35/3 35/4 35/5
: 1.1 $f(3)$ y $f'(3)$: la primera es la **altura**; la segunda, la **inclinación**. Derivada positiva, **sube**; negativa, **baja**; 0, está plana.
: 1.2 Reglas básicas: $x^n$ pasa a **$n·x^{n−1}$**. Un número solo, a **0**. $e^x$ se queda **igual**. $ln(x)$ pasa a **$[1/x]$**. Las fracciones y las raíces, antes, como **potencias**. __Trampa:__ el exponente −2 pasa a −3.
: 1.3 Producto, cociente y cadena: producto, **$f'·g + f·g'$**. Cociente, **$[f'·g − f·g'/g^2]$**. Cadena: multiplica por la derivada de **lo de dentro**; es lo que falta en la opción trampa.
: 1.4 Derivada en un punto: con la calculadora, $[f(2,001) − f(2)/0,001]$. Con la cuenta, primero **derivas** y después **sustituyes**.
: 1.5 Derivada con $k$: trata la $k$ como **un número**. Deriva, sustituye la $x$ y compara con lo que piden. __Trampa:__ al dividir entre un negativo, la desigualdad se da la **vuelta**.
: 1.6 Derivada implícita: deriva los dos lados y añade **$y'$** cada vez que derives una $y$. Después despeja $y'$.

## Tema 5. Tangente, Taylor y elasticidad | 3 | 35/6 35/7 35/8 35/9
: 2.1 Recta tangente: dos filtros: que **pase por el punto** y que su pendiente sea **$f'(a)$**.
: 2.2 Taylor de grado 2: el número suelto es $f(a)$; el de $(x − a)$, $f'(a)$; el de $(x − a)^2$, **la mitad** de $f''(a)$.
: 2.3 Elasticidad: $E = x·[f'(x)/f(x)]$: la derivada, **arriba**; la función, **abajo**. En una demanda sale **negativa**. Sin el signo, mayor que 1 es **elástica**.
: 2.4 Elasticidad con condición: mete cada valor en la fórmula. «Unitaria» es que, **sin el signo**, valga **1**.

## Tema 5. Integrales | 3 | 35/10 35/11 35/12 35/13
: 3.1 Primitiva: **deriva cada opción**: tiene que salir la del enunciado. Con la cuenta, suma 1 al exponente y **divide** entre el nuevo. __Trampa:__ $[1/x]$ pasa a **$ln|x|$**.
: 3.2 Integral con números: primitiva en el de **arriba** menos primitiva en el de **abajo**. Si la segunda es negativa, se **suma**.
: 3.3 Áreas: negativa, **fuera**; mayor que el rectángulo que la encierra, **fuera**. Una parábola ocupa **dos tercios** de ese rectángulo. Entre dos curvas, la de **arriba** menos la de abajo.
: 3.4 Del marginal al total: deriva la opción: sale el **marginal**. Mete $x = 0$: sale el **coste fijo**.

## Tema 6. Forma de la función | 3 | 36/0 36/1 36/2 36/3 36/4 36/5
: 1.1 ¿Dónde crece?: prueba en **$f'$** un número que esté en una opción y no en otra. Positivo, crece. __Trampa:__ mirar el signo de $f$ en vez del de $f'$.
: 1.2 Puntos de un polinomio: mete cada valor en $f'$: tiene que dar **0**. __Trampa:__ si divides entre $x$, pierdes el **0**.
: 1.3 Máximo o mínimo local: $f' = 0$ y miras $f''$. Positiva, **mínimo**; negativa, **máximo**. Si da 0, mira los signos de **$f'$** a cada lado.
: 1.4 Productos con potencias: calcula $f$ en el punto y **un poco a cada lado**. Con la cuenta, saca **factor común**; no desarrolles la potencia.
: 1.5 Convexa e inflexión: $f''$ positiva es **convexa**, forma de **U**. En la inflexión, $f''$ vale **0** y además **cambia de signo**.
: 1.6 Parámetro para un extremo o una inflexión: mete el punto. Para un extremo, **$f' = 0$**. Para una inflexión, **$f'' = 0$**.

## Tema 6. Optimizar | 3 | 36/6 36/7 36/8 36/9 36/10 36/11 36/12
: 2.1 Extremos absolutos: calcula $f$ en **todos los puntos** de las opciones, también en los **bordes**, y compara. __Trampa:__ una cosa es dónde está y otra cuánto vale.
: 2.2 Beneficio máximo: calcula el **beneficio** con cada opción y elige el mayor. Con la cuenta, ingreso menos coste, derivar e igualar a **0**. __Trampa:__ mira si piden cantidad, precio o beneficio.
: 2.3 Coste medio mínimo: divide el coste entre la **cantidad** en cada opción y elige el menor. Con la cuenta, se iguala a 0 la **derivada** del coste medio.
: 2.4 Problema con texto: primero la **condición**: la opción que no la cumpla, fuera. De las demás, calcula lo que piden. Con la cuenta, usa la condición para quedarte con **una sola letra**.
: 2.5 Repartir un presupuesto: descarta las que no lo gasten **justo** y calcula la producción de las demás. Atajo con $x^a·y^b$: reparte el **dinero** según los exponentes y divide entre el **precio**.
: 2.6 Hallar la función con pistas: empieza por **$x = 0$**. «Pasa por» es un dato de $f$; «máximo o mínimo», **$f' = 0$**; «inflexión», **$f'' = 0$**.
: 2.7 Leer el dibujo: donde $f$ tiene un pico o un valle, **$f'$ vale 0**. Donde $f$ sube, $f'$ es **positiva**.
`;
