// Resumen 2 de Fundamentos de matemáticas: matrices y sistemas de ecuaciones (módulo 1 de la asignatura).
MAN[32]=String.raw`# 1 | Matrices

## 1.1 | Qué es una matriz | 2
= Matriz: una tabla de números ordenados en **filas** (horizontales) y **columnas** (verticales).
@ m2-matriz
El tamaño se dice siempre **filas por columnas**. Una matriz de 2 filas y 3 columnas es de tamaño 2 × 3. Cada número tiene una dirección: $a_{23}$ es el que está en la **fila 2, columna 3**.
> Una cafetería vende cafés, tés y zumos en dos locales. Lo apunta así: $⟦120 45 30;80 60 25⟧$. Cada fila es un local y cada columna, una bebida. El 60 está en la fila 2, columna 2: son los tés del segundo local.
= Matriz cuadrada: la que tiene las mismas filas que columnas. Solo las cuadradas tienen determinante, inversa y valores propios.
= Diagonal principal: los números que van de la esquina de arriba a la izquierda a la de abajo a la derecha.
= Matriz identidad, I: la que tiene **unos en la diagonal y ceros en lo demás**. Hace el papel del 1: multiplicar por ella no cambia nada.
= Matriz triangular: la que tiene solo **ceros a un lado de la diagonal**. Si los tiene a los dos lados, es diagonal.
? ¿Qué posición ocupa $a_{31}$? :: **Fila 3, columna 1**. Primero siempre la fila.

## 1.2 | Transponer | 2 | PEC de matrices
= Matriz traspuesta, Aᵗ: la que resulta de **convertir las filas en columnas**. La primera fila pasa a ser la primera columna, la segunda fila la segunda columna, y así.
> $A = ⟦1 5 −2;0 3 4⟧ ⟹ A^t = ⟦1 0;5 3;−2 4⟧$. Era 2 × 3 y pasa a ser 3 × 2.
### Mirando las opciones
Mira primero el **tamaño**: si A es 2 × 3, descarta todo lo que no sea 3 × 2. Después comprueba un número que no esté en la diagonal. En una matriz cuadrada, la diagonal **no cambia** y los demás se reflejan como en un espejo.
= Matriz simétrica: la que es igual a su traspuesta. Los números a los dos lados de la diagonal se repiten.
! Al trasponer un producto, **se cambia el orden**: $(A·B)^t = B^t·A^t$. En la suma no hace falta: $(A + B)^t = A^t + B^t$.
? ¿Cuánto tiene que valer $a$ para que $⟦2 a;7 1⟧$ sea simétrica? :: **7**. Los dos números que no están en la diagonal tienen que ser iguales.

## 1.3 | Sumar, restar y multiplicar por un número | 2 | PEC de matrices
Se hace **casilla a casilla**. Solo se pueden sumar matrices del **mismo tamaño**.
> $2·⟦1 3;−2 0⟧ − ⟦4 1;5 −3⟧ = ⟦2 6;−4 0⟧ − ⟦4 1;5 −3⟧ = ⟦−2 5;−9 3⟧$
### Mirando las opciones
**Calcula una sola casilla**: busca una en la que las tres opciones tengan números distintos. Si con ella quedan dos, calcula otra.
! Al restar una matriz, se cambia el signo de todas sus casillas. $0 − (−3) = 3$.
? ¿Se pueden sumar una matriz 2 × 3 y otra 3 × 2? :: **No**. Tienen que tener el mismo tamaño.

## 1.4 | Multiplicar matrices | 3 | PEC de matrices
No se multiplica casilla a casilla. Se multiplica **una fila de la primera por una columna de la segunda**: el primero por el primero, el segundo por el segundo, y se suma todo.
@ m2-producto
Para que se pueda, las **columnas de la primera tienen que ser tantas como las filas de la segunda**. El resultado tiene las filas de la primera y las columnas de la segunda: (2 × **3**) · (**3** × 4) da 2 × 4.
> $⟦1 2;3 −1⟧·⟦4 0;5 2⟧$. Fila 1 por columna 1: $1·4 + 2·5 = 14$. Fila 1 por columna 2: $1·0 + 2·2 = 4$. Fila 2 por columna 1: $3·4 − 1·5 = 7$. Fila 2 por columna 2: $3·0 − 1·2 = −2$. Resultado: $⟦14 4;7 −2⟧$.
### Mirando las opciones
En preguntas como «calcula $A·B^t + C$», no hagas la matriz entera. **Elige la casilla que más cambie entre opciones** y calcula solo esa: su fila de A, su columna de $B^t$ y al final suma el número de C que está en el mismo sitio.
! **El orden importa**: $A·B$ y $B·A$ suelen ser distintas. Además, primero se multiplica y después se suma, igual que con los números.
! La columna de $B^t$ es una **fila de B**. Puedes hacer «fila de A por fila de B» y te ahorras escribir la traspuesta.
? ¿De qué tamaño es el producto de una 3 × 2 por una 2 × 5? :: **3 × 5**.

## 1.5 | El determinante | 3
= Determinante: un número que se calcula a partir de una matriz cuadrada. Su papel principal es contestar a una pregunta: ¿es cero o no?
Si **no es 0**, todo funciona: hay inversa, el rango es completo, los vectores forman base y el sistema tiene una sola solución. Si **es 0**, algo sobra o falla.
### Dos por dos
Multiplica en diagonal y resta:
$$ det(⟦a b;c d⟧) = a·d − b·c
Primero la diagonal que **baja**, de la esquina de arriba a la izquierda a la de abajo a la derecha. Después se resta la otra.
> $det(⟦4 3;2 5⟧)$. La que baja: $4·5 = 20$. La otra: $3·2 = 6$. Resultado: $20 − 6 = 14$.
> Con un negativo: $det(⟦4 −3;2 5⟧)$. La que baja: 20. La otra: $−3·2 = −6$. Resultado: $20 − (−6) = 26$. Restar un negativo es sumar.
### Tres por tres: Sarrus
Es la misma idea con más diagonales: **tres que bajan, sumando, y tres que suben, restando**. Cada una multiplica tres números. Las que se salen de la matriz siguen por el otro lado, como en el dibujo.
@ m2-sarrus
> $det(⟦1 2 0;3 1 4;0 2 5⟧)$. Bajan: $1·1·5 + 2·4·0 + 0·3·2 = 5$. Suben: $0·1·0 + 2·4·1 + 5·3·2 = 38$. Resultado: $5 − 38 = −33$.
Calcula las dos sumas **por separado** y réstalas al final. Así no se pierde ningún signo. Si en la matriz hay ceros, varios productos valen 0 y se acaba antes.
### Para qué se usa en el test
- **«¿Tiene inversa?»** Sí, si el determinante no es 0.
- **«¿Forman una base?»** Pones los vectores en filas. Sí, si no es 0.
- **«¿Cuántas soluciones tiene el sistema?»** Con tantas ecuaciones como incógnitas, una sola si no es 0.
- **«¿Para qué valor de $k$…?»** Escribes el determinante con la $k$ y miras qué opción lo hace 0.
> «¿Para qué $k$ no tiene inversa $⟦k 4;3 6⟧$?»
> a) 2
> b) 6
> c) 12
> No tiene inversa si el determinante, $6k − 12$, vale 0.
> a) $6·2 − 12 = 0$: sí.
> b) $6·6 − 12 = 24$: no.
> c) $6·12 − 12 = 60$: no.
> Es la **a)**.
### Atajos para no calcular
- Si hay una fila o una columna de ceros, vale **0**.
- Si dos filas son iguales o una es múltiplo de la otra, vale **0**.
- Si la matriz es triangular, es el **producto de la diagonal**.
- $det(A·B) = det(A)·det(B)$ y $det(A^t) = det(A)$.
! Si multiplicas por 2 una matriz 3 × 3, el determinante se multiplica por **$2^3 = 8$**, porque se multiplica cada una de las tres filas.
? ¿Cuánto vale $det(⟦3 5;2 4⟧)$? :: $3·4 − 5·2 =$ **2**.

## 1.6 | La matriz inversa | 3 | PEC de matrices
= Matriz inversa, A⁻¹: la que, multiplicada por A, da la **identidad**. Es como el inverso de un número: $5·[1/5] = 1$.
Solo existe si A es cuadrada y su **determinante no es 0**.
### Dos por dos: receta de memoria
**Se cambian los de la diagonal, se cambia el signo de los otros dos y se divide todo entre el determinante.**
$$ ⟦a b;c d⟧^{−1} = [1/a·d − b·c]·⟦d −b;−c a⟧
> $A = ⟦2 1;5 3⟧$. Determinante: $6 − 5 = 1$. Inversa: $⟦3 −1;−5 2⟧$.
### Mirando las opciones
Si las opciones son matrices enteras, no calcules la inversa: **multiplica A por cada opción** y mira si sale la identidad. Basta con la fila 1 de A. Por la columna 1 de la opción tiene que dar **1**; por la columna 2, **0**.
> «¿Cuál es la inversa de $A = ⟦2 1;5 3⟧$?»
> a) $⟦−3 1;5 −2⟧$
> b) $⟦3 −1;−5 2⟧$
> c) $⟦3 1;5 2⟧$
> La fila 1 de A es (2, 1). La multiplicas por la columna 1 de cada opción. Tiene que dar 1.
> a) $2·(−3) + 1·5 = −1$: no.
> b) $2·3 + 1·(−5) = 1$: sí.
> c) $2·3 + 1·5 = 11$: no.
> Es la **b)**. Si dos opciones dieran 1, las separas con la columna 2, que tiene que dar 0. En la b), $2·(−1) + 1·2 = 0$.
En una 3 × 3 se hace igual, pero sumando tres productos en vez de dos.
### Si piden un solo número de la inversa de una 3 × 3
Aquí las opciones son números sueltos y hay que hacer la cuenta. Son cuatro pasos, siempre los mismos:
1. **Da la vuelta a la posición.** Si piden la fila 1, columna 2, trabajas con la **fila 2, columna 1**.
2. **Tacha en A** esa fila y esa columna. Queda una 2 × 2: calcula su determinante.
3. **Pon el signo** que toca en esa posición del tablero. Si es un menos, cambias el signo del número.
4. **Divide entre $det(A)$**, el determinante de la matriz grande.
$$ "signos: "⟦+ − +;− + −;+ − +⟧
Para saber el signo sin el tablero, suma fila y columna: si sale **par, más; si sale impar, menos**.
> «¿Qué número hay en la fila 1, columna 2 de la inversa de $A = ⟦1 2 0;0 1 3;1 0 1⟧$?»
> a) $[2/7]$
> b) $[3/7]$
> c) $−[2/7]$
> Das la vuelta: fila 2, columna 1. Las tachas en A y queda $⟦2 0;0 1⟧$, que vale $2·1 − 0·0 = 2$.
> Signo: $2 + 1 = 3$, impar, así que menos. Queda $−2$.
> El determinante de A, con Sarrus: bajan $1 + 6 + 0 = 7$ y suben 0. Vale 7.
> Divides: $−[2/7]$. Es la **c)**. La a) olvida el signo y la b) no da la vuelta a la posición.
! El fallo más común es tachar la fila y la columna que te dicen, sin darles la vuelta.
? ¿Para qué valor de $k$ no tiene inversa $⟦k 6;1 3⟧$? :: $3k − 6 = 0$, así que **$k = 2$**.

## 1.7 | Ecuaciones con matrices | 2
Es una ecuación como $5x = 20$, pero con matrices: conoces A y B, y buscas la matriz X que multiplicada por A da B.
### Mirando las opciones
Tienes delante tres matrices que podrían ser X. **Pon cada una en el sitio de la X, multiplica y mira si sale B**. No necesitas despejar ni calcular ninguna inversa.
> «¿Qué matriz X cumple $⟦1 1;0 1⟧·X = ⟦3 5;1 2⟧$?»
> a) $⟦3 2;1 1⟧$
> b) $⟦2 3;1 2⟧$
> c) $⟦4 7;1 2⟧$
> Empieza por una sola casilla, la de arriba a la izquierda de B, que es 3. Sale de la fila 1 de A, (1, 1), por la columna 1 de la opción.
> a) $1·3 + 1·1 = 4$: no.
> b) $1·2 + 1·1 = 3$: sí.
> c) $1·4 + 1·1 = 5$: no.
> Es la **b)**. Si dos opciones dieran 3, probarías otra casilla.
! Respeta el orden del enunciado. Si pone $A·X$, va primero A y después la opción. Si pone $X·A$, va **primero la opción** y después A.
### Haciendo la cuenta
En $5x = 20$ divides entre 5, que es lo mismo que multiplicar por $[1/5]$. Con matrices **no se puede dividir**, pero sí multiplicar por la inversa, que hace el mismo papel: $A^{−1}·A$ da la identidad y la A desaparece.
$$ A·X = B ⟹ X = A^{−1}·B ;; X·A = B ⟹ X = B·A^{−1}
La única dificultad es el lado, porque en las matrices el orden importa. **La inversa va en el mismo lado donde estaba A**: si A estaba a la izquierda de X, la inversa va a la izquierda de B.
> Con las matrices de antes: A está a la izquierda, así que $X = A^{−1}·B$.
> La inversa de $⟦1 1;0 1⟧$ es $⟦1 −1;0 1⟧$, porque el determinante es 1.
> $X = ⟦1 −1;0 1⟧·⟦3 5;1 2⟧ = ⟦2 3;1 2⟧$. Sale la b), como antes.
### Si hay otra matriz sumando
Primero la pasas restando, como en cualquier ecuación: de $A·X + C = B$ sale $A·X = B − C$. Haces esa resta y sigues igual.
? ¿Cómo se despeja X en $X·A = B$? :: **$X = B·A^{−1}$**, con la inversa a la derecha.

## 1.8 | El rango | 3 | PEC de matrices
= Rango: cuántas filas de la matriz aportan información **nueva**. Una fila que se puede obtener sumando o multiplicando otras no cuenta.
> $⟦1 2 3;2 4 6;0 1 1⟧$. La segunda fila es el doble de la primera: no aporta nada. Quedan dos filas útiles. Rango **2**.
### Mirando las opciones
El rango nunca pasa del **menor** de los dos tamaños: una matriz 2 × 3 tiene como mucho rango 2. Antes de calcular, busca filas que sobren: repetidas, una múltiplo de otra, o una que sea la suma o la resta de otras dos.
> «¿Qué rango tiene $⟦1 2 3;0 1 1;1 3 4⟧$?»
> a) 1
> b) 2
> c) 3
> La tercera fila es la suma de las otras dos: $1 + 0 = 1$, $2 + 1 = 3$ y $3 + 1 = 4$. Sobra, así que el rango no puede ser 3: la **c)**, fuera.
> Las otras dos, (1, 2, 3) y (0, 1, 1), no son una múltiplo de la otra. Cuentan las dos. Es la **b)**.
### Haciendo la cuenta
Si no ves ninguna fila que sobre, usa determinantes. El rango es el tamaño del **mayor determinante distinto de 0** que puedas encontrar dentro.
1. ¿El determinante 3 × 3 no es 0? El rango es **3**.
2. ¿Es 0? Busca un cuadrado 2 × 2 cuyo determinante no sea 0. Si lo hay, el rango es **2**.
3. ¿Todos valen 0? El rango es **1**. Solo la matriz de ceros tiene rango 0.
> Con la matriz de antes. El determinante 3 × 3: bajan $4 + 2 + 0 = 6$ y suben $3 + 3 + 0 = 6$. Vale $6 − 6 = 0$, así que no es 3.
> Coges un cuadrado 2 × 2 de dentro, el de la esquina: $⟦1 2;0 1⟧$ vale $1·1 − 2·0 = 1$. No es 0: el rango es **2**.
! Una fila no es «sobrante» por tener algún cero. Solo sobra si es toda de ceros o sale de las demás.
? ¿Qué rango tiene $⟦1 −2;−3 6⟧$? :: **1**. La segunda fila es la primera por −3.

## 1.9 | El rango cuando hay un parámetro | 3 | PEC de matrices
Te dan una matriz con una $k$ dentro y te piden el rango según lo que valga. La $k$ es un número que todavía no conoces. Con casi todos los valores el rango es el máximo. Solo baja con uno o dos **valores especiales**, y esos son los que buscas.
### Mirando las opciones
**Mete cada valor en la matriz.** En una 2 × 2, el rango baja a 1 cuando una fila es múltiplo de la otra. En una 3 × 3, baja cuando el determinante da 0.
> «¿Para qué valor de $k$ tiene rango 1 la matriz $⟦k 2;3 6⟧$?»
> a) $k = 3$
> b) $k = 1$
> c) $k = 2$
> Mira la columna sin $k$: para pasar de 2 a 6 se multiplica por 3. La otra columna tiene que hacer lo mismo y pasar de $k$ a 3.
> a) $3·3 = 9$: no.
> b) $1·3 = 3$: sí.
> c) $2·3 = 6$: no.
> Es la **b)**.
### Haciendo la cuenta
1. Calcula el **determinante** con la $k$ dentro.
2. **Iguálalo a 0** y resuelve. Esos son los valores especiales.
3. Para cualquier otro valor, el rango es el **máximo**. En los especiales, sustituye y mira cuánto baja.
> La misma matriz, $⟦k 2;3 6⟧$. Determinante: $k·6 − 2·3 = 6k − 6$.
> Lo igualas a 0: $6k − 6 = 0$, así que $k = 1$. Ese es el valor especial.
> Si $k ≠ 1$, el determinante no es 0 y el rango es 2. Si $k = 1$, la matriz es $⟦1 2;3 6⟧$, con una fila triple de la otra: rango 1.
A veces las opciones dan la respuesta entera: «rango 1 si $k = 1$ y rango 2 si $k ≠ 1$». El signo $≠$ se lee «distinto de».
! Si ya hay dos filas proporcionales **sin la $k$**, el determinante es 0 siempre. El rango no puede llegar a 3 para ningún valor.
! Si la matriz no es cuadrada, prueba varios cuadrados. Basta con que **uno** no sea 0.
? ¿Para qué $k$ tiene rango 1 la matriz $⟦2 k;4 10⟧$? :: $20 − 4k = 0$, así que **$k = 5$**.

# 2 | Sistemas de ecuaciones

## 2.1 | Del enunciado al sistema | 3 | PEC de matrices
Te cuentan una historia y te piden qué sistema la representa. No hay que resolver nada, solo **traducir frase a frase**.
1. Pon nombre a lo que no sabes: $x$, $y$, $z$.
2. Cada frase con un número es **una ecuación**.
3. Comprueba las unidades: no se pueden sumar cajas con euros.
> Una floristería prepara 40 ramos, pequeños ($x$), medianos ($y$) y grandes ($z$), con 6, 10 y 15 flores. Usa 365 flores. Hay el triple de pequeños que de grandes.
> Ramos: $x + y + z = 40$. Flores: $6x + 10y + 15z = 365$. El triple: $x = 3z$, que también se escribe $x − 3z = 0$.
### Mirando las opciones
Las opciones casi siempre cambian la frase de comparación. **Inventa números que cumplan la frase** y mételos en cada opción.
> «Hay el triple de ramos pequeños ($x$) que de grandes ($z$)». ¿Qué ecuación es?
> a) $3x − z = 0$
> b) $x − 3z = 0$
> c) $x − z = 3$
> Si hubiera 1 grande, habría 3 pequeños: $x = 3$ y $z = 1$.
> a) $3·3 − 1 = 8$, y tenía que dar 0: no.
> b) $3 − 3·1 = 0$: sí.
> c) $3 − 1 = 2$, y tenía que dar 3: no.
> Es la **b)**.
! «Tres veces más pequeños que grandes» es **$x = 3z$**. El número multiplica a la cantidad que es menor. Ponerlo al otro lado es el error más buscado.
! Si te dan una tabla de ventas por ciudad y los ingresos de cada ciudad, cada ecuación es **una ciudad**, aunque en la tabla las ciudades vayan en columnas.
? «Hay 5 sillas más que mesas». Sillas $s$, mesas $m$. :: **$s = m + 5$**. Aquí se suma, no se multiplica.

## 2.2 | Cuántas soluciones tiene un sistema | 3 | PEC de matrices
Un sistema puede tener una solución, infinitas o ninguna. Cada caso tiene un nombre largo que hay que saber traducir.
= Compatible determinado: tiene **una sola** solución.
= Compatible indeterminado: tiene **infinitas** soluciones.
= Incompatible: **no tiene** solución. Las ecuaciones se contradicen.
@ m2-rectas
### Mirando las opciones: divide lo de abajo entre lo de arriba
Con dos ecuaciones basta con tres divisiones: la $x$ de abajo entre la $x$ de arriba, la $y$ entre la $y$ y el número suelto (el __término independiente__) entre el otro número suelto.
- Los dos primeros resultados son **distintos**: una sola solución.
- Los **tres son iguales**: infinitas. Es la misma ecuación escrita dos veces.
- Los dos primeros son **iguales y el tercero no**: ninguna. Las ecuaciones se contradicen.
> «¿Cómo es el sistema $⟪x + 2y = 5;3x + 6y = 14⟫$?»
> a) Compatible determinado
> b) Compatible indeterminado
> c) Incompatible
> Divides: $[3/1] = 3$, $[6/2] = 3$ y $[14/5] = 2,8$.
> Los dos primeros son iguales y el tercero no. No tiene solución: es la **c)**.
### Con rangos
Con tres ecuaciones o más se compara el rango de dos matrices.
= Matriz ampliada: la de los coeficientes con una columna más, la de los términos independientes. Se escribe $A^*$.
¿ ¿Es rg(A) igual a rg(A*)?
→ No: incompatible
→ Sí, y coincide con el número de incógnitas: compatible determinado
→ Sí, pero es menor que el número de incógnitas: compatible indeterminado
Es el teorema de **Rouché-Frobenius**.
> Un sistema con 3 incógnitas tiene $rg(A) = 2$ y $rg(A^*) = 2$. Son iguales, así que hay solución. Pero 2 es menor que 3 incógnitas: hay infinitas. Es **compatible indeterminado**.
! Tener tantas ecuaciones como incógnitas no garantiza una sola solución. Una ecuación puede repetir a otra.
? $rg(A) = 2$, $rg(A^*) = 3$. ¿Cómo es el sistema? :: **Incompatible**. Los rangos no coinciden.

## 2.3 | Sistemas con un parámetro | 3 | PEC de matrices
«¿Para qué valor de $m$ el sistema es incompatible?». Es la pregunta de sistemas que más se repite. La $m$ es un número que te falta por conocer.
### Mirando las opciones
Mete cada valor en el sistema y usa las divisiones del apartado anterior.
> «¿Para qué valor de $m$ es incompatible $⟪x + 2y = 3;2x + my = 8⟫$?»
> a) $m ≠ 4$
> b) $m = 4$
> c) $m = 2$
> Para que sea incompatible, los dos primeros resultados tienen que ser iguales y el tercero, distinto. El de la $x$ es $[2/1] = 2$ y el del número suelto, $[8/3] = 2,67$.
> b) La $y$ da $[4/2] = 2$. Salen 2, 2 y 2,67: sí.
> c) La $y$ da $[2/2] = 1$. Salen 2 y 1, distintos: tiene una solución. No.
> La a) es justo lo contrario: con todos los valores que no son 4, hay una solución. Es la **b)**.
### Qué forma tiene la respuesta
- **Compatible determinado** (una solución): suele ser «$m ≠$ …», todos los números menos el que hace **0 el determinante**.
- **Incompatible o indeterminado:** suele ser un valor suelto, como $m = 4$.
### Haciendo la cuenta
1. Calcula el **determinante de los coeficientes** e iguálalo a 0. Salen los valores especiales.
2. Para cualquier otro valor, el sistema es **compatible determinado**.
3. En cada valor especial, sustituye y mira si las ecuaciones **se repiten** (infinitas soluciones) o **se contradicen** (ninguna).
> El mismo sistema. Determinante de $⟦1 2;2 m⟧$: $1·m − 2·2 = m − 4$. Vale 0 si $m = 4$.
> Si $m ≠ 4$, una solución.
> Si $m = 4$, queda $x + 2y = 3$ y $2x + 4y = 8$. El doble de la primera sería $2x + 4y = 6$, no 8. Se contradicen: **incompatible**.
! Con dos valores especiales, uno puede ser incompatible y el otro indeterminado. No contestes con el primero que salga: **compruébalos por separado**.
! El determinante solo usa los coeficientes. Los términos independientes no entran, aunque lleven la $m$.
? El determinante es $(m − 1)·(m + 3)$. ¿Para qué valores hay una sola solución? :: Para **$m ≠ 1$ y $m ≠ −3$**.

## 2.4 | Resolver por Gauss | 3 | PEC de matrices
Hay que hallar $x$, $y$ y $z$ a la vez. Con las opciones delante casi nunca hace falta resolver.
### Mirando las opciones
Si cada opción da los tres valores, **mételos en las ecuaciones**. En cuanto falle una, fuera.
> «¿Cuál es la solución de $⟪x + y + z = 6;2x + y − z = 1;x − y + 2z = 5⟫$?»
> a) $x = 1$, $y = 2$, $z = 3$
> b) $x = 2$, $y = 1$, $z = 3$
> c) $x = 3$, $y = 2$, $z = 1$
> En la primera, las tres suman 6: no separa. Prueba la segunda, $2x + y − z$, que tiene que dar 1.
> a) $2 + 2 − 3 = 1$: sí.
> b) $4 + 1 − 3 = 2$: no.
> c) $6 + 2 − 1 = 7$: no.
> La a) también cumple la tercera: $1 − 2 + 6 = 5$. Es la **a)**.
Si solo te dan el valor de una letra («¿cuánto vale $y$?»), no puedes sustituir directamente: usa Cramer, que calcula una sola. Está en el apartado siguiente.
### Haciendo la cuenta
= Método de Gauss: hacer ceros **por debajo de la diagonal** hasta que la última ecuación tenga una sola incógnita. Luego se resuelve de abajo arriba.
Está permitido cambiar filas de orden, multiplicar una fila por un número que no sea 0 y sumarle a una fila un múltiplo de otra.
> El mismo sistema. Quitas la $x$ de las filas 2 y 3, y después la $y$ de la fila 3.
> **Fila 2 menos 2 veces la fila 1.** La $x$ se va; $y − 2y = −y$; $−z − 2z = −3z$; $1 − 12 = −11$. Queda $−y − 3z = −11$.
> **Fila 3 menos la fila 1.** La $x$ se va; $−y − y = −2y$; $2z − z = z$; $5 − 6 = −1$. Queda $−2y + z = −1$.
> **Nueva fila 3 menos 2 veces la nueva fila 2.** La $y$ se va; $z + 6z = 7z$; $−1 + 22 = 21$. Queda $7z = 21$, así que $z = 3$.
> **Hacia arriba.** $−y − 9 = −11$, así que $y = 2$. Y $x + 2 + 3 = 6$, así que $x = 1$.
### Qué indica la última fila
- $0 = 5$: contradicción. **Incompatible**.
- $0 = 0$: ecuación repetida. **Infinitas soluciones**.
- $7z = 21$: una sola solución.
? Al hacer Gauss llegas a $0 = 0$. ¿Qué significa? :: Que una ecuación **sobraba**. El sistema tiene infinitas soluciones, si no hay otra que se contradiga.

## 2.5 | Cramer: calcular una sola incógnita | 2 | PEC de matrices
Sirve cuando te piden **solo una letra** y el determinante de los coeficientes no es 0.
### Mirando las opciones
Con dos incógnitas también puedes probar: metes la opción en la primera ecuación, sacas la otra letra y miras si se cumple la segunda.
> «¿Cuánto vale $y$ en $⟪2x + y = 4;x − 3y = 9⟫$?»
> a) 2
> b) −2
> c) 3
> Saco la $x$ de la primera y miro si $x − 3y$ da 9.
> a) $2x + 2 = 4$, $x = 1$. Entonces $1 − 6 = −5$: no.
> b) $2x − 2 = 4$, $x = 3$. Entonces $3 + 6 = 9$: sí.
> c) $2x + 3 = 4$, $x = 0,5$. Entonces $0,5 − 9 = −8,5$: no.
> Es la **b)**.
### Haciendo la cuenta
Son dos determinantes y una división. Para sacar una incógnita, **cambia su columna por la de los términos independientes**, calcula el determinante y divide entre el determinante original.
$$ x = [det(A_x)/det(A)] ;; y = [det(A_y)/det(A)] ;; z = [det(A_z)/det(A)]
> El mismo sistema. Los coeficientes son $⟦2 1;1 −3⟧$, que vale $2·(−3) − 1·1 = −7$.
> Piden la $y$: quitas su columna, (1, −3), y pones los números de la derecha, (4, 9). Queda $⟦2 4;1 9⟧$, que vale $2·9 − 4·1 = 14$.
> Divides: $y = [14/−7] = −2$.
Con tres incógnitas es igual, con determinantes 3 × 3.
! No cambies la fila: se cambia la **columna** de la incógnita que buscas.
### También con la inversa
Un sistema se escribe $A·X = B$ y se resuelve $X = A^{−1}·B$. Conviene si ya te dan la inversa.
? ¿Qué columna se cambia para calcular $z$? :: La **tercera**, la de los coeficientes de $z$.

## 2.6 | Infinitas soluciones y sistemas homogéneos | 3 | PEC de matrices
Cuando hay infinitas soluciones, no se pueden escribir todas. Se escribe una **receta con una letra**, $t$: cada valor de $t$ da una solución.
### Mirando las opciones
Dale a la $t$ un valor fácil, $t = 1$, y **mete los números que salgan en la ecuación**. Si dos opciones pasan la prueba, repite con $t = 0$.
> «¿Cuáles son las soluciones de $⟪x + 2y = 6;2x + 4y = 12⟫$?»
> a) $(6 − 2t, t)$
> b) $(2t, t)$
> c) $(6 + 2t, t)$
> La segunda ecuación es la primera por 2: basta con probar $x + 2y$, que tiene que dar 6. Con $t = 1$:
> a) Sale (4, 1): $4 + 2 = 6$, sí.
> b) Sale (2, 1): $2 + 2 = 4$, no.
> c) Sale (8, 1): $8 + 2 = 10$, no.
> Es la **a)**.
### Haciendo la cuenta
> Solo hay una ecuación que cuente, $x + 2y = 6$. Dejas libre la $y$ y la llamas $t$.
> Despejas la otra: $x = 6 − 2t$. Las soluciones son $(6 − 2t, t)$.
> Con $t = 0$ sale (6, 0) y con $t = 1$, (4, 1). Cada $t$ da una distinta.
! La misma recta se puede escribir de varias maneras: $(6 − 2t, t)$ y $(t, 3 − 0,5t)$ son iguales. Si tu resultado no aparece, **no has fallado**: comprueba las opciones una a una.
= Sistema homogéneo: el que tiene **todos los términos independientes iguales a 0**. Siempre tiene solución, porque (0, 0, 0) cumple. Nunca es incompatible.
- Determinante distinto de 0: **solo la solución (0, 0, 0)**.
- Determinante igual a 0: **infinitas soluciones**, todas proporcionales entre sí si solo hay una $t$.
> $⟪x − 2y = 0;3x − 6y = 0⟫$. La segunda repite a la primera. $x = 2y$: las soluciones son $(2t, t)$.
? ¿Puede ser incompatible un sistema homogéneo? :: **No**. Al menos tiene la solución en la que todo vale 0.

## 2.7 | Problemas de precios y beneficio | 2
Estos ejercicios juntan todo: planteas el sistema, lo resuelves y luego usas la solución para calcular un beneficio.
### Mirando las opciones
Si te piden los precios, no resuelvas nada. Con los precios de cada opción, calcula los ingresos de **un mes**. Si no dan lo que dice el enunciado, fuera.
> Un gimnasio vende bonos básicos y completos. En abril, 20 básicos y 10 completos dieron 1.100 €. En mayo, 15 básicos y 20 completos dieron 1.450 €. ¿Cuánto vale el bono básico y cuánto el completo?
> a) básico 40 €, completo 30 €
> b) básico 30 €, completo 50 €
> c) básico 50 €, completo 30 €
> Abril tiene que dar 1.100. La a) da $20·40 + 10·30 = 1.100$. La b), $600 + 500 = 1.100$. La c), $1.000 + 300 = 1.300$: fuera.
> Mayo tiene que dar 1.450. La a) da $15·40 + 20·30 = 1.200$: fuera. La b), $450 + 1.000 = 1.450$. Es la **b)**.
### Haciendo la cuenta
> El sistema es $⟪20x + 10y = 1.100;15x + 20y = 1.450⟫$.
> De la primera, dividiendo entre 10: $2x + y = 110$, así que $y = 110 − 2x$.
> Lo metes en la segunda: $15x + 20·(110 − 2x) = 1.450$. Es decir, $15x + 2.200 − 40x = 1.450$, y $−25x = −750$. Sale $x = 30$ e $y = 50$.
### Y ahora, el beneficio
$$ B = "ingresos" − "costes" = ("precio" − "coste unitario")·"unidades"
> Cada bono básico le cuesta al gimnasio 12 € y cada completo, 20 €. Gana $30 − 12 = 18$ € por básico y $50 − 20 = 30$ € por completo.
> En los dos meses vende $20 + 15 = 35$ básicos y $10 + 20 = 30$ completos.
> Beneficio: $35·18 + 30·30 = 630 + 900 = 1.530$ €.
! Fíjate en si el coste se paga por unidad **vendida** o por unidad **ofrecida**. En un tren o un hotel, las plazas vacías también cuestan.
? Precio 25 €, coste 15 €, 40 unidades vendidas. ¿Beneficio? :: $(25 − 15)·40 =$ **400 €**.
`;
