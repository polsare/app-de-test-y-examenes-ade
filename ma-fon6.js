// Explicaciones completas del resumen 6 de Fundamentos de matemáticas (estudio de funciones y optimización).
FON[36]=String.raw`
## 0
### Por qué basta un número por tramo
La derivada solo cambia de signo pasando por 0 o por un punto donde no existe. Dentro de un tramo sin esos puntos, el signo es siempre el mismo.
### Con logaritmo
$f(x) = x^2 − 8·ln(x)$, con dominio $x > 0$. $f'(x) = 2x − [8/x] = [2x^2 − 8/x]$. Se anula en 2 (el −2 no está en el dominio). En 1: −6, baja. En 3: 3,33, sube. Decrece en $(0, 2)$ y crece en $(2, +∞)$.
Una opción que diga $(−∞, 2)$ está mal: la función ni siquiera existe para negativos.
### Con denominador
$f(x) = [x + 1/x − 2]$. $f'(x) = [−3/(x − 2)^2]$. Siempre negativa: decrece en $(−∞, 2)$ y en $(2, +∞)$. Se escribe por separado, porque en 2 hay un salto.
### Usar el dibujo para fijarlo
Las flechas de la tabla son un esquema de la gráfica. Dibújalas siempre: ver sube, baja, sube ayuda a detectar un signo equivocado.

## 1
### Número de extremos
Un polinomio de grado $n$ tiene como mucho $n − 1$ puntos estacionarios. Uno de grado 3 tiene dos o ninguno que sean extremos; uno de grado 4, tres o uno.
### Si no se factoriza a simple vista
$f'(x) = 6x^2 − 6x − 36$. Saca el 6: $x^2 − x − 6 = 0$, que da 3 y −2. Quitar el factor común antes evita números grandes.
### Con composición
$f(x) = (x^2 + 2)^2 − 12·(x^2 + 2) + 36$. Es $(x^2 + 2 − 6)^2 = (x^2 − 4)^2$. Derivada: $4x·(x^2 − 4)$. Mirar antes si es un cuadrado perfecto ahorra media página.
### Comprobar los extremos del dibujo
En grado 4 con el primer número positivo, la función viene de arriba y acaba arriba: el primer punto es un mínimo. En grado 3 positivo, viene de abajo: el primero es un máximo. Sirve para comprobar.

## 2
### Cuando la segunda derivada es 0
$f(x) = x^4$ en 0: $f'' = 0$, pero es un mínimo. $f(x) = x^3$ en 0: $f'' = 0$ y no hay extremo. En ese caso hay que volver a los signos de $f'$, o seguir derivando: si la primera derivada que no es 0 tiene orden **par**, hay extremo; si es **impar**, inflexión.
### Por qué cara contenta es mínimo
Si $f'' > 0$, la derivada está aumentando. Como en el punto vale 0, venía de ser negativa y pasa a positiva: bajaba y ahora sube.
### Valor y lugar
«Tiene un mínimo local en $x = 3$ de valor −23». El 3 es el lugar; el −23, el valor. El punto es $(3, −23)$.
### Local y absoluto
Un máximo local no tiene por qué ser el punto más alto. $x^3 − 3x^2 − 9x + 4$ tiene un máximo local en −1, de valor 9, pero la función acaba superando cualquier número.

## 3
### El exponente decide
En $(x − a)·(x − b)^n$, la derivada es $(x − b)^{n−1}$ por un paréntesis de grado 1.
- Si $n$ es **par**, $n − 1$ es impar: el signo cambia en $b$ y ahí hay un **extremo**.
- Si $n$ es **impar**, $n − 1$ es par: no cambia y en $b$ hay una inflexión, no un extremo.
### El otro punto, con una fórmula
Sale en $x = [n·a + b/n + 1]$. Con $a = 1$, $b = 6$ y $n = 4$: $[4 + 6/5] = 2$. Está siempre entre $a$ y $b$, más cerca de $a$.
### Racionales
$f(x) = [x/x^2 + 9]$: $f'(x) = [9 − x^2/(x^2 + 9)^2]$. Crece entre −3 y 3, y decrece fuera. En general, para $[x/x^2 + c]$ los extremos están en $±√(c)$.
### Exponencial por polinomio
$f(x) = (x − 4)·e^x$: $f'(x) = (x − 3)·e^x$. Mínimo en 3. $f''(x) = (x − 2)·e^x$: inflexión en 2. Con $e^x$, **cada derivada suma 1 al número de dentro**.
Si el exponente es negativo, $f(x) = (x − 4)·e^{−x}$: $f'(x) = (5 − x)·e^{−x}$, máximo en 5, y la inflexión está en 6.

## 4
### Qué significa en economía
Un coste convexo crece cada vez más deprisa: cada unidad cuesta más que la anterior. Una producción cóncava refleja rendimientos decrecientes: cada trabajador añade menos que el anterior.
### Dos puntos de inflexión
$f(x) = x^4 − 6x^2$: $f''(x) = 12x^2 − 12$. Se anula en ±1. Convexa, cóncava, convexa.
### Con exponencial
$f(x) = e^{−x^2}$: $f'(x) = −2x·e^{−x^2}$; $f''(x) = (4x^2 − 2)·e^{−x^2}$. Inflexión en $x = ±√(1/2)$, unos ±0,71. Es la campana de los estudios estadísticos.
### La tangente
En una función convexa, la recta tangente queda por debajo. En el punto de inflexión, la **atraviesa**.
### Sobre los nombres
El manual y el cuaderno de la asignatura usan convexa para $f'' > 0$. Si dudas en el examen, busca si el enunciado escribe «convexa (∪)» o similar.

## 5
### Dos condiciones, dos letras
$f(x) = x^3 + ax^2 + bx$ con un extremo en 1 y una inflexión en 2. $f''(2) = 12 + 2a = 0$: $a = −6$. $f'(1) = 3 − 12 + b = 0$: $b = 9$.
### Inflexión en dos sitios
$f(x) = x^4 + ax^2$ con inflexión en 1 y en −1: $f''(x) = 12x^2 + 2a$, y $12 + 2a = 0$: $a = −6$.
### Con logaritmo
$f(x) = ax^2 + ln(x)$ con inflexión en $x = 1$. $f'(x) = 2ax + [1/x]$; $f''(x) = 2a − [1/x^2]$. En 1: $2a − 1 = 0$, $a = [1/2]$.
### Comprobar que lo es
La ecuación da el candidato. En teoría habría que ver que $f''$ cambia de signo. En las preguntas de test suele cumplirse, pero si hay una opción «no existe ningún valor», compruébalo.

## 6
### Por qué existen siempre
Una función continua en un intervalo **cerrado** alcanza siempre un máximo y un mínimo. Es el teorema de Weierstrass. En un intervalo abierto puede no haberlos: $f(x) = x$ en $(0, 1)$ no llega ni a 0 ni a 1.
### Funciones convexas o cóncavas
Si la función es cóncava en todo el intervalo, un máximo local es también el absoluto. Por eso en los problemas de beneficio con parábolas no hace falta comparar.
### Pérdidas máximas
Si $B(x)$ es el beneficio, las pérdidas máximas son el **mínimo** de $B$ puesto en positivo. $B(x) = x^3 − 3x − 1$ en $[0, 2]$: $B(0) = −1$, $B(1) = −3$, $B(2) = 1$. Pérdida máxima, 3, con $x = 1$.
### Todo ℝ
Si no hay intervalo, mira los límites en infinito. $x^2 − 4x$ tiene mínimo absoluto, pero no máximo, porque crece sin fin.

## 7
### Regla marginal
$B' = 0$ es lo mismo que **$I' = C'$**. Mientras la última unidad ingrese más de lo que cuesta, conviene producir más.
En el ejemplo: $I' = 90 − 4x$ y $C' = 2x + 30$. Iguales en $x = 10$.
### Con costes de grado 3
$C(x) = x^3 − 6x^2 + 20x$ y precio fijo de 56 €. $B(x) = −x^3 + 6x^2 + 36x$. $B' = −3x^2 + 12x + 36 = 0$: $x^2 − 4x − 12 = 0$, $x = 6$ (el −2 no vale). $B''(6) = −36 + 12 = −24$: máximo.
### Unidades enteras
Si el óptimo sale 12,4 y se venden piezas enteras, compara $B(12)$ y $B(13)$. No basta con redondear.
### Límites reales
La cantidad tiene que ser positiva y el precio también. Con $p = 90 − 2x$, $x$ va de 0 a 45. Un óptimo de 60 unidades no tendría sentido.

## 8
### Por qué coinciden marginal y medio
Si la última unidad cuesta menos que la media, la media baja. Si cuesta más, sube. En el punto más bajo, son iguales. En el ejemplo, $C'(10) = 40 + 6 = 46$, igual que el coste medio.
### Fórmula para coste cuadrático
Con $C(x) = ax^2 + bx + c$, el mínimo está en $x = √(c/a)$. La $b$ no influye. En el ejemplo, $√(200/2) = 10$.
### Beneficio medio
$[B(x)/x]$ se maximiza igual: divide término a término y deriva. Con $B(x) = −x^2 + 50x − 400$: $−x + 50 − [400/x]$; derivada $−1 + [400/x^2] = 0$; $x = 20$. No coincide con el máximo del beneficio total, que está en 25.
### Umbral con grado 3
$B(x) = x^3 + x^2 − 5x − 2$. En las opciones hay 1,5, 2 y 2,5. $B(2) = 8 + 4 − 10 − 2 = 0$. Es 2.

## 9
### Cambiar el objetivo
Con el mismo rectángulo, te pueden pedir gastar la menor valla para un área fija de 200 m². Entonces la condición es $x·y = 200$ y se minimiza $2x + y = 2x + [200/x]$. Derivada: $2 − [200/x^2] = 0$, $x = 10$, $y = 20$.
### Precio y clientes
Un cine vende 200 entradas a 6 €. Por cada euro que sube, pierde 20 clientes. Si sube $x$ euros: $I(x) = (6 + x)·(200 − 20x) = 1.200 + 80x − 20x^2$. Derivada: $80 − 40x = 0$, $x = 2$. Precio, 8 €; ingreso, 1.280 €.
### Comprobar que es máximo o mínimo
$A'' = −4 < 0$: máximo. En la valla mínima, la segunda derivada es $[400/x^3]$, positiva: mínimo.
### Simetrías
Rectángulo con los cuatro lados y perímetro fijo: gana el cuadrado. Con tres lados: el lado paralelo mide **el doble** que cada uno de los otros.

## 10
### Por qué funciona el reparto
Con $f = x^a·y^b$ y presupuesto $p·x + q·y = M$, en el óptimo el último euro gastado rinde lo mismo en los dos factores. Al hacer la cuenta sale $[a·y/b·x] = [p/q]$, es decir, $[p·x/a] = [q·y/b]$: el gasto es proporcional al exponente.
### Con raíces
$f = √(x)·y$ tiene exponentes 0,5 y 1. Total, 1,5. En $x$, $[0,5/1,5]$, un tercio. Igual que con exponentes 1 y 2.
### Con una constante delante
$f = 12·x·y^3$: el 12 no cambia dónde está el máximo, solo cuánto vale. Los exponentes siguen siendo 1 y 3.
### Si la función no es un producto de potencias
$f(x, y) = x·y + 2x$, con $x + y = 10$. Sustituye $y = 10 − x$: $f = 10x − x^2 + 2x = 12x − x^2$. Máximo en $x = 6$, $y = 4$.
### Si las opciones cumplen todas el presupuesto
Calcula la función en cada una. Tres cuentas y listo.

## 11
### Con beneficio medio
$B(x) = x^3 + ax^2 + mx − 2$. $[B(x)/x] = x^2 + ax + m − [2/x]$. Su derivada: $2x + a + [2/x^2]$. Si vale 7 en $x = 1$: $2 + a + 2 = 7$, $a = 3$. Si además $B'(1) = 0$: $3 + 6 + m = 0$, $m = −9$.
Entonces $B(x) = x^3 + 3x^2 − 9x − 2$. En $[0, 2]$: $B(0) = −2$, $B(1) = −7$, $B(2) = 0$. La pérdida máxima es 7, con 1.000 unidades si $x$ está en miles. A partir de 2.000 se gana.
### Ingresos y costes con letras distintas
Si $I(x) = x^3 + ax^2 + bx$ y $C(x) = dx + e$, en el beneficio $b$ y $d$ solo aparecen juntas, como $b − d$. No se pueden saber por separado, pero tampoco hace falta: llama $m$ a la resta.
### Tantas pistas como letras
Para hallar tres letras hacen falta tres pistas. Si sobra una letra, busca la que no has usado: suele ser la de $x = 0$.

## 12
### De f′ a f
Si te dan el dibujo de $f'$: donde corta el eje de más a menos, $f$ tiene un máximo; de menos a más, un mínimo. Donde $f'$ tiene un pico, $f$ tiene una inflexión.
### Reconocer familias
- Grado 1: recta. Su derivada es una línea horizontal.
- Grado 2: parábola. Su derivada es una recta inclinada.
- Grado 3: forma de S. Su derivada es una parábola.
Si el dibujo tiene dos picos, la derivada tiene que tener **dos cortes**: una recta no sirve.
### Área y altura
Si el dibujo es del coste marginal, la **altura** es lo que cuesta una unidad más y el **área** bajo la curva, lo que cuestan todas esas unidades juntas.
`;
