// Resumen 6 de Fundamentos de matemáticas: estudiar funciones y optimizar (módulo 6 de la asignatura).
MAN[36]=String.raw`# 1 | Cómo se mueve una función

## 1.1 | Dónde sube y dónde baja | 3 | PEC de cálculo
El signo de la derivada lo dice todo: **positiva, sube; negativa, baja**.
@ m6-signos
### Mirando las opciones
Elige un número que esté **dentro de una opción y fuera de otra** y mira el signo de $f'$ ahí. Si no quieres derivar, calcula $f$ en dos puntos seguidos con la calculadora y mira si sube.
> «¿Dónde crece $f(x) = x^3 − 3x^2 − 9x + 4$?»
> a) Entre −1 y 3
> b) En todas partes
> c) Antes de −1 y después de 3
> La derivada es $f'(x) = 3x^2 − 6x − 9$. Prueba el 0, que está en la a) y en la b): $f'(0) = −9$. Es negativa, ahí baja. Fuera las dos.
> Es la **c)**. Lo confirmas con el 4: $f'(4) = 48 − 24 − 9 = 15$, positiva, sube.
### Haciendo la cuenta
Es la tabla de signos del resumen 1, hecha con la derivada.
1. Deriva.
2. Busca dónde **$f'(x) = 0$** (y dónde no existe).
3. Haz la tabla de signos: un número de prueba en cada tramo.
> $f'(x) = 3x^2 − 6x − 9$. La igualas a 0 y divides todo entre 3: $x^2 − 2x − 3 = 0$.
> ¿Qué dos números multiplican −3 y suman 2? El 3 y el −1. Esos son los puntos.
> Un número de cada tramo: en −2 da 15, sube; en 0 da −9, baja; en 4 da 15, sube.
> Crece en $(−∞, −1)$ y $(3, +∞)$. Decrece en $(−1, 3)$.
! La prueba se hace en **$f'$**, no en $f$. Que la función valga negativo no significa que baje.
! Con un logaritmo o un denominador, marca también los **puntos que no están en el dominio**.
? $f'(x) = 2x − 8$. ¿Dónde crece? :: En **$(4, +∞)$**.

## 1.2 | Polinomios: todo el recorrido | 3
= Punto estacionario: el punto donde la derivada vale **0**. También se llama punto crítico.
Los polinomios de los ejercicios suelen ser de grado 3 o 4 y se factorizan bien.
### Mirando las opciones
**Mete cada valor en $f'$** y mira si da 0. Si la función solo tiene exponentes pares, los puntos salen **simétricos**: si está el 2, está el −2.
> «¿Qué puntos estacionarios tiene $f(x) = x^4 − 8x^2 + 3$?»
> a) 0 y 4
> b) Solo 2
> c) −2, 0 y 2
> La derivada es $f'(x) = 4x^3 − 16x$.
> a) En 4: $4·64 − 64 = 192$, no es 0: fuera.
> b) En 2: $32 − 32 = 0$, bien. Pero en −2 y en 0 también da 0: está incompleta.
> c) Los tres dan 0: sí. Es la **c)**.
### Haciendo la cuenta
> $4x^3 − 16x = 0$. Sacas factor común $4x$: $4x·(x^2 − 4) = 0$.
> Un producto es 0 si lo es uno de los dos. O $x = 0$, o $x^2 = 4$, que da 2 y −2.
> Signos de $f'$ en cada tramo: −, +, −, +. La función baja, sube, baja y sube.
@ m6-cuartica
### Si el polinomio viene como producto
$f(x) = (x^2 + 1)·(x^2 − 9)$. Multiplica primero: $x^4 − 8x^2 − 9$. Es más corto que la regla del producto.
! $x·(x^2 − 4) = 0$ tiene **tres** soluciones. Al dividir entre $x$ se pierde el 0.
? ¿Estacionarios de $f(x) = x^3 − 12x$? :: $3x^2 − 12 = 0$: **$x = 2$ y $x = −2$**.

## 1.3 | Máximos y mínimos locales | 3 | PEC de cálculo
= Máximo local: un punto más alto que los de su alrededor.
= Mínimo local: más bajo que los de su alrededor. A los dos se les llama extremos u óptimos.
Primero, los candidatos: $f'(x) = 0$. Después se decide de una de estas dos maneras:
- **Con los signos de $f'$**: de más a menos, máximo; de menos a más, mínimo; si no cambia, ninguno.
- **Con la segunda derivada**: $f'' > 0$, mínimo; $f'' < 0$, máximo; $f'' = 0$, no decide y hay que mirar los signos.
~ Segunda derivada **positiva**, cara **contenta** (U): el punto está abajo, mínimo. **Negativa**, cara **triste** (∩): el punto está arriba, máximo.
### Mirando las opciones
Cada opción suele decir un punto y un tipo. Mira primero si **$f'$ vale 0** en ese punto; después, el signo de $f''$. También puedes calcular $f$ un poco a la izquierda y un poco a la derecha.
> «¿Qué tiene $f(x) = x^3 − 3x^2 − 9x + 4$?»
> a) Un mínimo en 1
> b) Un máximo en 3
> c) Un mínimo en 3
> $f'(x) = 3x^2 − 6x − 9$. En 1 da −12, no es 0: la **a)**, fuera. En 3 da $27 − 18 − 9 = 0$.
> $f''(x) = 6x − 6$. En 3 da 12, positiva, cara contenta: es un mínimo. Es la **c)**.
> Sin segunda derivada: $f(3) = −23$, y a los lados $f(2) = −18$ y $f(4) = −16$. El 3 está más abajo que los dos: mínimo.
### Haciendo la cuenta
> $f'$ vale 0 en −1 y en 3. Metes los dos en $f''(x) = 6x − 6$.
> En −1: −12, negativa, **máximo**. En 3: 12, positiva, **mínimo**.
! Que $f'(x) = 0$ **no asegura** que haya extremo. En $x^3$, la derivada es 0 en 0 y no hay ni máximo ni mínimo.
? $f'(5) = 0$ y $f''(5) = −3$. ¿Qué hay en 5? :: Un **máximo local**.

## 1.4 | Productos con potencias, logaritmos y fracciones | 2 | PEC de cálculo
La PEC de cálculo usa funciones con esta pinta: $(x − a)·(x − b)^4$, $ln(x^2 + …)$ o $[x/x^2 + …]$. Asustan, pero con las opciones delante basta la calculadora.
### Mirando las opciones
**Calcula $f$ en el punto y un poco a cada lado.** Si el del medio es el más alto, hay un máximo; si es el más bajo, un mínimo.
> «¿Dónde tiene un máximo local $f(x) = (x − 1)·(x − 6)^4$?»
> a) En 1
> b) En 6
> c) En 2
> Miras el valor en cada punto y a sus lados.
> a) $f(1) = 0$. Antes de 1 sale negativo y después, positivo: solo está subiendo. No.
> b) $f(6) = 0$. A los dos lados sale positivo: es un mínimo. No.
> c) $f(2) = 1·(−4)^4 = 256$. En 1,9 sale 254,3 y en 2,1, 254,5. El del medio es el más alto: sí.
> Es la **c)**.
**Donde $(x − b)$ está elevado a una potencia, la derivada también vale 0**: ese punto suele estar en la respuesta buena.
### Haciendo la cuenta
El truco es siempre **sacar factor común y mirar solo lo que cambia de signo**.
> Con la regla del producto: $f'(x) = 1·(x − 6)^4 + (x − 1)·4·(x − 6)^3$.
> Los dos trozos tienen $(x − 6)^3$. Lo sacas: $(x − 6)^3·[(x − 6) + 4·(x − 1)] = (x − 6)^3·(5x − 10)$.
> Se anula en 6 y en 2. Signos: antes de 2, $(−)·(−) = +$; entre 2 y 6, $(−)·(+) = −$; después de 6, $(+)·(+) = +$.
> Sube, baja y sube: máximo en 2 y mínimo en 6.
Con un logaritmo pasa lo mismo.
> $f(x) = ln(x^2 + 3)$. Derivada: $[2x/x^2 + 3]$. Lo de abajo es siempre positivo, así que **decide el numerador**, $2x$: negativo antes de 0 y positivo después. Baja hasta 0 y sube.
! No desarrolles $(x − 6)^4$. Saldrá un polinomio de grado 5 imposible de manejar.
? ¿De qué depende el signo de $[4 − x^2/(x^2 + 4)^2]$? :: Solo del **numerador**, $4 − x^2$. Abajo hay un cuadrado.

## 1.5 | Convexa, cóncava y punto de inflexión | 3 | PEC de cálculo
Dos funciones pueden subir las dos y hacerlo de forma distinta: una cada vez más deprisa y otra cada vez más despacio. Eso lo mide la **segunda derivada**.
@ m6-concavidad
= Convexa: tiene forma de **U**. $f''(x) > 0$.
= Cóncava: tiene forma de **∩**. $f''(x) < 0$.
= Punto de inflexión: donde la curva **cambia de una forma a la otra**. Ahí $f''$ vale 0 y cambia de signo.
### Mirando las opciones
**Mete el punto en $f''$**: tiene que dar 0. Para los intervalos, prueba un número en $f''$.
> «¿Dónde tiene un punto de inflexión $f(x) = x^3 − 3x^2 − 9x + 4$?»
> a) En 1
> b) En −1
> c) En 3
> Derivas dos veces: $f'(x) = 3x^2 − 6x − 9$ y $f''(x) = 6x − 6$.
> a) $6·1 − 6 = 0$: sí.
> b) $6·(−1) − 6 = −12$: no.
> c) $6·3 − 6 = 12$: no.
> Es la **a)**. En 3 y en −1 se anula la primera derivada: son el mínimo y el máximo.
### Haciendo la cuenta
> $6x − 6 = 0$, así que $x = 1$. Antes de 1, por ejemplo en 0, $f''$ da −6: cóncava. Después, en 2, da 6: convexa. Cambia, así que hay inflexión.
! En bachillerato y en otros libros los nombres pueden ir **al revés**. En esta asignatura, convexa es la U.
! $f'' = 0$ no basta. En $x^4$, $f''(0) = 0$ y no hay inflexión, porque a los dos lados es positiva.
? $f''(x) = 12x^2 − 12$. ¿Dónde es cóncava? :: En **$(−1, 1)$**, donde es negativa.

## 1.6 | Parámetros para que haya un extremo o una inflexión | 2 | PEC de cálculo
«¿Cuánto vale $a$ para que haya un punto de inflexión en $x = 2$?». Es una ecuación escondida.
- Extremo en $x_0$: **$f'(x_0) = 0$**.
- Inflexión en $x_0$: **$f''(x_0) = 0$**.
- La función pasa por un punto: **$f(x_0) = y_0$**.
### Mirando las opciones
Mete cada valor de $a$ en la derivada que toque y mira **cuál se anula en el punto**.
> «¿Con qué $a$ tiene $f(x) = x^3 + ax^2 − 5x$ una inflexión en $x = 2$?»
> a) −6
> b) 6
> c) −1,75
> Piden inflexión, así que toca la segunda: $f'(x) = 3x^2 + 2ax − 5$ y $f''(x) = 6x + 2a$. En 2, $12 + 2a$.
> a) $12 − 12 = 0$: sí.
> b) $12 + 12 = 24$: no.
> c) $12 − 3,5 = 8,5$: no. Es el valor que daría un extremo en 2.
> Es la **a)**.
### Haciendo la cuenta
> $f''(2) = 12 + 2a = 0$. Despejas: $2a = −12$, así que $a = −6$.
! Lee si pide extremo o inflexión. Con la misma función salen dos valores de $a$, y los dos suelen estar entre las opciones.
? $f(x) = x^2 + ax$ con mínimo en 3. ¿$a$? :: $2·3 + a = 0$: **$a = −6$**.

# 2 | Optimizar

## 2.1 | Extremos absolutos en un intervalo | 3 | PEC de cálculo
= Máximo absoluto: el valor **más alto de todos** en el intervalo. El mínimo absoluto, el más bajo.
En un intervalo cerrado $[a, b]$ solo hay dos sitios posibles: los puntos con derivada 0 que estén **dentro** y los **dos extremos** del intervalo.
@ m6-absolutos
### Mirando las opciones
**Calcula $f$ en todos los puntos que aparezcan en las opciones** y compara. No necesitas ni derivar.
> «¿Dónde está el máximo absoluto de $f(x) = x^3 − 3x^2 − 9x + 4$ en $[0, 5]$?»
> a) En 0
> b) En 3
> c) En 5
> Calculas la altura en los tres.
> a) $f(0) = 4$.
> b) $f(3) = 27 − 27 − 27 + 4 = −23$. Es el más bajo.
> c) $f(5) = 125 − 75 − 45 + 4 = 9$. Es el más alto.
> Es la **c)**, un borde.
### Haciendo la cuenta
1. Deriva e iguala a 0. Quédate con los que estén dentro.
2. Calcula $f$ en esos puntos y en los dos bordes.
3. El mayor resultado es el máximo; el menor, el mínimo.
> $f'$ vale 0 en −1 y en 3. El −1 no está entre 0 y 5: fuera. Calculas $f$ en 0, 3 y 5, como arriba. Máximo absoluto en 5 y mínimo absoluto en 3.
! El mayor puede estar en un **borde**, aunque allí la derivada no sea 0. Es la trampa preferida.
! Una cosa es **dónde** está el máximo ($x = 5$) y otra **cuánto vale** (9). Lee qué te piden.
? En $[0, 4]$ tienes $f(0) = 2$, $f(1) = 6$ y $f(4) = 5$. ¿Máximo absoluto? :: **6**, en $x = 1$.

## 2.2 | Maximizar ingresos y beneficios | 3 | PEC de cálculo
Es el problema económico más típico: ¿qué cantidad hay que vender para ganar lo máximo?
### Mirando las opciones
**Calcula el beneficio con la cantidad de cada opción** y elige el mayor. Es infalible y no necesita derivadas.
> «El precio es $p = 90 − 2x$ y el coste, $C(x) = x^2 + 30x + 100$. ¿Qué cantidad da el mayor beneficio?»
> a) 10
> b) 30
> c) 22,5
> En cada una: precio, ingreso (precio por cantidad) y menos el coste.
> a) Precio 70. Ingreso, 700. Coste, 500. Gana **200**.
> b) Precio 30. Ingreso, 900. Coste, 1.900. Pierde 1.000.
> c) Precio 45. Ingreso, 1.012,50. Coste, 1.281,25. Pierde 268,75.
> Es la **a)**.
### Haciendo la cuenta
Escribes la función de beneficio y haces dos pasos: **derivar e igualar a 0**.
> Ingreso: $I(x) = (90 − 2x)·x = 90x − 2x^2$.
> Beneficio: $90x − 2x^2 − (x^2 + 30x + 100) = −3x^2 + 60x − 100$.
> Derivas e igualas a 0: $−6x + 60 = 0$, así que $x = 10$ unidades.
> $B''(x) = −6$, negativa: es un máximo. Beneficio: $B(10) = −300 + 600 − 100 = 200$ €. Precio: $90 − 20 = 70$ €.
@ m6-beneficio
! La cantidad que maximiza el **ingreso** no es la que maximiza el **beneficio**. En el ejemplo, el ingreso es máximo en 22,5 y el beneficio, en 10.
! Mira si preguntan la **cantidad**, el **precio** o el **beneficio**. Los tres números suelen estar en las opciones.
? $B(x) = −x^2 + 14x − 9$. ¿Qué cantidad da el mayor beneficio? :: $−2x + 14 = 0$: **7**.

## 2.3 | Coste medio mínimo y cuándo se gana | 2
= Coste medio: lo que cuesta de media cada unidad. Es el coste total dividido entre las unidades, $[C(x)/x]$.
### Mirando las opciones
Calcula el coste medio en la cantidad de cada opción. La menor gana.
> «Si $C(x) = 2x^2 + 6x + 200$, ¿con qué cantidad es mínimo el coste medio?»
> a) 10
> b) 20
> c) 5
> El coste total entre las unidades:
> a) $C(10) = 200 + 60 + 200 = 460$. Entre 10, 46 €.
> b) $C(20) = 800 + 120 + 200 = 1.120$. Entre 20, 56 €.
> c) $C(5) = 50 + 30 + 200 = 280$. Entre 5, 56 €.
> El menor es 46 €: es la **a)**.
### Haciendo la cuenta
Primero se divide **cada término** entre $x$ y después se deriva.
> Coste medio: $2x + 6 + [200/x]$.
> Derivada: el $2x$ da 2, el 6 da 0 y $[200/x]$ da $−[200/x^2]$. La igualas a 0: $2 − [200/x^2] = 0$.
> Entonces $2x^2 = 200$, $x^2 = 100$ y $x = 10$.
### A partir de cuántas unidades se gana
Busca dónde **$B(x) = 0$** y mira el signo a partir de ahí. Si no se puede resolver, sustituye las opciones.
> $B(x) = −x^2 + 50x − 400$. Se anula en 10 y en 40. Se gana dinero **entre 10 y 40** unidades.
! No hay que igualar a 0 el coste medio, sino su **derivada**.
? En el mínimo del coste medio, ¿qué relación tiene con el coste marginal? :: Son **iguales**.

## 2.4 | Plantear el problema desde el texto | 3
No te dan la función: la tienes que construir. El método siempre es el mismo.
1. Haz un **dibujo** y pon letras.
2. Escribe **lo que quieres hacer máximo o mínimo**.
3. Escribe la **condición** que te dan.
4. Con la condición, **deja una sola letra**.
5. Deriva e iguala a 0.
@ m6-valla
### Mirando las opciones
**Comprueba primero la condición** y tira las que no la cumplan. De las que queden, calcula lo que te piden y elige la mejor.
> «Tienes 80 metros de valla para un terreno rectangular pegado a un río. El lado del río no se valla. ¿Qué medidas dan más superficie?» La primera medida es la de los dos lados que salen del río.
> a) 40 y 40
> b) 20 y 40
> c) 30 y 20
> Se vallan dos lados iguales y uno enfrente del río. Tiene que gastarse 80.
> a) $40 + 40 + 40 = 120$: no hay valla para eso.
> b) $20 + 20 + 40 = 80$, bien. Superficie: $20·40 = 800$.
> c) $30 + 30 + 20 = 80$, bien. Superficie: $30·20 = 600$.
> Es la **b)**.
### Haciendo la cuenta
> Llamas $x$ a los lados que salen del río e $y$ al de enfrente. Quieres máxima la superficie, $x·y$.
> La condición es la valla: $2x + y = 80$. Despejas: $y = 80 − 2x$.
> La metes en la superficie: $A(x) = x·(80 − 2x) = 80x − 2x^2$. Ya hay una sola letra.
> Derivas e igualas a 0: $80 − 4x = 0$, así que $x = 20$ e $y = 80 − 40 = 40$. Superficie: 800 m².
! Con dos letras no se puede derivar como aquí. Si te quedan dos, te falta usar la condición.
? Dos números suman 20 y su producto es máximo. ¿Cuáles son? :: **10 y 10**.

## 2.5 | Dos variables con un presupuesto | 3 | PEC de cálculo
«Una empresa produce $f(x, y) = x·y^2$ y puede gastar 90 €. El factor $x$ cuesta 2 € y el $y$, 3 €. ¿Cuánto usa de cada uno para producir lo máximo?».
### Mirando las opciones
Descarta las que **no gasten exactamente el presupuesto**. Entre las que queden, calcula la producción y elige la mayor.
> En el caso de arriba, ¿qué cantidades convienen?
> a) $x = 15$, $y = 20$
> b) $x = 30$, $y = 10$
> c) $x = 20$, $y = 20$
> Gastos: 2 € por cada $x$ y 3 € por cada $y$. Tienen que sumar 90.
> a) $30 + 60 = 90$, bien. Produce $15·20^2 = 6.000$.
> b) $60 + 30 = 90$, bien. Produce $30·10^2 = 3.000$.
> c) $20·2 + 20·3 = 100$ €: se pasa de 90, fuera.
> Es la **a)**.
### Atajo: reparte el dinero según los exponentes
Si la función es $x^a·y^b$, se gasta en cada factor una parte del presupuesto **proporcional a su exponente**.
$$ "gasto en x" = [a/a + b]·"presupuesto" ;; "gasto en y" = [b/a + b]·"presupuesto"
> Exponentes 1 y 2, total 3. En $x$, un tercio de 90: 30 €, entre 2 €, son 15. En $y$, dos tercios: 60 €, entre 3 €, son 20.
### Haciendo la cuenta
> El presupuesto es la condición: $2x + 3y = 90$. Despejas: $x = 45 − 1,5y$.
> Lo metes en la función: $(45 − 1,5y)·y^2 = 45y^2 − 1,5y^3$.
> Derivas e igualas a 0: $90y − 4,5y^2 = 0$. Con $y = 0$ no se produce nada, así que $90 = 4,5y$.
> Sale $y = 20$ y $x = 45 − 30 = 15$.
! El atajo reparte el **dinero**, no las unidades. Falta dividir entre el precio.
! Solo sirve si los dos factores se **multiplican**. Con una suma, $x + 2y$, no vale.
? $f = x^3·y$, presupuesto 80 €, precio de $x$ 4 €. ¿Cuánto $x$? :: Tres cuartos de 80 son 60 €, entre 4: **15**.

## 2.6 | Hallar la función a partir de condiciones | 2
Aquí la función tiene letras y te dan pistas. **Cada pista es una ecuación.**
|Lo que dice|Lo que escribes|
|Sin producción, los ingresos son 0|$I(0) = 0$|
|Sin producción, el coste es 5|$C(0) = 5$, o sea, $B(0) = −5$|
|El beneficio marginal en 2 es 0|$B'(2) = 0$|
|La derivada del beneficio medio en 1 es 4|$([B(x)/x])' = 4$ en $x = 1$|
### Mirando las opciones
Comprueba las pistas en cada opción, empezando por la más fácil: **$x = 0$**.
> «¿Qué beneficio cumple $B(0) = −5$ y $B'(1) = 0$?»
> a) $x^3 + 3x^2 − 9x + 5$
> b) $x^3 + 3x^2 − 9x − 5$
> c) $x^3 − 3x^2 − 9x − 5$
> Con $x = 0$ queda solo el número suelto, que tiene que ser −5: la **a)**, fuera.
> Ahora la derivada en 1, que tiene que dar 0.
> b) $3x^2 + 6x − 9$ da $3 + 6 − 9 = 0$: sí.
> c) $3x^2 − 6x − 9$ da $3 − 6 − 9 = −12$: no.
> Es la **b)**.
### Haciendo la cuenta
> $B(x) = x^3 + ax^2 + bx + c$, con $B(0) = −5$, $B'(1) = 0$ y $B'(0) = −9$.
> Con $B(0) = −5$, todo lo que lleva $x$ se va y queda $c = −5$.
> Derivas: $B'(x) = 3x^2 + 2ax + b$. Con $B'(0) = −9$ queda $b = −9$.
> Con $B'(1) = 0$: $3 + 2a − 9 = 0$, así que $2a = 6$ y $a = 3$.
! El término independiente del beneficio es el coste fijo **en negativo**.
? $B(0) = −3$. ¿Cuál es el coste fijo? :: **3**, si no hay ingresos con producción 0.

## 2.7 | Leer todo en un dibujo | 2
Puedes tener que relacionar la gráfica con la fórmula o con su derivada.
@ m6-lectura
- Donde $f$ tiene un máximo o un mínimo, **$f'$ corta el eje**.
- Donde $f$ sube, $f'$ está **por encima** del eje.
- Donde $f$ cambia de forma, $f'$ tiene un **máximo o un mínimo** y $f''$ corta el eje.
### Mirando las opciones
Busca los picos de $f$ y anota sus $x$. La derivada buena es la que **vale 0 justo ahí**. Con eso suele bastar.
> En el dibujo, $f$ sube hasta $x = −1$, baja hasta $x = 3$ y vuelve a subir. ¿Cómo es el dibujo de $f'$?
> a) Corta el eje en 1
> b) Corta en −1 y en 3, y en medio está por encima
> c) Corta en −1 y en 3, y en medio está por debajo
> Los picos están en −1 y en 3, así que $f'$ tiene que cortar el eje ahí: la **a)**, fuera.
> Entre −1 y 3 la función baja, así que $f'$ es negativa, por debajo del eje. Es la **c)**.
! El dibujo de $f'$ no se parece al de $f$. Donde $f$ es más alta, $f'$ no es más alta: es 0.
? $f'$ es positiva en todo el dibujo. ¿Qué hace $f$? :: **Sube** siempre.
`;
