// Resumen 1 de Fundamentos de matemáticas: método para el test y cuentas básicas.
MAN[31]=String.raw`# 1 | Cómo se saca un test de mates

## 1.1 | Las cinco formas de sacar una pregunta mirando las opciones | 3
En este examen la respuesta correcta está escrita delante de ti. Casi nunca hace falta llegar a ella desde cero: basta con **comprobar cuál de las opciones cumple lo que pide el enunciado**. Comprobar es mucho más fácil que resolver.
Hay cinco maneras de comprobar. Se explican una a una, con una pregunta de ejemplo.
### 1. Sustituir
Coges una opción, la metes en el enunciado y miras si cuadra. Sirve para ecuaciones, sistemas, parámetros, vectores propios y coordenadas.
> «¿Cuál es la solución de $⟪3x + y = 11;x − 2y = −1⟫$?»
> a) $x = 2$, $y = 5$
> b) $x = 3$, $y = 2$
> c) $x = 4$, $y = −1$
> No resuelvas nada: mete cada pareja en las dos ecuaciones. En la primera, $3x + y$, las tres dan 11, así que no separa. Prueba la segunda, $x − 2y$, que tiene que dar −1.
> a) $2 − 2·5 = −8$: no.
> b) $3 − 2·2 = −1$: sí.
> c) $4 − 2·(−1) = 6$: no.
> Es la **b)**.
### 2. Deshacer
Haces la operación contraria a la que te piden y miras si vuelves al principio. Una primitiva se comprueba derivando; una inversa, multiplicando; una combinación lineal, sumando.
> «¿Cuál es una primitiva de $6x + 2$?»
> a) $3x^2 + 2x$
> b) $6$
> c) $6x^2 + 2x$
> Una primitiva es una función que, al derivarla, da la del enunciado. Deriva cada opción: tiene que salir $6x + 2$.
> a) Su derivada es $6x + 2$: sí.
> b) Su derivada es $0$, porque 6 es un número solo: no.
> c) Su derivada es $12x + 2$: no.
> Es la **a)**.
### 3. Probar un número fácil
Si las opciones son fórmulas, pones un número en el enunciado y en cada opción. La que dé otra cosa está mal.
> «¿Qué es lo mismo que $(x + 3)^2$?»
> a) $x^2 + 9$
> b) $x^2 + 6x + 9$
> c) $x^2 + 3x + 9$
> Con $x = 0$, las tres dan 9: ese número no sirve para separarlas. Con $x = 1$, el enunciado da $(1 + 3)^2 = 16$. Pon $x = 1$ en cada opción.
> a) $1 + 9 = 10$: no.
> b) $1 + 6 + 9 = 16$: sí.
> c) $1 + 3 + 9 = 13$: no.
> Es la **b)**.
### 4. Mirar un solo dato
Si las opciones son matrices o vectores, buscas una casilla en la que no coincidan y calculas solo esa.
> «¿Cuánto es $2·⟦1 4;3 0⟧ − ⟦5 2;1 6⟧$?»
> a) $⟦−3 6;5 −6⟧$
> b) $⟦−3 6;5 6⟧$
> c) $⟦7 10;7 6⟧$
> Mira la casilla de abajo a la derecha. En la **a)** es −6; en las otras dos, 6. Calcula solo esa casilla con el enunciado: $2·0 − 6 = −6$.
> Es la **a)**, y te has ahorrado tres cuentas.
### 5. Mirar el signo, el tamaño o la forma
Hay respuestas que no pueden ser, y se quitan sin calcular. Un área no es negativa, una probabilidad no pasa de 1 y una función que crece no tiene derivada negativa.
> «¿Qué área hay entre $4 − x^2$ y el eje, de 0 a 2?»
> a) $−[16/3]$
> b) $[16/3]$
> c) $12$
> No hace falta calcular el área: basta con quitar las imposibles.
> a) Es negativa, y un área no puede serlo: fuera.
> c) La curva nunca pasa de altura 4 y la base mide 2: cabe en un rectángulo de 2 × 4, que tiene área 8. No puede ser 12: fuera.
> Queda la **b)**, que son unos 5,33.
! Una opción tiene que cumplir **todas** las condiciones del enunciado. Quien prepara el examen suele poner una opción que cumple la primera y falla en la segunda, como la a) del ejemplo de sustituir.
+ La chuleta tiene un ejemplo resuelto así de **cada uno de los 30 conceptos**, y te dice cuáles salen solo comprobando.
? ¿Qué operación sirve para comprobar una primitiva? :: **Derivarla**. Si al derivar sale la función del enunciado, es correcta.

## 1.2 | Cómo repartir los 150 minutos | 3
Son 30 preguntas en 2 horas y media, así que tocan a **5 minutos** por pregunta. Con las opciones delante, muchas se sacan en uno o dos.
@ a1-tiempo
- **Primera vuelta, unos 65 minutos.** Haz solo las que sepas comprobar enseguida. Si a los dos minutos no avanzas, márcala y sigue.
- **Segunda vuelta, unos 55 minutos.** Vuelve a las marcadas y desarrolla con calma.
- **Últimos 30 minutos.** Repasa signos y mira que has contestado a lo que se preguntaba.
La lista oficial de conceptos tiene 30, repartidos en cuatro bloques. Como el examen tiene 30 preguntas, es razonable esperar que salga más o menos una de cada, pero es una suposición: nadie lo asegura. Lo que sí está dicho es que las preguntas se parecen a las de las PEC, sin ser iguales.
**Los fallos restan.** Un acierto suma **1 punto** y un fallo resta **0,5**. En blanco, 0.
Si dudas entre opciones, descarta primero. Con tres opciones, quitar una sube tu probabilidad de acertar **del 33 % al 50 %**.
- **No has descartado ninguna:** de media, contestar no da ni quita nada. Déjala para el final.
- **Has descartado una:** contesta. De media ganas un cuarto de punto.
- **Has descartado dos:** ya tienes la respuesta.
> **¿Cuántas hay que acertar para un 5?** Son 15 puntos de 30.
> Si contestas las 30: **20 aciertos** y 10 fallos. 20 − 5 = 15.
> Si dejas 6 en blanco: **18 aciertos** y 6 fallos. 18 − 3 = 15.
+ No hace falta saberlo todo. Con las 30 contestadas puedes fallar una de cada tres y llegar al 5.
? Has descartado una de las tres opciones. ¿Contestas? :: **Sí**. Aciertas la mitad de las veces: ganas 1 o pierdes 0,5.
? 22 aciertos, 6 fallos y 2 en blanco. ¿Qué nota sale? :: 22 − 3 = 19 puntos de 30, un **6,3**.

# 2 | Cuentas sin errores

## 2.1 | Signos, paréntesis y orden de las operaciones | 3
La mayoría de los fallos de un examen de mates no son de teoría: son de **signos**. Estas reglas evitan casi todos.
- Al multiplicar o dividir, **signos iguales dan más; signos distintos dan menos**: $(−3)·(−4) = 12$ y $(−3)·4 = −12$.
- Al sumar no se usa esa regla. Piensa en dinero: $−3 − 4$ es deber 3 y deber 4 más, o sea $−7$.
- Un menos delante de un paréntesis **cambia el signo de todo lo de dentro**: $5 − (2x − 3) = 5 − 2x + 3 = 8 − 2x$.
- Orden: primero paréntesis, luego potencias, después multiplicaciones y divisiones, y por último sumas y restas.
! $−3^2$ y $(−3)^2$ no son lo mismo. En $−3^2$ el cuadrado solo afecta al 3: sale **$−9$**. En $(−3)^2$ afecta también al signo: sale **$9$**. En la calculadora, pon siempre paréntesis a los números negativos.
> $4 − 2·(−3)^2$. Primero la potencia: $(−3)^2 = 9$. Luego el producto: $2·9 = 18$. Al final, la resta: $4 − 18 = −14$.
? ¿Cuánto vale $2 − 5·(−2)$? :: $2 + 10 =$ **$12$**. El producto va antes que la resta, y menos por menos da más.

## 2.2 | Fracciones | 2
Una fracción es una división sin terminar: $[3/4]$ es 3 entre 4, que da 0,75. En el examen puedes pasarla a decimal con la calculadora para comparar con las opciones.
= Simplificar: dividir arriba y abajo entre el mismo número. $[6/8]$ y $[3/4]$ valen lo mismo.
- **Sumar o restar:** hace falta el **mismo denominador**. $[1/2] + [1/3] = [3/6] + [2/6] = [5/6]$.
- **Multiplicar:** arriba por arriba y abajo por abajo. $[2/3]·[5/7] = [10/21]$.
- **Dividir:** se da la vuelta a la segunda y se multiplica. $[2/3] : [5/7] = [2/3]·[7/5] = [14/15]$.
! Solo se puede tachar lo que **multiplica** a todo. En $[x + 3/3]$ no se tachan los treses, porque el 3 de arriba está sumando. En $[3x/3]$ sí.
### Truco para el test
Si las opciones son fracciones feas, calcula el resultado en decimal y divide cada opción con la calculadora. La que coincida es la buena.
? ¿Cuánto es $1 − [2/5]$? :: $[5/5] − [2/5] =$ **$[3/5]$**, que es 0,6.

## 2.3 | Potencias y raíces | 3
Una potencia es una multiplicación repetida: $x^3 = x·x·x$. El número pequeño se llama **exponente** y el grande, **base**. Casi todo el cálculo del curso se apoya en estas reglas.
$$ a^m · a^n = a^{m+n} ;; [a^m/a^n] = a^{m−n} ;; (a^m)^n = a^{m·n} ;; a^0 = 1
Hay dos escrituras que conviene reconocer al instante, porque sirven para derivar e integrar:
- **Exponente negativo: se va al denominador.** $x^{−2} = [1/x^2]$. No significa que el número sea negativo.
- **Exponente con fracción: es una raíz.** $x^{1/2} = √(x)$.
> $[3/x^4]$ se escribe $3x^{−4}$, y $√(x)$, $x^{1/2}$. Escritas así, se derivan e integran con la regla normal de las potencias.
! $(a + b)^2$ **no es** $a^2 + b^2$. Le falta el término del medio: $(a + b)^2 = a^2 + 2ab + b^2$. Compruébalo con números: $(1 + 2)^2 = 9$, pero $1 + 4 = 5$.
$$ (a + b)^2 = a^2 + 2ab + b^2 ;; (a − b)^2 = a^2 − 2ab + b^2 ;; (a + b)·(a − b) = a^2 − b^2
? Escribe $[5/x^3]$ como potencia. :: **$5x^{−3}$**. Lo de abajo sube con el exponente cambiado de signo.

## 2.4 | El número e y los logaritmos | 3
= Número e: un número fijo, aproximadamente **2,718**. Sale al estudiar cosas que crecen sin parar, como un capital que genera intereses en cada instante.
= Logaritmo neperiano, ln: contesta a la pregunta «¿a qué exponente hay que elevar e para que salga este número?». Es la operación que **deshace** a $e^x$.
$$ ln(e^x) = x ;; e^{ln(x)} = x ;; ln(1) = 0 ;; ln(e) = 1 ;; e^0 = 1
Los logaritmos convierten operaciones difíciles en fáciles:
- El de un producto es una **suma**: $ln(a·b) = ln(a) + ln(b)$.
- El de un cociente es una **resta**: $ln([a/b]) = ln(a) − ln(b)$.
- El exponente **baja multiplicando**: $ln(a^n) = n·ln(a)$.
! Solo existe el logaritmo de números **mayores que 0**. No hay logaritmo de 0 ni de un negativo. Este detalle descarta opciones en las ecuaciones logarítmicas y en los dominios.
! $ln(a + b)$ no se puede separar. La regla de la suma es para el logaritmo de un **producto**.
En algunos manuales de la asignatura, «log» significa logaritmo neperiano. En la calculadora, en cambio, la tecla «log» es la de base 10. **Usa siempre la tecla «ln»**.
? ¿Cuánto vale $e^{ln(7)}$? :: **7**. Una operación deshace a la otra.

# 3 | Ecuaciones

## 3.1 | Despejar | 2
= Incógnita: el número que buscas. Suele llamarse $x$.
Despejar es dejar la $x$ sola. Se hace pasando lo demás al otro lado con la operación **contraria**: lo que suma pasa restando y lo que multiplica pasa dividiendo.
> $5x − 3 = 2x + 9$. Junta las $x$: $5x − 2x = 9 + 3$. Queda $3x = 12$, y $x = 4$.
> Comprobación: $5·4 − 3 = 17$ y $2·4 + 9 = 17$. Coinciden.
### Mirando las opciones
**Sustituye cada valor** en los dos lados. El que dé el mismo resultado a la izquierda y a la derecha es la solución. Empieza por el número más fácil.
! Lo que multiplica pasa dividiendo **con su signo**. De $−2x = 8$ sale $x = [8/−2] = −4$. Nunca pasa sumando.
? Resuelve $4 − x = 10$. :: $−x = 6$, así que **$x = −6$**. Comprobación: $4 − (−6) = 10$.

## 3.2 | Ecuaciones de segundo grado y factorizar | 3
Es la ecuación en la que aparece $x^2$. La vas a necesitar para los valores propios, los puntos de corte y los máximos y mínimos.
$$ ax^2 + bx + c = 0 ⟹ x = [−b ± √(b^2 − 4ac)/2a]
Lo que hay dentro de la raíz decide cuántas soluciones hay: si es **positivo, dos; si es 0, una; si es negativo, ninguna**.
### Atajo: suma y producto
Cuando delante de $x^2$ hay un 1, busca dos números que **multiplicados den $c$ y sumados den $−b$**. Esos números son las soluciones.
> $x^2 − 7x + 10 = 0$. ¿Qué dos números multiplican 10 y suman 7? El 2 y el 5. Soluciones: $x = 2$ y $x = 5$.
### Cuando falta un término
- Falta el número: **saca la x**. $x^2 − 6x = x·(x − 6) = 0$, así que $x = 0$ o $x = 6$.
- Falta la x: **despeja y pon ±**. $x^2 = 9$, así que $x = 3$ o $x = −3$.
= Factorizar: escribir una suma como producto. Con las soluciones 2 y 5, $x^2 − 7x + 10 = (x − 2)·(x − 5)$. Un producto vale 0 cuando **uno de los factores vale 0**.
! En los paréntesis el signo va al revés que la solución. El factor $(x + 3)$ da la solución **$x = −3$**.
? ¿Qué soluciones tiene $(x − 4)·(x + 1) = 0$? :: **$x = 4$ y $x = −1$**.

## 3.3 | Desigualdades y tabla de signos | 3
Aquí solo quieres saber una cosa: **para qué valores de x sale un resultado positivo y para cuáles sale negativo**. Se contesta con una __tabla de signos__, que es un dibujo muy sencillo.
Piensa en la temperatura: para pasar de positiva a negativa tiene que cruzar el 0. Con una expresión como $x^2 − x − 6$ ocurre lo mismo. Si encuentras dónde vale 0, sabes dónde puede cambiar de signo.
@ a1-signos
Este dibujo se hace en tres pasos.
### 1. Busca dónde vale 0
Igualas la expresión a 0 y resuelves, como en el apartado anterior. Si hay un denominador, apunta también dónde vale 0 el denominador, porque ahí la expresión no existe.
> $x^2 − x − 6 = 0$. ¿Qué dos números multiplican −6 y suman 1? El 3 y el −2.
> Compruébalo. Con $x = 3$ sale $9 − 3 − 6 = 0$. Con $x = −2$ sale $4 + 2 − 6 = 0$.
### 2. Coloca esos puntos en una recta
Los puntos la cortan en trozos, que se llaman __tramos__.
> El −2 y el 3 dejan tres tramos: **antes de −2**, **entre −2 y 3** y **después de 3**.
### 3. Prueba un número de cada tramo
Elige el que quieras, mételo en la expresión y mira solo el signo. **Basta un número por tramo**: para cambiar de signo dentro de él tendría que pasar por 0, y los ceros ya los has marcado.
> Antes de −2, prueba $x = −3$: $9 + 3 − 6 = 6$. Sale **positivo (+)**.
> Entre −2 y 3, prueba $x = 0$: $0 − 0 − 6 = −6$. Sale **negativo (−)**.
> Después de 3, prueba $x = 4$: $16 − 4 − 6 = 6$. Sale **positivo (+)**.
> Queda + − +, como en el dibujo. Es positiva **antes de −2 y después de 3**, y negativa en medio.
### Para qué sirve
Te lo pedirán sobre todo con la derivada: donde es **positiva, la función sube**; donde es **negativa, la función baja**.
### Cuando la desigualdad lleva un menos delante de la x
Esto es otra cosa distinta de la tabla: se trata de despejar.
! Al multiplicar o dividir una desigualdad por un número **negativo**, el signo se da la vuelta: < pasa a ser >, y al revés.
> $−2x < 6$. Divides entre −2, giras el signo y queda $x > −3$.
> Compruébalo con $x = 0$. En la primera, $−2·0 = 0$, que es menor que 6: cumple. Y 0 es mayor que −3: encaja. Sin girar el signo saldría $x < −3$, y el 0 quedaría fuera por error.
### Mirando las opciones
Si las opciones son intervalos, elige **un número que esté en una y no en otra** y pruébalo. Cada prueba descarta al menos una opción.
? ¿Dónde es negativa $x^2 − 5x + 4$? :: **Entre 1 y 4**. Vale 0 en 1 y en 4, que multiplican 4 y suman 5. Con $x = 0$ sale $4$, positivo; con $x = 2$ sale $4 − 10 + 4 = −2$, negativo; con $x = 5$ sale $4$, positivo.
? Resuelve $−3x ≥ 12$. :: **$x ≤ −4$**. Al dividir entre −3 se da la vuelta.

## 3.4 | Sistemas de dos ecuaciones | 2
Un sistema son varias ecuaciones que tienen que cumplirse **a la vez**. Con dos incógnitas, cada ecuación es una recta y la solución es el punto donde se cruzan.
@ a1-sistema
La forma más cómoda es **reducción**: multiplica una ecuación para que, al sumarlas, una incógnita desaparezca.
> $⟪2x + y = 7;3x − y = 8⟫$. Al sumar las dos, la $y$ se va: $5x = 15$, así que $x = 3$. En la primera, $6 + y = 7$, de donde $y = 1$.
### Mirando las opciones
Mete cada pareja en **las dos** ecuaciones. En un sistema, sustituir casi siempre es más rápido que resolver.
? ¿Es (1, 4) solución de $⟪x + y = 5;2x − y = 1⟫$? :: **No**. Cumple la primera, $1 + 4 = 5$, pero en la segunda da $2 − 4 = −2$.

# 4 | Entender el enunciado

## 4.1 | Palabras y símbolos que asustan | 3
Muchas veces la cuenta es fácil y lo que frena es el idioma. Estas son las palabras que más se repiten.
= Parámetro: una letra que hace de número todavía sin decidir, como $k$, $m$ o $a$. Te preguntan **qué valor tiene que tener para que pase algo**.
= Coeficiente: el número que multiplica a la incógnita. En $−4x$ es $−4$.
= Término independiente: el número que va solo, sin incógnita.
= Intervalo: un trozo de la recta. $(2, 5)$ son los números entre 2 y 5 **sin** los extremos; $[2, 5]$ son los mismos **con** los extremos.
= ℝ: todos los números. «$t ∈ ℝ$» se lee «$t$ puede ser cualquier número».
= ℝ³: los vectores o puntos de tres números, como $(1, 0, 4)$.
Otros símbolos: $≠$ es «distinto de», $∈$ es «pertenece a», $∪$ une dos trozos, $∞$ es infinito y $⟹$ es «por tanto».
### Traduce la pregunta
- «$k ≠ 3$» quiere decir **cualquier valor menos el 3**.
- «Para qué valores de k forman base» quiere decir **para qué valores el determinante no es 0**.
- «Marginal» quiere decir **derivada**. Coste marginal es la derivada del coste.
- «Creciente» quiere decir **derivada positiva**. «Convexa», **derivada segunda positiva**.
? ¿Qué diferencia hay entre una incógnita y un parámetro? :: La incógnita es lo que se calcula. El **parámetro** es un número que alguien fija, y te piden para qué valores ocurre algo.

## 4.2 | Porcentajes y sucesiones | 2
Subir un 20 % es **multiplicar por 1,20**; bajar un 20 % es multiplicar por 0,80. Los porcentajes seguidos se multiplican, no se suman.
> Un precio de 100 € sube un 20 % y luego baja un 20 %. Queda en $100·1,20·0,80 = 96$ €. No vuelve a 100, porque la bajada se calcula sobre 120.
= Sucesión aritmética: cada término se obtiene **sumando** siempre lo mismo. Por ejemplo, 5, 8, 11, 14.
= Sucesión geométrica: cada término se obtiene **multiplicando** siempre por lo mismo, que se llama razón, $r$. Por ejemplo, 3, 6, 12, 24, con $r = 2$. Así crece un capital a interés compuesto.
= Serie: la suma de los términos de una sucesión, aunque sean infinitos.
Una serie geométrica infinita solo da un número cuando la razón está **entre −1 y 1**, porque entonces los términos se hacen cada vez más pequeños. En ese caso:
$$ S = [a_1/1 − r]
> $8 + 4 + 2 + 1 + …$ La razón es $[1/2]$. La suma es $[8/1 − 0,5] = 16$.
? ¿Por qué número multiplicas para bajar un 15 %? :: Por **0,85**.

## 4.3 | La calculadora y comprobar | 2
Se permite una calculadora **científica**: la tuya o la que trae Canvas. También **5 hojas en blanco** y bolígrafos. No se permiten apuntes ni formularios, así que las fórmulas hay que llevarlas sabidas. Practica siempre con la misma calculadora que vayas a usar.
- Pon **paréntesis** a todo lo negativo y a los numeradores y denominadores largos.
- Guarda los decimales hasta el final. Redondea **solo el último resultado**.
- Para comprobar una integral definida, mira si el tamaño tiene sentido: base por altura media.
### Comprobar una derivada
La derivada se explica en el resumen 5. Para usar este truco te basta con la idea.
= Derivada en un punto, f′(3): cuánto sube la función por cada unidad que avanza la x, justo cuando x vale 3.
Piensa en un taxi. Si avanzas 0,001 km y el precio sube 0,004 €, el taxi va a $[0,004/0,001] = 4$ € por kilómetro. Has dividido **lo que sube entre lo que avanzas**. Con una función se hace lo mismo:
1. Calculas la función en el punto y **un poquito después**: en 2 y en 2,001, por ejemplo.
2. **Restas** los dos resultados. Eso es lo que ha subido.
3. **Divides entre 0,001**, que es lo que has avanzado. Sale casi la derivada.
$$ f'(2) ≈ [f(2,001) − f(2)/0,001]
> ¿La derivada de $x^3$ en 2 es 12 o 6?
> En 2 vale $2^3 = 8$. En 2,001 vale $2,001^3 = 8,012006$.
> Ha subido $8,012006 − 8 = 0,012006$.
> Divides: $[0,012006/0,001] = 12,006$. Se parece a 12, no a 6: es **12**.
### ¿De dónde salen los decimales?
- El de la **x lo eliges tú**: es el punto más un poquito. Aquí se usa siempre 0,001, así que 2 pasa a 2,001 y 3 pasa a 3,001.
- El de la **función no se elige**: metes 3,001 en la fórmula y copias lo que salga en la calculadora, sin redondear.
> $f(x) = x^2 − 2x + 2$. En 3 sale $9 − 6 + 2 = 5$. En 3,001 sale $3,001^2 − 2·3,001 + 2 = 5,004001$.
> Divides $[0,004001/0,001] = 4,001$. La derivada es **4**.
! Una comprobación con decimales te dice cuál de las opciones es la buena, pero no sustituye a entender la regla. Úsala para decidir o para repasar.
? De una función te dan ya los dos resultados: $f(3) = 5$ y $f(3,001) = 5,004$. ¿Cuánto vale más o menos $f'(3)$? :: **4**. La función ha subido $5,004 − 5 = 0,004$ y la x ha avanzado $3,001 − 3 = 0,001$. Divides lo que sube entre lo que avanza: $[0,004/0,001] = 4$.
`;
