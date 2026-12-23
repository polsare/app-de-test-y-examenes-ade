// Explicación completa de Microeconomía, manual 2. Mismas marcas que mi-fon1.js.
FON[12]=String.raw`
## 0
Piensa en alguien a quien le tocan 300.000 € y quiere gastarlos en coches para la familia y en apartamentos en la playa. Le ayudas a decidir igual que lo haría un economista: primero preguntas qué le gusta, luego miras hasta dónde le llega el dinero y al final cruzas las dos cosas.
### Para qué sirven las tres hipótesis
| Hipótesis | Si no la pusiéramos |
| Gasta todo | Habría que estudiar también el ahorro, que es consumo futuro |
| Dos bienes | No se podría dibujar. El resultado con muchos bienes es el mismo: la utilidad marginal por euro se iguala en todos |
| Precio aceptante | Habría que negociar cada precio. En la vida real solo influye en el precio quien compra una parte enorme del mercado |
El truco habitual es llamar x al bien que interesa e y a «todo lo demás».
### También vale para decisiones ambientales
Elegir entre bici eléctrica y abono de transporte, o entre dos parques naturales, es el mismo problema: unos gustos, una renta y unos precios. Los gustos incluyen valores: a alguien puede darle utilidad comprar un producto porque contamina menos.

## 1
Colocar cestas en orden exige que las preferencias sean razonables. Se suelen pedir tres cosas:
- **Completas:** ante dos cestas, sabes decir cuál prefieres o si te dan igual.
- **Transitivas:** si prefieres A a B y B a C, prefieres A a C. Sin esto no se podría hacer una lista ordenada.
- **Más es mejor:** a igualdad de un bien, más del otro gusta más.
> Restaurante y cine. A = (15 cenas, 10 películas). B = (12, 8) es peor: tiene menos de todo. C = (18, 10) es mejor. D = (10, 16) no se puede ordenar sin preguntarte.
Mirando el gráfico, las cestas que te dan igual que A **solo** pueden estar en los cuadrantes «depende»: arriba a la izquierda y abajo a la derecha. Por eso la curva de indiferencia que pasa por A baja de izquierda a derecha.

## 2
### Construir una curva de indiferencia
Estás en la playa y vas al bar a por helados y bebidas. Con 4 helados y 4 bebidas todos contentos. ¿Qué otras combinaciones os dejarían igual?
| Helados | Bebidas | Compensación |
| 4 | 4 | Punto de partida |
| 3 | 5,3 | Pierdes 1 helado: hace falta algo más de 1 bebida |
| 2 | 8 | Pierdes otro: hacen falta casi 3 más |
| 1 | 16 | Pierdes el penúltimo: hacen falta 8 más |
Los números salen de $U=xy=16$. Cuantos menos helados quedan, más bebidas hacen falta por cada uno. Esa es la razón de la **convexidad**. Si la curva fuera cóncava, estarías cada vez más dispuesto a desprenderte de lo que casi no tienes: no es lo normal.
La convexidad también dice que gustan las cestas **variadas**. La cesta media entre (2, 8) y (8, 2) es (5, 5), con utilidad 25, mejor que las dos.
### Lo que se suele confundir
| Curva de indiferencia | Recta de balance |
| Une cestas que **gustan** igual | Une cestas que **cuestan** igual |
| Depende de los gustos | Depende de precios y renta |
| Su pendiente es la RMS | Su pendiente es el cociente de precios |
| Hay infinitas | Hay una para cada renta y precios |
! «Todos los puntos de una curva de indiferencia están al alcance del consumidor» es falso. Muchos cuestan más que su renta.

## 3
### Sustitutivos perfectos
Una persona quiere hacer excursiones y le da exactamente igual ir a un parque o a otro. Solo cuenta el total: $U=x+y$. Con (4, 0), (2, 2) o (0, 4) está igual. La curva es una recta de pendiente −1. Si una excursión larga le vale como dos cortas, $U=2x+y$ y la pendiente es −2.
### Complementarios perfectos
Una bici eléctrica sin carril seguro sirve de poco, y un carril sin bici, tampoco. Partiendo de la proporción justa, añadir solo una de las dos cosas **no aumenta** la utilidad: por eso la curva es primero vertical y luego horizontal.
> Un trío de amigos hace bocadillos: dos rebanadas (R) y una loncha (L). $U=min(R/2, L)$. Con 10 rebanadas y 3 lonchas: min(5, 3) = **3** bocadillos. Sobran 4 rebanadas, que no valen nada.
### Cómo escribir la función «min» sin equivocarse
1. Escribe la receta: 2 R por cada 1 L.
2. Divide cada bien por lo que se gasta en una unidad: $R/2$ y $L/1$.
3. El **menor** de los dos números es lo que limita.
! Error típico: escribir $min(2R, L)$ porque «hacen falta dos rebanadas». Comprueba con la receta: con R = 2 y L = 1 tiene que salir 1.
### Entre los dos extremos
La mayoría de los bienes está en medio: curvas convexas suaves. Cuanto más se parecen a rectas, más fácil es sustituir un bien por otro y mayor es el efecto sustitución al cambiar un precio. En los complementarios perfectos el efecto sustitución es **cero**: todo es efecto renta.

## 4
Imagina que I₁ e I₂ se cortan en A. En I₁ está B = (9; 2,2). En I₂ está C = (9; 3,2). Las dos tienen 9 unidades de x.
- Por estar en la misma curva que A, B da igual que A.
- Por estar en la misma curva que A, C da igual que A.
- Si a A le da igual B y a A le da igual C, a B le tiene que dar igual C (transitividad).
- Pero C tiene lo mismo de x y más de y. Si más es mejor, C gana a B.
Las dos últimas líneas no pueden ser ciertas a la vez. Por tanto, el dibujo de partida es imposible. Es una demostración por **contradicción**: supones lo contrario y llegas a un absurdo.
+ Fíjate en qué supuestos usa: que las preferencias son transitivas y que más es mejor. Nombrarlos sube la respuesta de correcta a completa.

## 5
### Por qué basta el orden
Las posiciones de una carrera (1.º, 2.º, 3.º) dicen quién gana sin decir por cuántos segundos. Para predecir qué comprará alguien basta con saber qué cesta va primera. La intensidad no hace falta.
Por eso $U=xy$, $U=10xy$ y $U=x^{1/2}y^{1/2}$ son **los mismos gustos**: sus curvas de indiferencia tienen la misma forma y solo cambia la etiqueta. Su RMS también es la misma, $y/x$, y por tanto eligen lo mismo.
### Qué transformaciones valen
| Transformación | ¿Conserva el orden? |
| Multiplicar por un número positivo | Sí |
| Sumar una constante | Sí |
| Elevar al cuadrado o hacer la raíz (con U positiva) | Sí |
| Multiplicar por −1 | **No**: da la vuelta a la lista |
> Comprobación rápida: si te dan dos funciones y te preguntan si representan los mismos gustos, calcula la RMS de cada una. $U=x^2y$ y $U=xy$ tienen $2y/x$ e $y/x$: **no** son los mismos gustos.
### Un poco de historia
En el siglo XIX se pensaba que habría un aparato para medir la felicidad en unidades. A principios del XX, Pareto mostró que todo el análisis del consumidor se sostiene solo con el orden. Es un avance porque pide menos: no hay que creer que la satisfacción se puede medir ni comparar entre personas.

## 6
### Leer la RMS
Decir «RMS = 2 en esta cesta» es decir: «aquí, por una unidad más de x, daría dos de y y me quedaría igual». En otra cesta de la misma curva el número es otro.
Entre dos puntos separados se calcula con incrementos: si de (2, 6) a (3, 4) pierdes 2 bebidas por un helado, la RMS media es 2/1 = **2**. En un punto exacto se usa la derivada, que es la pendiente de la recta tangente.
### De dónde sale el cociente de utilidades marginales
Si te mueves por la curva, la utilidad no cambia: lo que pierdes con un bien lo ganas con el otro.
$$ UMg_x·Δx+UMg_y·Δy=0 ⟹ -[Δy/Δx]=[UMg_x/UMg_y]
### Ejemplo completo
> $U=x^2y$ en (3, 6). $UMg_x=2xy=36$; $UMg_y=x^2=9$. RMS = 36/9 = **4**. Con la fórmula corta: $2y/x=12/3=4$.
> $U=10x^{1/2}y^{1/2}$. $UMg_x=5x^{-1/2}y^{1/2}$; $UMg_y=5x^{1/2}y^{-1/2}$. Al dividir, los 5 se van y los exponentes se restan: $y^{1/2+1/2}/x^{1/2+1/2}=y/x$.
### Simplificar potencias sin perderse
- $x^2/x=x$; $x/x^2=1/x$; $x^3/x^2=x$.
- $x^{-1/2}=1/√(x)$. Si está en el numerador con exponente negativo, pasa abajo con exponente positivo.
! El signo: la curva baja, así que la pendiente es negativa. La RMS se da en **valor absoluto** y se iguala a $p_x/p_y$ sin signo.

## 7
La derivada responde a la pregunta «si x aumenta una pizca, ¿cuánto cambia el resultado?». En economía lleva apellido **marginal**: utilidad marginal, coste marginal, ingreso marginal.
### Dónde aparece en la asignatura
| Concepto | Derivada de… | Manual |
| Elasticidad en un punto | La cantidad respecto al precio | 1 |
| Utilidad marginal | La utilidad respecto a un bien | 2 |
| Coste marginal | El coste total respecto a la cantidad | 3 |
| Ingreso marginal | El ingreso total respecto a la cantidad | 4 |
### Práctica resuelta
| Función | Derivada | Paso |
| $q=100-2p$ | $-2$ | La constante desaparece |
| $CT=5q^2+20q+80$ | $10q+20$ | Baja el exponente y resta uno |
| $IT=54q-2q^2$ | $54-4q$ | |
| $CMe=[100/q]+10+q$ | $-[100/q^2]+1$ | $100/q=100q^{-1}$ |
| $U=x^3y$ respecto a x | $3x^2y$ | y es una constante que multiplica |
| $U=x^3y$ respecto a y | $x^3$ | $x^3$ es la constante |
### Máximos y mínimos en tres pasos
1. Deriva e iguala a **cero**.
2. Despeja.
3. Comprueba con la segunda derivada: negativa, máximo; positiva, mínimo.
> $IT=54q-2q^2$: $54-4q=0$, q = 13,5. La segunda derivada es −4: es un máximo.
### La recta tangente como aproximación
Cerca de un punto, una curva se parece a su tangente. Para $f(x)=x^2$ en $a=3$: $f(3)=9$ y $f'(3)=6$, así que $f(3,1)≈9+6·0,1=9,6$. El valor real es 9,61. Si añades el término de segundo grado, $[1/2]·2·0,1^2=0,01$, sale **exacto**, porque la función ya es de grado 2.

## 8
### Por qué el mercado no pone precio al aire
Nadie puede vender aire limpio solo a quien paga, así que no aparece un precio. Que no tenga precio no quiere decir que no tenga valor: las personas sacrifican dinero y tiempo por él.
### Pagar por mejorar o cobrar por empeorar
Las dos disposiciones miden lo mismo desde lados opuestos y no suelen coincidir. Lo que puedes **pagar** está limitado por tu renta; lo que **pedirías** por perder algo que ya tienes, no. Por eso la compensación exigida suele salir mayor.
| Método | Ventaja | Inconveniente |
| Reveladas | Son decisiones reales, con dinero real | Solo capta a quien usa el bien |
| Declaradas | Mide también el valor de lo que no se usa (saber que existe un bosque) | La gente puede exagerar: contestar no cuesta |
### Ejercicio modelo
Un barrio tiene calidad del aire Q = 4 y silencio S = 2 horas. Con $U=Q·S$, U = 8. Una obra sube el silencio a 3 horas.
1. Utilidad nueva: 4 · 3 = 12.
2. Mejora: 12 − 8 = 4.
3. Con 50 € por unidad de utilidad: 4 · 50 = **200 €** de disposición a pagar por persona.
4. Para decidir la obra, se suma lo de **todo** el barrio y se compara con el coste.
| Cesta (Q, S) | (5, 2) | (4, 3) | (3, 4) | (6, 2) |
| U | 10 | 12 | 12 | 12 |
! En una tabla de este tipo, multiplica tú los datos. En el manual, la cesta (6, 2) aparece con utilidad 14, pero 6 · 2 son **12**: con la función dada, empata con (4, 3) y (3, 4).
! Traducir utilidad a euros es un supuesto del ejercicio. En rigor, la utilidad ordinal no se mide en dinero.

## 9
### Construirla con el caso de la lotería
Renta 300.000 €, apartamentos a 100.000 € y coches a 20.000 €. Todo en apartamentos: 3. Todo en coches: 15. La recta une (15, 0) y (0, 3) si los coches van en horizontal: $20.000C+100.000A=300.000$. La pendiente es −20.000/100.000 = **−0,2**: cada coche cuesta la quinta parte de un apartamento.
### De los ejes a la ecuación
Si te dan el gráfico y no los precios, los cortes ya informan. Con renta 120 y cortes en x = 30 e y = 40: $p_x=120/30=4$ y $p_y=120/40=3$.
### Tres cestas, tres situaciones
| Cesta | Gasto con 4x + 2y = 80 | Situación |
| (10, 20) | 80 | En la recta |
| (4, 16) | 48 | Le sobran 32 € |
| (16, 30) | 124 | No la puede pagar |
Con las hipótesis del modelo (más es mejor y no hay ahorro) la cesta que sobra dinero nunca se elige: siempre se puede mejorar comprando algo más.
! «La recta de balance indica las cestas que dan la misma utilidad» mezcla los dos conceptos. Da el mismo **gasto**, y la utilidad cambia mucho a lo largo de ella.

## 10
### Mira siempre los cortes
Los dos cortes, $m/p_x$ y $m/p_y$, resuelven cualquier pregunta de desplazamientos.
| Cambio, partiendo de m = 80, px = 4, py = 2 | Corte x | Corte y | Movimiento |
| Situación inicial | 20 | 40 | |
| px = 2 | **40** | 40 | Gira hacia fuera |
| py = 4 | 20 | **20** | Gira hacia dentro |
| m = 40 | 10 | 20 | Paralela hacia dentro |
| px = 8 y py = 4 | 10 | 20 | **Igual que** bajar la renta a 40 |
| m = 160, px = 8, py = 4 | 20 | 40 | No se mueve |
### Consecuencia importante
Si todo sube a la vez, precios y sueldos, la recta no cambia y la elección tampoco. Lo que cuenta es la renta **real**, no el número de billetes. Creerse más rico porque sube el sueldo cuando suben igual los precios se llama **ilusión monetaria**.
> Diego tiene 300.000 € y los apartamentos valen 100.000 €. Si suben a 150.000, el máximo baja de 3 a 2; si bajan a 50.000, sube a 6. El máximo de coches sigue siendo 15.
! Si los precios suben en porcentajes **distintos**, cambian a la vez la posición y la pendiente. Recalcula los dos cortes.

## 11
### Gratis no quiere decir sin coste
Pasear por un parque natural no lleva entrada, pero cuesta gasolina, tiempo y comida fuera. Si alguien gasta 40 € en ir, el parque vale para esa persona **al menos** 40 €. Sumando visitantes se estima cuánto vale el parque para la sociedad.
Con las viviendas pasa algo parecido: dos pisos iguales, uno en una calle ruidosa y otro en una tranquila, tienen precios distintos. La diferencia es lo que el mercado paga por el **silencio**.
### Cobrar entrada como herramienta
Poner precio a la naturaleza tiene dos efectos: ingresa dinero para cuidarla y **limita** las visitas a quien la valora más que ese precio. El riesgo es dejar fuera a quien tiene menos renta; por eso las ayudas dirigidas combinan mejor las dos metas.
### Ejercicio de la subvención, completo
| | Sin ayuda | Con ayuda |
| Recta | $C=20-2P$ | $C=20-P$ |
| Máximo de excursiones | 10 | 20 |
| Coste de oportunidad de una excursión | 2 películas | 1 película |
¿Cuántas excursiones elegirá? Sin su función de utilidad **no se puede saber** el número exacto. Se puede decir que, si las valora mucho, estará cerca del extremo con muchas excursiones, y que la ayuda empuja en esa dirección. Si te dan $U=PC$, sí se calcula: antes (5, 10), después (10, 10).
+ Cuando falte la función de utilidad, dilo: «sin conocer las preferencias solo puedo indicar el sentido del cambio». Vale más que inventar un número.

## 12
### Por qué tiene que ser tangente
Colócate en un punto de la recta donde la curva de indiferencia la **corta**. En ese punto valoras un bien más de lo que cuesta. Muévete por la recta comprando más de ese bien: sigues gastando lo mismo y pasas a una curva más alta. Puedes repetirlo hasta que ya no haya mejora: ahí la curva solo **roza** la recta.
> En la cesta (5, 30) con $U=xy$, px = 4 y py = 2: RMS = 30/5 = 6 y los precios dicen 2. Darías 6 refrescos por una partida y el mercado solo te pide 2: compra más bolera. En (15, 10): RMS = 0,67 y el mercado pide 2: compra menos bolera.
| Situación | Qué pasa | Qué hacer |
| RMS > px/py | Valoras x más de lo que cuesta | Más x, menos y |
| RMS < px/py | Valoras x menos de lo que cuesta | Menos x, más y |
| RMS = px/py | Coinciden | Quedarte: óptimo |
### Descartar las otras cestas
En un gráfico con varias cestas marcadas, se descarta así: las de **fuera** de la recta, porque no se pueden pagar; las de **dentro**, porque sobra dinero; las de la recta con curvas más bajas, porque hay otra mejor al mismo gasto. Queda la de tangencia.
! «Cualquier cesta de la recta es óptima porque gasta todo» es falso: cumple la segunda condición, pero no la primera.

## 13
### Otro ejemplo completo, con exponentes distintos
$U=x^2y$, $p_x=10$, $p_y=5$, $m=300$.
$$ RMS=[2xy/x^2]=[2y/x] ;; [2y/x]=[10/5]=2 ⟹ y=x ;; 10x+5x=300 ⟹ x=20, y=20 ;; "Gasto: " 200+100=300
Con el atajo: a x van 2/3 de 300 = 200 €, que son 20 unidades; a y, 100 €, otras 20.
### Con raíces no cambia nada
$U=T^{1/2}K^{1/2}$ (teatro y karts), 600 €, teatro 20 € y karts 30 €. La RMS es $K/T$, así que $K/T=20/30$ y $20T=30K$. Se gasta lo mismo en las dos cosas: 300 € cada una. T = 15 y K = 10. Si los karts bajan a 20 €, K sube a 15 y T **sigue en 15**.
### Una propiedad útil de estas funciones
En las funciones $x^ay^b$, el gasto en cada bien es una parte fija de la renta. Por eso, cuando cambia el precio de uno, la cantidad del **otro no varía**: la elasticidad cruzada es 0, la elasticidad precio es 1 y la elasticidad renta también es 1.
### Errores que cuestan puntos
| Error | Cómo evitarlo |
| Invertir los precios | Escribe $UMg_x/UMg_y=p_x/p_y$ con los nombres delante |
| Sustituir mal la relación | Tras hallar y = 2x, comprueba con números: si x = 10, y = 20 |
| No comprobar | Multiplica cantidades por precios: tiene que dar la renta |
| Dar el resultado sin frase | «Le conviene ir 10 veces a la bolera y tomar 20 refrescos» |
### Cambio de un precio en un problema inverso
David gasta 40 € en ramos (3 €) y bombones (2 €) con $U=F^3B$ y compra (10, 5). Los bombones suben un 25 %, a 2,50 €. En bombones gasta siempre 1/4 de 40 = 10 €: ahora compra **4** cajas y los mismos 10 ramos.

## 14
Reordenar la tangencia da otra lectura muy intuitiva. Partimos de $UMg_x/UMg_y=p_x/p_y$ y pasamos cada precio debajo de su utilidad:
$$ [UMg_x/p_x]=[UMg_y/p_y]
Es como repartir fichas entre dos cuencos: pones cada euro donde más satisfacción da. Como la utilidad marginal **baja** al consumir más, el cuenco preferido va perdiendo ventaja hasta que los dos empatan.
### Tabla para verlo
Bien x a 2 € y bien y a 1 €, con 7 € para gastar.
| Unidad | UMg x | Por euro | UMg y | Por euro |
| 1.ª | 20 | **10** | 9 | **9** |
| 2.ª | 16 | **8** | 7 | **7** |
| 3.ª | 10 | 5 | 6 | **6** |
| 4.ª | 6 | 3 | 4 | 4 |
Se compra por orden: x₁ (10), y₁ (9), x₂ (8), y₂ (7), y₃ (6). Gasto: 2 + 1 + 2 + 1 + 1 = 7 €. Resultado: 2 de x y 3 de y. Con unidades enteras la igualdad no siempre es exacta, pero el criterio es el mismo.
### Con más de dos bienes
La regla se extiende: la utilidad por euro tiene que ser igual en **todos** los bienes que compras. Es la forma más fácil de explicar el equilibrio con palabras en una pregunta abierta.

## 15
### Sustitutivos: por qué una esquina
La recta de balance y las curvas de indiferencia son todas rectas. Si tienen distinta pendiente, la curva más alta que toca la recta lo hace en un **extremo**. Si tienen la misma pendiente, se superponen y vale cualquier punto.
> Dos plataformas te gustan lo mismo por película. Una cobra 3 € y otra 2 €: todas en la de 2 €. Si la barata sube a 3,50 €, te cambias **del todo** a la otra. Por eso, entre sustitutivos perfectos, un cambio pequeño de precio puede llevar la demanda a cero.
| Comparación | Cesta |
| $a/p_x>b/p_y$ | $(m/p_x, 0)$ |
| $a/p_x<b/p_y$ | $(0, m/p_y)$ |
| Iguales | Cualquiera de la recta |
### Complementarios: el paquete
> Una raqueta usa 3 pelotas. Raqueta 14 €, pelota 2 €. Un paquete cuesta 14 + 3 · 2 = 20 €. Con 100 €: 5 raquetas y 15 pelotas.
Con la fórmula: $U=min(R, P/3)$, así que $R=P/3$, es decir, $P=3R$. En la recta: $14R+2·3R=100$, $20R=100$, R = 5.
Si sube la pelota a 4 €, el paquete cuesta 26 € y bajan **las dos** cantidades: raquetas y pelotas se mueven juntas. Todo el cambio es efecto **renta**, porque no hay sustitución posible.
### Cómo reconocer el caso
1. ¿Hay una receta o proporción fija? Complementarios: usa «min».
2. ¿Dice que le da igual uno que otro? Sustitutivos: compara por euro.
3. ¿Te dan un producto de potencias? Tangencia normal.

## 16
### El caso de los coches
Con 300.000 €, apartamentos a 100.000 € y coches a 20.000 €, Diego elige 5 coches y 2 apartamentos. Comprobación: 5 · 20.000 + 2 · 100.000 = 300.000. Si los coches bajan a 10.000 €, elige 10 coches y 2 apartamentos: 100.000 + 200.000.
| Precio del coche | Coches | Punto de la demanda |
| 20.000 | 5 | (5; 20.000) |
| 10.000 | 10 | (10; 10.000) |
Uniendo los puntos sale una demanda **decreciente**. Con más precios se dibuja con más detalle. Con la función de utilidad se obtiene entera de una vez.
### Obtener la función de demanda
Deja el precio de x como letra y resuelve. Con $U=xy$, renta m:
$$ [y/x]=[p_x/p_y] ⟹ p_y·y=p_x·x ;; 2p_x·x=m ⟹ x=[m/2p_x]
- Si sube $p_x$, x baja: movimiento **a lo largo** de la demanda.
- Si sube m, x sube a cada precio: la demanda **se desplaza** a la derecha. El bien es normal.
- $p_y$ no aparece: en esta función los bienes son independientes.
Aquí se cierra el círculo con el manual 1: la ley de la demanda no es una suposición, sale de personas que eligen lo mejor que pueden con su renta.

## 17
### Separar dos fuerzas mezcladas
Baja el precio del café. Compras más por dos motivos distintos:
- El café ha quedado barato **frente al té**: cambias algún té por café. Efecto sustitución.
- Con lo que ahorras en los cafés de siempre puedes comprar más de todo, también café. Efecto renta.
Para verlos por separado, Hicks propone un experimento mental: dejar el precio nuevo, pero quitarte dinero hasta que estés **tan bien como antes**, ni mejor ni peor. Lo que compres en esa situación se debe solo a que el café es relativamente más barato.
### Los tres puntos
| Punto | Precios | Utilidad | Renta |
| C | Viejos | Inicial | La real |
| __S__ | **Nuevos** | **Inicial** | Imaginaria (corregida) |
| E | Nuevos | Final | La real |
De C a S te mueves por la **misma curva** de indiferencia. De S a E saltas entre dos rectas **paralelas**: solo cambia la renta.
### Signos
- El efecto sustitución **siempre** va contra el precio: si baja, compras más; si sube, menos. No depende del tipo de bien.
- El efecto renta depende del bien: en los normales refuerza; en los inferiores va en contra.
### Si el precio sube
El procedimiento es el mismo. Ahora hay que **dar** renta imaginaria para que recupere la utilidad inicial. La recta auxiliar queda por fuera de la nueva. La sustitución es negativa y, si el bien es normal, la renta también.
+ En la respuesta escrita: define los dos efectos, explica qué hace la recta auxiliar y señala en el eje los tres puntos. Un gráfico sin nombres no puntúa.

## 18
### Segundo ejemplo, con subida de precio
$U=xy$, m = 120, $p_y=3$. El precio de x **sube** de 1 a 4.
$$ "C: " x=[120/2]=60, y=20, U_1=1.200 ;; "E: " x=[120/8]=15, y=20 ;; "S: " [y/x]=[4/3] ⟹ y=[4x/3] ;; x·[4x/3]=1.200 ⟹ x^2=900 ⟹ x=30, y=40 ;; ES=30-60=-30 ;; ER=15-30=-15 ;; ET=-45
Los dos efectos son negativos ante una subida: el bien es **normal**. Renta necesaria en S: 4 · 30 + 3 · 40 = 240 €. Harían falta 120 € más para no salir perdiendo.
### Comprobaciones rápidas
1. En S, x · y tiene que dar $U_1$: 30 · 40 = 1.200. Bien.
2. ES + ER = ET: −30 − 15 = −45. Bien.
3. S tiene que quedar **entre** C y E si el bien es normal.
### Si la raíz no es exacta
Deja la raíz indicada y da dos decimales: $x=√(450)≈21,21$. No redondees antes de restar.
### Con complementarios perfectos
$U=min(x, y)$, m = 60, $p_y=2$ y $p_x$ baja de 4 a 1. C: 60/6 = 10. E: 60/3 = 20. S: con precios nuevos y U = 10, la cesta más barata es (10, 10). ES = 0; ER = 10. Todo es efecto renta.
### Con sustitutivos perfectos
$U=x+y$, m = 60, $p_y=2$ y $p_x$ baja de 3 a 1. C: todo en y, (0, 30). E: todo en x, (60, 0). S: U = 30 al menor coste con precios nuevos, (30, 0). ES = 30; ER = 30.

## 19
### La condición para que la demanda sea creciente
Un bien Giffen necesita dos cosas a la vez: ser **inferior** (el efecto renta va en contra) y pesar **mucho** en el presupuesto (para que ese efecto renta sea grande).
> Una familia vive con 30 € a la semana. El pan cuesta 1 € y la carne 6 €. Necesita 15 raciones para no pasar hambre y compra 12 panes y 3 carnes: 12 + 18 = 30. El pan sube a 1,50 €. Con 12 panes gastaría 18 € y le quedarían 12 € para 2 carnes: solo 14 raciones. Para llegar a 15 tiene que pasarse **más** al pan: 13,3 panes y 1,7 carnes. Ha subido el pan y compra más pan.
### Tabla ampliada: cuando el precio sube
| Bien | ES | ER | Total |
| Normal | − | − | − |
| Inferior no Giffen | − | + (pequeño) | − |
| Giffen | − | + (grande) | __+__ |
### No confundir
| Se parece a Giffen | Por qué no lo es |
| Bien de lujo que se compra por presumir (Veblen) | Se compra más porque cuesta más: cambian los gustos, no es por pobreza |
| Comprar más porque se espera otra subida | Se desplaza la demanda por **expectativas** |
| Bien inferior corriente | Su demanda sí es decreciente |
! «Si un bien es inferior, su curva de demanda es creciente» es falso. «Si es inferior, siempre es decreciente» también es falso: depende de si es Giffen. «Si es normal, es decreciente» es **verdadero**.
> ¿Y en un bien normal es mayor el efecto sustitución que el efecto renta? No tiene por qué. En el ejemplo de la bolera la sustitución son 10 y la renta, 20.

## 20
### Un precio medio que nadie quiere
Supón que hay la misma cantidad de coches buenos (10.000 €) y malos (5.000 €). Un comprador que no los distingue podría pagar la media, 7.500 €.
1. A 7.500 €, quien tiene uno bueno no vende: perdería 2.500 €.
2. Los compradores lo saben. Si solo quedan malos, no pagarán más de 5.000 €.
3. El mercado se queda solo con coches malos a 5.000 €.
Había intercambios buenos para las dos partes (alguien dispuesto a pagar 10.000 € por un coche que los vale) y **no se hacen**. Eso es un fallo de mercado: el resultado no es eficiente.
### Quién sabe más en cada mercado
| Mercado | Quien tiene la información | Lo que oculta |
| Coches usados | Vendedor | El estado real |
| Seguros | **Comprador** | Su salud o su forma de conducir |
| Préstamos | Quien pide | Si podrá devolverlo |
| Trabajo | Candidato | Su capacidad y sus ganas |
En los seguros el mecanismo es el mismo: si la prima se calcula con el riesgo medio, a los prudentes les sale cara y se van. Quedan los de más riesgo, la prima sube y se va más gente.
+ Esquema para una abierta: qué información falta y a quién; qué parte se retira; qué pasa con el precio y la calidad; por qué es ineficiente; qué lo arregla.

## 21
### Por qué unas señales convencen y otras no
Decir «mi coche es bueno» no cuesta nada, así que lo dirá todo el mundo: no informa. Una **garantía** de un año sí informa, porque sale barata a quien vende bueno y carísima a quien vende malo. Para que una señal funcione, tiene que costar **más** a quien quiere engañar.
| Señal | Mercado |
| Garantía de reparación | Coches usados, electrodomésticos |
| Título o formación exigente | Empleo |
| Marca con años de reputación | Alimentos, hoteles |
| Sello de una entidad independiente | Productos ecológicos |
Los talleres y concesionarios actúan como **intermediarios** expertos: saben valorar un coche, pueden pagar 10.000 € por uno bueno y luego lo venden con garantía.
### El efecto secundario
Con garantía o seguro a todo riesgo, el coste de un descuido lo paga otro. Baja el incentivo a cuidar el coche y sube la probabilidad de avería. Es el riesgo moral. Para frenarlo se deja una parte del coste a quien está asegurado:
- **Franquicia:** los primeros 300 € los paga el cliente.
- **Bonificación:** baja la prima si no hay partes.
- **Condiciones:** la garantía exige pasar las revisiones.
> «Tenemos seguro de robo en la casa de la playa, así que no nos preocupamos de cerrar bien». La casa ya estaba asegurada y cambia el **comportamiento**: riesgo moral, no selección adversa.
`;
