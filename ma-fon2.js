// Explicaciones completas del resumen 2 de Fundamentos de matemáticas (matrices y sistemas).
FON[32]=String.raw`
## 0
### Por qué se usan matrices
Permiten hacer con una sola operación lo que en una hoja de cálculo serían cientos de cuentas. Si una matriz guarda las unidades vendidas y otra los precios, el producto da los ingresos de todos los locales a la vez.
Con la cafetería: $⟦120 45 30;80 60 25⟧·⟦1,5;2;3⟧ = ⟦360;315⟧$. El primer local ingresa $120·1,5 + 45·2 + 30·3 = 360$ € y el segundo, 315 €.
### Más vocabulario
- Matriz fila: tiene una sola fila. Matriz columna: una sola columna. Un vector se puede escribir de las dos formas.
- Matriz nula: todas las casillas son 0. Hace el papel del 0 en la suma.
- Matriz opuesta: $−A$, con todos los signos cambiados.
### Una trampa de lectura
En «$a_{ij}$ con $i = 1$, $j = 3$», la $i$ es la fila y la $j$ la columna. El orden alfabético ayuda: primero $i$, primero fila.

## 1
### El espejo
En una matriz cuadrada, imagina un espejo puesto en la diagonal principal. La traspuesta es la imagen reflejada: el número de la fila 1, columna 3 pasa a la fila 3, columna 1.
### Propiedades
$$ (A^t)^t = A ;; (k·A)^t = k·A^t ;; (A + B)^t = A^t + B^t ;; (A·B)^t = B^t·A^t
### Por qué se invierte el orden en el producto
Es una cuestión de tamaños. Si A es 2 × 3 y B es 3 × 4, $A·B$ es 2 × 4 y su traspuesta, 4 × 2. Con las traspuestas, $A^t$ es 3 × 2 y $B^t$ es 4 × 3. $A^t·B^t$ ni siquiera se puede hacer. $B^t·A^t$ da 4 × 2, que es lo que tocaba.
### Simétricas con parámetro
«¿Para qué $x$ es simétrico el producto $A·B$?». Calcula solo las dos casillas simétricas, la (1, 2) y la (2, 1), e iguálalas. Las demás no importan.
Cualquier matriz de la forma $A·A^t$ es simétrica, sea cual sea A.

## 2
### Propiedades
La suma se puede hacer en cualquier orden: $A + B = B + A$. El número reparte: $k·(A + B) = k·A + k·B$.
### Un ejemplo con parámetro
$⟦1 a;2 3⟧ + 2·⟦0 1;b −1⟧ = ⟦1 5;8 1⟧$. Mira casilla a casilla: $a + 2 = 5$, así que $a = 3$; $2 + 2b = 8$, así que $b = 3$. Dos matrices son iguales cuando lo son todas sus casillas.
### Despejar
Con sumas y números, las matrices se despejan igual que las ecuaciones: de $3X − A = B$ sale $X = [1/3]·(A + B)$.

## 3
### Por qué se multiplica así
Cada casilla del resultado responde a una pregunta del tipo «¿cuánto ingresa este local?». Hay que emparejar cada cantidad con su precio y sumar. Eso es fila por columna.
### El orden importa
Con $A = ⟦1 1;0 1⟧$ y $B = ⟦1 0;1 1⟧$: $A·B = ⟦2 1;1 1⟧$, pero $B·A = ⟦1 1;1 2⟧$.
Por eso $(A + B)^2$ no es $A^2 + 2AB + B^2$. Lo correcto es $A^2 + AB + BA + B^2$.
### Ejemplo de una sola casilla
$A = ⟦2 −1;0 3⟧$, $B = ⟦1 4;−2 5⟧$, $C = ⟦3 0;1 −6⟧$. ¿Qué hay en la fila 2, columna 1 de $A·B^t + C$?
Fila 2 de A: (0, 3). Columna 1 de $B^t$, que es la fila 1 de B: (1, 4). Producto: $0·1 + 3·4 = 12$. Más el número de C en ese sitio: $12 + 1 = 13$. Una sola cuenta para decidir entre tres matrices.
### Potencias
$A^2$ es $A·A$, no el cuadrado de cada casilla. Solo en las matrices diagonales se puede elevar cada número.
### Producto que da cero
Puede ocurrir que $A·B$ sea la matriz nula sin que lo sean A ni B. Con números no pasa. Por eso de $A·B = A·C$ no se puede tachar la A y decir que $B = C$, salvo que A tenga inversa.

## 4
### Qué mide
En dos dimensiones, el valor absoluto del determinante es el **área del paralelogramo** que forman las dos filas dibujadas como flechas. Si las flechas van en la misma dirección, el paralelogramo se aplasta y el área es 0. Por eso determinante 0 significa «una fila depende de la otra».
### Otra forma: por una fila
Con muchos ceros conviene desarrollar por la fila o columna que más tenga. Cada número se multiplica por el determinante que queda al tachar su fila y su columna, con el signo del tablero $⟦+ − +;− + −;+ − +⟧$.
$det(⟦1 2 0;3 1 4;0 2 5⟧) = 1·(1·5 − 4·2) − 2·(3·5 − 4·0) + 0 = −3 − 30 = −33$. Sale lo mismo que con Sarrus.
### Hacer ceros
Sumar a una fila un múltiplo de otra **no cambia** el determinante. Cambiar dos filas de sitio **cambia el signo**. Multiplicar una fila por $k$ multiplica el determinante por $k$.
### Sarrus solo vale para 3 × 3
Para una 4 × 4 hay que desarrollar por una fila o hacer ceros.
### Comprobar con las opciones
Si una opción es 0, mira antes si hay filas proporcionales o alguna que sea la suma de otras dos. Es rápido y resuelve la mitad de las preguntas.

## 5
### Las tres formas de calcularla
**Con la receta 2 × 2.** La más rápida.
**Con la adjunta**, para 3 × 3. Se sustituye cada número por el determinante que queda al tachar su fila y su columna, con los signos del tablero. Se traspone y se divide entre el determinante. Esa trasposición es la razón de que haya que «dar la vuelta» a la fila y la columna cuando piden un solo elemento.
**Con Gauss.** Se escribe la matriz al lado de la identidad y se hacen operaciones hasta que la identidad quede a la izquierda. Lo que haya a la derecha es la inversa.
### Ejemplo completo con la adjunta
$A = ⟦1 0 2;0 1 1;1 1 0⟧$. $det(A) = 0 + 0 + 0 − 2 − 1 − 0 = −3$.
Menores con signo: $⟦−1 1 −1;2 −2 −1;−2 −1 1⟧$. Se traspone: $⟦−1 2 −2;1 −2 −1;−1 −1 1⟧$. Se divide entre −3: $A^{−1} = ⟦[1/3] −[2/3] [2/3];−[1/3] [2/3] [1/3];[1/3] [1/3] −[1/3]⟧$.
### Comprobar una casilla
Fila 1 de A por columna 1 de la inversa: $1·[1/3] + 0 + 2·[1/3] = 1$. Correcto.
### Propiedades
$$ (A·B)^{−1} = B^{−1}·A^{−1} ;; (A^{−1})^{−1} = A ;; det(A^{−1}) = [1/det(A)]
La última da un atajo: si el determinante de A es 5, el de la inversa es 0,2.
### El inverso no es casilla a casilla
La inversa de $⟦2 4;1 5⟧$ no es la matriz con $[1/2]$, $[1/4]$, 1 y $[1/5]$. Suele aparecer como opción falsa. Solo funciona así en las matrices diagonales.

## 6
### Por qué importa el lado
Partimos de $A·X = B$. Si multiplico por $A^{−1}$ a la izquierda en los dos miembros, $A^{−1}·A·X = A^{−1}·B$. Como $A^{−1}·A = I$, queda $X = A^{−1}·B$. Si la pusiera a la derecha, no se juntaría con A y no se iría.
### Con la X repetida
$A·X − X = B$. Saca factor común: $(A − I)·X = B$. Se escribe I, no 1, porque a una matriz no se le puede restar un número. Después, $X = (A − I)^{−1}·B$.
### Ejemplo resuelto
$A = ⟦2 1;1 1⟧$, $B = ⟦5 3;3 2⟧$ y $A·X = B$. La inversa de A es $⟦1 −1;−1 2⟧$. Entonces $X = ⟦1 −1;−1 2⟧·⟦5 3;3 2⟧ = ⟦2 1;1 1⟧$.
### Por qué comprobar gana
Para resolver haces una inversa y un producto. Para comprobar, basta con una o dos casillas de un producto. En un test con tres opciones es la vía más corta.

## 7
### Otra forma de verlo
El rango es también el número de vectores independientes que hay en las filas. Y siempre coincide con el de las columnas. Por eso puedes trabajar con lo que te resulte más cómodo.
### Con Gauss
Haz ceros por debajo de la diagonal. El rango es el número de filas que **no se han quedado enteras en ceros**.
$⟦1 2 1;2 5 3;3 7 4⟧$. Fila 2 menos 2 veces la 1: (0, 1, 1). Fila 3 menos 3 veces la 1: (0, 1, 1). Fila 3 menos fila 2: (0, 0, 0). Quedan dos filas: rango 2. Se podía ver antes: la tercera es la suma de las otras dos.
### Orden de búsqueda en el test
1. ¿Alguna fila es de ceros? 2. ¿Dos son proporcionales? 3. ¿Una es la suma o la resta de otras dos? Si nada de eso se cumple, calcula el determinante.
### Relación con lo demás
Rango 3 en una matriz 3 × 3, determinante distinto de 0, existencia de inversa y filas que forman base son **la misma cosa** dicha de cuatro maneras.

## 8
### Ejemplo de 3 × 3
$⟦1 0 1;0 k 2;2 1 3⟧$. Determinante: $3k + 0 + 0 − 2k − 2 − 0 = k − 2$. Se anula en $k = 2$.
Si $k ≠ 2$, rango 3. Si $k = 2$, busca un cuadrado 2 × 2: $⟦1 0;0 2⟧$ vale 2, que no es 0. Rango 2.
### Cuando el rango puede bajar a 1
$⟦k 1 1;1 k 1;1 1 k⟧$. El determinante es $k^3 − 3k + 2 = (k − 1)^2·(k + 2)$. Con $k = 1$ todas las filas son (1, 1, 1): rango 1. Con $k = −2$, rango 2. Por eso hay que **mirar cada valor por separado**.
### Matrices que no son cuadradas
$⟦1 2 k;2 4 6⟧$. El cuadrado de las dos primeras columnas vale 0. El de la primera y la tercera, $6 − 2k$. Si $k ≠ 3$, rango 2. Si $k = 3$, la segunda fila es el doble de la primera: rango 1.
### Cómo leer las opciones
«$rg(A) = 3$ si $k ≠ 2$ y 2 si $k = 2$» son dos afirmaciones. Tienen que ser ciertas las dos. Hay opciones que aciertan el valor especial y fallan el rango.

## 9
### Diccionario
- «En total son 65»: suma igual a 65.
- «El doble de A que de B»: $A = 2B$.
- «10 más de A que de B»: $A = B + 10$.
- «A es un 20 % mayor que B»: $A = 1,2·B$.
- «Por cada 2 de A hay 3 de B»: $[A/2] = [B/3]$, es decir, $3A = 2B$.
- «Ingresa 500 € con esas ventas»: suma de precio por cantidad igual a 500.
### Cuando la incógnita es el precio
En los problemas de restaurantes o cursos, los números de la tabla son **cantidades** y las incógnitas son **precios**. Cada ecuación dice: cantidad de cada producto por su precio, todo sumado, igual al ingreso.
Un gimnasio en dos centros: el centro 1 vende 30 bonos y 12 clases sueltas, y el 2, 18 y 25. La ecuación del centro 1 es $30x + 12y = "ingreso del centro 1"$. Si la tabla está puesta al revés, con los centros en columnas, tienes que **leer por columnas**.
### Porcentajes de coste
«El mantenimiento cuesta el 10 % del primer alquiler y el 20 % del segundo, y suma 90 €»: $0,1x + 0,2y = 90$.
### Truco del ejemplo pequeño
Ante una frase de comparación, inventa dos números que la cumplan y pruébalos en las opciones. Es más seguro que fiarse del orden de las palabras.

## 10
### Las dos ideas del teorema
El rango de A dice cuántas ecuaciones útiles hay en la parte izquierda. El de $A^*$ dice cuántas hay contando también los resultados. Si al añadir los resultados aparece información nueva, es que algo se contradice: una parte izquierda repetida con un resultado distinto.
### Cuántas letras libres hay
En el caso indeterminado, el número de parámetros $t$ es **incógnitas menos rango**. Con 3 incógnitas y rango 2, una letra libre. Con rango 1, dos.
### Con tres incógnitas
Cada ecuación es un plano. Una solución: tres planos que se cortan en un punto, como dos paredes y el suelo en una esquina. Infinitas: se cortan en una recta, como las hojas de un libro. Ninguna: planos paralelos o que se cortan dos a dos sin coincidir los tres.
### Más incógnitas que ecuaciones
Nunca puede ser compatible determinado. El rango no llega al número de incógnitas.

## 11
### Ejemplo con tres incógnitas
$⟪x + y + z = 1;x + my + z = 1;x + y + mz = m⟫$. El determinante es $(m − 1)^2$.
- $m ≠ 1$: compatible determinado.
- $m = 1$: las tres ecuaciones son $x + y + z = 1$. Compatible indeterminado, con dos letras libres.
Si la tercera acabara en $m + 1$, con $m = 1$ tendríamos $x + y + z = 1$ y $x + y + z = 2$: incompatible. El mismo determinante, distinto resultado, por el término independiente.
### Atajo con dos ecuaciones
$⟪3x − 2y = 5;6x − 4y = k⟫$. La izquierda de la segunda es el doble de la primera. Si $k = 10$, infinitas. Si **$k ≠ 10$**, ninguna. Aquí la respuesta de «incompatible» es un «distinto de», porque el parámetro está en la derecha.
### Dónde está el parámetro
- Solo a la derecha: el determinante no cambia. Si es 0, el parámetro decide entre infinitas y ninguna.
- En los coeficientes: el parámetro decide si el determinante es 0.
### Discusión ordenada
1. Determinante. 2. Valores que lo anulan. 3. Para los demás, determinado. 4. Un caso por cada valor especial.

## 12
### Escribirlo como matriz
Es más limpio trabajar solo con números, en la matriz ampliada. $⟦1 1 1 6;2 1 −1 1;1 −1 2 5⟧$ y se hacen ceros en la primera columna; después, en la segunda.
### Elegir bien la primera fila
Si alguna fila empieza por 1, ponla arriba. Evitas las fracciones.
### Un caso con infinitas soluciones
$⟪x + y − z = 2;2x + 3y − z = 5;3x + 4y − 2z = 7⟫$. Fila 2 menos 2 veces la 1: $y + z = 1$. Fila 3 menos 3 veces la 1: $y + z = 1$. Se repite. Con $z = t$: $y = 1 − t$ y $x = 2 − (1 − t) + t = 1 + 2t$. Solución: $(1 + 2t, 1 − t, t)$.
### Gauss-Jordan
Es seguir haciendo ceros también por encima de la diagonal, hasta que quede la identidad. La solución se lee directamente en la última columna.
### Comprobar siempre
Una vez que tengas la solución, métela en las tres ecuaciones. Tarda quince segundos y detecta cualquier error de signo.

## 13
### Ejemplo con tres incógnitas
$⟪x + y + z = 6;2x + y − z = 1;x − y + 2z = 5⟫$. $det(A) = 2 − 1 − 2 − 1 − 1 − 4 = −7$.
Para $y$, se cambia la segunda columna: $det(⟦1 6 1;2 1 −1;1 5 2⟧) = 2 − 6 + 10 − 1 + 5 − 24 = −14$. $y = [−14/−7] = 2$. Coincide con lo que salió con Gauss.
### Si el determinante es 0
Cramer no se puede usar directamente, porque habría que dividir entre 0. El sistema es incompatible o indeterminado, y hay que mirarlo aparte.
### El camino con las opciones
Si preguntan «¿cuánto vale $y$?» y dan tres valores, también puedes meter un valor en dos ecuaciones, sacar $x$ y $z$, y ver si se cumple la tercera. Suele ser más largo que Cramer.

## 14
### Por qué a veces salen dos recetas distintas
En $x + 2y = 6$, si llamas $t$ a la $y$, sale $(6 − 2t, t)$. Si llamas $t$ a la $x$, sale $(t, 3 − [t/2])$. Son los mismos puntos recorridos con otra velocidad. En las opciones puede aparecer cualquiera.
### Cómo descartar deprisa
Con $t = 0$, cada receta da un punto concreto. Mételo en las ecuaciones. Si falla, la opción está mal. Si funcionan dos opciones, prueba $t = 1$.
### Homogéneos con tres incógnitas
$⟪x + y − 2z = 0;x − y = 0;2x − 2z = 0⟫$. La tercera es la suma de las dos primeras. De la segunda, $x = y$. En la primera, $2x = 2z$. Las tres son iguales: $(t, t, t)$.
### Con parámetro
«¿Para qué $k$ tiene el sistema homogéneo soluciones distintas de cero?». Es otra forma de preguntar **cuándo el determinante vale 0**. Este es el mismo cálculo que sirve para los valores propios.
### Relación con el sistema completo
Todas las soluciones de un sistema con infinitas soluciones son «una solución cualquiera más las del homogéneo». En $(6 − 2t, t) = (6, 0) + t·(−2, 1)$, el segundo trozo resuelve $x + 2y = 0$.

## 15
### Costes en porcentaje
«Los costes son el 32 % del precio». El beneficio por unidad es el **68 %** del precio. Si vende 400 unidades a 5 €, gana $400·5·0,68 = 1.360$ €.
### Plazas vacías
Un tren tiene 80 plazas a 60 € y 200 a 35 €. Cada plaza cuesta 25 €, se ocupe o no. Si vende la mitad de las caras y todas las baratas: ingresos, $40·60 + 200·35 = 9.400$ €. Costes: $280·25 = 7.000$ €. Beneficio: 2.400 €.
Una plaza vacía que ya cuesta 25 € pierde esos 25 €. Venderla en el último momento por 15 € no da beneficio por sí sola, pero reduce la pérdida a 10 €. Por eso las empresas rebajan las últimas plazas.
### Cómo no perderse
Escribe una línea por dato: precio, coste, unidades. Marca qué te piden: precio, beneficio de una unidad o beneficio total. Muchas opciones falsas son el ingreso en lugar del beneficio.
`;
