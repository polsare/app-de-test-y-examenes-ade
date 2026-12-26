// Resumen 5 de Fundamentos de matemáticas: derivadas e integrales (módulos 5 y 6 de la asignatura).
MAN[35]=String.raw`# 1 | Derivar

## 1.1 | Qué te dice una derivada | 3
= Derivada, f′(x): lo deprisa que cambia la función en cada punto. En el dibujo, es la **pendiente de la recta tangente**.
@ m5-derivada
- Derivada **positiva**: la función sube.
- Derivada **negativa**: baja.
- Derivada **0**: está plana un instante. Ahí puede haber un máximo o un mínimo.
En economía se llama **marginal**. Si el coste marginal en 100 unidades es 7 €, producir una unidad más cuesta **unos 7 €**.
> $C(x) = x^2 + 20x + 300$. $C'(x) = 2x + 20$. En $x = 50$: $C'(50) = 120$. Fabricar la unidad 51 añade unos 120 € al coste.
! $f(3)$ y $f'(3)$ son cosas distintas. La primera es la **altura** en 3. La segunda, la **inclinación** en 3.
? El beneficio marginal en 80 unidades es −4 €. ¿Conviene producir una más? :: **No**: el beneficio bajaría unos 4 €.

## 1.2 | Las reglas básicas | 3 | PEC de cálculo
Derivar es sacar, de una función, otra que dice **a qué ritmo cambia** en cada punto. No hay que razonarla cada vez: se hace con reglas fijas. Con esta tabla se deriva casi todo.
|Función|Derivada|
|Un número, como 7|0|
|$x^n$|$n·x^{n−1}$|
|$e^x$|$e^x$|
|$ln(x)$|$[1/x]$|
|$√(x)$|$[1/2√(x)]$|
|$k·f$|$k·f'$|
|$f + g$|$f' + g'$|
La regla de las potencias se dice así: **el exponente baja multiplicando y se queda con uno menos**.
### Paso a paso
Si hay varios trozos sumando o restando, se deriva **cada trozo por separado** y se conserva su signo.
> $f(x) = 4x^3 − 5x^2 + 2x − 9$.
> El primero, $4x^3$: baja el 3 y multiplica al 4, que da 12. El exponente se queda en 2. Sale $12x^2$.
> El segundo, $−5x^2$: baja el 2, que da −10, y el exponente se queda en 1. Sale $−10x$.
> El tercero, $2x$: es $2x^1$. Baja el 1 y queda $2x^0$, que es **2**.
> El último, −9, es un número solo: no cambia nunca, así que su derivada es 0.
> Resultado: $f'(x) = 12x^2 − 10x + 2$.
### Con fracciones y raíces
Escríbelas primero como potencias. Lo que está dividiendo sube con el exponente **negativo**: $[3/x^2] = 3x^{−2}$.
Después aplicas la misma regla. Baja el −2 y multiplica al 3, que da −6. Al exponente se le quita uno, y $−2 − 1 = −3$. Queda $−6x^{−3}$, que es lo mismo que $−[6/x^3]$.
! Al quitar uno a un exponente negativo, el número se **aleja** del cero: de −2 se pasa a −3, no a −1.
### Mirando las opciones
**Calcula la derivada en un número** con la calculadora: $[f(1,001) − f(1)/0,001]$. Compara con cada opción en $x = 1$.
> «¿Cuál es la derivada de $x^3 + 2x$?»
> a) $3x^2 + 2$
> b) $3x^2 + 2x$
> c) $x^2 + 2$
> $f(1) = 3$ y $f(1,001) = 3,005003$. La diferencia entre 0,001 es 5,003. En $x = 1$, la **a)** y la **b)** dan 5 y la **c)** da 3: la **c)**, fuera.
> Con $x = 2$: $f(2) = 12$ y $f(2,001) = 12,014006$. Sale 14,006. La **a)** da 14 y la **b)**, 16. Es la **a)**.
! La derivada de $e^x$ no es $x·e^{x−1}$. La regla de las potencias es para la **$x$ en la base**; aquí está en el exponente.
? ¿Derivada de $x^4 − 3x + 10$? :: **$4x^3 − 3$**.

## 1.3 | Producto, cociente y cadena | 3 | PEC de cálculo
La tabla anterior sirve cuando los trozos se **suman**. Cuando dos cosas con $x$ se **multiplican**, se **dividen** o están **una dentro de otra**, hace falta una regla más.
### Producto
$$ (f·g)' = f'·g + f·g'
Se dice así: **la primera derivada por la segunda sin derivar, más la primera sin derivar por la segunda derivada**.
> $h(x) = x^2·e^x$. La primera es $x^2$, con derivada $2x$. La segunda es $e^x$, con derivada $e^x$.
> $h'(x) = 2x·e^x + x^2·e^x$.
### Cociente
$$ ([f/g])' = [f'·g − f·g'/g^2]
Se parece a la del producto, pero con un **menos** en medio y dividido entre lo de abajo al cuadrado. Como hay un menos, el orden importa: empieza siempre por derivar **lo de arriba**.
> $h(x) = [x/x + 3]$. Arriba: $x$, con derivada 1. Abajo: $x + 3$, con derivada 1.
> $h'(x) = [1·(x + 3) − x·1/(x + 3)^2] = [3/(x + 3)^2]$.
### Cadena
= Regla de la cadena: cuando hay una función **dentro** de otra, se deriva la de fuera dejando lo de dentro igual y se **multiplica por la derivada de lo de dentro**.
|Función|Derivada|
|$(u)^n$|$n·u^{n−1}·u'$|
|$e^u$|$e^u·u'$|
|$ln(u)$|$[u'/u]$|
|$√(u)$|$[u'/2√(u)]$|
En la tabla, **$u$ es lo de dentro** y $u'$ es su derivada. Hazlo en tres pasos: señala lo de dentro, derívalo aparte y multiplica.
> $f(x) = e^{4 − x^2}$. Lo de dentro es $4 − x^2$, y su derivada es $−2x$. La exponencial se copia igual y se multiplica: $f'(x) = −2x·e^{4 − x^2}$.
> $g(x) = ln(5 − 2x)$. Lo de dentro es $5 − 2x$, y su derivada es −2. Va arriba, y lo de dentro, abajo: $g'(x) = [−2/5 − 2x]$.
> $h(x) = (3x + 1)^4$. Lo de dentro es $3x + 1$, y su derivada es 3. Baja el 4 y se multiplica por 3: $h'(x) = 4·(3x + 1)^3·3 = 12·(3x + 1)^3$.
### Mirando las opciones
La opción falsa más común es la que **se olvida de multiplicar por lo de dentro**. En $e^{4 − x^2}$ sería contestar $e^{4 − x^2}$, sin el $−2x$. Busca si aparece ese trozo. Si dudas, prueba un número.
! La derivada de un producto **no es** el producto de las derivadas. La de $x·x$ sería 1, y es $2x$.
? ¿Derivada de $ln(x^2 + 1)$? :: **$[2x/x^2 + 1]$**.

## 1.4 | La derivada en un punto | 3 | PEC de cálculo
«¿Cuánto vale $f'(2)$?». Son dos pasos y en este orden: **primero derivar, luego sustituir**.
> $f(x) = −3e^{4 − x^2}$. $f'(x) = 6x·e^{4 − x^2}$. En 2: $6·2·e^0 = 12$.
### Mirando las opciones
Calcula con la calculadora $f(2,001)$ y $f(2)$, resta y divide entre 0,001. Sale casi el número de la respuesta.
### «¿En qué punto la derivada vale −1?»
**Mete cada opción en $f'(x)$** y mira cuál da −1. No hace falta resolver.
! Si sustituyes antes de derivar, tienes un número, y la derivada de un número es 0. Es el error de quien contesta «0» a todo.
? $f(x) = x^3 − x$. ¿$f'(−1)$? :: $3·1 − 1 =$ **2**.

## 1.5 | Derivada con un parámetro k | 3
«¿Para qué $k$ es $f'(1) = 0$?» o «¿para qué $k$ es $f'(1) ≥ 0$?».
1. Deriva tratando la **$k$ como un número cualquiera**.
2. Sustituye la $x$ por el punto.
3. Resuelve la ecuación o la desigualdad en $k$.
> $f(x) = kx^2 + ln(x + 2)$ en $x = −1$. $f'(x) = 2kx + [1/x + 2]$. En −1: $−2k + 1$. Vale 0 si $k = [1/2]$. Es mayor o igual que 0 si $−2k ≥ −1$, es decir, **$k ≤ [1/2]$**.
### Mirando las opciones
Si las opciones son «$k ≤ [1/2]$» y «$k ≥ [1/2]$», prueba con $k = 0$: $f'(−1) = 1$, positivo. El 0 tiene que estar dentro. Es $k ≤ [1/2]$.
! Al dividir entre un número negativo, la desigualdad **se da la vuelta**. En estas preguntas, una de las opciones suele ser la que sale si se te olvida.
? $f'(1) = 6 − 3k$. ¿Para qué $k$ es $f'(1) ≤ 0$? :: $6 ≤ 3k$: **$k ≥ 2$**.

## 1.6 | Derivada implícita | 1
A veces la $y$ no está despejada, como en $x·y = 6$ o $x^2 + y^2 = 25$. Se puede derivar igual, recordando que **la $y$ depende de $x$**: cada vez que derivas una $y$, multiplicas por $y'$.
> $x^2 + y^2 = 25$. Se deriva: $2x + 2y·y' = 0$. Se despeja: $y' = −[x/y]$. En el punto (3, 4), la pendiente es $−[3/4]$.
### Mirando las opciones
Comprueba primero que el punto cumple la ecuación. Luego, mete sus dos coordenadas en cada opción.
? En $x·y = 6$, ¿cuánto vale $y'$ en (2, 3)? :: $y + x·y' = 0$, así que $y' = −[y/x] =$ **$−[3/2]$**.

# 2 | Aproximar una función

## 2.1 | La recta tangente | 3 | PEC de cálculo
= Recta tangente: la recta que **roza** la curva en un punto y lleva allí la misma inclinación.
Para escribirla solo necesitas dos números: la **altura**, $f(a)$, y la **pendiente**, $f'(a)$.
$$ y = f(a) + f'(a)·(x − a)
> $f(x) = x^2 + 1$ en $a = 2$. Altura: $f(2) = 5$. Pendiente: $f'(2) = 4$. Tangente: $y = 5 + 4·(x − 2) = 4x − 3$.
### Mirando las opciones
Dos pruebas rápidas:
1. **Mete $x = a$ en cada opción**: tiene que dar $f(a)$.
2. Mira **el número que multiplica a la $x$**: tiene que ser $f'(a)$.
### Para qué sirve
Para calcular de cabeza valores cercanos. $f(2,1)$ es aproximadamente $5 + 4·0,1 = 5,4$. El valor exacto es 5,41.
! La pendiente es un **número**, $f'(2)$, no la fórmula $f'(x)$. Una opción como $y = 5 + 2x·(x − 2)$ no es una recta.
? $f(1) = 3$ y $f'(1) = −2$. ¿Tangente en 1? :: $y = 3 − 2·(x − 1) =$ **$−2x + 5$**.

## 2.2 | Polinomio de Taylor de grado 2 | 3 | PEC de cálculo
La recta tangente se separa pronto de la curva. Si le añades un término con cuadrado, se dobla como ella y aproxima mejor.
$$ P_2(x) = f(a) + f'(a)·(x − a) + [f''(a)/2]·(x − a)^2
@ m5-taylor
Hacen falta tres números: **altura, pendiente y segunda derivada** en el punto.
> $f(x) = e^{2x}$ en $a = 0$. $f(0) = 1$; $f'(x) = 2e^{2x}$, $f'(0) = 2$; $f''(x) = 4e^{2x}$, $f''(0) = 4$. $P_2(x) = 1 + 2x + [4/2]x^2 = 1 + 2x + 2x^2$.
### Mirando las opciones
Mira los tres números por orden y descarta: el que va **suelto** es $f(a)$, el de **$(x − a)$** es $f'(a)$ y el de **$(x − a)^2$** es la **mitad** de $f''(a)$.
! **No olvides dividir entre 2** la segunda derivada. Es la diferencia entre la opción buena y la trampa.
! Con $a = −1$, el paréntesis es $(x + 1)$.
? $f(0) = 3$, $f'(0) = −1$, $f''(0) = 6$. ¿$P_2(x)$? :: **$3 − x + 3x^2$**.

## 2.3 | Elasticidad | 3 | PEC de cálculo
= Elasticidad: en qué porcentaje cambia el resultado cuando la $x$ sube un **1 %**.
$$ E(x) = x·[f'(x)/f(x)]
> Demanda $Q(p) = 100 − 2p$ en $p = 30$. $Q(30) = 40$ y $Q'(30) = −2$. $E = 30·[−2/40] = −1,5$. Si el precio sube un 1 %, se vende un **1,5 % menos**.
### Interpretarla
El signo dice si van en la misma dirección. El tamaño, sin signo, dice si la respuesta es fuerte:
- Mayor que 1: **elástica**. Reacciona mucho.
- Menor que 1: **inelástica**. Reacciona poco.
- Igual a 1: **unitaria**.
### Mirando las opciones
Una demanda baja al subir el precio, así que su elasticidad es **negativa**: descarta las positivas, salvo que hable de valor absoluto. Luego calcula los tres números: $x$, $f(x)$ y $f'(x)$.
! Los sitios se confunden: **la derivada va arriba y la función, abajo**.
! Fíjate en qué depende de qué. Si te dan $p = 800 − 6x$, la función es el precio y la variable, la cantidad.
? $f(4) = 10$ y $f'(4) = 5$. ¿Elasticidad en 4? :: $4·[5/10] =$ **2**.

## 2.4 | Elasticidad con condiciones | 2 | PEC de cálculo
«¿En qué punto la elasticidad es 1?» o «¿cuánto vale $a$ para que la elasticidad en 2 sea 0?».
Escribe la fórmula, iguala al valor que piden y resuelve.
> $Q(p) = 60 − 3p$. $E = [−3p/60 − 3p]$. Elasticidad unitaria es $|E| = 1$: $3p = 60 − 3p$, $p = 10$.
### Tres atajos
- La elasticidad es **0** cuando la **derivada es 0** (o cuando $x = 0$).
- La de una potencia, $f(x) = k·x^n$, es siempre **$n$**, en cualquier punto.
- En una demanda recta, la elasticidad unitaria está **en la mitad** del precio máximo. En el ejemplo, el precio máximo es 20 y la mitad, 10.
### Mirando las opciones
**Mete cada valor en $E$**. Para «elasticidad 0», basta con mirar en cuál se anula la derivada.
! Si piden elasticidad unitaria en una demanda, la cuenta es con el **valor absoluto**. Con el signo, saldría −1.
? ¿Elasticidad de $f(x) = 5x^3$? :: **3**, en todos los puntos.

# 3 | Integrar

## 3.1 | Primitivas: derivar al revés | 3 | PEC de cálculo
= Primitiva de f: una función, F, que al derivarla da $f$. = Integral indefinida: el conjunto de todas las primitivas. Se escribe $∫ f(x) dx$ y lleva siempre **$+ C$**.
|Función|Primitiva|
|$k$|$kx$|
|$x^n$, con $n ≠ −1$|$[x^{n+1}/n + 1]$|
|$[1/x]$, con $x > 0$|$ln(x)$|
|$e^x$|$e^x$|
|$e^{kx}$|$[1/k]·e^{kx}$|
La regla de las potencias: **se suma uno al exponente y se divide entre el nuevo**.
> $∫ (6x^2 − 4x + 5) dx = 2x^3 − 2x^2 + 5x + C$
> $∫ [8/x^3] dx = ∫ 8x^{−3} dx = [8x^{−2}/−2] = −[4/x^2] + C$
### Mirando las opciones
**Deriva cada opción.** La que devuelva la función del enunciado es la buena. Es más fácil derivar que integrar, y además no necesitas recordar ninguna fórmula nueva.
! Con exponentes negativos, sumar uno **acerca a 0**: de −3 se pasa a −2, no a −4.
! $∫ [1/x] dx$ no sigue la regla, porque habría que dividir entre 0. Es **$ln|x|$**.
? ¿Primitiva de $3x^2 − 1$? :: **$x^3 − x + C$**. Compruébalo derivando.

## 3.2 | La integral definida | 3 | PEC de cálculo
La integral entre dos números, $∫_a^b f(x) dx$, es un **número**: el área entre la curva y el eje, contando como negativa la que queda por debajo.
= Regla de Barrow: calcula una primitiva, mete el número de **arriba**, mete el de **abajo** y **resta**.
$$ ∫_a^b f(x) dx = F(b) − F(a)
> $∫_1^3 (2x + 1) dx$. Primitiva: $x^2 + x$. En 3: $12$. En 1: $2$. Resultado: $12 − 2 = 10$.
### Mirando las opciones
Haz una estimación. Entre 1 y 3, la función va de 3 a 7: altura media, 5. Base, 2. Área, **unos 10**. Descarta lo que se aleje mucho.
! Al restar $F(a)$, usa paréntesis. Si $F(a)$ es negativo, **se suma**.
! La $C$ no hace falta: se iría al restar.
? $F(4) = 9$ y $F(1) = −2$. ¿Cuánto vale la integral de 1 a 4? :: $9 − (−2) =$ **11**.

## 3.3 | Áreas | 3 | PEC de cálculo
«Calcula el área entre la gráfica y el eje horizontal».
1. Busca **dónde corta** la función al eje: $f(x) = 0$. Esos son los límites, si no te dan otros.
2. Calcula la integral entre cada par de cortes seguidos.
3. **Pon en positivo** lo que salga negativo y suma.
@ m5-area
> $f(x) = 4 − x^2$. Cortes: −2 y 2. $∫_{−2}^2 (4 − x^2) dx = [8 − [8/3]] − [−8 + [8/3]] = 16 − [16/3] = [32/3]$, unos 10,67.
### Atajo para parábolas
Entre sus dos cortes $r$ y $s$, el área que encierra $ax^2 + bx + c$ es:
$$ [|a|·(s − r)^3/6]
En el ejemplo, $[1·4^3/6] = [64/6] = [32/3]$. Sirve para casi todos los ejercicios de áreas del cuaderno.
### Mirando las opciones
Un área **nunca es negativa**. Y siempre es menor que el rectángulo que la contiene: aquí, 4 de ancho por 4 de alto, 16. En una parábola es exactamente **dos tercios** de ese rectángulo.
! Si la función cambia de signo dentro del intervalo, una sola integral **resta** un trozo del otro. Hay que partirla.
? Una integral entre los cortes da −9. ¿Cuál es el área? :: **9**.

## 3.4 | De marginal a total | 2
Integrar es sumar muchos cambios pequeños. Si conoces lo que cuesta cada unidad más (el coste **marginal**), al integrar obtienes el coste **total**.
> Coste marginal $C'(x) = 6x + 10$ y coste fijo 200 €. $C(x) = 3x^2 + 10x + C$. Como $C(0) = 200$, la constante es 200: $C(x) = 3x^2 + 10x + 200$.
La constante $C$ se decide con el dato que te den: el coste fijo en los costes y, en los ingresos, **0**, porque sin vender no se ingresa nada.
### Mirando las opciones
**Deriva la opción** y mira si sale el marginal. Luego mete $x = 0$ y mira si sale el coste fijo.
! La integral definida del coste marginal entre 10 y 20 es lo que cuesta **pasar de 10 a 20** unidades. No incluye el coste fijo.
? El ingreso marginal es $80 − 4x$. ¿Ingreso total? :: **$80x − 2x^2$**, sin constante.
`;
