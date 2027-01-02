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
