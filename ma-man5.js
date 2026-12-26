// Resumen 5 de Fundamentos de matemáticas: derivadas e integrales (módulos 5 y 6 de la asignatura).
MAN[35]=String.raw`# 1 | Derivar

## 1.1 | Qué te dice una derivada | 3
= Derivada, f′(x): lo deprisa que cambia la función en cada punto. En el dibujo, es la **pendiente de la recta tangente**.
@ m5-derivada
- Derivada **positiva**: la función sube.
- Derivada **negativa**: baja.
- Derivada **0**: está plana un instante. Ahí puede haber un máximo o un mínimo.
En economía se llama **marginal**. Si el coste marginal en 100 unidades es 7 €, producir una unidad más cuesta **unos 7 €**.
> El coste de fabricar $x$ unidades es $C(x) = x^2 + 20x + 300$. Su derivada es $C'(x) = 2x + 20$; cómo se saca lo verás en el apartado siguiente.
> En $x = 50$: $C'(50) = 100 + 20 = 120$. Fabricar la unidad 51 añade unos 120 € al coste.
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
La opción falsa más común es la que **se olvida de multiplicar por lo de dentro**. Busca si aparece ese trozo. Si dudas, usa la calculadora como en el apartado 4.3 del resumen 1.
> «¿Cuál es la derivada de $f(x) = e^{4 − x^2}$?»
> a) $e^{4 − x^2}$
> b) $−2x·e^{−2x}$
> c) $−2x·e^{4 − x^2}$
> Lo de dentro es $4 − x^2$ y su derivada, $−2x$. En la a) no aparece: fuera.
> La exponencial se copia igual, con lo de dentro sin tocar. La b) lo ha cambiado: fuera. Es la **c)**.
> Con la calculadora, en $x = 1$: $f(1) = 20,0855$ y $f(1,001) = 20,0454$. Restas y divides entre 0,001: unos −40. Las opciones dan 20,1, −0,3 y −40,2. También sale la c).
! La derivada de un producto **no es** el producto de las derivadas. La de $x·x$ sería 1, y es $2x$.
? ¿Derivada de $ln(x^2 + 1)$? :: **$[2x/x^2 + 1]$**.

## 1.4 | La derivada en un punto | 3 | PEC de cálculo
«¿Cuánto vale $f'(2)$?». Te piden **un número**: lo deprisa que cambia la función justo en 2.
### Mirando las opciones
Calcula con la calculadora $f(2)$ y $f(2,001)$, resta y divide entre 0,001. Sale casi el número de la respuesta.
> «Si $f(x) = −3e^{4 − x^2}$, ¿cuánto vale $f'(2)$?»
> a) −3
> b) 0
> c) 12
> En 2: $f(2) = −3·e^0 = −3$. En 2,001: $f(2,001) = −2,98802$.
> Restas, el de después menos el de antes: $−2,98802 − (−3) = 0,01198$.
> Divides entre 0,001: 11,98. Es la **c)**. La a) es $f(2)$, la altura.
### Haciendo la cuenta
Son dos pasos y en este orden: **primero derivar, luego sustituir**.
> Lo de dentro es $4 − x^2$, con derivada $−2x$. Entonces $f'(x) = −3·(−2x)·e^{4 − x^2} = 6x·e^{4 − x^2}$.
> Sustituyes el 2: $6·2·e^0 = 12·1 = 12$.
### «¿En qué punto la derivada vale −1?»
Ahora las opciones son valores de $x$. Derivas, **metes cada opción en $f'(x)$** y miras cuál da −1.
> $f(x) = x^2 − 5x$, con derivada $f'(x) = 2x − 5$. ¿Dónde vale −1?
> a) En 1
> b) En 2
> c) En 3
> Metes cada valor en $f'(x)$.
> a) $2·1 − 5 = −3$: no.
> b) $2·2 − 5 = −1$: sí.
> c) $2·3 − 5 = 1$: no.
> Es la **b)**.
! Si sustituyes antes de derivar, tienes un número, y la derivada de un número es 0. Es el error de quien contesta «0» a todo.
? $f(x) = x^3 − x$. ¿$f'(−1)$? :: $3·1 − 1 =$ **2**.

## 1.5 | Derivada con un parámetro k | 3
«¿Para qué $k$ es $f'(1) = 0$?» o «¿para qué $k$ es $f'(1) ≥ 0$?». La $k$ es un número fijo que no conoces.
### Haciendo la cuenta
1. Deriva tratando la **$k$ como un número cualquiera**.
2. Sustituye la $x$ por el punto.
3. Resuelve la ecuación o la desigualdad en $k$.
> $f(x) = kx^2 + ln(x + 2)$ en $x = −1$.
> Derivas: $f'(x) = 2kx + [1/x + 2]$. La $k$ se queda multiplicando, como si fuera un 7.
> Sustituyes −1: $2k·(−1) + [1/−1 + 2] = −2k + 1$.
> ¿Cuándo vale 0? $−2k + 1 = 0$, así que $k = [1/2]$.
> ¿Cuándo es mayor o igual que 0? $−2k ≥ −1$. Divides entre −2 y la desigualdad se gira: **$k ≤ [1/2]$**.
### Mirando las opciones
Cuando ya tienes $f'$ en el punto, prueba un valor fácil de $k$, como 0, y mira en qué opciones está.
> «¿Para qué $k$ es $−2k + 1 ≥ 0$?»
> a) $k ≥ [1/2]$
> b) $k = [1/2]$
> c) $k ≤ [1/2]$
> Con $k = 0$ sale 1, que es positivo: cumple. El 0 tiene que estar en la respuesta. Solo está en la **c)**.
! Al dividir entre un número negativo, la desigualdad **se da la vuelta**. En estas preguntas, una de las opciones suele ser la que sale si se te olvida.
? $f'(1) = 6 − 3k$. ¿Para qué $k$ es $f'(1) ≤ 0$? :: $6 ≤ 3k$: **$k ≥ 2$**.

## 1.6 | Derivada implícita | 1
A veces la $y$ no está despejada, como en $x·y = 6$ o $x^2 + y^2 = 25$. Se puede derivar igual, recordando que **la $y$ depende de $x$**: cada vez que derivas una $y$, multiplicas por $y'$.
### Mirando las opciones
Si puedes despejar la $y$, tienes una función normal y sirve la calculadora.
> «¿Cuánto vale $y'$ en el punto (3, 4) de $x^2 + y^2 = 25$?»
> a) $−[3/4]$
> b) $−[4/3]$
> c) $[3/4]$
> Despejas: $y = √(25 − x^2)$. En 3 vale 4. En 3,001 vale 3,99925.
> Restas y divides: $[−0,00075/0,001] = −0,75$. Es la **a)**.
### Haciendo la cuenta
> Derivas cada trozo: $2x + 2y·y' = 0$. El 25 es un número y desaparece.
> Despejas: $2y·y' = −2x$, así que $y' = −[x/y]$. En (3, 4), $−[3/4]$.
? En $x·y = 6$, ¿cuánto vale $y'$ en (2, 3)? :: $y + x·y' = 0$, así que $y' = −[y/x] =$ **$−[3/2]$**.

# 2 | Aproximar una función

## 2.1 | La recta tangente | 3 | PEC de cálculo
= Recta tangente: la recta que **roza** la curva en un punto y lleva allí la misma inclinación.
Para escribirla solo necesitas dos números: la **altura**, $f(a)$, y la **pendiente**, $f'(a)$.
$$ y = f(a) + f'(a)·(x − a)
### Mirando las opciones
Dos pruebas rápidas:
1. **Mete $x = a$ en cada opción**: tiene que dar $f(a)$.
2. Mira **el número que multiplica a la $x$**: tiene que ser $f'(a)$.
> «¿Cuál es la recta tangente a $f(x) = x^2 + 1$ en $x = 2$?»
> a) $y = 2x + 1$
> b) $y = 4x + 5$
> c) $y = 4x − 3$
> La altura es $f(2) = 5$. Con $x = 2$, las opciones dan 5, 13 y 5: la **b)**, fuera.
> La pendiente es $f'(2)$. Como $f'(x) = 2x$, vale 4. La a) tiene un 2 delante de la $x$: fuera. Es la **c)**.
### Haciendo la cuenta
> Altura 5 y pendiente 4: $y = 5 + 4·(x − 2)$. Quitas el paréntesis: $y = 5 + 4x − 8 = 4x − 3$.
### Para qué sirve
Para calcular de cabeza valores cercanos. $f(2,1)$ es aproximadamente $5 + 4·0,1 = 5,4$. El valor exacto es 5,41.
! La pendiente es un **número**, $f'(2)$, no la fórmula $f'(x)$. Una opción como $y = 5 + 2x·(x − 2)$ no es una recta.
? $f(1) = 3$ y $f'(1) = −2$. ¿Tangente en 1? :: $y = 3 − 2·(x − 1) =$ **$−2x + 5$**.

## 2.2 | Polinomio de Taylor de grado 2 | 3 | PEC de cálculo
La recta tangente se separa pronto de la curva. Si le añades un término con cuadrado, se dobla como ella y aproxima mejor.
$$ P_2(x) = f(a) + f'(a)·(x − a) + [f''(a)/2]·(x − a)^2
@ m5-taylor
Hacen falta tres números: **altura, pendiente y segunda derivada** en el punto.
= Segunda derivada, f″(x): la que sale al derivar otra vez la derivada.
### Mirando las opciones
Mira los tres números por orden y descarta: el que va **suelto** es $f(a)$, el de **$(x − a)$** es $f'(a)$ y el de **$(x − a)^2$** es la **mitad** de $f''(a)$.
> «¿Cuál es el polinomio de Taylor de grado 2 de $f(x) = e^{2x}$ en 0?»
> a) $1 + 2x + 4x^2$
> b) $2 + 2x + 2x^2$
> c) $1 + 2x + 2x^2$
> El suelto es $f(0) = e^0 = 1$: la **b)**, fuera.
> El de $x$ es $f'(0)$. Como $f'(x) = 2e^{2x}$, vale 2. Lo cumplen las dos que quedan.
> El de $x^2$ es la mitad de $f''(0)$. Como $f''(x) = 4e^{2x}$, vale 4, y su mitad es 2. Es la **c)**.
Si no te sale la segunda derivada, compara valores. Con $x = 0,1$, $e^{0,2} = 1,2214$. La a) da 1,24 y la c), 1,22: gana la que más se acerca.
! **No olvides dividir entre 2** la segunda derivada. Es la diferencia entre la opción buena y la trampa.
! Con $a = −1$, el paréntesis es $(x + 1)$.
? $f(0) = 3$, $f'(0) = −1$, $f''(0) = 6$. ¿$P_2(x)$? :: **$3 − x + 3x^2$**.

## 2.3 | Elasticidad | 3 | PEC de cálculo
= Elasticidad: en qué porcentaje cambia el resultado cuando la $x$ sube un **1 %**.
$$ E(x) = x·[f'(x)/f(x)]
### Mirando las opciones
Una demanda baja al subir el precio, así que su elasticidad es **negativa**: descarta las positivas, salvo que hable de valor absoluto. Luego calcula los tres números: $x$, $f(x)$ y $f'(x)$.
> «Si la demanda es $Q(p) = 100 − 2p$, ¿qué elasticidad hay en $p = 30$?»
> a) 1,5
> b) −1,5
> c) −0,67
> Es una demanda: la **a)**, positiva, fuera.
> El precio es 30. La cantidad es $Q(30) = 100 − 60 = 40$. La derivada es −2.
> $E = 30·[−2/40] = −1,5$. Es la **b)**. La c) ha puesto la derivada abajo.
> Quiere decir que, si el precio sube un 1 %, se vende un **1,5 % menos**.
### Interpretarla
El signo dice si van en la misma dirección. El tamaño, sin signo, dice si la respuesta es fuerte:
- Mayor que 1: **elástica**. Reacciona mucho.
- Menor que 1: **inelástica**. Reacciona poco.
- Igual a 1: **unitaria**.
! Los sitios se confunden: **la derivada va arriba y la función, abajo**.
! Fíjate en qué depende de qué. Si te dan $p = 800 − 6x$, la función es el precio y la variable, la cantidad.
? $f(4) = 10$ y $f'(4) = 5$. ¿Elasticidad en 4? :: $4·[5/10] =$ **2**.

## 2.4 | Elasticidad con condiciones | 2 | PEC de cálculo
«¿En qué punto la elasticidad es 1?» o «¿cuánto vale $a$ para que la elasticidad en 2 sea 0?».
### Mirando las opciones
**Mete cada valor en la fórmula de la elasticidad.** Para «elasticidad 0», basta con mirar en cuál se anula la derivada.
> «La demanda es $Q(p) = 60 − 3p$. ¿Con qué precio la elasticidad es unitaria?»
> a) 10
> b) 15
> c) 5
> La derivada es −3, así que $E = [−3p/60 − 3p]$. Unitaria quiere decir que, sin el signo, vale 1.
> a) $[−30/30] = −1$: sí.
> b) $[−45/15] = −3$: no.
> c) $[−15/45] = −0,33$: no.
> Es la **a)**.
### Haciendo la cuenta
Escribe la fórmula, iguala al valor que piden y resuelve.
> Sin el signo, lo de arriba tiene que ser igual a lo de abajo: $3p = 60 − 3p$. Entonces $6p = 60$ y $p = 10$.
### Tres atajos
- La elasticidad es **0** cuando la **derivada es 0** (o cuando $x = 0$).
- La de una potencia, $f(x) = k·x^n$, es siempre **$n$**, en cualquier punto.
- En una demanda recta, la elasticidad unitaria está **en la mitad** del precio máximo. En el ejemplo, el precio máximo es 20 y la mitad, 10.
! Si piden elasticidad unitaria en una demanda, la cuenta es con el **valor absoluto**. Con el signo, saldría −1.
? ¿Elasticidad de $f(x) = 5x^3$? :: **3**, en todos los puntos.

# 3 | Integrar

## 3.1 | Primitivas: derivar al revés | 3 | PEC de cálculo
= Primitiva de f: una función, F, que al derivarla da $f$.
= Integral indefinida: el conjunto de todas las primitivas. Se escribe $∫ f(x) dx$ y lleva siempre **$+ C$**.
|Función|Primitiva|
|$k$|$kx$|
|$x^n$, con $n ≠ −1$|$[x^{n+1}/n + 1]$|
|$[1/x]$, con $x > 0$|$ln(x)$|
|$e^x$|$e^x$|
|$e^{kx}$|$[1/k]·e^{kx}$|
La regla de las potencias: **se suma uno al exponente y se divide entre el nuevo**. Es lo contrario de derivar.
### Mirando las opciones
**Deriva cada opción.** La que devuelva la función del enunciado es la buena. Es más fácil derivar que integrar, y además no necesitas recordar ninguna fórmula nueva.
> «¿Cuál es una primitiva de $6x^2 − 4x + 5$?»
> a) $12x − 4$
> b) $6x^3 − 4x^2 + 5x$
> c) $2x^3 − 2x^2 + 5x$
> Derivas las tres.
> a) Su derivada es 12: no. Esa opción es la derivada, no la primitiva.
> b) Su derivada es $18x^2 − 8x + 5$: no.
> c) Su derivada es $6x^2 − 4x + 5$: sí.
> Es la **c)**.
### Haciendo la cuenta
> $∫ (6x^2 − 4x + 5) dx$. Va trozo a trozo, como al derivar.
> $6x^2$: el exponente sube a 3 y divides entre 3. Como $[6/3] = 2$, sale $2x^3$.
> $−4x$: el exponente sube a 2 y divides entre 2. Sale $−2x^2$.
> $5$: un número solo se queda con una $x$. Sale $5x$.
> Resultado: $2x^3 − 2x^2 + 5x + C$.
Si la $x$ está dividiendo, primero la subes con el exponente negativo.
> $[8/x^3] = 8x^{−3}$. El exponente pasa de −3 a −2 y divides entre −2: $[8x^{−2}/−2] = −4x^{−2}$. Sale $−[4/x^2] + C$.
! Con exponentes negativos, sumar uno **acerca a 0**: de −3 se pasa a −2, no a −4.
! $∫ [1/x] dx$ no sigue la regla, porque habría que dividir entre 0. Es **$ln|x|$**.
? ¿Primitiva de $3x^2 − 1$? :: **$x^3 − x + C$**. Compruébalo derivando.

## 3.2 | La integral definida | 3 | PEC de cálculo
La integral entre dos números, $∫_a^b f(x) dx$, es un **número**: el área entre la curva y el eje, contando como negativa la que queda por debajo.
### Mirando las opciones
Haz una estimación. Mira cuánto vale la función en los dos extremos: el área está entre la del rectángulo bajo y la del alto, si la función siempre sube o siempre baja.
> «¿Cuánto vale $∫_1^3 (2x + 1) dx$?»
> a) 4
> b) 10
> c) 14
> En 1 la función vale 3 y en 3 vale 7, siempre subiendo. De 1 a 3 hay 2 de ancho.
> El rectángulo bajo mide $2·3 = 6$ y el alto, $2·7 = 14$. El área está en medio: ni 4 ni 14. Es la **b)**.
### Haciendo la cuenta
= Regla de Barrow: calcula una primitiva, mete el número de **arriba**, mete el de **abajo** y **resta**.
$$ ∫_a^b f(x) dx = F(b) − F(a)
> Una primitiva de $2x + 1$ es $F(x) = x^2 + x$.
> Arriba: $F(3) = 9 + 3 = 12$. Abajo: $F(1) = 1 + 1 = 2$. Restas: $12 − 2 = 10$.
! Al restar $F(a)$, usa paréntesis. Si $F(a)$ es negativo, **se suma**.
! La $C$ no hace falta: se iría al restar.
? $F(4) = 9$ y $F(1) = −2$. ¿Cuánto vale la integral de 1 a 4? :: $9 − (−2) =$ **11**.

## 3.3 | Áreas | 3 | PEC de cálculo
«Calcula el área entre la gráfica y el eje horizontal».
1. Busca **dónde corta** la función al eje: $f(x) = 0$. Esos son los límites, si no te dan otros.
2. Calcula la integral entre cada par de cortes seguidos.
3. **Pon en positivo** lo que salga negativo y suma.
@ m5-area
### Mirando las opciones
Un área **nunca es negativa**. Y siempre es menor que el rectángulo que la contiene. En una parábola es exactamente **dos tercios** de ese rectángulo.
> «¿Qué área hay entre $f(x) = 4 − x^2$ y el eje horizontal?»
> a) $−[32/3]$
> b) $[32/3]$
> c) 16
> La curva corta el eje en −2 y 2, y su punto más alto está a altura 4. El rectángulo mide $4·4 = 16$.
> a) Es negativa: fuera.
> b) Dos tercios de 16 son $[32/3]$, unos 10,67: sí.
> c) Ocuparía el rectángulo entero: fuera.
> Es la **b)**.
### Haciendo la cuenta
> Cortes: $4 − x^2 = 0$, así que $x = −2$ y $x = 2$.
> Una primitiva es $F(x) = 4x − [x^3/3]$.
> En 2: $8 − [8/3] = [16/3]$. En −2: $−8 + [8/3] = −[16/3]$.
> Restas: $[16/3] − (−[16/3]) = [32/3]$.
### Atajo para parábolas
Entre sus dos cortes $r$ y $s$, el área que encierra $ax^2 + bx + c$ es:
$$ [|a|·(s − r)^3/6]
En el ejemplo, $[1·4^3/6] = [64/6] = [32/3]$. Sirve para casi todos los ejercicios de áreas del cuaderno.
! Si la función cambia de signo dentro del intervalo, una sola integral **resta** un trozo del otro. Hay que partirla.
? Una integral entre los cortes da −9. ¿Cuál es el área? :: **9**.

## 3.4 | De marginal a total | 2
Integrar es sumar muchos cambios pequeños. Si conoces lo que cuesta cada unidad más (el coste **marginal**), al integrar obtienes el coste **total**.
### Mirando las opciones
**Deriva la opción** y mira si sale el marginal. Luego mete $x = 0$ y mira si sale el coste fijo.
> «El coste marginal es $C'(x) = 6x + 10$ y el coste fijo, 200 €. ¿Cuál es el coste total?»
> a) $3x^2 + 10x$
> b) $6x^2 + 10x + 200$
> c) $3x^2 + 10x + 200$
> Las derivadas son $6x + 10$, $12x + 10$ y $6x + 10$: la **b)**, fuera.
> Con $x = 0$ tiene que dar 200. La a) da 0: fuera. Es la **c)**.
### Haciendo la cuenta
> Integras el marginal: $C(x) = 3x^2 + 10x + C$.
> Producir 0 cuesta 200, el coste fijo. Así que la constante es 200: $C(x) = 3x^2 + 10x + 200$.
La constante $C$ se decide con el dato que te den: el coste fijo en los costes y, en los ingresos, **0**, porque sin vender no se ingresa nada.
! La integral definida del coste marginal entre 10 y 20 es lo que cuesta **pasar de 10 a 20** unidades. No incluye el coste fijo.
? El ingreso marginal es $80 − 4x$. ¿Ingreso total? :: **$80x − 2x^2$**, sin constante.
`;
