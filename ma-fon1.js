// Explicaciones completas del resumen 1 de Fundamentos de matemáticas. El número es la posición del apartado, desde 0.
FON[31]=String.raw`
## 0
Resolver es partir del enunciado y llegar a la respuesta. Comprobar es partir de la respuesta y mirar si encaja con el enunciado. Lo segundo pide menos pasos y menos memoria, y en un test con tres opciones casi siempre está permitido por la propia pregunta.
### Cuándo usar cada forma
- Si te piden **un número o un punto** (una solución, un parámetro, unas coordenadas), sustituye.
- Si te piden el **resultado de una operación que tiene contraria** (inversa, primitiva, combinación lineal), deshaz.
- Si te piden **una fórmula** (una composición, una derivada, una recta), prueba un número fácil.
- Si te piden **una matriz**, calcula una sola casilla, la que más cambie entre opciones.
- Si te piden **un intervalo**, prueba un número de dentro.
### Ejemplo con una fórmula
> «Si $f(x) = x^2 + 1$ y $g(x) = 3x − 2$, ¿cuánto vale $f(g(x))$?»
> a) $9x^2 − 12x + 5$
> b) $3x^2 + 1$
> c) $9x^2 + 5$
> Prueba $x = 1$. En el enunciado, $g(1) = 1$ y $f(1) = 2$. Pon $x = 1$ en cada opción: tiene que salir 2.
> a) $9 − 12 + 5 = 2$: sí.
> b) $3 + 1 = 4$: no.
> c) $9 + 5 = 14$: no.
> Es la **a)**, y no has desarrollado ningún cuadrado.
### Cuándo no basta
Si al probar un número coinciden dos opciones, prueba con otro. El 0 y el 1 son cómodos, pero a veces dan lo mismo en varias opciones; entonces usa el 2 o el −1.
Si la pregunta es «¿cuál es falsa?» o «¿cuántas soluciones tiene?», las opciones no se pueden sustituir. Ahí toca saber la regla, y por eso cada apartado explica también cómo se desarrolla.

## 1
El reparto de tiempo es una propuesta, no una norma. Lo que sí conviene es no hacer el examen en orden y a la misma velocidad: una pregunta atascada de diez minutos cuesta lo mismo que cinco preguntas fáciles.
### De dónde sale lo de contestar al azar
Con tres opciones aciertas una de cada tres veces. Cada acierto vale 1 y cada error resta 0,5. De cada tres intentos ganas 1 y pierdes 1: en total, 0. Por eso da igual contestar o no.
Si descartas una opción, aciertas la mitad de las veces. Ganas 0,5 de media y pierdes 0,25. Sales ganando.
### Cuántas preguntas conviene contestar
Todas en las que hayas descartado algo. Supón que sabes seguro 14 y que en otras 12 descartas una opción. Dejando esas 12 en blanco tienes 14 puntos: un 4,7. Contestándolas, lo normal es acertar unas 6 y fallar 6: 14 + 6 − 3 = 17 puntos, un **5,7**. Es una media: un día saldrán más y otro menos.
### Orden para la primera vuelta
Suelen ser rápidas: transponer, sumar matrices, comprobar una solución, comprobar un vector propio, dominio, derivada en un punto y recta tangente. Suelen pedir más papel: discutir un sistema con parámetro, un área entre dos puntos de corte y los problemas con texto.

## 2
### Por qué menos por menos da más
Piensa en deudas. Que te quiten tres deudas de 4 € es lo mismo que ganar 12 €: $(−3)·(−4) = 12$.
### El menos delante de un paréntesis
$5 − (2x − 3)$ quiere decir «a 5 quítale $2x − 3$». Si solo quitas $2x$, has quitado 3 de más y tienes que devolverlos. De ahí el $+3$. Este paso aparece al calcular el beneficio, que es ingresos menos costes: $B = I − (F + V)$.
### Cadena completa
$3·(2 − 5) − (−4)·2$. Paréntesis: $2 − 5 = −3$. Productos: $3·(−3) = −9$ y $(−4)·2 = −8$. Queda $−9 − (−8) = −9 + 8 = −1$.
### Lo que hace la calculadora
Si escribes −3² sin paréntesis, casi todas devuelven −9, porque aplican el cuadrado antes que el signo. Es lo correcto según el orden de operaciones, pero no lo que querías si el número era −3. Es un fallo muy corriente al evaluar una función en un punto negativo.

## 3
### Por qué hace falta el mismo denominador
Sumar medios con tercios es como sumar euros con dólares. Hay que cambiarlos antes a una unidad común, los sextos.
### Sumar deprisa
$[a/b] + [c/d] = [a·d + c·b/b·d]$. Multiplica en cruz y simplifica al final. Por ejemplo, $[2/5] + [1/4] = [8 + 5/20] = [13/20]$.
### Un número entero también es una fracción
$3 = [3/1]$. Por eso $3 − [1/4] = [12/4] − [1/4] = [11/4]$.
### Fracción dentro de fracción
$[1/[2/3]] = [3/2]$. Dividir entre dos tercios es multiplicar por tres medios.
### Los signos
$[−2/3]$, $[2/−3]$ y $−[2/3]$ son el mismo número. En las opciones puede aparecer escrito de cualquiera de las tres maneras.

## 4
### De dónde salen las reglas
$x^2·x^3 = (x·x)·(x·x·x) = x^5$. Se suman los exponentes porque se juntan los factores. Al dividir se tachan y por eso se restan.
Si divides $x^3$ entre $x^3$ sale 1, y según la regla sale $x^0$. Por eso cualquier número distinto de 0 elevado a 0 da 1. Si divides $x^2$ entre $x^5$ quedan tres equis abajo: $x^{−3} = [1/x^3]$.
### Por qué la raíz es un exponente ½
$x^{1/2}·x^{1/2} = x^1 = x$. El número que multiplicado por sí mismo da $x$ es la raíz de $x$.
En general, $x^{a/b}$ es la raíz de índice $b$ de $x^a$. Por ejemplo, $8^{2/3}$: la raíz cúbica de 8 es 2, y al cuadrado da 4.
### Ecuaciones con potencias
Si dos potencias con la **misma base** son iguales, los exponentes también lo son. En $2^x = 8$ se escribe $8 = 2^3$ y sale $x = 3$. Es la idea de casi todas las ecuaciones exponenciales del examen.
### Los productos notables
Sirven en los dos sentidos. De izquierda a derecha, para desarrollar. De derecha a izquierda, para factorizar: si ves $x^2 − 16$, escribe $(x + 4)·(x − 4)$.

## 5
### Cómo pensar en un logaritmo
$ln(20) ≈ 3$ quiere decir que hay que elevar e a 3, más o menos, para llegar a 20. No es más que un exponente.
### Por qué se convierten en sumas
Al multiplicar potencias se suman los exponentes. Como el logaritmo es un exponente, el logaritmo de un producto es la suma de los logaritmos.
### Para qué sirven en una ecuación
Bajan la incógnita del exponente. Si $e^{2x} = 10$, aplica ln en los dos lados: $2x = ln(10)$, y $x = [ln(10)/2] ≈ 1,151$.
### Comparar signos
$ln(x)$ es negativo cuando $x$ está entre 0 y 1, vale 0 en 1 y es positivo después. Por ejemplo, $ln(0,5) ≈ −0,693$. Fíjate en que el logaritmo sí **puede dar** un número negativo; lo que no puede es **recibirlo**.
### Un ejemplo con las tres reglas
$ln(8) − ln(2) = ln([8/2]) = ln(4) = 2·ln(2)$.

## 6
### La balanza
Una ecuación es una balanza en equilibrio. «Pasar restando» es quitar lo mismo de los dos platos. «Pasar dividiendo» es partir los dos platos en el mismo número de trozos.
### Con denominadores
Multiplica toda la ecuación por el denominador para quitarlo. En $[x/3] + 2 = 5$, resta 2: $[x/3] = 3$; multiplica por 3: $x = 9$.
### Con paréntesis
$3·(x − 2) = x + 4$. Primero se reparte el 3: $3x − 6 = x + 4$. Después, $2x = 10$ y $x = 5$.
### Con letras
Despejar $x$ en $p = 80 − 2x$ es igual: $2x = 80 − p$ y $x = [80 − p/2]$. Así se pasa de la demanda inversa, que da el precio, a la demanda directa, que da la cantidad.

## 7
### Con la fórmula completa
$2x^2 − 5x − 3 = 0$. Aquí $a = 2$, $b = −5$ y $c = −3$. Dentro de la raíz: $(−5)^2 − 4·2·(−3) = 25 + 24 = 49$. Entonces $x = [5 ± 7/4]$: sale $x = 3$ y $x = −[1/2]$.
El fallo típico es el signo de $−4ac$: si $c$ es negativo, ese término **suma**.
### Factorizar con un número delante
$2x^2 − 5x − 3 = 2·(x − 3)·(x + [1/2])$. No olvides el 2 de delante.
### Grado 3: Ruffini
Para $x^3 − 4x^2 + x + 6 = 0$, prueba divisores del término independiente: 1, −1, 2, −2, 3… Con $x = 2$: $8 − 16 + 2 + 6 = 0$. Ya tienes una solución.
Para dividir entre $(x − 2)$, escribe los coeficientes 1, −4, 1, 6. Baja el 1. Multiplica por 2 y suma en la siguiente columna: $−4 + 2 = −2$. Otra vez: $1 − 4 = −3$. Y otra: $6 − 6 = 0$. Quedan 1, −2 y −3, es decir, $x^2 − 2x − 3$, que se anula en 3 y en −1.
En un test, **sustituye las opciones** y te ahorras Ruffini.
### La parábola detrás de la ecuación
Las soluciones son los puntos donde la parábola corta el eje horizontal. Si la raíz sale negativa, la parábola no lo toca.

## 8
### Por qué basta con probar un número
Una expresión de este tipo solo puede cambiar de signo pasando por 0 o por un punto donde no existe. Si has marcado todos esos puntos, dentro de cada tramo el signo no cambia.
### Con un denominador
$[x − 1/x + 2]$. Se anula en 1 y no existe en −2. Tramos: antes de −2, entre −2 y 1, después de 1. Prueba $−3$: $[−4/−1] = 4$, más. Prueba $0$: $−[1/2]$, menos. Prueba $2$: $[1/4]$, más.
### Factores al cuadrado
$(x − 3)^2$ no cambia de signo en 3, porque un cuadrado nunca es negativo. Si un factor está elevado a un número **par**, el signo es el mismo a los dos lados; si es **impar**, cambia. Este detalle decide si hay un máximo, un mínimo o ninguna de las dos cosas en funciones como $(x − 1)·(x − 3)^4$.
### Por qué se da la vuelta la desigualdad
$2 < 5$. Multiplica por −1: queda −2 y −5, y ahora $−2 > −5$. En la recta, todo se refleja.
### Los extremos del intervalo
Con $<$ o $>$ no se incluyen y van paréntesis. Con $≤$ o $≥$ se incluyen y van corchetes. Infinito siempre lleva paréntesis.

## 9
### Tres posibilidades
Dos rectas pueden cruzarse en un punto, ser paralelas o ser la misma. Por eso un sistema puede tener una solución, ninguna o infinitas. Es la misma clasificación que verás con tres incógnitas en el resumen 2.
### Sustitución
Despeja una letra y métela en la otra ecuación. Conviene cuando una incógnita ya está casi sola. En $⟪y = 2x − 1;3x + y = 9⟫$: $3x + 2x − 1 = 9$, así que $x = 2$ e $y = 3$.
### Reducción multiplicando
$⟪2x + 3y = 13;5x − 2y = 4⟫$. Multiplica la primera por 2 y la segunda por 3: $4x + 6y = 26$ y $15x − 6y = 12$. Suma: $19x = 38$, $x = 2$. Después, $y = 3$.
### Qué significa en economía
El punto donde se cortan la oferta y la demanda es la solución de un sistema: un precio y una cantidad que cumplen las dos a la vez.

## 10
### Cómo leer una pregunta con parámetro
«¿Para qué valores de $k$ el sistema es compatible determinado?». Traducción: hay un sistema para cada valor de $k$. Casi todos se comportan igual, y hay uno o dos valores especiales. Te piden localizar los especiales.
Por eso las respuestas típicas son «$k = 2$» (solo el especial) o «$k ≠ 2$» (todos menos el especial). La cuenta es la misma en los dos casos; lo que cambia es **si te piden que algo ocurra o que no ocurra**.
### Notaciones para lo mismo
- $f'(x)$, $y'$ y $[dy/dx]$ son la derivada.
- $A^t$ es la traspuesta y $A^{−1}$ la inversa. El −1 no es un exponente normal.
- $⟨(1, 2)⟩$ significa «todos los múltiplos de (1, 2)». $"{"(y, 2y)" con "y ∈ ℝ"}"$ es el mismo conjunto escrito de otra forma.
- $f ∘ g$ es la composición, es decir, $f(g(x))$.
### Palabras económicas
- Ingreso: precio por cantidad. Beneficio: ingreso menos coste.
- Coste medio: coste total entre unidades. Coste fijo: el que hay con producción 0, o sea, $C(0)$.
- Demanda inversa: da el precio según la cantidad. Demanda directa: da la cantidad según el precio.

## 11
### Interés compuesto
Un capital $C$ al 4 % anual vale $C·1,04^n$ después de $n$ años. Es una sucesión geométrica de razón 1,04.
### Término general
Aritmética: $a_n = a_1 + (n − 1)·d$, donde $d$ es lo que se suma. Geométrica: $a_n = a_1·r^{n−1}$.
### Cuándo converge
«Convergente» significa que la suma infinita da un número. Con razón $[1/2]$, los términos se van apagando. Con razón 2, crecen y la suma es infinita. La condición es **$−1 < r < 1$**.
### Con parámetro
«¿Para qué valores de $a$ converge $1 + [a/3] + [a^2/9] + …$?». La razón es $[a/3]$. Tiene que estar entre −1 y 1, así que $−3 < a < 3$.
### Mirando las opciones
La suma de una serie con términos positivos tiene que ser mayor que su primer término. Si una opción es más pequeña, descártala.
### De dónde sale la fórmula
Si $S = a_1 + a_1·r + a_1·r^2 + …$, entonces $r·S$ es la misma suma sin el primer término. Restando, $S − r·S = a_1$, y despejando sale $S = [a_1/1 − r]$.
La parte de las series está en los ejercicios de autoevaluación de la asignatura, pero no en los 30 conceptos del cuaderno de preparación. Dale menos tiempo.

## 12
### La derivada con la calculadora
La derivada es lo que cambia la función cuando $x$ aumenta un poquito, dividido entre ese poquito. Por eso el cociente $[f(a + 0,001) − f(a)/0,001]$ se parece tanto a $f'(a)$. Sirve para elegir entre opciones cuando no te fías de tu derivada.
### El área con la calculadora
Entre $x = 0$ y $x = 4$, una función que se mueve entre 2 y 6 encierra un área entre 8 y 24. Si una opción es 40, sobra.
### Fallos de tecleo
- $[−b + √(…)/2a]$ necesita paréntesis arriba y abajo: (−b + √(…)) / (2a).
- $e^{4 − x^2}$ necesita paréntesis en todo el exponente: e^(4 − x²).
- En los valores negativos, (−2)², no −2².
### Redondeo
Si las opciones son 11,2, 11,4 y 11,8, un redondeo a mitad de cuenta puede llevarte a la equivocada. Trabaja con fracciones o con todos los decimales de la pantalla.
`;
