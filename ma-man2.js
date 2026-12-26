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
### Haciendo la cuenta
Es el tamaño del **mayor determinante distinto de 0** que puedas encontrar dentro.
1. ¿El determinante 3 × 3 no es 0? El rango es **3**.
2. ¿Es 0? Busca un cuadrado 2 × 2 cuyo determinante no sea 0. Si lo hay, el rango es **2**.
3. ¿Todos valen 0? El rango es **1**. Solo la matriz de ceros tiene rango 0.
### Mirando las opciones
El rango nunca pasa del **menor** de los dos tamaños: una matriz 2 × 3 tiene como mucho rango 2. Antes de calcular, busca filas repetidas, proporcionales o que sean la suma de otras dos.
! Una fila no es «sobrante» por tener algún cero. Solo sobra si es toda de ceros o sale de las demás.
? ¿Qué rango tiene $⟦1 −2;−3 6⟧$? :: **1**. La segunda fila es la primera por −3.

## 1.9 | El rango cuando hay un parámetro | 3 | PEC de matrices
Te dan una matriz con una $k$ dentro y te piden el rango según lo que valga. El método no cambia nunca:
1. Calcula el **determinante** con la $k$ dentro.
2. **Iguálalo a 0** y resuelve. Esos son los valores especiales.
3. Para cualquier otro valor, el rango es el **máximo**. En los especiales, sustituye y mira cuánto baja.
> $⟦k 2;3 6⟧$. Determinante: $6k − 6$. Vale 0 si $k = 1$. Si $k ≠ 1$, el rango es 2. Si $k = 1$, la matriz es $⟦1 2;3 6⟧$, con filas proporcionales: rango 1.
### Mirando las opciones
Las opciones se diferencian en el valor especial. **Mete cada valor en la matriz** y mira si las filas salen proporcionales (en 2 × 2) o si el determinante da 0 (en 3 × 3). Solo lo hará uno.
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
Las opciones casi siempre cambian la frase de comparación. **Prueba con números**: si hubiera 1 ramo grande, habría 3 pequeños. Mete $x = 3$, $z = 1$ en cada opción. En $x − 3z = 0$ cuadra; en $3x − z = 0$ da 8; en $x − z = 3$ da 2.
! «Tres veces más pequeños que grandes» es **$x = 3z$**. El número multiplica a la cantidad que es menor. Ponerlo al otro lado es el error más buscado.
! Si te dan una tabla de ventas por ciudad y los ingresos de cada ciudad, cada ecuación es **una ciudad**, aunque en la tabla las ciudades vayan en columnas.
? «Hay 5 sillas más que mesas». Sillas $s$, mesas $m$. :: **$s = m + 5$**. Aquí se suma, no se multiplica.

## 2.2 | Cuántas soluciones tiene un sistema | 3 | PEC de matrices
Un sistema puede tener una solución, infinitas o ninguna. Cada caso tiene un nombre largo que hay que saber traducir.
= Compatible determinado: tiene **una sola** solución.
= Compatible indeterminado: tiene **infinitas** soluciones.
= Incompatible: **no tiene** solución. Las ecuaciones se contradicen.
@ m2-rectas
### Truco con dos ecuaciones
Compara los coeficientes:
- Los de $x$ e $y$ **no son proporcionales**: una solución.
- Todo es proporcional, **también el término independiente**: infinitas. Es la misma ecuación escrita dos veces.
- Los de $x$ e $y$ son proporcionales **y el término independiente no**: ninguna.
> $⟪x + 2y = 5;3x + 6y = 14⟫$. La segunda fila es la primera por 3 en la izquierda, pero $5·3 = 15$, no 14. Es **incompatible**.
### Con rangos
= Matriz ampliada: la de los coeficientes con una columna más, la de los términos independientes. Se escribe $A^*$.
¿ ¿Es rg(A) igual a rg(A*)?
→ No: incompatible
→ Sí, y coincide con el número de incógnitas: compatible determinado
→ Sí, pero es menor que el número de incógnitas: compatible indeterminado
Es el teorema de **Rouché-Frobenius**.
! Tener tantas ecuaciones como incógnitas no garantiza una sola solución. Una ecuación puede repetir a otra.
? $rg(A) = 2$, $rg(A^*) = 3$. ¿Cómo es el sistema? :: **Incompatible**. Los rangos no coinciden.

## 2.3 | Sistemas con un parámetro | 3 | PEC de matrices
«¿Para qué valor de $m$ el sistema es incompatible?». Es la pregunta de sistemas que más se repite.
### Haciendo la cuenta
1. Calcula el **determinante de los coeficientes** e iguálalo a 0. Salen los valores especiales.
2. Para cualquier otro valor, el sistema es **compatible determinado**.
3. En cada valor especial, sustituye y mira si las ecuaciones **se repiten** (infinitas soluciones) o **se contradicen** (ninguna).
> $⟪x + 2y = 3;2x + my = 8⟫$. Determinante: $m − 4$. Si $m ≠ 4$, una solución. Si $m = 4$, queda $x + 2y = 3$ y $2x + 4y = 8$. El doble de la primera sería 6, no 8: **incompatible**.
### Mirando las opciones
Traduce la pregunta y prueba:
- **Compatible determinado:** la respuesta suele ser de la forma «$m ≠$ …». Es el valor que hace **0 el determinante**.
- **Incompatible o indeterminado:** suele ser un valor suelto. Mételo y mira si las ecuaciones se contradicen o se repiten.
! Con dos valores especiales, uno puede ser incompatible y el otro indeterminado. No contestes con el primero que salga: **compruébalos por separado**.
! El determinante solo usa los coeficientes. Los términos independientes no entran, aunque lleven la $m$.
? El determinante es $(m − 1)·(m + 3)$. ¿Para qué valores hay una sola solución? :: Para **$m ≠ 1$ y $m ≠ −3$**.

## 2.4 | Resolver por Gauss | 3 | PEC de matrices
= Método de Gauss: hacer ceros **por debajo de la diagonal** hasta que la última ecuación tenga una sola incógnita. Luego se resuelve de abajo arriba.
Está permitido cambiar filas de orden, multiplicar una fila por un número que no sea 0 y sumarle a una fila un múltiplo de otra.
> $⟪x + y + z = 6;2x + y − z = 1;x − y + 2z = 5⟫$
> 1. A la fila 2 le quito 2 veces la fila 1: $−y − 3z = −11$.
> 2. A la fila 3 le quito la fila 1: $−2y + z = −1$.
> 3. A la nueva fila 3 le quito 2 veces la nueva fila 2: $7z = 21$, así que $z = 3$.
> 4. Hacia arriba: $−y − 9 = −11$, $y = 2$; $x + 2 + 3 = 6$, $x = 1$.
### Mirando las opciones
Si las opciones son ternas, **sustituye en las tres ecuaciones**. Si solo te dan el valor de una incógnita («¿cuánto vale $y$?»), no puedes sustituir directamente: usa Cramer, que calcula una sola.
### Qué indica la última fila
- $0 = 5$: contradicción. **Incompatible**.
- $0 = 0$: ecuación repetida. **Infinitas soluciones**.
- $7z = 21$: una sola solución.
? Al hacer Gauss llegas a $0 = 0$. ¿Qué significa? :: Que una ecuación **sobraba**. El sistema tiene infinitas soluciones, si no hay otra que se contradiga.

## 2.5 | Cramer: calcular una sola incógnita | 2 | PEC de matrices
Sirve cuando el determinante de los coeficientes no es 0. Para sacar una incógnita, **cambia su columna por la de los términos independientes**, calcula el determinante y divide entre el determinante original.
$$ x = [det(A_x)/det(A)] ;; y = [det(A_y)/det(A)] ;; z = [det(A_z)/det(A)]
> $⟪2x + y = 4;x − 3y = 9⟫$. $det(A) = −6 − 1 = −7$. Para $y$, cambio la segunda columna: $det(⟦2 4;1 9⟧) = 18 − 4 = 14$. Entonces $y = [14/−7] = −2$.
Es el método más corto cuando preguntan **solo por una letra**.
! No cambies la fila: se cambia la **columna** de la incógnita que buscas.
### También con la inversa
Un sistema se escribe $A·X = B$ y se resuelve $X = A^{−1}·B$. Conviene si ya te dan la inversa.
? ¿Qué columna se cambia para calcular $z$? :: La **tercera**, la de los coeficientes de $z$.

## 2.6 | Infinitas soluciones y sistemas homogéneos | 3 | PEC de matrices
Cuando hay infinitas soluciones, no se pueden escribir todas. Se escribe una **receta con una letra**, $t$: cada valor de $t$ da una solución.
> $⟪x + 2y = 6;2x + 4y = 12⟫$. Es una sola ecuación. Si llamo $t$ a la $y$, entonces $x = 6 − 2t$. Las soluciones son $(6 − 2t, t)$. Con $t = 0$ sale (6, 0) y con $t = 1$, (4, 1).
### Mirando las opciones
**Mete la receta en las ecuaciones** y comprueba que la $t$ desaparece y queda una igualdad cierta. También puedes dar un valor, $t = 1$, y probar el punto que salga. Si las opciones pasan la prueba con $t = 1$, prueba con $t = 0$.
! La misma recta se puede escribir de varias maneras: $(6 − 2t, t)$ y $(t, 3 − 0,5t)$ son iguales. Si tu resultado no aparece, **no has fallado**: comprueba las opciones una a una.
= Sistema homogéneo: el que tiene **todos los términos independientes iguales a 0**. Siempre tiene solución, porque (0, 0, 0) cumple. Nunca es incompatible.
- Determinante distinto de 0: **solo la solución (0, 0, 0)**.
- Determinante igual a 0: **infinitas soluciones**, todas proporcionales entre sí si solo hay una $t$.
> $⟪x − 2y = 0;3x − 6y = 0⟫$. La segunda repite a la primera. $x = 2y$: las soluciones son $(2t, t)$.
? ¿Puede ser incompatible un sistema homogéneo? :: **No**. Al menos tiene la solución en la que todo vale 0.

## 2.7 | Problemas de precios y beneficio | 2
Estos ejercicios juntan todo: planteas el sistema, lo resuelves y luego usas la solución para calcular un beneficio.
> Un gimnasio vende bonos básicos y completos. En abril, 20 básicos y 10 completos dieron 1.100 €. En mayo, 15 y 20 dieron 1.450 €. Cada bono le cuesta 12 € y 20 €.
> Sistema: $⟪20x + 10y = 1.100;15x + 20y = 1.450⟫$. De la primera, $y = 110 − 2x$. En la segunda: $15x + 2.200 − 40x = 1.450$, así que $x = 30$ e $y = 50$.
> Beneficio por bono: $30 − 12 = 18$ € y $50 − 20 = 30$ €. En los dos meses, 35 básicos y 30 completos: $35·18 + 30·30 = 1.530$ €.
$$ B = "ingresos" − "costes" = ("precio" − "coste unitario")·"unidades"
### Mirando las opciones
Con los precios de una opción, calcula los ingresos de **un mes**. Si no dan lo que dice el enunciado, fuera. No necesitas resolver el sistema.
! Fíjate en si el coste se paga por unidad **vendida** o por unidad **ofrecida**. En un tren o un hotel, las plazas vacías también cuestan.
? Precio 25 €, coste 15 €, 40 unidades vendidas. ¿Beneficio? :: $(25 − 15)·40 =$ **400 €**.
`;
