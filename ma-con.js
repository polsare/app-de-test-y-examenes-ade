// Los 30 conceptos del cuaderno de preparación de Fundamentos de matemáticas.
// Cada uno: [código, nombre, [manual, apartado], qué te piden, qué mirar en las opciones]. Las dos frases son las pistas de sus preguntas y las filas del mapa de la chuleta.
const MACON=[
['1.01','Transponer una matriz',[32,1],'Cambiar filas por columnas. La fila 1 pasa a ser la columna 1.','El tamaño: si la matriz era 2 × 3, la respuesta es 3 × 2. Después, la primera columna.'],
['1.02','Operar con matrices',[32,3],'Sumar, restar o multiplicar. El producto es fila por columna.','Calcula una sola casilla en la que las opciones sean distintas.'],
['1.03','Matriz inversa',[32,5],'La matriz que, multiplicada por la primera, da la identidad.','Multiplica una fila de A por una columna de la opción: tiene que dar 1 o 0. No existe si el determinante es 0.'],
['1.04','Rango',[32,8],'Cuántas filas aportan información nueva.','Mete el valor especial de cada opción y mira si alguna fila sale de las otras.'],
['1.05','Discutir un sistema',[32,11],'Decir si tiene una solución, infinitas o ninguna.','Busca el valor que hace proporcionales las filas. Con ese valor, compara también los términos independientes.'],
['1.06','Plantear y resolver un sistema',[32,12],'Los números que cumplen todas las ecuaciones, o las ecuaciones que dicen lo mismo que el texto.','Mete cada opción en las ecuaciones. En cuanto falle una, fuera.'],
['2.01','Base e independencia',[33,4],'Vectores sin ninguno de sobra y en número justo: dos en el plano, tres en el espacio.','Cuenta cuántos hay. Después busca uno que sea múltiplo de otro o suma de los demás.'],
['2.02','Combinación lineal',[33,1],'Construir un vector sumando otros multiplicados por números.','Haz la cuenta de cada opción, empezando por la primera componente.'],
['2.03','Cambio de coordenadas',[33,7],'Los números que hay que poner delante de cada vector de la base para llegar al vector.','Multiplica cada coordenada por su vector y suma. Tiene que salir el del enunciado.'],
['2.04','Aplicación lineal',[33,8],'Pasar de la expresión con letras a la matriz, o al revés. Cada componente es una fila.','Mira solo la primera fila. Si falta una letra, tiene que haber un 0.'],
['2.05','Polinomio característico',[33,11],'El determinante de A menos λ en la diagonal.','En 2 × 2: el número de λ es la suma de la diagonal con el signo cambiado, y el último es el determinante.'],
['2.06','Valores propios',[33,12],'Los números que hacen 0 el polinomio característico.','Tienen que sumar lo mismo que la diagonal y multiplicar lo mismo que el determinante.'],
['2.07','Vectores propios',[33,13],'Vectores que, al multiplicarlos por A, solo se alargan o cambian de signo.','Multiplica A por cada vector. El bueno sale multiplicado por un número.'],
['2.08','Diagonalizar y matrices de transición',[33,14],'Saber si hay vectores propios suficientes, o qué ocurre a largo plazo.','Simétrica o con valores propios distintos: sí. En los repartos, comprueba que salen tantos como entran.'],
['3.01','Operar, componer e invertir funciones',[34,3],'Meter una función dentro de otra, o deshacer una función.','Prueba con un número fácil, como 1 o 0, en el enunciado y en cada opción.'],
['3.02','Dominio',[34,1],'Los números que se pueden poner en la x.','Prueba los números de los bordes. No se divide entre 0, no hay raíz de un negativo ni logaritmo de 0 o de un negativo.'],
['3.03','Rectas, parábolas, exponenciales y logaritmos',[34,5],'Reconocer la función o hallar un punto importante.','Mete los puntos del enunciado en cada opción.'],
['3.04','Polinomios: derivada y crecimiento',[36,0],'Derivar, y ver dónde la derivada es positiva o negativa.','Prueba en la derivada un número de cada zona.'],
['3.05','Límites',[34,10],'A qué número se acerca la función.','Pon en la calculadora un número muy cercano, o uno enorme si es en infinito.'],
['3.06','Continuidad',[34,13],'Que los trozos se unan sin salto.','Mete el punto del corte en los dos trozos. Tiene que dar lo mismo.'],
['4.01','Derivada en un punto',[35,3],'Primero derivar y después sustituir el número.','Con la calculadora: el valor un poco después, menos el valor en el punto, entre 0,001.'],
['4.02','Primitivas y áreas',[35,10],'El camino contrario a derivar. Con números arriba y abajo, un área.','Deriva cada opción. En las áreas, compara con un rectángulo y descarta las negativas.'],
['4.03','Recta tangente',[35,6],'La recta que toca la curva en el punto y lleva su misma pendiente.','Dos filtros: que pase por el punto y que su pendiente sea la derivada.'],
['4.04','Polinomio de Taylor',[35,7],'Una parábola que imita a la función cerca de un punto.','El número de x² tiene que ser la mitad de la segunda derivada.'],
['4.05','Elasticidad',[35,8],'Cuánto cambia la cantidad, en porcentaje, si el precio sube un 1 %.','Descarta las positivas. Después, precio por derivada entre cantidad.'],
['4.06','Extremos absolutos',[36,6],'El valor más alto o más bajo de un intervalo, contando los bordes.','Calcula la función en todos los puntos de las opciones y compara.'],
['4.07','Crecimiento y extremos locales',[36,2],'Dónde cambia de subir a bajar, o al revés.','La derivada tiene que ser 0 en el punto. Segunda derivada positiva, mínimo; negativa, máximo.'],
['4.08','Concavidad e inflexión',[36,4],'Dónde tiene forma de U, dónde de ∩ y dónde cambia.','Mete el punto en la segunda derivada: en la inflexión da 0.'],
['4.09','Optimizar costes, ingresos y beneficios',[36,7],'La cantidad, el precio o las proporciones que dan el mejor resultado.','Calcula el beneficio o el coste con cada opción. Fíjate en si piden cantidad, precio o importe.'],
['4.10','Plantear el problema',[36,9],'Pasar del texto a una función o a una ecuación.','Inventa un caso con números fáciles y mira qué opción da lo mismo.']];
const MABAS=['Una cuenta de las que aparecen dentro de los demás ejercicios.','Sustituye cada opción en el enunciado o calcula en decimales.'];
// Pistas propias de algunos apartados, cuando las del concepto se quedan generales. Clave: manual/apartado o identificador de la pregunta, que manda sobre el apartado.
const MAPIS={
'32/6':['Despejar una matriz desconocida.','Multiplica A por cada opción, en el orden del enunciado, y mira si sale B. Basta una casilla.'],
'32/7':['Cuántas filas aportan información nueva.','Mira si una fila es múltiplo de otra o suma de otras. En una 3 × 3, el determinante lo decide.'],
'32/9':['Pasar cada frase a una ecuación.','Inventa cantidades que cumplan la frase y mételas en cada opción.'],
'32/10':['Saber si tiene una solución, infinitas o ninguna.','Mira si una ecuación es múltiplo de la otra. Si lo es, comprueba si el número de la derecha también.'],
'32/13':['Hallar una sola letra del sistema.','Con una letra no puedes sustituir. Haz dos determinantes: el normal y el que lleva cambiada la columna de esa letra.'],
'32/14':['Escribir todas las soluciones con una letra libre, t.','Pon t = 1 en cada opción y mete esos números en las ecuaciones.'],
'32/15':['Hallar precios, cantidades o el beneficio.','Si piden precios, prueba cada opción con los datos de un mes. El beneficio es precio menos coste, por las unidades vendidas.'],
'33/5':['Saber qué conjuntos son subespacios.','Prueba el (0, 0, 0): tiene que cumplir. Y desconfía de cuadrados, productos y números sueltos.'],
'33/6':['Pasar de las coordenadas en B al vector normal.','Cada coordenada por su vector, y se suma. Calcula primero una sola componente.'],
'33/9':['Los vectores que la aplicación convierte en cero.','Mete cada opción en la función. La buena da cero en todas las componentes.'],
'33/15':['Saber cómo queda un reparto que cambia cada periodo.','Mira quién se queda y quién llega. A largo plazo, salen tantos como entran.'],
'34/4':['Deshacer una función.','Calcula f de un número fácil y mete el resultado en cada opción: tiene que devolverte el número.'],
'35/5':['Derivar cuando la y no está despejada.','No se comprueba a ojo. Deriva los dos lados y añade y′ cada vez que derives una y.'],
'35/13':['Volver del ritmo de cambio al total.','Deriva cada opción si son funciones. Si son números, es el área bajo el marginal.'],
'36/10':['Repartir un presupuesto entre dos cosas.','Primero descarta lo que se pase del presupuesto. Después calcula la producción con cada opción.'],
'36/11':['Hallar los números que faltan en una función.','Empieza por la pista con x = 0. Después mete las demás pistas en cada opción.'],
'36/12':['Leer la función en el dibujo.','Busca dónde deja de subir o de bajar: ahí la derivada es 0.'],
'x101-2':['Que la matriz sea igual a su traspuesta.','Compara las casillas que están a cada lado de la diagonal: tienen que ser iguales.'],
'x101-3':['Tamaños y orden al transponer un producto.','Escribe los tamaños seguidos. Los números de dentro tienen que coincidir y quedan los de fuera.'],
'x102-3':['Las normas del producto de matrices.','Escribe los tamaños seguidos y mira los de dentro. Recuerda que cambiar el orden cambia el resultado.'],
'x103-2':['Una sola casilla de la inversa.','No calcules la inversa entera: determinante pequeño, signo, y dividir entre el determinante grande. Se tachan la fila y la columna cambiadas.'],
'x103-3':['El valor que deja a la matriz sin inversa.','Mete cada opción y calcula el determinante. Buscas el que dé 0.'],
'x204-2':['Aplicar la función a un vector.','Cambia cada letra por su número, con paréntesis si es negativo. Empieza por la componente en la que difieren las opciones.'],
'x204-4':['Montar la función con lo que hace a (1, 0) y a (0, 1).','Mete (1, 0) en cada opción y mira si sale lo que dice el enunciado. Después, (0, 1).'],
'x204-5':['Reconocer una aplicación lineal.','Prueba el (0, 0): tiene que dar cero. Y descarta cuadrados, productos de letras y números sueltos.'],
'x206-3':['El número por el que se multiplica ese vector.','Multiplica A por el vector y mira cuántas veces más grande sale.'],
'x207-4':['Usar que A por v es el valor propio por v.','No hace falta conocer A. Multiplica el vector por su valor propio.'],
'x208-5':['La potencia de una matriz diagonal.','Se eleva cada número de la diagonal por separado.'],
'x301-2':['Un valor de una función compuesta.','Empieza por la de dentro. Lo que salga se mete en la de fuera.'],
'x301-6':['El valor de la función en un número.','Sustituye con paréntesis, sobre todo si el número es negativo.'],
'x303-3':['El punto más alto o más bajo de la parábola.','Mete la x de cada opción y mira si sale su altura. El signo de x² dice si es mínimo o máximo.'],
'x303-4':['Dónde vale 0 la función.','Mete cada número en la parábola: tiene que dar 0.'],
'x303-5':['El momento en que se alcanza una cantidad.','Pasa cada opción a decimales y métela en la función con la calculadora.'],
'x303-6':['Resolver una ecuación con logaritmo.','Mete cada opción en el logaritmo. Recuerda que el logaritmo de 1 es 0.'],
'x303-7':['Las unidades con las que no se gana ni se pierde.','Con cada opción calcula ingresos y costes. Tienen que ser iguales.'],
'x304-1':['La función que da el ritmo de cambio.','El exponente baja multiplicando y pierde uno. El número suelto desaparece.'],
'x304-3':['Los puntos en los que la función está plana.','Deriva y mete cada opción en la derivada: tiene que dar 0.'],
'x304-4':['La derivada de un producto.','Multiplica primero los paréntesis y deriva después. O prueba un número con la calculadora.'],
'x401-6':['Poner en palabras lo que dice una derivada.','La derivada habla de lo que añade una unidad más, no del total ni de la media.'],
'x403-2':['Relacionar la tangente con la función.','En el punto, la recta y la función valen lo mismo. La pendiente de la recta es la derivada.'],
'x404-3':['Usar el polinomio para aproximar.','Mete el número en el polinomio, término a término.'],
'x405-2':['Interpretar la elasticidad.','Quita el signo y compara con 1. Un cambio del 1 % en el precio cambia la cantidad ese porcentaje.'],
'x409-5':['Las cantidades con las que el beneficio es positivo.','Mete en el beneficio un número de cada intervalo y mira el signo.'],
'x410-5':['Traducir una frase a una ecuación.','Fíjate en qué función nombra: beneficio, coste, medio o marginal. Marginal lleva la derivada; medio, dividir entre las unidades.']};
// Una pregunta de examen resuelta mirando las opciones, para cada concepto. Sale en la chuleta.
// Formato: concepto ~ pregunta ~ opción ;; opción ;; opción ~ explicación. Si la explicación lleva cinco trozos, los tres del medio son lo que da cada opción.
const MAEJ=Object.fromEntries(String.raw`
1.01 ~ «¿Cuál es la traspuesta de $⟦2 5 1;0 3 4⟧$?» ~ $⟦2 0;5 3;1 4⟧$ ;; $⟦0 3 4;2 5 1⟧$ ;; $⟦2 5;1 0;3 4⟧$ ~ La matriz es 2 × 3, así que la respuesta tiene que ser 3 × 2: la **b)**, fuera. La primera fila (2, 5, 1) tiene que ser ahora la primera columna. Solo pasa en la **a)**.
1.02 ~ «¿Cuánto es $⟦1 2;3 0⟧·⟦4 1;2 5⟧$?» ~ $⟦8 11;12 3⟧$ ;; $⟦4 2;6 0⟧$ ;; $⟦7 8;17 4⟧$ ~ La casilla de arriba a la izquierda es distinta en las tres. Fila 1 por columna 1: $1·4 + 2·2 = 8$. Es la **a)**, y solo has calculado un número de cuatro.
1.03 ~ «¿Cuál es la inversa de $⟦3 2;4 3⟧$?» ~ $⟦3 −2;−4 3⟧$ ;; $⟦−3 2;4 −3⟧$ ;; $⟦3 2;4 3⟧$ ~ Multiplica la fila 1 de la matriz, (3, 2), por la columna 1 de cada opción. Tiene que dar 1. ;; $3·3 + 2·(−4) = 1$: sí. ;; $3·(−3) + 2·4 = −1$: no. ;; $3·3 + 2·4 = 17$: no. ;; Es la **a)**.
1.04 ~ «¿Para qué valor de $k$ tiene rango 1 la matriz $⟦2 k;6 9⟧$?» ~ 3 ;; 4 ;; 12 ~ Rango 1 quiere decir que una fila es múltiplo de la otra. Para pasar de 2 a 6 se multiplica por 3. Para que $k$ pase a 9 igual, $k$ tiene que ser 3. Es la **a)**.
1.05 ~ «El sistema $⟪x + 2y = 3;3x + ky = 9⟫$…» ~ tiene infinitas soluciones con $k = 6$ ;; no tiene ninguna con $k = 6$ ;; tiene infinitas con $k = 2$ ~ Con $k = 6$, la segunda ecuación es la primera multiplicada por 3. El 9 también es 3 por 3, así que las dos ecuaciones dicen lo mismo: hay infinitas soluciones. Es la **a)**.
1.06 ~ «Tres cafés y dos tostadas cuestan 9 €. Un café y cuatro tostadas, 8 €. ¿Cuánto vale cada cosa?» ~ café 2 € y tostada 1,50 € ;; café 1 € y tostada 3 € ;; café 3 € y tostada 0 € ~ Las tres cumplen lo de los 9 €. Prueba la segunda frase, que tiene que dar 8. ;; $2 + 4·1,50 = 8$: sí. ;; $1 + 4·3 = 13$: no. ;; $3 + 4·0 = 3$: no. ;; Es la **a)**.
2.01 ~ «¿Qué vectores forman una base de $ℝ^3$?» ~ (1, 0, 2) y (0, 1, 1) ;; (1, 0, 0), (0, 2, 0) y (1, 2, 0) ;; (1, 0, 0), (0, 2, 0) y (0, 1, 3) ~ Hacen falta tres vectores, así que la **a)**, fuera. En la **b)**, el último es la suma de los otros dos: sobra. Es la **c)**.
2.02 ~ «¿Qué números cumplen $a·(1, 2) + b·(3, 0) = (8, 4)$?» ~ $a = 2$ y $b = 2$ ;; $a = 5$ y $b = 1$ ;; $a = 4$ y $b = 2$ ~ La primera componente, $a + 3b$, tiene que dar 8. La segunda, $2a$, tiene que dar 4. ;; $2 + 6 = 8$ y $2·2 = 4$: cumple las dos. ;; $5 + 3 = 8$, pero $2·5 = 10$: no. ;; $4 + 6 = 10$: no. ;; Es la **a)**.
2.03 ~ «¿Qué coordenadas tiene (5, 1) en la base formada por (1, 1) y (1, −1)?» ~ (3, 2) ;; (5, 1) ;; (2, 3) ~ Cada coordenada multiplica a su vector y se suma. Tiene que salir (5, 1). ;; $3·(1, 1) + 2·(1, −1) = (5, 1)$: sí. ;; $5·(1, 1) + 1·(1, −1) = (6, 4)$: no. ;; $2·(1, 1) + 3·(1, −1) = (5, −1)$: no. ;; Es la **a)**.
2.04 ~ «¿Qué matriz tiene $f(x, y) = (2x − y, 3y)$?» ~ $⟦2 −1;0 3⟧$ ;; $⟦2 0;−1 3⟧$ ;; $⟦2 −1;3 0⟧$ ~ La primera fila son los números de $2x − y$: 2 y −1. La **b)**, fuera. En $3y$ no hay $x$, así que la segunda fila empieza por 0. Es la **a)**.
2.05 ~ «¿Cuál es el polinomio característico de $⟦4 1;2 3⟧$?» ~ $λ^2 − 7λ + 10$ ;; $λ^2 + 7λ + 10$ ;; $λ^2 − 7λ + 14$ ~ La diagonal suma 7 y se pone con el signo cambiado: −7. La **b)**, fuera. El determinante es $12 − 2 = 10$. Es la **a)**.
2.06 ~ «¿Cuáles son los valores propios de $⟦4 1;2 3⟧$?» ~ 5 y 2 ;; 4 y 3 ;; −5 y −2 ~ Tienen que sumar 7, como la diagonal: la **c)**, fuera. Y multiplicar 10, como el determinante. En la **a)**, $5·2 = 10$; en la **b)**, $4·3 = 12$. Es la **a)**.
2.07 ~ «¿Qué vector es propio de $⟦4 1;2 3⟧$?» ~ (1, 1) ;; (1, 0) ;; (1, 2) ~ Multiplica la matriz por cada vector. El bueno sale multiplicado por un número. ;; (1, 1) pasa a (5, 5), que es 5 veces (1, 1): sí. ;; (1, 0) pasa a (4, 2): no es múltiplo. ;; (1, 2) pasa a (6, 8): no es múltiplo. ;; Es la **a)**.
2.08 ~ «Cada mes, el 10 % de los clientes de A se pasa a B y el 30 % de los de B se pasa a A. ¿Qué parte tendrá A a largo plazo?» ~ 75 % ;; 25 % ;; 50 % ~ A la larga tienen que salir tantos como entran. Con el 75 %, A pierde el 10 % de 75, que es 7,5, y gana el 30 % de 25, que también es 7,5. Es la **a)**.
3.01 ~ «Si $f(x) = x^2 + 1$ y $g(x) = x + 2$, ¿cuánto es $f(g(x))$?» ~ $x^2 + 4x + 5$ ;; $x^2 + 3$ ;; $x^2 + 5$ ~ Prueba con $x = 1$. Primero la de dentro: $g(1) = 3$. Después la de fuera: $f(3) = 10$. Ahora pon $x = 1$ en cada opción. ;; $1 + 4 + 5 = 10$: sí. ;; $1 + 3 = 4$: no. ;; $1 + 5 = 6$: no. ;; Es la **a)**.
3.02 ~ «¿Cuál es el dominio de $[√(x − 2)/x − 5]$?» ~ $x ≥ 2$, menos el 5 ;; $x > 2$ ;; $x ≥ 5$ ~ Prueba los bordes. Con 2 sale $√(0)$ entre −3, que es 0: el 2 vale, y solo lo incluye la **a)**. Con 5 se divide entre 0, así que el 5 no vale, y la **a)** lo quita. Es la **a)**.
3.03 ~ «¿Qué recta pasa por (1, 5) y (3, 9)?» ~ $y = 2x + 3$ ;; $y = 4x + 1$ ;; $y = 2x + 5$ ~ Con $x = 1$ tiene que salir 5 y con $x = 3$, 9. ;; Salen 5 y 9: sí. ;; Salen 5 y 13: no. ;; Salen 7 y 11: no. ;; Es la **a)**.
3.04 ~ «¿Dónde decrece $f(x) = x^3 − 12x$?» ~ entre −2 y 2 ;; para $x > 2$ ;; para $x < −2$ ~ Decrece donde la derivada es negativa. La derivada es $3x^2 − 12$. Prueba un número de cada opción. ;; Con 0 da −12: negativa, baja. ;; Con 3 da 15: sube. ;; Con −3 da 15: sube. ;; Es la **a)**.
3.05 ~ «¿A qué se acerca $[x^2 − 9/x − 3]$ cuando $x$ se acerca a 3?» ~ 6 ;; 0 ;; 3 ~ No puedes poner 3, porque se divide entre 0. Pon 3,001 en la calculadora: sale 6,001. Se acerca a 6. Es la **a)**.
3.06 ~ «Una función vale $x + k$ antes de 2 y $x^2 + 1$ desde 2. ¿Con qué $k$ es continua?» ~ 3 ;; 1 ;; 5 ~ En 2, el segundo trozo vale $2^2 + 1 = 5$. El primero tiene que llegar a la misma altura: $2 + k = 5$. Es la **a)**.
4.01 ~ «Si $f(x) = x^3 − 2x$, ¿cuánto vale $f'(2)$?» ~ 10 ;; 4 ;; 12 ~ Con la calculadora: $f(2,001) = 4,010006$ y $f(2) = 4$. Se restan y se divide entre 0,001: sale 10,006, casi 10. Es la **a)**. El 4 de la **b)** es la altura, no la pendiente.
4.02 ~ «¿Cuál es una primitiva de $6x^2 + 4$?» ~ $2x^3 + 4x$ ;; $12x$ ;; $3x^3 + 4x$ ~ Deriva cada opción. Tiene que salir $6x^2 + 4$. ;; Su derivada es $6x^2 + 4$: sí. ;; Su derivada es $12$: no. ;; Su derivada es $9x^2 + 4$: no. ;; Es la **a)**.
4.03 ~ «¿Cuál es la recta tangente a $f(x) = x^2$ en $x = 3$?» ~ $y = 6x − 9$ ;; $y = 6x + 9$ ;; $y = 3x$ ~ Tiene que pasar por (3, 9) y tener pendiente $f'(3) = 2·3 = 6$. ;; Con $x = 3$ da 9 y su pendiente es 6: sí. ;; Con $x = 3$ da 27: no. ;; Con $x = 3$ da 9, pero su pendiente es 3: no. ;; Es la **a)**.
4.04 ~ «¿Cuál es el polinomio de Taylor de grado 2 de $e^{2x}$ en 0?» ~ $1 + 2x + 2x^2$ ;; $1 + 2x + 4x^2$ ;; $1 + x + [1/2]x^2$ ~ La segunda derivada es $4e^{2x}$ y en 0 vale 4. El número que acompaña a $x^2$ es la mitad: 2. Es la **a)**. La **b)** se olvida de dividir entre 2.
4.05 ~ «Si $q = 100 − 2p$, ¿qué elasticidad hay cuando $p = 30$?» ~ −1,5 ;; 1,5 ;; −0,67 ~ Si sube el precio, se vende menos: la positiva, la **b)**, fuera. A 30 € se venden 40. La cuenta es $−2·[30/40] = −1,5$. Es la **a)**.
4.06 ~ «¿Dónde está el máximo absoluto de $f(x) = x^2 − 4x$ entre 0 y 5?» ~ en 0 ;; en 2 ;; en 5 ~ Calcula la altura en los tres puntos y quédate con la mayor. ;; $f(0) = 0$. ;; $f(2) = −4$. ;; $f(5) = 5$: la mayor. ;; Es la **c)**, que es un borde. En 2 la derivada es 0, pero ahí está el mínimo.
4.07 ~ «¿Dónde tiene un mínimo local $f(x) = x^3 − 3x^2$?» ~ en 2 ;; en 0 ;; en 3 ~ La primera derivada, $3x^2 − 6x$, tiene que valer 0. La segunda, $6x − 6$, tiene que ser positiva. ;; La primera da 0 y la segunda, 6: sí. ;; La primera da 0, pero la segunda da −6: es un máximo. ;; La primera da 9: no. ;; Es la **a)**.
4.08 ~ «¿Dónde está el punto de inflexión de $f(x) = x^3 − 6x^2$?» ~ en 2 ;; en 4 ;; en 0 ~ La segunda derivada es $6x − 12$. En la inflexión vale 0. ;; Con 2 da 0: sí. ;; Con 4 da 12: no. ;; Con 0 da −12: no. ;; Es la **a)**. En 0 y en 4 se anula la primera derivada, que es otra pregunta.
4.09 ~ «El precio es $50 − q$ y el coste, $10q + 100$. ¿Con qué cantidad se gana más?» ~ 20 ;; 25 ;; 40 ~ Calcula el beneficio con cada una: precio por cantidad, menos el coste. ;; $30·20 − 300 = 300$: el mayor. ;; $25·25 − 350 = 275$. ;; $10·40 − 500 = −100$. ;; Es la **a)**.
4.10 ~ «Un hotel llena 80 habitaciones a 60 €. Por cada euro que sube, pierde 2 habitaciones. ¿Qué ingresa si sube $x$ euros?» ~ $(60 + x)·(80 − 2x)$ ;; $(60 + x)·(80 − x)$ ;; $(60 − 2x)·(80 + x)$ ~ Inventa una subida de 10 €: cobra 70 € y llena 60 habitaciones, o sea 4.200 €. Pon $x = 10$ en cada opción. ;; $70·60 = 4.200$: sí. ;; $70·70 = 4.900$: no. ;; $40·90 = 3.600$: no. ;; Es la **a)**.
`.trim().split('\n').map(l=>{const [c,q,o,r]=l.split(' ~ '),abc=v=>v.map((z,i)=>'abc'[i]+') '+z),p=r.split(' ;; ');return[c,[q,...abc(o.split(' ;; ')),p[0],...abc(p.slice(1,4)),...p.slice(4)]]}));
