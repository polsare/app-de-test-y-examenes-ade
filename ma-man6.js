// Resumen 6 de Fundamentos de matemáticas: estudiar funciones y optimizar (módulo 6 de la asignatura).
MAN[36]=String.raw`# 1 | Cómo se mueve una función

## 1.1 | Dónde sube y dónde baja | 3 | PEC de cálculo
El signo de la derivada lo dice todo: **positiva, sube; negativa, baja**.
@ m6-signos
1. Deriva.
2. Busca dónde **$f'(x) = 0$** (y dónde no existe).
3. Haz la tabla de signos: un número de prueba en cada tramo.
> $f(x) = x^3 − 3x^2 − 9x + 4$. $f'(x) = 3x^2 − 6x − 9 = 3·(x − 3)·(x + 1)$. Se anula en −1 y 3. En −2 da 15, sube. En 0 da −9, baja. En 4 da 15, sube.
> Crece en $(−∞, −1)$ y $(3, +∞)$. Decrece en $(−1, 3)$.
### Mirando las opciones
Elige un número que esté **dentro de una opción y fuera de otra** y mira el signo de $f'$ ahí. Si no quieres derivar, calcula $f$ en dos puntos seguidos con la calculadora y mira si sube.
! La prueba se hace en **$f'$**, no en $f$. Que la función valga negativo no significa que baje.
! Con un logaritmo o un denominador, marca también los **puntos que no están en el dominio**.
? $f'(x) = 2x − 8$. ¿Dónde crece? :: En **$(4, +∞)$**.

## 1.2 | Polinomios: todo el recorrido | 3
= Punto estacionario: el punto donde la derivada vale **0**. También se llama punto crítico.
Los polinomios de los ejercicios suelen ser de grado 3 o 4 y se factorizan bien.
> $f(x) = x^4 − 8x^2 + 3$. $f'(x) = 4x^3 − 16x = 4x·(x^2 − 4)$. Estacionarios: $x = −2$, $0$ y $2$. Signos: −, +, −, +.
@ m6-cuartica
### Si el polinomio viene como producto
$f(x) = (x^2 + 1)·(x^2 − 9)$. Multiplica primero: $x^4 − 8x^2 − 9$. Es más corto que la regla del producto.
### Mirando las opciones
Para los puntos estacionarios, **mete cada valor en $f'$** y mira si da 0. Si la función solo tiene exponentes pares, los puntos salen **simétricos**: si está el 2, está el −2.
! $x·(x^2 − 4) = 0$ tiene **tres** soluciones. Al dividir entre $x$ se pierde el 0.
? ¿Estacionarios de $f(x) = x^3 − 12x$? :: $3x^2 − 12 = 0$: **$x = 2$ y $x = −2$**.

## 1.3 | Máximos y mínimos locales | 3 | PEC de cálculo
= Máximo local: un punto más alto que los de su alrededor. = Mínimo local: más bajo que los de su alrededor. A los dos se les llama extremos u óptimos.
Primero, los candidatos: $f'(x) = 0$. Después se decide de una de estas dos maneras:
- **Con los signos de $f'$**: de más a menos, máximo; de menos a más, mínimo; si no cambia, ninguno.
- **Con la segunda derivada**: $f'' > 0$, mínimo; $f'' < 0$, máximo; $f'' = 0$, no decide y hay que mirar los signos.
~ Segunda derivada **positiva**, cara **contenta** (U): el punto está abajo, mínimo. **Negativa**, cara **triste** (∩): el punto está arriba, máximo.
> $f(x) = x^3 − 3x^2 − 9x + 4$. $f''(x) = 6x − 6$. En −1: $−12$, máximo. En 3: $12$, mínimo.
### Mirando las opciones
Cada opción suele decir un punto y un tipo. Mira primero si **$f'$ vale 0** en ese punto; después, el signo de $f''$. También puedes calcular $f$ un poco a la izquierda y un poco a la derecha.
! Que $f'(x) = 0$ **no asegura** que haya extremo. En $x^3$, la derivada es 0 en 0 y no hay ni máximo ni mínimo.
? $f'(5) = 0$ y $f''(5) = −3$. ¿Qué hay en 5? :: Un **máximo local**.

## 1.4 | Productos con potencias, logaritmos y fracciones | 2 | PEC de cálculo
La PEC de cálculo usa funciones con esta pinta: $(x − a)·(x − b)^4$, $ln(x^2 + …)$ o $[x/x^2 + …]$. Asustan, pero el truco es siempre **sacar factor común y mirar solo lo que cambia de signo**.
> $f(x) = (x − 1)·(x − 6)^4$. Derivada: $(x − 6)^3·(5x − 10)$. Se anula en 2 y en 6. Signos: antes de 2, $(−)·(−) = +$; entre 2 y 6, $(−)·(+) = −$; después de 6, $(+)·(+) = +$. Máximo en 2 y mínimo en 6.
> $f(x) = ln(x^2 + 3)$. Derivada: $[2x/x^2 + 3]$. El denominador es siempre positivo. **Decide el numerador**: baja hasta 0 y sube después.
### Mirando las opciones
**Donde $(x − b)$ está elevado a una potencia, la derivada también vale 0**: ese punto suele estar en la respuesta buena. Para el otro punto, mete cada opción en la derivada.
! No desarrolles $(x − 6)^4$. Saldrá un polinomio de grado 5 imposible de manejar.
? ¿De qué depende el signo de $[4 − x^2/(x^2 + 4)^2]$? :: Solo del **numerador**, $4 − x^2$. Abajo hay un cuadrado.

## 1.5 | Convexa, cóncava y punto de inflexión | 3 | PEC de cálculo
Dos funciones pueden subir las dos y hacerlo de forma distinta: una cada vez más deprisa y otra cada vez más despacio. Eso lo mide la **segunda derivada**.
@ m6-concavidad
= Convexa: tiene forma de **U**. $f''(x) > 0$.
= Cóncava: tiene forma de **∩**. $f''(x) < 0$.
= Punto de inflexión: donde la curva **cambia de una forma a la otra**. Ahí $f''$ vale 0 y cambia de signo.
> $f(x) = x^3 − 3x^2 − 9x + 4$. $f''(x) = 6x − 6$, que vale 0 en 1. Antes de 1 es negativa, cóncava. Después, positiva, convexa. Inflexión en $x = 1$.
### Mirando las opciones
**Mete el punto en $f''$**: tiene que dar 0. Para los intervalos, prueba un número en $f''$.
! En bachillerato y en otros libros los nombres pueden ir **al revés**. En esta asignatura, convexa es la U.
! $f'' = 0$ no basta. En $x^4$, $f''(0) = 0$ y no hay inflexión, porque a los dos lados es positiva.
? $f''(x) = 12x^2 − 12$. ¿Dónde es cóncava? :: En **$(−1, 1)$**, donde es negativa.

## 1.6 | Parámetros para que haya un extremo o una inflexión | 2 | PEC de cálculo
«¿Cuánto vale $a$ para que haya un punto de inflexión en $x = 2$?». Es una ecuación escondida.
- Extremo en $x_0$: **$f'(x_0) = 0$**.
- Inflexión en $x_0$: **$f''(x_0) = 0$**.
- La función pasa por un punto: **$f(x_0) = y_0$**.
> $f(x) = x^3 + ax^2 − 5x$ con inflexión en 2. $f''(x) = 6x + 2a$. En 2: $12 + 2a = 0$, así que $a = −6$.
### Mirando las opciones
Mete cada valor de $a$ en la derivada que toque y mira **cuál se anula en el punto**.
! Lee si pide extremo o inflexión. Con la misma función salen dos valores de $a$, y los dos suelen estar entre las opciones.
? $f(x) = x^2 + ax$ con mínimo en 3. ¿$a$? :: $2·3 + a = 0$: **$a = −6$**.

# 2 | Optimizar

## 2.1 | Extremos absolutos en un intervalo | 3 | PEC de cálculo
= Máximo absoluto: el valor **más alto de todos** en el intervalo. El mínimo absoluto, el más bajo.
En un intervalo cerrado $[a, b]$ solo hay dos sitios posibles: los puntos con derivada 0 que estén **dentro** y los **dos extremos** del intervalo.
@ m6-absolutos
1. Deriva e iguala a 0. Quédate con los que estén dentro.
2. Calcula $f$ en esos puntos y en los dos bordes.
3. El mayor resultado es el máximo; el menor, el mínimo.
> $f(x) = x^3 − 3x^2 − 9x + 4$ en $[0, 5]$. El −1 queda fuera. $f(0) = 4$; $f(3) = −23$; $f(5) = 9$. Máximo absoluto en 5 y mínimo absoluto en 3.
### Mirando las opciones
**Calcula $f$ en todos los puntos que aparezcan en las opciones** y compara. No necesitas ni derivar.
! El mayor puede estar en un **borde**, aunque allí la derivada no sea 0. Es la trampa preferida.
! Una cosa es **dónde** está el máximo ($x = 5$) y otra **cuánto vale** (9). Lee qué te piden.
? En $[0, 4]$ tienes $f(0) = 2$, $f(1) = 6$ y $f(4) = 5$. ¿Máximo absoluto? :: **6**, en $x = 1$.

## 2.2 | Maximizar ingresos y beneficios | 3 | PEC de cálculo
Es el problema económico más típico. Con la función escrita, son dos pasos: **derivar e igualar a 0**.
> Precio $p = 90 − 2x$ y coste $C(x) = x^2 + 30x + 100$.
> Ingreso: $I(x) = 90x − 2x^2$. Beneficio: $B(x) = 90x − 2x^2 − x^2 − 30x − 100 = −3x^2 + 60x − 100$.
> $B'(x) = −6x + 60 = 0$: $x = 10$ unidades. $B''(x) = −6$, negativa: es un máximo. Beneficio: $B(10) = 200$ €. Precio: $90 − 20 = 70$ €.
@ m6-beneficio
### Mirando las opciones
**Calcula el beneficio con la cantidad de cada opción** y elige el mayor. Es infalible y no necesita derivadas.
! La cantidad que maximiza el **ingreso** no es la que maximiza el **beneficio**. En el ejemplo, el ingreso es máximo en 22,5 y el beneficio, en 10.
! Mira si preguntan la **cantidad**, el **precio** o el **beneficio**. Los tres números suelen estar en las opciones.
? $B(x) = −x^2 + 14x − 9$. ¿Qué cantidad da el mayor beneficio? :: $−2x + 14 = 0$: **7**.

## 2.3 | Coste medio mínimo y cuándo se gana | 2
El coste medio es $[C(x)/x]$. Primero se divide **cada término** entre $x$ y después se deriva.
> $C(x) = 2x^2 + 6x + 200$. Coste medio: $2x + 6 + [200/x]$. Derivada: $2 − [200/x^2] = 0$; $x^2 = 100$; $x = 10$. Coste medio mínimo: $20 + 6 + 20 = 46$ €.
### A partir de cuántas unidades se gana
Busca dónde **$B(x) = 0$** y mira el signo a partir de ahí. Si no se puede resolver, sustituye las opciones.
> $B(x) = −x^2 + 50x − 400$. Se anula en 10 y en 40. Se gana dinero **entre 10 y 40** unidades.
### Mirando las opciones
Calcula el coste medio en la cantidad de cada opción. La menor gana.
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
> Tienes 80 metros de valla para un terreno rectangular pegado a un río. El lado del río no se valla. Área: $x·y$. Condición: $2x + y = 80$, es decir, $y = 80 − 2x$. Entonces $A(x) = 80x − 2x^2$; $A' = 80 − 4x = 0$; $x = 20$, $y = 40$. Área: 800 m².
### Mirando las opciones
**Comprueba primero la condición** (¿suma 80 la valla?). De las que cumplan, calcula el área y elige la mayor.
! Con dos letras no se puede derivar como aquí. Si te quedan dos, te falta usar la condición.
? Dos números suman 20 y su producto es máximo. ¿Cuáles son? :: **10 y 10**.

## 2.5 | Dos variables con un presupuesto | 3 | PEC de cálculo
«Una empresa produce $f(x, y) = x·y^2$ y puede gastar 90 €. El factor $x$ cuesta 2 € y el $y$, 3 €. ¿Cuánto usa de cada uno para producir lo máximo?».
### Haciendo la cuenta
El presupuesto es la condición: $2x + 3y = 90$. Despeja, $x = 45 − 1,5y$, mete en la función y deriva: $f = 45y^2 − 1,5y^3$; $90y − 4,5y^2 = 0$; $y = 20$ y $x = 15$.
### Atajo: reparte el dinero según los exponentes
Si la función es $x^a·y^b$, se gasta en cada factor una parte del presupuesto **proporcional a su exponente**.
$$ "gasto en x" = [a/a + b]·"presupuesto" ;; "gasto en y" = [b/a + b]·"presupuesto"
> Exponentes 1 y 2, total 3. En $x$, un tercio de 90: 30 €, entre 2 €, son 15. En $y$, dos tercios: 60 €, entre 3 €, son 20.
### Mirando las opciones
Descarta las que **no gasten exactamente el presupuesto**. Entre las que queden, calcula la producción y elige la mayor.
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
> $B(x) = x^3 + ax^2 + bx + c$, con $B(0) = −5$, $B'(1) = 0$ y $B'(0) = −9$. De la primera, $c = −5$. $B'(x) = 3x^2 + 2ax + b$: de la tercera, $b = −9$; de la segunda, $3 + 2a − 9 = 0$, $a = 3$.
### Mirando las opciones
Comprueba las pistas en cada opción, empezando por la más fácil: **$x = 0$**.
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
! El dibujo de $f'$ no se parece al de $f$. Donde $f$ es más alta, $f'$ no es más alta: es 0.
? $f'$ es positiva en todo el dibujo. ¿Qué hace $f$? :: **Sube** siempre.
`;
