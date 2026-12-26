// Resumen 3 de Fundamentos de matemáticas: vectores, aplicaciones lineales y diagonalización (módulo 2 de la asignatura).
MAN[33]=String.raw`# 1 | Vectores

## 1.1 | Qué es un vector y cómo se opera | 2
= Vector: una lista ordenada de números, como $(3, 2)$. Se dibuja como una **flecha** que sale del origen: 3 pasos a la derecha y 2 hacia arriba.
= Componentes: los números del vector. $(3, 2)$ tiene dos y vive en ℝ²; $(1, 0, −4)$ tiene tres y vive en ℝ³.
@ m3-suma
- **Sumar:** componente con componente. $(3, 2) + (1, −5) = (4, −3)$.
- **Multiplicar por un número:** se multiplica cada componente. $2·(3, 2) = (6, 4)$. La flecha se alarga, se encoge o se da la vuelta, pero **no cambia de recta**.
> Una tienda vende lunes $(12, 5)$ y martes $(8, 7)$, camisetas y pantalones. En los dos días, $(20, 12)$. Si vendiera el doble del lunes, $(24, 10)$.
? ¿Cuánto es $3·(1, −2) − (4, 1)$? :: $(3, −6) − (4, 1) =$ **$(−1, −7)$**.

## 1.2 | Combinación lineal | 3 | PEC de vectores
= Combinación lineal: construir un vector **sumando múltiplos de otros**. Por ejemplo, $2·v_1 − 3·v_2$.
La pregunta típica es: «escribe $v$ como combinación lineal de $u_1$ y $u_2$». Es decir, ¿cuánto de cada uno hace falta para fabricar $v$?
### Mirando las opciones
**Haz la suma que propone cada opción** y mira si sale $v$. Empieza por la primera componente; si no cuadra, descarta sin seguir.
> $v = (7, 1)$, $u_1 = (1, 3)$, $u_2 = (3, −1)$. Opción: $v = u_1 + 2u_2$. Primera componente: $1 + 6 = 7$, bien. Segunda: $3 − 2 = 1$, bien. Es correcta.
### Haciendo la cuenta
Llama $a$ y $b$ a los números que no sabes. Cada componente da **una ecuación**: $⟪a + 3b = 7;3a − b = 1⟫$. Sale $a = 1$ y $b = 2$.
! No basta con que cuadre la primera componente. Tienen que cuadrar **todas**.
? ¿Es $(5, 0)$ igual a $2·(1, 1) + (3, −2)$? :: **Sí**: $(2, 2) + (3, −2) = (5, 0)$.

## 1.3 | Cuándo se puede y cuándo no: el parámetro k | 2 | PEC de vectores
«¿Para qué $k$ **no** se puede escribir $(1, 4)$ como combinación de $(2, −6)$ y $(k, 9)$?».
Dos flechas que apuntan en direcciones distintas permiten llegar a **cualquier punto** del plano. Si van en la misma recta, solo se llega a los puntos de esa recta. Así que «no se puede» ocurre cuando los dos vectores **son proporcionales** y el objetivo está fuera de su recta.
> $(2, −6)$ y $(k, 9)$ son proporcionales si $2·9 − (−6)·k = 0$: $18 + 6k = 0$, $k = −3$. ¿Está $(1, 4)$ en esa recta? No, porque $(1, 4)$ no es múltiplo de $(2, −6)$. Respuesta: **$k = −3$**.
### Mirando las opciones
Mete cada $k$ y mira si los dos vectores quedan **uno múltiplo del otro**. Con $k = −3$ queda $(−3, 9)$, que es $(2, −6)$ por $−1,5$.
! Si preguntan cuándo **sí** se puede, la respuesta es la contraria: $k ≠ −3$. Fíjate en si el enunciado lleva un «no».
? ¿Son proporcionales $(4, −2)$ y $(−6, 3)$? :: **Sí**. El segundo es el primero por −1,5.

## 1.4 | Dependencia e independencia lineal | 3
= Linealmente dependientes: al menos uno de los vectores **se puede fabricar con los demás**. Sobra.
= Linealmente independientes: ninguno sale de los otros. Cada uno aporta una dirección nueva.
Para saberlo, ponlos como filas de una matriz y calcula el determinante, si es cuadrada:
- Determinante **distinto de 0**: independientes.
- Determinante **igual a 0**: dependientes.
Si no es cuadrada, usa el rango: son independientes cuando el **rango es igual al número de vectores**.
> $(1, 2, 0)$, $(0, 1, 1)$ y $(1, 3, 1)$. El tercero es la suma de los otros dos. Son dependientes, y no hace falta calcular nada.
! Si entre los vectores está el $(0, 0, 0)$, son **siempre dependientes**.
! En ℝ³ no puede haber más de tres vectores independientes. **Cuatro vectores de ℝ³ siempre son dependientes**.
? ¿Son independientes $(2, 1)$ y $(4, 2)$? :: **No**. El segundo es el doble del primero.

## 1.5 | Base: los vectores justos | 3 | PEC de vectores
= Base: un grupo de vectores con el que se puede fabricar cualquier otro **de una sola manera**. Son los justos: ni falta ni sobra ninguno.
Para ser base de ℝ³ hacen falta dos cosas: que sean **exactamente tres** y que sean **independientes**. Para ℝ², dos.
= Base canónica: la más sencilla, con unos y ceros. En ℝ³ es $(1, 0, 0)$, $(0, 1, 0)$ y $(0, 0, 1)$.
### Mirando las opciones
1. **Cuenta los vectores.** Si en ℝ³ hay dos o cuatro, no es base.
2. Busca el vector cero, dos proporcionales o uno que sea la suma o la resta de otros. Si lo hay, no es base.
3. Si no ves nada, **determinante**. Distinto de 0: base.
### Con un parámetro
«¿Para qué valores de $k$ forman base?». Calcula el determinante, iguálalo a 0 y quédate con **todos los demás valores**.
> $(1, 0, 2)$, $(0, k, 1)$ y $(1, 1, 3)$. Determinante: $3k + 0 + 0 − 2k − 1 − 0 = k − 1$. Forman base si **$k ≠ 1$**.
! «$k = 1$» y «$k ≠ 1$» suelen estar las dos entre las opciones. La cuenta da $k = 1$, pero ese es el valor que **no** sirve.
? ¿Forman base de ℝ³ los vectores (1, 0, 0) y (0, 1, 0)? :: **No**. Faltan vectores: tienen que ser tres.

## 1.6 | Subespacios | 1
= Subespacio vectorial: un trozo del espacio en el que puedes sumar vectores y multiplicarlos por números **sin salirte**. Por ejemplo, una recta o un plano que pasan por el origen.
Para reconocerlo en un test, mira las ecuaciones que lo definen:
- Ecuaciones con todo elevado a 1 y con **0 a la derecha**, como $x + 2y − z = 0$: es subespacio.
- Si a la derecha hay **otro número**, como $x + 2y = 3$: no lo es, porque el $(0, 0, 0)$ no cumple.
- Si hay **cuadrados, productos** o desigualdades, como $x·y = 0$ o $x ≥ 0$: normalmente no lo es.
= Dimensión: cuántos vectores tiene una base del subespacio. Una recta tiene dimensión 1; un plano, 2.
> $x + y − z = 0$. Despeja: $z = x + y$. Los vectores son $(x, y, x + y) = x·(1, 0, 1) + y·(0, 1, 1)$. Dimensión 2 y base $(1, 0, 1)$, $(0, 1, 1)$.
! La primera prueba es siempre la misma: **¿está el vector cero?** Si no está, no es subespacio.
? ¿Es subespacio $x − y = 4$? :: **No**, porque (0, 0) no cumple la ecuación.

# 2 | Cambiar de base

## 2.1 | De una base B a la canónica | 3 | PEC de vectores
Las coordenadas de un vector dependen de la base que uses, igual que una distancia es 1 milla o 1,6 kilómetros. Que sus coordenadas en la base $B$ sean $(2, 5)$ quiere decir: **2 veces el primer vector de B más 5 veces el segundo**.
> $B = "{"(1, 3), (2, −1)"}"$ y las coordenadas en B son $(2, 5)$. En la canónica: $2·(1, 3) + 5·(2, −1) = (2, 6) + (10, −5) = (12, 1)$.
Esta dirección es la fácil: **solo hay que sumar**.
### Mirando las opciones
Calcula solo la **primera componente**. Si dos opciones la comparten, calcula la segunda.
= Matriz de cambio de B a la canónica: la que tiene los vectores de B puestos **en columnas**. Multiplicada por las coordenadas en B, da las canónicas.
! Las coordenadas en B **no son** el vector tal como lo escribirías normalmente. $(2, 5)$ en B y $(2, 5)$ en la canónica son dos flechas distintas.
? $B = "{"(1, 1), (0, 2)"}"$ y coordenadas $(3, −1)$. ¿Cuál es el vector? :: $3·(1, 1) − (0, 2) =$ **$(3, 1)$**.

## 2.2 | De la canónica a una base B | 3 | PEC de vectores
Ahora te dan el vector normal y piden cuánto hace falta de cada vector de B. Es una combinación lineal, así que hay que resolver un sistema… o **hacerlo al revés con las opciones**.
### Mirando las opciones
Cada opción es un candidato a coordenadas. **Multiplica y suma como en el apartado anterior** y mira cuál devuelve el vector del enunciado. Conviertes la dirección difícil en la fácil.
> $v = (1, 8)$ y $B = "{"(1, 2), (−1, 1)"}"$. Opción $(3, 2)$: $3·(1, 2) + 2·(−1, 1) = (1, 8)$. Es correcta.
### Haciendo la cuenta
Sistema con los vectores de B en columnas: $⟪a − b = 1;2a + b = 8⟫$. Suma: $3a = 9$, $a = 3$, $b = 2$.
= Matriz de cambio de la canónica a B: la **inversa** de la que tiene los vectores de B en columnas.
! **El orden cuenta.** $(3, 2)$ y $(2, 3)$ son coordenadas distintas: el primer número va con el primer vector de la base.
? ¿Qué matriz pasa de la canónica a B? :: La **inversa** de la matriz con los vectores de B en columnas.

# 3 | Aplicaciones lineales

## 3.1 | Expresión y matriz | 3 | PEC de vectores
= Aplicación lineal: una máquina que recibe un vector y devuelve otro, y que solo usa **multiplicaciones por números y sumas**. Por ejemplo, $f(x, y, z) = (2x − z, y + 3z)$: entra un vector de ℝ³ y sale uno de ℝ².
Se puede escribir con una matriz. **Cada componente del resultado es una fila**, y dentro van los coeficientes de $x$, $y$ y $z$ en ese orden.
@ m3-aplicacion
> $f(x, y, z) = (2x − z, y + 3z)$. Primera fila: $2$ de $x$, $0$ de $y$, $−1$ de $z$. Segunda fila: $0$, $1$, $3$. Matriz: $⟦2 0 −1;0 1 3⟧$.
### Mirando las opciones
Mira el **tamaño** (filas: lo que sale; columnas: lo que entra). Después comprueba la **primera fila** con la primera componente. La opción trampa es la traspuesta, con los números puestos en columnas.
! Si falta una letra, su número es **0**, no se salta. En $2x − z$ falta la $y$.
? ¿Qué matriz tiene $f(x, y) = (x + 4y, −y)$? :: **$⟦1 4;0 −1⟧$**.

## 3.2 | Imagen de un vector y núcleo | 2
Para saber qué devuelve la máquina, **sustituye** en la expresión o multiplica la matriz por el vector puesto en columna.
> $f(x, y) = (3x − y, x + 2y)$. $f(2, 1) = (6 − 1, 2 + 2) = (5, 4)$.
= Núcleo: los vectores que la máquina **convierte en cero**. Se buscan resolviendo el sistema homogéneo $f(x, y, z) = (0, 0, 0)$.
### Mirando las opciones
«Vectores cuya imagen es cero»: **mete el vector de cada opción** en $f$ y mira si sale todo 0.
> $f(x, y, z) = (x − y, y − z)$. ¿Está en el núcleo $(2, 2, 2)$? $(2 − 2, 2 − 2) = (0, 0)$. Sí. El núcleo es $(t, t, t)$.
Si el determinante de la matriz **no es 0**, el núcleo solo tiene el vector cero.
! El vector $(0, 0, 0)$ siempre está en el núcleo. Una aplicación que mande el cero a otro sitio, como $f(x) = x + 1$, **no es lineal**.
? $f(x, y) = (x + y, 2x + 2y)$. ¿Está $(1, −1)$ en el núcleo? :: **Sí**: da $(0, 0)$.

# 4 | Valores propios y diagonalización

## 4.1 | La idea: vectores que no cambian de dirección | 3
Al pasar un vector por una matriz, normalmente gira. Unos pocos **solo se alargan, se encogen o se dan la vuelta**. Esos son los especiales.
@ m3-propio
= Vector propio: un vector, distinto de cero, que al multiplicarlo por A da un **múltiplo de sí mismo**.
= Valor propio, λ (lambda): el número por el que se ha multiplicado.
$$ A·v = λ·v
> $A = ⟦2 1;0 3⟧$ y $v = (1, 1)$. $A·v = (2 + 1, 0 + 3) = (3, 3) = 3·(1, 1)$. El vector $(1, 1)$ es propio y su valor propio es 3.
En los manuales de la asignatura se abrevian como **vep** (vector propio) y **vap** (valor propio).
### Mirando las opciones
«¿Cuál es el valor propio de $v$?». **Multiplica A por v y divide** la primera componente que no sea cero entre la de $v$. No hay que calcular nada más.
! El vector cero nunca es propio. En cambio, el **valor** propio 0 sí puede existir: aparece cuando el determinante de A es 0.
? $A·v = (−6, 4)$ y $v = (3, −2)$. ¿Valor propio? :: **−2**.

## 4.2 | El polinomio característico | 3 | PEC de vectores
= Polinomio característico: el que se obtiene al restar $λ$ en la diagonal de A y calcular el determinante. **Sus soluciones son los valores propios**.
### Dos por dos: sin desarrollar
$$ λ^2 − ("traza")·λ + "determinante"
= Traza: la **suma de los números de la diagonal**.
> $A = ⟦4 2;1 3⟧$. Traza: $4 + 3 = 7$. Determinante: $12 − 2 = 10$. Polinomio: $λ^2 − 7λ + 10$.
### Mirando las opciones
Con la **traza** descartas las que tengan mal el número de $λ$, y su signo. Con el **determinante**, las que tengan mal el último número.
### Tres por tres
El término sin $λ$ es $det(A)$ cambiado de signo si el polinomio empieza por $λ^3$, y el número que acompaña a $λ^2$ es la traza cambiada de signo.
! Hay dos maneras de escribirlo, $det(A − λI)$ y $det(λI − A)$. En 2 × 2 dan lo mismo. En 3 × 3 salen **con todos los signos cambiados**, pero los valores propios son iguales.
? Matriz con traza 5 y determinante 6. ¿Polinomio? :: **$λ^2 − 5λ + 6$**.

## 4.3 | Calcular los valores propios | 3 | PEC de vectores
### Mirando las opciones: dos pruebas de diez segundos
1. Los valores propios tienen que **sumar la traza**.
2. Tienen que **multiplicar el determinante**.
> «¿Cuáles son los valores propios de $A = ⟦5 −2;4 −1⟧$?»
> a) 1 y 3
> b) −1 y 5
> c) 2 y 2
> La traza es 4 y las tres opciones suman 4: no las separa. El determinante es $−5 + 8 = 3$: tienen que multiplicar 3.
> a) $1·3 = 3$: sí.
> b) $−1·5 = −5$: no.
> c) $2·2 = 4$: no.
> Es la **a)**.
### Sin ninguna cuenta
Si la matriz es **triangular o diagonal**, los valores propios son los números de la **diagonal**.
### Haciendo la cuenta
Escribe el polinomio característico, iguálalo a 0 y resuelve. En 3 × 3, busca una fila o columna con dos ceros para desarrollar por ella.
> $⟦2 0 0;5 1 3;−1 1 −1⟧$. La primera fila tiene dos ceros: un valor propio es 2. Los otros dos salen de $⟦1 3;1 −1⟧$: traza 0, determinante −4. Son 2 y −2.
= Multiplicidad: cuántas veces se repite un valor propio como solución. En el ejemplo, el 2 tiene multiplicidad **2** y el −2, multiplicidad 1.
? ¿Qué valores propios tiene $⟦3 7;0 −1⟧$? :: **3 y −1**. Es triangular.

## 4.4 | Calcular los vectores propios | 3 | PEC de vectores
Te dan el valor propio y te piden sus vectores.
### Mirando las opciones
**Multiplica A por el vector de cada opción.** El bueno sale multiplicado por el valor propio. Es la pregunta más fácil del bloque si no intentas resolverla.
> $A = ⟦1 2;3 0⟧$, valor propio 3. Opción $(1, 1)$: $A·v = (3, 3) = 3·(1, 1)$. Bien. Opción $(2, −3)$: $A·v = (−4, 6) = −2·(2, −3)$. Es propio, pero de **otro** valor propio, el −2.
### Haciendo la cuenta
Resta $λ$ en la diagonal y resuelve el sistema con todo igualado a 0. Siempre sobra al menos una ecuación y quedan infinitas soluciones: una recta de vectores.
> Con $λ = 3$: $⟪−2x + 2y = 0;3x − 3y = 0⟫$. Las dos dicen $x = y$. Los vectores propios son $(y, y)$, que se escribe $⟨(1, 1)⟩$.
= Espacio propio: todos los vectores propios de un mismo valor propio, junto con el cero.
! $(1, 1)$, $(2, 2)$ y $(−5, −5)$ valen por igual. Cualquier múltiplo de un vector propio es propio.
? ¿Es $(4, 4)$ vector propio de una matriz si lo es $(1, 1)$? :: **Sí**, y con el mismo valor propio.

## 4.5 | ¿Es diagonalizable? | 3 | PEC de vectores
= Matriz diagonalizable: la que tiene **suficientes vectores propios independientes para formar una base**. Entonces se puede escribir como $A = P·D·P^{−1}$.
= D: matriz diagonal con los **valores propios**. = P: matriz con los **vectores propios en columnas, en el mismo orden**.
@ m3-arbol
Regla para no perderse:
- Todos los valores propios **distintos**: es diagonalizable.
- La matriz es **simétrica**: siempre es diagonalizable.
- Algún valor propio **repetido**: hay que contar sus vectores propios independientes. Si está repetido 2 veces, necesita **2 vectores**.
> Una matriz 3 × 3 tiene los valores propios 4, 4 y 1. Si para el 4 hay dos vectores que no son proporcionales, es diagonalizable. Si solo hay uno y sus múltiplos, no lo es.
### Cómo contar los vectores sin resolver
Para el valor repetido, calcula el rango de $A − λI$. El número de vectores independientes es **tamaño menos rango**.
! «Tiene valores propios repetidos» **no** quiere decir que no sea diagonalizable. Quiere decir que hay que comprobarlo.
? ¿Es diagonalizable una 3 × 3 con valores propios 1, 2 y 5? :: **Sí**. Son distintos.

## 4.6 | Potencias y largo plazo: clientes que cambian de marca | 3 | PEC de vectores
Hay dos marcas, A y B, y cada mes una parte de los clientes cambia. Se escribe en una **matriz de transición**, donde cada columna reparte a los clientes de una marca. Por eso **cada columna suma 1**.
@ m3-markov
> $T = ⟦0,8 0,3;0,2 0,7⟧$. El 80 % de los de A se queda y el 20 % se va a B. El 30 % de los de B pasa a A y el 70 % se queda.
El reparto del mes siguiente es $T·v$. El de dentro de dos meses, $T·T·v$.
### A largo plazo
El reparto acaba estabilizándose: ya no cambia al multiplicar por T. Es el **vector propio de valor propio 1**. Con dos marcas hay una regla directa: la parte de A es **lo que entra en A**, dividido entre lo que entra más lo que sale.
$$ "parte de A" = ["entra en A"/"entra" + "sale"] ;; [0,3/0,3 + 0,2] = 0,6
A se queda con el 60 % y B, con el 40 %.
### Mirando las opciones
1. Los porcentajes tienen que **sumar 100 %**. Si no suman, fuera.
2. **Multiplica T por la opción**: tiene que salir la misma. $0,8·0,6 + 0,3·0,4 = 0,6$. Bien.
! El reparto inicial **no influye** en el largo plazo. Solo influye el total si te dan personas en vez de porcentajes.
? Pasa de A a B el 10 % y de B a A el 30 %. ¿Qué cuota tiene A a largo plazo? :: $[0,3/0,4] =$ **75 %**.
`;
