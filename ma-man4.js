// Resumen 4 de Fundamentos de matemáticas: funciones, límites y continuidad (módulos 4 y 5 de la asignatura).
MAN[34]=String.raw`# 1 | Leer una función

## 1.1 | Qué es una función y cómo se lee su dibujo | 2
= Función: una regla que a cada número de entrada, $x$, le asigna **un solo** número de salida, $f(x)$.
Calcular $f(3)$ es cambiar cada $x$ por un 3. Si $f(x) = x^2 − 4x + 1$, entonces $f(3) = 9 − 12 + 1 = −2$. En el dibujo, el punto $(3, −2)$ está en la curva.
@ m4-lectura
= Punto de corte con el eje vertical: donde $x = 0$. Se calcula **$f(0)$**. Solo puede haber uno.
= Puntos de corte con el eje horizontal: donde la función vale 0. Se resuelve **$f(x) = 0$**. Puede haber varios o ninguno.
### Mirando las opciones
Si te dan un dibujo y tres fórmulas, usa el corte con el eje vertical: **calcula $f(0)$ en cada fórmula** y descarta. Después usa otro punto fácil del dibujo.
! Al meter un número negativo, ponle paréntesis. Si $f(x) = −x^2$, $f(−2) = −(−2)^2 = −4$.
? ¿Dónde corta al eje vertical $f(x) = 2x^2 − 5x + 7$? :: En **$(0, 7)$**. Es el número que va solo.

## 1.2 | Dominio: qué números se pueden meter | 3
= Dominio: todos los valores de $x$ para los que la función se puede calcular.
Solo hay **tres cosas prohibidas** en este curso. Si no aparece ninguna, el dominio son todos los números, ℝ.
- **Dividir entre 0**: el denominador tiene que ser **distinto de 0**.
- **Raíz de un negativo**: lo de dentro tiene que ser **mayor o igual que 0**.
- **Logaritmo de 0 o de un negativo**: lo de dentro tiene que ser **mayor que 0**.
@ m4-dominio
> $f(x) = [√(x − 2)/x − 5]$. La raíz pide $x ≥ 2$. El denominador pide $x ≠ 5$. Dominio: $[2, 5) ∪ (5, +∞)$.
### Mirando las opciones
Coge **un número que esté en una opción y no en otra** y métela en la función con la calculadora. Si sale error, ese número no es del dominio. Prueba siempre el **punto del borde**: decide si va corchete o paréntesis.
! En la raíz, el borde **entra** (raíz de 0 es 0). En el logaritmo y en el denominador, **no entra**.
? ¿Dominio de $ln(x + 3)$? :: $x + 3 > 0$: **$(−3, +∞)$**.

## 1.3 | Dominio de una suma, un cociente o una composición | 3
Cuando juntas dos funciones, un número vale si **cada paso de la cuenta se puede hacer**.
- **Suma, resta o producto** de $f$ y $g$: $x$ tiene que valer para las dos.
- **Cociente** $[f/g]$: tiene que valer para las dos y además **$g(x) ≠ 0$**.
- **Composición** $f(g(x))$: $x$ tiene que valer para $g$, y el resultado $g(x)$ tiene que valer para $f$.
> $f(x) = √(x)$ y $g(x) = x − 4$. Dominio de $[f/g]$: $x ≥ 0$ y $x ≠ 4$. Dominio de $f(g(x)) = √(x − 4)$: $x ≥ 4$.
### Mirando las opciones
Mete el número en el **orden de la cuenta**: primero $g$, luego $f$. Si alguna de las dos da error, fuera.
! No simplifiques antes de mirar el dominio. $[x^2 − 4/x − 2]$ es igual a $x + 2$, pero en $x = 2$ la función original **no existe**.
? $f(x) = [1/x]$ y $g(x) = x − 3$. ¿Dominio de $f(g(x))$? :: Todos los números menos el **3**.

# 2 | Operar con funciones

## 2.1 | Sumar, multiplicar y componer | 3
Sumar y multiplicar funciones es sumar y multiplicar sus fórmulas, con paréntesis. Lo nuevo es la composición.
= Composición, $f ∘ g$: aplicar **primero $g$ y después $f$** al resultado. Es lo mismo que $f(g(x))$.
@ m4-composicion
> $f(x) = x^2 + 1$ y $g(x) = 2x − 3$. Para $f(g(x))$, en la fórmula de $f$ cambia la $x$ por $(2x − 3)$: $(2x − 3)^2 + 1 = 4x^2 − 12x + 10$.
### Mirando las opciones
**Prueba $x = 1$** (o $x = 0$). En el ejemplo, $g(1) = −1$ y $f(−1) = 2$. Mete $x = 1$ en cada opción: solo sirven las que den 2. Si quedan dos, prueba otro número.
! **$f(g(x))$ y $g(f(x))$ no son iguales**. Una de las opciones suele ser la composición al revés. Mira cuál está pegada a la $x$: esa va primero.
? $f(x) = 3x$ y $g(x) = x + 2$. ¿Cuánto vale $g(f(4))$? :: $f(4) = 12$ y $g(12) =$ **14**.

## 2.2 | La función inversa | 3
= Función inversa, $f^{−1}$: la que **deshace** lo que hace $f$. Si $f(2) = 7$, entonces $f^{−1}(7) = 2$.
### Haciendo la cuenta
1. Escribe $y = f(x)$.
2. **Despeja $x$**.
3. Cambia el nombre de las letras: donde pone $y$, escribe $x$.
> $f(x) = [x + 1/x − 2]$. $y·(x − 2) = x + 1$; $yx − 2y = x + 1$; $x·(y − 1) = 2y + 1$. Inversa: $f^{−1}(x) = [2x + 1/x − 1]$.
### Mirando las opciones
**Ida y vuelta con un número.** Calcula $f(3) = [4/1] = 4$. La inversa buena tiene que cumplir $f^{−1}(4) = 3$. En el ejemplo, $[8 + 1/4 − 1] = 3$. Correcta.
! $f^{−1}(x)$ **no es** $[1/f(x)]$. Esa opción falsa aparece mucho.
! $x^2$ no tiene inversa en todos los números, porque 3 y −3 dan lo mismo. Si se limita a $x ≥ 0$, la inversa es $√(x)$.
? $f(5) = −1$. ¿Qué sabes de la inversa? :: Que **$f^{−1}(−1) = 5$**.

# 3 | Las funciones que tienes que reconocer

## 3.1 | Rectas | 3
Una recta es $y = mx + n$.
= Pendiente, m: cuánto sube $y$ cuando $x$ **aumenta 1**. Si es negativa, baja.
= Ordenada en el origen, n: la altura a la que corta el eje vertical.
$$ m = [y_2 − y_1/x_2 − x_1] ;; y = y_1 + m·(x − x_1)
- **Paralelas:** tienen la **misma pendiente**.
- **Perpendiculares:** las pendientes multiplicadas dan **−1**. Para pasar de una a otra, se le da la vuelta a la fracción y se cambia el signo.
> Perpendicular a $y = 2x + 1$ que pasa por $(4, 3)$. Pendiente: $−[1/2]$. Recta: $y = 3 − [1/2]·(x − 4) = −[1/2]x + 5$.
### Mirando las opciones
Dos comprobaciones: **la pendiente** y **que pase por el punto** (mete las coordenadas y mira si se cumple). Una opción falla en una y otra falla en la otra.
! La pendiente se lee con la $y$ despejada. En $3x + 2y = 8$ no es 3: despeja, $y = 4 − [3/2]x$, y es **$−[3/2]$**.
? ¿Son perpendiculares $y = 4x$ e $y = −[1/4]x + 2$? :: **Sí**: $4·(−[1/4]) = −1$.

## 3.2 | Parábolas | 3
Una parábola es $y = ax^2 + bx + c$. El signo de $a$ decide la forma: **positivo, U**; **negativo, ∩**.
= Vértice: el punto más bajo de la U o el más alto de la ∩. Su $x$ es **$−[b/2a]$**, y está justo en medio de los dos cortes con el eje.
@ m4-parabola
> $y = x^2 − 6x + 5$. Es una U. Cortes: $x = 1$ y $x = 5$. Vértice en $x = 3$, con $y = 9 − 18 + 5 = −4$.
### Puntos donde se cruzan una parábola y una recta
Iguala las dos fórmulas y resuelve. **Mirando las opciones:** mete la $x$ de cada punto en las dos; la $y$ tiene que salir igual en ambas y ser la de la opción.
! La $x$ del vértice lleva un menos delante. En $x^2 − 6x + 5$, $b$ es −6 y el vértice está en **$+3$**.
? ¿Dónde está el vértice de $−2x^2 + 8x$? :: En $x = −[8/−4] =$ **2**. Es un máximo, porque es una ∩.

## 3.3 | Exponenciales | 3
= Función exponencial: la que tiene la $x$ **en el exponente**, como $2^x$ o $e^x$. Siempre da un resultado **positivo**.
Si la base es mayor que 1, crece cada vez más deprisa. Si está entre 0 y 1, baja y se acerca a 0. Todas pasan por **$(0, 1)$**.
### Ecuaciones exponenciales
Idea única: **escribir los dos lados con la misma base** e igualar los exponentes.
> $9^x = 27^{x − 1}$. Con base 3: $3^{2x} = 3^{3x − 3}$. Entonces $2x = 3x − 3$, y $x = 3$.
Si hay sumas, saca factor común. $2^{x + 1} + 2^x = 24$ es $2·2^x + 2^x = 3·2^x = 24$, así que $2^x = 8$ y $x = 3$.
### Mirando las opciones
**Sustituye con la calculadora.** En el ejemplo, $9^3 = 729$ y $27^2 = 729$. Es de las preguntas más rápidas.
! $2^{x + 1}$ no es $2^x + 1$. Es **$2·2^x$**.
? Resuelve $5^{x + 2} = 1$. :: $1 = 5^0$, así que **$x = −2$**.

## 3.4 | Logarítmicas | 3
La función $ln(x)$ es la inversa de $e^x$. Solo existe para **$x > 0$**, pasa por **$(1, 0)$** y sube cada vez más despacio.
@ m4-explog
### Ecuaciones con logaritmos
Junta los logaritmos en uno con las reglas de la suma y la resta. Cuando quede $ln(A) = ln(B)$, iguala lo de dentro: $A = B$.
> $ln(x) + ln(x − 2) = ln(8)$. Producto: $x·(x − 2) = 8$, es decir, $x^2 − 2x − 8 = 0$. Salen $x = 4$ y $x = −2$. Con $x = −2$ no existe $ln(x)$. Solución: **4**.
### Mirando las opciones
1. **Descarta las que dejen algo negativo o cero dentro de un logaritmo.** A menudo solo queda una.
2. Las que queden, a la calculadora.
! La opción trampa es «$x = 4$ y $x = −2$». La segunda sale de la cuenta, pero **no está en el dominio**.
? Resuelve $ln(x) = 2$. :: **$x = e^2$**, que es aproximadamente 7,39.

## 3.5 | Funciones de la empresa | 2
Son funciones normales con nombre propio. Casi todos los problemas de optimización empiezan aquí. $x$ es la cantidad.
- **Ingreso:** $I(x) = "precio"·x$. Si el precio baja al vender más, por ejemplo $p = 100 − 2x$, el ingreso es $(100 − 2x)·x = 100x − 2x^2$.
- **Coste total:** $C(x) = "fijo" + "variable"$. El **coste fijo es $C(0)$**.
- **Beneficio:** $B(x) = I(x) − C(x)$. Pon el coste **entre paréntesis** al restar.
- **Coste medio:** $[C(x)/x]$, lo que cuesta de media cada unidad.
- **Equilibrio:** el precio en el que la oferta y la demanda son iguales.
> $p = 50 − x$ y $C(x) = 100 + 10x$. $B(x) = 50x − x^2 − (100 + 10x) = −x^2 + 40x − 100$.
! Al restar el coste, cambia de signo **también el coste fijo**. Olvidarlo es el error típico.
? $C(x) = 3x^2 + 5x + 80$. ¿Cuál es el coste fijo? :: **80**, porque es lo que cuesta producir 0.

# 4 | Límites y continuidad

## 4.1 | Límites en el infinito | 3
= Límite: el número al que **se acerca** la función cuando $x$ se acerca a algo. En el infinito, qué pasa cuando $x$ se hace enorme.
En un cociente de polinomios **solo cuenta el término de mayor grado** de arriba y el de abajo. Lo demás se vuelve insignificante.
- **Mismo grado:** el límite es el **cociente de los números** que los acompañan.
- **Gana el de abajo:** el límite es **0**.
- **Gana el de arriba:** el límite es **infinito**, con el signo que toque.
> $lim_{x→+∞} [6x^2 − x/2x^2 + 9] = [6/2] = 3$. Y $lim_{x→+∞} [5x + 1/x^3] = 0$.
### Mirando las opciones
Mete **$x = 1000$** en la calculadora. El resultado estará muy cerca de una de las opciones.
! Si $x$ va a $−∞$ y el grado que queda es impar, cambia el signo: $lim_{x→−∞} [2x^3/x^2] = lim 2x = −∞$.
? ¿Cuánto vale el límite en infinito de $[4x^3 − 1/8x^3 + x]$? :: $[4/8] =$ **0,5**.

## 4.2 | Límites en un punto: el caso 0/0 | 3
Primero, **sustituye**. Si sale un número, ese es el límite. Si sale $[0/0]$, hay que trabajar un poco más: $[0/0]$ no es una respuesta, es un aviso.
= Indeterminación: una expresión como $[0/0]$ que no dice cuánto vale el límite.
### Haciendo la cuenta
**Factoriza arriba y abajo y tacha** el factor que las anula. Luego sustituye.
> $lim_{x→3} [x^2 − 9/x^2 − 3x] = lim_{x→3} [(x − 3)·(x + 3)/x·(x − 3)] = [6/3] = 2$
### Atajo: L'Hôpital
Si sale $[0/0]$ o $[∞/∞]$, puedes **derivar arriba y abajo por separado** y volver a sustituir. En el ejemplo, $[2x/2x − 3]$ en 3 da $[6/3] = 2$.
### Mirando las opciones
Mete un número muy cercano, como **3,001**, en la calculadora. $[9,006001 − 9/9,006001 − 9,003] ≈ 1,9997$. Es 2.
! Si sale **un número distinto de 0 partido por 0**, el límite no es 0: se va a infinito, y hay que mirar el signo a cada lado.
? ¿Se puede usar L'Hôpital si al sustituir sale $[3/5]$? :: **No** hace falta ni se debe: el límite ya es 0,6.

## 4.3 | Límites con raíces | 2
Si al ir a infinito sale **infinito menos infinito** con una raíz, no es 0. Hay que multiplicar y dividir por la expresión con el signo cambiado, que se llama **conjugado**.
> $lim_{x→+∞} (√(x^2 + 6x) − x)$. Al multiplicar por $√(x^2 + 6x) + x$, arriba queda $x^2 + 6x − x^2 = 6x$. Abajo, algo parecido a $2x$. Límite: $[6/2] = 3$.
### Regla rápida
$$ lim_{x→+∞} (√(x^2 + bx + c) − x) = [b/2]
### Mirando las opciones
$x = 1000$ en la calculadora: $√(1.006.000) − 1.000 ≈ 2,9955$. Es 3.
= Asíntota: una recta a la que la curva se acerca sin llegar a pegarse. **Horizontal** si el límite en infinito es un número; **vertical** donde la función se dispara, normalmente donde el denominador vale 0.
? ¿Cuánto vale $lim_{x→+∞} (√(x^2 − 4x) − x)$? :: $[−4/2] =$ **−2**.

## 4.4 | Continuidad | 3
= Función continua en un punto: la que se puede dibujar en ese punto **sin levantar el lápiz**.
Hacen falta tres cosas: que la función exista en el punto, que por la izquierda y por la derecha se llegue al **mismo número** y que ese número sea el valor de la función.
@ m4-continuidad
### Dónde puede fallar
Los polinomios y las exponenciales son continuas siempre. Las demás, en su dominio. Mira solo los **puntos prohibidos** y los **puntos donde cambia la fórmula**.
> $f(x) = ⟪x + 1 "  si" x < 2;x^2 − 1 "  si" x ≥ 2⟫$. Por la izquierda, $2 + 1 = 3$. Por la derecha, $4 − 1 = 3$. Coinciden: es continua en 2.
- **Discontinuidad evitable:** hay un agujero. Los dos lados llegan al mismo número, pero el punto falta o está en otro sitio.
- **De salto:** cada lado llega a un número distinto.
- **Asintótica:** la función se va a infinito.
? Por la izquierda el límite es 4 y por la derecha, 6. ¿Qué tipo de discontinuidad es? :: **De salto**.

## 4.5 | Hallar a y b para que sea continua | 3
Una función a trozos tiene fórmulas distintas según la zona. Te piden $a$ y $b$ para que los trozos **encajen**.
La receta es siempre igual: en cada punto donde cambia la fórmula, **mete ese número en la de la izquierda y en la de la derecha e iguala**.
> $f(x) = ⟪2x + a "  si" x ≤ 1;x^2 + 4 "  si" x > 1⟫$. En $x = 1$: a la izquierda, $2 + a$; a la derecha, $5$. Igualas: $a = 3$.
Con dos puntos de cambio salen **dos ecuaciones**. Empieza por la que tenga una sola letra.
### Mirando las opciones
Mete los valores de cada opción en **un** punto de cambio y mira si las dos fórmulas dan lo mismo. Si alguna cuadra en el primero, compruébala en el segundo.
! La fórmula de la izquierda usa el punto aunque la condición sea $x < 1$. Lo que importa es **a qué número se acerca**.
? $f(x) = ⟪ax "  si" x ≤ 2;x + 6 "  si" x > 2⟫$. ¿Cuánto vale $a$? :: $2a = 8$: **$a = 4$**.
`;
