// Explicaciones completas del resumen 4 de Fundamentos de matemáticas (funciones, límites y continuidad).
FON[34]=String.raw`
## 0
### Qué dibujos son funciones
Traza una línea vertical por cualquier punto. Si corta el dibujo dos veces, no es una función: a una misma $x$ le corresponderían dos resultados. Una circunferencia no lo es.
### Imagen de una función
= Recorrido o imagen: todos los valores que puede **dar** la función. El de $x^2$ son los números mayores o iguales que 0.
### Función par e impar
Si $f(−x) = f(x)$, el dibujo es simétrico respecto al eje vertical, como $x^2$. Si $f(−x) = −f(x)$, es simétrico respecto al origen, como $x^3$. Un polinomio que solo tiene exponentes pares es par: $x^4 − 8x^2 + 3$. Eso ahorra trabajo: si hay un mínimo en 2, también lo hay en −2.
### Mover un dibujo
$f(x) + 3$ lo sube 3. $f(x − 3)$ lo mueve 3 a la **derecha**, al revés de lo que parece. $−f(x)$ lo pone boca abajo.

## 1
### Dos condiciones a la vez
$f(x) = ln(x − 1) + √(6 − 2x)$. El logaritmo pide $x > 1$ y la raíz, $6 − 2x ≥ 0$, es decir, $x ≤ 3$. Las dos a la vez: $(1, 3]$.
### Raíz de una expresión de segundo grado
$√(x^2 − 9)$. Hace falta $x^2 − 9 ≥ 0$. La parábola es una U que corta en −3 y 3: es positiva por fuera. Dominio: $(−∞, −3] ∪ [3, +∞)$. Aquí la tabla de signos es imprescindible.
Ojo: de $x^2 ≥ 9$ no se deduce solo $x ≥ 3$. También valen los números menores que −3.
### Raíz en el denominador
$[1/√(x − 2)]$ junta dos prohibiciones: no puede ser negativo ni 0. Queda $x > 2$, sin el borde.
### Raíces cúbicas
Las raíces de índice impar sí admiten negativos: la raíz cúbica de −8 es −2. La prohibición es solo para índices pares.
### Denominador que nunca se anula
$[1/x^2 + 4]$ tiene dominio ℝ, porque $x^2 + 4$ es al menos 4.

## 2
### Ejemplo completo
$f(x) = √(x − 2)$, $g(x) = [1/x − 5]$.
- $[f/g]$: de $f$, $x ≥ 2$. De $g$, $x ≠ 5$. Además $g(x) ≠ 0$, que se cumple siempre. Dominio: $[2, 5) ∪ (5, +∞)$. Aunque al simplificar quede $√(x − 2)·(x − 5)$, que en 5 vale 0, la cuenta original en 5 pasa por una división entre 0.
- $f(g(x)) = √([1/x − 5] − 2)$: hace falta $[1/x − 5] ≥ 2$. Como el lado izquierdo tiene que ser positivo, $x > 5$; entonces $1 ≥ 2·(x − 5)$ y $x ≤ 5,5$. Dominio: $(5, 5,5]$.
### El dominio no se ve en la fórmula final
$f(x) = x^2 − 3$ y $g(x) = √(x − 1)$. $f(g(x)) = (√(x − 1))^2 − 3 = x − 4$. Parece que vale para todo, pero para calcular $g$ hace falta $x ≥ 1$. El dominio es $[1, +∞)$. Es la trampa más frecuente en los ejercicios de preparación.

## 3
### El orden, otra vez
En $f ∘ g$ la que está más cerca de la $x$ actúa primero. Piensa en vestirse: calcetín y luego zapato no es lo mismo que al revés.
### Componer dos veces
$f(f(x))$ con $f(x) = 2x + 1$: $2·(2x + 1) + 1 = 4x + 3$.
### Descomponer
$√(x^2 + 1)$ es una composición: primero $x^2 + 1$ y después la raíz. Reconocer qué está «dentro» y qué está «fuera» es lo que hace falta para la regla de la cadena en derivadas.
### Con cuadrados
$f(x) = x^2 − 4x + 4$ y $g(x) = x^2 + 1$. En vez de desarrollar, mira que $f(x) = (x − 2)^2$. Entonces $f(g(x)) = (x^2 − 1)^2$. Los ejercicios suelen preparar este atajo.

## 4
### Dibujo
La inversa es el dibujo reflejado en la recta $y = x$. El punto (2, 7) pasa a ser (7, 2). Por eso dominio y recorrido **se intercambian**: el dominio de la inversa son los valores que daba la función original.
### Ejemplo con dominio
$g(x) = [2x − 1/x + 3]$. Despejando: $y·x + 3y = 2x − 1$; $x·(y − 2) = −1 − 3y$; $g^{−1}(x) = [3x + 1/2 − x]$. No existe en $x = 2$. Ese 2 es el valor que la función original nunca alcanza, y coincide con su límite en infinito.
### Inversas conocidas
Sumar 5 y restar 5; multiplicar por 3 y dividir entre 3; $e^x$ y $ln(x)$; el cuadrado y la raíz, si $x ≥ 0$.
### En economía
Si $Q = 60 − 2p$ da la cantidad según el precio, su inversa $p = 30 − [Q/2]$ da el precio según la cantidad. Es la demanda inversa.
### La trampa del exponente
Con números, $5^{−1} = [1/5]$. Con funciones, el −1 significa «inversa». Si se quiere decir uno partido por la función, se escribe $[1/f(x)]$.

## 5
### Escrita con todo a un lado
$ax + by = c$. La pendiente es $−[a/b]$. Dos rectas escritas así son paralelas si $[a/a'] = [b/b']$ y perpendiculares si $a·a' + b·b' = 0$.
### Con parámetros
$r_1: ax + y = 5$ y $r_2: 2x − y = 1$ perpendiculares: $2a − 1 = 0$, $a = [1/2]$. Paralelas: $[a/2] = [1/−1]$, $a = −2$.
Si además te dicen que $r_1$ pasa por (1, 3) y el otro parámetro está a la derecha, mete el punto en la ecuación para sacar el segundo.
### Horizontales y verticales
$y = 4$ es horizontal, pendiente 0. $x = 4$ es vertical y **no tiene pendiente**. Son perpendiculares entre sí, aunque la regla del −1 no se pueda aplicar.
### Qué significa en la empresa
En $C(x) = 200 + 15x$, la pendiente 15 es lo que cuesta cada unidad más. La ordenada, 200, es el coste fijo.
### Interpolar
Si con 100 unidades el coste es 700 y con 200 es 1.100, suponiendo una recta entre los dos puntos, con 150 será 900, el punto medio.

## 6
### Por qué el vértice está en −b/2a
Las dos soluciones de la ecuación son $−[b/2a]$ más y menos la misma cantidad. El punto medio es $−[b/2a]$. Con derivadas sale igual: $2ax + b = 0$.
### Con el vértice y otra recta
¿Qué recta es perpendicular a $y = 3x − 1$ y pasa por el vértice de $y = x^2 − 4x + 7$? Vértice: $x = 2$, $y = 4 − 8 + 7 = 3$. Pendiente: $−[1/3]$. Recta: $y = 3 − [1/3]·(x − 2)$.
### Cortes con una recta
$x^2 − 2 = x + 4$ se convierte en $x^2 − x − 6 = 0$: $x = 3$ y $x = −2$. Los puntos son (3, 7) y (−2, 2). La $y$ se saca de la recta, que es más fácil.
### Signo de la parábola
Si es una U con cortes, es negativa **entre** ellos y positiva fuera. Si es una ∩, al revés. Sirve para resolver desigualdades sin tabla.

## 7
### Cambio de letra
$4^x − 5·2^x + 4 = 0$. Como $4^x = (2^x)^2$, llama $t$ a $2^x$: $t^2 − 5t + 4 = 0$, con $t = 1$ y $t = 4$. Entonces $x = 0$ y $x = 2$.
Si $t$ saliera negativo, se descarta: una exponencial **nunca** es negativa.
### Cuando no hay base común
$3^x = 20$. Aplica logaritmos: $x·ln(3) = ln(20)$, $x = [ln(20)/ln(3)] ≈ 2,727$.
### Con e y un cuadrado
$e^{x^2}·e^{−3x} = e^{−2}$. Suma exponentes: $x^2 − 3x = −2$, es decir, $x^2 − 3x + 2 = 0$. Salen 1 y 2.
### Crecimiento
$P(t) = P_0·e^{kt}$ describe poblaciones y capitales que crecen a un ritmo proporcional a su tamaño. Si $k$ es negativo, decrecen: así se eliminan los contaminantes o se deprecia un bien.

## 8
### De dónde sale la solución falsa
Al juntar $ln(x) + ln(x − 2)$ en $ln(x·(x − 2))$ se amplía el dominio: el producto de dos negativos es positivo, pero sus logaritmos por separado no existen. Por eso siempre hay que volver a la ecuación original a comprobar.
### Con un número delante
$2·ln(3) = ln(3^2) = ln(9)$. Con un número suelto: $1 = ln(e)$. Así todo queda dentro de un logaritmo.
### Ejemplo
$ln(x) + ln(x + 5) = 2·ln(6)$: $x^2 + 5x = 36$, con soluciones 4 y −9. Vale solo $x = 4$.
### Con cuadrados
$ln(x^2) = 2·ln(5)$: $x^2 = 25$. Aquí valen **las dos**, 5 y −5, porque lo que hay dentro del logaritmo es $x^2$, que es positivo en ambos casos. No descartes un número por ser negativo: descártalo si deja algo negativo **dentro del logaritmo**.
### Otras bases
$log_2(8) = 3$ porque $2^3 = 8$. Para calcular con la calculadora, $log_2(8) = [ln(8)/ln(2)]$.

## 9
### Demanda directa e inversa
Demanda directa: $Q = 100 − 4p$. Inversa: $p = 25 − [Q/4]$. Para el ingreso en función de la cantidad necesitas la **inversa**, porque hay que escribir el precio con la $x$.
### Ingreso, coste y beneficio en un dibujo
El beneficio es la distancia vertical entre la curva de ingresos y la de costes. Donde se cruzan, es 0: son los umbrales de rentabilidad.
### Beneficio medio
$[B(x)/x]$. Es lo que se gana de media por unidad.
### Unidades
Lee si $x$ está en unidades, en miles o en cientos. Con $x$ en miles, $x = 1,5$ son 1.500 unidades. Con frecuencia una opción falsa da 1,5 unidades.

## 10
### Por qué solo manda el mayor grado
Con $x = 1.000$, $6x^2$ vale seis millones y $x$ vale mil. Mil respecto a seis millones no se nota. Con números más grandes, todavía menos.
### Signo cuando x va a −∞
Un exponente par quita el signo; uno impar lo conserva. $[3x^3/x^2] = 3x$, que se va a $−∞$. $[−2x^4/x^2] = −2x^2$, también a $−∞$.
### Exponencial contra potencia
$e^x$ crece más que cualquier potencia de $x$, y las potencias más que $ln(x)$. Por eso $[x^{10}/e^x]$ tiende a 0 y $[ln(x)/x]$, también.
### Comprobar con cuidado
Con $x = 1.000$ sale 3,0015 o 2,9985, no 3 exacto. Es lo normal: el límite es el número al que se acerca.
### Para qué se usa
El límite de un coste medio cuando $x$ crece dice cuánto cuesta cada unidad cuando el coste fijo ya se ha repartido entre muchísimas.

## 11
### Qué significa 0/0
Que arriba y abajo hay un factor común que vale 0 en ese punto. Al tacharlo, se ve a qué se acercaba la función. En el punto exacto la función no existe, pero el límite no mira el punto: mira **alrededor**.
### Factorizar con grado 3
$lim_{x→1} [x^3 − 4x^2 + 3x/x^2 − 1]$. Arriba: $x·(x − 1)·(x − 3)$. Abajo: $(x − 1)·(x + 1)$. Queda $[x·(x − 3)/x + 1]$ en 1: $[−2/2] = −1$.
Con L'Hôpital: $[3x^2 − 8x + 3/2x]$ en 1: $[−2/2] = −1$. Lo mismo y más corto.
### L'Hôpital, con cuidado
- Se deriva arriba y abajo **por separado**. No es la derivada de un cociente.
- Solo vale con $[0/0]$ o $[∞/∞]$.
- Si vuelve a salir $[0/0]$, se repite.
### Número partido por 0
$lim_{x→2} [1/x − 2]$. Por la derecha, con 2,001, sale 1.000: $+∞$. Por la izquierda, con 1,999, sale −1.000: $−∞$. Como no coinciden, **no existe** el límite. Con $[1/(x − 2)^2]$ los dos lados dan $+∞$.

## 12
### El conjugado paso a paso
$(√(A) − B)·(√(A) + B) = A − B^2$. Desaparece la raíz. Por eso se multiplica arriba y abajo por el mismo número: no cambia el valor y simplifica.
### Con dos raíces
$lim_{x→+∞} (√(x^2 + 5x) − √(x^2 + x))$. Arriba queda $4x$; abajo, algo como $2x$. Límite, 2. Es la mitad de la diferencia: $[5 − 1/2]$.
### Cuando el número de delante no coincide
$√(4x^2 + 3x) − x$ se comporta como $2x − x = x$, así que se va a $+∞$. La regla rápida solo sirve si los términos principales **se anulan**: $√(4x^2 + 3x) − 2x$ da $[3/4]$.
### Con parámetro
«¿Cuánto vale $a$ para que $lim_{x→+∞} (√(x^2 + ax) − x) = 5$?». Con la regla, $[a/2] = 5$, $a = 10$.
### Asíntotas
$[3x + 1/x − 2]$: vertical en $x = 2$ (denominador 0 y numerador no) y horizontal en $y = 3$ (límite en infinito).

## 13
### Evitable, con ejemplo
$[x^2 − 4/x − 2]$ en 2: no existe, pero el límite es 4. Si defines $f(2) = 4$, el agujero queda tapado.
### Continua y derivable
Si una función es derivable en un punto, es continua en él. Al revés no: $|x|$ es continua en 0, pero tiene un pico y no es derivable.
En una función a trozos, para que sea derivable hace falta que sea continua y que **las derivadas de los dos trozos coincidan** en el punto.
En el ejemplo del resumen, a la izquierda la derivada es 1 y a la derecha, $2x = 4$. No coinciden: es continua, pero tiene un pico.
### Teorema de Bolzano
Si una función continua vale negativo en un punto y positivo en otro, en algún sitio entre los dos **vale 0**. Sirve para localizar soluciones: si $f(1) = −3$ y $f(2) = 5$, hay un corte entre 1 y 2.

## 14
### Dos puntos de cambio
$f(x) = ⟪ax + b "  si " x ≤ 0;x^2 + 3 "  si " 0 < x < 2;bx + a^2 "  si " x ≥ 2⟫$.
En 0: $b = 3$. En 2: $4 + 3 = 2b + a^2$, así que $7 = 6 + a^2$, y $a = 1$ o $a = −1$.
A veces hay más de un valor correcto. Lee si la opción dice «$a = 1$» o «$a = ±1$».
### Con logaritmos y exponenciales
Los ejercicios eligen el punto para que la cuenta sea limpia. Si aparece $ln(x − 1)$ y el cambio es en $x = 2$, sale $ln(1) = 0$. Si aparece $e^{x^2 − 1}$ y el cambio es en −1, sale $e^0 = 1$. Si te queda algo feo, revisa.
### Comprobar que cada trozo está bien
Antes de contestar «es continua en todo ℝ», mira que dentro de cada zona no haya un denominador que se anule. $[6/4 − x]$ solo da problemas en 4; si su zona es $1 < x < 3$, no pasa nada.
### Continuidad con un límite
«¿Qué valor hay que dar a $f(1)$ para que sea continua?». Es el **límite** en 1. Se calcula con el método del $[0/0]$.
`;
