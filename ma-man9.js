// Chuleta de Fundamentos de matemáticas: método de test, mapa de conceptos, fórmulas, parejas y plan. Mismas marcas que los demás resúmenes.
// Las tablas de los apartados «Fórmulas» generan además tarjetas de memoria.
MAN[39]=String.raw`
# 1 | Cómo sacar los puntos
## Método 1 | Lo primero, mirar las opciones | 3
En un test, la respuesta correcta está escrita en la hoja. Muchas veces no hace falta resolver: basta con **comprobar**.
1. Lee qué te piden: ¿un número, un punto, un intervalo, una función?
2. Mira en qué se **diferencian** las tres opciones.
3. Busca la prueba más corta que las separe.
4. Si no la hay, haz la cuenta.
> «¿Cuál es la solución del sistema?». Metes cada opción en las ecuaciones. No resuelves nada.
> «¿Qué matriz es A·B?». Calculas **una casilla** en la que las opciones sean distintas.
> «¿Qué número es la derivada en 2?». Lo aproximas con la calculadora.
! Comprobar solo sirve si pruebas en el **enunciado**, no en una ecuación tuya que puede estar mal copiada.
? ¿Qué haces antes de calcular nada? :: Mirar en qué se diferencian las opciones.

## Método 2 | Las cinco pruebas | 3
### Sustituir
Metes la opción en el enunciado y miras si cumple todo lo que dice. Vale para sistemas, valores propios y puntos en los que la derivada es 0.
> ¿Es (3, 2) la solución de $x + y = 5$ y $x − y = 1$? $3 + 2 = 5$ y $3 − 2 = 1$. Cumple las dos: sí.
### Deshacer
Haces la cuenta contraria y miras si vuelves al enunciado. Las primitivas se derivan, las inversas se multiplican y las funciones inversas se componen.
> ¿Es $x^3$ una primitiva de $3x^2$? Derivas $x^3$ y sale $3x^2$: sí.
### Probar un número
Cuando las opciones son fórmulas, pones el mismo número en el enunciado y en cada una. Vale para composiciones, derivadas y límites.
> ¿$(x + 1)^2$ es $x^2 + 1$ o $x^2 + 2x + 1$? Con $x = 1$, el enunciado da 4. Las opciones dan 2 y 4: es la segunda.
### Mirar el borde
Pruebas justo el número en el que cambia algo. Vale para dominios, intervalos y parámetros.
> ¿El dominio de $√(x − 3)$ es $x > 3$ o $x ≥ 3$? Con 3 sale $√(0) = 0$, que se puede calcular. El 3 entra: es $x ≥ 3$.
### Descartar por sentido
Buscas lo que no puede ser: un área negativa, una elasticidad positiva en una demanda normal, una matriz de otro tamaño.
> Multiplicas una matriz 2 × 3 por una 3 × 1. El resultado es 2 × 1. Toda opción de otro tamaño está mal, sin hacer ninguna cuenta.
~ **SDPMD**: sustituyo, deshago, pruebo, miro el borde y descarto.
? ¿Cómo compruebas una primitiva? :: Derivando cada opción.

## Método 3 | Qué basta con comprobar y qué hay que saber | 3
La lista oficial tiene 30 conceptos. No hacen falta 30 técnicas: con las cinco pruebas, saber **derivar** y saber hacer **determinantes** se llega a casi todo. Este reparto es orientativo y está hecho para esta app.
### Se sacan con las pruebas: unos 17
Transponer, operar con matrices, inversa, plantear un sistema, combinación lineal, coordenadas, aplicación lineal, vectores propios, composición de funciones, dominio, rectas y curvas, límites, continuidad, derivada en un punto, extremos absolutos, optimizar y plantear un problema.
Aquí hace falta poco más que **sustituir sin equivocarse con los signos** y saber multiplicar una fila por una columna.
### Piden derivar: unos 7
Crecimiento de un polinomio, primitivas, recta tangente, Taylor, elasticidad, extremos locales y concavidad.
Es una sola habilidad que sirve para siete conceptos. Por eso conviene aprenderla **antes** que los determinantes.
### Piden determinantes y alguna regla: unos 6
Rango, discutir un sistema, bases, polinomio característico, valores propios y diagonalizar.
La pregunta de fondo es casi siempre la misma: **¿el determinante es 0?**
### En qué orden estudiarlo
1. **Signos, fracciones y calculadora.** Está en el resumen 1. Un truco bien elegido con un signo mal hecho da un fallo, y resta.
2. **Las cinco pruebas**, con preguntas de test y pistas. Antes de calcular, di qué prueba usarías.
3. **Derivar.** Resumen 5, apartados de las reglas.
4. **Determinantes.** Resumen 2.
! Las pruebas por sí solas se quedan justas. Con 17 aciertos y lo demás en blanco saldría un 5,7, pero solo si no fallas ninguna y si sale una pregunta de cada concepto, y eso no está asegurado.
? ¿Qué cuenta conviene aprender primero, derivar o los determinantes? :: Derivar: aparece en más conceptos.

## Tiempo | 150 minutos para 30 preguntas | 3
Son 5 minutos por pregunta. No las hagas todas al mismo ritmo.
| Parte | Minutos | Qué haces |
| Primera vuelta | 65 | Las que salen comprobando las opciones |
| Segunda vuelta | 55 | Las que piden una cuenta larga |
| Repaso | 30 | Signos, lo que preguntan y las que faltan |
! Si a los **3 minutos** no ves el camino, marca la pregunta y sigue. Volver con otras diez hechas cambia mucho.
+ Un acierto suma **1** y un fallo resta **0,5**. A ciegas ni ganas ni pierdes. En cuanto descartas **una** opción, compensa contestar.
> Para un 5 hacen falta 15 puntos: 20 aciertos y 10 fallos, o 18 aciertos, 6 fallos y 6 en blanco.
Puedes tener calculadora científica (la tuya o la de Canvas), 5 hojas en blanco y bolígrafos. **No** hay formulario: esta chuleta es para antes del examen.

## Errores | Los que más puntos cuestan | 3
1. El **signo**: $−(−3)$ es $+3$, y $(−3)^2$ es 9.
2. Contestar el **lugar** cuando piden el **valor**, o la cantidad cuando piden el precio.
3. Dividir entre $x$ y perder la solución **0**.
4. Olvidar los **bordes** en los extremos absolutos.
5. No dar la **vuelta** a la desigualdad al dividir entre un negativo.
6. En Taylor, no dividir entre **2** la segunda derivada.
7. Poner los vectores de la base en **filas**. Van en columnas.
8. Creer que $[0/0]$ es 0 o que no existe. Quiere decir: **simplifica**.
9. Quitar del dominio lo que hace 0 el **numerador**.
10. Dar por buena la **primera** opción que cumple una ecuación, sin probar las demás.

# 2 | Qué hago si me piden…
## Mapa 1 | Matrices y sistemas | 3
${MACON.slice(0,6).map(c=>`### ${c[1]}\n${c[3]} **Mira:** ${c[4]}\n> ${MAEJ[c[0]].join('\n> ')}`).join('\n')}
? ¿Cómo sabes rápido si una inversa es buena? :: Multiplico una fila de A por una columna de la opción: da 1 en la misma posición y 0 en las demás.

## Mapa 2 | Vectores y valores propios | 3
${MACON.slice(6,14).map(c=>`### ${c[1]}\n${c[3]} **Mira:** ${c[4]}\n> ${MAEJ[c[0]].join('\n> ')}`).join('\n')}
? ¿Cómo descartas valores propios sin hacer el polinomio? :: Suman la diagonal y multiplican el determinante.

## Mapa 3 | Funciones y límites | 3
${MACON.slice(14,20).map(c=>`### ${c[1]}\n${c[3]} **Mira:** ${c[4]}\n> ${MAEJ[c[0]].join('\n> ')}`).join('\n')}
? ¿Qué tres cosas están prohibidas en un dominio? :: Dividir entre 0, la raíz de un negativo y el logaritmo de 0 o de un negativo.

## Mapa 4 | Derivadas y optimización | 3
${MACON.slice(20).map(c=>`### ${c[1]}\n${c[3]} **Mira:** ${c[4]}\n> ${MAEJ[c[0]].join('\n> ')}`).join('\n')}
? ¿Qué dos filtros usas en una recta tangente? :: Que pase por el punto y que su pendiente sea la derivada.

# 3 | Fórmulas
## Fórmulas 1 | Matrices y vectores | 3
| Qué | Fórmula |
| Determinante 2 × 2 | $a·d − b·c$ |
| Inversa 2 × 2 | $[1/det]·⟦d −b;−c a⟧$ |
| Traspuesta de un producto | $(A·B)^t = B^t·A^t$ |
| Determinante de un producto | $det(A)·det(B)$ |
| Determinante de $k·A$, de tamaño $n$ | $k^n·det(A)$ |
| Una incógnita por Cramer | Determinante con la columna cambiada, entre el determinante de A |
| Una sola solución | Rangos iguales y tantos como incógnitas |
| Infinitas soluciones | Rangos iguales y menores que las incógnitas |
| Ninguna solución | Rangos distintos |
| De la base B a la canónica | Matriz con los vectores de B en columnas, por las coordenadas |
| De la canónica a B | La inversa de esa matriz, por el vector |
| Polinomio característico 2 × 2 | $λ^2 − "suma de la diagonal"·λ + det(A)$ |
| Vector propio | $A·v = λ·v$ |
| Reparto a largo plazo con dos grupos | Lo que entra, entre lo que entra más lo que sale |

## Fórmulas 2 | Funciones | 3
| Qué | Fórmula |
| Ecuación de segundo grado | $x = [−b ± √(b^2 − 4ac)/2a]$ |
| Pendiente con dos puntos | $[y_2 − y_1/x_2 − x_1]$ |
| Vértice de una parábola | $x = [−b/2a]$ |
| Cuadrado de una suma | $(a + b)^2 = a^2 + 2ab + b^2$ |
| Logaritmo de un producto | $ln(a·b) = ln(a) + ln(b)$ |
| Logaritmo de una potencia | $ln(a^n) = n·ln(a)$ |
| $ln(1)$ y $e^0$ | 0 y 1 |
| Suma geométrica infinita, con razón entre −1 y 1 | $[a/1 − r]$ |

## Fórmulas 3 | Derivadas e integrales | 3
| Qué | Fórmula |
| Derivada de $x^n$ | $n·x^{n−1}$ |
| Derivada de $e^{g(x)}$ | $g'(x)·e^{g(x)}$ |
| Derivada de $ln(g(x))$ | $[g'(x)/g(x)]$ |
| Derivada de un producto | $f'·g + f·g'$ |
| Derivada de un cociente | $[f'·g − f·g'/g^2]$ |
| Recta tangente en $a$ | $y = f(a) + f'(a)·(x − a)$ |
| Taylor de grado 2 en $a$ | $f(a) + f'(a)·(x − a) + [f''(a)/2]·(x − a)^2$ |
| Elasticidad de la demanda | $q'(p)·[p/q]$ |
| Primitiva de $x^n$ | $[x^{n+1}/n + 1] + C$ |
| Primitiva de $[1/x]$, con $x > 0$ | $ln(x) + C$ |
| Primitiva de $e^{kx}$ | $[e^{kx}/k] + C$ |
| Integral entre $a$ y $b$ | Primitiva en $b$ menos primitiva en $a$ |

## Fórmulas 4 | Optimización | 3
| Qué | Condición |
| Crece | $f' > 0$ |
| Mínimo local | $f' = 0$ y $f'' > 0$ |
| Máximo local | $f' = 0$ y $f'' < 0$ |
| Convexa, forma de U | $f'' > 0$ |
| Punto de inflexión | $f''$ cambia de signo |
| Beneficio | Precio por cantidad, menos coste |
| Beneficio máximo | $B' = 0$, es decir, ingreso marginal igual a coste marginal |
| Coste medio mínimo con $C = ax^2 + bx + c$ | $x = √(c/a)$ |
| Reparto del presupuesto con $x^a·y^b$ | En $x$, $[a/a + b]$ del dinero; en $y$, el resto |

# 4 | Lo que se confunde
## Parejas | Dos cosas que parecen la misma | 3
- __Incompatible e indeterminado.__ En los dos el determinante es 0. **Indeterminado** es repetir una ecuación, con infinitas soluciones. **Incompatible** es contradecirse, con ninguna.
- __$k ≠ 4$ y $k = 4$.__ «Compatible determinado» suele llevar **≠**. Los casos raros llevan **=**.
- __Valor propio y vector propio.__ El valor es un **número**; el vector, una **dirección**.
- __$f(g(x))$ y $g(f(x))$.__ Se empieza por la que está **pegada** a la $x$.
- __Inversa y uno partido por.__ $f^{−1}$ **deshace** la función. No es $[1/f]$.
- __Corte con el eje $x$ y con el eje $y$.__ En el eje $x$ la altura es 0: $f(x) = 0$. En el eje $y$ se sustituye **$x = 0$**.
- __Asíntota vertical y horizontal.__ La vertical es «**x** =» y sale del denominador. La horizontal es «**y** =» y sale del límite en infinito.
- __Punto donde $f = 0$ y punto donde $f' = 0$.__ En el primero **corta** el eje. En el segundo está **plana**.
- __Extremo local y absoluto.__ El local gana a sus **vecinos**. El absoluto gana a **todos**, y puede estar en un borde.
- __Ingreso máximo y beneficio máximo.__ El beneficio tiene en cuenta los **costes** y sale con menos unidades.
- __Coste medio y marginal.__ El medio divide el total entre las **unidades**. El marginal es la **derivada**.
? ¿En qué se distinguen incompatible e indeterminado? :: En los dos el determinante es 0. Incompatible se contradice; indeterminado repite una ecuación.

## Falsos | Frases que suenan bien y son falsas | 3
- «$A·B$ es igual que $B·A$». Casi nunca.
- «Si se repite un valor propio, no es diagonalizable». **Depende** de si hay vectores suficientes. Las simétricas siempre lo son.
- «Si $f' = 0$, hay un máximo o un mínimo». $x^3$ en 0 lo **desmiente**.
- «La derivada de un producto es el producto de las derivadas». Hay **dos** sumandos.
- «$ln(a + b) = ln(a) + ln(b)$». Eso vale para $a·b$.
- «Tres vectores de $ℝ^3$ siempre forman base». Solo si su determinante **no es 0**.
- «Un sistema con más incógnitas que ecuaciones tiene infinitas soluciones». También puede ser **incompatible**.

# 5 | Plan
## Plan | De cero al examen, si las matemáticas se te resisten | 3
Cada día, menos de una hora. Las horas son una estimación mía, no un dato oficial.
1. **Días 1 a 3.** Resumen 1 entero. Tanda de test de ese tema hasta que las cuentas salgan sin pensar. Es la base de todo lo demás.
2. **Días 4 a 7.** Resumen 2. Primero solo «Mirando las opciones» y test; después «Haciendo la cuenta».
3. **Días 8 a 11.** Resumen 3.
4. **Días 12 a 15.** Resumen 4.
5. **Días 16 a 19.** Resumen 5.
6. **Días 20 a 23.** Resumen 6.
7. **Días 24 a 28.** Un simulacro cada día. Después, «Repasar fallos» y el apartado de cada fallo.
### Si solo tienes una semana
Estudia de cada tema los apartados de **prioridad alta** y solo la vía de las opciones. Empieza por lo que más rápido se comprueba: sistemas, inversa, valores y vectores propios, dominio, límites, primitivas, tangente y extremos absolutos.
### La noche antes
Esta chuleta, las tarjetas de fórmulas y el esquema general. Nada nuevo.
+ En el examen, empieza por las que sepas comprobar. **Cada una son dos minutos** y te dan calma para el resto.
`;
