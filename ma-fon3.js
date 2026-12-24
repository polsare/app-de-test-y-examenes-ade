// Explicaciones completas del resumen 3 de Fundamentos de matemáticas (vectores y diagonalización).
FON[33]=String.raw`
## 0
### Lo que tienen en común
Un vector puede ser una flecha, una lista de precios, una cartera de acciones o un polinomio. Lo que hace que algo se llame vector es que se pueda **sumar** con otros de su clase y **multiplicar por un número**, y que esas operaciones cumplan las reglas normales.
Al conjunto se le llama espacio vectorial. Por ejemplo, los polinomios de grado 2 o menos forman uno: $3x^2 − x + 4$ se puede tratar como el vector $(3, −1, 4)$.
### Regla del paralelogramo
Para sumar dos flechas, pon la segunda al final de la primera. La suma va del principio al final. Restar es sumar la flecha contraria.
### Multiplicar por un número
Por 2, el doble de larga. Por 0,5, la mitad. Por −1, el mismo tamaño y sentido contrario. En los tres casos sigue en la misma recta que pasa por el origen: por eso se dice que son proporcionales.

## 1
### Con tres vectores
$v = (4, 1, 3)$, $u_1 = (1, 0, 1)$, $u_2 = (0, 1, −1)$, $u_3 = (2, 0, 1)$. Sistema: $a + 2c = 4$; $b = 1$; $a − b + c = 3$. De la segunda, $b = 1$; entonces $a + c = 4$. Restando de la primera, $c = 0$ y $a = 4$. Así que $v = 4u_1 + u_2$.
Comprobación: $(4, 0, 4) + (0, 1, −1) = (4, 1, 3)$. Correcto.
### Orden para descartar
Empieza por la componente en la que alguno de los vectores tenga un 0. La cuenta es más corta.
### Combinación de combinaciones
Si $v = 2a − b$ y $w = a + 3b$, entonces $3v − w = 6a − 3b − a − 3b = 5a − 6b$. Se opera como con letras. En los ejercicios de preparación aparece este tipo.
### Cuántas maneras hay
Si los vectores son independientes, la combinación es **única**. Si son dependientes, puede haber infinitas o ninguna.

## 2
### Un caso con dos posibilidades
¿Para qué $k$ se puede escribir $(2, k)$ con $(1, 3)$ y $(−2, −6)$? Los dos vectores de partida son proporcionales, así que solo llegan a la recta de $(1, 3)$. El vector $(2, k)$ tiene que estar en ella: $k = 6$. Para cualquier otro valor, no se puede.
Aquí el parámetro está en el objetivo; en el ejemplo del resumen estaba en los vectores. La pregunta de fondo es la misma: **¿son proporcionales?**
### Con el determinante
Dos vectores $(a, b)$ y $(c, d)$ son proporcionales si $a·d − b·c = 0$. Es el determinante de la matriz que forman.
### Relación con los sistemas
«No se puede escribir como combinación» es lo mismo que «el sistema es **incompatible**». «Se puede de una sola forma» es compatible determinado. Todo lo que sabes de sistemas sirve aquí.

## 3
### La definición formal
Son independientes si la única manera de que $a·v_1 + b·v_2 + c·v_3 = (0, 0, 0)$ es que $a = b = c = 0$. Dicho de otra forma: el sistema homogéneo solo tiene la solución cero. Y eso ocurre cuando el determinante no es 0.
### Encontrar la relación
$(1, 2, 0)$, $(0, 1, 1)$, $(1, 3, 1)$: $v_3 = v_1 + v_2$. Para encontrar relaciones a ojo, prueba sumas y restas de dos vectores y mira si dan el tercero.
### Quitar los que sobran
Si tres vectores son dependientes, quita uno que dependa de los otros. Lo que queda genera lo mismo. No vale quitar cualquiera: en $(1, 0)$, $(2, 0)$, $(0, 1)$ puedes quitar el primero o el segundo, pero no el tercero.
### Dos vectores en ℝ³
No hay determinante. Son dependientes solo si son **proporcionales** en las tres componentes.

## 4
### Generar y ser base
= Sistema generador: un grupo de vectores con el que se puede llegar a **todos** los demás.
Una base es un generador sin vectores sobrantes. En ℝ³:
- Menos de 3 vectores: no generan.
- 3 vectores independientes: base.
- Más de 3: pueden generar, pero no son base porque sobran.
### Ejemplo con dos valores especiales
$(k, 1, 0)$, $(1, k, 0)$, $(0, 0, 1)$. Determinante: $k^2 − 1$. Forman base si $k ≠ 1$ y $k ≠ −1$. Si en las opciones solo aparece «$k ≠ 1$», no es del todo correcta: hay otra que excluye los dos valores.
### Completar una base
Si tienes $(1, 0, 1)$ y $(1, 1, 0)$ y te falta uno, añade un vector de la canónica y comprueba el determinante. Con $(0, 0, 1)$: $det = 1$. Sirve.
### Opción «las dos anteriores son correctas»
Aparece en las PEC. Comprueba las dos primeras con el determinante. Si las dos son base, es esa. No des nada por supuesto con solo una.

## 5
### Cómo se comprueba con letras
Hay que ver que la suma de dos vectores del conjunto sigue en el conjunto y que al multiplicar por un número también. Con $x + 2y − z = 0$: si $(x_1, y_1, z_1)$ y $(x_2, y_2, z_2)$ la cumplen, al sumar las ecuaciones sale que la suma también la cumple.
### Un contraejemplo basta
Para demostrar que **no** es subespacio, solo hace falta un caso que falle. En $x·y = 0$ están $(1, 0)$ y $(0, 1)$, pero su suma, $(1, 1)$, no está.
### Subespacio generado
Es el conjunto de todas las combinaciones de unos vectores. Se escribe con ángulos: $⟨(1, 2, 0), (0, 1, 1)⟩$. Su dimensión es el rango de esos vectores.
### Intersección y unión
La intersección de dos subespacios siempre es un subespacio. La unión, en general, no: dos rectas distintas que pasan por el origen no lo son, porque al sumar un vector de cada una te sales.
Este apartado está en el manual, pero no en la lista de 30 conceptos de los ejercicios de preparación. Por eso tiene menos prioridad.

## 6
### Por qué los vectores van en columnas
$⟦1 2;3 −1⟧·⟦2;5⟧ = 2·⟦1;3⟧ + 5·⟦2;−1⟧$. Multiplicar una matriz por una columna es **combinar sus columnas**. Si pusieras los vectores en filas, mezclarías componentes que no tocan. Es el fallo más frecuente en este tipo de preguntas.
### Con tres vectores
$B = "{"(1, 0, 1), (2, 1, 0), (0, 1, 1)"}"$ y coordenadas $(1, 2, −1)$. $1·(1, 0, 1) + 2·(2, 1, 0) − (0, 1, 1) = (5, 1, 0)$.
### Notación
$[v]_B = (2, 5)$ se lee «las coordenadas de $v$ en la base B son 2 y 5». $[v]_C$ son las canónicas, que son las que usas normalmente sin decirlo.

## 7
### Con la inversa
$B = "{"(1, 2), (−1, 1)"}"$. Matriz con B en columnas: $P = ⟦1 −1;2 1⟧$, determinante 3. Inversa: $[1/3]·⟦1 1;−2 1⟧$. Por $(1, 8)$: $[1/3]·(9, 6) = (3, 2)$. Coincide.
Conviene la inversa si hay que pasar varios vectores. Para uno solo, es más rápido el sistema.
### Entre dos bases que no son la canónica
De B a D se pasa por la canónica: primero de B a canónica (sumar) y luego de canónica a D (sistema). En matrices, $P_D^{−1}·P_B$.
### Leer bien el enunciado
Subraya las dos bases: **de cuál** y **a cuál**. Si dice «las componentes respecto a la base B son… ¿cuáles son respecto a la canónica?», es la fácil. Si dice «en la canónica son… ¿cuáles son respecto a B?», es la que conviene hacer al revés con las opciones.
### Con parámetros
«En la base $B = "{"(1, 2), (a, b)"}"$ las coordenadas de $v$ son $(3, 2)$ y en la canónica, $(5, 4)$. ¿Cuánto valen $a$ y $b$?». Escribe la suma: $3 + 2a = 5$ y $6 + 2b = 4$. Salen $a = 1$ y $b = −1$.

## 8
### Por las columnas también se lee
La primera columna de la matriz es la imagen de $(1, 0, 0)$; la segunda, la de $(0, 1, 0)$; la tercera, la de $(0, 0, 1)$. En el ejemplo, $f(1, 0, 0) = (2, 0)$, que es la primera columna de $⟦2 0 −1;0 1 3⟧$.
### De la matriz a la expresión
$⟦1 −2;0 4;3 1⟧$ tiene 3 filas y 2 columnas: entra un vector de ℝ² y sale uno de ℝ³. $f(x, y) = (x − 2y, 4y, 3x + y)$.
### Qué no es lineal
Si aparece $x^2$, $x·y$, una raíz o un número suelto sumando, no es lineal. $f(x, y) = (x + 1, y)$ no lo es.
### Componer y combinar
Aplicar primero $f$ (matriz A) y luego $g$ (matriz B) equivale a la matriz $B·A$. Va al revés de lo que se lee, porque la primera que actúa es la que está pegada al vector.
### En otra base
Si P tiene los vectores de la nueva base en columnas, la matriz de la misma aplicación en esa base es $P^{−1}·A·P$. Diagonalizar consiste en buscar la base en la que esa matriz sale diagonal.

## 9
### Núcleo paso a paso
$A = ⟦1 2 −1;2 4 −2⟧$. La segunda fila repite a la primera. Queda $x + 2y − z = 0$, así que $z = x + 2y$. Núcleo: $(x, y, x + 2y)$, de dimensión 2.
### Comprobar conjuntos con letra
Si la opción es «$(t, 2t, 5t)$», mete $(1, 2, 5)$ en la aplicación. Si sale cero, vale para todos los múltiplos.
### Imagen
= Imagen de f: todos los vectores que la máquina puede devolver. La generan las **columnas** de la matriz, y su dimensión es el rango.
$$ "dimensión del núcleo" + "rango" = "número de columnas"
En el ejemplo, $2 + 1 = 3$.
### Aplicación con un valor propio 0
Los vectores del núcleo cumplen $A·v = 0 = 0·v$. Son vectores propios con valor propio 0.

## 10
### Por qué interesan
En las direcciones propias, una matriz se comporta como un simple número. Si $A·v = 3v$, aplicar A diez veces es multiplicar por $3^{10}$. Calcular $A^{10}$ de otra forma sería eterno.
### Comprobar si un vector es propio
$A = ⟦4 1;2 3⟧$ y $v = (1, −2)$. $A·v = (4 − 2, 2 − 6) = (2, −4) = 2·(1, −2)$. Es propio, de valor 2.
Con $w = (1, 3)$: $A·w = (7, 11)$. ¿Es múltiplo de $(1, 3)$? $7·3 = 21$ y no 11. No es propio.
### Si una componente es 0
$A = ⟦−4 0;0 7⟧$ y $v = (5, 0)$. $A·v = (−20, 0) = −4·(5, 0)$. Se divide con la componente que no es 0.
### Con parámetros
«¿Para qué $a$ y $b$ es $(1, 2)$ propio de $⟦a b;b a⟧$ con valor 4?». $a + 2b = 4$ y $b + 2a = 8$. De la primera, $a = 4 − 2b$; en la segunda, $b + 8 − 4b = 8$: $b = 0$ y $a = 4$.

## 11
### De dónde sale
$A·v = λ·v$ se escribe $(A − λI)·v = 0$. Es un sistema homogéneo. Para que tenga soluciones distintas de cero, su determinante tiene que ser **0**. Por eso los valores propios anulan $det(A − λI)$.
### Comprobación en 2 × 2
$det(⟦a − λ b;c d − λ⟧) = (a − λ)·(d − λ) − b·c = λ^2 − (a + d)·λ + a·d − b·c$. Ahí están la traza y el determinante.
### Ejemplo de 3 × 3
$⟦1 0 2;0 3 0;2 0 1⟧$. Desarrolla por la segunda fila: $(3 − λ)·[(1 − λ)^2 − 4] = (3 − λ)·(λ^2 − 2λ − 3) = −(λ − 3)^2·(λ + 1)$.
Con la otra convención, $(λ − 3)^2·(λ + 1) = λ^3 − 5λ^2 + 3λ + 9$. Comprueba: la traza es 5 y el determinante, −9.
### Prueba con un número
Si dudas entre dos polinomios, mete $λ = 0$: tiene que dar el determinante de A (o su contrario en 3 × 3 con la otra convención). Es la prueba más rápida.

## 12
### Por qué funcionan la suma y el producto
Un polinomio con soluciones $r$ y $s$ es $(λ − r)·(λ − s) = λ^2 − (r + s)·λ + r·s$. Comparado con el de la matriz, la suma es la traza y el producto, el determinante. En 3 × 3 pasa igual con los tres valores.
### Cuando dos opciones cumplen la suma
Usa el producto. Y si también coincide, mete un valor en $det(A − λI)$ y mira si da 0.
### Valores propios que no son reales
Si la ecuación de segundo grado no tiene solución, la matriz no tiene valores propios reales. $⟦0 −1;1 0⟧$ gira 90 grados: ninguna dirección se conserva.
### Matrices con filas que suman lo mismo
En $⟦1 2;2 1⟧$ todas las filas suman 3. Entonces 3 es valor propio y $(1, 1)$ su vector. Es un atajo muy cómodo. En una matriz de transición, donde las que suman 1 son las columnas, el 1 también es siempre valor propio.
### Matriz traspuesta e inversa
$A$ y $A^t$ tienen los mismos valores propios. Los de $A^{−1}$ son los inversos: si A tiene el 4, la inversa tiene $[1/4]$. Los de $A^2$ son los cuadrados.

## 13
### Ejemplo de 3 × 3
$A = ⟦2 1 1;1 2 1;1 1 2⟧$ y valor propio 4. Filas que suman 4: el vector es $(1, 1, 1)$. Comprobación: $(4, 4, 4)$.
Para el valor propio 1, $A − I$ tiene todas las filas iguales a (1, 1, 1): queda una sola ecuación, $x + y + z = 0$. Vectores: $(−y − z, y, z) = y·(−1, 1, 0) + z·(−1, 0, 1)$. Hay **dos** vectores independientes.
### Si al restar no sobra ninguna ecuación
Entonces $λ$ no es valor propio, o hay un error de cuentas. La única solución sería (0, 0), que no vale.
### Cómo se escriben en las opciones
$⟨(1, −1)⟩$ y $"{"(y, −y)"}"$ son lo mismo. Coge un vector cualquiera del conjunto, el de $y = 1$, y pruébalo.
### Vectores de valores distintos
Los vectores propios de valores propios distintos son siempre independientes. Por eso, si todos son distintos, hay una base.

## 14
### Ejemplo que no lo es
$⟦3 1;0 3⟧$. Valor propio 3, doble. $A − 3I = ⟦0 1;0 0⟧$, rango 1. Vectores: $2 − 1 = 1$. Solo hay uno y hacen falta dos. **No** es diagonalizable.
### Ejemplo con repetidos que sí lo es
$⟦2 1 1;1 2 1;1 1 2⟧$: valores 4, 1, 1. $A − I$ tiene rango 1. Vectores para el 1: $3 − 1 = 2$. Hay dos, los que hacían falta. Además es simétrica, así que se sabía sin calcular.
### Construir P y D
Con $A = ⟦1 2;3 0⟧$, valores 3 y −2, vectores $(1, 1)$ y $(2, −3)$. $D = ⟦3 0;0 −2⟧$ y $P = ⟦1 2;1 −3⟧$. Si cambias el orden en D, tienes que cambiarlo también en P.
### Comprobar sin la inversa
$A = P·D·P^{−1}$ es lo mismo que $A·P = P·D$. Comprueba esa igualdad y te ahorras la inversa.
### Matrices simétricas
Siempre tienen valores propios reales y siempre son diagonalizables. Además, los vectores de valores distintos forman ángulo recto.

## 15
### Con la diagonalización
$T^n = P·D^n·P^{−1}$. Los valores propios de $T = ⟦0,8 0,3;0,2 0,7⟧$ son 1 y 0,5: la traza es 1,5 y uno es siempre 1. $1^n = 1$ y $0,5^n$ se acerca a 0. Lo que queda es la parte del vector propio de valor 1.
### Después de pocos periodos
Con reparto inicial $(0,5, 0,5)$: primer mes, $(0,55, 0,45)$; segundo, $(0,575, 0,425)$. Se acerca a 0,60 y 0,40 y cada mes recorre la mitad de lo que falta, porque el otro valor propio es 0,5.
Para dos o tres periodos **es más rápido multiplicar** que diagonalizar.
### Si son personas
Con 200.000 clientes en total, el largo plazo es 120.000 y 80.000. El total no cambia nunca: los clientes se mueven, no desaparecen. Otra prueba para las opciones: **la suma tiene que ser el total inicial**.
### De dónde sale la regla directa
En equilibrio, los que salen de A son tantos como los que entran: $0,2·a = 0,3·b$. De ahí, $[a/b] = [0,3/0,2]$.
### Filas o columnas
En el cuaderno de ejercicios y en la PEC, las que suman 1 son las **columnas**, y el vector se multiplica a la derecha, en columna. Si alguna vez suman 1 las filas, la matriz está escrita al revés y hay que trasponerla.
`;
