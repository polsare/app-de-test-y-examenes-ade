// Banco de test de Microeconomía. Formato explicado en micro.js: «? manual apartado t», enunciado, «+» correcta y «-» incorrectas, cada una con su porqué tras «::».
const MITEST=[];
MITEST.push(String.raw`
? 11 0 t
Un taller puede dedicar el sábado a fabricar 6 mesas o 18 sillas, con las mismas personas y máquinas. Decide fabricar mesas. ¿Cuál es el coste de oportunidad de cada mesa?
+ Tres sillas, porque es lo que deja de fabricar por cada mesa que produce ese sábado :: El coste de oportunidad es lo que se deja de conseguir al elegir. Por 6 mesas se renuncia a 18 sillas; por una mesa, a 18/6 = 3 sillas.
- Un tercio de silla, porque se obtiene dividiendo las mesas entre las sillas que renuncia a fabricar :: Está invertido. Un tercio de mesa es lo que cuesta cada silla, no cada mesa.
- Las 18 sillas completas, porque es todo lo que ha dejado de producir a lo largo del día :: 18 sillas es el coste de las 6 mesas juntas. La pregunta es por cada mesa, así que hay que dividir.
- Ninguno, porque las personas y las máquinas ya estaban pagadas y habrían trabajado igualmente :: Aunque no haya gasto extra, usar el sábado en mesas impide usarlo en sillas. Eso es un coste de oportunidad.

? 11 0 t
Irene tiene libre la tarde. Sus opciones, de más a menos preferida, son: ir a un concierto gratuito, trabajar tres horas cobrando 45 € y ver una serie en casa. Va al concierto. ¿Cuál es su coste de oportunidad?
+ Los 45 € que habría ganado trabajando, porque es la mejor de las opciones que descarta :: El coste de oportunidad es el valor de la mejor alternativa a la que se renuncia, y esa es el trabajo.
- Los 45 € más el disfrute de la serie, porque renuncia a las dos cosas al ir al concierto :: No podía hacer las dos cosas a la vez. Solo cuenta la mejor alternativa, no la suma de todas.
- Cero, porque el concierto es gratuito y no tiene que pagar ninguna entrada por asistir :: Que no pague nada no significa que no renuncie a nada. Deja de ganar 45 €.
- El disfrute que le habría dado la serie, porque es la opción que menos le gustaba de las tres :: La serie es la peor alternativa. El coste de oportunidad se mide con la mejor de las descartadas.

? 11 1 t
El agua es imprescindible para vivir y suele ser barata; un diamante no es necesario y es carísimo. ¿Qué lo explica?
+ El precio depende de la utilidad de la última unidad, que en el agua abundante es muy baja :: Es la explicación marginalista: como hay mucha agua, el último litro añade poco. Como hay pocos diamantes, uno más añade mucho.
- El precio depende de la utilidad total, que en el caso del diamante es mayor que en el agua :: Es al revés: la utilidad total del agua es enorme. Lo que es baja es la utilidad de un litro más.
- El precio solo depende del coste de producción, y la demanda no influye en ninguno de los dos :: El coste cuenta, pero la demanda también. Marshall las unió como las dos hojas de unas tijeras.
- El agua es barata porque la gente no conoce su verdadera utilidad y valora mal lo que compra :: No hace falta suponer que la gente se equivoca. Con mucha agua disponible, un litro más vale poco para cualquiera.

? 11 1 t
Alfred Marshall comparó la oferta y la demanda con las dos hojas de unas tijeras. ¿Qué quería decir?
+ Que el precio lo determinan las dos a la vez, igual que ninguna hoja corta por sí sola :: Cierra el debate entre quienes miraban solo el coste de producción y quienes miraban solo la utilidad.
- Que la oferta y la demanda se mueven siempre en sentidos contrarios, como las dos hojas :: La imagen no habla de cómo se desplazan. Pueden moverse en el mismo sentido o en sentidos opuestos.
- Que la oferta decide el precio y la demanda solo decide la cantidad que se intercambia :: Las dos influyen en el precio y en la cantidad. Repartir así los papeles contradice la comparación.
- Que el Estado debe cortar los precios cuando se alejan del valor que tiene el trabajo :: Marshall no habla ahí de intervención pública ni de la teoría del valor trabajo.

? 11 2 t
En el modelo económico se supone que las personas son racionales. ¿Qué significa en este contexto?
+ Que comparan los costes y los beneficios de cada opción y eligen la que más les compensa :: Es la definición que se usa en la asignatura. No dice nada sobre qué objetivos debe tener cada uno.
- Que solo toman decisiones correctas, porque disponen de toda la información y nunca se arrepienten :: Racional no quiere decir infalible. Se puede decidir bien con la información que hay y que salga mal.
- Que todas las personas quieren lo mismo y, con la misma renta, comprarían las mismas cosas :: Los gustos pueden ser distintos. La racionalidad se refiere a cómo se elige, no a qué se prefiere.
- Que siempre eligen lo más barato, sin tener en cuenta la calidad ni sus propios gustos :: Lo más barato puede no ser lo que más compensa. Los gustos cuentan como beneficio.

? 11 3 t
La demanda diaria de cafés de una facultad es $Q_d=400-100P$. El precio pasa de 1 € a 1,50 €. ¿Qué ocurre?
+ Baja la cantidad demandada de 300 a 250 cafés y hay un movimiento a lo largo de la curva :: A 1 €: 400 − 100 = 300 cafés. A 1,50 €: 400 − 150 = 250. Solo ha cambiado el precio del propio café, así que se pasa de un punto a otro de la misma curva.
- Baja la demanda de 300 a 250 cafés y la curva se desplaza en paralelo hacia la izquierda :: El cálculo está bien, pero la curva no se desplaza: no ha cambiado nada distinto del precio del café.
- Baja la cantidad demandada de 400 a 350 cafés y hay un movimiento a lo largo de la curva :: A 1 € no se demandan 400, sino 400 − 100 = 300. 400 es la cantidad a precio cero.
- Sube la cantidad demandada de 250 a 300 cafés, porque el precio y la cantidad van en el mismo sentido :: La relación es inversa: el coeficiente del precio es negativo.

? 11 3 t
Una demanda se escribe $q=80-4p$. ¿Cuál es su función inversa, la que se dibuja con el precio en el eje vertical?
+ $p=20-0,25q$, con corte en 20 en el eje de precios y en 80 en el de cantidades :: Se despeja p: 4p = 80 − q, y al dividir entre 4 queda p = 20 − 0,25q. Se comprueba con los cortes: si q = 0, p = 20; si p = 0, q = 80. Son los mismos en las dos formas.
- $p=80-4q$, con corte en 80 en el eje de precios y en 20 en el de cantidades :: Se han cambiado las letras sin despejar. Con p = 20 esta función daría q = 15, y la original da 0.
- $p=20+0,25q$, con corte en 20 en el eje de precios y pendiente positiva :: Hay un error de signo al despejar. Esta sería una curva creciente, no una demanda.
- $p=0,25-20q$, con corte en 0,25 en el eje de precios y pendiente muy inclinada :: Los coeficientes están cambiados de sitio: 80/4 = 20 es el término independiente.

? 11 4 t
Hay 200 consumidores iguales y la demanda de cada uno es $p=30-5q$. ¿Cuál es la demanda del mercado?
+ $Q=1.200-40p$, porque se despeja la cantidad de cada uno y se multiplica por 200 :: Se suman cantidades, no precios. Primero se despeja la de uno: 5q = 30 − p, q = 6 − 0,2p. Después se multiplica por 200: Q = 1.200 − 40p.
- $p=6.000-1.000q$, porque se multiplica por 200 la función de cada consumidor :: Al multiplicar el precio por 200 se suman precios. Lo que hay que sumar son cantidades.
- $Q=6-0,2p$, porque al ser iguales la demanda del mercado coincide con la de cada uno :: Esa es la demanda de una persona. Con 200 personas la cantidad es 200 veces mayor.
- $Q=200-5p$, porque el número de consumidores sustituye al término independiente :: No hay ninguna razón para cambiar un número por otro. Se multiplica toda la función de q.

? 11 4 t
Lucas compra $q=10-p$ y Nadia $q=6-2p$ unidades de un producto, y ninguno puede comprar cantidades negativas. ¿Cuánto se demanda entre los dos cuando el precio es 4 €?
+ 6 unidades, porque Nadia ya no compra nada a ese precio y solo cuenta la cantidad de Lucas :: A 4 € Nadia querría 6 − 8 = −2 unidades, y eso no existe: compra cero desde que el precio llega a 3 €. Lucas compra 10 − 4 = 6. Antes de sumar demandas, mira quién sigue comprando.
- 4 unidades, porque se suman las dos funciones y se obtiene 16 menos tres veces el precio :: 16 − 12 = 4 cuenta a Nadia con una cantidad de −2. No puede comprar menos dos unidades.
- 8 unidades, porque se suman en valor absoluto las cantidades de los dos compradores :: La cantidad de Nadia a 4 € no es 2, sino cero.
- Ninguna, porque basta con que un consumidor salga del mercado para que la demanda sea cero :: La demanda del mercado es la suma. Aunque Nadia no compre, Lucas sí lo hace.

? 11 5 t
Una compañera dice: «la curva de oferta sube porque a un precio más alto compensa producir unidades que cuestan más». ¿Tiene razón?
+ Sí, porque con un precio mayor se pueden cubrir los costes de unidades que antes no compensaban :: Las primeras unidades se hacen con lo más barato. Para producir más hay que pagar horas extra o usar peores máquinas, y eso solo compensa si el precio sube. Por eso la oferta es creciente.
- No, porque la oferta sube solo cuando mejora la tecnología o se abaratan los factores :: Eso desplaza la curva. Que la curva sea creciente se explica por la relación entre precio y coste.
- No, porque cuando el precio sube las empresas venden menos y tienen que reducir la producción :: Quien reacciona así es la demanda. Las empresas ofrecen más si el precio sube.
- Sí, porque a las empresas les cuesta cada vez menos producir y por eso bajan sus costes :: La conclusión es correcta, pero el motivo no: producir más suele costar más por unidad, no menos.

? 11 6 t
La demanda de un mercado es $Q_d=90-3P$ y la oferta es $Q_s=2P-10$. ¿Cuál es el equilibrio?
+ P = 20 y Q = 30, porque a ese precio la cantidad demandada y la ofrecida coinciden :: Se igualan las dos funciones: 90 − 3P = 2P − 10, así que 100 = 5P y P = 20. Se comprueba en las dos: 90 − 60 = 30 y 40 − 10 = 30. Si no salen iguales, hay un error.
- P = 16 y Q = 42, porque se iguala la demanda con la oferta y se resta el término de 10 :: Con P = 16 la oferta es 22, no 42. Al pasar −10 al otro lado cambia de signo: 90 + 10.
- P = 30 y Q = 20, porque a ese precio la cantidad demandada y la ofrecida coinciden :: Están cambiados los nombres. Con P = 30 la demanda sería cero.
- P = 20 y Q = 50, porque el precio se sustituye en la función de oferta y se suma 10 :: El precio es correcto, pero la oferta es 2 · 20 − 10 = 30.

? 11 6 t
En el mercado de alquiler de bicicletas se han alquilado hoy 500 bicicletas. ¿Se puede asegurar que el mercado está en equilibrio?
+ No, porque lo alquilado por unos coincide siempre con lo alquilado a otros, haya equilibrio o no :: Toda operación tiene un comprador y un vendedor, así que lo comprado y lo vendido coinciden siempre. El equilibrio pide más: que a ese precio nadie se quede con ganas de alquilar ni con bicicletas sin alquilar.
- Sí, porque la cantidad que han alquilado los usuarios es igual a la que han alquilado las tiendas :: Esa igualdad se cumple siempre. También cuando hay colas o cuando sobran bicicletas.
- Sí, porque si no hubiera equilibrio no se habría producido ningún intercambio en todo el día :: Fuera del equilibrio también se intercambia: la menor de las dos cantidades.
- No, porque un mercado solo está en equilibrio cuando el precio lo fija la Administración :: El equilibrio es el resultado de la oferta y la demanda. Un precio fijado puede impedirlo.

? 11 7 t
Con $Q_d=90-3P$ y $Q_s=2P-10$, un ayuntamiento fija el precio en 15 €. ¿Qué ocurre?
+ Hay un exceso de demanda de 25 unidades, y solo se venden las 20 que se ofrecen :: A 15 € se demandan 90 − 45 = 45 y se ofrecen 30 − 10 = 20. Faltan 25. Solo se puede vender lo que alguien ofrece: 20.
- Hay un exceso de oferta de 25 unidades, y solo se venden las 20 que se demandan :: Las cantidades están cambiadas: se demandan 45 y se ofrecen 20.
- Hay un exceso de demanda de 25 unidades, y se venden las 45 que quieren los compradores :: El exceso está bien, pero no se pueden vender 45 si solo se ofrecen 20.
- No hay desequilibrio, porque la norma obliga a que las dos cantidades se igualen a 15 € :: Una norma puede fijar el precio, pero no hace que se ofrezca lo mismo que se demanda.

? 11 7 t
Un mercado sin intervención tiene ahora un precio por encima del equilibrio. ¿Qué se espera que pase?
+ Sobra producto, los vendedores compiten entre sí y el precio baja hasta el equilibrio :: A un precio alto se ofrece más de lo que se compra. Quien se queda con género lo rebaja. Al bajar el precio se compra más y se ofrece menos, hasta que las dos cantidades coinciden.
- Falta producto, los compradores compiten entre sí y el precio sube todavía más :: Eso pasa cuando el precio está por debajo del equilibrio: hay más compradores que producto.
- Sobra producto, la demanda se desplaza a la derecha y absorbe todo lo que no se vendía :: Al bajar el precio aumenta la cantidad demandada, pero la curva de demanda no se mueve.
- Sobra producto, la oferta se desplaza a la izquierda y el precio se mantiene donde estaba :: Al bajar el precio disminuye la cantidad ofrecida, sobre la misma curva. Y el precio no se mantiene.

? 11 8 t
El precio de equilibrio de una consulta es de 40 €. El Gobierno aprueba un precio máximo de 55 €. ¿Qué efecto tiene?
+ Ninguno, porque el mercado ya funciona a 40 € y ese precio está permitido por la norma :: Un precio máximo prohíbe cobrar más de una cantidad. El mercado cobra 40 € y la ley permite hasta 55, así que nada cambia. Solo se nota si el tope queda por debajo del equilibrio.
- Aparece escasez, porque un precio máximo siempre hace que se demande más de lo que se ofrece :: Solo ocurre si el tope está por debajo del equilibrio. A 40 € las dos cantidades siguen iguales.
- El precio sube a 55 €, porque los vendedores se colocan siempre en el máximo permitido :: Si subieran a 55 € habría exceso de oferta y el precio volvería a bajar.
- Sobran consultas, porque 55 € está por encima del precio que iguala oferta y demanda :: Sobrarían si 55 € fuera un precio mínimo. Aquí es un máximo y se puede cobrar menos.

? 11 8 t
Para apoyar a los productores de leche, se fija un precio mínimo por encima del equilibrio. ¿Qué resultado cabe esperar?
+ Se produce más leche de la que se compra, y alguien tiene que hacerse cargo del excedente :: A un precio alto los ganaderos ofrecen más y las familias compran menos. Sobra leche. Por eso estas medidas suelen ir acompañadas de compras públicas del excedente.
- Se produce menos leche de la que se quiere comprar, y aparecen colas y mercado negro :: Las colas y el mercado negro aparecen cuando falta producto, es decir, con un precio máximo por debajo del equilibrio.
- Se vende más leche que antes, porque los productores están mejor pagados y ofrecen más :: Ofrecen más, pero se vende lo que se demanda, que ahora es menos.
- No cambia la cantidad vendida, porque la leche es necesaria y se compra a cualquier precio :: Solo sería así con una demanda totalmente vertical, y el enunciado no lo dice.

? 11 8 t
Un ayuntamiento paga una parte de cada billete de autobús. ¿Qué efectos tiene en un mercado con demanda decreciente y oferta creciente?
+ El usuario paga menos, la empresa cobra más, aumentan los viajes y sube el gasto público :: Una subvención separa dos precios: lo que paga el usuario y lo que cobra la empresa. La diferencia la pone el ayuntamiento. Como viajar sale más barato y ofrecer billetes compensa más, hay más viajes.
- El usuario paga menos, la empresa cobra menos, aumentan los viajes y no cuesta dinero público :: Si la empresa cobrara menos, no ofrecería más viajes. La diferencia la pone el ayuntamiento.
- El usuario paga lo mismo, la empresa cobra más, y el número de viajes no cambia :: Solo ocurriría en un caso extremo. Con curvas normales, la ayuda se reparte entre los dos lados.
- El usuario paga más, la empresa cobra más, y disminuyen los viajes por el coste añadido :: Es casi lo contrario. Con una ayuda el usuario paga menos y hay más viajes. Lo que encarece el billete y reduce los viajes es un impuesto.

? 11 9 t
Con demanda $P=50-Q$ y oferta $P=10+Q$, el equilibrio es P = 30 y Q = 20. ¿Cuánto valen los excedentes?
+ 200 € para los consumidores y 200 € para los productores, un total de 400 € :: El excedente es el triángulo entre el precio y cada curva. Consumidores: de 50 (corte de la demanda) a 30, por 20 unidades: 20 · 20/2 = 200. Productores: de 30 a 10 (corte de la oferta): 20 · 20/2 = 200.
- 200 € para los consumidores y 300 € para los productores, un total de 500 € :: El excedente del productor empieza donde la oferta corta el eje, en 10, no en cero.
- 400 € para los consumidores y 400 € para los productores, un total de 800 € :: Falta dividir entre dos: son triángulos, no rectángulos.
- 600 € para los consumidores y 200 € para los productores, un total de 800 € :: 30 · 20 = 600 es lo que pagan los consumidores, no lo que ganan.

? 11 9 t
Un usuario pagaría hasta 90 € por un vuelo y lo compra por 60 €. Para la compañía, el mínimo aceptable eran 45 €. ¿Qué excedentes genera esa venta?
+ 30 € para el usuario y 15 € para la compañía, que suman 45 € de ganancia total :: El excedente del comprador es lo que pagaría menos lo que paga: 90 − 60 = 30. El del vendedor, lo que cobra menos lo que aceptaría: 60 − 45 = 15. El precio solo reparte esos 45 €: a 70 € serían 20 y 25.
- 30 € para el usuario y 60 € para la compañía, que suman 90 € de ganancia total :: La compañía no gana los 60 €: hay que restar el mínimo por el que habría vendido.
- 60 € para el usuario y 45 € para la compañía, que suman 105 € de ganancia total :: 60 es el precio y 45 el mínimo aceptable. Los excedentes son diferencias.
- 15 € para el usuario y 30 € para la compañía, que suman 45 € de ganancia total :: El total está bien, pero están cambiados. El usuario ahorra 30 respecto a lo que pagaría.

? 11 9 t
En un mercado sin externalidades, una norma reduce las ventas de 100 a 70 unidades. ¿Por qué se dice que hay una pérdida irrecuperable de eficiencia?
+ Porque dejan de hacerse 30 intercambios que convenían tanto al comprador como al vendedor :: Cada una de esas 30 ventas dejaba una ganancia al comprador, al vendedor o a los dos. Al no hacerse, esa ganancia no pasa a otra persona: desaparece. Por eso se llama irrecuperable.
- Porque los productores ingresan menos dinero y ese dinero se lo quedan los consumidores :: Eso sería un traspaso de unos a otros, no una pérdida de eficiencia.
- Porque la norma obliga a gastar dinero público en inspecciones que nunca se recupera :: Puede haber costes de gestión, pero el concepto se refiere a los intercambios que no se hacen.
- Porque las 30 unidades que faltan ya se habían producido y hay que destruirlas :: No hace falta que se hayan producido. Se pierde porque dejan de producirse y venderse.
`);
MITEST.push(String.raw`
? 11 10 t
Ante una crisis con mucho paro, dos economistas discuten. Una propone esperar a que bajen precios y salarios. El otro propone que el Estado gaste más aunque se endeude. ¿A qué visiones corresponden?
+ La primera es neoliberal y el segundo es keynesiano, porque atribuye la crisis a la falta de demanda :: Para la visión neoliberal el mercado se ajusta con precios flexibles; para Keynes puede quedarse atascado sin gasto suficiente.
- La primera es keynesiana y el segundo es neoliberal, porque confía en la actuación del Estado :: Están cambiadas. Confiar en el gasto público es la idea keynesiana.
- Las dos son keynesianas, porque ambas buscan volver al equilibrio en el mercado de trabajo :: El objetivo se parece, pero la primera no quiere que intervenga el Estado.
- Las dos son neoliberales, porque ninguna propone que el Estado fije directamente los salarios :: Aumentar el gasto público para sostener la demanda no es una propuesta neoliberal.

? 11 11 t
Quieres saber cómo influye el precio de los helados en su consumo durante el verano. ¿Para qué sirve suponer ceteris paribus?
+ Para mantener constantes la temperatura, la renta y los demás factores, y aislar el efecto del precio :: Ceteris paribus significa «todo lo demás constante». Si en julio sube el precio y también el calor, no se sabe cuál de los dos mueve las ventas. Se dejan fijos los demás factores para ver solo el del precio.
- Para suponer que el precio de los helados no cambia mientras se estudian los demás factores :: Es al contrario: lo que se deja variar es el precio y lo que se fija es lo demás.
- Para afirmar que en la vida real la temperatura y la renta no influyen en el consumo de helados :: Sí influyen. Es un supuesto para analizar, no una descripción de la realidad.
- Para sumar el efecto de todos los factores a la vez y obtener una única cifra de consumo :: El supuesto sirve para separar efectos, no para juntarlos.

? 11 11 t
Un gráfico relaciona la cantidad que una familia compra de pescado con su renta mensual. ¿Qué curva es?
+ La curva de Engel, que relaciona la cantidad de un bien con la renta y mantiene fijos los precios :: Lo que se pone en el eje dice qué curva es. Cantidad y renta: curva de Engel. Cantidad y precio del propio bien: demanda. Cantidad y precio de otro bien: curva de relación.
- La curva de demanda, que relaciona la cantidad de un bien con cualquiera de sus determinantes :: La demanda relaciona la cantidad con el precio del propio bien, no con la renta.
- La curva de relación, que relaciona la cantidad de un bien con la renta de quien lo compra :: La curva de relación usa el precio de otro bien, no la renta.
- La recta de balance, que relaciona lo que se puede comprar con el dinero disponible :: La recta de balance relaciona las cantidades de dos bienes que agotan la renta.

? 11 12 t
Un enfermo necesita exactamente una dosis diaria de un medicamento y la comprará cueste lo que cueste, dentro de lo que puede pagar. ¿Cómo es su demanda en ese tramo?
+ Vertical y totalmente inelástica, porque la cantidad no reacciona a los cambios del precio :: La elasticidad dice cuánto cambia la cantidad cuando cambia el precio. Aquí no cambia nada: compra una dosis a 5 € y una a 50 €. Elasticidad cero, y en el gráfico una línea vertical.
- Horizontal y totalmente elástica, porque aceptará cualquier precio que le pongan :: Horizontal significa lo contrario: con una subida mínima dejaría de comprar.
- Creciente, porque está dispuesto a pagar más por la misma cantidad de medicamento :: Creciente significaría comprar más cantidad cuando sube el precio.
- Decreciente con elasticidad unitaria, porque su gasto en el medicamento no cambia nunca :: Su gasto sí cambia: si el precio sube un 10 %, gasta un 10 % más.

? 11 12 t
Una familia muy pobre se alimenta de arroz y, cuando puede, de algo de carne. Sube el precio del arroz y compra más arroz que antes. ¿Qué es el arroz para ella?
+ Un bien Giffen, porque es inferior y la subida la empobrece hasta renunciar a la carne :: Compraba arroz y algo de carne. Al subir el arroz se queda con menos dinero real, deja la carne y llena el plato con más arroz, que sigue siendo lo más barato. Es el raro caso Giffen: sube el precio y se compra más.
- Un bien de lujo, porque su consumo aumenta cuando se encarece y eso da prestigio :: El consumo por prestigio es otra cosa. Aquí se compra más por necesidad, no por imagen.
- Un bien normal de primera necesidad, porque se compra a cualquier precio que se fije :: Un bien normal se compraría menos al encarecerse, aunque fuera poco menos.
- Un bien independiente, porque el precio no influye en la cantidad que compra la familia :: Sí influye: la cantidad aumenta con el precio.

? 11 13 t
El precio de una entrada pasa de 10 € a 11 € y se venden un 4 % menos de entradas. ¿Cuánto vale la elasticidad precio y cómo es la demanda en ese tramo?
+ −0,4, y la demanda es inelástica, porque la cantidad cambia menos en porcentaje que el precio :: Elasticidad = cambio en % de la cantidad / cambio en % del precio. El precio sube 1 € sobre 10, un 10 %. −4/10 = −0,4. En valor absoluto es menor que 1: la gente reacciona poco, demanda inelástica.
- −2,5, y la demanda es elástica, porque se divide el cambio del precio entre el de la cantidad :: Está invertido. Arriba va la cantidad y abajo el precio.
- −4, y la demanda es elástica, porque el precio ha subido solo un euro por entrada :: Hay que usar el tanto por ciento, no los euros. Un euro sobre 10 es un 10 %.
- −0,4, y la demanda es elástica, porque el signo negativo indica que la cantidad reacciona :: El cálculo está bien, pero elástica exige un valor absoluto mayor que 1. El signo solo dice que la relación es inversa.

? 11 13 t
La demanda es $Q=100-2P$. ¿Cuál es la elasticidad precio cuando el precio es 40 €?
+ −4, porque la derivada es −2, la cantidad es 20 y se multiplica por el cociente 40/20 :: En una recta la elasticidad es la derivada por P/Q. Primero, la cantidad a 40 €: 100 − 80 = 20. Después, −2 · 40/20 = −4. En la parte alta de la recta, con precios altos, la demanda es elástica.
- −2, porque la elasticidad de una recta es igual a su pendiente en todos los puntos :: La pendiente es constante, pero la elasticidad cambia porque también depende de P/Q.
- −1, porque se multiplica la derivada por el cociente entre la cantidad y el precio :: Se ha usado Q/P en lugar de P/Q: −2 · 20/40.
- −0,8, porque se multiplica la derivada por el cociente entre 40 y el término 100 :: La cantidad que se usa es la que se demanda a 40 €, que es 20, no 100.

? 11 13 t
¿En cuál de estos casos cabe esperar una demanda más elástica?
+ Una marca concreta de agua embotellada, con otras diez marcas parecidas en la misma estantería :: Cuantos más sustitutivos cercanos, más elástica. Si esa marca sube 10 céntimos, basta con coger la botella de al lado. Las otras tres son difíciles de cambiar o pesan poco en el gasto.
- El agua corriente de una vivienda, que no tiene ningún sustituto práctico para uso diario :: Sin sustitutivos y siendo necesaria, la demanda es inelástica.
- La sal de mesa, en la que cada familia gasta una parte muy pequeña de su renta :: Pesa muy poco en el gasto: aunque suba mucho el precio, apenas cambia el consumo.
- La gasolina durante la primera semana después de una subida fuerte de su precio :: Con poco tiempo para adaptarse, la demanda es más inelástica que a largo plazo.

? 11 14 t
Un cine sabe que la elasticidad precio de sus entradas es −0,6 y quiere ingresar más. ¿Qué le conviene?
+ Subir el precio, porque perderá menos porcentaje de público que el que gana en cada entrada :: Con −0,6, si el precio sube un 10 % el público baja solo un 6 %. Cada entrada aporta un 10 % más y se venden un 6 % menos: 1,10 · 0,94 = 1,034. Ingresa un 3,4 % más.
- Bajar el precio, porque atraerá a más público y eso siempre aumenta lo que se ingresa :: Con demanda inelástica, el público nuevo no compensa la rebaja.
- Mantener el precio, porque con demanda inelástica el ingreso ya está en su nivel máximo :: El ingreso es máximo cuando la elasticidad vale 1 en valor absoluto.
- Subir el precio, porque con demanda inelástica no perderá a ninguno de sus espectadores :: Sí conviene subirlo, pero algo de público perderá: un 0,6 % por cada 1 % de subida.

? 11 14 t
Una buena cosecha de tomate hace que baje el precio, y los agricultores en conjunto ingresan menos que el año anterior. ¿Qué característica del mercado lo explica?
+ La demanda es inelástica: al bajar el precio, la cantidad vendida aumenta en menor proporción :: El ingreso es precio por cantidad. Si el precio cae un 20 % y solo se vende un 5 % más, se ingresa menos: 0,80 · 1,05 = 0,84. La gente no come mucho más tomate porque esté barato: demanda inelástica.
- La demanda es elástica: al bajar el precio, la cantidad vendida aumenta en mayor proporción :: En ese caso el ingreso habría subido.
- La oferta es elástica: al bajar el precio, los agricultores dejan de recoger parte del tomate :: Lo que decide si el ingreso sube o baja al moverse por la demanda es la elasticidad de la demanda.
- El tomate es un bien inferior: al bajar el precio, las familias se sienten más ricas y compran menos :: El tomate no se compra menos: se vende más, aunque no lo bastante.

? 11 15 t
Al subir un 10 % el precio del café, las ventas de té aumentan un 3 % y las de azúcar bajan un 2 %. ¿Qué relación hay entre estos bienes?
+ El té es sustitutivo del café, con elasticidad 0,3, y el azúcar es complementario, con −0,2 :: La elasticidad cruzada divide el cambio de un bien entre el cambio del precio de otro. Té: 3/10 = 0,3, positiva, lo compran en lugar del café. Azúcar: −2/10 = −0,2, negativa, se toma con el café.
- El té es complementario del café, con elasticidad 0,3, y el azúcar es sustitutivo, con −0,2 :: Los valores están bien, pero el significado de los signos está al revés.
- El té y el azúcar son independientes del café, porque sus elasticidades son menores que 1 :: Independiente significa cero. Menor que 1 solo indica una reacción moderada.
- El té es un bien normal, con elasticidad 3,3, y el azúcar es un bien inferior, con −5 :: Normal o inferior depende de la renta. Además, los cocientes están invertidos.

? 11 15 t
Sube el precio de los videojuegos y muchas personas dejan de comprar consolas. ¿Qué ocurre en el mercado de las consolas?
+ La demanda de consolas se desplaza a la izquierda, porque ha subido el precio de un complementario :: Los videojuegos y las consolas se usan juntos. Si jugar sale más caro, menos gente quiere una consola al mismo precio de antes. Cambia el precio de otro bien, así que se mueve la curva entera.
- Baja la cantidad demandada de consolas y hay un movimiento a lo largo de su curva de demanda :: Habría movimiento a lo largo si hubiera cambiado el precio de las propias consolas.
- La demanda de consolas se desplaza a la derecha, porque ha subido el precio de un sustitutivo :: Consolas y videojuegos se usan juntos: son complementarios.
- La oferta de consolas se desplaza a la izquierda, porque los fabricantes venden menos unidades :: Venden menos por la caída de la demanda. Los costes y la tecnología no han cambiado.

? 11 16 t
La renta de una familia sube un 10 %. Su gasto en viajes, a precios constantes, aumenta un 25 %; en pan, un 2 %; y en fideos de marca blanca baja un 5 %. ¿Cómo se clasifican?
+ Viajes, normal de lujo; pan, normal de primera necesidad; fideos de marca blanca, bien inferior :: La elasticidad renta divide el cambio de la cantidad entre el de la renta. Viajes: 25/10 = 2,5, mayor que 1, lujo. Pan: 2/10 = 0,2, entre 0 y 1, primera necesidad. Fideos: −5/10 = −0,5, negativa, inferior.
- Viajes, normal de lujo; pan, bien inferior; fideos de marca blanca, bien Giffen :: El pan aumenta: es normal. Para ser Giffen habría que saber qué pasa cuando sube su precio.
- Viajes, bien elástico; pan, bien inelástico; fideos de marca blanca, bien complementario :: Esas palabras se refieren a la elasticidad precio y a la cruzada, no a la renta.
- Los tres son bienes normales, porque la familia sigue comprando algo de cada uno de ellos :: Normal significa que se compra más al subir la renta, y los fideos bajan.

? 11 16 t
La elasticidad renta de un servicio es 0,4. Si la renta sube un 5 %, ¿qué ocurre?
+ Se demanda un 2 % más, y el servicio pierde peso en el conjunto del gasto de las familias :: Con elasticidad renta 0,4, la cantidad sube 0,4 · 5 % = 2 %. La renta crece un 5 % y ese gasto solo un 2 %, así que ocupa una parte menor. Es lo que ocurre con los bienes de primera necesidad.
- Se demanda un 2 % más, y el servicio gana peso en el conjunto del gasto de las familias :: El 2 % está bien, pero al crecer menos que la renta su parte en el gasto se reduce.
- Se demanda un 12,5 % más, y el servicio se comporta como un bien de lujo :: Se ha dividido 5 entre 0,4. Hay que multiplicar.
- Se demanda un 2 % menos, y el servicio se comporta como un bien inferior :: El signo es positivo: la cantidad sube.

? 11 17 t
¿Cuál de estos cambios desplaza la oferta de pan hacia la derecha?
+ Una nueva máquina de amasar que permite hacer más pan con el mismo gasto :: La oferta se desplaza cuando cambia algo distinto del precio del pan: la tecnología, el coste de los factores o el número de hornos. Con la máquina, cada barra sale más barata y a cada precio se ofrecen más.
- Una subida del precio del pan que anima a los hornos a producir más cantidad :: Es un movimiento a lo largo de la oferta, no un desplazamiento.
- Una subida del precio de la harina que obliga a revisar los costes de cada barra :: La harina es un factor de producción. Si se encarece, a cada precio se ofrecen menos barras: la oferta va a la izquierda.
- Una campaña que convence a la gente de desayunar tostadas todos los días :: Cambia los gustos: se mueve la demanda, no la oferta.

? 11 18 t
Un estadio tiene 40.000 asientos y no se puede ampliar. ¿Cómo es la oferta de entradas para un partido y qué ocurre si aumenta la demanda?
+ Es vertical, con elasticidad cero, y todo el aumento de la demanda se traduce en más precio :: Hay 40.000 asientos, cueste la entrada 20 € o 200 €. La cantidad no puede reaccionar: elasticidad cero. Si más gente quiere ir, lo único que se mueve es el precio.
- Es horizontal, con elasticidad infinita, y el aumento de la demanda no cambia el precio :: Sería horizontal si se pudieran ofrecer más entradas al mismo precio, y no hay asientos.
- Es creciente, con elasticidad unitaria, y el precio y la cantidad suben en la misma proporción :: La cantidad está fija en 40.000: no puede subir.
- Es vertical, con elasticidad cero, y el aumento de la demanda se traduce en más asistencia :: La forma está bien, pero la asistencia no puede pasar de 40.000.

? 11 18 t
La oferta de un producto es $Q=10P-20$. ¿Cuánto vale su elasticidad cuando el precio es 4 €?
+ 2, porque la derivada es 10, la cantidad es 20 y se multiplica por el cociente 4/20 :: Primero, la cantidad a 4 €: 40 − 20 = 20. Después, la derivada por P/Q: 10 · 4/20 = 2. Si el precio sube un 1 %, se ofrece un 2 % más: oferta elástica.
- 10, porque la elasticidad de la oferta coincide con el número que multiplica al precio :: Ese número es la derivada. Falta multiplicar por P/Q.
- 0,5, porque la derivada es 10 y se multiplica por el cociente entre 20 y 400 :: El cociente correcto es el precio entre la cantidad, 4/20 = 0,2.
- 1, porque todas las ofertas en línea recta tienen elasticidad unitaria en cualquier punto :: Solo ocurre con las que salen del origen, como Q = 10P.

? 11 19 t
¿Cuál de estas frases usa bien los términos?
+ «Ha subido el precio de la moto, así que ha bajado la cantidad demandada de motos» :: «Demanda» es la curva entera. «Cantidad demandada» es un punto de ella. Cuando cambia el precio de la propia moto, se pasa de un punto a otro de la misma curva.
- «Ha subido el precio de la moto, así que ha bajado la demanda de motos» :: «Demanda» es toda la curva, y el precio de la propia moto no la desplaza. Lo correcto es «ha bajado la cantidad demandada».
- «Se han puesto de moda las motos, así que ha subido la cantidad demandada sin moverse la curva» :: La moda desplaza la curva entera: sube la demanda.
- «Ha subido la renta, así que hay un movimiento a lo largo de la curva de demanda de motos» :: La renta es otro factor: desplaza la curva.

? 11 19 t
Sube la demanda de mascarillas y el precio pasa de 0,20 € a 0,60 €. Las fábricas producen más. ¿Qué ha pasado con la oferta?
+ La curva de oferta no se ha movido: ha aumentado la cantidad ofrecida porque el precio es mayor :: Primero se movió la demanda y subió el precio. Con el precio más alto, a las fábricas les compensa producir más: avanzan por su misma curva. Para que se moviera la oferta tendrían que cambiar sus costes o su tecnología.
- La curva de oferta se ha desplazado a la derecha, porque las fábricas producen más mascarillas :: Se produce más por el precio más alto. No han cambiado ni la tecnología ni los costes.
- La curva de oferta se ha desplazado a la izquierda, porque las mascarillas se han encarecido :: El encarecimiento es la consecuencia de la mayor demanda, no de una oferta menor.
- La curva de oferta se ha vuelto vertical, porque las fábricas han llegado a su capacidad máxima :: El enunciado dice que producen más: la cantidad sí ha reaccionado.

? 11 20 t
Una sequía reduce la cosecha de aceituna en un año en el que, además, crece la afición por el aceite de oliva. ¿Qué pasa en el mercado del aceite?
+ El precio sube seguro, y la cantidad puede subir o bajar según qué cambio pese más :: Analiza cada cambio por separado. Sequía: menos oferta, precio ↑ y cantidad ↓. Afición: más demanda, precio ↑ y cantidad ↑. El precio sube con los dos; la cantidad depende de cuál sea más fuerte.
- La cantidad baja seguro, y el precio puede subir o bajar según qué cambio pese más :: Es al revés. Los dos cambios suben el precio.
- El precio y la cantidad suben seguro, porque la afición por el aceite aumenta la demanda :: La sequía empuja la cantidad hacia abajo. No se puede asegurar que suba.
- El precio y la cantidad quedan igual, porque los dos cambios tienen sentidos opuestos :: Se oponen en la cantidad, pero en el precio se suman.

? 11 20 t
En un mercado se observa que el precio ha bajado y la cantidad vendida ha subido. ¿Qué cambio único lo explica?
+ La oferta se ha desplazado a la derecha, por ejemplo porque se ha abaratado un factor :: Hay un truco. Si precio y cantidad van en sentidos contrarios, se ha movido la oferta. Si van en el mismo sentido, se ha movido la demanda. Aquí baja uno y sube la otra, así que hay más oferta.
- La demanda se ha desplazado a la derecha, por ejemplo porque ha subido la renta :: Con más demanda suben el precio y la cantidad. Aquí el precio ha bajado.
- La demanda se ha desplazado a la izquierda, por ejemplo porque el producto ha pasado de moda :: Con menos demanda bajan el precio y la cantidad. Aquí la cantidad ha subido.
- La oferta se ha desplazado a la izquierda, por ejemplo porque han subido los salarios :: Con menos oferta el precio sube y la cantidad baja: es justo lo contrario de lo observado.

? 11 21 t
El ayuntamiento de una ciudad con pocas viviendas en alquiler quiere que bajen los precios sin fijar topes. ¿Qué medida actúa sobre la oferta en ese sentido?
+ Construir vivienda pública de alquiler, que desplaza la oferta a la derecha :: Más pisos disponibles a cada precio es más oferta. Baja el precio y se alquilan más viviendas, sin prohibir nada. Las otras medidas mueven la demanda o reducen la oferta.
- Dar una ayuda mensual a los inquilinos, que desplaza la demanda a la derecha :: La ayuda aumenta la demanda y empuja el precio hacia arriba.
- Subir los impuestos a quien alquila, que desplaza la oferta a la izquierda :: Reduce la oferta y encarece el alquiler.
- Atraer empresas con muchos trabajadores, que desplaza la demanda a la derecha :: Llega más gente buscando piso, la demanda va a la derecha y el alquiler sube.

? 11 22 t
¿Cuál de estas afirmaciones pertenece a la economía normativa?
+ «El salario mínimo debería subir para que nadie que trabaje sea pobre» :: La economía positiva describe lo que es y se puede comprobar con datos. La normativa dice lo que debería ser. Fíjate en el verbo: «debería».
- «Si sube el salario mínimo, las empresas contratarán a menos personas» :: Quizá sea cierta o quizá no, pero se puede comprobar con datos de contratación. Por eso es positiva.
- «El salario mínimo es más alto en Francia que en Portugal» :: Es una descripción: economía positiva.
- «Una subida del salario mínimo aumenta la renta de quienes conservan su empleo» :: Describe un efecto que se puede medir: es positiva.

? 11 22 t
Una periodista escribe cuatro noticias. ¿Cuál trata de microeconomía?
+ El efecto de una huelga de estibadores en el precio del pescado de una ciudad :: La microeconomía estudia decisiones concretas y mercados concretos: aquí, el del pescado de una ciudad. La macroeconomía mira el conjunto del país: inflación, paro, tipos de interés.
- El aumento de la inflación en la zona euro durante los últimos doce meses :: La inflación es una variable del conjunto de la economía: macroeconomía.
- La subida de los tipos de interés que ha decidido el Banco Central Europeo :: La política monetaria es un tema macroeconómico.
- La evolución de la tasa de paro en España comparada con la de Alemania :: El paro total de un país es macroeconomía.

? 11 23 t
Una isla produce pescado y cocos. Está dentro de su frontera de posibilidades de producción. ¿Qué significa?
+ Que podría producir más de los dos bienes con los recursos y la tecnología que ya tiene :: La frontera señala lo máximo que se puede producir con los recursos y la técnica que hay. Un punto interior significa que hay barcos parados o gente mal colocada, y se puede tener más pescado y más cocos.
- Que está usando todos sus recursos de la mejor manera, y no puede mejorar sin renunciar a algo :: Eso se cumple sobre la frontera, no dentro.
- Que ha llegado a una combinación que solo se mantiene si mejora su tecnología :: Lo que exige más tecnología o recursos está fuera de la frontera.
- Que el coste de oportunidad del pescado es mayor que el de los cocos en esa isla :: Un punto interior no informa de eso. Ahí se puede aumentar un bien sin renunciar al otro.

? 11 23 t
Una economía puede producir (0 trigo, 50 telas), (10, 45), (20, 35) o (30, 20). ¿Cuánto cuesta pasar de 20 a 30 unidades de trigo?
+ 15 telas en total, o sea 1,5 telas por cada unidad de trigo, más que en el tramo anterior :: El coste de oportunidad es lo que se pierde: de 35 a 20, 15 telas por 10 de trigo, 1,5 por unidad. En el tramo anterior era 1. Crece porque se van usando tierras y personas menos adecuadas para el trigo.
- 20 telas en total, o sea 2 telas por cada unidad de trigo, igual que en el tramo anterior :: 20 son las telas que quedan, no las que se pierden.
- 30 telas en total, o sea 3 telas por cada unidad de trigo, menos que en el tramo anterior :: De 50 a 20 se pierden 30, pero desde el principio, no desde 20 de trigo.
- Nada, porque todas las combinaciones de la lista están en la frontera y son eficientes :: Precisamente por ser eficientes, aumentar un bien obliga a renunciar al otro.

? 11 24 t
¿A qué se refiere la «mano invisible» de Adam Smith?
+ A que cada persona, buscando su interés, puede contribuir al interés general guiada por los precios :: El panadero no hace pan por amor al barrio, sino para ganarse la vida. Pero para ganar tiene que ofrecer lo que la gente quiere a un precio que acepte. Los precios coordinan a todos sin un jefe.
- A la intervención discreta del Estado para corregir los precios que perjudican a los más pobres :: Smith habla de coordinación sin un planificador.
- A los acuerdos secretos entre empresas para repartirse un mercado y mantener los precios :: Eso es colusión, y perjudica al interés general.
- A la idea de que las personas ayudan a las demás por altruismo, aunque salgan perdiendo :: La idea es justo la contraria: buscan su propio interés.

? 11 8,9 t
Un impuesto de 6 € por unidad reduce las ventas de 90 a 80 unidades. La demanda y la oferta son rectas. ¿Cuánto se recauda y cuál es la pérdida irrecuperable de eficiencia?
+ Se recaudan 480 € y la pérdida es de 30 €, porque solo pagan el impuesto las 80 unidades vendidas :: Recaudación: solo pagan las unidades que se venden, 6 · 80 = 480 €. Pérdida: el triángulo de las 10 que ya no se venden, con base 10 y altura 6: 10 · 6/2 = 30 €.
- Se recaudan 540 € y la pérdida es de 30 €, porque el impuesto se calcula con la cantidad inicial :: Las 10 unidades que ya no se venden no pagan impuesto.
- Se recaudan 480 € y la pérdida es de 60 €, porque se multiplica el impuesto por las 10 perdidas :: Falta dividir entre dos: la pérdida es un triángulo.
- Se recaudan 480 € y no hay pérdida, porque lo que dejan de ganar unos lo ingresa el Estado :: Una parte pasa al Estado, pero la ganancia de los 10 intercambios que no se hacen se pierde.

? 11 8,13 t
Se pone un impuesto por unidad al tabaco, que ingresan en Hacienda los vendedores. La demanda es muy inelástica y la oferta, bastante elástica. ¿Quién lo soporta en mayor medida?
+ Los compradores, porque reaccionan poco al precio y no tienen a dónde ir :: La carga la lleva quien menos puede reaccionar. El fumador compra casi lo mismo aunque suba el precio, así que el vendedor le traslada casi todo el impuesto. Quién lo ingresa en Hacienda no cambia nada.
- Los vendedores, porque son quienes están obligados por ley a ingresarlo en Hacienda :: La obligación legal no decide quién soporta la carga. Los vendedores suben el precio.
- La mitad cada uno, porque un impuesto por unidad se reparte siempre a partes iguales :: Solo sería así con elasticidades iguales.
- Los vendedores, porque tienen una oferta elástica y no pueden trasladar nada al precio :: Es al revés: una oferta elástica permite irse del mercado y trasladar la carga.
`);
MITEST.push(String.raw`
? 12 0 t
¿En qué orden se resuelve el problema del consumidor y con qué herramienta cada paso?
+ Qué quiere, con curvas de indiferencia; qué puede, con la recta de balance; qué elige, con la tangencia :: Primero los gustos, sin pensar en el dinero (curvas de indiferencia). Después el dinero, sin pensar en los gustos (recta de balance). Al final se juntan: la mejor cesta es el punto donde se tocan.
- Qué puede, con curvas de indiferencia; qué quiere, con la recta de balance; qué elige, con la demanda :: Las dos primeras herramientas están cambiadas: las curvas de indiferencia recogen lo que quiere, y la recta de balance, lo que puede pagar.
- Qué quiere, con la curva de demanda; qué puede, con la oferta; qué elige, con el equilibrio de mercado :: Es el esquema de un mercado, no el de una persona que decide su cesta.
- Qué quiere, con la recta de balance; qué puede, con la renta; qué elige, con la utilidad total :: La recta de balance no recoge gustos, solo precios y renta.

? 12 1 t
A Óscar le gustan los libros y los conciertos, y siempre prefiere tener más de los dos. Compara la cesta A (4 libros, 3 conciertos) con otras. ¿Qué se puede afirmar sin preguntarle?
+ Que prefiere (5, 3) a A, porque tiene más libros y los mismos conciertos :: Si una cesta tiene más de un bien y no tiene menos del otro, siempre es mejor. En (5, 3) hay un libro más y los mismos conciertos. En las demás gana de uno y pierde del otro, y eso depende de sus gustos.
- Que prefiere (6, 2) a A, porque la suma de libros y conciertos es mayor :: Tiene más de uno y menos del otro. Sin conocer sus gustos no se sabe.
- Que (3, 4) le da igual que A, porque las dos suman siete unidades en total :: Solo sería así si fueran sustitutivos perfectos uno por uno.
- Que prefiere A a (3, 5), porque los libros aparecen primero en cada cesta :: El orden en que se escriben los bienes no dice cuál gusta más.

? 12 2 t
Dos cestas están en la misma curva de indiferencia de una persona. ¿Qué tienen en común?
+ Le dan la misma utilidad, aunque puedan costar cantidades de dinero distintas :: «Indiferencia» quiere decir que le da igual una que otra: misma satisfacción. La curva solo recoge gustos. Cuánto cuesta cada cesta lo dicen los precios, que están en la recta de balance.
- Le cuestan lo mismo, aunque puedan darle niveles de utilidad distintos :: Las cestas que cuestan lo mismo forman la recta de balance, que es otra línea.
- Le dan la misma utilidad y le cuestan lo mismo, por eso le resultan indiferentes :: El coste no interviene en la curva de indiferencia.
- Tienen la misma cantidad total de unidades, sumando las de los dos bienes :: Solo en un caso particular, el de sustitutivos perfectos uno a uno.

? 12 2 t
¿Por qué se suelen dibujar convexas las curvas de indiferencia?
+ Porque cuanto menos queda de un bien, más cuesta renunciar a otra unidad de él :: Si tienes diez cafés y un bollo, darías varios cafés por otro bollo. Si te queda un café, casi no lo cambiarías. La relación de cambio va bajando a lo largo de la curva, y eso la hace convexa.
- Porque los precios bajan a medida que se compran más unidades del mismo bien :: Las curvas de indiferencia recogen gustos. Los precios aparecen solo en la recta de balance.
- Porque cuanto más se tiene de un bien, más unidades de él se quieren conseguir :: Es lo contrario: se valora menos una unidad más de lo que ya abunda.
- Porque si fueran rectas se cortarían entre sí y habría una contradicción :: Las rectas paralelas no se cortan. Representan sustitutivos perfectos.

? 12 3 t
Una cafetería prepara cada bocadillo con 2 rebanadas de pan (x) y 1 loncha de queso (y). ¿Qué función describe los bocadillos que puede hacer?
+ $U=min(x/2, y)$, porque se divide cada ingrediente entre lo que gasta un bocadillo :: En los complementarios perfectos manda el ingrediente que antes se acaba. Se calcula para cuántos bocadillos da cada uno: el pan para x/2 y el queso para y. El menor de los dos es el resultado.
- $U=min(2x, y)$, porque se multiplica cada ingrediente por lo que gasta un bocadillo :: Con 2 rebanadas y 4 lonchas daría 4 bocadillos, y solo hay pan para uno.
- $U=2x+y$, porque cada bocadillo combina dos unidades de pan y una de queso :: La suma permite hacer bocadillos solo con pan: son sustitutivos, no complementarios.
- $U=x^2·y$, porque el pan aparece dos veces y el queso una sola vez :: Los exponentes indican cuánto gusta cada bien, no una proporción fija.

? 12 3 t
A Marta le saben exactamente igual dos marcas de leche de un litro. ¿Cómo son sus curvas de indiferencia y su relación marginal de sustitución?
+ Rectas decrecientes con una relación marginal de sustitución constante e igual a 1 :: Si las dos marcas le dan igual, siempre cambiará un litro por otro, tenga mucho o poco de cada una. Relación constante significa pendiente constante: una recta.
- Rectas decrecientes con una relación marginal de sustitución que disminuye al avanzar :: En una recta la pendiente es siempre la misma, así que la relación de sustitución no puede disminuir.
- Ángulos rectos con una relación marginal de sustitución que no está definida en el vértice :: Eso corresponde a complementarios perfectos.
- Curvas convexas con una relación marginal de sustitución igual al cociente de precios :: Esa igualdad se cumple en la cesta óptima de gustos normales, no define la forma de sus curvas.

? 12 4 t
Un compañero dibuja dos curvas de indiferencia de la misma persona que se cruzan. ¿Qué hay de malo?
+ Que la cesta del cruce tendría dos niveles de utilidad distintos, y eso es una contradicción :: Cada curva tiene un nivel de utilidad. Si dos se cruzan, la cesta del cruce tendría dos niveles a la vez, y eso es imposible.
- Que las curvas de indiferencia solo se pueden cruzar cuando los dos bienes son inferiores :: No se pueden cruzar nunca, sea cual sea el tipo de bien.
- Que el cruce indica una cesta que no se puede pagar con la renta de esa persona :: La renta no aparece en las curvas de indiferencia.
- Que las dos curvas tendrían que ser rectas para poder cortarse en un solo punto :: La forma no importa. El problema es que se corten.

? 12 5 t
Las utilidades de Ana y Luis son $U=xy$ y $U=5xy$. Con la misma cesta, Ana obtiene 20 y Luis 100. ¿Qué se puede concluir?
+ Que ordenan las cestas igual, pero no se puede saber quién está más satisfecho :: Los números solo sirven para ordenar: 100 es mejor que 20 para la misma persona. Entre personas no se comparan, igual que un 7 en un examen no vale lo mismo con dos profesoras distintas. Las dos funciones ordenan igual.
- Que Luis está cinco veces más satisfecho que Ana con la misma cantidad de bienes :: Sería tratar la utilidad como si fuera un peso o una distancia.
- Que tienen gustos distintos, porque la relación marginal de sustitución de Luis es cinco veces mayor :: La relación marginal es y/x en las dos: 5y/5x.
- Que Luis necesita cinco veces menos renta que Ana para llegar a su cesta óptima :: La cesta óptima es la misma con la misma renta y los mismos precios.

? 12 6 t
La utilidad de Pau es $U=x^2y$. ¿Cuál es su relación marginal de sustitución en la cesta (4, 6)?
+ 3, porque es el cociente entre $2xy$ y $x^2$, es decir, $2y/x$ :: Se dividen las utilidades marginales: 2xy (derivada respecto a x) entre x² (respecto a y). Se simplifica a 2y/x. En (4, 6): 2 · 6/4 = 3. Cedería unas 3 unidades de y por una más de x.
- 0,33, porque es el cociente entre $x^2$ y $2xy$, es decir, $x/2y$ :: Está invertida: arriba va la utilidad marginal del bien del eje horizontal.
- 1,5, porque es el cociente entre las cantidades de los dos bienes, $y/x$ :: Falta el exponente 2 de x. Ese cociente vale para U = xy.
- 96, porque es la utilidad que obtiene con esa cesta, $4^2·6$ :: 96 es la utilidad total, no una relación de cambio entre bienes.

? 12 6 t
En su cesta actual, la relación marginal de sustitución de Vera entre cine (x) y cenas (y) es 3. ¿Qué significa?
+ Que cedería unas tres cenas por ir una vez más al cine sin cambiar de utilidad :: La relación marginal de sustitución es un cambio que le deja igual: hasta tres cenas a cambio de una película más. Habla de sus gustos, no de los precios.
- Que el cine cuesta tres veces más que una cena, según los precios del mercado :: Eso sería el cociente de precios, que puede ser distinto.
- Que va al cine tres veces más de lo que sale a cenar en un mes cualquiera :: No informa de las cantidades, sino de cómo las cambiaría.
- Que obtiene tres veces más utilidad total del cine que de todas las cenas juntas :: Compara utilidades marginales, no totales.

? 12 7 t
¿Cuál es la derivada de $f(x)=4√(x)+[12/x]$?
+ $[2/√(x)]-[12/x^2]$, porque la raíz es una potencia de 1/2 y la fracción, una potencia de −1 :: Se baja el exponente y se le resta 1. 4x^(1/2) da 4 · ½ · x^(−1/2) = 2/√x. Y 12/x es 12x^(−1), que da −12x^(−2) = −12/x².
- $[2/√(x)]+[12/x^2]$, porque la derivada de una fracción conserva el signo de la función :: La derivada de 1/x es −1/x²: al crecer x, la fracción baja.
- $4√(x)-[12/x]$, porque al derivar solo cambia el signo del segundo término de la suma :: Hay que bajar el exponente y restarle 1 en cada término.
- $[4/√(x)]-[12/x^2]$, porque la raíz pasa al denominador con el mismo coeficiente :: Falta el ½ que baja del exponente.

? 12 8 t
Para saber cuánto valoran los vecinos un río limpio, un equipo analiza cuánto se han encarecido los pisos junto a los tramos recuperados. ¿Qué tipo de método es?
+ De preferencias reveladas, porque deduce el valor de lo que la gente ha pagado de verdad :: Nadie contesta a una encuesta: se observa lo que la gente paga de más por vivir junto a un río limpio. Ese método se llama de precios hedónicos. En las preferencias declaradas se pregunta directamente.
- De preferencias declaradas, porque pregunta el valor a los vecinos de la zona :: No se pregunta a nadie. Se observan compras reales.
- De utilidad cardinal, porque asigna un número exacto a la satisfacción de cada vecino :: Asigna un valor en dinero a partir del mercado, no mide la satisfacción.
- De gastos de viaje, porque calcula lo que cuesta llegar hasta el río en cada tramo :: Ese método usa el transporte y el tiempo de los visitantes, no el precio de los pisos.

? 12 9 t
Bea tiene 60 € para clases de baile (x), a 12 €, y revistas (y), a 4 €. ¿Cuál es su recta de balance y qué indica su pendiente?
+ $12x+4y=60$, con pendiente −3: cada clase de baile le cuesta renunciar a tres revistas :: Lo que gasta en clases (12x) más lo que gasta en revistas (4y) suma 60. La pendiente compara precios: 12/4 = 3. Con los 12 € de una clase podría comprar tres revistas.
- $4x+12y=60$, con pendiente −3: cada revista le cuesta renunciar a tres clases :: Los precios están cambiados: la clase cuesta 12 € y la revista 4 €.
- $12x+4y=60$, con pendiente −0,33: cada clase le cuesta renunciar a un tercio de revista :: La ecuación está bien, pero la pendiente es el precio de x entre el de y.
- $5x+15y=60$, con pendiente −0,33: cada clase le cuesta renunciar a un tercio de revista :: 5 y 15 son los cortes con los ejes, no los precios.

? 12 9 t
Con la recta de balance $5x+10y=100$, ¿qué se puede decir de la cesta (8, 5)?
+ Que se puede comprar y sobran 10 €, así que está por debajo de la recta :: Se sustituye la cesta: 5 · 8 + 10 · 5 = 90 €. Tiene 100, así que puede pagarla y le sobran 10. En el gráfico queda por debajo de la recta.
- Que cuesta exactamente toda la renta, así que está sobre la recta :: Para eso tendría que costar 100 €.
- Que no se puede comprar, así que está por encima de la recta :: Cuesta 90 €, menos que la renta.
- Que es la cesta óptima, porque incluye cantidades positivas de los dos bienes :: Sin conocer los gustos no se sabe, y además sobra dinero.

? 12 10 t
En un año, los precios de todos los bienes y la renta de una persona suben un 8 %. ¿Qué le pasa a su recta de balance?
+ No se mueve, porque puede comprar exactamente las mismas cestas que antes de la subida :: Si todo cuesta un 8 % más y gana un 8 % más, compra lo mismo que antes. En los cortes, m/p, suben igual el número de arriba y el de abajo.
- Se desplaza en paralelo hacia fuera, porque tiene más dinero que el año anterior :: Tiene más dinero, pero todo cuesta más en la misma proporción.
- Se desplaza en paralelo hacia dentro, porque todo lo que compra se ha encarecido :: La renta ha subido igual y compensa el encarecimiento.
- Gira hacia dentro sobre un corte, porque ha cambiado la relación entre los precios :: Si todos suben igual, el cociente de precios no cambia.

? 12 10 t
El gráfico tiene bocadillos en el eje horizontal y fruta en el vertical. Sube solo el precio de la fruta. ¿Qué le pasa a la recta de balance?
+ Gira hacia dentro: baja el corte con el eje de la fruta y no cambia el de los bocadillos :: Mira qué pasa si gasta todo en un solo bien. Todo en bocadillos: compra los mismos, ese corte no se mueve. Todo en fruta: compra menos, ese corte baja. La recta gira.
- Gira hacia dentro: baja el corte con el eje de los bocadillos y no cambia el de la fruta :: Eso ocurriría si subiera el precio de los bocadillos.
- Se desplaza en paralelo hacia dentro: bajan los dos cortes en la misma proporción :: Eso ocurriría si bajara la renta o subieran los dos precios igual.
- Gira hacia fuera: sube el corte con el eje de la fruta y no cambia el de los bocadillos :: Eso ocurriría si la fruta se abaratara.

? 12 11 t
Un gobierno rebaja a la mitad la entrada de un parque natural. ¿Qué efecto secundario habría que vigilar?
+ La congestión, porque al abaratarse irá más gente y el propio parque puede deteriorarse :: Al bajar el precio de la entrada, la recta de balance gira hacia fuera y la gente va más. Demasiados visitantes estropean lo que se quería disfrutar. A eso se le llama congestión.
- La selección adversa, porque solo irán al parque los visitantes que más lo ensucian :: La selección adversa aparece cuando una parte sabe algo que la otra no sabe antes de un trato. Aquí el precio baja para todos y no hay nada oculto.
- La caída de visitas, porque un precio más bajo hace pensar que el parque vale poco :: Con una demanda normal, un precio menor aumenta las visitas.
- La subida de otros precios, porque la recta de balance se desplaza en paralelo :: Cambia un solo precio: la recta gira, y los demás precios siguen igual.

? 12 12 t
Una cesta está sobre la recta de balance, pero la relación marginal de sustitución entre x e y es 4 y el cociente de precios $p_x/p_y$ es 2. ¿Qué debería hacer la persona?
+ Comprar más x y menos y, porque valora x más de lo que le cuesta en el mercado :: Ella daría hasta 4 de y por una más de x, y en la tienda solo le piden 2. Le conviene hacer ese cambio. Al tener más x, la valorará menos, hasta que las dos cifras se igualen.
- Comprar más y y menos x, porque x le cuesta el doble que y en el mercado :: Que cueste el doble no basta: le compensa porque lo valora cuatro veces más.
- No cambiar nada, porque la cesta agota la renta y por eso ya es la óptima :: Agotar la renta es una condición; falta la tangencia.
- Gastar menos en los dos bienes, porque la relación marginal supera a la de los precios :: Reducir los dos baja la utilidad. Lo que conviene es cambiar la proporción.

? 12 12 t
¿Qué ocurre en la cesta óptima cuando los gustos son normales y se compran los dos bienes?
+ La recta de balance toca, sin cortarla, la curva de indiferencia más alta que se puede alcanzar :: Las curvas más altas son mejores, pero la recta de balance pone el límite. La mejor cesta posible es la última curva que se puede tocar: la recta la roza en un punto, sin cortarla.
- La recta de balance corta en dos puntos la curva de indiferencia más alta que existe :: Si la corta, hay cestas mejores entre los dos puntos. Y la más alta que existe no se puede pagar.
- La recta de balance pasa por el punto en que se gasta lo mismo en cada uno de los bienes :: Solo ocurre con algunos gustos, como U = xy.
- La recta de balance queda por debajo de la curva de indiferencia, sin llegar a tocarla :: Entonces esa curva no se puede pagar.

? 12 13 t
Hugo tiene $U=xy$, 120 € y los precios son 6 € para x y 4 € para y. ¿Cuál es su cesta óptima?
+ (10, 15), porque de la tangencia sale y = 1,5x y gasta 60 € en cada bien :: Paso 1, tangencia: y/x = 6/4, así que y = 1,5x. Paso 2, presupuesto: 6x + 4 · 1,5x = 12x = 120, x = 10 e y = 15. Comprobación: 60 + 60 = 120 €.
- (15, 10), porque de la tangencia sale x = 1,5y y gasta 60 € en cada bien :: Cuesta 90 + 40 = 130 €: se pasa. La relación está invertida.
- (12, 12), porque compra la misma cantidad de los dos y gasta toda la renta :: Cuesta 120 €, pero la utilidad es 144, menor que 150.
- (20, 0), porque dedica toda la renta al bien que ocupa el eje horizontal :: Con U = xy, no comprar uno de los dos da utilidad cero.

? 12 13 t
Con $U=x^3y$, una renta de 80 €, $p_x=6$ y $p_y=4$, ¿qué parte de la renta se gasta en cada bien?
+ 60 € en x y 20 € en y, es decir, la cesta (10, 5), por los exponentes 3 y 1 :: Con U = x³y hay un atajo: cada bien se lleva la parte de la renta que marca su exponente. x: 3/4 de 80 = 60 €, 10 unidades. y: 1/4 de 80 = 20 €, 5 unidades.
- 40 € en x y 40 € en y, es decir, la cesta (6,67; 10), por ser dos bienes :: Repartir a medias vale cuando los exponentes son iguales.
- 48 € en x y 32 € en y, es decir, la cesta (8, 8), por los precios 6 y 4 :: El reparto del gasto depende de los exponentes, no de los precios.
- 20 € en x y 60 € en y, es decir, la cesta (3,33; 15), por los exponentes 3 y 1 :: Está invertido. El exponente mayor es el de x.

? 12 14 t
A Sara, la última entrada de teatro, de 20 €, le ha dado 60 de utilidad, y el último libro, de 10 €, 40. ¿Qué le conviene?
+ Pasar gasto del teatro a los libros, porque el último euro le da 4 en libros y 3 en teatro :: Se compara la utilidad que da cada euro. Teatro: 60/20 = 3. Libros: 40/10 = 4. Un euro que pasa del teatro a los libros pierde 3 y gana 4.
- Pasar gasto de los libros al teatro, porque la última entrada le ha dado más utilidad :: 60 es más que 40, pero cuesta el doble.
- No cambiar nada, porque los dos bienes le siguen dando una utilidad positiva :: En el óptimo la utilidad por euro tiene que ser igual, no solo positiva.
- Comprar más de los dos bienes, porque así aumentan a la vez las dos utilidades :: No puede: ya gasta toda su renta. Tiene que cambiar el reparto.

? 12 15 t
Para Leo dos bebidas son sustitutivas perfectas: $U=2x+y$. Los precios son 3 € para x y 1 € para y, y tiene 30 €. ¿Qué compra?
+ Solo y, 30 unidades, porque cada euro le da 1 de utilidad en y y 0,67 en x :: Con sustitutivos perfectos se gasta todo en el que da más por euro. x: 2/3 = 0,67. y: 1/1 = 1. Todo en y: 30 unidades y utilidad 30. Todo en x: 10 unidades y utilidad 20.
- Solo x, 10 unidades, porque cada unidad de x le da el doble de utilidad que una de y :: Da el doble, pero cuesta el triple.
- 5 de x y 15 de y, porque reparte la renta a partes iguales entre las dos bebidas :: U = 25, menos que 30. Con sustitutivos perfectos no conviene repartir.
- Cualquier cesta de la recta de balance, porque las dos bebidas le dan igual :: Solo le daría igual si la relación marginal (2) fuera igual al cociente de precios (3).

? 12 15 t
Inés toma cada café (x) con dos galletas (y): $U=min(x, y/2)$. El café cuesta 2 € y cada galleta 0,50 €. Tiene 24 €. ¿Cuál es su cesta óptima?
+ 8 cafés y 16 galletas, porque cada café con sus dos galletas le cuesta 3 € :: Como siempre los toma juntos, se compran «desayunos»: un café (2 €) y dos galletas (1 €) cuestan 3 €. Con 24 € salen 8 desayunos: 8 cafés y 16 galletas.
- 6 cafés y 24 galletas, porque reparte la renta a partes iguales entre los dos bienes :: Sobrarían 12 galletas sin café: ese dinero no le da nada.
- 12 cafés y ninguna galleta, porque el café es la parte principal del desayuno :: min(12, 0) = 0. Sin galletas no obtiene utilidad.
- 10,67 cafés y 5,33 galletas, porque compra el doble de cafés que de galletas :: La proporción está al revés: son dos galletas por café.

? 12 16 t
¿Cómo se obtiene la curva de demanda de un bien a partir del modelo del consumidor?
+ Se cambia su precio, se busca la cesta óptima en cada caso y se anota cada precio con su cantidad :: La demanda dice cuánto se compra a cada precio. Se prueba un precio, se busca la mejor cesta y se apunta el punto. Se repite con otro precio, sin tocar la renta ni los gustos, y se unen los puntos.
- Se cambia la renta, se busca la cesta óptima en cada caso y se anota cada renta con su cantidad :: Así se obtiene la curva de Engel.
- Se unen todas las cestas que están sobre una misma curva de indiferencia de esa persona :: Eso es la propia curva de indiferencia.
- Se unen los cortes de las rectas de balance con el eje del bien al cambiar su precio :: Los cortes indican lo máximo que podría comprar, no lo que elige.

? 12 17 t
Baja el precio del autobús y Raúl lo usa más. ¿Qué parte de ese aumento es el efecto sustitución?
+ La que se debe a que el autobús es ahora más barato en comparación con las demás opciones :: Cuando algo se abarata pasan dos cosas. Una: sale mejor que las alternativas, como el coche o el taxi (efecto sustitución). Otra: sobra algo de dinero, como si se ganara más (efecto renta).
- La que se debe a que Raúl tiene ahora más poder de compra gracias a la rebaja del billete :: Eso es el efecto renta.
- La que se debe a que otros viajeros le han convencido de dejar el coche en casa :: Eso sería un cambio de gustos, no un efecto del precio.
- La que se debe a que Raúl gana ahora más dinero en su trabajo que antes de la rebaja :: La renta en euros no ha cambiado.

? 12 17 t
En el gráfico de Hicks para una bajada del precio de x, ¿cómo es la recta auxiliar?
+ Paralela a la recta nueva y tangente a la curva de indiferencia inicial :: La recta auxiliar separa los dos efectos. Tiene la pendiente de los precios nuevos, pero roza la curva de antes. Así muestra qué compraría con los precios nuevos si no hubiera ganado bienestar.
- Paralela a la recta inicial y tangente a la curva de indiferencia final :: Usa los precios antiguos con la utilidad final. Es justo la combinación contraria, y sirve para otra medida.
- Paralela a la recta inicial y tangente a la curva de indiferencia inicial :: Con los precios de antes y la curva de antes sale la recta inicial: no aporta nada nuevo.
- Paralela a la recta nueva y tangente a la curva de indiferencia final :: Con los precios nuevos y la curva nueva sale la recta final: no aporta nada nuevo.

? 12 18 t
Con $U=xy$, 80 € y $p_y=2$, el precio de x baja de 4 € a 1 €. Las cestas son C = (10, 20), S = (20, 10) y E = (40, 20). ¿Cuáles son los efectos sobre x?
+ Sustitución de 10, renta de 20 y total de 30 unidades más de x :: De C a S está el efecto sustitución: de 10 a 20, +10. De S a E está el efecto renta: de 20 a 40, +20. Sumados dan el total: de 10 a 40, +30.
- Sustitución de 20, renta de 10 y total de 30 unidades más de x :: Están cambiados de nombre. De C a S (10 unidades) es la sustitución, y de S a E (20), la renta.
- Sustitución de 30, renta de 20 y total de 50 unidades más de x :: De C a E está el efecto total, no la sustitución.
- Sustitución de −10, renta de 10 y total de cero unidades de x :: Se han usado las cantidades de y, no las de x.

? 12 19 t
Baja el precio de un producto. El efecto sustitución aumenta su consumo en 8 unidades y el efecto renta lo reduce en 3. ¿Qué tipo de bien es?
+ Inferior, pero no Giffen, porque el efecto renta es contrario pero menor :: Al abaratarse, el efecto sustitución siempre aumenta el consumo (+8). Si el efecto renta lo reduce (−3), el bien es inferior. Como gana el primero, se compran 5 más y no es Giffen.
- Giffen, porque el efecto renta es de sentido contrario al efecto sustitución :: Hace falta que además lo supere. Aquí 3 es menor que 8.
- Normal, porque en total el consumo aumenta cuando el precio del producto baja :: Con un bien normal el efecto renta iría en el mismo sentido.
- De lujo, porque el consumo aumenta mucho más que la bajada del precio :: Eso no se puede saber con estos datos, y un bien de lujo es normal.

? 12 19 t
¿Cuál de estas afirmaciones sobre bienes inferiores y bienes Giffen es correcta?
+ Todo bien Giffen es inferior, pero casi ningún bien inferior llega a ser Giffen :: Inferior significa que se compra menos cuando sube la renta. Giffen es un inferior tan especial que, al encarecerse, se compra más. Los fideos baratos pueden ser inferiores, pero si suben de precio se compran menos.
- Todo bien inferior es Giffen, porque se compra menos cuando sube la renta :: Eso define al inferior. Giffen se refiere a lo que pasa cuando cambia su precio.
- Un bien Giffen es un bien de lujo, porque se compra más cuando sube su precio :: El Giffen es un bien básico de personas con poca renta.
- Un bien inferior tiene siempre una demanda creciente respecto a su propio precio :: Normalmente es decreciente. Solo es creciente en el caso Giffen.

? 12 20 t
En el mercado de portátiles usados, los compradores no distinguen los buenos de los defectuosos y solo ofrecen un precio medio. ¿Qué se espera que ocurra?
+ Que los dueños de portátiles buenos se retiren y cada vez haya más defectuosos a la venta :: Un portátil bueno vale 400 € y uno malo 100, pero solo ofrecen 250. Quien tiene uno bueno no lo vende a ese precio. Se queda fuera, la calidad media baja y también lo que ofrecen. Los malos echan a los buenos.
- Que los dueños de portátiles malos se retiren, porque nadie querrá pagar por ellos :: A ellos el precio medio les compensa: se quedan.
- Que el precio suba, porque los compradores compiten por encontrar los mejores portátiles :: Al empeorar la calidad media, lo que están dispuestos a pagar baja.
- Que no pase nada, porque a la larga el precio medio compensa a compradores y vendedores :: Al vendedor de uno bueno no le compensa. Al irse, la calidad media empeora.

? 12 20,21 t
Una aseguradora ofrece seguro médico al mismo precio a todo el mundo y descubre que se apuntan sobre todo personas que ya saben que están enfermas. ¿Qué problema es?
+ Selección adversa, porque la información oculta existe antes de firmar el contrato :: El orden lo aclara. Selección adversa: algo oculto antes de firmar (ya sabe que está enfermo). Riesgo moral: un cambio de conducta después de firmar.
- Riesgo moral, porque las personas aseguradas cuidan menos su salud desde que firman :: El riesgo moral es posterior al contrato. Aquí el problema está en quién se apunta.
- Efecto renta, porque las personas enfermas tienen que gastar más dinero en su salud :: El efecto renta aparece cuando cambia un precio. Aquí el problema es qué personas se apuntan.
- Congestión, porque demasiadas personas usan a la vez los mismos hospitales :: El problema es la composición del grupo, no la saturación.

? 12 21 t
Para reducir el riesgo moral en los seguros de móviles, ¿qué medida tiene más sentido?
+ Una franquicia, para que el dueño pague una parte de cada reparación y tenga más cuidado :: Riesgo moral es cuidar menos algo porque otro paga los daños. Si el dueño paga los primeros 60 € de cada reparación, vuelve a tener un motivo para usar funda.
- Una revisión del móvil antes de firmar, para descartar los que ya vienen dañados :: Es útil, pero contra la selección adversa: actúa antes del contrato.
- Una garantía más larga, para que el dueño confíe más en la calidad del aparato :: Protege más al dueño y puede aumentar el descuido.
- Un precio igual para todos, para no discriminar a los clientes más descuidados :: No cambia el comportamiento y atrae a los más descuidados.

? 12 21 t
Un taller que vende coches usados da dos años de garantía completa. ¿Por qué puede funcionar como señal de calidad?
+ Porque es muy cara para quien vende coches malos y barata para quien los vende buenos :: Una señal funciona si a quien miente le sale cara. Quien vende coches malos tendría que pagar muchas reparaciones durante dos años. Quien los vende buenos, casi ninguna.
- Porque la ley obliga a todos los talleres a dar la misma garantía a los compradores :: Si todos dan lo mismo, no sirve para distinguirse.
- Porque informa al comprador de todos los defectos que ha tenido el coche antes :: La garantía no da esa información. Solo promete cubrir averías.
- Porque hace que el comprador cuide más el coche durante el tiempo que dura :: Más bien puede ocurrir lo contrario: riesgo moral.
`);
MITEST.push(String.raw`
? 13 0 t
Rosa y Marc tienen una sociedad de personas para reparar tejados. Rosa trabaja y Marc solo puso dinero. La empresa no puede pagar una deuda. Según el esquema de tipos de empresa del módulo, ¿quién responde?
+ Los dos, porque los socios comparten los beneficios y también las pérdidas :: En una sociedad de personas, los socios comparten beneficios y pérdidas. Marc es socio aunque no trabaje en los tejados, así que también responde de la deuda.
- Solo Rosa, porque es la única que trabaja y toma las decisiones de cada obra :: La responsabilidad va con ser socio, no con trabajar en el negocio.
- Solo Marc, porque es quien aportó el dinero y conocía el riesgo de su inversión :: Los dos son socios y responden.
- Ninguno, porque la sociedad es una persona legal distinta de quienes la han formado :: Esa protección es la de la corporación o sociedad anónima.

? 13 0 t
Una sociedad anónima ve cómo hoy se han vendido en bolsa 2 millones de euros de sus acciones entre inversores. ¿Cuánto dinero ha recibido la empresa por esas ventas?
+ Nada, porque es una reventa entre inversores y el dinero va a quien tenía las acciones :: La empresa solo recibe dinero cuando emite acciones nuevas. Después, las acciones pasan de un inversor a otro, igual que un coche de segunda mano: el fabricante no cobra nada por la reventa.
- Los 2 millones, porque las acciones representan una parte de su propio capital :: Son partes de la empresa, pero ahora pertenecen a los inversores que las venden.
- Una parte, la que corresponde al porcentaje de acciones que cambian de manos :: Ninguna parte del precio de reventa llega a la empresa.
- Los 2 millones, pero tendrá que devolverlos con los dividendos del próximo año :: Se confunde la venta de acciones con un préstamo.

? 13 1 t
Elena deja un empleo de 26.000 € al año para abrir una floristería con 40.000 € propios que tenía invertidos al 5 %. El primer año obtiene un beneficio contable de 30.000 €. ¿Cuál es su beneficio económico?
+ 2.000 €, porque hay que restar el sueldo y el rendimiento de los ahorros a los que renuncia :: El beneficio económico resta también aquello a lo que se renuncia. Su sueldo: 26.000 €. Lo que darían sus ahorros: 5 % de 40.000 = 2.000 €. Quedan 30.000 − 28.000 = 2.000 €.
- 4.000 €, porque hay que restar el sueldo al que renuncia al dejar su empleo :: Falta el rendimiento de los ahorros: 5 % de 40.000 = 2.000 €.
- −36.000 €, porque hay que restar el sueldo y los ahorros que ha metido en el negocio :: No se restan los 40.000 €, sino lo que rendirían en un año.
- 30.000 €, porque el sueldo y los intereses que no ha cobrado no son gastos del negocio :: Ese es el contable. El económico incluye los costes de oportunidad.

? 13 1 t
Un negocio tiene un beneficio económico igual a cero. ¿Qué debe hacer su dueño si solo mira el dinero?
+ Le da igual seguir o cambiar, porque gana lo mismo que en su mejor alternativa :: El beneficio económico ya ha restado lo que ganaría en su mejor alternativa. Si es cero, gana justo lo mismo que ganaría fuera. No gana cero euros: gana lo normal.
- Cerrar cuanto antes, porque está trabajando sin obtener ninguna ganancia :: Sí obtiene ganancia: la misma que conseguiría fuera.
- Seguir sin dudarlo, porque gana más que en cualquier otra actividad posible :: Eso ocurriría con un beneficio económico positivo.
- Subir el precio, porque un beneficio de cero indica que cobra por debajo del coste :: El precio cubre todos los costes, incluidos los de oportunidad.

? 13 2 t
Una imprenta compra en enero una máquina de 12.000 € que a final de año vale 9.500 €. No la ha alquilado ni ha pedido un préstamo. ¿Qué coste del año corresponde a la máquina?
+ 2.500 €, porque el coste de usar la máquina es el valor que ha perdido :: Lo que se gasta en un año no es lo que se pagó por la máquina, sino el valor que ha perdido: 12.000 − 9.500 = 2.500 €. A eso se le llama depreciación. Los otros 9.500 € los sigue teniendo.
- 12.000 €, porque es lo que la imprenta ha pagado por ella durante ese año :: Es el desembolso. La máquina sigue valiendo 9.500 € al final.
- 9.500 €, porque es el valor de la máquina que figura en el balance al terminar :: Es lo que conserva, no lo que ha gastado.
- 0 €, porque una máquina es capital y no forma parte de los costes de producir :: Su uso sí tiene un coste: la depreciación.

? 13 2 t
Una consultora ha tenido beneficios, pero en diciembre no tiene dinero para pagar los sueldos. ¿Cómo puede ser?
+ Porque algunos clientes aún no han pagado: puede haber beneficio y poco flujo de caja :: El beneficio cuenta las ventas y los gastos del año, se haya cobrado o no. La caja cuenta el dinero que ha entrado. Si los clientes pagan en marzo, en diciembre hay beneficio sobre el papel y poca caja.
- Porque el beneficio está mal calculado: con beneficios siempre hay dinero en la caja :: No siempre. Si se cobra tarde, el beneficio existe y el dinero no ha llegado.
- Porque los sueldos no son un coste: se pagan con el dinero que aportan los socios :: Los sueldos son un coste de la actividad.
- Porque los beneficios se anotan en el balance: solo se cobran al cerrar la empresa :: Los clientes pagan cuando toca, no al cerrar la empresa.

? 13 3 t
Un estudio de un humedal incluye lo que valoran su existencia personas que nunca lo visitarán. ¿Qué parte del valor económico total es?
+ Un valor de no uso, en concreto el de existencia :: El valor de no uso es lo que importa algo a quien no lo va a usar. Hay gente que paga para que existan las ballenas aunque nunca vea una. Ese es el valor de existencia.
- Un valor de uso indirecto, en concreto el de los servicios del ecosistema :: El uso indirecto sería, por ejemplo, frenar inundaciones.
- Un valor de uso directo, en concreto el de las visitas que podrían hacer :: El enunciado dice que nunca lo visitarán.
- Un precio sombra, en concreto el coste de mantener el humedal cada año :: El precio sombra es un valor social asignado a un recurso, no su coste de mantenimiento.

? 13 3 t
Una fábrica paga 0,02 € por cada metro cúbico de agua de un río con el que también se riega y se abastece un pueblo. ¿Cómo será el precio sombra del agua en un análisis coste-beneficio?
+ Mayor que 0,02 €, porque incluye lo que vale en los usos a los que quita agua :: El precio sombra es lo que el recurso vale de verdad para la sociedad. Cada metro cúbico que usa la fábrica no lo usan el campo ni el pueblo, y eso vale más que los 2 céntimos que paga.
- Menor que 0,02 €, porque el agua es un recurso natural y no cuesta producirla :: Que no cueste producirla no quita que tenga otros usos valiosos.
- Igual a 0,02 €, porque es el precio que la fábrica paga realmente por el agua :: Ese es el coste contable, que aquí no refleja el valor social.
- Cero, porque los bienes ambientales no se pueden expresar en dinero :: El análisis coste-beneficio hace precisamente ese esfuerzo.

? 13 4 t
Una heladería ingresa 200 € si vende 100 helados a 2 €, y 210 € si vende 140 a 1,50 €. Cada helado cuesta 0,50 €. ¿Qué opción le da más beneficio?
+ Vender 100 a 2 €, porque gana 150 € frente a 140 €, aunque ingrese menos :: Lo que cuenta es el beneficio. 100 helados: 200 − 50 = 150 €. 140 helados: 210 − 70 = 140 €. Ingresa 10 € más, pero gasta 20 € más.
- Vender 140 a 1,50 €, porque ingresa más y el coste de cada helado es el mismo :: El coste por helado es igual, pero hay que pagar 40 helados más.
- Vender 140 a 1,50 €, porque gana 210 € frente a los 200 € de la otra opción :: Eso son ingresos. Faltan los costes.
- Las dos le dan lo mismo, porque lo que pierde en precio lo gana en cantidad :: Hay 10 € de diferencia.

? 13 5 t
Una panadería produce 80 barras. El ingreso marginal de la siguiente es 0,90 € y su coste marginal, 0,70 €. ¿Qué le conviene?
+ Producir más, porque la barra siguiente aumenta el beneficio en 0,20 € :: La barra siguiente aporta 0,90 € y cuesta 0,70 €: deja 0,20 €. Mientras aporte más de lo que cuesta, conviene hacer otra. Se para cuando las dos cifras se igualan.
- Producir menos, porque el coste marginal todavía es mayor que cero :: Lo que importa es compararlo con el ingreso marginal.
- Quedarse en 80, porque con cada barra ya gana más de lo que le cuesta :: Precisamente por eso conviene una más.
- Producir más, porque la barra siguiente aumenta el beneficio en 0,90 € :: La decisión es correcta, pero falta restar el coste: 0,90 − 0,70.

? 13 5 t
La demanda de una empresa es $p=80-2q$ y su coste marginal es constante e igual a 20 €. ¿Qué cantidad y precio maximizan su beneficio?
+ q = 15 y p = 50 €, porque se iguala 80 − 4q a 20 y el precio se lee en la demanda :: Paso 1: el ingreso marginal tiene el doble de pendiente que la demanda, 80 − 4q. Paso 2: 80 − 4q = 20, q = 15. Paso 3: el precio se lee en la demanda, 80 − 30 = 50 €.
- q = 30 y p = 20 €, porque se iguala el precio al coste marginal de 20 :: Esa es la regla cuando la empresa no influye en el precio.
- q = 15 y p = 20 €, porque el precio es el del punto donde se cruzan las dos curvas :: La cantidad está bien. El precio se lee en la demanda, no en el cruce.
- q = 20 y p = 40 €, porque ahí se alcanza el ingreso total más alto posible :: El ingreso máximo está en IMg = 0. No tiene en cuenta los costes.

? 13 5 t
¿Por qué el ingreso marginal de una empresa que tiene que bajar el precio para vender más es menor que el precio?
+ Porque la rebaja se aplica a todas las unidades, también a las que ya vendía más caras :: Vende 10 a 20 €. Para vender 11 baja a 19 €. Gana 19 € por la nueva, pero pierde 1 € en cada una de las 10 anteriores: 19 − 10 = 9 €. El ingreso marginal es 9, menor que el precio.
- Porque cada unidad nueva cuesta más de producir que las que ya había fabricado :: Eso habla del coste marginal, no del ingreso.
- Porque una parte de lo que cobra por cada unidad nueva se la quedan los impuestos :: Los impuestos no intervienen: aunque no hubiera ninguno, la rebaja afectaría a todas las unidades.
- Porque los clientes nuevos compran menos unidades que los clientes de siempre :: Lo decisivo es la rebaja del precio en todas las unidades.

? 13 6 t
A una clínica le suben el alquiler anual. Los costes de atender a cada paciente no cambian. ¿Qué ocurre con el número de pacientes que maximiza su beneficio?
+ No cambia, porque el alquiler es un coste fijo y no altera el coste marginal :: El alquiler se paga igual con 10 pacientes que con 100. Atender a uno más sigue costando y aportando lo mismo que antes, así que la mejor cantidad no cambia. Solo gana menos.
- Disminuye, porque cada paciente resulta ahora más caro para la clínica :: Sube el coste medio, no el de atender a un paciente más.
- Aumenta, porque necesita más pacientes para poder pagar la subida :: Si atender a más diera más beneficio, ya lo estaría haciendo.
- Pasa a ser cero, porque una clínica que gana menos debe cerrar al momento :: Solo cerraría si dejara de compensarle, y eso no se deduce del enunciado.

? 13 6 t
Una fábrica de muebles sufre un impuesto de 5 € por mueble. ¿Qué cambia en su decisión?
+ Su coste marginal sube 5 €, así que produce menos y cobra un precio mayor :: Ahora cada mueble cuesta 5 € más de vender. Es un coste que depende de la cantidad, así que sube el coste marginal. Se cruza antes con el ingreso marginal: menos muebles y más caros.
- Su coste fijo sube 5 €, así que produce lo mismo y cobra el mismo precio :: El impuesto depende de cuántos muebles hace: no es fijo.
- Su ingreso marginal sube 5 €, así que produce más para compensar el impuesto :: El impuesto no aumenta lo que ingresa por unidad.
- No cambia nada, porque el impuesto lo pagan los clientes al comprar el mueble :: Aunque traslade una parte, vender un mueble más le cuesta 5 € más.

? 13 7 t
Una productora ha gastado 3 millones en una serie. Terminarla cuesta 1 millón más y la podría vender por 1,8 millones. Si la deja sin terminar, no recupera nada. ¿Qué debe hacer?
+ Terminarla, porque falta por gastar menos de lo que obtendrá con la venta :: Los 3 millones están gastados decida lo que decida: son un coste hundido. Solo cuenta lo que queda por delante: gastar 1 millón para cobrar 1,8. Termina perdiendo 2,2 millones, que es mejor que perder 3.
- Abandonarla, porque en total habrá gastado 4 millones para ingresar 1,8 :: El total incluye 3 millones que ya no puede recuperar.
- Terminarla, porque ya ha gastado 3 millones y sería una pena tirarlos :: La decisión coincide, pero el motivo es la falacia del coste hundido.
- Abandonarla, porque pierde dinero y a la larga nunca lo va a recuperar :: Pierde menos si la termina: 2,2 millones en vez de 3.

? 13 7 t
¿Cuál de estos gastos es un coste hundido para una tienda que se plantea cerrar?
+ La campaña de publicidad del mes pasado, que ya se emitió y no se puede vender a nadie :: Un coste hundido es el que ya no se puede recuperar. El anuncio se emitió y nadie lo va a recomprar, así que no debe influir en la decisión de cerrar. Los otros tres todavía se pueden evitar o recuperar.
- El alquiler de los próximos meses, si el contrato permite dejarlo avisando con 15 días :: Se puede evitar cerrando: no es hundido.
- Las estanterías, que otra tienda de la calle le compraría por lo mismo que costaron :: Se recuperan al venderlas.
- El sueldo de la persona a la que contrataría el mes que viene para atender la caja :: Aún no se ha gastado y se puede evitar.

? 13 8 t
Para fabricar 200 cajas se conocen cuatro métodos: A usa 5 máquinas y 10 personas; B, 8 y 6; C, 8 y 9; D, 3 y 15. ¿Cuál es técnicamente ineficiente?
+ El C, porque usa las mismas máquinas que B y tres personas más que él :: Un método es ineficiente si otro hace lo mismo con menos de algo y sin más de nada. B usa las mismas 8 máquinas que C y tres personas menos. A y D no quedan superados por ninguno.
- El D, porque necesita 15 personas, más que cualquiera de los otros métodos :: Usa más trabajo, pero también menos máquinas que todos.
- El A, porque suma menos factores en total y por eso no se puede comparar :: No se pueden sumar máquinas y personas, porque son cosas distintas. A no es ineficiente: ningún método usa a la vez menos de las dos.
- Ninguno, porque para decidirlo hace falta conocer el precio de cada factor :: Los precios sirven para la eficiencia económica. La técnica se ve sin ellos.

? 13 8 t
¿Qué recoge la función de producción de una empresa?
+ La cantidad máxima que puede obtener con cada combinación de factores :: La función de producción responde a «con estos trabajadores y estas máquinas, ¿cuánto se puede sacar como máximo?». Deja fuera los métodos que desperdician.
- El coste mínimo con el que puede obtener cada cantidad de producto :: Eso es la función de costes, que además necesita los precios de los factores.
- Todas las técnicas conocidas, incluidas las que desperdician recursos :: Eso es la tecnología.
- La cantidad que está dispuesta a vender a cada precio del mercado :: Eso es la oferta.

? 13 9 t
Dos métodos eficientes para 50 unidades usan (K = 6, L = 4) y (K = 3, L = 9). El capital cuesta 20 € y el trabajo, 10 €. ¿Cuál se elige y qué pasa si el trabajo sube a 15 €?
+ Se elige el segundo (150 € frente a 160 €), y con el trabajo a 15 € se pasa al primero (180 € frente a 195 €) :: Se calcula el coste de cada método. Trabajo a 10 €: 120 + 40 = 160 y 60 + 90 = 150; gana el segundo. Trabajo a 15 €: 120 + 60 = 180 y 60 + 135 = 195; gana el primero, que usa menos trabajo.
- Se elige el primero (150 € frente a 160 €), y con el trabajo a 15 € se sigue con el primero (180 € frente a 195 €) :: El primero cuesta 160 €, no 150: están cambiados los costes iniciales.
- Se elige el segundo (150 € frente a 160 €), y con el trabajo a 15 € se sigue con el segundo (180 € frente a 195 €) :: Con el trabajo a 15 €, el de 180 € es el primero.
- Se elige el primero porque usa menos factores en total, y el precio del trabajo no cambia la decisión :: Se comparan costes, no el número de unidades de factores.

? 13 9 t
Una bodega sustituye vendimiadores por máquinas después de una subida fuerte de los salarios. ¿Cómo se describe?
+ Pasa a un método más intensivo en capital, porque el trabajo se ha encarecido :: Si un factor se encarece, compensa usar menos de él y más del otro. La bodega usa ahora más máquinas por trabajador: es un método más intensivo en capital.
- Pasa a un método más intensivo en trabajo, porque cada trabajador cobra más :: Usa menos trabajo por máquina: es lo contrario.
- Aprovecha economías de escala, porque las máquinas son más grandes que antes :: Las economías de escala dependen de producir más, y aquí no se dice.
- Corrige una ineficiencia técnica, porque antes utilizaba demasiadas personas :: El método anterior podía ser eficiente. Han cambiado los precios.

? 13 10 t
Los costes de una empresa son $CT=50+8q+2q^2$. ¿Cuáles son el coste variable medio y el coste marginal?
+ $CVMe=8+2q$ y $CMg=8+4q$ :: El variable es todo lo que lleva q: 8q + 2q². Medio: se divide entre q, 8 + 2q. Marginal: se deriva, 8 + 4q. El 50 es el coste fijo y no aparece en ninguno de los dos.
- $CVMe=8+4q$ y $CMg=8+2q$ :: Están cambiados: dividir y derivar no es lo mismo.
- $CVMe=50/q+8+2q$ y $CMg=8+4q$ :: El primero es el coste total medio: incluye el fijo.
- $CVMe=8q+2q^2$ y $CMg=50+8+4q$ :: El primero es el coste variable total, y al derivar el 50 desaparece.

? 13 10 t
Una empresa produce 40 unidades con un coste total medio de 15 € y un coste variable medio de 9 €. ¿Cuánto es su coste fijo?
+ 240 €, porque se multiplica por 40 la diferencia entre los dos medios :: El coste fijo medio es la diferencia: 15 − 9 = 6 € por unidad. Con 40 unidades, 6 · 40 = 240 €.
- 6 €, porque es la diferencia entre el coste total medio y el variable medio :: 6 € es el coste fijo medio, por unidad.
- 600 €, porque es el resultado de multiplicar el coste total medio por 40 :: Ese es el coste total.
- 360 €, porque es el resultado de multiplicar el coste variable medio por 40 :: Ese es el coste variable.

? 13 11 t
Producir 8 unidades cuesta 300 € en total; 9 unidades, 330 €; y 10 unidades, 370 €. ¿Cuál es el coste marginal de la décima y el coste medio de 10?
+ 40 € de coste marginal y 37 € de coste medio :: Marginal es lo que cuesta añadir la última: 370 − 330 = 40 €. Medio es lo que cuesta cada una por término medio: 370/10 = 37 €. Como 40 es mayor que 37, el medio está subiendo.
- 37 € de coste marginal y 40 € de coste medio :: Los dos números están bien, pero cambiados de nombre: 40 es lo que cuesta la décima y 37, la media.
- 70 € de coste marginal y 37 € de coste medio :: 70 es el aumento desde 8 unidades, no el de la décima.
- 40 € de coste marginal y 35 € de coste medio :: El marginal está bien. El medio es 370 entre 10 unidades, 37 €, no 35.

? 13 11 t
El coste total de no producir nada es 90 €. Los costes marginales de las tres primeras unidades son 20, 15 y 25 €. ¿Cuál es el coste total de producir tres?
+ 150 €, porque al coste fijo se le suman los costes marginales de las tres unidades :: Con cero unidades ya se pagan 90 €: es el coste fijo. Cada unidad añade su coste marginal: 90 + 20 + 15 + 25 = 150 €.
- 60 €, porque se suman los costes marginales de las tres unidades producidas :: Es el coste variable. Falta el fijo.
- 115 €, porque al coste fijo se le suma el coste marginal de la tercera unidad :: Faltan los de las dos primeras.
- 330 €, porque se paga tres veces el coste fijo y se suman los costes marginales :: El coste fijo se paga una sola vez.

? 13 12 t
El coste medio de una empresa es 18 € y el coste marginal de la unidad siguiente es 14 €. ¿Qué pasa si la produce?
+ El coste medio baja, porque la nueva unidad cuesta menos que la media anterior :: Funciona como una nota media. Si tienes un 7 de media y sacas un 5, la media baja. Aquí la media es 18 y la nueva unidad cuesta 14: la media baja un poco.
- El coste medio sube, porque producir una unidad más siempre aumenta los costes :: Sube el coste total, pero la media baja.
- El coste medio no cambia, porque solo depende de los costes fijos de la empresa :: Depende de todos los costes y de la cantidad.
- El coste medio pasa a ser 14 €, porque se iguala con el coste de la última unidad :: Se acerca a 14, pero no lo alcanza con una sola unidad.

? 13 12 t
Con $CT=q^2+10q+25$, ¿en qué cantidad es mínimo el coste medio y cuánto vale?
+ En q = 5, con un coste medio de 20 €, que coincide con el coste marginal :: El coste medio es q + 10 + 25/q. Su mínimo está donde la derivada es cero: 1 − 25/q² = 0, q = 5. Vale 5 + 10 + 5 = 20. El marginal, 2q + 10, también da 20: siempre se cruzan en el mínimo.
- En q = 5, con un coste medio de 100 €, que coincide con el coste total :: 100 es el coste total. Falta dividir entre 5.
- En q = 25, con un coste medio de 36 €, que coincide con el coste fijo :: Hay que igualar q² a 25: q = 5.
- En q = 0, con un coste medio de 10 €, que coincide con el coste marginal :: Con cantidades muy pequeñas el fijo medio es enorme, así que el medio no es mínimo.

? 13 13 t
Al duplicar todos los factores, una fábrica pasa de 100 a 230 unidades. ¿Qué indica?
+ Economías de escala, porque la producción aumenta más que los factores y baja el coste medio :: Con el doble de todo saldrían 200 unidades si nada cambiara, y salen 230. El coste también se dobla, pero se reparte entre más del doble de unidades: cada una sale más barata.
- Deseconomías de escala, porque producir 230 unidades exige más coste que producir 100 :: El coste total sube, pero el coste por unidad baja.
- Rendimientos decrecientes, porque cada unidad de factor añade menos que la anterior :: Eso se dice cuando un factor es fijo. Aquí cambian todos y, además, el rendimiento crece.
- Rendimientos constantes, porque la producción se ha duplicado igual que los factores :: Duplicar habría sido 200, no 230.

? 13 13 t
Una cadena de clínicas crece tanto que cada decisión pasa por cinco jefes y los costes por paciente empiezan a subir. ¿Cómo se llama?
+ Deseconomías de escala, por las dificultades de dirigir una organización tan grande :: Una empresa muy grande necesita más jefes, más reuniones y más papeles. Si por eso cada paciente cuesta más, hay deseconomías de escala. Han crecido todos los factores, así que es largo plazo.
- Rendimientos decrecientes, por añadir pacientes a un número fijo de clínicas :: La cadena ha ampliado todo: es largo plazo.
- Costes hundidos, por haber contratado a jefes a los que ya no se puede despedir :: No se habla de gastos irrecuperables.
- Economías de escala, por repartir los costes de dirección entre más pacientes :: El coste por paciente sube, no baja.

? 13 14 t
A largo plazo, el precio de un producto es 32 €. En la cantidad en que P = CMg, el coste medio es 35 €. ¿Qué hará la empresa si no espera cambios?
+ Salir del mercado, porque pierde 3 € en cada unidad y ya no tiene costes fijos :: A corto plazo se aguantan pérdidas porque los costes fijos se pagan igual. A largo plazo el contrato del local termina y ya no hay fijos: si cada unidad pierde 3 €, es mejor irse.
- Seguir produciendo, porque cumple la condición de igualar el precio al coste marginal :: Es la mejor cantidad si produce, pero aun así pierde.
- Seguir produciendo, porque el precio cubre el coste variable medio y parte del fijo :: Ese razonamiento es de corto plazo.
- Producir más, porque al aumentar la cantidad el coste medio bajará hasta 32 € :: En P = CMg con CMg por debajo del medio, ampliar no mejora el beneficio.

? 13 14 t
Una empresa que no influye en el precio vende 200 unidades a 12 € y su coste medio es 10,50 €. ¿Cuál es su beneficio y qué representa en el gráfico?
+ 300 €, el rectángulo de base 200 y altura igual a la diferencia entre el precio y el coste medio :: Gana en cada unidad 12 − 10,50 = 1,50 €. Por 200 unidades, 300 €. En el gráfico es un rectángulo: la base es la cantidad y la altura, lo que gana por unidad.
- 2.400 €, el rectángulo de base 200 y altura igual al precio al que vende cada unidad :: Ese es el ingreso total.
- 150 €, el triángulo de base 200 y altura igual a la diferencia entre el precio y el coste medio :: El beneficio es un rectángulo: no se divide entre dos.
- 1,50 €, la distancia entre la línea del precio y la curva de coste medio :: Es el beneficio por unidad.

? 13 15 t
En una cocina con dos hornos, el tercer cocinero añade 20 raciones; el cuarto, 14; y el quinto, 6. ¿Qué explica estos números?
+ Los rendimientos decrecientes, porque se añaden cocineros a unos hornos fijos :: Los hornos son siempre dos. Cada cocinero nuevo tiene menos sitio y espera más, así que añade menos: 20, 14, 6. Se llaman rendimientos decrecientes y ocurren cuando un factor está fijo.
- Las deseconomías de escala, porque la cocina se ha hecho demasiado grande :: La cocina no ha crecido: solo cambia el número de cocineros.
- La ineficiencia técnica, porque el quinto cocinero trabaja peor que el tercero :: No hace falta que trabaje peor. Le pasaría a cualquiera que llegara el quinto.
- La caída de la producción total, porque cada cocinero nuevo resta raciones :: Añade menos, pero sigue sumando: la producción total sube.

? 13 15 t
Un trabajador cuesta 80 € al día. El último contratado añade 16 unidades diarias. ¿Cuál es el coste marginal de una unidad, si el trabajo es el único factor variable?
+ 5 €, porque el salario se reparte entre las unidades que añade ese trabajador :: Contratarlo cuesta 80 € y añade 16 unidades. Cada una de esas unidades sale a 80/16 = 5 €. Si el siguiente añadiera solo 8, costarían 10 €: por eso el coste marginal acaba subiendo.
- 80 €, porque es lo que aumenta el coste al contratar a ese trabajador :: Es lo que aumentan los costes por las 16 unidades juntas.
- 0,20 €, porque se dividen las unidades que añade entre el salario que cobra :: Está invertido: serían unidades por euro.
- 1.280 €, porque se multiplica el salario por las unidades que añade ese trabajador :: El salario se paga una sola vez, no por unidad.

? 13 16 t
En un gráfico de costes a corto plazo, ¿qué representa la distancia vertical entre el coste total medio y el coste variable medio?
+ El coste fijo medio, que se hace más pequeño al aumentar la producción :: Coste total medio = fijo medio + variable medio. La diferencia es el fijo medio. Un alquiler de 1.000 € son 10 € por unidad con 100 unidades y 1 € con 1.000: por eso las dos curvas se acercan.
- El coste fijo total, que es igual en todas las cantidades producidas :: La distancia va cambiando. El coste fijo total es esa distancia por q.
- El coste marginal, que corta a las dos curvas en sus puntos mínimos :: Es cierto que las corta en los mínimos, pero no es la distancia entre ellas.
- El beneficio por unidad, que depende del precio al que se vende :: El precio no aparece en esa distancia.

? 13 16 t
¿Cuál de estas descripciones de las curvas de costes a corto plazo es correcta?
+ El coste marginal corta al variable medio y al total medio en sus mínimos, y el del total queda más a la derecha :: El marginal corta a cada media en su punto más bajo. El total medio incluye además el fijo medio, que no deja de bajar. Por eso su mínimo llega más tarde, más a la derecha.
- El coste marginal corta al variable medio y al total medio en sus mínimos, y los dos están en la misma cantidad :: Solo coincidirían si no hubiera costes fijos.
- El coste marginal corta al fijo medio en su mínimo, y desde ese punto los dos suben juntos :: El fijo medio no tiene mínimo: siempre baja.
- El coste marginal va siempre por encima del total medio, y la distancia entre los dos es el coste fijo medio :: Por debajo del mínimo del total medio, el marginal está por debajo.

? 13 17 t
Un camping abre todo el año. En enero ingresa 4.000 €, con costes variables de 3.000 € y fijos de 2.500 €. ¿Le conviene abrir ese mes?
+ Sí, porque pierde 1.500 € abriendo y perdería 2.500 € si cerrara :: Compara dos pérdidas. Si abre: 4.000 − 3.000 − 2.500 = −1.500 €. Si cierra: paga los fijos, −2.500 €. Abrir cubre todo lo variable y ayuda con 1.000 € del fijo.
- No, porque pierde 1.500 € y una empresa con pérdidas debe cerrar :: Cerrando pierde más.
- Sí, porque los ingresos superan a los costes variables y por eso tiene beneficio :: Le conviene abrir, pero tiene pérdidas: 4.000 − 5.500.
- No, porque los ingresos no llegan para cubrir la suma de todos sus costes :: A corto plazo basta con cubrir los variables.

? 13 17 t
Con $CT=q^2+4q+64$ y un precio de 16 €, ¿qué decide a corto plazo una empresa competitiva?
+ Producir 6 unidades con una pérdida de 28 €, menor que los 64 € que perdería cerrando :: P = CMg: 2q + 4 = 16, q = 6. Ingresa 96 € y gasta 36 + 24 + 64 = 124 €: pierde 28 €. Si cierra pierde los 64 € fijos. Como 16 € supera el coste variable medio, que es 10, conviene producir.
- Producir 6 unidades con un beneficio de 36 €, porque el precio supera al coste variable medio :: 36 es lo que sobra tras los costes variables. Falta restar el fijo.
- Cerrar, porque el precio de 16 € no llega a cubrir el coste total medio de producir :: No lo cubre, pero sí cubre el variable medio, que es 10.
- Producir 8 unidades con beneficio cero, porque es donde el coste total medio es mínimo :: Ahí el coste medio es 20 €, mayor que el precio. Y la cantidad la fija P = CMg.

? 13 17 t
¿Cuál es la curva de oferta a corto plazo de una empresa que no influye en el precio?
+ Su coste marginal, a partir del mínimo del coste variable medio :: La empresa produce donde el precio iguala a su coste marginal, así que esa curva dice cuánto ofrece a cada precio. Pero si el precio no cubre ni el coste variable medio, es mejor cerrar: ofrece cero.
- Su coste marginal, a partir del mínimo del coste total medio :: Eso corresponde al largo plazo. A corto puede producir con pérdidas.
- Su coste variable medio, a partir del punto en que empieza a subir :: La cantidad se decide con el coste marginal, no con el medio.
- Su ingreso marginal, a partir del punto en que corta a la demanda :: Para una empresa que no influye en el precio, el ingreso marginal es el propio precio, una línea horizontal. No dice cuánto ofrece.

? 13 18 t
Según la economía ecológica, ¿por qué el flujo circular clásico es incompleto?
+ Porque no muestra que la economía toma recursos del planeta y devuelve residuos :: El dibujo clásico muestra dinero y bienes que giran entre familias y empresas. No aparecen el petróleo que entra ni el humo que sale. La economía ecológica la ve como una parte del planeta, que tiene límites.
- Porque no muestra que las familias también ahorran una parte de lo que ganan :: Es una limitación del esquema simple, pero no la que señala la economía ecológica.
- Porque no muestra que el dinero circula en sentido contrario a los bienes :: El esquema sí lo muestra.
- Porque no muestra que toda oferta crea su propia demanda en los mercados :: Eso es la ley de Say, en la que el flujo clásico se apoya.

? 13 18 t
Una empresa anuncia que reciclará para siempre el mismo plástico sin gastar recursos nuevos. ¿Qué objeción pone la segunda ley de la termodinámica?
+ Que en cada ciclo se pierde calidad del material y se gasta energía útil que no se recupera :: La segunda ley dice que en cada transformación se pierde energía útil y orden. El plástico reciclado sale de peor calidad y hace falta energía para fundirlo. Reciclar ayuda, pero no es un círculo perfecto.
- Que el plástico desaparece por completo la primera vez que se funde para reciclarlo :: La materia no desaparece: se degrada.
- Que reciclar siempre gasta más energía que fabricar el producto desde el principio :: No siempre. Lo que dice la ley es que nunca es gratis.
- Que el reciclaje solo es posible si el Estado paga una subvención a la empresa :: Es una cuestión de política económica, no de termodinámica.

? 13 19 t
Una familia instala una caldera que gasta la mitad y ahora mantiene la casa cinco grados más caliente. ¿Qué fenómeno es?
+ Un efecto rebote directo, porque usa más ese mismo servicio al salirle más barato :: Calentar cada grado sale ahora más barato, y por eso usan más calefacción. Es directo porque aumenta el uso del mismo servicio. Si gastaran el ahorro en un viaje en avión, sería indirecto.
- Un efecto rebote indirecto, porque gasta en otra cosa el dinero que se ahorra :: Lo sería si gastara el ahorro en un viaje, por ejemplo.
- Un efecto rebote agregado, porque aumenta el consumo de energía de todo el país :: El agregado mira toda la economía: si muchas mejoras juntas hacen crecer el consumo de energía del país. Aquí es una sola casa.
- Una deseconomía de escala, porque calentar más la casa sale cada vez más caro :: No se trata del tamaño de una empresa.

? 13 19 t
Se mejoran los motores y cada camión gasta un 30 % menos. El consumo total de gasóleo acaba siendo mayor que antes. ¿Cómo se llama y qué enseña?
+ Paradoja de Jevons: la eficiencia por sí sola no garantiza que se consuma menos :: Al salir más barato cada viaje, se hacen muchos más. Si el aumento de viajes supera el ahorro por camión, el consumo total crece. Jevons lo vio en el siglo XIX con el carbón y las máquinas de vapor.
- Ley de Say: la mayor oferta de transporte crea por sí misma su propia demanda :: La ley de Say habla de producción y renta, no de eficiencia energética.
- Ley de los rendimientos decrecientes: cada camión nuevo transporta menos que el anterior :: Esa ley habla de añadir trabajadores a una fábrica que no cambia. Aquí mejora la tecnología de cada camión.
- Falacia del coste hundido: se sigue usando el camión porque ya se pagó el motor :: No hay una decisión sobre gastos pasados.

? 13 20 t
¿Por qué se considera que la innovación constante puede ser una barrera de entrada estratégica?
+ Porque la empresa la elige y obliga a los demás a gastar mucho para alcanzarla :: Una barrera estratégica es la que la empresa levanta a propósito. Si saca un modelo mejor cada año, quien quiera entrar tendrá que gastar mucho solo para alcanzarla.
- Porque surge por sí sola en cualquier empresa grande, sin que nadie la busque :: Entonces sería natural o inocente.
- Porque la ley obliga a las empresas instaladas a innovar antes de admitir rivales :: No existe una obligación así.
- Porque da a la empresa un monopolio permanente que nunca pueden igualar los demás :: El monopolio que da la innovación es temporal.

? 13 21 t
Una ingeniera jubilada pone 60.000 € de sus ahorros en una empresa recién creada y aconseja a sus fundadores. ¿Qué papel tiene?
+ Es una business angel, porque invierte su propio dinero en una empresa que empieza :: El business angel pone dinero suyo, no el de otros, en empresas muy jóvenes. Además suele dar consejos y contactos. El capital riesgo reúne dinero de muchos inversores y suele entrar más tarde.
- Es un fondo de capital riesgo, porque invierte en una empresa con mucho riesgo :: El capital riesgo gestiona dinero de terceros.
- Es una acreedora, porque la empresa tendrá que devolverle los 60.000 € con intereses :: Eso sería un préstamo. Aquí participa en la empresa.
- Es una entrante potencial, porque podría crear más adelante una empresa rival :: El enunciado no habla de competir.

? 13 21 t
¿Qué ciclo económico se asocia a grandes innovaciones como el ferrocarril o la electricidad?
+ El ciclo largo o de Kondratiev, de unos 40 o 50 años :: Kondratiev estudió ondas de unos 40 o 50 años ligadas a grandes inventos: el vapor, el ferrocarril, la electricidad, la informática. Juglar habla de unos 10 años y Kitchin, de 2 a 4.
- El ciclo medio o de Juglar, de unos 10 años :: Se debe al funcionamiento propio de la economía.
- El ciclo corto o de Kitchin, de entre 2 y 4 años :: Se debe a desajustes entre oferta y demanda.
- El ciclo de vida de una empresa, que termina cuando la copian :: Es un ciclo de empresa, no de toda la economía.
`);
MITEST.push(String.raw`
? 14 0 t
En un sector, cada planta necesita una inversión enorme y el mercado es pequeño. ¿Qué estructura cabe esperar?
+ Una o muy pocas empresas, porque no hay ventas para que muchas cubran costes :: Si una planta tiene que producir mucho para ser barata y el país compra poco, solo caben una o dos. Es lo que ocurre con las redes de gas o de electricidad.
- Muchas empresas pequeñas, porque así se reparten entre todas la inversión inicial :: Cada una tendría que hacer su propia inversión.
- Muchas empresas grandes, porque una inversión alta atrae a quien tiene más dinero :: El mercado es pequeño: no hay sitio para todas.
- Cualquier estructura, porque el número de empresas no depende de los costes :: La tecnología es uno de los cuatro determinantes.

? 14 1 t
Una agricultora vende su trigo en un mercado con miles de productores. ¿Cómo es la demanda a la que se enfrenta ella y la demanda del mercado?
+ La suya es horizontal al precio de mercado y la del mercado es decreciente :: Ella es una entre miles: puede vender todo su trigo al precio que hay, pero nada un céntimo más caro. Su demanda es horizontal. El conjunto de compradores sí compra más trigo si baja: la del mercado es decreciente.
- La suya es decreciente y la del mercado es horizontal al precio de equilibrio :: Están cambiadas: horizontal es la de una sola agricultora, y decreciente, la de todo el mercado.
- Las dos son horizontales, porque el precio del trigo es el mismo para todos :: El precio es único, pero el mercado en conjunto compra más si baja.
- Las dos son decrecientes, porque la ley de la demanda se cumple en todos los casos :: Ella no necesita bajar el precio para vender más.

? 14 1 t
Una empresa vende 10 unidades a 20 €. Para vender 11 tiene que bajar el precio a 19 €. ¿Cuánto vale el ingreso marginal de la undécima y qué tipo de empresa es?
+ 9 €, y es precio determinante, porque su ingreso marginal es menor que el precio :: Ingresaba 10 · 20 = 200 € y ahora 11 · 19 = 209 €: 9 € más. Como tiene que bajar el precio para vender más, influye en él: es precio determinante. Un precio aceptante vendería la undécima también a 20 €.
- 19 €, y es precio aceptante, porque cobra ese precio por la última unidad :: Falta restar 1 € en cada una de las 10 anteriores.
- 9 €, y es precio aceptante, porque tiene que bajar el precio para vender más :: El cálculo está bien, pero tener que bajar el precio indica poder para fijarlo.
- −1 €, y es precio determinante, porque el precio ha bajado un euro :: Es el cambio del precio, no el del ingreso.

? 14 2 t
En un sector hay cinco empresas con cuotas del 40, 30, 10, 10 y 10 %. ¿Cuánto valen C₂ y el índice de Hirschman-Herfindahl?
+ C₂ = 0,70 y HHI = 0,28, porque se suman las dos mayores y los cuadrados de todas :: C₂ suma las cuotas de las dos mayores: 0,40 + 0,30 = 0,70. El HHI suma los cuadrados de todas: 0,16 + 0,09 + 0,01 + 0,01 + 0,01 = 0,28. Al elevar al cuadrado, las grandes pesan más.
- C₂ = 0,70 y HHI = 1, porque se suman las dos mayores y las cuotas de todas :: En el HHI cada cuota se eleva al cuadrado.
- C₂ = 0,25 y HHI = 0,28, porque se suman los cuadrados de las dos mayores y los de todas :: C₂ no lleva cuadrados.
- C₂ = 0,70 y HHI = 0,25, porque en los dos índices solo cuentan las dos mayores :: El HHI incluye a todas las empresas.

? 14 2 t
Un monopolio vende a 25 € con un coste marginal de 10 €. ¿Cuál es su índice de Lerner y qué elasticidad tiene la demanda en ese punto si maximiza beneficios?
+ 0,6 y una elasticidad de 1,67 en valor absoluto :: Lerner = (precio − coste marginal) / precio = 15/25 = 0,6. Cuando la empresa maximiza beneficios, Lerner es también 1/|ε|, así que |ε| = 1/0,6 = 1,67. Cuanto menos elástica es la demanda, más margen.
- 1,5 y una elasticidad de 0,67 en valor absoluto :: Se ha dividido entre el coste marginal y no entre el precio.
- 0,6 y una elasticidad de 0,6 en valor absoluto :: La elasticidad es el inverso. Además, un monopolio no está en el tramo inelástico.
- 15 y una elasticidad de 0,07 en valor absoluto :: 15 es la diferencia en euros. Falta dividir entre el precio.

? 14 3 t
Una cadena es la única que compra leche a los ganaderos de una comarca. ¿Cómo se llama la situación y qué efecto tiene?
+ Monopsonio: puede pagar por la leche menos que si hubiera varios compradores :: «Monopsonio» es un solo comprador; «monopolio», un solo vendedor. Los ganaderos no tienen a quién más vender y aceptan un precio más bajo que si compitieran varias cadenas.
- Monopolio: puede cobrar por la leche más que si hubiera varios vendedores :: El monopolio se refiere al único vendedor.
- Oligopolio: tiene que tener en cuenta lo que harán las otras cadenas de la zona :: No hay otras cadenas que compren.
- Competencia perfecta: tiene que pagar el precio que se fija en el mercado :: En competencia perfecta hay muchos compradores y ninguno decide el precio. Aquí hay uno solo.

? 14 3 t
La escala mínima eficiente de una fábrica es de 30.000 unidades y a ese coste se demandan 90.000 en el país. Una nueva tecnología la reduce a 10.000. ¿Qué cabe esperar?
+ Que haya sitio para unas nueve plantas eficientes en lugar de tres, y más competencia :: La escala mínima eficiente es lo que debe producir una planta para tener el coste más bajo. Se divide la demanda entre ella: antes 90.000/30.000 = 3 plantas; ahora 90.000/10.000 = 9.
- Que haya sitio para una planta eficiente en lugar de tres, y menos competencia :: Al bajar la escala necesaria caben más, no menos.
- Que sigan cabiendo tres plantas eficientes, porque la demanda no ha cambiado :: El número depende de comparar la demanda con la escala.
- Que cada planta produzca 90.000 unidades, porque así reduce más su coste medio :: Desde 10.000 unidades el coste medio ya no baja.

? 14 4 t
Una compañía telefónica instala mucha más red de la que usa para avisar de que podría bajar los precios si llega un rival. ¿Qué barrera es?
+ Estratégica, porque se decide a propósito para desanimar a quien quiera entrar :: La red que sobra no hace falta para dar servicio. Es una amenaza que se ve: «si entras, puedo atender a todos a un precio bajísimo». Como se ha hecho a propósito para frenar rivales, es estratégica.
- Inocente, porque una red grande tiene por naturaleza un coste medio más bajo :: Sería inocente si el tamaño se debiera solo a los costes.
- Legal, porque para instalar una red hace falta permiso de la Administración :: La barrera del enunciado no es el permiso.
- Ninguna, porque el rival puede instalar una red igual cuando le parezca bien :: Puede, pero sabe que se encontraría con una guerra de precios.

? 14 4 t
Una mina tiene el mineral casi en la superficie y extraerlo le cuesta la mitad que a cualquier otra. ¿Qué barrera la protege?
+ Una ventaja absoluta en costes, que es una barrera inocente :: Es absoluta porque su coste es menor sea cual sea la cantidad que extraiga. Es inocente porque viene de la naturaleza, no de una decisión para echar a los rivales.
- Una ventaja absoluta en costes, que es una barrera estratégica :: No es una decisión tomada para impedir la entrada.
- Las economías de escala, que son una barrera inocente :: El coste bajo no viene de producir mucho, sino del yacimiento.
- La diferenciación del producto, que es una barrera estratégica :: El mineral es el mismo. Y la diferenciación se clasifica entre las inocentes.

? 14 5 t
En una ciudad hay 300 bares, cada uno con su ambiente y su carta, y abrir uno nuevo es sencillo. ¿Qué estructura es?
+ Competencia monopolística, porque hay muchas empresas, variedad y entrada libre :: Competencia, porque hay 300 bares y abrir otro es fácil. Monopolística, porque cada uno tiene algo propio y puede cobrar un poco más sin perder a toda su clientela.
- Competencia perfecta, porque hay muchas empresas y cualquiera puede entrar o salir :: Falta el producto homogéneo.
- Oligopolio, porque cada bar está pendiente de lo que hacen los bares de su misma calle :: Con 300 bares ninguno es lo bastante grande como para que haya interdependencia.
- Monopolio, porque cada bar es el único que ofrece exactamente su ambiente :: Tiene sustitutivos muy cercanos.

? 14 5 t
¿Qué característica comparten la competencia perfecta y la competencia monopolística a largo plazo?
+ El beneficio económico es cero, porque la libre entrada elimina las ganancias extraordinarias :: Si las empresas ganan más de lo normal y entrar es fácil, llegan otras hasta que esa ganancia extra desaparece. Ocurre en los dos mercados: el precio acaba igual al coste medio.
- El precio es igual al coste marginal, porque hay muchas empresas en los dos mercados :: Solo se cumple en competencia perfecta. En la monopolística el precio queda por encima del coste marginal.
- Se produce en el mínimo del coste medio, porque ninguna empresa puede permitirse más coste :: En la monopolística hay exceso de capacidad.
- El producto es homogéneo, porque a la larga todas las empresas copian a la mejor :: En la monopolística sigue diferenciado.

? 14 6 t
Un monopolio tiene la demanda $P=100-2Q$ y un coste marginal constante de 20 €. ¿Qué cantidad vende y a qué precio?
+ Q = 20 y P = 60 €, porque el ingreso marginal es 100 − 4Q y el precio se lee en la demanda :: Paso 1: IMg = 100 − 4Q (el doble de pendiente). Paso 2: 100 − 4Q = 20, Q = 20. Paso 3: el precio se lee en la demanda: 100 − 40 = 60 €. El error típico es quedarse con 20 €.
- Q = 40 y P = 20 €, porque el precio tiene que ser igual al coste marginal :: Esa es la solución competitiva.
- Q = 20 y P = 20 €, porque el precio es el del cruce entre ingreso y coste marginal :: La cantidad está bien, pero el precio sale de la demanda.
- Q = 25 y P = 50 €, porque ahí el ingreso total alcanza su valor máximo :: Es IMg = 0. Solo sería óptimo si producir no costara nada.

? 14 6 t
La demanda de un monopolio es $Q=60-0,5P$. ¿Cuál es su ingreso marginal en función de la cantidad?
+ $IMg=120-4Q$, porque primero se despeja P = 120 − 2Q y luego se deriva el ingreso total :: Paso 1, despejar el precio: 0,5P = 60 − Q, P = 120 − 2Q. Paso 2, ingreso total: 120Q − 2Q². Paso 3, derivar: 120 − 4Q. El doble de pendiente solo vale con el precio ya despejado.
- $IMg=60-P$, porque el ingreso marginal tiene el doble de pendiente que la demanda dada :: Hay que derivar respecto a Q, con el precio despejado.
- $IMg=120-2Q$, porque el ingreso marginal coincide con el precio de cada unidad :: Esa es la demanda inversa. En un monopolio IMg es menor que P.
- $IMg=-0,5$, porque es la derivada de la función de demanda respecto al precio :: Es dQ/dP, no la derivada del ingreso.

? 14 6 t
«Los monopolios siempre obtienen beneficios porque no tienen competencia». ¿Es correcto?
+ No, porque con poca demanda o costes altos puede perder incluso en su mejor cantidad :: Ser el único no obliga a nadie a comprar. El único museo de botones de un país es un monopolio y puede perder dinero todos los años.
- No, porque la ley obliga a los monopolios a vender a un precio igual al coste medio :: Algunos están regulados, pero no es una regla general.
- Sí, porque puede subir el precio todo lo que necesite hasta cubrir sus costes :: Si sube demasiado, la demanda cae. El precio tiene un límite.
- Sí, porque las barreras de entrada garantizan beneficios extraordinarios a largo plazo :: Permiten que duren, si los hay. No los garantizan.

? 14 7 t
¿Por qué un monopolio que maximiza beneficios no elige un punto del tramo inelástico de la demanda?
+ Porque vendiendo menos ingresaría más y además tendría menos costes :: En el tramo inelástico, si sube el precio pierde pocos clientes e ingresa más. Además produce menos y gasta menos. Gana por los dos lados, así que siempre se irá de ahí.
- Porque en ese tramo los clientes son muy sensibles y se irían a otra empresa :: Es al revés: son poco sensibles. Y no hay otra empresa.
- Porque en ese tramo el precio es tan alto que casi nadie compra el producto :: El tramo inelástico es el de precios bajos en una demanda lineal.
- Porque la ley le impide subir el precio de productos con demanda inelástica :: No es una cuestión legal.

? 14 7 t
Un monopolio con demanda lineal y coste marginal constante ve cómo ese coste sube 6 €. ¿Qué hace con el precio?
+ Lo sube 3 €, la mitad, porque al vender menos se mueve por una demanda decreciente :: Con demanda recta y coste marginal constante, el monopolio traslada al precio la mitad de la subida. Ejemplo: P = 100 − Q. Con coste 20 cobra 60; con coste 26 cobra 63.
- Lo sube 6 €, todo el aumento, porque no tiene competencia y traslada todo el coste :: Podría hacerlo, pero no le conviene: perdería demasiadas ventas.
- No lo cambia, porque el precio de un monopolio solo depende de la demanda :: Depende de la demanda y del coste marginal.
- Lo baja 3 €, para no perder clientes ahora que tiene menos margen :: Con un coste mayor vende menos y cobra más.

? 14 8 t
Con un coste marginal constante de 10 €, un mercado competitivo vendería 60 unidades a 10 €. Un monopolio vende 30 a 40 €. ¿Cuánto vale la pérdida irrecuperable de eficiencia, si la demanda es una recta?
+ 450 €, el triángulo con base 30 unidades que dejan de venderse y altura 30 € :: La pérdida es el triángulo de las ventas que ya no se hacen. Base: 60 − 30 = 30 unidades. Altura: 40 − 10 = 30 €. Área: 30 · 30/2 = 450 €. Nadie se queda con ella.
- 900 €, el rectángulo de las 30 unidades vendidas por el sobreprecio de 30 € :: Eso es lo que pasa de los consumidores al monopolio.
- 1.350 €, todo lo que dejan de ganar los consumidores por la subida del precio :: De esos 1.350, 900 los gana la empresa. Solo se pierden 450.
- 1.200 €, el ingreso que obtiene el monopolio con las 30 unidades a 40 € :: El ingreso no mide la pérdida de eficiencia.

? 14 8 t
Un mercado competitivo pasa a ser un monopolio con los mismos costes. ¿Qué les ocurre a los consumidores y al conjunto de la sociedad?
+ Los consumidores pierden, una parte la gana la empresa y otra desaparece para todos :: El monopolio sube el precio y vende menos. Lo que pagan de más quienes siguen comprando pasa a la empresa: es un traspaso. Lo que ganaban quienes dejan de comprar no lo gana nadie: se pierde.
- Los consumidores pierden y todo lo que pierden pasa a ser beneficio de la empresa :: Una parte no la gana nadie: la de los intercambios que ya no se hacen.
- Los consumidores ganan, porque el monopolio produce más con las mismas máquinas :: Produce menos y más caro.
- Nadie pierde, porque quien no quiera pagar el nuevo precio puede no comprar :: Quien deja de comprar pierde un intercambio que le convenía.

? 14 9 t
Una tienda de fotocopias cobra 0,10 € por las 50 primeras y 0,05 € por las siguientes. ¿Qué práctica es?
+ Discriminación de segundo grado, porque el precio depende de la cantidad que compra cada uno :: Segundo grado: el precio cambia con la cantidad y cada cliente elige solo cuánto compra. Es el «cuantas más, más baratas». La empresa no necesita saber quién es quién.
- Discriminación de tercer grado, porque separa a quienes copian poco de quienes copian mucho :: No distingue grupos por una característica. Cada uno elige cuánto compra.
- Discriminación de primer grado, porque cobra a cada cliente lo máximo que pagaría :: No conoce la disposición a pagar de cada persona.
- No hay discriminación, porque los precios están a la vista y son iguales para todos :: La tarifa es igual, pero el precio por unidad cambia con la cantidad.

? 14 9 t
Un museo cobra 6 € a estudiantes y 12 € a los demás. ¿Qué se necesita para que esta política funcione?
+ Que los estudiantes sean más sensibles al precio y no puedan revender sus entradas :: Tercer grado: se separa a los clientes en grupos que se reconocen, como con el carné. Se cobra menos al que más se fija en el precio. Si pudieran revender, los demás entrarían con sus entradas.
- Que los estudiantes sean menos sensibles al precio y compren más entradas que los demás :: Se cobra menos a quien tiene la demanda más elástica.
- Que atender a un estudiante cueste la mitad que atender a cualquier otro visitante :: Si costara la mitad, no sería discriminación: el precio seguiría al coste.
- Que el museo conozca lo máximo que pagaría cada uno de sus visitantes :: Eso es el primer grado.

? 14 9 t
Un monopolio consigue discriminar perfectamente. ¿Qué cantidad vende y qué pasa con los excedentes?
+ Vende lo mismo que en competencia y se queda con todo el excedente del consumidor :: Cobra a cada persona justo lo máximo que pagaría. Así le conviene vender mientras alguien pague más del coste marginal: la misma cantidad que en competencia. No se pierde nada, pero todo lo gana la empresa.
- Vende la mitad que en competencia y se queda con todo el excedente del consumidor :: Eso pasa con un solo precio y demanda lineal. Aquí le compensa vender hasta P = CMg.
- Vende la misma cantidad que en competencia y el excedente se reparte a medias :: Al cobrar a cada uno su máximo, el consumidor no conserva nada.
- Vende menos que un monopolio normal y crea una pérdida de eficiencia mayor :: Vende más y no hay pérdida.

? 14 10 t
Dos embotelladoras deciden cada una cuánta agua lanzar al mercado suponiendo que la otra no cambiará su cantidad. ¿Qué modelo es y cómo es el precio?
+ Cournot, con un precio menor que el de monopolio y mayor que el coste marginal :: En Cournot cada empresa elige su cantidad dando por fija la de la otra. Producen más que un monopolio, porque no se ponen de acuerdo, y menos que en competencia, porque saben que influyen en el precio.
- Bertrand, con un precio igual al coste marginal si el agua es idéntica :: En Bertrand se elige el precio.
- Cartel, con un precio igual al que fijaría un monopolio que tuviera las dos plantas :: No hay acuerdo: cada una decide por su lado.
- Competencia perfecta, con un precio que ninguna de las dos puede cambiar :: Con dos empresas, cada una influye en el precio.

? 14 10 t
Dos gasolineras de una carretera venden el mismo producto con el mismo coste y compiten bajando precios. ¿Hasta dónde llega el precio según el modelo de Bertrand?
+ Hasta el coste marginal, porque mientras haya margen compensa rebajar un poco más :: Si una cobra 1,50 €, la otra se lleva a todos con 1,49. La primera responde con 1,48. Solo dejan de rebajar cuando el precio llega al coste marginal, porque por debajo pierden dinero.
- Hasta un nivel intermedio entre el de monopolio y el coste marginal, y ahí se queda :: Es el resultado de Cournot.
- Hasta el precio de monopolio, porque a ninguna de las dos le interesa ganar menos :: Les convendría a las dos, pero cada una tiene la tentación de rebajar.
- Hasta cero, porque la guerra de precios no se detiene mientras haya dos empresas :: Por debajo del coste marginal perderían en cada venta.

? 14 10 t
Tres fabricantes de cemento acuerdan en secreto reducir la producción para subir el precio. ¿Cómo se valora?
+ Es colusión: actúan como un monopolio, y las leyes de defensa de la competencia lo prohíben :: Colusión es ponerse de acuerdo para no competir. Entre los tres actúan como si fueran uno: menos cemento y más caro. Es ilegal y las autoridades de competencia ponen multas muy altas.
- Es competencia monopolística: cada uno fija el precio de su propio producto diferenciado :: Son pocos, el producto es igual y pactan.
- Es un equilibrio de Nash: a ninguno le conviene cambiar mientras los otros cumplen :: Precisamente a cada uno le convendría producir más si los otros cumplen.
- Es una barrera inocente: el precio sube porque hay pocos fabricantes en el sector :: Sube por un acuerdo deliberado.

? 14 11 t
Dos empresas eligen anunciarse o no. Si ninguna se anuncia, ganan 8 cada una; si las dos se anuncian, 5; si solo se anuncia una, esta gana 11 y la otra 2. ¿Cuál es el resultado?
+ Las dos se anuncian y ganan 5, aunque estarían mejor si ninguna lo hiciera :: Mira qué le conviene a una en cada caso. Si la otra no se anuncia: 11 mejor que 8. Si se anuncia: 5 mejor que 2. Siempre le conviene anunciarse, y a la otra igual. Es el dilema del prisionero.
- Ninguna se anuncia y ganan 8, porque es el resultado que más les conviene a las dos :: Cada una tendría la tentación de anunciarse y pasar de 8 a 11.
- Solo se anuncia una y gana 11, porque la otra prefiere ahorrarse el gasto :: A la otra le conviene anunciarse también: 5 > 2.
- No hay ningún resultado estable, porque siempre les interesa cambiar de decisión :: Si las dos se anuncian, ninguna gana cambiando sola.

? 14 11 t
Una empresa amenaza con hundir los precios si entra un rival, pero todos saben que con esa guerra ella perdería 4 millones y aceptándolo ganaría 2. ¿Qué hará el rival?
+ Entrar, porque la amenaza no es creíble: a la empresa no le convendrá cumplirla :: Se empieza por el final. Si el rival ya ha entrado, a la empresa le conviene aceptarlo (+2) antes que la guerra (−4). El rival lo sabe, no se cree la amenaza y entra.
- No entrar, porque una guerra de precios también le haría perder dinero a él :: Sabe que la guerra no se producirá.
- No entrar, porque la empresa instalada ya ha anunciado públicamente lo que va a hacer :: Un anuncio no cambia lo que le conviene después.
- Entrar, porque la empresa instalada no tiene capacidad para bajar los precios :: Puede bajarlos. Lo que pasa es que no le conviene.

? 14 12 t
En competencia perfecta el precio es 24 € y una empresa tiene $CT=2q^2+4q+30$. ¿Cuánto produce y qué beneficio obtiene?
+ 5 unidades y 20 € de beneficio, porque iguala el precio al coste marginal 4q + 4 :: En competencia perfecta, P = CMg: 4q + 4 = 24, q = 5. Ingresos: 24 · 5 = 120. Costes: 50 + 20 + 30 = 100. Beneficio: 20 €.
- 5 unidades y 120 € de beneficio, porque iguala el precio al coste marginal 4q + 4 :: 120 € es el ingreso total.
- 6 unidades y 18 € de beneficio, porque iguala el precio a 4q sin tener en cuenta el 4 :: Al derivar 4q queda 4: también forma parte del coste marginal.
- 10 unidades y −30 € de beneficio, porque iguala el precio al coste variable medio 2q + 4 :: La regla usa el coste marginal, no el medio.

? 14 12 t
¿Cuál de estos mercados se acerca más a la competencia perfecta?
+ Un mercado mayorista de patatas con cientos de productores y precios a la vista de todos :: Se piden cuatro cosas: muchos vendedores, producto igual, información y entrada libre. Las patatas de un productor son como las de otro, y en el mercado mayorista se ven todos los precios.
- Un mercado de zapatillas con cientos de marcas que se anuncian en televisión :: El producto está diferenciado.
- Un mercado de vuelos en el que dos compañías publican todos los precios en su web :: Solo hay dos vendedores.
- Un mercado de medicinas en el que cada fabricante tiene la patente de su fórmula :: Hay barreras y productos distintos.

? 14 13 t
En una industria competitiva con costes iguales, el precio está por encima del mínimo del coste medio. ¿Qué pasará a largo plazo?
+ Entrarán empresas, crecerá la oferta y el precio bajará hasta el mínimo del coste medio :: Si el precio supera el coste medio, las empresas ganan más de lo normal y eso atrae a otras. Con más oferta el precio baja. Se detiene cuando ya no queda ganancia extra: en el mínimo del coste medio.
- Saldrán empresas, bajará la oferta y el precio subirá todavía más que ahora :: Salen cuando hay pérdidas.
- Nada, porque las empresas que ya están impedirán que entren otras :: No hay barreras en competencia perfecta.
- Las empresas bajarán el coste medio hasta el precio para mantener sus beneficios :: El coste medio mínimo lo marca la tecnología. Lo que se ajusta es el precio.

? 14 13 t
Todas las empresas de una industria competitiva tienen $CT=q^2+2q+49$. ¿Cuál es el precio de equilibrio a largo plazo?
+ 16 €, porque el coste medio es mínimo con 7 unidades y a largo plazo el precio lo iguala :: A largo plazo P = mínimo del coste medio. CMe = q + 2 + 49/q, y es mínimo cuando q² = 49, q = 7. Vale 7 + 2 + 7 = 16 €. Atajo: q es la raíz del coste fijo cuando delante de q² hay un 1.
- 9 €, porque el coste variable medio con 7 unidades es de 9 € y basta con cubrirlo :: Eso vale a corto plazo. A largo hay que cubrir todos los costes.
- 112 €, porque es lo que cuesta producir las 7 unidades con el menor coste medio :: Es el coste total: 49 + 14 + 49.
- 49 €, porque es el coste fijo que cada empresa tiene que recuperar a largo plazo :: Hay que hallar el mínimo del coste medio.

? 14 13 t
«En competencia perfecta nadie querría montar una empresa, porque a largo plazo no gana nada». ¿Qué falla en esta frase?
+ Que ese beneficio cero ya incluye el sueldo y el rendimiento de lo invertido :: La frase confunde dos beneficios. El económico ya ha restado el sueldo del dueño y lo que rendiría su dinero en otro sitio. Si es cero, vive de su negocio igual de bien que en su mejor alternativa.
- Que a largo plazo las empresas competitivas sí obtienen beneficios extraordinarios :: La libre entrada los elimina.
- Que las empresas competitivas no buscan beneficios, sino vender la mayor cantidad :: Buscan maximizar beneficios, como las demás.
- Que el beneficio contable también es cero, pero los dueños cobran dividendos cada año :: El beneficio contable es positivo.

? 14 14 t
¿Por qué la oferta de una industria competitiva es más horizontal a largo que a corto plazo?
+ Porque las empresas ajustan todos sus factores y además entran o salen empresas :: Si sube el precio, en un mes las empresas solo pueden hacer horas extra. En tres años pueden ampliar la fábrica, y además abren otras nuevas. La misma subida trae mucha más cantidad.
- Porque a largo plazo los consumidores encuentran más productos sustitutivos :: Eso explica una demanda más elástica, no la oferta.
- Porque a largo plazo cada empresa tiene que pagar todos sus costes fijos :: A largo plazo no hay costes fijos.
- Porque a largo plazo el Estado fija un precio único para toda la industria :: El precio sale del mercado.

? 14 14 t
En una comarca hay viñedos de distinta calidad y todos venden la uva al mismo precio. ¿Cuál es la empresa marginal?
+ La que apenas cubre sus costes y sería la primera en marcharse si bajara el precio :: La marginal es la que está en el límite: gana lo justo para quedarse. Suele ser la de peores tierras, porque producir le cuesta más. Si el precio baja un poco, es la primera en irse.
- La que produce menos cantidad de uva y por eso tiene la cuota de mercado más pequeña :: Lo que la define es el coste, no el tamaño.
- La que tiene el coste más bajo y por eso obtiene los mayores beneficios de la comarca :: Esa es la más eficiente.
- La que acaba de entrar en el mercado y todavía no ha vendido su primera cosecha :: No depende de la antigüedad.

? 14 15 t
Una librería de barrio en competencia monopolística tiene beneficios. ¿Qué ocurrirá a largo plazo si nada lo impide?
+ Abrirán otras, su demanda se desplazará a la izquierda y su beneficio económico será cero :: Los beneficios atraen a otras librerías y los clientes se reparten. Cada una vende menos al mismo precio: su demanda va a la izquierda hasta rozar el coste medio. Ahí el beneficio económico es cero.
- Abrirán otras, el producto se hará homogéneo y el precio será igual al coste marginal :: El producto sigue diferenciado y P > CMg.
- No abrirá ninguna otra, porque cada librería es monopolista de su propio local :: No hay barreras: otras parecidas pueden abrir.
- Abrirán otras, su demanda se desplazará a la derecha y ganará todavía más clientes :: Los clientes se reparten entre más librerías.

? 14 15 t
¿Qué significa que en competencia monopolística hay exceso de capacidad a largo plazo?
+ Que cada empresa produce menos de la cantidad con la que su coste medio sería mínimo :: Con tantos locales parecidos, a cada uno le tocan pocos clientes. Un restaurante medio vacío podría servir más cenas y cada una le saldría más barata. Ese hueco sin usar es el exceso de capacidad.
- Que cada empresa produce más de lo que puede vender y acumula existencias en el almacén :: No sobra producto. Se usa poco la instalación.
- Que hay demasiadas empresas y algunas trabajan siempre con pérdidas económicas :: A largo plazo el beneficio es cero, no negativo.
- Que cada empresa construye instalaciones de más para impedir que entren otras :: Eso es una barrera estratégica de un oligopolio.

? 14 15 t
España exporta vinos a Italia e importa vinos italianos. ¿Qué explica este comercio de productos parecidos?
+ La diferenciación y las economías de escala: cada país hace mucho de pocas variedades :: Es comercio intraindustrial: el mismo tipo de producto va en los dos sentidos. A quien le gusta el vino le gusta variar, y cada bodega ahorra costes al hacer mucho de lo suyo.
- La diferencia de costes: el país con los salarios más bajos vende y el otro solo compra :: Los dos compran y venden a la vez.
- La información asimétrica: los compradores no saben de qué país viene cada botella :: El origen suele ser precisamente lo que buscan.
- El exceso de oferta: los dos países producen más vino del que consumen sus habitantes :: No explicaría por qué además importan.

? 14 16 t
Dos móviles son iguales, pero uno tiene el doble de memoria. Otros dos son iguales, pero uno es rojo y otro azul. ¿Qué diferenciación hay en cada caso?
+ Vertical en la memoria y horizontal en el color :: Vertical: todos coinciden en cuál es mejor si cuestan lo mismo (más memoria). Horizontal: cada uno prefiere uno distinto (rojo o azul). Pregúntate: «¿a igual precio, todos elegirían el mismo?».
- Horizontal en la memoria y vertical en el color :: Están cambiadas. A igual precio, todos eligen más memoria (vertical), y con el color cada uno elige el suyo (horizontal).
- Vertical en los dos casos, porque cada pareja se distingue en una sola cosa :: Lo que cuenta es si todos coinciden en cuál es mejor.
- Horizontal en los dos casos, porque cada persona elige lo que más le gusta :: En la memoria hay unanimidad si el precio es igual.

? 14 16 t
En el modelo de Hotelling con precio fijo, dos quioscos eligen sitio en un paseo. ¿Dónde acaban y qué principio ilustra?
+ Los dos juntos en el centro, según el principio de mínima diferenciación :: La gente va al quiosco más cercano. Si uno se mueve hacia el otro, conserva a los de su lado y le quita algunos de los del medio. Los dos piensan igual y acaban juntos en el centro.
- Uno en cada extremo, según el principio de máxima diferenciación :: Eso ocurre cuando también compiten en precios.
- A un cuarto y a tres cuartos del paseo, según el principio de mínima distancia :: Es lo mejor para los paseantes, pero cada quiosco querría acercarse al otro.
- Los dos juntos en un extremo, según el principio de mínima diferenciación :: Desde un extremo, a cualquiera le conviene moverse hacia el centro.

? 14 17 t
Una sola empresa de autocares cubre la línea entre dos pueblos, con vehículos de alquiler que puede devolver cuando quiera. Cobra un precio cercano a sus costes. ¿Qué lo explica?
+ El mercado es contestable: si subiera el precio, otra podría entrar un tiempo e irse sin pérdidas :: Un mercado es contestable cuando entrar y salir no cuesta casi nada. Con autocares alquilados, otra empresa podría hacer la ruta un verano e irse. El miedo a que ocurra mantiene el precio bajo.
- El mercado es de competencia perfecta: hay una sola empresa, pero no influye en el precio :: Con una sola empresa no es competencia perfecta. Lo que la frena es la entrada posible.
- El mercado es un monopolio protegido: las barreras de entrada le permiten cobrar poco :: Las barreras le permitirían cobrar más, no menos.
- El mercado es un oligopolio: la empresa pacta el precio con las de otras líneas :: No hay ningún acuerdo en el enunciado.

? 14 17 t
¿Qué haría que un mercado con una sola empresa dejara de ser contestable?
+ Que para entrar hubiera que gastar mucho en algo que no se recupera al salir :: La amenaza de entrada funciona si el rival puede irse sin perder. Si para entrar hay que construir una terminal que luego no se puede vender, casi nadie se arriesga y la empresa puede subir el precio.
- Que los clientes tuvieran más información sobre los precios de la empresa :: Más información facilita la competencia.
- Que los entrantes tuvieran acceso a la misma tecnología que la empresa instalada :: Es justo una condición para que sea contestable.
- Que la empresa instalada redujera su precio hasta igualarlo a su coste medio :: Es el resultado de la contestabilidad, no lo que acaba con ella.

? 14 18 t
Una marca de cereales lanza veinte variedades para que no quede hueco en la estantería. ¿Qué crítica al paradigma estructura-conducta-resultados ilustra?
+ Que la conducta de las empresas también puede cambiar la estructura del mercado :: El modelo clásico va en un solo sentido: estructura → conducta → resultados. Aquí la conducta (llenar la estantería) decide la estructura (pocas empresas, porque no cabe nadie más).
- Que la estructura del mercado no influye nunca en la conducta de las empresas :: Sí influye. La crítica es que la relación va en los dos sentidos.
- Que los resultados de una empresa solo dependen de la calidad de sus productos :: En el ejemplo no cambia la calidad de los cereales, sino el sitio que queda para los rivales.
- Que la publicidad siempre reduce el precio que pagan los consumidores :: El ejemplo no habla de publicidad ni de cómo cambia el precio.

? 14 19 t
Demanda $Q=80-2P$ y oferta competitiva $Q_s=2P$. Una empresa tiene $CT=q^2+q$. ¿Qué diferencia hay si el mercado es competitivo o si esa empresa es un monopolio?
+ En competencia P = 20 €; en monopolio, Q = 13 y P = 33,50 €, más caro y con menos cantidad :: Competencia: 80 − 2P = 2P, P = 20 €. Monopolio: se despeja P = 40 − 0,5Q, IMg = 40 − Q y CMg = 2Q + 1. Se igualan: 39 = 3Q, Q = 13. El precio: 40 − 6,5 = 33,50 €.
- En competencia P = 20 €; en monopolio, Q = 40 y P = 20 €, porque la demanda es la misma :: El monopolio no iguala oferta y demanda. Iguala IMg y CMg.
- En competencia P = 33,50 €; en monopolio, P = 20 €, porque no gasta en competir :: Están cambiados.
- En competencia P = 20 €; en monopolio, Q = 39 y P = 20,50 €, porque iguala el ingreso marginal a uno :: El coste marginal no es 1: al derivar q² + q sale 2Q + 1. Falta la parte que crece con la cantidad.
`);
