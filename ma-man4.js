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
> En el dibujo, la curva corta el eje vertical a la altura 3 y pasa por el punto (1, 0). ¿Qué fórmula es?
> a) $x^2 + 4x + 3$
> b) $x^2 − 4x + 3$
> c) $x^2 − 4x − 3$
> Con $x = 0$ tiene que dar 3. Dan 3, 3 y −3: la **c)**, fuera.
> Con $x = 1$ tiene que dar 0. La a) da $1 + 4 + 3 = 8$ y la b), $1 − 4 + 3 = 0$. Es la **b)**.
! Al meter un número negativo, ponle paréntesis. Si $f(x) = −x^2$, $f(−2) = −(−2)^2 = −4$.
? ¿Dónde corta al eje vertical $f(x) = 2x^2 − 5x + 7$? :: En **$(0, 7)$**. Es el número que va solo.

## 1.2 | Dominio: qué números se pueden meter | 3
Piensa en la función como una **máquina**: metes un número en la $x$ y sale otro. Con algunos números la máquina no puede y la calculadora pone «error». El dominio son **los números que no dan error**.
= Dominio: todos los valores de $x$ para los que la función se puede calcular.
> $f(x) = [10/x − 5]$
> Metes un 7: $[10/7 − 5] = [10/2] = 5$. Funciona: el 7 está en el dominio.
> Metes un 5: $[10/5 − 5] = [10/0]$. Error, porque no se puede dividir entre 0: el 5 no está.
> Con cualquier otro número funciona. El dominio son **todos los números menos el 5**.
### Las tres cosas que dan error
En este curso solo hay tres. Si no ves ninguna, como en $x^2 − 4x + 1$, vale cualquier número, y el dominio se escribe ℝ, que significa «todos los números».
- **Dividir entre 0.** Si hay una $x$ abajo en una fracción, lo de abajo tiene que ser **distinto de 0**.
- **La raíz de un negativo.** $√(9) = 3$ y $√(0) = 0$ se pueden hacer; $√(−4)$ da error. Lo de dentro tiene que ser **mayor o igual que 0**.
- **El logaritmo de 0 o de un negativo.** $ln(0)$ y $ln(−2)$ dan error. Lo de dentro tiene que ser **mayor que 0**.
@ m4-dominio
### Haciendo la cuenta
1. Busca si hay una $x$ abajo en una fracción, dentro de una raíz o dentro de un logaritmo.
2. Coge **solo esa parte** y escribe lo que tiene que cumplir.
3. Despeja la $x$.
| Función | Lo que tiene que cumplir | Dominio |
| $[3/x − 4]$ | $x − 4 ≠ 0$ | todos menos el 4 |
| $√(x − 6)$ | $x − 6 ≥ 0$ | $x ≥ 6$ |
| $ln(x − 1)$ | $x − 1 > 0$ | $x > 1$ |
! En la raíz, el borde **entra**, porque la raíz de 0 es 0. En el logaritmo y en el denominador, **no entra**.
### Cómo se escribe con intervalos
En el test, la respuesta suele venir así. El **corchete** incluye el número y el **paréntesis** lo deja fuera.
- $x ≥ 6$ es $[6, +∞)$: del 6 en adelante, con el 6 dentro. El $+∞$ quiere decir que sigue sin parar.
- $x > 1$ es $(1, +∞)$: del 1 en adelante, sin el 1.
- Todos menos el 4 es $(−∞, 4) ∪ (4, +∞)$: los de antes del 4 y los de después. El signo $∪$ junta los dos trozos.
### Mirando las opciones
Coge **un número que esté en una opción y no en otra** y mételo en la función con la calculadora. Si sale error, ese número no es del dominio. Prueba siempre el **punto del borde**: decide si va corchete o paréntesis.
> «¿Cuál es el dominio de $f(x) = [√(x − 2)/x − 5]$?»
> a) $[2, +∞)$
> b) $[2, 5) ∪ (5, +∞)$
> c) $(2, 5) ∪ (5, +∞)$
> Los números que cambian de una opción a otra son el 5 y el 2. Prueba esos dos.
> El 5: abajo queda $5 − 5 = 0$, y no se puede dividir entre 0. El 5 no vale: la **a)**, que lo incluye, fuera.
> El 2: $[√(0)/−3] = 0$. Se puede calcular, así que el 2 vale. La c) lo deja fuera: es la **b)**.
> Con la cuenta sale igual. Aquí hay dos partes que vigilar: la raíz pide $x ≥ 2$ y el denominador pide $x ≠ 5$. Tienen que cumplirse **las dos**: del 2 en adelante, quitando el 5.
? ¿Dominio de $ln(x + 3)$? :: $x + 3 > 0$, es decir, $x > −3$: **$(−3, +∞)$**.

## 1.3 | Dominio de una suma, un cociente o una composición | 3
### Qué son $f$ y $g$
Son solo **nombres**. Si hay una función, se llama $f$. Si hay dos, la segunda necesita otro nombre para no confundirlas, y se usa la letra siguiente, $g$. Son dos máquinas distintas:
> $f(x) = √(x)$. La máquina $f$ hace la raíz: $f(9) = 3$.
> $g(x) = x − 4$. La máquina $g$ resta 4: $g(9) = 5$.
### Las formas de juntarlas
- **Suma, resta o producto.** Metes el mismo número en las dos y operas los resultados. Con el 9, la suma es $f(9) + g(9) = 3 + 5 = 8$.
- **Cociente** $[f/g]$. Igual, pero divides: $[f(9)/g(9)] = [3/5] = 0,6$.
- **Composición** $f(g(x))$, que se lee «efe de ge de equis». Las pones **en cadena**: metes el número en $g$, y lo que sale lo metes en $f$.
@ m4-cadena
> $f(g(13))$. Primero $g$: $13 − 4 = 9$. Después $f$, con ese 9: $√(9) = 3$.
### Qué números valen
Un número vale si **cada paso de la cuenta se puede hacer**.
- **Suma, resta o producto**: $x$ tiene que valer para las dos.
- **Cociente**: tiene que valer para las dos y, además, la de abajo no puede dar 0: **$g(x) ≠ 0$**.
- **Composición**: $x$ tiene que valer para $g$, y lo que sale de $g$ tiene que valer para $f$.
### Haciendo la cuenta
Con las mismas $f(x) = √(x)$ y $g(x) = x − 4$:
| Juntas | Queda | Dominio |
| $f + g$ | $√(x) + x − 4$ | $x ≥ 0$, por la raíz |
| $[f/g]$ | $[√(x)/x − 4]$ | $x ≥ 0$ y $x ≠ 4$ |
| $f(g(x))$ | $√(x − 4)$ | $x ≥ 4$ |
En la composición, dentro de la raíz ya no está la $x$ sola: está **todo lo que sale de $g$**, $x − 4$. Por eso se pide $x − 4 ≥ 0$.
### Mirando las opciones
Mete el número en el **orden de la cuenta**: primero $g$, luego $f$. Si alguna de las dos da error, fuera.
> «Si $f(x) = √(x)$ y $g(x) = x − 4$, ¿cuál es el dominio de $f(g(x))$?»
> a) $x ≥ 0$
> b) $x > 4$
> c) $x ≥ 4$
> Prueba el 0, que solo está en la a). Primero $g(0) = 0 − 4 = −4$. Después $f(−4) = √(−4)$: error. El 0 no vale: la **a)**, fuera.
> Prueba el 4, que está en la c) y no en la b). Primero $g(4) = 4 − 4 = 0$. Después $f(0) = √(0) = 0$. Funciona, así que el 4 vale: es la **c)**.
! No simplifiques antes de mirar el dominio. $[x^2 − 4/x − 2]$ es igual a $x + 2$, pero en $x = 2$ la función original **no existe**.
? $f(x) = [1/x]$ y $g(x) = x − 3$. ¿Dominio de $f(g(x))$? :: $f(g(x)) = [1/x − 3]$. Abajo no puede haber 0: todos los números menos el **3**.

# 2 | Operar con funciones

## 2.1 | Sumar, multiplicar y componer | 3
Sumar y multiplicar funciones es sumar y multiplicar sus fórmulas, con paréntesis. Lo nuevo es la composición.
= Composición, $f ∘ g$: aplicar **primero $g$ y después $f$** al resultado. Es lo mismo que $f(g(x))$.
@ m4-composicion
### Mirando las opciones
**Prueba $x = 1$** (o $x = 0$). Haz la cuenta en el orden del enunciado y después mete el mismo número en cada opción. Si quedan dos, prueba otro número.
> «Si $f(x) = x^2 + 1$ y $g(x) = 2x − 3$, ¿cuánto es $f(g(x))$?»
> a) $2x^2 − 1$
> b) $4x^2 − 12x + 10$
> c) $4x^2 − 8$
> Con $x = 1$. Primero la de dentro: $g(1) = 2 − 3 = −1$. Después, la de fuera: $f(−1) = 1 + 1 = 2$. Tiene que dar 2.
> a) $2 − 1 = 1$: no.
> b) $4 − 12 + 10 = 2$: sí.
> c) $4 − 8 = −4$: no.
> Es la **b)**. La a) es la composición al revés, $g(f(x))$.
### Haciendo la cuenta
> En la fórmula de $f$, $x^2 + 1$, cambias la $x$ por todo $g(x)$, con paréntesis: $(2x − 3)^2 + 1$.
> El cuadrado es $4x^2 − 12x + 9$. Con el 1, $4x^2 − 12x + 10$.
! **$f(g(x))$ y $g(f(x))$ no son iguales**. Una de las opciones suele ser la composición al revés. Mira cuál está pegada a la $x$: esa va primero.
? $f(x) = 3x$ y $g(x) = x + 2$. ¿Cuánto vale $g(f(4))$? :: $f(4) = 12$ y $g(12) =$ **14**.

## 2.2 | La función inversa | 3
= Función inversa, $f^{−1}$: la que **deshace** lo que hace $f$. Si $f(2) = 7$, entonces $f^{−1}(7) = 2$.
### Mirando las opciones
**Ida y vuelta con un número.** Mete un número en $f$. La inversa buena, con el resultado, te devuelve el número de partida.
> «¿Cuál es la inversa de $f(x) = [x + 1/x − 2]$?»
> a) $[2x + 1/x − 1]$
> b) $[2x − 1/x + 1]$
> c) $[x − 2/x + 1]$
> Ida, con el 3: $f(3) = [4/1] = 4$. La vuelta tiene que convertir el 4 en 3.
> a) $[8 + 1/4 − 1] = [9/3] = 3$: sí.
> b) $[8 − 1/4 + 1] = [7/5]$: no.
> c) $[4 − 2/4 + 1] = [2/5]$: no.
> Es la **a)**. La c) solo ha dado la vuelta a la fracción.
### Haciendo la cuenta
1. Escribe $y = f(x)$.
2. **Despeja $x$**.
3. Cambia el nombre de las letras: donde pone $y$, escribe $x$.
> $y = [x + 1/x − 2]$. Pasas el denominador multiplicando: $y·(x − 2) = x + 1$.
> Quitas el paréntesis: $yx − 2y = x + 1$. Juntas las $x$ a un lado: $yx − x = 2y + 1$.
> Sacas la $x$ como factor común: $x·(y − 1) = 2y + 1$. Divides: $x = [2y + 1/y − 1]$.
> Cambias la letra: $f^{−1}(x) = [2x + 1/x − 1]$.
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
### Mirando las opciones
Dos comprobaciones: **la pendiente** y **que pase por el punto** (mete las coordenadas y mira si se cumple). Una opción falla en una y otra falla en la otra.
> «¿Qué recta es perpendicular a $y = 2x + 1$ y pasa por $(4, 3)$?»
> a) $y = 2x − 5$
> b) $y = −[1/2]x + 3$
> c) $y = −[1/2]x + 5$
> Pendiente: la de la recta es 2. Le das la vuelta y le cambias el signo: $−[1/2]$. La **a)** tiene 2, es paralela: fuera.
> Punto: con $x = 4$ tiene que salir 3.
> b) $−2 + 3 = 1$: no.
> c) $−2 + 5 = 3$: sí.
> Es la **c)**.
### Haciendo la cuenta
> Con la fórmula: $y = 3 − [1/2]·(x − 4)$. Quitas el paréntesis: $y = 3 − [1/2]x + 2 = −[1/2]x + 5$.
Si te dan dos puntos, primero la pendiente. De (1, 5) a (3, 9): $m = [9 − 5/3 − 1] = 2$.
! La pendiente se lee con la $y$ despejada. En $3x + 2y = 8$ no es 3: despeja, $y = 4 − [3/2]x$, y es **$−[3/2]$**.
? ¿Son perpendiculares $y = 4x$ e $y = −[1/4]x + 2$? :: **Sí**: $4·(−[1/4]) = −1$.

## 3.2 | Parábolas | 3
Una parábola es $y = ax^2 + bx + c$. El signo de $a$ decide la forma: **positivo, U**; **negativo, ∩**.
= Vértice: el punto más bajo de la U o el más alto de la ∩. Su $x$ es **$−[b/2a]$**, y está justo en medio de los dos cortes con el eje.
@ m4-parabola
### Mirando las opciones
Calcula la $x$ del vértice con $−[b/2a]$ y descarta. Si quedan dos, mete esa $x$ en la función.
> «¿Cuál es el vértice de $y = x^2 − 6x + 5$?»
> a) (−3, 32)
> b) (3, 4)
> c) (3, −4)
> Aquí $a = 1$ y $b = −6$. La $x$ es $−[−6/2] = 3$: la **a)**, fuera.
> Con $x = 3$: $9 − 18 + 5 = −4$. Es la **c)**.
> Se ve también con los cortes: la función vale 0 en 1 y en 5, y el 3 está justo en medio.
### Puntos donde se cruzan una parábola y una recta
Iguala las dos fórmulas y resuelve. **Mirando las opciones:** mete la $x$ de cada punto en las dos; la $y$ tiene que salir igual en ambas y ser la de la opción.
> $y = x^2$ e $y = x + 2$. ¿Se cruzan en (2, 4)? Con $x = 2$, la parábola da 4 y la recta, $2 + 2 = 4$: sí. ¿Y en (3, 9)? La parábola da 9 y la recta, 5: no.
! La $x$ del vértice lleva un menos delante. En $x^2 − 6x + 5$, $b$ es −6 y el vértice está en **$+3$**.
? ¿Dónde está el vértice de $−2x^2 + 8x$? :: En $x = −[8/−4] =$ **2**. Es un máximo, porque es una ∩.

## 3.3 | Exponenciales | 3
= Función exponencial: la que tiene la $x$ **en el exponente**, como $2^x$ o $e^x$. Siempre da un resultado **positivo**.
Si la base es mayor que 1, crece cada vez más deprisa. Si está entre 0 y 1, baja y se acerca a 0. Todas pasan por **$(0, 1)$**.
### Mirando las opciones
Para resolver una ecuación con la $x$ en el exponente, **sustituye con la calculadora**. Es de las preguntas más rápidas.
> «¿Qué solución tiene $9^x = 27^{x − 1}$?»
> a) $x = 3$
> b) $x = 2$
> c) $x = 1$
> Metes cada valor en los dos lados. Tienen que dar lo mismo.
> a) $9^3 = 729$ y $27^2 = 729$: sí.
> b) $9^2 = 81$ y $27^1 = 27$: no.
> c) $9^1 = 9$ y $27^0 = 1$: no.
> Es la **a)**.
### Haciendo la cuenta
Idea única: **escribir los dos lados con la misma base** e igualar los exponentes.
> 9 es $3^2$ y 27 es $3^3$. La ecuación queda $3^{2x} = 3^{3·(x − 1)}$.
> Las bases son iguales, así que los exponentes también: $2x = 3x − 3$, y $x = 3$.
Si hay sumas, saca factor común.
> $2^{x + 1} + 2^x = 24$. Como $2^{x + 1}$ es $2·2^x$, tienes dos veces $2^x$ más otra: $3·2^x = 24$. Entonces $2^x = 8$ y $x = 3$.
! $2^{x + 1}$ no es $2^x + 1$. Es **$2·2^x$**.
? Resuelve $5^{x + 2} = 1$. :: $1 = 5^0$, así que **$x = −2$**.

## 3.4 | Logarítmicas | 3
La función $ln(x)$ es la inversa de $e^x$. Solo existe para **$x > 0$**, pasa por **$(1, 0)$** y sube cada vez más despacio.
@ m4-explog
### Mirando las opciones
1. **Descarta las que dejen algo negativo o cero dentro de un logaritmo.** A menudo solo queda una.
2. Las que queden, a la calculadora.
> «¿Qué solución tiene $ln(x) + ln(x − 2) = ln(8)$?»
> a) $x = 4$ y $x = −2$
> b) $x = 4$
> c) $x = 2$
> El −2 deja $ln(−2)$, que no existe: la **a)**, fuera.
> El 2 deja $ln(2 − 2) = ln(0)$, que tampoco existe: la **c)**, fuera.
> Es la **b)**. Lo confirmas: $ln(4) + ln(2) = 2,079$ y $ln(8) = 2,079$.
### Haciendo la cuenta
Junta los logaritmos en uno con las reglas de la suma y la resta. Cuando quede $ln(A) = ln(B)$, iguala lo de dentro: $A = B$.
> Una suma de logaritmos es el logaritmo del producto: $ln(x·(x − 2)) = ln(8)$.
> Igualas lo de dentro: $x·(x − 2) = 8$, es decir, $x^2 − 2x − 8 = 0$. Salen $x = 4$ y $x = −2$.
> Compruebas cada una en la ecuación del principio. Con $x = −2$ no existe $ln(x)$. Solución: **4**.
! La opción trampa es «$x = 4$ y $x = −2$». La segunda sale de la cuenta, pero **no está en el dominio**.
? Resuelve $ln(x) = 2$. :: **$x = e^2$**, que es aproximadamente 7,39.

## 3.5 | Funciones de la empresa | 2
Son funciones normales con nombre propio. Casi todos los problemas de optimización empiezan aquí. $x$ es la cantidad.
- **Ingreso:** $I(x) = "precio"·x$. Si el precio baja al vender más, por ejemplo $p = 100 − 2x$, el ingreso es $(100 − 2x)·x = 100x − 2x^2$.
- **Coste total:** $C(x) = "fijo" + "variable"$. El **coste fijo es $C(0)$**.
- **Beneficio:** $B(x) = I(x) − C(x)$. Pon el coste **entre paréntesis** al restar.
- **Coste medio:** $[C(x)/x]$, lo que cuesta de media cada unidad.
- **Equilibrio:** el precio en el que la oferta y la demanda son iguales.
### Mirando las opciones
Si las opciones son fórmulas, **inventa que se vende una unidad** ($x = 1$), calcula el beneficio a mano y mira qué fórmula da lo mismo.
> «Si $p = 50 − x$ y $C(x) = 100 + 10x$, ¿cuál es el beneficio?»
> a) $−x^2 + 40x − 100$
> b) $−x^2 + 40x + 100$
> c) $−x^2 + 60x − 100$
> Con $x = 1$: el precio es 49, ingresas 49 y el coste es $100 + 10 = 110$. Pierdes 61: tiene que dar −61.
> a) $−1 + 40 − 100 = −61$: sí.
> b) $−1 + 40 + 100 = 139$: no.
> c) $−1 + 60 − 100 = −41$: no.
> Es la **a)**.
### Haciendo la cuenta
> Ingreso: $(50 − x)·x = 50x − x^2$.
> Beneficio: $50x − x^2 − (100 + 10x) = 50x − x^2 − 100 − 10x = −x^2 + 40x − 100$.
! Al restar el coste, cambia de signo **también el coste fijo**. Olvidarlo es el error típico.
? $C(x) = 3x^2 + 5x + 80$. ¿Cuál es el coste fijo? :: **80**, porque es lo que cuesta producir 0.

# 4 | Límites y continuidad

## 4.1 | Límites en el infinito | 3
= Límite: el número al que **se acerca** la función cuando $x$ se acerca a algo. En el infinito, qué pasa cuando $x$ se hace enorme. Se escribe $lim_{x→+∞}$.
### Mirando las opciones
Mete **$x = 1000$** en la calculadora. El resultado estará muy cerca de una de las opciones.
> «¿Cuánto vale $lim_{x→+∞} [6x^2 − x/2x^2 + 9]$?»
> a) 0
> b) 3
> c) $+∞$
> Con $x = 1000$, arriba sale 5.999.000 y abajo, 2.000.009. Al dividir, 2,9995. Es la **b)**.
Si sale un número enorme, el límite es infinito. Si sale casi 0, como 0,005, es 0.
### Haciendo la cuenta
= Grado: el exponente más alto. En $6x^2 − x$, el grado es 2.
En un cociente de polinomios **solo cuenta el término de mayor grado** de arriba y el de abajo. Lo demás se vuelve insignificante.
- **Mismo grado:** el límite es el **cociente de los números** que los acompañan.
- **Gana el de abajo:** el límite es **0**.
- **Gana el de arriba:** el límite es **infinito**, con el signo que toque.
> $[6x^2 − x/2x^2 + 9]$: grado 2 arriba y 2 abajo. Divides los números que acompañan a $x^2$: $[6/2] = 3$.
> $[5x + 1/x^3]$: grado 1 arriba y 3 abajo. Gana el de abajo: 0.
! Si $x$ va a $−∞$ y el grado que queda es impar, cambia el signo: $lim_{x→−∞} [2x^3/x^2] = lim 2x = −∞$.
? ¿Cuánto vale el límite en infinito de $[4x^3 − 1/8x^3 + x]$? :: $[4/8] =$ **0,5**.

## 4.2 | Límites en un punto: el caso 0/0 | 3
Primero, **sustituye**. Si sale un número, ese es el límite. Si sale $[0/0]$, hay que trabajar un poco más: $[0/0]$ no es una respuesta, es un aviso.
= Indeterminación: una expresión como $[0/0]$ que no dice cuánto vale el límite.
### Mirando las opciones
Mete un número muy cercano al punto. Si $x$ se acerca a 3, prueba **3,001**. No pongas 3: la calculadora daría error.
> «¿Cuánto vale $lim_{x→3} [x^2 − 9/x^2 − 3x]$?»
> a) 0
> b) No existe
> c) 2
> Con 3,001, arriba: $9,006001 − 9 = 0,006001$. Abajo: $9,006001 − 9,003 = 0,003001$.
> Divides: $[0,006001/0,003001] ≈ 1,9997$. Se acerca a 2: es la **c)**.
> La a) es la trampa de quien ve $[0/0]$ y contesta 0.
### Haciendo la cuenta
**Factoriza arriba y abajo y tacha** el factor que las anula. Luego sustituye.
> Arriba, $x^2 − 9 = (x − 3)·(x + 3)$. Abajo, $x^2 − 3x = x·(x − 3)$.
> Tachas $(x − 3)$ y queda $[x + 3/x]$. En 3: $[6/3] = 2$.
### Atajo: L'Hôpital
Si sale $[0/0]$ o $[∞/∞]$, puedes **derivar arriba y abajo por separado** y volver a sustituir. Las derivadas se explican en el resumen 5.
> Arriba, la derivada de $x^2 − 9$ es $2x$. Abajo, la de $x^2 − 3x$ es $2x − 3$. En 3: $[6/6 − 3] = 2$.
! Si sale **un número distinto de 0 partido por 0**, el límite no es 0: se va a infinito, y hay que mirar el signo a cada lado.
? ¿Se puede usar L'Hôpital si al sustituir sale $[3/5]$? :: **No** hace falta ni se debe: el límite ya es 0,6.

## 4.3 | Límites con raíces | 2
Si al ir a infinito sale **infinito menos infinito** con una raíz, el límite no tiene por qué ser 0. Con las opciones delante, lo rápido es la calculadora.
### Mirando las opciones
Prueba con $x = 1000$.
> «¿Cuánto vale $lim_{x→+∞} (√(x^2 + 6x) − x)$?»
> a) 0
> b) 3
> c) $+∞$
> Dentro de la raíz: $1.000.000 + 6.000 = 1.006.000$. Su raíz es 1.002,9955.
> Restas 1.000 y queda 2,9955. Es la **b)**.
### Regla rápida
$$ lim_{x→+∞} (√(x^2 + bx + c) − x) = [b/2]
> En el ejemplo, $b = 6$: la mitad es 3.
### Haciendo la cuenta
Se multiplica y se divide por la misma expresión con el signo del medio cambiado, que se llama **conjugado**. Así desaparece la raíz de arriba.
> Arriba: $(√(x^2 + 6x) − x)·(√(x^2 + 6x) + x) = x^2 + 6x − x^2 = 6x$.
> Abajo queda $√(x^2 + 6x) + x$. Con una $x$ enorme, la raíz es casi $x$, así que abajo hay más o menos $2x$.
> Límite: $[6x/2x] = 3$.
= Asíntota: una recta a la que la curva se acerca sin llegar a pegarse. **Horizontal** si el límite en infinito es un número; **vertical** donde la función se dispara, normalmente donde el denominador vale 0.
? ¿Cuánto vale $lim_{x→+∞} (√(x^2 − 4x) − x)$? :: $[−4/2] =$ **−2**.

## 4.4 | Continuidad | 3
= Función continua en un punto: la que se puede dibujar en ese punto **sin levantar el lápiz**.
Hacen falta tres cosas: que la función exista en el punto, que por la izquierda y por la derecha se llegue al **mismo número** y que ese número sea el valor de la función.
@ m4-continuidad
### Dónde puede fallar
Los polinomios y las exponenciales son continuas siempre. Las demás, en su dominio. Mira solo los **puntos prohibidos** y los **puntos donde cambia la fórmula**.
### Mirando las opciones
En el punto donde cambia la fórmula, **mete ese número en los dos trozos** y compara.
> «¿Qué le pasa en 2 a $f(x) = ⟪x + 3 "  si " x < 2;x^2 "  si " x ≥ 2⟫$?»
> a) Es continua
> b) Tiene un salto
> c) Tiene un agujero
> Por la izquierda, $2 + 3 = 5$. Por la derecha, $2^2 = 4$. No coinciden: hay un salto. Es la **b)**.
> Si el primer trozo fuera $x + 2$, los dos darían 4 y sería continua.
### Cómo se llama cada fallo
- **Discontinuidad evitable:** hay un agujero. Los dos lados llegan al mismo número, pero el punto falta o está en otro sitio.
- **De salto:** cada lado llega a un número distinto.
- **Asintótica:** la función se va a infinito.
? Por la izquierda el límite es 4 y por la derecha, 6. ¿Qué tipo de discontinuidad es? :: **De salto**.

## 4.5 | Hallar a y b para que sea continua | 3
Una función a trozos tiene fórmulas distintas según la zona. Te piden $a$ y $b$ para que los trozos **encajen**.
La receta es siempre igual: en cada punto donde cambia la fórmula, **mete ese número en la de la izquierda y en la de la derecha e iguala**.
### Mirando las opciones
Mete los valores de cada opción en **un** punto de cambio y mira si las dos fórmulas dan lo mismo. Si alguna cuadra en el primero, compruébala en el segundo.
> «¿Con qué $a$ es continua $f(x) = ⟪2x + a "  si " x ≤ 1;x^2 + 4 "  si " x > 1⟫$?»
> a) 3
> b) 5
> c) 2
> El cambio está en $x = 1$. A la derecha sale $1 + 4 = 5$. A la izquierda, $2 + a$, que también tiene que dar 5.
> a) $2 + 3 = 5$: sí.
> b) $2 + 5 = 7$: no.
> c) $2 + 2 = 4$: no.
> Es la **a)**.
### Haciendo la cuenta
> Igualas los dos lados: $2 + a = 5$, así que $a = 3$.
Con dos puntos de cambio salen **dos ecuaciones**. Empieza por la que tenga una sola letra.
> $f(x) = ⟪a "  si " x < 0;x + 2 "  si " 0 ≤ x < 3;bx − 1 "  si " x ≥ 3⟫$.
> En 0: a la izquierda, $a$; a la derecha, $0 + 2$. Entonces $a = 2$.
> En 3: a la izquierda, $3 + 2 = 5$; a la derecha, $3b − 1$. Igualas: $3b = 6$, así que $b = 2$.
! La fórmula de la izquierda usa el punto aunque la condición sea $x < 1$. Lo que importa es **a qué número se acerca**.
? $f(x) = ⟪ax "  si " x ≤ 2;x + 6 "  si " x > 2⟫$. ¿Cuánto vale $a$? :: $2a = 8$: **$a = 4$**.
`;
