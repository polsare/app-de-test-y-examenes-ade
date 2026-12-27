// Microeconomía. Los manuales de esta asignatura son 11 a 14 y la chuleta, 19. Mismas marcas que man1.js, más $fórmula$, «$$ fórmula ;; fórmula» y «@ figura».
MAN[11]=String.raw`
# 1 | Pensar como economista
## 1.1 | Coste de oportunidad | 2
= Coste de oportunidad: aquello a lo que renuncias al elegir una opción, es decir, el valor de la mejor alternativa que dejas pasar.
Todo tiene un coste, aunque sea gratis: el dinero que pagas, el que **dejas de ganar** y el tiempo que empleas. Estudiar un grado cuesta la matrícula y los libros, pero también el sueldo que no cobras mientras estudias.
> Lucía deja un empleo de 1.400 € al mes para hacer un curso de seis meses que cuesta 900 €. El coste de oportunidad es 900 + 6 · 1.400 = **9.300 €**, no 900 €.
- Con matrícula gratuita sigue habiendo coste de oportunidad: el tiempo y el sueldo perdido.
- Es mayor cuanto mejor es la alternativa. A quien ya tiene un buen sueldo, volver a estudiar le cuesta más que a quien acaba de salir del instituto.
+ Decisión racional: se elige una actividad si su beneficio supera **todo** su coste, incluido el de oportunidad.
? ¿Tiene coste de oportunidad una carrera con la matrícula gratis? :: Sí. Se renuncia al tiempo y al dinero que se ganaría trabajando, además de libros y desplazamientos.

## 2.1 y 3 | La paradoja del agua y los diamantes | 2
= Paradoja del agua y los diamantes: el agua es imprescindible y barata; el diamante, prescindible y caro. Adam Smith la planteó en 1776 para mostrar que valor y precio son cosas distintas.
= Utilidad total: satisfacción que da todo lo consumido de un bien.
= Utilidad marginal: satisfacción que añade la **última unidad** consumida.
La clave es que el precio que estamos dispuestos a pagar depende de la utilidad **marginal**, no de la total. Como hay mucha agua, el último litro (el de regar) vale poco. Como hay pocos diamantes, el último vale mucho.
Durante siglos se discutió de dónde sale el precio. Hubo tres respuestas:
- __De la demanda.__ Pagamos según lo que nos aporta la última unidad. Lo intuyeron los escolásticos y lo desarrollaron Walras, Jevons y Menger a finales del XIX: es la **revolución marginalista**.
- __De la oferta.__ El precio depende de lo que cuesta producir. Lo defendían Smith, Ricardo y Marx.
- __De las dos a la vez.__ Lo explicó **Alfred Marshall** en 1890: oferta y demanda son las dos hojas de unas **tijeras**, y ninguna corta sola.
+ Respuesta completa: el agua tiene más utilidad total, pero menos utilidad marginal porque abunda; y además cuesta poco producirla. El diamante es escaso y caro de extraer. El precio sale de **las dos cosas**.
! «El agua es barata porque es poco útil» es falso: es barata porque su utilidad **marginal** es baja.
~ Tijeras de Marshall: no corta una hoja sola; tampoco fija el precio una curva sola.
? ¿Qué utilidad determina lo que pagamos por un bien? :: La utilidad marginal, la de la última unidad, y no la total.
? En el desierto, ¿por qué se pagaría por el agua más que por un diamante? :: Porque allí el agua es escasa y el primer litro tiene una utilidad marginal enorme.

## 2.1.3 | Racionalidad y homo economicus | 1
= Racionalidad económica: decidir comparando costes y beneficios, y hacer solo lo que da más beneficio que coste.
= Homo economicus: persona imaginaria que calcula siempre bien y solo atiende a su propio interés.
Es una **simplificación**: la gente también es altruista, se equivoca o actúa por impulso. Se usa porque permite hacer predicciones útiles, no porque todo el mundo sea así.
? ¿Para qué sirve suponer que las personas son racionales si a veces no lo son? :: Para construir modelos sencillos que predicen bien el comportamiento general ante precios, rentas o impuestos.

# 2 | Demanda, oferta y equilibrio
## 2.1.1 | La demanda y su curva | 3 | PEC 1 y 3
= Demanda: relación entre el precio de un bien y la cantidad que los consumidores quieren comprar, con todo lo demás constante.
= Ley de la demanda: si sube el precio de un bien, baja la cantidad demandada, y al revés. Es una relación **inversa**.
@ a-dem
### Por qué es decreciente
1. **Sustitución:** el bien se ha encarecido frente a los demás y buscamos otros que cubran la misma necesidad.
2. **Poder adquisitivo:** con la misma renta podemos comprar menos.
### Tres formas de expresarla
La misma demanda se puede contar de tres maneras:
- __Con una tabla:__ una lista de precios y cantidades. A 10 € compro 40; a 20 €, 20.
- __Con un gráfico:__ esos puntos unidos. El precio va en el eje **vertical** y la cantidad en el **horizontal**.
- __Con una función:__ una fórmula que da la cantidad para cualquier precio, como $q_d=60-2p$. Con $p=10$ sale $60-2·10=40$, igual que en la tabla.
Para dibujar una recta bastan los dos cortes. En $q_d=60-2p$: si $p=0$, $q=60$; si $q=0$, $p=30$. El corte con el eje de precios es el **precio máximo** al que alguien compraría.
! La función suele venir como $q=f(p)$, pero el gráfico pone $p$ en vertical. Si necesitas la pendiente dibujada, despeja: $p=30-q/2$ (función **inversa** de demanda).
? En $q_d=60-2p$, ¿a partir de qué precio nadie compra? :: A partir de 30 €: con q = 0 sale p = 30.
? ¿Qué dos razones justifican que la demanda sea decreciente? :: Que el bien encarecido se sustituye por otros y que la subida reduce el poder adquisitivo.

## 2.1.1 b | De la demanda individual a la de mercado | 2
= Demanda de mercado: suma **horizontal** de las demandas individuales; a cada precio se suman las cantidades.
Cada persona tiene **su propia demanda**, con sus propios números. La $60-2p$ del apartado anterior era otro ejemplo. Aquí empieza uno nuevo, con dos compradoras.
Estas dos fórmulas son **el dato de partida**. No se calculan: en un ejercicio te las da el enunciado.
- **Ana:** $q=30-p$. El 30 es lo que se llevaría gratis, con $p=0$. Por cada euro que sube el precio compra 1 menos. A 30 € ya no compra.
- **Berta:** $q=40-2p$. Gratis se llevaría 40 y por cada euro compra 2 menos. A 20 € ya no compra, porque $40-2·20=0$.
En el dibujo, esos números son los puntos donde cada recta toca los ejes. Abajo, la cantidad que se llevaría gratis; a la izquierda, el precio al que deja de comprar.
@ a-suma
1. Despeja $q$ en cada demanda individual.
2. Suma las cantidades, nunca los precios.
3. Comprueba en qué tramo de precios compra cada persona o grupo.
> Ana: $q=30-p$. Berta: $q=40-2p$. A menos de 20 € compran las dos. Sumas los números sueltos, $30+40=70$, y lo que lleva $p$, $-p-2p=-3p$. Queda $Q=70-3p$.
> Compruébalo a 10 €. Ana compra $30-10=20$ y Berta, $40-2·10=20$. Son 40, y $70-3·10=40$.
> Entre 20 y 30 € solo compra Ana: $Q=30-p$.
Cuando hay muchos consumidores **iguales**, en vez de sumar uno a uno se multiplica.
> Otro mercado: 2.000 consumidores, cada uno con demanda $p=45-10q$.
> Despejas $q$: $10q=45-p$. Divides entre 10: $q=4,5-0,1p$. Es lo que compra **uno**.
> Multiplicas por 2.000: $4,5·2.000=9.000$ y $0,1·2.000=200$. Queda $Q=9.000-200p$.
! Si la función está como $p=45-10q$, no multipliques directamente por 2.000: antes hay que despejar $q$.
? ¿Se suman precios o cantidades para hallar la demanda de mercado? :: Cantidades, a cada precio (suma horizontal).

## 2.1.2 | La oferta y su curva | 3 | PEC 1 y 3
= Oferta: relación entre el precio de un bien y la cantidad que las empresas quieren producir y vender, con todo lo demás constante.
La relación es **directa**: si sube el precio, producir compensa más y la cantidad ofrecida aumenta.
@ a-of
- **Por qué es creciente:** un precio mayor hace ese bien más atractivo que otros que la empresa podría producir; además, las últimas unidades suelen costar más y exigen un precio más alto.
- **Función:** por ejemplo, $q_s=4p-12$. Con $q=0$ sale $p=3$: por debajo de 3 € no produce nadie.
- **Oferta de mercado:** suma horizontal de lo que ofrece cada empresa. Con 100 empresas de $q=p/4$, la oferta es $Q=25p$.
- **Coste y precio:** cuando la tecnología abarata producir algo, su precio tiende a bajar. Un informe que en 1970 exigía semanas de archivo hoy se redacta en horas; quien lo vende solo mantiene el precio si añade algo que la máquina no da (criterio, creatividad).
! «La oferta es decreciente porque producir más encarece los costes» es **falso**. Que cueste más es justo la razón de que sea creciente.
? ¿Qué indica el corte de la oferta con el eje de precios? :: El precio mínimo a partir del cual las empresas empiezan a ofrecer.
? ¿Qué signo tiene la relación entre precio y cantidad ofrecida? :: Positivo: van en el mismo sentido.

## 3.1 | Equilibrio de mercado | 3 | PEC 1 y 3
= Precio de equilibrio: precio al que la cantidad demandada y la ofrecida son **iguales**. Nadie que quiera comprar o vender a ese precio se queda sin hacerlo: el mercado se vacía.
### Cómo se calcula
1. Iguala: $q_d=q_s$.
2. Despeja el precio.
3. Sustituye en una de las dos funciones y **comprueba** con la otra.
$$ 60-2p=4p-12 ;; 72=6p ⟹ p=12 ;; q=60-2·12=36 " y " q=4·12-12=36
> Es el mercado de cajas de fresas de un pueblo. A **8 €** la caja, los vecinos piden 44 y las fruterías solo traen 20: se acaban a media mañana y quien se quedó sin ellas pagaría más. El precio sube.
> A **15 €**, piden 30 y hay 48: sobran 18 cajas que se estropean, y las fruterías bajan el precio.
> A **12 €** se piden 36 y se traen 36. Nadie tiene motivos para cambiar el precio. Eso es el equilibrio.
Si las funciones vienen como $p=f(q)$, se igualan los precios y se despeja primero $q$.
@ a-eq
! «Que las cantidades compradas coincidan con las vendidas» no define el equilibrio: eso pasa **siempre**, porque cada compra es una venta. Lo que define el equilibrio es que no haya exceso de oferta ni de demanda.
+ Escribe siempre el planteamiento, el precio, la cantidad **con unidades** y una frase de interpretación. Un resultado sin desarrollo vale cero en las PEC.
? Demanda $q=19-p$ y oferta $q=2p-5$. ¿Cuál es el equilibrio? :: 19 − p = 2p − 5; p = 8 y q = 11.

## 3.1 b | Exceso de demanda y exceso de oferta | 3 | PEC 1 y 3
Una frutería vende cajas de fresas y el precio de equilibrio es 12 €.
### Falta producto: exceso de demanda
Pasa cuando el precio está por **debajo** del equilibrio. A 9 € mucha gente quiere fresas y pocos agricultores las traen. Hay **compradores** que se quedan sin ellas.
- Se calcula así: $q_d-q_s$.
- Como los compradores compiten por las cajas que hay, el precio **sube**. Al subir, algunos dejan de comprar y los agricultores traen más. La falta se reduce hasta llegar a 12 €.
### Sobra producto: exceso de oferta
Pasa cuando el precio está por **encima**. A 15 € se traen muchas cajas y pocas se venden. Hay **vendedores** con fresas sin vender.
- Se calcula así: $q_s-q_d$.
- Como los vendedores compiten por los clientes, el precio **baja**. Al bajar, se compra más y se trae menos, hasta volver a 12 €.
> Con $q_d=60-2p$ y $q_s=4p-12$, a $p=9$ se demandan 42 y se ofrecen 24: faltan **18**. A $p=15$ se demandan 30 y se ofrecen 48: sobran **18**.
! Cuando hay exceso de demanda, lo que se compra es lo que se **ofrece** (24), no lo que se demanda. Con exceso de oferta, lo que se compra es lo que se demanda (30).
+ La pregunta «¿cómo se llega al equilibrio?» pide el mecanismo: quién presiona, hacia dónde va el precio y qué hacen las dos cantidades.
? Hay exceso de demanda. ¿Hacia dónde va el precio y por qué? :: Sube, porque los compradores que se quedan sin el bien están dispuestos a pagar más.
? ¿Qué cantidad se vende si el precio está por debajo del equilibrio? :: La ofrecida, que es la menor de las dos.

# 3 | Intervención y bienestar
## 3.1.4 | Precios máximos, precios mínimos, prohibiciones y subvenciones | 3 | PEC 1 y 3
@ a-int
- __Precio máximo:__ una ley dice «de aquí no se puede pasar». Protege al **comprador**. Solo tiene efecto si se fija por **debajo** del equilibrio. Ejemplo: un tope al alquiler. Al ser barato, más gente busca piso y menos dueños lo ofrecen: hay **escasez**, colas, mercado negro y peor calidad.
- __Precio mínimo:__ una ley dice «no se puede vender por menos». Protege al **vendedor**. Solo tiene efecto si se fija por **encima** del equilibrio. Ejemplos: precios agrarios y salario mínimo. Se quiere vender más de lo que se compra: **sobra** producto.
- __Prohibición:__ se quiere proteger a la **sociedad** y la oferta legal pasa a ser cero. Si la gente lo sigue queriendo, aparece un mercado negro con precios muy altos. Ejemplo: el alcohol durante la Ley Seca (1920-1933).
- __Subvención:__ el Estado paga **una parte** del coste o del precio. Ayuda a comprador y vendedor: el usuario paga menos y se vende más. A cambio, cuesta **dinero público**. Ejemplos: coche eléctrico y transporte.
### Tres detalles que se preguntan
- Un precio máximo **por encima** del equilibrio, o un mínimo **por debajo**, no hace nada.
- El tope al alquiler aumenta la **cantidad demandada**, no la demanda: es un movimiento a lo largo de la curva. Por el otro lado, algunos propietarios venden o cambian de uso.
- El salario mínimo es el precio mínimo del mercado de trabajo. Aquí ofrecen los trabajadores y demandan las empresas, así que el exceso de oferta es **paro**.
> Subvención de 10 € por reparación de bici con oferta horizontal a 30 €: el usuario paga 20 € y el taller sigue recibiendo 30 €. Toda la ayuda llega al usuario porque la oferta es perfectamente elástica.
+ Con oferta creciente la ayuda se **reparte**: el usuario paga menos y el vendedor recibe más. Se queda con más parte quien menos reacciona al precio (la curva más inelástica).
? ¿Qué efecto tiene un precio máximo de 500 € si el de equilibrio es 400 €? :: Ninguno. Solo afecta si se fija por debajo del equilibrio.
? ¿Por qué el paro puede verse como un exceso de oferta? :: Porque en el mercado de trabajo ofrecen los trabajadores: con un salario mínimo superior al de equilibrio, ofrecen más horas de las que contratan las empresas.

## 4.1 | Excedente del consumidor y del productor | 3 | PEC 1 y 3
= Excedente del consumidor: diferencia entre lo máximo que el comprador **habría pagado** (la demanda) y lo que paga (el precio).
= Excedente del productor: diferencia entre lo que el vendedor **cobra** (el precio) y lo mínimo por lo que habría vendido (la oferta).
@ a-exc
$$ EC=[(p_{"máx"}-p_e)·q_e/2] ;; EP=[(p_e-p_{"mín"})·q_e/2]
$p_{"máx"}$ es el corte de la demanda con el eje de precios y $p_{"mín"}$ el de la oferta.
> Demanda $q=19-p$ y oferta $q=2p-5$: equilibrio p = 8 y q = 11. EC = (19 − 8) · 11 / 2 = **60,5**. EP = (8 − 2,5) · 11 / 2 = **30,25**.
! El excedente del productor **no es siempre la mitad** que el del consumidor: en estos dos ejemplos coincide. Con demanda q = 20 − p y oferta q = p − 4, el equilibrio es p = 12 y q = 8, y los dos valen lo mismo: (20 − 12) · 8 / 2 = 32 y (12 − 4) · 8 / 2 = 32. Calcula cada uno por separado.
- Si sube el precio, el excedente del consumidor **baja**; si baja, aumenta.
- Con unidades sueltas se suma una a una. Si por cinco litros pagarías 10, 9, 8, 7 y 6 € y el precio es 6 €, el excedente es 4 + 3 + 2 + 1 + 0 = **10 €**.
### Pérdida de eficiencia
= Pérdida irrecuperable de eficiencia: excedente que desaparece porque dejan de hacerse intercambios que convenían a las dos partes.
@ a-dwl
! El triángulo del productor empieza donde la **oferta corta el eje de precios**, no en cero. Es el fallo más común.
? ¿Entre qué líneas está el excedente del consumidor? :: Entre la curva de demanda y el precio, hasta la cantidad comprada.
? Con precio máximo, ¿qué cantidad se usa para calcular los excedentes? :: La que de verdad se vende, que es la ofrecida a ese precio.

## 4 | ¿Mercado o Estado? Neoliberales y keynesianos | 1
Las dos escuelas miran la misma crisis y dan consejos opuestos:
- __Visión neoliberal__ (Friedman; Thatcher y Reagan en los años ochenta). El mercado se arregla **solo** si los precios pueden subir y bajar. En la crisis de 1929 había demasiada oferta: bastaba con esperar a que bajaran precios y salarios. Si no se arregla, es porque algo está **rígido**, como un salario que no puede bajar.
- __Visión keynesiana__ (John Maynard Keynes; estado del bienestar). El mercado puede quedarse **atascado**: con miedo al futuro nadie gasta, las empresas no venden y despiden, y se gasta aún menos. En 1929 **faltaba demanda**. El Estado debe gastar para romper ese círculo, aunque se endeude.
La crisis del petróleo de los setenta trajo inflación y déficit, y debilitó el modelo keynesiano. Desde los ochenta ganan peso las políticas de oferta (I+D, flexibilidad laboral) y la liberalización. El debate sigue por la desigualdad.
? ¿Cómo interpreta Keynes la crisis de 1929? :: Como una insuficiencia de demanda que el Estado debe cubrir con gasto público.

# 4 | De qué depende la demanda
## 5.1 | La función de demanda y el ceteris paribus | 2
$$ q_i=f(p_i, p_j, m, g)
La fórmula dice que la cantidad que se compra de un bien depende de cuatro cosas. Con billetes de tren:
- __$p_i$, el precio del propio bien.__ Si sube el billete, se viaja menos. Es un **movimiento** a lo largo de la curva.
- __$p_j$, el precio de otros bienes.__ Si sube la gasolina, más gente coge el tren, aunque el billete cueste lo mismo. La curva se **desplaza**.
- __$m$, la renta.__ Si la gente gana más, viaja más. La curva se desplaza.
- __$g$, los gustos__ (moda, publicidad, sostenibilidad). Si viajar en tren se ve como algo ecológico, se viaja más. La curva se desplaza.
= Ceteris paribus: suponer que todo lo demás permanece constante para estudiar el efecto de un solo factor.
Para dibujar se deja mover solo **un** factor. Según cuál sea, la curva tiene un nombre y un eje vertical distintos:
- __Curva de demanda:__ cuánto se compra según el precio **del propio bien**. En vertical va $p_i$.
- __Curva de relación:__ cuánto se compra según el precio **de otro bien**. En vertical va $p_j$.
- __Curva de Engel:__ cuánto se compra según la **renta**. En vertical va $m$.
La cantidad va siempre en el eje **horizontal**; lo que cambia es el vertical.
> Los impuestos al coche de gasolina encarecen un sustitutivo y aumentan la demanda de coches eléctricos. La subvención, en cambio, abarata el propio coche eléctrico.
? ¿Qué relaciona la curva de Engel? :: La cantidad demandada de un bien con la renta del consumidor.
? ¿Qué significa ceteris paribus? :: Que solo cambia un factor y los demás se mantienen constantes.

## 5.1.7 | Formas especiales de la demanda | 2
@ a-esp
- __Vertical__ (elasticidad __0__): se compra lo mismo a cualquier precio. Se acerca un medicamento imprescindible: aunque suba, se necesita la misma dosis.
- __Horizontal__ (elasticidad **infinita**): a ese precio se compra cualquier cantidad y, si sube un céntimo, nada. Es lo que le pasa a un productor de trigo entre miles: si pide más que los demás, le compran a otro.
- __Creciente__ (signo **contrario** al normal): al subir el precio, se compra **más**. Es el caso raro del bien **Giffen**, como las patatas en la Irlanda pobre del XIX.
= Bien Giffen: bien inferior y muy básico cuyo consumo **aumenta** cuando se encarece, porque el comprador, más pobre, renuncia a alimentos más caros.
! Un artículo de lujo que se compra más por ser caro no es un bien Giffen. El Giffen es un bien **inferior** que ocupa buena parte del presupuesto de una familia pobre.
? ¿Por qué subía el consumo de patata al encarecerse? :: Porque la familia, empobrecida por la subida, dejaba de comprar alimentos más caros y llenaba el plato con más patatas.

## 5.1.9 | Elasticidad precio de la demanda | 3 | PEC 1 y 3
= Elasticidad precio de la demanda: tanto por ciento que varía la cantidad demandada cuando el precio varía un 1 %. Mide la **sensibilidad** al precio.
$$ ε_p=[Δq/q]:[Δp/p]=[Δq/Δp]·[p/q] ;; "Con una función: " ε_p=[dq/dp]·[p/q]
El signo es siempre **negativo**, así que se suele dar en valor absoluto (sin el signo menos).
@ a-ela
| Valor absoluto | Demanda | Si el precio sube un 20 %, la cantidad baja |
| 0 | Totalmente inelástica (vertical) | Nada |
| Entre 0 y 1 | **Inelástica** | Menos del 20 % |
| 1 | **Unitaria** | Un 20 % |
| Más de 1 | **Elástica** | Más del 20 % |
| Infinito | Totalmente elástica (horizontal) | Todo |
La elasticidad **multiplica** el cambio del precio. Si el precio sube un 20 %, con elasticidad 0,5 la cantidad baja un 10 % y con elasticidad 2 baja un 40 %.
### Dos maneras de calcularla
- **Entre dos puntos:** porcentajes sobre el valor **inicial**. Si p pasa de 40 a 44 y q de 60 a 48: −20 % / +10 % = −2. Es elástica.
- **En un punto de una función:** derivada por $p/q$. En $q=60-2p$ con $p=12$ y $q=36$: $ε=-2·12/36=-0,67$. Es inelástica.
### Qué la hace mayor
1. Que haya muchos y buenos **sustitutivos**.
2. Que el bien sea **prescindible** (de lujo).
3. Que pese mucho en el **presupuesto**.
~ Elástica como una goma: tiras un poco del precio y la cantidad se estira mucho. Los factores son tres S: __s__ustitutivos, __s__uperfluo (se puede prescindir de él) y __s__ueldo (cuánto pesa en tu renta).
! Elasticidad y pendiente no son lo mismo: una recta tiene la misma pendiente en todos sus puntos, pero su elasticidad **cambia** de infinito (arriba) a cero (abajo).
? El precio sube un 5 % y la cantidad cae un 15 %. ¿Qué elasticidad hay? :: 3 en valor absoluto: demanda elástica.
? ¿Quién tiene la demanda más elástica: quien pide «50 litros» o quien pide «30 euros» de gasolina? :: Quien pide 30 euros. Si sube el precio compra menos litros (elasticidad 1); el otro compra siempre lo mismo (0).

## 5.1.9 b | Elasticidad e ingreso total | 3 | PEC 1 y 3
= Ingreso total: precio por cantidad vendida. Para el comprador es su gasto.
$$ IT=p·q
| Demanda | Si **sube** el precio | Si **baja** el precio |
| **Inelástica** (menos de 1) | El ingreso **sube** | El ingreso baja |
| **Unitaria** (1) | No cambia | No cambia |
| **Elástica** (más de 1) | El ingreso **baja** | El ingreso sube |
Por qué ocurre: al subir el precio ganas más por cada unidad, pero vendes menos. Gana el cambio más fuerte.
> Un café a 1 € vende 100 al día: 100 €. Lo subes a 1,10 € (+10 %). Si la demanda es inelástica y vendes 95, ingresas 104,50 €. Si es elástica y vendes 80, ingresas 88 €.
@ a-it
### Precio que hace máximo el ingreso
Es el punto donde la elasticidad vale **1**. En una demanda lineal cae en la mitad del tramo de precios.
$$ q=100-2p ;; "Elasticidad 1: " [2p/(100-2p)]=1 ⟹ 4p=100 ⟹ p=25, q=50 ;; IT=25·50=1.250
Sale lo mismo derivando $IT=100p-2p^2$ e igualando a cero: $100-4p=0$.
> El Gobierno quiere que el consumo de tabaco baje un 20 % y la elasticidad es 0,4. El precio debe subir 20 / 0,4 = **50 %**.
> Buenas cosechas que arruinan: si la demanda del producto es inelástica, el aumento de oferta hunde el precio y baja el ingreso. Si la sequía es mundial, el precio sube y el ingreso del sector aumenta; si solo afecta a una zona pequeña, sus agricultores venden menos al mismo precio y pierden.
! Ingreso no es beneficio. Al subir la cantidad también suben los costes; para hablar de beneficio hay que restarlos.
~ Truco IN-SU: __in__elástica, __su__bir el precio. Elástica, bajarlo.
? Un hotel llena siete de diez habitaciones a 100 €. ¿Ganará 770 € si sube a 110 €? :: Solo si no pierde ningún cliente. Depende de la elasticidad: si baja más de un 10 % la ocupación, ingresará menos.
? ¿Qué debe hacer con el precio quien vende un bien con elasticidad 6 y quiere ingresar más? :: Bajarlo: la cantidad crecerá mucho más, en proporción, que lo que baja el precio.

## 5.1.10 | Elasticidad cruzada: sustitutivos, complementarios e independientes | 3 | PEC 1 y 3
= Elasticidad cruzada: tanto por ciento que varía la cantidad demandada de un bien cuando el precio de **otro** varía un 1 %.
$$ ε_{ij}=[Δq_i/q_i]:[Δp_j/p_j]=[Δq_i/Δp_j]·[p_j/q_i]
Aquí lo que decide es el **signo**.
- __Signo positivo: sustitutivos.__ Sube el precio de uno y se compra más **del otro**, porque la gente se cambia. Ejemplos: mantequilla y margarina, autobús y metro.
- __Signo negativo: complementarios.__ Sube el precio de uno y se compra menos **de los dos**, porque se usan juntos. Ejemplos: café y azúcar, coche y gasolina.
- __Cero: independientes.__ Lo que le pase a uno **no afecta** al otro. Ejemplo: la sal y las entradas de cine.
@ a-cruz
> El precio de los conos sube un 10 % y la demanda de helado baja un 8 %. Elasticidad cruzada: −8 / 10 = **−0,8**. Son complementarios.
- Señal de sustitutivos: si desapareciera uno, usarías el otro. Señal de complementarios: se usan **juntos** o uno forma parte del otro.
- La complementariedad puede ser desigual: el precio de la gasolina afecta mucho a los viajes en coche, y los viajes en coche apenas al precio de la gasolina.
! En el gráfico de demanda, un cambio del precio de otro bien **desplaza** la curva. En la curva de relación, en cambio, es un movimiento a lo largo de ella.
? Elasticidad cruzada de +1,9 entre dos bienes. ¿Qué son? :: Sustitutivos: al encarecerse uno se compra más del otro.
? ¿Qué signo tiene la elasticidad cruzada entre impresoras y cartuchos? :: Negativo: son complementarios.

## 5.1.11 | Elasticidad renta: bienes normales, de lujo e inferiores | 3 | PEC 1 y 3
= Elasticidad renta: tanto por ciento que varía la cantidad demandada cuando la renta varía un 1 %.
$$ ε_m=[Δq/q]:[Δm/m]=[Δq/Δm]·[m/q]
Aquí importan el **signo** y el **valor**.
Imagina que te suben el sueldo un 10 %:
- __Normal de lujo__ (elasticidad **mayor que 1**): compras mucho más, por encima del 10 %. Ejemplos: joyas, cruceros.
- __Normal de primera necesidad__ (entre **0 y 1**): compras algo más, pero menos del 10 %. Ejemplos: pan, leche, ropa básica. Ya comías pan antes de la subida.
- __Inferior__ (**menor que 0**): compras **menos**, porque ahora puedes pagar algo que te gusta más. Ejemplos: la marca blanca más barata, los viajes largos en autobús.
@ a-engel
- Un mismo bien puede ser de lujo para una persona y de primera necesidad para otra, y cambiar con la renta: el cava puede ser de lujo con renta baja, de primera necesidad con renta media e inferior cuando se pasa al champán.
- Un bien es inferior por cómo **reacciona a la renta**, no por ser malo.
> La renta pasa de 1.200 a 1.500 € (+25 %) y las cenas fuera, de 2 a 3 al mes (+50 %). Elasticidad renta: 50 / 25 = **2**, bien de lujo para esa persona.
! De lujo no significa caro: significa que su consumo crece **más que en proporción** a la renta.
? Elasticidad renta de 0,5. ¿Qué bien es? :: Normal, de primera necesidad.
? ¿Puede el mismo bien ser de lujo para Ana y de primera necesidad para Berta? :: Sí. La elasticidad renta depende de las preferencias y del nivel de renta de cada persona.

# 5 | De qué depende la oferta
## 5.2 | La función de oferta | 2
$$ q_i=f(p_i, T, f_p, e)
La cantidad que se ofrece depende de cuatro cosas. Con una panadería:
- __$T$, la tecnología.__ Compra un horno que hace el doble de pan en el mismo tiempo. Producir sale más barato y la oferta va a la **derecha**.
- __$f_p$, el precio de los factores__ (salarios, materias primas, energía). Sube la harina o la luz. Producir sale más caro y la oferta va a la **izquierda**.
- __$e$, las expectativas.__ Quien vende algo que se puede guardar, como el aceite, espera que mañana suba el precio. Hoy **guarda** producto y la oferta de hoy va a la **izquierda**.
- __$p_i$, el precio del propio bien.__ Sube el pan. La curva **no se mueve**: la panadería se desplaza a lo largo de ella y hornea más.
> Aceite de oliva hacia 2023: se temían cosechas escasas, se retuvo producto y el precio subió antes de que faltara. La OPEP hace algo parecido a propósito cuando limita la extracción de petróleo.
### Inteligencia artificial y oferta
La IA abarata producir y empuja la oferta a la derecha. A favor: costes menores, productos nuevos, empleos nuevos. En contra: riesgo de producir más de lo que se demanda, puestos sustituidos, dependencia de chips y materias primas, impacto ambiental y acceso desigual.
+ Producir de forma sostenible (ganado en libertad, agricultura ecológica) suele ser más caro: la oferta queda más a la izquierda y el precio sube. Por eso se plantean ayudas o normas.
? Sube el salario del sector. ¿Qué le pasa a la oferta? :: Se desplaza a la izquierda: producir cuesta más.
? Los productores esperan que el precio suba el mes que viene. ¿Qué hacen hoy? :: Guardan parte de la producción; la oferta actual se desplaza a la izquierda.

## 5.2.1 | Elasticidad precio de la oferta | 2 | PEC 3
= Elasticidad precio de la oferta: tanto por ciento que varía la cantidad ofrecida cuando el precio varía un 1 %.
$$ ε_s=[Δq_s/q_s]:[Δp/p]=[dq_s/dp]·[p/q_s]
Es siempre **positiva**, porque precio y cantidad ofrecida van en el mismo sentido.
| Valor | Oferta | Si el precio sube un 50 %, la cantidad sube |
| 0 | Totalmente inelástica (vertical) | Nada: entradas de un estadio lleno |
| Entre 0 y 1 | Inelástica | Un 25 %, por ejemplo |
| 1 | Unitaria | Un 50 % |
| Más de 1 | Elástica | Un 75 %, por ejemplo |
| Infinito | Totalmente elástica (horizontal) | Cualquier cantidad a ese precio |
Los extremos se entienden mejor con un caso. En un estadio lleno no caben más asientos: por mucho que suba la entrada, se ofrecen los mismos (0). En el otro extremo, si se puede producir siempre al mismo coste, se ofrece lo que se pida a ese precio (infinito).
@ a-ofe
$$ q=20.000p ⟹ ε=20.000·[p/(20.000p)]=1 ;; q=40.000+20.000p ⟹ ε=[20.000p/(40.000+20.000p)]<1
Suele ser más elástica cuanto más **tiempo** hay para adaptarse y más fácil es conseguir factores.
? Una oferta lineal que pasa por el origen, ¿qué elasticidad tiene? :: Uno en todos sus puntos, sea cual sea la pendiente.

# 6 | Cuando el mercado se mueve
## 5.3 | Moverse por la curva o desplazar la curva | 3 | PEC 1 y 3
@ a-mov
Las dos cosas hacen que se compre más o menos, pero por causas distintas:
- __Movimiento a lo largo:__ cambia el **precio del propio bien**. Pasas de un punto a otro de la **misma** curva. Se dice que cambia la **cantidad demandada** (u ofrecida).
- __Desplazamiento:__ cambia cualquier **otro** factor. A cada precio se compra más o menos que antes, así que hay que dibujar una curva **nueva**. Se dice que cambia la **demanda** (o la oferta).
¿Más gente en el cine? Si es porque baja la entrada, movimiento. Si es por una campaña de publicidad, desplazamiento a la derecha.
| Qué ocurre | La demanda de cine y por qué |
| Sube el precio del teatro (sustitutivo) | Va a la **derecha**: parte del público del teatro se pasa al cine |
| Sube el aparcamiento de al lado (complementario) | Va a la **izquierda**: la salida completa cuesta más |
| Baja la entrada de cine | **No se mueve**: hay movimiento a lo largo |
| Sube la renta y el cine es normal | Va a la derecha: la gente puede ir más |
| Sube la renta y el cine es inferior | Va a la izquierda: la gente se pasa a planes más caros |
| Se pone de moda salir | Va a la derecha: han cambiado los gustos |
+ Regla: ¿la variable que cambia está en los **ejes** del gráfico? Si está, movimiento. Si no está, desplazamiento.
! Si se desplaza la demanda, la oferta **no** se desplaza: hay un movimiento a lo largo de la oferta hasta el nuevo equilibrio, y al revés.
? Se abarata el café. ¿Aumenta la demanda de café? :: No; aumenta la cantidad demandada. La curva no se mueve.

## 5.3.1 | Qué mueve cada curva y qué pasa con el equilibrio | 3 | PEC 1 y 3
@ a-des
| Se desplaza | Precio | Cantidad | Causas típicas |
| **Demanda a la derecha** | Sube | Sube | Más renta (bien normal), sube un sustitutivo, baja un complementario, moda |
| **Demanda a la izquierda** | Baja | Baja | Menos renta, baja un sustitutivo, sube un complementario |
| **Oferta a la derecha** | Baja | Sube | Mejor tecnología, factores más baratos, buena cosecha, subvención |
| **Oferta a la izquierda** | Sube | Baja | Factores más caros, sequía, huelga, impuesto al productor |
Un ejemplo de cada curva:
- __Se mueve la demanda.__ Se ponen de moda las bicis. Al precio de siempre faltan bicis, el precio sube y las tiendas traen más. Suben **los dos**.
- __Se mueve la oferta.__ Una sequía arruina la cosecha de tomate. Al precio de siempre faltan tomates y el precio sube, pero se venden **menos**. Precio y cantidad van al revés.
### Si se mueven las dos
| Movimiento | Seguro | Depende de cuál se mueva más |
| Las dos a la derecha | **Sube la cantidad** | El precio |
| Las dos a la izquierda | **Baja la cantidad** | El precio |
| Demanda derecha y oferta izquierda | **Sube el precio** | La cantidad |
| Demanda izquierda y oferta derecha | **Baja el precio** | La cantidad |
Se entiende comparando los dos efectos por separado. Si la demanda y la oferta van a la derecha, **las dos** empujan la cantidad hacia arriba: eso es seguro. En cambio, la demanda empuja el precio hacia arriba y la oferta hacia abajo. Gana la que se mueva más.
### Receta de respuesta
1. ¿Afecta a compradores (demanda) o a productores (oferta)?
2. ¿Hacia la derecha (más) o hacia la izquierda (menos)?
3. Al precio inicial, ¿hay exceso de demanda o de oferta?
4. ¿Hacia dónde va el precio y cuál es el nuevo equilibrio?
~ Demanda: precio y cantidad van **de la mano**. Oferta: van **a la contra**.
? Suben a la vez la demanda y la oferta. ¿Qué es seguro? :: Que sube la cantidad. El precio depende de cuál se desplace más.
? Baja el precio del azúcar. ¿Qué ocurre en el mercado de helados? :: Baja un coste: la oferta va a la derecha, baja el precio y sube la cantidad.

## 6 | Tres mercados resueltos paso a paso | 2
### Naranjas: mejores fertilizantes
Sube la producción, la oferta va a la derecha, sobra producto al precio inicial y el precio baja. Como la **demanda** es inelástica, el precio cae más que lo que sube la cantidad y el ingreso de los agricultores **disminuye**. Por eso a veces se destruye parte de la cosecha.
@ a-nar
### Vivienda en la costa
La llegada de compradores europeos y de dinero no declarado empujó la demanda; las buenas expectativas de los constructores empujaron la oferta. Subieron la cantidad y también el precio, porque la demanda creció **más** que la oferta.
@ a-viv
### Coches cuando la OPEP encarece el petróleo
La energía es un factor de producción: la oferta de coches va a la izquierda, falta producto al precio inicial, el precio sube y la cantidad baja.
! El material habla de «oferta inelástica» en el caso de las naranjas. La que tiene que ser inelástica para que baje el ingreso es la **demanda**.
? ¿Qué condición hace que una buena cosecha perjudique al agricultor? :: Que la demanda sea inelástica: el precio cae en mayor proporción de lo que sube la cantidad.

# 7 | Qué es la economía
## 8.1 | Definición, método y ramas | 1
= Economía: ciencia social que estudia cómo satisfacer necesidades casi ilimitadas con recursos **escasos** que admiten usos distintos.
= Microeconomía: estudia las decisiones de consumidores y empresas y cómo funcionan los mercados.
= Macroeconomía: estudia la economía en conjunto: paro, inflación, tipos de interés, déficit.
= Economía positiva: describe lo que **es**, sin valorar. Por ejemplo: «si sube el alquiler máximo, baja la oferta».
= Economía normativa: dice lo que **debería ser**, con juicios de valor. Por ejemplo: «el alquiler debería ser más barato».
Es una ciencia por su método: usa hipótesis, modelos y datos. Como experimentar es difícil, la **historia** hace de laboratorio. Los modelos omiten detalles, así que conviene revisar si sus supuestos son realistas.
? «El Estado debería subir el salario mínimo». ¿Positiva o normativa? :: Normativa: expresa lo que debería hacerse.

## 8.1.2 | Escasez, factores y frontera de posibilidades de producción | 2
La escasez existe en todas las sociedades, también en las ricas, porque las necesidades crecen con la renta.
Para producir hacen falta tres cosas. En un viñedo:
- __Recursos naturales:__ lo que da la **naturaleza**. La tierra y el agua. En otros sectores, el petróleo.
- __Trabajo:__ el **tiempo y las capacidades** de las personas. Las horas de quien poda y vendimia.
- __Capital:__ bienes duraderos que sirven para **producir otros**. El tractor, la bodega o el programa de facturación.
= Frontera de posibilidades de producción: combinaciones máximas de bienes que puede producir una sociedad con sus recursos y su tecnología.
@ a-fpp
- Es **decreciente** por el coste de oportunidad: para producir más de un bien hay que renunciar a parte del otro.
- Crecimiento económico: la frontera se desplaza hacia fuera por **mejor técnica** o **más factores**.
> Si pasar de A a B da 16 coches más y quita 20 toneladas de trigo, cada coche cuesta 20 / 16 = **1,25 toneladas** de trigo.
! El dinero no es un factor productivo ni capital en este sentido: el capital son las máquinas y los edificios.
? Un país con fábricas paradas, ¿dónde está respecto a su frontera? :: Dentro: usa mal sus recursos, es ineficiente.
? ¿Qué dos cosas desplazan la frontera hacia fuera? :: La mejora de la tecnología y el aumento de los factores productivos.

## 8.1.3 | Quién decide qué se produce: planificación, mercado y flujo circular | 1
Toda sociedad responde a tres preguntas: **qué**, **cómo** y **para quién** producir.
Hay dos formas extremas de responder:
- __Planificación central:__ decide el **Estado**, que es dueño del capital. Un plan fija cuántos zapatos se fabrican y para quién. Funciona por **autoridad**.
- __Mercado:__ deciden **millones** de compradores y vendedores. Nadie da la orden: si faltan zapatos, sube su precio y a más empresas les compensa fabricarlos. Los **precios** orientan y el intercambio es **voluntario**.
= Mano invisible: idea de Adam Smith (1776) de que cada persona, buscando su propio interés, contribuye sin proponérselo al interés general, guiada por los precios.
- **Del trueque al dinero.** El trueque exige que cada uno quiera justo lo que tiene el otro. El dinero lo evita: debe ser divisible, transportable y duradero. Pasó de mercancías a metales, después a recibos con oro detrás y hoy se apoya solo en la **confianza**.
- **Especialización.** Cada uno hace lo que mejor sabe y se produce más. Su límite es el **tamaño del mercado**: por eso la UE o la globalización amplían la división del trabajo.
@ a-flujo
? ¿Qué limita la especialización? :: El tamaño del mercado: con pocos clientes no se puede vivir de hacer una sola cosa.
? ¿En qué se basa el sistema de mercado? :: En el intercambio voluntario, orientado por los precios.
`;
