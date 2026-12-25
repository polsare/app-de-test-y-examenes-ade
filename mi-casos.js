// Casos largos de Microeconomía: [título, historia, preguntas enlazadas]. Mismo formato que mi-abi.js.
const MICASOS=[];
MICASOS.push(['La lonja de Punta Brava',`En la lonja de Punta Brava se subasta merluza cada mañana. Un estudio estima, para un día normal, la demanda $Q_d=600-20P$ y la oferta $Q_s=40P-120$, con P en euros por kilo y Q en kilos.
Ese verano ocurren varias cosas. Primero, un temporal impide salir a la mitad de la flota. Después, el ayuntamiento quiere poner un tope de precio «para proteger a las familias». Por último, la Consejería estudia un impuesto de 3 € por kilo para financiar la recuperación del caladero.`,String.raw`
? 11 6,9 e
Un día normal, ¿cuál es el equilibrio y cuánto valen los excedentes?
= **Equilibrio.** Es el precio con el que los compradores quieren justo lo que los pescadores ofrecen. Se igualan las dos funciones y se despeja P. Después se sustituye P en la demanda para hallar la cantidad.
$$ 600-20P=40P-120 ⟹ 720=60P ⟹ P=12 € ;; Q=600-20·12=360 "kg"
**Excedentes.** Son los dos triángulos que hay entre el precio y cada curva. La demanda corta el eje de precios en 600/20 = 30 €: a ese precio nadie compra. La oferta lo corta en 120/40 = 3 €: a ese precio nadie pesca. La base de los dos triángulos es la cantidad, 360 kg.
$$ EC=[(30-12)·360/2]=3.240 € ;; EP=[(12-3)·360/2]=1.620 €
@x-exc:30:0.05:3:0.025@
El primero es lo que se ahorran los compradores respecto a lo que habrían pagado. El segundo, lo que ganan los pescadores por encima de lo mínimo que habrían aceptado. En total, la lonja genera 4.860 € de bienestar cada día.
* Equilibrio: P = 12 € y Q = 360 kg :: #12&#360
* Excedente del consumidor de 3.240 € :: #3240
* Excedente del productor de 1.620 €, desde P = 3 € :: #1620
% Busca dónde corta cada curva el eje de precios.

? 11 19,20 d
Explica con un gráfico qué ocurre durante el temporal con la demanda, la oferta, el precio y la cantidad.
= El temporal reduce lo que se puede pescar a cualquier precio. No es un cambio del precio: es otro factor de la oferta. La **oferta se desplaza a la izquierda**.
A 12 € hay exceso de demanda. Los compradores pujan y el precio sube. La cantidad baja.
La demanda no se desplaza: al subir el precio, las familias compran menos merluza, un movimiento a lo largo de la curva.
@x-tem@
* La oferta se desplaza a la izquierda :: oferta&(izquierda|disminuy|reduc)
* Sube el precio y baja la cantidad :: sube&(baja|menos)
* La demanda no se mueve: hay movimiento a lo largo :: a lo largo|no se (desplaza|mueve)|cantidad demandada
% ¿Qué curva depende de los barcos?

? 11 6,20 e
Con el temporal, la oferta pasa a ser $Q_s=20P-120$. Calcula el nuevo equilibrio. ¿Ingresan los pescadores más o menos que un día normal?
= La demanda es la de siempre. Solo cambia la oferta: con la mitad de barcos, a cada precio se pesca menos.
$$ 600-20P=20P-120 ⟹ 720=40P ⟹ P=18 € ;; Q=600-20·18=240 "kg"
Ingreso de un día normal: 12 · 360 = 4.320 €. Con temporal: 18 · 240 = 4.320 €. Ingresan **lo mismo**.
Entre esos dos puntos, lo que se pierde en cantidad se compensa con el precio: la elasticidad media de ese tramo es 1 en valor absoluto. Pero no todos quedan igual: quien no ha podido salir no cobra nada y quien ha salido gana más.
* Nuevo equilibrio: P = 18 € y Q = 240 kg :: #18&#240
* Compara los ingresos: 4.320 € en los dos casos :: #4320
* Lo relaciona con la elasticidad del tramo o con quién gana y quién pierde :: elastic|unitaria|quien|flota|compens
% El ingreso es precio por cantidad.

? 11 7,8 e
Durante el temporal, el ayuntamiento fija un tope de 15 €. ¿Qué cantidad se vende y cuánta gente se queda sin merluza? ¿Protege la medida a las familias?
= El equilibrio con temporal estaba en 18 €. Un tope de 15 € queda por debajo, así que tiene efecto. Se sustituye 15 en las dos funciones:
$$ Q_d=600-20·15=300 ;; Q_s=20·15-120=180 ;; 300-180=120
Se venden solo **180 kg**, los que se ofrecen. Hay un exceso de demanda de **120 kg**.
Protege a las familias que consiguen merluza: pagan 3 € menos por kilo. Perjudica a las que no la encuentran, que sin tope habrían comprado 60 kg más en conjunto. Puede haber colas y ventas fuera de la lonja.
@x-tope:30:0.05:6:0.05:15@
* A 15 € se demandan 300 kg y se ofrecen 180 :: #300&#180
* Exceso de demanda de 120 kg; se venden 180 :: #120
* Valora a quién ayuda y a quién perjudica :: (pagan menos|ayuda|benefici|protege|ganan)|(perjudic|sin merluza|colas|pierden)
% Se vende la cantidad menor.

? 11 8,9 e
En un día normal, sin tope, se aplica el impuesto de 3 € por kilo a los pescadores. Calcula el nuevo equilibrio, la recaudación y la pérdida de eficiencia. ¿Quién lo soporta más?
= El comprador paga 3 € más de lo que recibe el pescador. Si P es el precio del comprador, el pescador recibe P − 3.
$$ 600-20P=40(P-3)-120 ⟹ 600-20P=40P-240 ⟹ P=14 € ;; Q=600-280=320 "kg" ;; "Pescador: "14-3=11 €
La recaudación es el impuesto por los kilos que **de verdad** se venden. La pérdida de eficiencia (PIE) es el triángulo de los 40 kg que dejan de venderse.
$$ "Recaudación: "3·320=960 € ;; PIE=[3·(360-320)/2]=60 €
Antes pagaban 12 €. El comprador paga 2 € más y el pescador recibe 1 € menos: lo soporta más el **comprador**, porque la demanda reacciona menos al precio que la oferta en este mercado.
Que haya pérdida de eficiencia supone que no hay otros efectos. Si el caladero está agotándose, pescar menos también tiene un valor que este cálculo no recoge.
@x-imp:30:0.05:3:0.025:3@
* Comprador 14 €, pescador 11 € y 320 kg :: #14&#11&#320
* Recaudación de 960 € :: #960
* Pérdida de eficiencia de 60 € :: #60
* Lo soporta más el comprador (2 € frente a 1 €) :: comprador|consumidor|famili
% Escribe la oferta con lo que recibe el pescador: P − 3.

? 11 15,20 d
El pollo es un sustitutivo de la merluza. ¿Qué pasa en el mercado del pollo durante el temporal y qué signo tiene la elasticidad cruzada?
= Al encarecerse la merluza, parte de las familias compra pollo. La demanda de pollo se **desplaza a la derecha**, porque cambia el precio de otro bien, no el del pollo. Suben el precio y la cantidad de pollo.
La elasticidad cruzada de la demanda de pollo respecto al precio de la merluza es **positiva**: los dos cambian en el mismo sentido.
@x-pollo@
* La demanda de pollo se desplaza a la derecha :: derecha|aumenta la demanda|sube la demanda
* Suben el precio y la cantidad de pollo :: sub(e|en)&precio
* Elasticidad cruzada positiva :: positiv
% En el mercado del pollo, el precio de la merluza es «otro factor».
`],
['El cheque comedor',`Lucía tiene 120 € al mes para comer fuera de casa entre el comedor universitario (x), a 6 € el menú, y bocadillos (y), a 3 €. Su utilidad es $U=xy$.
La universidad quiere que los estudiantes usen más el comedor y propone bajar el menú a 1,50 €. El sindicato de estudiantes prefiere un cheque en dinero.
Su compañero Iván tiene los mismos 120 €, pero para él un menú y un bocadillo sirven igual para comer.`,String.raw`
? 12 9 e
Escribe la recta de balance de Lucía, sus cortes y su pendiente. ¿Cuál es el coste de oportunidad de un menú?
= La recta dice que lo gastado en menús más lo gastado en bocadillos suma los 120 €. Los cortes salen de gastar todo en un solo bien: 120/6 menús o 120/3 bocadillos. La pendiente es el precio de x entre el de y, con signo menos.
$$ 6x+3y=120 ;; "Cortes: "x=20, y=40 ;; "Pendiente: "-[6/3]=-2
Con los 6 € de un menú podría comprar dos bocadillos de 3 €. Por eso cada menú le cuesta renunciar a **dos bocadillos**.
* Recta 6x + 3y = 120 :: 6x ?\+ ?3y ?= ?120
* Cortes en 20 menús y 40 bocadillos :: #20&#40
* Pendiente −2: cada menú cuesta dos bocadillos :: #2|dos bocadillos
% Gasta los 120 € en un solo bien, y después en el otro.

? 12 13 e
Halla su cesta óptima antes de la rebaja, desarrollando la tangencia, y su utilidad.
= **Paso 1, la tangencia.** En la mejor cesta, lo que Lucía está dispuesta a cambiar (RMS) es igual a lo que pide el mercado (cociente de precios). De ahí sale una relación entre y y x. **Paso 2, el presupuesto.** Se mete esa relación en la recta de balance.
$$ RMS=[UMg_x/UMg_y]=[y/x]=[6/3]=2 ⟹ y=2x ;; 6x+3·2x=120 ⟹ 12x=120 ⟹ x=10, y=20 ;; U=10·20=200
Comprobación: 10 menús son 60 € y 20 bocadillos, otros 60 €. Gasta los 120.
@x-opt:1:1:6:3:120@
* Plantea y/x = 6/3, es decir, y = 2x :: y ?= ?2x|y ?/ ?x
* Cesta (10, 20) :: #10&#20
* Utilidad de 200 :: #200
% Tangencia y recta de balance.

? 12 17,18 e
El menú baja a 1,50 €. Calcula la nueva cesta y separa los efectos sustitución y renta sobre los menús.
= **Cesta final.** Se repite la tangencia con el precio nuevo, 1,50 €, y se gastan los 120 €.
$$ [y/x]=[1,5/3]=0,5 ⟹ y=0,5x ;; 1,5x+3·0,5x=120 ⟹ x=40, y=20
**Cesta auxiliar.** Es la que compraría con los precios nuevos si no hubiera ganado bienestar. Mantiene la utilidad de antes (200) y la relación nueva, y = 0,5x.
$$ x·0,5x=200 ⟹ x^2=400 ⟹ x=20, y=10
**Efectos.** El de sustitución (ES) va de la cesta inicial, con 10 menús, a la auxiliar, con 20. El de renta (ER), de la auxiliar a la final, con 40.
$$ ES=20-10=10 ;; ER=40-20=20 ;; ET=30
Toma 10 menús más porque ahora son más baratos que los bocadillos, y otros 20 porque el dinero le cunde más. Los dos efectos van en el mismo sentido: el comedor es para ella un bien normal.
@x-hicks:6:1.5:3:120@
* Cesta final: 40 menús y 20 bocadillos :: #40&#20
* Cesta auxiliar: 20 menús y 10 bocadillos :: #20&#10
* Sustitución 10, renta 20 y total 30 :: #10&#20&#30
* Es un bien normal porque los dos efectos van en el mismo sentido :: normal
% En la cesta auxiliar usa la utilidad de 200, no la renta.

? 12 10,17 e
La rebaja cuesta a la universidad 4,50 € por menú. Con ese mismo gasto se podría dar un cheque a Lucía. ¿Cuántos menús tomaría y qué utilidad tendría? Compara las dos medidas.
= Con la rebaja toma 40 menús: la universidad gasta 40 · 4,50 = **180 €**.
Con un cheque de 180 € tendría 300 € y los precios iniciales. Como U = xy, gasta la mitad en cada bien, 150 €: 150/6 menús y 150/3 bocadillos.
$$ x=[300/2·6]=25 ;; y=[300/2·3]=50 ;; U=25·50=1.250
Con la rebaja, U = 40 · 20 = 800.
Con el cheque está mejor (1.250 frente a 800), pero toma **menos** menús (25 frente a 40). La rebaja consigue el objetivo de la universidad, porque añade un efecto sustitución. El cheque es mejor si solo importa el bienestar de Lucía.
* La rebaja cuesta 180 € :: #180
* Con el cheque: 25 menús y 50 bocadillos :: #25&#50
* Utilidades de 1.250 y 800 :: #1250&#800
* Concluye que la rebaja da más menús y el cheque, más utilidad :: rebaja&cheque|mas menus
% Un cheque aumenta la renta y no cambia los precios.

? 12 3,15 e
¿Cuál es la función de utilidad de Iván y qué compra antes y después de la rebaja?
= Para él son **sustitutivos perfectos** uno por uno: $U=x+y$.
Antes: un menú cuesta 6 € y un bocadillo, 3 €. Por euro, el bocadillo da el doble. Compra **40 bocadillos** y ningún menú.
Después: el menú cuesta 1,50 €. Ahora da más por euro. Compra **80 menús** y ningún bocadillo.
La tangencia no sirve: siempre elige un extremo. Con el menú a 3 € le daría igual cualquier reparto.
@x-sus:1:1:6:3:120:1.5@
* U = x + y: sustitutivos perfectos :: sustitutiv|x ?\+ ?y
* Antes: 40 bocadillos y ningún menú :: #40
* Después: 80 menús y ningún bocadillo :: #80
* Lo explica con la utilidad por euro o la solución de esquina :: por euro|barat|esquina|extremo|precio
% ¿Qué opción llena igual por menos dinero?
`],
['Obrador Trigal',`Nadia deja su empleo, en el que ganaba 22.000 € al año, para abrir el obrador Trigal. Mete 50.000 € de ahorros que le daban un 4 % anual. El primer año ingresa 96.000 € y gasta 70.000 € en harina, alquiler, energía y un ayudante.
Trigal vende pan en un mercado con cientos de obradores y no influye en el precio. Su coste diario a corto plazo es $CT=0,5q^2+2q+72$, con q en decenas de barras y el coste en euros. Los 72 € son el alquiler del local, que está comprometido hasta final de año.
Un vendedor le ofrece un horno que ahorra energía, y Nadia ya ha gastado 3.000 € en adaptar el local para él, sin posibilidad de recuperarlos.`,String.raw`
? 13 1 e
Calcula el beneficio contable y el económico del primer año. ¿Ha sido una buena decisión en términos económicos?
= El contable resta solo lo que ha pagado. El económico resta también aquello a lo que ha renunciado: el sueldo de su antiguo empleo y el 4 % que le daban sus ahorros. Los 50.000 € no se restan, porque siguen siendo suyos dentro del negocio.
$$ "Contable: "96.000-70.000=26.000 €
$$ "Coste de oportunidad: "22.000+0,04·50.000=24.000 €
$$ "Económico: "26.000-24.000=2.000 €
Sí: gana 2.000 € más que con su mejor alternativa. Es un beneficio extraordinario pequeño.
* Beneficio contable de 26.000 € :: #26000
* Costes de oportunidad de 24.000 €, con el rendimiento y no los 50.000 € :: #24000
* Beneficio económico de 2.000 €, bien interpretado :: #2000
% ¿Qué tendría si no hubiera abierto?

? 13 10,16 e
Escribe el coste marginal, el variable medio y el total medio. ¿Con qué cantidad es mínimo el coste total medio y cuánto vale?
= El marginal sale de derivar el coste total. Los medios, de dividir entre q: el variable sin los 72 € fijos y el total con ellos.
$$ CMg=q+2 ;; CVMe=0,5q+2 ;; CTMe=0,5q+2+[72/q]
El total medio es mínimo donde su derivada vale cero:
$$ 0,5-[72/q^2]=0 ⟹ q^2=144 ⟹ q=12 ;; CTMe=6+2+6=14 €
Comprobación: CMg = 12 + 2 = 14 €. El marginal corta al medio en su mínimo.
@x-cost:0:0.5:2:72@
* CMg = q + 2 y CVMe = 0,5q + 2 :: q ?\+ ?2&0\.5q ?\+ ?2
* Mínimo con q = 12 (120 barras) :: #12
* Coste total medio mínimo de 14 € por decena :: #14
% Divide para los medios y deriva para el marginal.

? 13 17 e
La decena de barras se paga a 10 €. ¿Cuánto produce Trigal, qué resultado obtiene y le conviene abrir?
= Trigal no influye en el precio, así que produce hasta que la última decena cuesta lo mismo que cobra: P = CMg. Después se resta el coste total a los ingresos.
$$ P=CMg ⟹ q+2=10 ⟹ q=8 ;; B=10·8-(32+16+72)=80-120=-40 €
Pierde 40 € al día. Si cerrara, tendría que pagar el alquiler y perdería 72 €. El precio (10 €) cubre el coste variable medio (6 €). A corto plazo **le conviene abrir**.
@x-cost:0:0.5:2:72:10@
* Produce 8 decenas, con P = CMg :: #8
* Pierde 40 € al día :: #40
* Abre porque cerrando perdería 72 €, o porque cubre el coste variable medio :: #72|variable
% Calcula la pérdida abriendo y la pérdida cerrando.

? 13 14,17 d
Si el precio sigue en 10 € cuando acabe el contrato de alquiler, ¿qué debería hacer? ¿Qué precio necesitaría para quedarse?
= A final de año el alquiler deja de ser un coste comprometido: a largo plazo todos los costes se pueden evitar. Con 10 € no cubre su coste medio mínimo, que es 14 €. Debería **dejar el negocio**, o buscar una forma de producir más barato.
Necesita al menos **14 €** por decena. Con ese precio tendría beneficio económico cero, si los costes incluyen su sueldo y el rendimiento de sus ahorros, y ganaría lo mismo que en su mejor alternativa.
* A largo plazo no hay costes fijos comprometidos :: largo plazo|contrato|evitar|variables
* Debería salir, porque 10 € no cubre el coste medio :: sal|cerr|dejar|abandon
* Necesita al menos 14 € :: #14
% ¿Qué cambia cuando acaba el contrato?

? 13 7 d
El horno cuesta 8.000 € y le ahorraría 7.000 € en total durante su vida útil. El vendedor le dice: «Ya has gastado 3.000 € en la obra: sería una pena no comprarlo». ¿Qué le aconsejas?
= Los 3.000 € son un **coste hundido**: no los recupera ni comprando ni sin comprar. No deben contar.
Desde hoy, el horno cuesta 8.000 € y ahorra 7.000 €: pierde 1.000 €. **No debe comprarlo**.
Si lo compra, habrá gastado 11.000 € para ahorrar 7.000. Si no, habrá perdido 3.000. El argumento del vendedor es la falacia del coste hundido.
* Los 3.000 € son un coste hundido :: hundid|irrecuper|no (los|se) (puede )?recuper
* Compara 8.000 con 7.000 :: #8000&#7000
* No debe comprarlo :: no (debe|deberia|le conviene|comprar|lo compr|compens)
% Olvida lo que ya no se puede cambiar.

? 13 19 d
Otro obrador sí compra el horno, gasta un 30 % menos por barra y empieza a producir más del doble. ¿Bajará su consumo de energía? ¿Cómo se llama lo que ocurre?
= No. Si antes gastaba 100 por 100 barras, ahora gasta 0,7 por barra. Con más de 200 barras consume más de 140: **más que antes**.
Es el **efecto rebote**: al bajar el coste de usar la energía, se usa más. Como el aumento supera todo el ahorro, es la **paradoja de Jevons**. La eficiencia por sí sola no asegura un consumo menor.
* El consumo total aumenta, con un cálculo o razonamiento :: aument|mas que antes|sube|mayor|#140
* Nombra el efecto rebote :: rebote
* Nombra la paradoja de Jevons, porque se supera todo el ahorro :: jevons
% Multiplica el gasto por barra por el número de barras.
`]);
MICASOS.push(['La línea de ferris a Isla Clara',`Solo la naviera Alba une la costa con Isla Clara. La demanda diaria de billetes es $P=68-0,1Q$ y llevar a cada pasajero cuesta 8 €. El barco supone además un coste fijo de 5.000 € al día.
Los vecinos se quejan del precio. La naviera estudia cobrar menos a los residentes. Mientras tanto, la compañía Bruma piensa en entrar en la ruta. Alba ha anunciado que, si entra, bajará los precios «hasta que se vaya».`,String.raw`
? 14 6,7 e
Calcula la cantidad, el precio y el beneficio de Alba si cobra un precio único.
= **Paso 1.** El ingreso total es P · Q y, al derivarlo, sale el ingreso marginal. **Paso 2.** Se iguala a lo que cuesta un pasajero más, 8 €, y sale la cantidad. **Paso 3.** El precio se lee en la **demanda**, no en el cruce. **Paso 4.** El beneficio es lo que deja cada pasajero, 30 €, por el número de pasajeros, menos el coste fijo.
$$ IT=68Q-0,1Q^2 ⟹ IMg=68-0,2Q ;; 68-0,2Q=8 ⟹ Q=300 ;; P=68-0,1·300=38 € ;; B=(38-8)·300-5.000=4.000 €
@x-mon:68:0.1:8:0:5000@
* IMg = 68 − 0,2Q, igualado a 8 :: 0\.2
* Q = 300 billetes y P = 38 € :: #300&#38
* Beneficio de 4.000 € al día :: #4000
% El ingreso marginal tiene el doble de pendiente.

? 14 2,8 e
Compáralo con un precio igual al coste marginal. Calcula la pérdida irrecuperable de eficiencia y el índice de Lerner.
= Primero se busca cuántos viajarían si el billete costara 8 €. La pérdida de eficiencia (PIE) es el triángulo de los viajes que faltan: la base son los pasajeros que ya no viajan y la altura, la diferencia entre el precio y el coste. El índice de Lerner (L) dice qué parte del precio es margen.
$$ 68-0,1Q=8 ⟹ Q=600 ;; PIE=[(38-8)·(600-300)/2]=4.500 € ;; L=[38-8/38]=0,79
Con P = 8 € viajarían 600 personas. Hay 300 que pagarían más de lo que cuesta llevarlas y no viajan. El margen es el 79 % del precio: Alba tiene mucho poder de mercado.
Con P = 8 € la naviera perdería los 5.000 € fijos, así que alguien tendría que cubrirlos.
@x-dwl:68:0.1:8@
* Con P = CMg viajarían 600 personas :: #600
* Pérdida de eficiencia de 4.500 € :: #4500
* Índice de Lerner de 0,79 :: #0.79|#0.789|#0.8
* Lo interpreta: personas que no viajan o poder de mercado :: no viaj|poder|margen|dejan
% La base del triángulo son los pasajeros que faltan.

? 14 9 e
Los residentes tienen la demanda $P_R=48-0,2Q_R$ y los turistas, $P_T=88-0,2Q_T$. ¿Qué precio pondría a cada grupo? ¿Qué necesita para poder hacerlo?
= Se trata a cada grupo como si fuera un mercado aparte: se calcula su ingreso marginal, con el doble de pendiente que su demanda, y se iguala al mismo coste marginal, 8 €. Cada precio se lee en la demanda de su grupo.
$$ "Residentes: "48-0,4Q=8 ⟹ Q=100, P=28 € ;; "Turistas: "88-0,4Q=8 ⟹ Q=200, P=48 €
$$ B=(28-8)·100+(48-8)·200-5.000=5.000 €
Gana 1.000 € más que con el precio único. Es discriminación de **tercer grado**. Necesita poder de mercado, comprobar quién es residente e impedir la reventa: billetes con nombre y documento.
Los residentes pagan 10 € menos que con el precio único y los turistas, 10 € más, porque su demanda es menos elástica.
@x-dis:48:0.2:88:0.2:8:1@
* Residentes: 100 billetes a 28 € :: #100&#28
* Turistas: 200 billetes a 48 € :: #200&#48
* Tercer grado: hay que identificar al residente e impedir la reventa :: tercer|revent|identific|document
* Beneficio de 5.000 €, o razona que gana más que antes :: #5000|gana mas|1000
% Un ingreso marginal para cada grupo y el mismo coste marginal.

? 14 11 e
Si Bruma entra y Alba lo acepta, Alba gana 1.500 € y Bruma 1.200 € al día. Si hay guerra de precios, Alba pierde 500 € y Bruma 800 €. Si Bruma no entra, Alba gana 4.000 €. ¿Entrará Bruma? ¿Es creíble el anuncio de Alba?
= Se resuelve desde el final. Si Bruma ya ha entrado, Alba compara ganar 1.500 € con perder 500 € y prefiere **aceptarla**. Bruma lo sabe: entrando gana 1.200 €, más que 0. **Entra**.
El anuncio **no es creíble**, porque cumplirlo perjudicaría a la propia Alba.
* Si Bruma entra, Alba prefiere aceptar: 1.500 frente a −500 :: #1500&#500
* Bruma entra porque gana 1.200 € :: #1200|entra
* La amenaza no es creíble :: no (es|resulta) creible|no la cumpl|no lo cumpl|no le conviene
% Empieza por lo que hará Alba con Bruma ya en la ruta.

? 14 4,17 d
¿Qué podría hacer Alba para que su amenaza fuera creíble? ¿Y qué haría que la ruta fuera un mercado contestable, aunque solo hubiera una naviera?
= **Amenaza creíble.** Necesita una decisión difícil de deshacer. Por ejemplo, comprar un segundo barco: con exceso de capacidad, llevar más pasajeros le cuesta poco y la guerra de precios le conviene más que compartir. Es una **barrera estratégica**.
**Mercado contestable.** Que entrar y salir no cueste: poder alquilar barcos por meses, muelles abiertos a cualquiera y la misma tecnología. Sin costes hundidos, si Alba sube el precio, otra entra, gana y se va. La posibilidad de entrada mantiene el precio cerca del coste medio.
* Compromiso irreversible, como exceso de capacidad :: capacidad|barco|irrevers|compromis|invert
* Lo identifica como barrera estratégica o explica por qué cambia la decisión :: estrateg|creible|convien
* Contestable: entrar y salir sin costes hundidos :: hundid|entrar y salir|sin coste|alquil
* La amenaza de entrada mantiene el precio bajo :: precio&(baj|coste|cerca)
% Una amenaza convence cuando ya no se puede dar marcha atrás.
`],
['Cafés de Villamar',`En Villamar hay cuatro cadenas de supermercados con cuotas del 40, 30, 20 y 10 % y unas noventa cafeterías, cada una con su estilo.
La cafetería Nube tiene la demanda diaria $P=6-0,02Q$ y el coste $CT=0,01Q^2+0,6Q+90$, en euros.
Compran el café a dos tostadores, Aro y Bema, que venden un producto idéntico con un coste de 4 € por kilo. La demanda de café es $P=22-0,03Q$, con Q en kilos.`,String.raw`
? 14 2,5 e
Mide la concentración de los supermercados con C₂ y con el índice de Hirschman-Herfindahl. ¿Qué estructura tiene ese mercado y cuál el de las cafeterías?
= C₂ suma las cuotas de las dos cadenas mayores. El HHI suma los cuadrados de las cuotas de **todas**, y así pesan más las grandes. Va de casi 0 (muchas empresas pequeñas) a 1 (monopolio).
$$ C_2=0,4+0,3=0,7 ;; HHI=0,4^2+0,3^2+0,2^2+0,1^2=0,16+0,09+0,04+0,01=0,30
Los supermercados son un **oligopolio**: pocas empresas que se vigilan. Las cafeterías, **competencia monopolística**: muchas, con producto diferenciado y entrada fácil.
* C₂ = 0,7 :: #0.7|#70|0\.70
* HHI = 0,30 :: #0.3|0\.30|#3000
* Supermercados: oligopolio :: oligopolio
* Cafeterías: competencia monopolística :: monopolistica
% Suma las dos mayores y, aparte, los cuadrados de todas.

? 14 15 e
Calcula cuántos cafés vende Nube, a qué precio y su beneficio diario.
= Nube tiene su propia demanda decreciente, porque su café no es igual que los demás. Por eso decide como un pequeño monopolio: iguala el ingreso marginal al coste marginal y lee el precio en su demanda.
$$ IMg=6-0,04Q ;; CMg=0,02Q+0,6 ;; 6-0,04Q=0,02Q+0,6 ⟹ Q=[5,4/0,06]=90 ;; P=6-0,02·90=4,2 €
$$ B=4,2·90-(81+54+90)=378-225=153 €
@x-mon:6:0.02:0.6:0.01:90@
* IMg = 6 − 0,04Q y CMg = 0,02Q + 0,6 :: 0\.04&0\.02
* Q = 90 cafés y P = 4,20 € :: #90&(#4.2|#4.20)
* Beneficio de 153 € al día :: #153
% A corto plazo se comporta como un monopolio.

? 14 15 d
¿Qué pasará con Nube a largo plazo si abrir una cafetería es fácil? Dibuja el equilibrio y explica el exceso de capacidad.
= Los beneficios atraen a otras cafeterías parecidas. Los clientes se reparten: la demanda de Nube se desplaza a la **izquierda** y se vuelve más elástica. El proceso acaba cuando su demanda es **tangente al coste medio**: P = CMe y el beneficio económico es cero.
La tangencia queda a la izquierda del mínimo del coste medio. Nube podría servir más cafés con menos coste por unidad: es el **exceso de capacidad**. El precio sigue por encima del coste marginal. A cambio, hay variedad.
@x-cml:6:0.02:0.6:0.01:90:3:0.006@
* Entran cafeterías y la demanda de Nube va a la izquierda :: (entra|abr|atra)&izquierda
* Demanda tangente al coste medio y beneficio económico cero :: tangen&cero|p ?= ?cme
* Exceso de capacidad: a la izquierda del mínimo del coste medio :: capacidad&(minimo|izquierda|menos)
* P sigue siendo mayor que CMg :: (encima|mayor|superior)
% La puerta está abierta.

? 14 10 e
Calcula el precio del café si los dos tostadores forman un cartel, si compiten a lo Cournot y si compiten a lo Bertrand.
= **Cartel.** Actúan como una sola empresa: se iguala el ingreso marginal de todo el mercado al coste marginal.
$$ 22-0,06Q=4 ⟹ Q=300 ;; P=22-9=13 €
**Cournot.** Cada uno elige su cantidad y da por fija la del otro. Al derivar su ingreso, la cantidad propia lleva el doble, 0,06, y la del otro no, 0,03. Como son iguales, producen lo mismo.
$$ 22-0,06q_1-0,03q_2=4 ;; q_1=q_2=q ⟹ 0,09q=18 ⟹ q=200 ;; Q=400 ;; P=22-12=10 €
**Bertrand.** Compiten en precio con un producto idéntico. Mientras uno cobre más de 4 €, al otro le compensa rebajar un poco y quedarse con todos los clientes. Acaban en P = CMg = 4 €, con Q = 600.
Cuanto más compiten, menor es el precio: 13 > 10 > 4.
@x-oli:22:0.03:4@
* Cartel: 300 kg a 13 € :: #300&#13
* Cournot: 200 kg cada uno y 10 € :: #200&#10
* Bertrand: 4 € :: #4
% En Cournot, cada uno deriva su ingreso con la cantidad del otro fija.

? 14 11 d
Aro y Bema pactan en secreto el precio de cartel. ¿Por qué es fácil que el pacto se rompa? ¿Qué dice la ley?
= Si Bema cumple, Aro gana más bajando un poco el precio y quedándose con casi todos los clientes. Bema piensa lo mismo. Romper el pacto es la **estrategia dominante** y las dos acaban ganando menos: es el **dilema del prisionero**.
El pacto dura más si se repite durante años, si es fácil vigilar al otro y si hay castigo. Aquí solo son dos y el producto es idéntico, lo que facilita vigilarse y a la vez hace muy tentador rebajar.
La **ley** prohíbe pactar precios, con multas, y suele perdonar a quien lo denuncia primero. Eso añade otra razón para romperlo.
* Cada uno gana más si rompe el pacto mientras el otro cumple :: romp|rebaj|bajar|incumpl
* Lo relaciona con el dilema del prisionero :: prisionero|dominante
* Los pactos de precios están prohibidos :: prohib|ilegal|multa
* Señala algo que lo haría durar o caer :: repet|vigil|castig|denunci|delat
% ¿Qué haría Aro si estuviera seguro de que Bema va a cumplir?
`],
['El mercado del trigo en Valseco',`En Valseco hay 100 explotaciones iguales que cultivan el mismo trigo, y cualquiera puede empezar a cultivarlo. El coste de cada una es $CT=q^2+4q+36$, en miles de euros, con q en cientos de toneladas. La demanda es $Q=1.400-50P$.
La prensa habla de «los beneficios del trigo», una cooperativa propone que todas se unan para vender como una sola, y un grupo ecologista advierte de que el riego está agotando el acuífero.`,String.raw`
? 14 12 e
Halla la oferta de cada explotación y la del mercado, y el equilibrio a corto plazo.
= **Paso 1.** Cada explotación produce hasta que P = CMg; se despeja q y sale su oferta. **Paso 2.** Como son 100 iguales, la oferta del mercado es 100 veces esa. **Paso 3.** Se iguala a la demanda.
$$ P=CMg=2q+4 ⟹ q=0,5P-2 ;; Q_s=100·(0,5P-2)=50P-200
$$ 1.400-50P=50P-200 ⟹ P=16 ;; Q=600 ;; q=[600/100]=6
* Oferta del mercado: Q = 50P − 200 :: 50p&#200
* P = 16 y Q = 600 :: #16&#600
* Cada una produce q = 6 :: #6
% P = CMg, despeja q y multiplica por 100.

? 14 12,13 e
¿Cuánto gana cada explotación? ¿Qué pasará con el número de explotaciones?
= El beneficio es lo que ingresa cada una menos su coste total con q = 6.
$$ B=16·6-(36+24+36)=96-96=0
El beneficio económico es **cero**: el precio coincide con el mínimo del coste medio. Se comprueba dividiendo el coste entre q y buscando su mínimo:
$$ CMe=q+4+[36/q] ;; 1-[36/q^2]=0 ⟹ q=6 ;; CMe=6+4+6=16
Ya están en el equilibrio a largo plazo: no entra ni sale nadie. Los «beneficios del trigo» de la prensa son contables: cubren el sueldo y el capital de los agricultores, pero no hay nada extraordinario.
* Beneficio económico igual a cero :: cero|#0
* Lo relaciona con el mínimo del coste medio, 16 :: minimo&#16|coste medio
* No entran ni salen: equilibrio a largo plazo :: ni entra|no entra|largo plazo|no (entran|cambia)
* Distingue el beneficio contable del económico :: contable|oportunidad|alternativ
% Compara el precio con el mínimo del coste medio.

? 14 13 e
Crece la exportación y la demanda pasa a ser $Q=2.000-50P$. Calcula el equilibrio a corto plazo, el beneficio de cada explotación y el equilibrio a largo plazo.
= **Corto plazo.** Todavía son 100 explotaciones, así que la oferta es la misma y solo cambia la demanda. Sube el precio y cada una produce más.
$$ 2.000-50P=50P-200 ⟹ P=22 ;; Q=900 ;; q=9 ;; B=22·9-(81+36+36)=198-153=45
Cada una gana 45.000 € por encima de su alternativa.
**Largo plazo.** Esos beneficios atraen a otros agricultores. Entran explotaciones hasta que el precio vuelve a 16, el mínimo del coste medio, donde cada una produce otra vez 6. Para saber cuántas caben, se divide la cantidad total entre lo que produce cada una.
$$ Q=2.000-50·16=1.200 ;; q=6 ;; [1.200/6]=200 "explotaciones"
@x-lp:2000:50:100:4:36@
* Corto plazo: P = 22, Q = 900 y q = 9 :: #22&#900&#9
* Beneficio de 45 (miles de euros) por explotación :: #45
* Largo plazo: P = 16 y Q = 1.200 :: #16&#1200
* 200 explotaciones :: #200
% A corto plazo el número de explotaciones no cambia.

? 14 8,19 d
Si la cooperativa consiguiera que todas vendieran como una sola, ¿qué pasaría con el precio, la cantidad y el bienestar? ¿Sería estable?
= Actuarían como un **monopolio**: reducirían la cantidad hasta que IMg = CMg y subirían el precio. Los agricultores ganarían más, los compradores perderían excedente y habría una pérdida irrecuperable de eficiencia. Con la demanda nueva y las 100 explotaciones, pasarían de vender 900 a un precio de 22 a vender 600 a 28.
Sería **poco estable**: con cien explotaciones, a cada una le conviene vender más al precio alto. Además, como la entrada es libre, los beneficios atraerían a nuevos agricultores. Y un acuerdo así puede chocar con las leyes de competencia, aunque las cooperativas agrarias tienen reglas propias.
@x-dwl:40:0.02:4:0.02@
* Menos cantidad y más precio, como un monopolio :: monopolio&(menos|reduc)|cartel
* Pierden los compradores y hay pérdida de eficiencia :: eficiencia|excedente
* Es inestable: cada una quiere vender más o entran otras :: inestab|poco estable|vender mas|incumpl|entra
% ¿Qué haría una explotación pequeña si las demás cumplen?

? 13 3,18 d
¿Qué falta en las cuentas anteriores, según el grupo ecologista? Explícalo con el precio sombra y con la idea de escala de la economía ecológica.
= El agua del acuífero apenas cuesta a los agricultores, pero gastarla quita agua a otros usos y al futuro. Su **precio sombra** sería mayor que lo que pagan. Si se añadiera, el coste social del trigo subiría y convendría producir menos.
La **economía ecológica** va más allá: la economía es parte de un planeta con límites. Doblar el número de explotaciones puede ser rentable y, a la vez, superar lo que el acuífero recupera. Importa la **escala** total, no solo que cada explotación sea eficiente.
* El agua tiene un coste para la sociedad que no se paga :: agua|acuifero&(coste|no (se )?paga|gratis|barat)
* Usa bien el precio sombra :: sombra
* Habla de límites físicos o de escala :: escala|limit|agot|planeta
% ¿Qué se gasta sin que nadie lo pague?
`]);
