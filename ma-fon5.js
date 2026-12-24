// Explicaciones completas del resumen 5 de Fundamentos de matemáticas (derivadas e integrales).
FON[35]=String.raw`
## 0
### De una media a un instante
Si un coche recorre 150 km en 2 horas, su velocidad media es 75 km/h. El velocímetro marca otra cosa: la velocidad en ese instante. La derivada es el velocímetro.
Con funciones: el cambio medio entre $a$ y $a + h$ es $[f(a + h) − f(a)/h]$. Al hacer $h$ cada vez más pequeño, ese número se acerca a $f'(a)$.
### Ejemplo con x²
En $a = 3$: con $h = 0,1$ sale 6,1; con $h = 0,01$, 6,01; con $h = 0,001$, 6,001. Se acerca a 6, que es $2·3$.
### Unidades
La derivada se mide en unidades del resultado **por** unidad de entrada: euros por unidad, clientes por mes. Eso ayuda a interpretarla.
### Tasa proporcional
$[f'(x)/f(x)]$ dice qué porcentaje cambia. Subir 100 clientes no es lo mismo si tienes 200 que si tienes 20.000. De esta idea sale la elasticidad.

## 1
### Por qué la constante desaparece
Un número fijo no cambia nunca, así que su velocidad de cambio es 0. Por eso el coste fijo no influye en el coste marginal.
### Derivar varias veces
La segunda derivada es la derivada de la derivada. $f(x) = x^4$: $f' = 4x^3$, $f'' = 12x^2$. Se usa para la forma de la curva y para Taylor.
### Exponentes fraccionarios
$x^{1/2}$: baja el $[1/2]$ y queda exponente $−[1/2]$. $[1/2]x^{−1/2} = [1/2√(x)]$. Es de donde sale la de la raíz.
### Logaritmos y simplificación previa
$ln(x^5) = 5·ln(x)$, y su derivada es $[5/x]$. Simplificar antes ahorra la regla de la cadena.
### Otras exponenciales
La derivada de $a^x$ es $a^x·ln(a)$. Con $a = e$, $ln(e) = 1$, y por eso $e^x$ es su propia derivada.

## 2
### Cómo saber qué regla toca
Pregúntate cuál es la **última operación** que harías al calcular con un número. Si es multiplicar dos cosas con $x$, producto. Si es dividir, cociente. Si es elevar, sacar logaritmo o poner en un exponente, cadena.
### Producto y cadena a la vez
$f(x) = (x − 2)·e^{3x}$. $f'(x) = 1·e^{3x} + (x − 2)·3e^{3x} = e^{3x}·(1 + 3x − 6) = e^{3x}·(3x − 5)$.
**Sacar factor común** la exponencial es el paso clave: como nunca vale 0, la derivada se anula cuando se anula el paréntesis, en $x = [5/3]$.
### Cociente
$f(x) = [x/x^2 + 4]$. $f'(x) = [1·(x^2 + 4) − x·2x/(x^2 + 4)^2] = [4 − x^2/(x^2 + 4)^2]$. El denominador es un cuadrado, siempre positivo: **el signo lo decide solo el numerador**.
### Factores elevados
$f(x) = (x − 1)·(x − 6)^4$. $f'(x) = (x − 6)^4 + (x − 1)·4(x − 6)^3 = (x − 6)^3·[(x − 6) + 4·(x − 1)] = (x − 6)^3·(5x − 10)$. Se anula en 6 y en 2. No desarrolles nunca la potencia cuarta.

## 3
### Preguntas que giran la situación
- Dan la función y el punto: deriva y sustituye.
- Dan la función y el valor de la derivada: deriva, iguala y resuelve, o prueba las opciones.
- Dan dos funciones y preguntan dónde tienen la misma derivada: iguala las dos derivadas.
### Con una exponencial
¿Dónde vale −1 la derivada de $f(x) = x·e^{−x}$? $f'(x) = e^{−x}·(1 − x)$. En $x = 0$ da 1; en $x = 1$, 0; en ningún punto da −1, porque el mínimo de esa derivada es $−e^{−2}$. Si en las opciones hay tres números, **pruébalos**.
### Por qué los exponentes dan 0
Los ejercicios se construyen para que $e^{4 − x^2}$ en 2 sea $e^0 = 1$. Si no te sale limpio, revisa el punto o los signos.

## 4
### Con la exponencial
$g(x) = x^3·(2 − k) − e^{−k·(x + 2)^2}$ en $x = −2$. Derivada: $3x^2·(2 − k) + 2k·(x + 2)·e^{…}$. En −2, el segundo trozo vale 0, porque $(x + 2) = 0$. Queda $12·(2 − k)$. Es mayor o igual que 0 si $k ≤ 2$.
El truco está en que el cuadrado, al derivarlo, deja un factor que se anula justo en el punto. No hace falta calcular la exponencial.
### Con k al cuadrado
$12·(2 − k^2) ≥ 0$ da $k^2 ≤ 2$, es decir, $−√(2) ≤ k ≤ √(2)$. No es solo $k ≤ √(2)$.
### Dos funciones con la misma derivada
$f(x) = ax^2$ y $g(x) = x^3 + 5x$ en $x = 1$: $2a = 3 + 5$, $a = 4$.
### Comprobar la dirección
Elige un valor de $k$ claro, como 0 o 100, y mira si cumple. Es más seguro que acordarse de cuándo se gira la desigualdad.

## 5
### Con producto y potencias
$x^2·y + y^3 = 10$. Derivando: $2x·y + x^2·y' + 3y^2·y' = 0$. Despejando: $y' = −[2xy/x^2 + 3y^2]$.
### En economía
Una curva de indiferencia o una isocuanta, como $√(x·y) = 10$, une combinaciones con el mismo resultado. Su pendiente dice cuánto de un bien compensa perder del otro. Para $x·y = 100$, $y' = −[y/x]$.
### Por qué funciona
Si $y$ es en el fondo una función de $x$, derivar $y^2$ es usar la regla de la cadena: $2y$ por la derivada de $y$.
Este apartado está en el manual, pero no figura entre los 30 conceptos del cuaderno de preparación.

## 6
### Con una exponencial
$f(x) = e^{x^2 − 4}$ en $a = 2$. $f(2) = 1$. $f'(x) = 2x·e^{x^2 − 4}$, $f'(2) = 4$. Tangente: $y = 1 + 4·(x − 2) = 4x − 7$.
Aproximación de $f(1,75)$: $1 − 1 = 0$. El valor real es 0,39. A esa distancia ya se separa bastante.
### Con un logaritmo
$f(x) = ln(x − 2)$ en 3: $f(3) = 0$, $f'(3) = 1$. Tangente: $y = x − 3$.
### Por exceso o por defecto
Si la función es convexa, con forma de U, la tangente queda **por debajo**. Si es cóncava, por encima. En el ejemplo, la aproximación, 0, es menor que el valor real.
### Tangente horizontal
Donde $f'(a) = 0$, la tangente es $y = f(a)$. Ocurre en los máximos y los mínimos.
### Con parámetro
«¿Para qué $k$ la tangente a $f(x) = x^2 + kx$ en 1 tiene pendiente 5?»: $2 + k = 5$, $k = 3$.

## 7
### Por qué hay que dividir entre 2
Se busca un polinomio cuya segunda derivada en $a$ coincida con la de $f$. La segunda derivada de $c·(x − a)^2$ es $2c$. Para que $2c = f''(a)$, $c$ tiene que ser la mitad.
### Ejemplo con cadena
$f(x) = e^{x^2 − 4}$ en 2. $f'(x) = 2x·e^{x^2 − 4}$. $f''(x) = 2·e^{x^2 − 4} + 4x^2·e^{x^2 − 4}$. En 2: $2 + 16 = 18$. $P_2(x) = 1 + 4·(x − 2) + 9·(x − 2)^2$.
En 1,75: $1 − 1 + 9·0,0625 = 0,5625$. El valor real es 0,392. Se acerca más que la recta, que daba 0.
Muchos fallos vienen de olvidar una parte de la segunda derivada: al derivar $2x·e^{…}$ hay un **producto**.
### Opciones desarrolladas
Pueden dar el polinomio sin paréntesis. $1 + 4·(x − 2) + 9·(x − 2)^2 = 9x^2 − 32x + 29$. Para comparar, no desarrolles: mete $x = 2$ y $x = 3$ en las dos versiones.
### El de un polinomio de grado 2
Es él mismo.

## 8
### De dónde sale la fórmula
Es el cambio porcentual de $f$ entre el de $x$: $[Δf/f] : [Δx/x] = [Δf/Δx]·[x/f]$. Con cambios muy pequeños, el primer factor es la derivada.
También se puede leer como **marginal entre media**: $f'(x) : [f(x)/x]$.
### No tiene unidades
Por eso se puede comparar la demanda de pan con la de coches.
### Con una demanda y el ingreso
Si la demanda es inelástica (menor que 1 sin signo), **subir** el precio aumenta el ingreso. Si es elástica, lo reduce. En la unitaria, el ingreso es máximo.
### Demanda inversa
$D(x) = 200 − 4x$ en $x = 20$: $D = 120$, $D' = −4$, $E = 20·[−4/120] = −[2/3]$. Lectura: si la cantidad sube un 1 %, el precio baja un 0,67 %. Es la **inversa** de la elasticidad-precio, que sería −1,5.

## 9
### Parámetro dentro de la función
$f(x) = x^2 − ax + 3$. ¿Para qué $a$ la elasticidad en 2 es 0? $f'(2) = 4 − a = 0$: $a = 4$. Comprueba que $f(2)$ no es 0: $4 − 8 + 3 = −1$. Vale.
### Igual a un número
$f(x) = [a/x + 1]$, elasticidad en 1. $f'(x) = −[a/(x + 1)^2]$. $E = x·f'/f = −[x/x + 1]$. En 1, $−[1/2]$. La $a$ se ha ido: la elasticidad no depende de ella. Si preguntan para qué $a$ vale otra cosa, **no hay ninguno**.
### Con exponenciales
$f(x) = e^{kx}$: $f'(x) = k·e^{kx}$, así que $E = k·x$. Para que en 3 valga 6, $k = 2$.
### Por qué la potencia da n
$x·[k·n·x^{n−1}/k·x^n] = n$. Todo lo demás se va.

## 10
### Por qué aparece + C
$x^2$, $x^2 + 5$ y $x^2 − 100$ tienen la misma derivada, $2x$. Al ir hacia atrás no se puede saber cuál era. La $C$ recoge todas las posibilidades.
### Varias fracciones
$∫ ([2/x^2] − [5/x]) dx = −[2/x] − 5·ln|x| + C$. Un término sigue la regla de las potencias y el otro, la del logaritmo.
### Cadena al revés
$∫ 2x·e^{x^2} dx = e^{x^2} + C$, porque $2x$ es la derivada del exponente. $∫ [2x/x^2 + 1] dx = ln(x^2 + 1) + C$. Si ves una función y al lado la derivada de lo de dentro, es esto.
$∫ (3x + 1)^4 dx = [(3x + 1)^5/15] + C$: se divide entre 5 y también entre 3, la derivada de lo de dentro.
### Integrar por partes
Sirve para productos como $x·e^x$:
$$ ∫ u·v' dx = u·v − ∫ u'·v dx
Con $u = x$ y $v' = e^x$: $x·e^x − ∫ e^x dx = x·e^x − e^x + C = (x − 1)·e^x + C$. Como siempre, en el test **deriva la opción**: $1·e^x + (x − 1)·e^x = x·e^x$. Correcto.

## 11
### Por qué el área sale de una primitiva
La función «área acumulada hasta $x$» crece más deprisa cuanto más alta es la curva. Su derivada es justo la altura, $f(x)$. Por eso el área es una primitiva. Es el teorema fundamental del cálculo.
### Propiedades
$$ ∫_a^b f(x) dx = −∫_b^a f(x) dx ;; ∫_a^c f(x) dx = ∫_a^b f(x) dx + ∫_b^c f(x) dx
Y entre $a$ y $a$ vale 0.
### Ejemplo con exponente negativo
$∫_1^2 [6/x^2] dx$. Primitiva: $−[6/x]$. En 2: −3. En 1: −6. Resultado: $−3 − (−6) = 3$. Estimación: la función va de 6 a 1,5 en una base de 1. Un 3 es razonable; un −9 no.
### Ejemplo con e
$∫_0^1 e^{2x} dx = [e^2/2] − [1/2] ≈ 3,19$.
### Con parámetro
$∫_0^k 2x dx = 9$: $k^2 = 9$, y con $k$ positivo, $k = 3$.

## 12
### Con tres cortes
$f(x) = x^3 − 4x$. Cortes: −2, 0 y 2. Una sola integral de −2 a 2 da 0, porque los dos trozos se compensan. Por separado: de −2 a 0 sale 4 y de 0 a 2 sale −4. **Área, 8**.
### Un corte doble
$f(x) = x^3 − 3x − 2 = (x + 1)^2·(x − 2)$. En −1 toca el eje sin cruzarlo y en 2 lo corta. La región cerrada va de −1 a 2, y sale $[27/4]$.
### Entre dos curvas
Se integra **la de arriba menos la de abajo** entre los puntos donde se cruzan. Entre $y = x + 2$ y $y = x^2$: cruces en −1 y 2; $∫_{−1}^2 (x + 2 − x^2) dx = 4,5$. El atajo de la parábola también vale: $[1·3^3/6] = 4,5$.
### De dónde sale el atajo
Si se escribe $a·(x − r)·(x − s)$ y se integra entre $r$ y $s$, el resultado es $−[a·(s − r)^3/6]$. El signo solo indica si la curva está por debajo o por encima; para el área se quita.
Úsalo únicamente si el recinto va **de un corte al otro**. Si los límites son otros, hay que hacer Barrow.

## 13
### Beneficio a partir del marginal
Beneficio marginal $B'(x) = 60 − 3x$ y coste fijo de 250 €. $B(x) = 60x − 1,5x^2 − 250$. La constante es negativa: sin producir, se pierde el coste fijo.
### Variación total
Una población crece a un ritmo de $200 + 30t$ personas al año. Entre el año 0 y el 4 aumenta en $∫_0^4 (200 + 30t) dt = 800 + 240 = 1.040$ personas. No es la población final, es el **aumento**.
### Ingreso marginal igual a coste marginal
El beneficio es máximo donde $I'(x) = C'(x)$, porque $B' = I' − C' = 0$. Varios ejercicios piden comprobar que en el óptimo los dos coinciden.
### Valor medio
La altura media de una función entre $a$ y $b$ es $[1/b − a]·∫_a^b f(x) dx$. Es la altura del rectángulo que tiene la misma área.
`;
