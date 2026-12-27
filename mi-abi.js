// Preguntas abiertas de Microeconomía. «=» respuesta modelo, «*» criterio :: condiciones de la corrección automática, «%» pista.
const MIABI=[];
MIABI.push(String.raw`
? 11 7,8 d
Una ciudad fija un tope al alquiler por debajo del precio de equilibrio. Explica qué ocurre con la cantidad ofrecida y la demandada, quién gana y quién pierde, y por qué puede aparecer un mercado paralelo. Dibuja el gráfico.
= **Define.** Un precio máximo es un tope legal. Solo tiene efecto si está por debajo del equilibrio, como aquí.
**Mueve.** Ninguna curva se desplaza. Al bajar el precio, los propietarios ofrecen menos pisos (movimiento a lo largo de la oferta) y más personas quieren alquilar (movimiento a lo largo de la demanda). La diferencia es un exceso de demanda.
**Quién gana y quién pierde.** Ganan los inquilinos que consiguen piso: pagan menos. Pierden los propietarios y las personas que alquilarían al precio de equilibrio y ahora no encuentran piso. Los contratos que dejan de firmarse son una pérdida irrecuperable de eficiencia.
**Mercado paralelo.** Hay gente dispuesta a pagar más que el tope, y a algunos propietarios les conviene cobrar pagos en negro o pasar al alquiler turístico.
**Concluye.** El tope baja el precio, pero también el número de pisos alquilados, tanto más cuanto más elástica es la oferta.
@r-a-int@
* Dice que el tope tiene efecto porque está por debajo del equilibrio :: por debajo|inferior al (precio de )?equilibrio|menor que el (precio de )?equilibrio
* Baja la cantidad ofrecida y sube la demandada, sin que se muevan las curvas :: ofre&demanda
* Nombra el exceso de demanda o escasez :: exceso de demanda|escasez|faltan? (pisos|viviendas)
* Distingue ganadores y perdedores, o habla de la pérdida de eficiencia :: ganan|pierden|perjudic|beneficia|eficiencia
* Explica por qué surge el mercado paralelo :: negro|paralelo|ilegal|sumergid
% Compara primero el tope con el precio de equilibrio.
% ¿Se mueve alguna curva o hay movimientos a lo largo de las dos?

? 11 19,20 d
Un periódico titula: «Sube el precio de los coches eléctricos, pero se venden más que el año pasado: la ley de la demanda no se cumple». Explica si el titular tiene razón.
= **Define.** La ley de la demanda dice que, si todo lo demás no cambia, al subir el precio baja la cantidad demandada.
**Mueve.** De un año a otro han cambiado más cosas: la renta, los gustos (más preocupación ambiental), el precio de la gasolina, que es complementaria del coche tradicional, o los puntos de recarga. Eso desplaza la demanda hacia la derecha. En el nuevo equilibrio suben a la vez el precio y la cantidad.
**Concluye.** El titular se equivoca: compara dos equilibrios de dos curvas distintas, no dos puntos de la misma curva. Con la demanda nueva, un precio mayor seguiría reduciendo las ventas.
* Recuerda que la ley exige que lo demás no cambie (ceteris paribus) :: ceteris|lo demas|constante|demas factores
* Dice que se ha desplazado la demanda a la derecha :: desplaz|derecha|aumenta la demanda|sube la demanda
* Da al menos una causa del desplazamiento distinta del precio del coche :: renta|gasolina|gustos|ambient|moda|recarga|ayuda|subvenc
* Concluye que suben precio y cantidad porque hay dos equilibrios, y que la ley se cumple :: equilibrio|se cumple|curvas? distint|otra curva
% ¿Los dos datos pertenecen a la misma curva de demanda?

? 11 14 d
Una compañía de autobuses pierde dinero. La dirección propone subir los billetes para ingresar más y una asesora propone bajarlos. ¿De qué depende quién tiene razón? Pon un ejemplo numérico para cada caso.
= **Define.** La elasticidad precio de la demanda mide qué tanto por ciento cambia la cantidad cuando el precio cambia un 1 %. El ingreso total es precio por cantidad.
**Mecanismo.** Al subir el precio se gana más por billete y se venden menos billetes. Gana el efecto que sea mayor en porcentaje.
Demanda **inelástica** (menor que 1): con 1.000 viajes a 1 €, subir un 10 % reduce los viajes un 4 %. Ingreso: 960 · 1,10 = 1.056 €. Mejora: tiene razón la dirección.
Demanda **elástica** (mayor que 1): con la misma subida, los viajes bajan un 20 %. Ingreso: 800 · 1,10 = 880 €. Empeora: tiene razón la asesora.
**Concluye.** Depende de la elasticidad. Si hay pocas alternativas, conviene subir; si hay metro, bici o coche compartido, conviene bajar. Y el ingreso no es el beneficio: también cuentan los costes.
* Define la elasticidad precio o dice que mide la reacción de la cantidad al precio :: elasticidad|sensib|reacci
* Con demanda inelástica, subir el precio aumenta el ingreso :: inelastic
* Con demanda elástica, subir el precio reduce el ingreso y conviene bajarlo :: (^|[^n])elastica
* Da un ejemplo con números en cada caso :: \d&%|por ciento
* Relaciona la elasticidad con las alternativas o distingue ingreso de beneficio :: alternativ|sustitutiv|metro|coche|bici|beneficio|coste
% El ingreso es precio por cantidad: uno sube y la otra baja.

? 11 20 d
Durante un verano muy seco sube el precio de la fruta y se vende menos. El año siguiente llueve bien, pero además una campaña anima a comer fruta. Explica con oferta y demanda qué pasa cada año con el precio y la cantidad.
= **Primer año.** La sequía es un factor de la oferta, no el precio de la fruta: la oferta se desplaza a la izquierda. El precio sube y la cantidad baja. La demanda no se mueve: hay un movimiento a lo largo de ella.
**Segundo año.** Se mueven las dos curvas. La lluvia lleva la oferta a la derecha (baja el precio, sube la cantidad). La campaña cambia los gustos y lleva la demanda a la derecha (sube el precio, sube la cantidad).
**Concluye.** El segundo año la cantidad sube seguro, porque los dos cambios empujan en el mismo sentido. El precio no se puede saber sin más datos: baja si pesa más la oferta y sube si pesa más la demanda.
@r-a-des@
* Primer año: la oferta va a la izquierda, sube el precio y baja la cantidad :: oferta&izquierda|disminuye|reduce|baja la oferta
* Dice que ese año la demanda no se desplaza, hay movimiento a lo largo :: a lo largo|no se (mueve|desplaza)|cantidad demandada|sobre la demanda
* Segundo año: oferta y demanda van a la derecha, con su causa :: derecha|aumenta&demanda&oferta
* La cantidad sube seguro y el precio es incierto :: depende|indetermin|no se (puede|sabe)|incierto
% Un año, una curva. Otro año, dos.

? 11 0,23 d
Explica qué es el coste de oportunidad y qué relación tiene con la frontera de posibilidades de producción. ¿Por qué esa frontera suele ser curva y no recta?
= **Define.** El coste de oportunidad es el valor de la mejor alternativa a la que se renuncia. La frontera de posibilidades de producción reúne las combinaciones máximas de dos bienes que se pueden producir con los recursos y la tecnología disponibles.
**Relación.** Sobre la frontera todos los recursos están bien usados. Para tener más de un bien hay que producir menos del otro: lo que se pierde es el coste de oportunidad y se lee en la pendiente. Dentro de la frontera hay recursos parados y se puede aumentar un bien sin renunciar al otro.
**Por qué es curva.** Los recursos no sirven igual para todo. Al principio se dedican a tractores los trabajadores y máquinas que mejor lo hacen y se pierde poco trigo; después hay que mover los que peor se adaptan, y cada tractor más cuesta más trigo. El coste de oportunidad es creciente.
**Concluye.** Una frontera recta significaría un coste de oportunidad constante.
@r-a-fpp@
* Define el coste de oportunidad como la mejor alternativa a la que se renuncia :: alternativa|renunci
* Define la frontera como combinaciones máximas con los recursos disponibles :: maxim&recurso|tecnolog
* Explica que sobre la frontera aumentar un bien exige reducir otro :: renunci|menos del otro|dejar de producir|reducir
* Explica la forma con el coste de oportunidad creciente y recursos no igual de adecuados :: crecient|cada vez (mas|mayor)|no sirven igual|adecuad
% ¿Qué pierdes al moverte de un punto a otro de la frontera?

? 11 1 d
¿Por qué el agua, que es imprescindible, cuesta mucho menos que un diamante? Usa los conceptos de utilidad total y utilidad marginal, y di qué aportó Alfred Marshall a este debate.
= **Define.** La utilidad total es la satisfacción que da todo lo consumido de un bien. La marginal es la que añade la última unidad.
**Mecanismo.** El agua tiene una utilidad total enorme, pero en muchos lugares abunda: el último litro sirve para algo poco importante y su utilidad marginal es baja. Los diamantes son escasos y uno más añade mucho. Lo que se está dispuesto a pagar por una unidad más depende de su utilidad marginal.
**Oferta.** También cuenta lo que cuesta producir: extraer diamantes es caro.
**Marshall.** Unió las dos explicaciones: el precio lo fijan la demanda (utilidad marginal) y la oferta (costes) a la vez, como cortan las dos hojas de unas tijeras.
**Concluye.** En un desierto, con agua escasa, un litro podría valer más que un diamante.
* Distingue utilidad total y marginal :: utilidad total&marginal
* El agua tiene utilidad marginal baja porque es abundante :: abunda|mucha agua|escas
* El precio depende de la utilidad marginal, no de la total :: marginal
* Marshall une oferta y demanda (tijeras) :: marshall&oferta|tijera
% Fíjate en el último litro, no en todos.

? 11 15,16 d
Un informe dice: «Si la renta sube un 10 %, el consumo del bien A aumenta un 15 %, el de B un 3 % y el de C baja un 4 %. Además, cuando se encarece A, se consume más C». Clasifica los tres bienes y explica la relación entre A y C.
= **Define.** La elasticidad renta es el cambio porcentual de la cantidad entre el cambio porcentual de la renta. La cruzada compara la cantidad de un bien con el precio de otro.
**Calcula.** A: 15/10 = 1,5, mayor que 1: normal de lujo. B: 3/10 = 0,3, entre 0 y 1: normal de primera necesidad. C: −4/10 = −0,4, negativa: inferior.
**Relación.** Si sube el precio de A y se consume más C, la elasticidad cruzada es positiva: son sustitutivos. Encaja con lo anterior: con menos renta se elige C, y con más renta, A.
**Concluye.** Podrían ser viajes en avión (A), pan (B) y viajes en autobús (C).
* A es normal de lujo, con elasticidad 1,5 :: lujo&#1.5
* B es normal de primera necesidad, con elasticidad 0,3 :: necesidad&#0.3
* C es inferior, con elasticidad −0,4 :: inferior&0\.4
* A y C son sustitutivos porque la elasticidad cruzada es positiva :: sustitutiv
% Divide el cambio de la cantidad entre el de la renta y mira el signo.

? 11 8,13 d
El Gobierno pone un impuesto de una cantidad fija por cada litro de refresco y lo ingresan las empresas. ¿Quién lo paga de verdad? ¿Qué cambia si la demanda es muy inelástica? Razónalo con un gráfico.
= **Define.** Un impuesto por unidad crea una diferencia entre lo que paga el comprador y lo que se queda el vendedor.
**Mueve.** Como lo ingresan las empresas, cada litro les cuesta más: la oferta sube en vertical la cuantía del impuesto. El precio que paga el comprador sube, pero menos que el impuesto, y el que recibe el vendedor baja. Se vende menos.
**Quién lo paga.** Los dos, según sus elasticidades. Lo soporta más el lado menos elástico, el que menos puede escapar. Da igual quién lo ingrese en Hacienda.
**Demanda muy inelástica.** Los compradores apenas reducen el consumo y casi todo el impuesto pasa al precio. Se recauda mucho, se pierde poca eficiencia y, si se buscaba reducir el consumo, se consigue poco.
**Un ejemplo con números.** La demanda es $P=40-Q$, la oferta es $P=4+0,5Q$ y el impuesto, 6 € por unidad. El comprador paga 4 € más que antes y el vendedor recibe 2 € menos: lo soporta más el comprador, que aquí reacciona menos.
@x-imp:40:1:4:0.5:6@
* El impuesto separa el precio del comprador y el del vendedor, o desplaza la oferta hacia arriba :: diferencia|desplaza|sube&oferta|vendedor
* La carga se reparte entre los dos según las elasticidades :: elastic&reparte|compart|los dos|ambos|parte
* Con demanda inelástica lo pagan sobre todo los compradores :: comprador|consumidor
* Señala una consecuencia: menos ventas, recaudación o poca caída del consumo :: recaud|menos|eficiencia|reduc
% Quien no puede escapar, paga.

? 11 9 d
¿Por qué se dice que, sin externalidades ni poder de mercado, el equilibrio competitivo es eficiente? Usa los excedentes y explica qué pasa si se vende menos que la cantidad de equilibrio.
= **Define.** El excedente del consumidor es lo que habría pagado menos lo que paga. El del productor, lo que cobra menos lo mínimo que habría aceptado. Juntos miden lo que gana la sociedad con los intercambios.
**Mecanismo.** Hasta la cantidad de equilibrio, la demanda va por encima de la oferta: cada unidad vale para alguien más de lo que cuesta producirla. Hacer ese intercambio aumenta el excedente. Más allá del equilibrio, costaría más de lo que vale.
**Si se vende menos.** Quedan sin hacer intercambios que convenían a las dos partes. Ese excedente no pasa a nadie: es la pérdida irrecuperable de eficiencia, el triángulo entre la demanda y la oferta.
**Concluye.** El equilibrio hace máxima la suma de excedentes. Eficiente no quiere decir justo: no dice nada sobre cómo se reparte.
@r-a-exc@
* Define los dos excedentes :: excedente&(pagado|pagar|dispuest)&(cobra|minimo|vend)
* En el equilibrio la suma de excedentes es máxima :: maxim|mayor posible
* Si se vende menos, se pierden intercambios que convenían a los dos :: intercambio|dejan de|triangulo|perdida
* Distingue eficiencia de justicia o reparto :: just|equidad|reparto|distribu
% Compara, unidad a unidad, lo que vale con lo que cuesta.

? 11 2,22 d
Clasifica estas frases en positivas o normativas y explica la diferencia: a) «Una subida del salario mínimo reduce el empleo juvenil»; b) «El Estado debería garantizar la vivienda»; c) «El paro ha bajado dos puntos». ¿Puede una frase positiva ser falsa?
= **Define.** La economía positiva describe cómo son las cosas o qué pasará, y se puede comprobar con datos. La normativa dice cómo deberían ser y depende de valores.
**Clasifica.** a) Positiva: afirma una relación que se puede contrastar. b) Normativa: usa un juicio de valor («debería»). c) Positiva: describe un dato.
**¿Puede ser falsa?** Sí. Positiva no significa verdadera, sino comprobable. La frase a) puede resultar falsa en un país o en un momento concreto.
**Concluye.** Los datos ayudan a decidir, pero no bastan: con los mismos datos, dos personas con valores distintos pueden defender políticas distintas.
* Define positiva como descripción que se puede comprobar :: comprob|contrast|describe|datos|como (es|son)
* Define normativa como juicio de valor :: valor|deberia|debe ser
* Clasifica bien las tres: a y c positivas, b normativa :: a\)?[^.]{0,40}positiv&b\)?[^.]{0,40}normativ
* Explica que una frase positiva puede ser falsa :: puede ser fals|falsa|no significa (que sea )?(verdad|ciert)
% Busca la palabra que expresa un deseo.
`);
MIABI.push(String.raw`
? 12 2,4 d
Explica qué es una curva de indiferencia y demuestra por qué dos curvas de la misma persona no se pueden cortar.
= **Define.** Una curva de indiferencia reúne las cestas que dan a una persona la misma utilidad. Es decreciente y convexa, y las más alejadas del origen representan más utilidad.
**Demuestra.** Supón que dos curvas se cortan en la cesta A. Toma B en la primera curva y C en la segunda, de forma que B tenga más de los dos bienes que C. A y B dan igual, porque están en la primera curva. A y C dan igual, porque están en la segunda. Entonces B y C también tendrían que dar igual.
**Contradicción.** Pero B tiene más de los dos bienes y es preferida a C. No puede dar igual y ser mejor a la vez.
**Concluye.** Las curvas no se cortan: por cada cesta pasa una sola.
@r-b-cruce@
* Define la curva como cestas con la misma utilidad :: misma utilidad|igual (de )?(utilidad|satisf)|indiferent
* Plantea tres cestas, con una en el cruce :: (cruce|corte|cortan)&(b|c)
* Usa la transitividad: si A = B y A = C, entonces B = C :: entonces|por tanto|transitiv|tendria
* Señala la contradicción con «más es mejor» :: contradic|mas (de|es)|prefer
% Pon nombre a tres cestas: la del cruce y una en cada curva.

? 12 5 d
«Con esta cesta, Nora tiene una utilidad de 100 y Iker de 50. Por tanto, Nora está el doble de satisfecha». Comenta la frase usando la diferencia entre utilidad cardinal y ordinal.
= **Define.** La utilidad cardinal supone que la satisfacción se puede medir, como el peso. La ordinal solo ordena las cestas: dice cuál se prefiere, no cuánto más.
**Aplica.** La microeconomía actual usa la ordinal. El número 100 no mide nada por sí solo: solo sirve para compararlo con otras cestas de Nora. Si se multiplica su función por 10 pasaría a 1.000 y sus decisiones serían las mismas.
**Entre personas.** No se pueden comparar utilidades de dos personas, porque no hay una unidad común.
**Concluye.** La frase es incorrecta. Solo se puede decir, por ejemplo, que Nora prefiere una cesta de 100 a otra de 80.
* Define cardinal como medible :: cardinal&(med|cantidad|numer)
* Define ordinal como orden :: ordinal&orden
* No se comparan utilidades entre personas :: (no se puede|no es posible|no cabe|sin sentido)|entre personas|unidad comun
* Concluye que la frase es incorrecta, con un ejemplo o la idea de transformar la función :: incorrect|fals|error|no (es|tiene)
% ¿Qué pasaría si multiplicas la función de Nora por diez?

? 12 6,12 d
Explica por qué, en la cesta óptima con gustos normales, la relación marginal de sustitución es igual al cociente de precios. ¿Qué haría el consumidor si fuera mayor?
= **Define.** La relación marginal de sustitución es lo que la persona está dispuesta a ceder de y por una unidad más de x sin cambiar de utilidad. El cociente de precios es lo que el mercado le obliga a ceder.
**Si es mayor.** Imagina que cedería 3 de y por una de x y que el mercado solo le pide 2. Le conviene comprar más x y menos y: gana utilidad gastando lo mismo.
**Hasta cuándo.** Al tener más x y menos y, valora menos cada x adicional: la relación baja. Deja de cambiar cuando las dos cifras coinciden.
**Concluye.** En el óptimo, la recta de balance es tangente a la curva de indiferencia más alta que se puede pagar. También se dice que el último euro da la misma utilidad en los dos bienes.
@r-b-opt@
* Define la relación marginal de sustitución como lo que está dispuesto a ceder :: dispuest|ceder|renunci|cambi
* Interpreta el cociente de precios como lo que pide el mercado :: precio&mercado|cociente|px
* Si es mayor, compra más x y menos y :: mas (de )?x|mas (unidades )?(de|del)
* Al hacerlo la relación baja hasta igualarse, o usa la tangencia :: tangen|igual|disminuye|baja
% Compara lo que cederías con lo que te piden.

? 12 17,18 d
Baja el precio del transporte público. Explica, para una persona que lo considera un bien normal, los efectos sustitución y renta y dibújalos con el criterio de Hicks.
= **Define.** El efecto sustitución es la parte del cambio que se debe a que el bien es más barato en comparación con los demás. El efecto renta, la que se debe a que aumenta el poder de compra.
**Sustitución.** El transporte público es ahora más barato respecto al coche: hace más viajes en él aunque su utilidad no cambie. En el gráfico va de C (inicial) a S, sobre la misma curva de indiferencia, con una recta auxiliar paralela a la nueva.
**Renta.** Con el mismo dinero puede comprar más cosas. Como el bien es normal, hace todavía más viajes. En el gráfico va de S a E, con una curva de indiferencia más alta.
**Concluye.** Los dos efectos van en el mismo sentido y el total, de C a E, es un aumento. Por eso la demanda de un bien normal siempre es decreciente.
@r-b-hicks@
* Efecto sustitución: el bien es más barato respecto a los demás :: sustituc&(barat|respecto|comparac|relativ)
* Efecto renta: aumenta el poder de compra :: renta&(poder|real|mas rico|adquisitiv)
* La recta auxiliar es paralela a la nueva y toca la curva inicial :: paralela|auxiliar
* Como es normal, los dos van en el mismo sentido y el consumo sube :: normal&(mismo sentido|suma|aument|mas)
% Precio relativo primero, poder de compra después.

? 12 19 d
¿Puede una curva de demanda ser creciente? Explica las condiciones con los efectos sustitución y renta y distingue el bien inferior del bien Giffen.
= **Define.** Un bien inferior se compra menos cuando sube la renta. Un bien Giffen se compra más cuando sube su propio precio.
**Mecanismo.** Si sube el precio, el efecto sustitución siempre reduce el consumo. El efecto renta empobrece al comprador: si el bien es normal, también lo reduce; si es inferior, lo aumenta.
**Inferior corriente.** El efecto renta es más pequeño que el efecto sustitución. Al subir el precio, el consumo baja: la demanda es decreciente, como casi todas.
**Giffen.** El efecto renta supera al efecto sustitución: el consumo sube y la demanda es creciente. Hace falta que el bien sea inferior y pese mucho en el gasto, como un alimento básico en una familia muy pobre.
**Concluye.** Sí puede, pero es un caso muy raro. Todo Giffen es inferior; casi ningún inferior es Giffen. Un artículo de lujo que se compra por prestigio no es un bien Giffen.
@r-b-inf@
* Dice que sí puede, en el caso Giffen :: giffen
* El efecto sustitución siempre va en contra del precio :: sustituc&(siempre|contra|contrario|opuest|reduc)
* En el bien inferior el efecto renta va en sentido contrario :: inferior&renta
* En el Giffen el efecto renta supera al efecto sustitución :: (supera|mayor|mas fuerte|gana|domina)
* Distingue: todo Giffen es inferior, pero no al revés :: todo|no todo|no al reves|casi ning|raro
% Tiene que ganar el efecto que va en sentido contrario.

? 12 20,21 d
Una plataforma vende móviles reacondicionados y los compradores temen que muchos fallen. Explica qué problema de información hay, qué puede ocurrir en el mercado y propón dos soluciones. ¿Qué problema nuevo podría crear una garantía muy amplia?
= **Define.** Hay información asimétrica: quien vende sabe cómo está el móvil y quien compra no.
**Qué ocurre.** El comprador solo paga un precio medio. A quien tiene un móvil bueno no le compensa y se retira. La calidad media baja, el precio que se ofrece también, y al final quedan sobre todo los malos: es la selección adversa, el modelo de los limones de Akerlof.
**Soluciones.** Una garantía o un periodo de devolución, que son caros para quien vende móviles malos y por eso sirven como señal. Y una revisión con certificado independiente. También ayudan las valoraciones de otros compradores.
**Problema nuevo.** Si la garantía cubre todo, el dueño puede cuidar menos el móvil: es el riesgo moral, que aparece después del contrato. Se reduce con una franquicia o excluyendo los golpes.
* Identifica la información asimétrica :: asimetric|sabe mas|no sabe|informacion
* Explica la selección adversa: los malos echan a los buenos :: seleccion adversa|limon&(retir|echan|desplaz|quedan)
* Propone dos soluciones razonables :: garantia|revision|certific|valoracion|devoluc|marca
* Explica el riesgo moral de una garantía amplia :: riesgo moral|cuida menos|menos cuidado|descuid
% ¿Qué pasa antes del trato y qué puede pasar después?

? 12 10 d
Un ayuntamiento quiere que la gente use más la bicicleta compartida y duda entre dos medidas que cuestan lo mismo: rebajar el precio del viaje o dar un cheque de libre uso. Explica con la recta de balance qué cambia con cada una y cuál aumentará más los viajes.
= **Define.** La recta de balance reúne las cestas que agotan la renta. Su pendiente es el cociente de precios.
**Rebaja.** Cambia el precio de un solo bien: la recta gira hacia fuera sobre el corte del otro. La pendiente cambia y el viaje es más barato en comparación con lo demás. Hay efecto sustitución y efecto renta.
**Cheque.** Equivale a más renta: la recta se desplaza en paralelo. La pendiente no cambia. Solo hay efecto renta.
**Concluye.** Si el objetivo es que haya más viajes, la rebaja es más eficaz, porque añade el efecto sustitución. El cheque deja más libertad: la persona estará al menos igual de bien con él, a igual coste, pero gastará una parte en otras cosas.
@r-b-desp@
* La rebaja gira la recta y cambia la pendiente :: gira|rota|pendiente
* El cheque desplaza la recta en paralelo :: paralel
* La rebaja tiene efecto sustitución y el cheque solo efecto renta :: sustituc|relativ|mas barat
* Concluye que la rebaja aumenta más los viajes :: rebaja|descuento|precio
% Una medida cambia la pendiente y la otra no.

? 12 3,15 d
Explica, con un ejemplo propio de cada uno, la diferencia entre sustitutivos perfectos y complementarios perfectos. ¿Por qué en ninguno de los dos casos sirve la condición de tangencia para hallar la cesta óptima?
= **Sustitutivos perfectos.** A la persona le da igual uno que otro en una proporción fija: dos marcas de sal. Función U = ax + by, curvas rectas y relación marginal constante.
**Complementarios perfectos.** Solo sirven juntos y en una proporción fija: el zapato izquierdo y el derecho. Función U = min(x/a, y/b) y curvas en forma de L.
**Por qué no sirve la tangencia.** En los sustitutivos, la relación marginal es siempre la misma y casi nunca coincide con el cociente de precios. La persona compra solo el que le da más utilidad por euro: el óptimo está en un extremo. Si coinciden, sirve cualquier cesta de la recta.
En los complementarios, en el vértice de la L no existe pendiente. El óptimo está en el vértice: se cumple la proporción y se gasta toda la renta.
@r-b-esp@
* Sustitutivos: da igual uno que otro, curvas rectas, con ejemplo :: sustitutiv&rect
* Complementarios: se usan juntos en proporción fija, curvas en L, con ejemplo :: complementari&(juntos|proporcion|forma de l|angulo|vertice)
* En los sustitutivos se compra solo el que da más por euro :: solo|todo|extremo|esquina|un unico
* En los complementarios el óptimo está en el vértice :: vertice|esquina|proporcion
% Dibuja las dos formas y busca dónde tocan a la recta.

? 12 8,11 d
Un gobierno quiere saber cuánto vale para la población un bosque que no tiene precio de entrada. Explica dos métodos para medirlo, uno de preferencias reveladas y otro de declaradas, y un inconveniente de cada uno.
= **Preferencias reveladas.** Se fijan en lo que la gente hace. El método de los gastos de viaje suma lo que cuesta ir (transporte, tiempo). El de los precios hedónicos mira cuánto más caras son las casas cercanas. Inconveniente: solo recoge a quienes usan el bosque o viven cerca, no a quienes lo valoran sin visitarlo.
**Preferencias declaradas.** Se pregunta a la gente cuánto pagaría por conservarlo (disposición a pagar) o cuánto pediría para aceptar que se pierda (disposición a ser compensado). Inconveniente: se responde sobre una situación imaginaria y nadie paga de verdad, así que la respuesta puede estar exagerada.
**Concluye.** Las encuestas permiten medir también el valor de existencia. Conviene usar los dos métodos y comparar.
* Explica un método de preferencias reveladas :: revelad|gasto(s)? de viaje|hedonic|casas|viviendas
* Explica un método de preferencias declaradas :: declarad|encuesta|pregunt|disposicion
* Da un inconveniente del primero :: solo (recoge|mide|cuenta|tiene)|no (recoge|mide|cuenta|incluye)
* Da un inconveniente del segundo :: imaginari|hipotetic|exager|no paga|mentir|sesg
% Uno mira lo que haces y otro lo que dices.
`);
MIABI.push(String.raw`
? 13 1 d
Una persona dice: «Mi tienda gana 28.000 € al año, así que es un buen negocio». Antes cobraba 24.000 € como empleada y ha metido 100.000 € que tenía invertidos al 5 %. Explica si tiene razón con los conceptos de beneficio contable y económico.
= **Define.** El beneficio contable es ingresos menos los costes que se pagan. El económico resta también los costes de oportunidad.
**Calcula.** Coste de oportunidad: 24.000 € de sueldo y 5 % de 100.000 = 5.000 € de rendimiento. Total, 29.000 €.
Beneficio económico = 28.000 − 29.000 = −1.000 €.
**Concluye.** En términos económicos no es un buen negocio: gana 1.000 € menos que con su mejor alternativa. Puede tener otras razones para seguir, como ser su propia jefa o esperar que el negocio crezca, y eso también tiene valor para esa persona.
* Distingue los dos beneficios: el económico resta los costes de oportunidad :: oportunidad|alternativ
* Calcula el coste de oportunidad: 24.000 + 5.000 = 29.000 € :: #29000|#24000&#5000
* Obtiene un beneficio económico de −1.000 € :: #1000
* Concluye que gana menos que en su mejor alternativa, y puede matizar :: alternativ|menos que|no es (un )?buen|perd
% ¿A qué renuncia por tener la tienda?

? 13 7 d
Una empresa ha gastado 5 millones en desarrollar una aplicación. Faltan 2 millones para acabarla y se espera ingresar 3 con ella. Un directivo propone abandonarla porque «se van a gastar 7 para ingresar 3». ¿Qué le responderías?
= **Define.** Un coste hundido es el que ya se ha hecho y no se puede recuperar. No debe influir en la decisión, porque es igual se haga lo que se haga.
**Aplica.** Los 5 millones están gastados en los dos casos. Lo que se decide ahora es gastar 2 para ingresar 3: se gana 1.
**Compara.** Si se termina, la pérdida total es de 4 millones (3 − 7). Si se abandona, de 5.
**Concluye.** Conviene terminarla, aunque el proyecto en conjunto haya sido un error. La lógica funciona también al revés: si solo se esperara ingresar 1,5 millones, habría que parar, por mucho que se hubiera gastado ya.
* Define el coste hundido como irrecuperable :: hundid|no se (puede )?recuper|irrecuper
* Compara solo lo que falta (2) con lo que se obtiene (3) :: #2&#3
* Compara las pérdidas: 4 millones frente a 5 :: #4&#5
* Concluye que conviene terminarla :: termin|acab|seguir|continu
% ¿Qué dinero puede cambiar todavía la decisión?

? 13 5 d
Explica por qué una empresa obtiene el máximo beneficio cuando el ingreso marginal es igual al coste marginal. ¿Es lo mismo que maximizar los ingresos?
= **Define.** El ingreso marginal es lo que aumenta el ingreso al vender una unidad más. El coste marginal, lo que aumenta el coste.
**Mecanismo.** Si el ingreso marginal es mayor, esa unidad añade beneficio y conviene producirla. Si es menor, lo reduce y conviene no producirla. Por tanto, solo se deja de cambiar cuando son iguales.
**Ingresos máximos.** Se alcanzan cuando el ingreso marginal es cero. Si producir cuesta algo, el coste marginal es positivo y el máximo beneficio se alcanza antes, con menos cantidad.
**Concluye.** No es lo mismo. Vender más puede aumentar el ingreso y reducir el beneficio. Por ejemplo, si la unidad siguiente aporta 5 € y cuesta 8, el ingreso sube y el beneficio baja 3.
@r-c-img@
* Define ingreso marginal y coste marginal :: ingreso marginal&coste marginal
* Si IMg > CMg conviene producir más, y si es menor, menos :: mayor|mas que&(producir|aumentar|unidad)
* El ingreso máximo está donde IMg = 0 :: (cero|= ?0|#0)
* Concluye que son cantidades distintas, con menos cantidad para el beneficio :: no es lo mismo|distint|antes|menos cantidad|menor cantidad
% Piensa en la unidad siguiente, no en todas.

? 13 8,9 d
Distingue eficiencia técnica y eficiencia económica. ¿Puede un método ser eficiente en un país y no en otro? Pon un ejemplo.
= **Define.** Un método es técnicamente eficiente si no hay otro que consiga lo mismo con menos de algún factor y sin más de los demás. Es económicamente eficiente si es el más barato para esa cantidad, con los precios de los factores.
**Relación.** El económicamente eficiente siempre está entre los técnicamente eficientes: quien desperdicia factores paga de más. Al revés no se cumple.
**Entre países.** La eficiencia técnica es la misma, porque no depende de los precios. La económica puede cambiar: en un país con salarios altos conviene un método con más máquinas; en otro con salarios bajos, uno con más trabajo.
**Ejemplo.** Recoger aceituna con vibradores mecánicos o a mano. Los dos métodos son técnicamente eficientes; decide el coste del trabajo frente al de las máquinas.
@r-c-met@
* Define la eficiencia técnica: no hay otro método con menos factores :: tecnic&(menos|desperdici|sin gastar mas)
* Define la eficiencia económica: el más barato con los precios de los factores :: economic&(barat|menor coste|precio)
* La económica depende de los precios y puede cambiar entre países :: precio|salari
* Da un ejemplo con más capital o más trabajo :: maquin|a mano|trabajo|capital
% Una se ve sin precios; la otra, no.

? 13 13,15 d
Distingue los rendimientos decrecientes de las deseconomías de escala. ¿Por qué no son lo mismo si en los dos casos sube el coste?
= **Rendimientos decrecientes.** Son de corto plazo: hay al menos un factor fijo. Al añadir más unidades de otro, cada una aporta menos. Ejemplo: más camareros en una barra pequeña. Suben el coste marginal.
**Deseconomías de escala.** Son de largo plazo: todos los factores cambian. Si la empresa crece mucho, producir más encarece cada unidad, casi siempre por problemas de dirección y coordinación. Sube el coste medio a largo plazo.
**Diferencia.** En el primer caso el problema es la desproporción entre factores. En el segundo, el tamaño de toda la organización.
**Concluye.** Una empresa puede tener rendimientos decrecientes en cada local y economías de escala al abrir locales nuevos.
* Rendimientos decrecientes: corto plazo, con un factor fijo :: corto plazo|factor fijo|fijo
* Cada unidad añadida aporta menos y sube el coste marginal :: aporta menos|anade menos|menos producc|coste marginal
* Deseconomías: largo plazo, cambian todos los factores :: largo plazo|todos los factores
* Sube el coste medio por problemas de gestión :: gestion|direcc|coordin|burocra|organiz
% Pregúntate si hay algo que no se puede cambiar.

? 13 17,14 d
«Una empresa que pierde dinero debe cerrar». Di si es verdad a corto y a largo plazo, y qué precio mínimo necesita en cada caso.
= **Corto plazo: no siempre.** Los costes fijos se pagan aunque cierre. Si el precio cubre el coste variable medio, producir deja algo para pagar parte de los fijos y pierde menos que cerrando. El precio mínimo es el mínimo del coste variable medio.
**Ejemplo.** Costes fijos de 1.000 €, ingresos de 3.000 y costes variables de 2.600. Abierta pierde 600; cerrada, 1.000.
**Largo plazo: sí.** Todos los costes se pueden evitar saliendo del mercado. Si el precio no cubre el coste medio, gana más en otra actividad. El precio mínimo es el mínimo del coste medio a largo plazo.
**Concluye.** La frase es falsa a corto plazo y verdadera a largo. Y un beneficio económico cero no obliga a cerrar.
@r-c-dec@
* A corto plazo puede convenir seguir porque los costes fijos se pagan igual :: fijo
* La condición a corto plazo es cubrir el coste variable medio :: variable
* A largo plazo sale si el precio no cubre el coste medio :: largo plazo&(coste medio|coste total medio|todos los costes)
* Da un ejemplo con números o compara las dos pérdidas :: \d|pierde menos
% ¿Qué costes desaparecen al cerrar?

? 13 12,16 d
Explica por qué la curva de coste marginal corta a la de coste medio en su punto mínimo. Dibuja las cuatro curvas de costes a corto plazo.
= **Define.** El coste medio es el coste por unidad. El marginal, lo que cuesta una unidad más.
**Mecanismo.** Funciona como las notas: si el próximo examen está por debajo de tu media, la media baja; si está por encima, sube. Cuando el marginal es menor que el medio, el medio baja. Cuando es mayor, sube. El cambio de bajar a subir, el mínimo, tiene que estar donde son iguales.
**Corto plazo.** Pasa lo mismo con el coste variable medio y con el total medio: el marginal los corta en sus mínimos. El del total medio está más a la derecha, porque el coste fijo medio sigue bajando. El fijo medio no tiene mínimo.
@r-c-corto@
* Define los dos costes :: (por unidad|coste medio)&(una unidad mas|marginal)
* Si el marginal está por debajo, el medio baja :: (debajo|menor)&baja
* Si está por encima, el medio sube, y el cruce es el mínimo :: (encima|mayor)&sube|minimo
* Coloca las cuatro curvas: el mínimo del total medio más a la derecha, el fijo medio siempre baja :: fijo medio|derecha
% Piensa en tu nota media y en el próximo examen.

? 13 3 d
Una comarca duda entre conservar una marisma o construir un puerto. ¿Por qué no basta con comparar los beneficios contables? Explica qué son los precios sombra y qué partes tiene el valor económico total.
= **Por qué no basta.** El beneficio contable solo recoge lo que se compra y se vende. La marisma da servicios sin precio: frena temporales, depura agua, cría peces y da paisaje.
**Precios sombra.** Son valores que se asignan a bienes sin precio, o con un precio que no refleja su verdadero coste para la sociedad. Permiten incluirlos en un análisis coste-beneficio.
**Valor económico total.** Valor de uso directo (pesca, visitas), de uso indirecto (protección de la costa) y de no uso: existencia (saber que está ahí) y legado (dejarla a otras generaciones).
**Concluye.** Con esos valores, el proyecto más rentable para una empresa puede no ser el mejor para la sociedad. El método tiene límites: poner precio a la naturaleza es discutible y las cifras dependen de cómo se calculen.
* Los beneficios contables no recogen los servicios sin precio :: sin precio|no (tienen|tiene) precio|no recoge|mercado
* Define los precios sombra :: sombra&(valor|asign|coste|social)
* Nombra las partes del valor económico total :: directo&indirecto&(existencia|legado|no uso)
* Aplica al caso o señala un límite del método :: marisma|puerto|limit|discutib|dificil
% ¿Qué perdería la comarca que no sale en ninguna factura?

? 13 18,19 d
Una ministra afirma: «Si todos los aparatos son más eficientes, el consumo de energía bajará». Discútelo con el efecto rebote y la paradoja de Jevons.
= **Define.** El efecto rebote es la parte del ahorro que se pierde porque, al costar menos usar algo, se usa más.
**Tres vías.** Directo: con un coche que gasta poco, se hacen más kilómetros. Indirecto: el dinero ahorrado se gasta en otra cosa que también consume energía. Agregado: la economía crece gracias a la energía más barata y consume más.
**Jevons.** Si el rebote supera todo el ahorro, el consumo total aumenta. Jevons lo observó en el siglo XIX con el carbón y las máquinas de vapor.
**Concluye.** La eficiencia ayuda, pero no asegura que se consuma menos. Hacen falta otras medidas, como límites o impuestos al consumo. Es lo que defiende la economía ecológica: importa la escala total, no solo la eficiencia.
* Define el efecto rebote :: rebote&(mas|ahorro|barat)
* Distingue al menos dos tipos con ejemplo :: (directo|indirecto|agregado)
* Explica la paradoja de Jevons: el consumo total aumenta :: jevons&(aument|sube|mas)
* Concluye que hacen falta otras medidas además de la eficiencia :: limit|impuest|escala|no basta|no asegura|otras medidas
% ¿Qué haces con lo que te ahorras?

? 13 0,21 d
Dos amigas quieren montar una empresa y dudan entre una sociedad de personas y una sociedad anónima. Compara responsabilidad, gestión y financiación. ¿Qué diferencia hay entre emitir acciones y pedir un préstamo?
= **Sociedad de personas.** Es fácil de crear y la dirigen ellas, pero responden de las deudas con su patrimonio y dependen de su propio dinero y del crédito.
**Sociedad anónima.** Es una persona legal distinta: los accionistas arriesgan lo que han puesto. Puede reunir mucho capital emitiendo acciones. A cambio, es más costosa de crear y la dirección puede separarse de la propiedad.
**Acciones o préstamo.** Quien compra acciones es dueño de una parte: cobra si hay beneficios y puede perderlo todo. Quien presta cobra intereses y recupera el dinero aunque no haya beneficios, y no decide.
**Concluye.** Para un negocio pequeño y de poco riesgo puede bastar la primera. Si hace falta mucho dinero o el riesgo es alto, compensa la segunda.
* Compara la responsabilidad: con su patrimonio o limitada a lo aportado :: responsab|patrimoni|respond
* Compara la financiación o la gestión :: capital|financ|gestion|direc
* Distingue ser dueño (acciones) de ser acreedor (préstamo) :: dueñ|propiet|acreedor|interes
* Da una recomendación razonada :: recomend|conviene|compensa|basta|elegir
% Pregúntate quién paga si todo sale mal.
`);
MIABI.push(String.raw`
? 14 6,8 d
Explica por qué un monopolio produce menos y cobra más que un mercado competitivo con los mismos costes, y qué consecuencias tiene para el bienestar. Dibuja el gráfico.
= **Competencia.** Cada empresa toma el precio como dado y produce hasta que P = CMg.
**Monopolio.** Para vender más tiene que bajar el precio de todas las unidades: su ingreso marginal es menor que el precio. Produce hasta que IMg = CMg, una cantidad menor, y cobra lo que marca la demanda, un precio mayor que el coste marginal.
**Bienestar.** El excedente del consumidor baja. Una parte pasa a la empresa como beneficio: es un traspaso. Otra desaparece: es la pérdida irrecuperable de eficiencia, los intercambios en los que el comprador pagaría más que el coste y que no se hacen.
**Concluye.** El monopolio es ineficiente porque P > CMg. Puede haber motivos para tolerarlo, como una patente que anima a innovar o un monopolio natural con grandes economías de escala.
@r-d-dwl@
* En competencia P = CMg :: competencia&(precio|p) ?(=|igual)|p ?= ?cmg
* El monopolio iguala IMg y CMg, y el precio sale de la demanda :: img|ingreso marginal
* Produce menos y cobra más :: menor|menos&(mas|mayor|encarec|sube)
* Baja el excedente del consumidor: una parte pasa a la empresa :: excedente|traspas|transfer|pasa a
* Aparece la pérdida irrecuperable de eficiencia :: perdida|eficiencia|pie
% Empieza por la regla de cada mercado.

? 14 11 d
Dos cadenas de supermercados acuerdan no bajar los precios. Explica con el dilema del prisionero por qué el acuerdo es inestable y qué lo haría más duradero.
= **Define.** El dilema del prisionero describe una situación en la que cada uno, buscando lo mejor para sí, llega a un resultado peor para los dos que cooperar.
**Aplica.** Si las dos cumplen, ganan mucho. Pero, si la otra cumple, a cada una le conviene bajar un poco el precio y quitarle clientes. Y, si la otra no cumple, también le conviene bajarlo para no quedarse sola con precios altos. Bajar el precio es la estrategia dominante.
**Resultado.** Las dos lo bajan y ganan menos que con el acuerdo. Es un equilibrio de Nash: ninguna mejora cambiando sola.
**Más duradero.** Que la relación se repita, que sea fácil ver si la otra incumple y que haya un castigo creíble. Con pocas empresas es más sencillo. Estos acuerdos están prohibidos, y quien los denuncia puede librarse de la multa, lo que los hace aún más inestables.
@r-d-oli@
* Cada una gana más incumpliendo, haga lo que haga la otra :: incumpl|bajar|dominante|romper|traicion
* El resultado es peor para las dos que cooperar :: peor|menos que|ambas|las dos
* Nombra el equilibrio de Nash o explica que ninguna mejora sola :: nash|ninguna (mejora|gana|quiere)
* Señala qué lo haría durar: repetición, vigilancia o castigo :: repet|castig|represal|vigil|control|largo plazo
% Pregúntate qué le conviene a una si la otra cumple, y si no cumple.

? 14 10 d
Compara los modelos de Cournot y Bertrand con dos empresas iguales que venden el mismo producto. ¿Por qué el resultado es tan distinto? ¿Qué pasaría si el producto fuera diferenciado?
= **Cournot.** Cada empresa elige la cantidad suponiendo fija la de la otra. El precio queda entre el de monopolio y el de competencia y las dos ganan.
**Bertrand.** Cada empresa elige el precio. Con un producto idéntico, quien cobra un céntimo menos se lleva a todos los clientes. Se rebajan hasta que P = CMg y el beneficio es cero, con solo dos empresas.
**Por qué cambia.** Bajar el precio da mucho más si te llevas todo el mercado. En Cournot, la otra empresa ya ha decidido cuánto va a vender, así que no se le pueden quitar todos los clientes con una rebaja.
**Con diferenciación.** Si el producto es distinto, una rebaja no se lleva a todos los clientes. La guerra de precios se suaviza y los precios quedan por encima del coste marginal.
**Concluye.** El número de empresas no basta para saber cómo será la competencia: importa en qué compiten.
* Cournot: eligen cantidades y el precio es intermedio :: cournot&cantidad
* Bertrand: eligen precios y el precio llega al coste marginal :: bertrand&(coste marginal|cmg|competencia)
* Explica por qué: quien rebaja se lleva todos los clientes :: todos los clientes|toda la demanda|todo el mercado|rebaj
* Con diferenciación los precios quedan por encima del coste marginal :: diferenci&(encima|mayor|suaviz|mas alto|no todos)
% ¿Qué eliges tú y qué supones de la otra?

? 14 9 d
Una compañía de trenes cobra 30 € a menores de 26 años y 55 € a los demás por el mismo asiento. Explica qué tipo de discriminación es, qué condiciones exige y quién paga más y por qué.
= **Define.** Discriminar precios es cobrar precios distintos por el mismo producto sin que la diferencia venga de los costes. Aquí es de tercer grado: se separa a los clientes en grupos por una característica observable, la edad.
**Condiciones.** Tener poder de mercado, poder identificar a cada grupo e impedir la reventa. Por eso los billetes son nominativos y se pide un documento.
**Quién paga más.** La empresa iguala el ingreso marginal de cada grupo al coste marginal. Paga más el grupo con la demanda menos elástica: quienes viajan por trabajo tienen pocas alternativas. Los jóvenes son más sensibles al precio.
**Concluye.** La compañía gana más que con un precio único. Algunos jóvenes viajan gracias al descuento; los demás pierden excedente.
@r-d-dis3@
* Identifica el tercer grado: por grupos :: tercer
* Exige poder de mercado, separar grupos e impedir la reventa :: revent|poder de mercado|identific|separar
* Paga más el grupo menos elástico, porque tiene menos alternativas :: elastic|sensib|alternativ
* Señala un efecto: más beneficio o más gente que viaja :: benefici|gana|viajan|excedente
% ¿Se separa por cantidad, por persona o por grupo?

? 14 12,13 d
En una industria competitiva las empresas están ganando beneficios extraordinarios. Explica paso a paso qué ocurre hasta el equilibrio a largo plazo. ¿Por qué siguen produciendo si acaban con beneficio cero?
= **Señal.** Los beneficios extraordinarios atraen a otras empresas, porque la entrada es libre y la tecnología está al alcance de todas.
**Ajuste.** Con más empresas, la oferta de la industria se desplaza a la derecha. El precio baja y los beneficios se reducen. Entran empresas mientras el precio esté por encima del coste medio.
**Largo plazo.** El precio llega al mínimo del coste medio. Cada empresa cumple P = CMg = CMe y su beneficio económico es cero. Si hubiera pérdidas, saldrían empresas y el precio subiría.
**Por qué siguen.** El beneficio cero es el económico: ya incluye el sueldo de quien dirige y el rendimiento del capital. Ganan lo mismo que en su mejor alternativa.
**Concluye.** Es eficiente: se produce al menor coste medio posible y el precio es igual al coste marginal.
@r-d-lp@
* Los beneficios atraen empresas porque hay libre entrada :: entra&(benefici|libre)
* La oferta se desplaza a la derecha y el precio baja :: oferta&(derecha|aument)&baj
* A largo plazo el precio es el mínimo del coste medio :: minimo&(coste medio|cme|costes medios)
* El beneficio cero es económico: incluye los costes de oportunidad :: oportunidad|alternativ|economico
% ¿Quién llega cuando se gana mucho?

? 14 15 d
¿Por qué las cafeterías de una ciudad cobran más que su coste marginal y, aun así, a largo plazo no obtienen beneficios extraordinarios? Explica qué es el exceso de capacidad.
= **Define.** Es competencia monopolística: muchas empresas, producto diferenciado y entrada libre.
**Por qué P > CMg.** Cada cafetería tiene algo propio (sitio, ambiente) y clientes que no se van por una pequeña subida. Su demanda es decreciente, iguala IMg y CMg y cobra más que el coste marginal.
**Por qué no hay beneficio.** Si gana, abren otras parecidas y se reparten los clientes: su demanda se desplaza a la izquierda hasta ser tangente al coste medio. Ahí P = CMe y el beneficio económico es cero.
**Exceso de capacidad.** La tangencia está a la izquierda del mínimo del coste medio. Podría atender a más gente con menos coste por café, pero no le conviene bajar tanto el precio.
**Concluye.** Hay cierta ineficiencia y, a cambio, más variedad.
@r-d-cm@
* Identifica la competencia monopolística con sus rasgos :: monopolistica|diferenci
* P > CMg porque su demanda es decreciente :: decrecient|cliente|poder
* La entrada libre lleva la demanda a ser tangente al coste medio :: tangen|entra|abren
* El beneficio económico es cero (P = CMe) :: cero|p ?= ?cme|coste medio
* Exceso de capacidad: produce menos que en el mínimo del coste medio :: capacidad|minimo|izquierda
% Une dos ideas: producto propio y puerta abierta.

? 14 16 d
¿Por qué los partidos o las tiendas tienden a parecerse, según el modelo de Hotelling? ¿Qué cambia si las empresas compiten también en precios?
= **Modelo.** Los clientes se reparten a lo largo de una línea, que puede ser una calle o un gusto. Cada uno compra donde el precio más el coste de desplazarse es menor.
**Precio fijo.** Si dos tiendas cobran lo mismo, cada una gana clientes acercándose a la otra: conserva los de su lado y le quita parte de los del medio. Acaban juntas en el centro. Es la mínima diferenciación. Con los partidos pasa algo parecido: buscan al votante del centro.
**Si compiten en precio.** Estar juntas las convierte en iguales y provoca una guerra de precios. Les conviene separarse para que cada una tenga clientes propios: máxima diferenciación.
**Concluye.** Hay dos fuerzas: acercarse para ganar clientes y alejarse para poder cobrar más.
@r-d-hot@
* Explica que cada cliente mira precio y distancia (o gusto) :: distancia|desplaz|lejos|gusto|cerca
* Con precio fijo acaban juntas en el centro :: centro|mitad|juntas
* Nombra la mínima diferenciación :: minima diferenci
* Si compiten en precios, se separan para evitar la guerra de precios :: separ|alej|maxima diferenci|guerra
% Mueve una tienda y mira qué clientes gana.

? 14 4,17 d
Explica qué es una barrera de entrada y distingue las inocentes de las estratégicas con dos ejemplos de cada una. ¿Puede haber una sola empresa y precios bajos?
= **Define.** Una barrera de entrada es lo que impide o dificulta que entren empresas aunque haya beneficios.
**Inocentes.** Surgen de la tecnología o del producto, no de una decisión contra rivales: economías de escala, ventaja absoluta en costes (una mina mejor) o diferenciación.
**Estratégicas.** Se crean para frenar la entrada: exceso de capacidad que hace creíble una guerra de precios, mucha publicidad, llenar el mercado de marcas o investigar sin parar para patentar.
**Una empresa y precios bajos.** Sí, si el mercado es contestable: entrar y salir no cuesta, porque no hay costes hundidos. La empresa sabe que, si sube el precio, entrará otra. La amenaza basta.
**Concluye.** Lo que más importa no es cuántas empresas hay, sino lo difícil que es entrar.
* Define la barrera como lo que dificulta la entrada :: entrada|entrar&(impid|dificult)
* Inocentes con ejemplos :: inocent&(escala|coste|diferenci)
* Estratégicas con ejemplos :: estrateg&(capacidad|publicidad|marca|patente|innov)
* Mercado contestable: sin costes hundidos, la amenaza mantiene precios bajos :: contestab|costes hundidos|amenaza
% ¿Alguien la levantó a propósito?

? 14 2,3 d
En un sector hay cuatro empresas con cuotas del 25 % y en otro una con el 70 % y tres con el 10 %. Compara su concentración con dos índices. ¿Qué diferencia hay entre concentración y poder de mercado?
= **Índice C₁ y C₄.** En los dos sectores C₄ = 1. Con C₁, 0,25 frente a 0,70. C₄ no los distingue.
**Hirschman-Herfindahl.** Primer sector: 4 · 0,25² = 0,25. Segundo: 0,49 + 3 · 0,01 = 0,52. El segundo está mucho más concentrado.
**Concentración y poder.** La concentración mide cómo se reparten las ventas. El poder de mercado mide cuánto se puede cobrar por encima del coste marginal y se calcula con el índice de Lerner, (P − CMg)/P.
**Concluye.** Suelen ir juntos, pero no siempre. Una empresa dominante puede cobrar poco si es fácil entrar, y dos empresas pueden vender al coste marginal si compiten en precio.
* Calcula bien un índice de concentración C para los dos sectores :: 0[.]70?|#70|c4|c1|c₁|c₄
* HHI del primer sector = 0,25 :: #0.25|#2500
* HHI del segundo sector = 0,52 :: #0.52|#5200
* El poder de mercado se mide con Lerner o como precio por encima del coste marginal :: lerner|(encima|sobre).{0,20}(coste marginal|cmg)
* Explica que no siempre van juntos :: no siempre|puede|aunque
% Un índice mira a las mayores y otro eleva todas al cuadrado.

? 14 14 d
Unos viñedos tienen mejor tierra que otros y todos venden la uva al mismo precio. ¿Por qué algunos obtienen beneficios extraordinarios a largo plazo aunque haya competencia perfecta? ¿Qué es la empresa marginal?
= **Situación.** Las empresas no tienen los mismos costes: la buena tierra es escasa y no se puede copiar.
**Precio.** A largo plazo el precio lo marca la última empresa que hace falta para cubrir la demanda, la que tiene costes más altos entre las que siguen. Es la empresa marginal: P es igual a su coste medio mínimo y su beneficio es cero.
**Las demás.** Cobran el mismo precio con un coste medio menor. La diferencia es un beneficio extraordinario, o renta, que se debe a su factor especial.
**Concluye.** La entrada elimina el beneficio de la empresa marginal, no el de las que tienen una ventaja que nadie puede imitar. Si alguien quisiera comprar esa tierra, tendría que pagar más por ella.
@r-d-marg@
* Los costes son distintos porque la buena tierra no se puede imitar :: coste&(distint|menor|mas baj)|escas
* El precio lo fija la empresa con costes más altos que sigue en el mercado :: marginal|costes? mas alto
* La empresa marginal tiene beneficio cero :: cero|cubre
* Las demás ganan la diferencia entre el precio y su coste medio :: diferencia|menor coste|benefici
% ¿Quién se iría primero si bajara el precio?

? 11 13,14 d
Una peluquería sube el corte de pelo de 20 a 22 €. Al mes siguiente ingresa menos que antes, sin que haya cambiado nada más. Sin hacer cálculos, ¿qué puedes decir de la elasticidad de la demanda? ¿Y si hubiera ingresado más?
= **Define.** La elasticidad precio compara dos cambios en porcentaje: cuánto cambia la cantidad que se compra cuando cambia el precio. El ingreso es el precio por la cantidad vendida.
**Mecanismo.** Al subir el precio pasan dos cosas a la vez. Por cada corte se cobra más, y eso sube el ingreso. Pero vienen menos clientes, y eso lo baja. Si el ingreso total ha bajado, ha pesado más lo segundo: la cantidad ha caído en un porcentaje **mayor** que la subida del precio.
**Concluye.** La demanda es **elástica**: su elasticidad es mayor que 1 en valor absoluto. Los clientes son sensibles al precio, quizá porque hay otras peluquerías cerca. Para ingresar más, le conviene volver a bajarlo.
**El caso contrario.** Si hubiera ingresado más, la cantidad habría caído menos que lo que subió el precio. La demanda sería **inelástica**.
* La demanda es elástica :: (^|[^n])elastica
* Porque la cantidad cae en mayor porcentaje que la subida del precio :: (porcentaje|proporcion|%)&(mayor|mas)
* Relaciona el ingreso con el precio por la cantidad :: ingres&cantidad
* Si el ingreso sube, la demanda es inelástica :: inelastica
% El ingreso es precio por cantidad. Uno sube y la otra baja: ¿cuál ha ganado?
`);
