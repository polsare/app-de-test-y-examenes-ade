// Casos largos de Introducción a la empresa: [título, historia, preguntas enlazadas]. Mismo formato que mi-abi.js.
const EMCASOS=[];
EMCASOS.push(['Aula de Mar',`Nerea e Iria son hermanas. Nerea es bióloga e Iria ha trabajado diez años en turismo. Quieren abrir **Aula de Mar**: excursiones en barco para colegios en las que los niños toman muestras de agua y las miran al microscopio.
Necesitan comprar un barco de 90.000 €. Tienen 25.000 € y un primo está dispuesto a poner otros 20.000 € si no arriesga nada más. Ninguna sabe pilotar, así que contratarían a un patrón que también dirigiría el día a día.
En la zona hay dos empresas de paseos en barco sin contenido educativo, y un acuario a 30 km.`,String.raw`
? 21 18,20,23 d
¿Qué forma jurídica les recomiendas? Descarta otras dos con un motivo del caso.
= **Sociedad limitada.** Hay tres socios, una inversión alta y riesgo de accidentes: conviene que cada uno responda solo con lo que aporta. Además, permite que el primo sea socio sin trabajar y limita la entrada de extraños.
**Comunidad de bienes: no.** Es barata, pero los tres responderían con sus bienes personales. El primo ya ha dicho que no quiere arriesgar más.
**Sociedad anónima: no.** Pide 60.000 € de capital y juntan 45.000 €. Y es más compleja de lo que necesitan.
**Matiz.** El banco seguramente pedirá un aval personal para el préstamo. En ese caso, las hermanas arriesgarían también lo suyo, aunque la sociedad sea limitada.
* Recomienda la sociedad limitada :: limitada|\bsl\b|s\.l
* Lo justifica con la responsabilidad limitada a lo aportado :: respond|responsab
* Descarta la SA por el capital mínimo o la complejidad :: anonima|\bsa\b&(60\.?000|complej|capital)
* Descarta otra forma por la responsabilidad ilimitada :: ilimitad|bienes personales|patrimonio personal
* Usa datos del caso: primo, barco, riesgo :: primo|barco|accident
% ¿Qué ha pedido el primo?

? 21 8,9 d
Escribe la propuesta de valor, los segmentos de clientes, los recursos clave y los ingresos de su canvas. ¿Quién usa el servicio y quién lo paga?
= **Propuesta de valor:** «Una clase de ciencias que los alumnos no olvidan, en el mar y segura». No es «paseos en barco».
**Segmentos:** colegios e institutos de la provincia. En verano, campamentos y familias.
**Recursos clave:** barco, patrón, microscopios, permisos y los conocimientos de Nerea.
**Ingresos:** precio por alumno y grupo mínimo; talleres en el aula en invierno.
**Usa** el alumno; **decide** el centro, a través de su profesorado; y muchas veces **pagan** las familias. Hay que convencer a los tres: diversión, valor educativo y seguridad con buen precio.
**Punto débil.** Solo se sale con buen tiempo y en curso escolar, pero el barco se paga todo el año. Por eso importan los talleres de invierno.
* Propuesta de valor como beneficio, no como «paseos» :: aprend|clase|cienc|educa|experien
* Segmento: centros escolares y otro para el verano :: colegio|escolar|centro|instituto
* Recursos clave del caso :: barco&(patron|microscop|nerea|permis|conocim)
* Ingresos :: ingreso|precio|por alumno|cuota
* Distingue quién usa y quién paga o decide :: usa&(paga|decid|compra)
% ¿Qué problema le resuelven a una profesora de ciencias?

? 21 4 d
Si contratan al patrón como director, ¿qué problema puede aparecer? Propón un sistema de incentivos y un control.
= Es el **problema de agencia**. Las socias son el principal y el patrón, el agente. Él sabe lo que pasa cada día en el barco y ellas no: hay información asimétrica. Podría cancelar salidas por comodidad o, al revés, salir con mal tiempo para cobrar más.
**Incentivo:** una parte del sueldo según el beneficio anual y la valoración de los colegios. **No** solo por número de salidas: premiaría salir con mala mar.
**Control:** registro de salidas y motivos de cancelación, un límite de viento por escrito y una reunión mensual.
**Coste.** El control lleva tiempo; con un solo barco, basta con algo sencillo.
* Nombra el problema de agencia y sus dos partes :: agencia&(principal|agente|soci)
* Explica la información asimétrica o los intereses distintos :: informacion|interes
* Incentivo ligado a más de una cosa o a largo plazo :: incentiv|variable|prima|beneficio|valoracion
* Control concreto :: registro|control|informe|limite|reunion|norma
* Advierte del riesgo de un mal incentivo :: mal tiempo|segurid|solo por|peligr|viento
% ¿Qué haría el patrón si solo cobrara por salida?

? 22 3,4,5 d
Clasifica estos hechos (entorno, factor o fuerza, y oportunidad o amenaza): a) la Consejería anuncia ayudas para salidas científicas; b) sube el precio del combustible en todo el país; c) el acuario empieza a organizar visitas escolares con taller; d) solo hay un puerto cercano y su concesionaria sube la tarifa de amarre.
= **a)** General, **político**. Oportunidad: más colegios podrán pagar.
**b)** General, **económico**. Amenaza: aumenta el coste de cada salida.
**c)** Específico, **producto sustitutivo**: cubre la misma necesidad (una salida educativa sobre el mar) de otra manera. Amenaza. Sería aceptable llamarlo nuevo competidor si se define el sector como «salidas escolares de ciencias», pero hay que explicarlo.
**d)** Específico, **poder de negociación de los proveedores**: es el único puerto. Amenaza.
**Lectura.** Dependen de un solo puerto y de una época del año. Conviene pactar una tarifa para varios años.
* a) Político y oportunidad :: politic&oportunidad
* b) Económico y amenaza :: economic&amenaza
* c) Sustitutivo (o nuevo competidor bien explicado) :: sustitut|competidor
* d) Poder de los proveedores :: proveedor
* Separa general y específico :: general&especific
% Un sustitutivo cubre la misma necesidad con otro producto.

? 22 2,12,18 d
Los pescadores temen que las salidas molesten en los caladeros. ¿Cómo tratarías a este grupo de interés? Propón una acción ética y otra filantrópica según Carroll, y di qué estrategia ambiental seguirías.
= **Pescadores:** grupo de interés **externo**. Quieren tranquilidad para trabajar. Conviene hablar antes de empezar: acordar zonas y horarios, y contratarlos para una charla sobre su oficio. Pasan de rivales a aliados.
**Ética** (cómo trabajan): no tirar nada, limitar el número de alumnos por salida y no acercarse a zonas de cría, aunque la ley lo permita.
**Filantrópica** (algo añadido): dos salidas gratis al año para un colegio con pocos recursos.
**Estrategia activista:** un motor menos contaminante y compartir sus datos del agua con la universidad antes de que nadie se lo pida.
* Identifica a los pescadores como grupo de interés externo :: extern|grupo de interes|stakeholder
* Propone un acuerdo concreto :: acuerd|zona|horario|reun|habl|pact
* Acción ética ligada a su manera de trabajar :: etic
* Acción filantrópica añadida :: filantrop&(gratis|don|becas?|gratuit|colegio)
* Estrategia ambiental justificada :: activista|defensiva
% Ética: cómo trabajo. Filantrópica: qué añado.
`],
['Bicis Nervio',`**Nervio** monta bicicletas de carga para familias y repartidores. El año pasado tuvo 40 personas y montó 5.440 bicis. Este año tiene 45 y ha montado 6.885. Cada persona trabaja 1.700 horas al año.
Cada bici se vende a 1.500 €. Tiene un coste variable de 1.050 € y la empresa paga 1.800.000 € de costes fijos al año. Vende todo lo que monta.
La fundadora, Olalla, sigue aprobando cada compra y cada turno. El equipo se queja de que las decisiones tardan días. Ahora quiere instalar una segunda línea de montaje.`,String.raw`
? 24 2 e
Calcula la productividad del trabajo de los dos años y su variación. ¿Por qué no coincide con lo que ha crecido la producción?
= La productividad del trabajo dice cuántas bicis salen de cada hora. Primero hacen falta las horas de **toda** la plantilla: personas por 1.700.
$$ "Año pasado"=[5.440/40·1.700]=[5.440/68.000]=0,08 ;; "Este año"=[6.885/45·1.700]=[6.885/76.500]=0,09
Son bicis por hora trabajada. Es más fácil verlo con cien horas: antes salían 8 bicis y ahora salen 9. La variación compara el cambio con el dato del **año pasado**:
$$ [0,09-0,08/0,08]·100=12,5 %
La producción ha crecido (6.885 − 5.440) / 5.440 = 26,56 %. Una parte se debe a que hay más personas (un 12,5 % más de horas) y otra a que cada hora rinde más.
* Productividades de 0,08 y 0,09 bicis por hora :: #0.08&#0.09
* Variación de +12,5 % :: #12.5
* La producción ha crecido un 26,56 % :: #26.56|#26.6|#26.5
* Lo explica por el aumento de personal o de horas :: hora|persona|plantilla|personal
% Divide las bicis entre las horas de todas las personas.

? 24 8 e
Calcula el umbral de rentabilidad y el beneficio de los dos años.
= Cada bici se vende a 1.500 € y gasta 1.050 € en piezas y montaje. Deja 450 € para pagar los costes fijos. El umbral son las bicis que hacen falta para pagarlos todos:
$$ Q^{*}=[1.800.000/1.500-1.050]=[1.800.000/450]=4.000 "bicis"
En euros: 4.000 · 1.500 = 6.000.000 €. Con 4.000 bicis no gana ni pierde. El beneficio es lo que dejan todas las bicis menos los costes fijos:
$$ "Año pasado"=450·5.440-1.800.000=648.000 € ;; "Este año"=450·6.885-1.800.000=1.298.250 €
Los dos años está por encima del umbral. Las ventas crecen un 26,56 % y el beneficio se duplica, porque los costes fijos ya estaban pagados.
* Umbral de 4.000 bicis :: #4000
* Beneficio del año pasado: 648.000 € :: #648000
* Beneficio de este año: 1.298.250 € :: #1298250
* Interpreta que está por encima del umbral :: encima|supera|cubre|gana
% Cada bici deja 450 € para pagar lo fijo.

? 24 8 e
Con la segunda línea, los costes fijos subirían 630.000 € y el coste variable bajaría a 1.000 €. Con las ventas de este año, ¿conviene? ¿A partir de cuántas bicis convendría?
= **Con la línea nueva.** Costes fijos: 2.430.000 €. Margen: 1.500 − 1.000 = 500 €.
$$ Q^{*}=[2.430.000/500]=4.860 "bicis" ;; B=500·6.885-2.430.000=1.012.500 €
Gana menos que ahora (1.298.250 €): con las ventas actuales **no conviene**.
**Punto de indiferencia.** Se igualan los dos beneficios:
$$ 500Q-2.430.000=450Q-1.800.000 ⟹ 50Q=630.000 ⟹ Q=12.600
Solo interesa si espera vender **más de 12.600 bicis**, casi el doble que ahora. La automatización cambia coste variable por coste fijo: necesita volumen.
* Nuevo umbral de 4.860 bicis :: #4860
* Beneficio de 1.012.500 €, menor que el actual :: #1012500
* No conviene con las ventas actuales :: no (le )?(conviene|interesa|compensa)
* Conviene a partir de 12.600 bicis :: #12600
% Iguala las dos expresiones del beneficio.

? 24 9,10,11,12 e
La instalación tiene estas tareas, en días: A, pedir la licencia (10); B, recibir la máquina (18); C, obras en la nave (12), después de A; D, instalación eléctrica (6), después de A; E, montar la máquina (5), después de B y D; F, señalizar la nave (4), después de C; G, pruebas (3), después de E y F. Calcula la duración y el camino crítico. El proveedor avisa de que la máquina llegará 5 días tarde: ¿qué pasa?
= @e-nervio@
**Cómo se hace.** Hacia delante: cada tarea empieza cuando acaba la última de las que necesita. E espera a B (día 18) y a D (día 16), así que empieza el 18. Hacia atrás, desde el día 29, se ve lo más tarde que puede acabar cada una. La holgura es lo más tarde que puede acabar, menos cuándo puede empezar, menos lo que dura. En B: 21 − 0 − 18 = 3.
| Actividad | Last de llegada | Early de salida | Días | Holgura |
| A | 10 | 0 | 10 | 0 |
| B | 21 | 0 | 18 | 3 |
| C | 22 | 10 | 12 | 0 |
| D | 21 | 10 | 6 | 5 |
| E | 26 | 18 | 5 | 3 |
| F | 26 | 22 | 4 | 0 |
| G | 29 | 26 | 3 | 0 |
Dura **29 días** y el camino crítico es **A-C-F-G**.
**Retraso de B.** Tiene 3 días de holgura y se retrasa 5: el proyecto acaba **2 días más tarde**, el día 31. Además, el camino crítico pasa a ser **B-E-G** (23 + 5 + 3 = 31).
* Duración de 29 días :: #29
* Camino crítico A-C-F-G :: a[ ,y→>–-]*c[ ,y→>–-]*f[ ,y→>–-]*g
* Holgura de B: 3 días :: #3
* El proyecto termina 2 días más tarde, el día 31 :: #2|#31
* Ve que el camino crítico cambia :: cambia|b[ ,y→>–-]*e[ ,y→>–-]*g|pasa a ser
% El montaje espera a la máquina y a la electricidad.

? 24 17 d
Los marcos llegan de tres talleres de la comarca. Las baterías, de un único fabricante de otro continente, que tarda diez semanas. ¿Trabajarías en Just in Time?
= **Marcos: sí.** Tres proveedores cercanos permiten recibir poco y a menudo. Si uno falla, hay otros dos. Se ahorra espacio en la nave.
**Baterías: no de momento.** Un solo proveedor, lejano y lento: cualquier retraso pararía el montaje. Conviene un **stock de seguridad** y buscar un segundo proveedor más cercano.
**Coste.** Las baterías son caras de guardar y envejecen, así que el stock debe cubrir el retraso probable, no más.
**Concluye.** Una solución mixta, revisada cada año.
* Marcos en JIT por tener varios proveedores cercanos :: marco&(cerca|comarca|tres|varios|just|jit)
* Baterías con stock de seguridad :: bateria&(seguridad|stock)
* Motivo: proveedor único, lejano o lento :: unico|lejan|diez semanas|10 semanas|depend
* Propone buscar otro proveedor :: segundo|otro proveedor|alternativ|diversific
* Tiene en cuenta el coste de guardar :: coste|car(a|o)|espacio|dinero
% Decide pieza a pieza.

? 23 8,11,16 d
¿Qué problema organizativo tiene Nervio? Propón una estructura y explica cómo afecta a la motivación del equipo que Olalla lo decida todo.
= **Problema.** Estructura **lineal** muy centralizada: con 45 personas, Olalla es un cuello de botella.
**Propuesta.** Estructura **funcional**: responsables de montaje, compras y ventas, que decidan solos hasta un importe fijado. Olalla se queda con la estrategia.
**Motivación.** Quien nunca decide nada no siente responsabilidad ni reconocimiento, que son factores **motivadores** para Herzberg. Aprobar cada turno transmite desconfianza, como la **teoría X** de McGregor. Delegar se acerca a la teoría Y.
**Cuidado.** Hay que explicar quién decide qué y revisar los resultados, no cada paso: delegar no es desentenderse.
* Estructura lineal o centralizada, con cuello de botella :: lineal|centraliz|cuello
* Propone estructura funcional o delegación concreta :: funcional|deleg|responsable
* Relaciona con Herzberg o McGregor :: herzberg|mcgregor|teoria (x|y)|motivador
* Explica el efecto en las personas :: confian|responsab|reconoc|autonom|desmotiv
* Mantiene un control de resultados :: control|resultado|limite|importe|revis
% ¿Qué siente quien pide permiso para todo?
`],
['Sal de Luna',`Una familia recoge sal marina a mano en unas salinas antiguas. Hasta ahora la vendía a granel a una conservera, a 0,60 € el kilo. La nieta, Alba, quiere crear una marca: **Sal de Luna**, tarros de 200 gramos con hierbas de la zona.
Cada tarro cuesta 1,60 €. En una degustación, las personas a las que les gusta cocinar dijeron que pagarían unos 4,50 €. En el supermercado hay sal en escamas de marca blanca a 1,90 €.
La salina es pequeña: no da para más de 30.000 tarros al año.`,String.raw`
? 25 2,3 d
Antes de lanzarlo, Alba solo ha preguntado en la degustación. ¿Qué problema tiene esa información? Diseña una investigación mejor con una fuente secundaria y un experimento.
= **Problema.** Quien va a una degustación ya está interesado: la muestra no representa a los compradores. Y **decir** que pagarían 4,50 € no es **pagarlo**.
**Diseño.** Problema: ¿a quién, dónde y a qué precio venderla? Hipótesis: «se compra más como regalo que para cocinar».
**Fuente secundaria:** informes de consumo de alimentos o datos de turismo de la comarca.
**Experimento:** vender el mismo tarro un mes en cuatro tiendas parecidas, dos a 3,90 € y dos a 4,90 €, y comparar las ventas.
**Análisis e informe:** ventas, perfil de comprador y margen de cada precio, con una recomendación.
* La muestra no es representativa :: represent|muestra|ya (esta|les)|solo (pregunt|a)|sesg
* Lo que se dice no es lo que se hace :: dic|decir|declar|no es (lo mismo|pagar)
* Fuente secundaria concreta :: secundari
* Experimento con comparación de precios o tiendas :: experiment&(precio|tienda)
* Sigue las fases: problema, datos, análisis e informe :: problema|hipotesis&(anali|informe|conclus)
% ¿A quién ha preguntado y a quién no?

? 25 7,8,9 d
Sitúa la nueva marca en la matriz de Ansoff. Define un segmento y un posicionamiento en una frase.
= **Ansoff.** Para la familia, el tarro con marca y hierbas es un **producto nuevo** y el consumidor final es un **mercado nuevo**: es **diversificación**, aunque cercana a lo que saben hacer, porque la materia prima es la misma. Quien considere que es «la misma sal» puede defender desarrollo de mercado, si lo explica.
**Segmento.** Personas de 35 a 60 años a las que les gusta cocinar y regalar productos con historia (criterio psicográfico), con renta media o alta (socioeconómico). Otro: turistas que buscan un recuerdo.
**Posicionamiento.** «La sal que se recoge a mano, como hace cien años». Una idea: **artesana**.
**Coherencia.** No encaja con ofertas de «tres por dos» ni con un tarro de plástico.
* Ansoff razonado: diversificación (o desarrollo de mercado justificado) :: diversific|desarrollo de(l)? mercado
* Justifica producto nuevo y mercado nuevo :: producto&mercado&(nuev)
* Segmento con criterios :: segmento|psicograf|socioeconom|edad|turist
* Posicionamiento en una idea :: posicion|artesan|a mano|autentic|natural
% ¿A quién vendía hasta ahora y a quién quiere vender?

? 25 16,17 e
Calcula el precio sumando un margen del 60 % al coste. Compáralo con un precio según el valor. ¿Penetración o descremación? ¿Cuánto cambia el margen total si vende los 30.000 tarros?
= **Según el coste.** Un 60 % de 1,60 € son 0,96 €. Precio: 1,60 + 0,96 = **2,56 €**. Margen por tarro: 0,96 €.
**Según el valor.** Se parte de lo que el cliente está dispuesto a pagar: unos **4,50 €**. Margen por tarro: 4,50 − 1,60 = 2,90 €.
$$ 0,96·30.000=28.800 € ;; 2,90·30.000=87.000 €
Con el precio según el valor ganaría **58.200 €** más, si vende lo mismo.
**Descremación.** La producción es limitada: no puede compensar un precio bajo con más cantidad. Es un producto especial y un precio cercano a la marca blanca diría «sal corriente».
**Cuidado.** Estas cifras son antes de pagar tiendas, transporte y promoción. Si vende en tiendas que se quedan una parte, recibirá menos de 4,50 €.
* Precio según el coste: 2,56 € :: #2.56
* Margen por tarro de 0,96 € y 2,90 € :: #0.96&(#2.9|#2.90)
* Margen total: 28.800 € y 87.000 € :: #28800&#87000
* Descremación, por la producción limitada o por ser especial :: descrem&(limit|especial|unic|no da|escas|calidad|exclus)
* Matiza con intermediarios, ventas menores u otros gastos :: tienda|intermediari|transporte|vender menos|gasto|suponiendo|si vende
% Si no puedes producir más, ¿de qué sirve un precio bajo?

? 25 13,18,19 d
Describe los tres niveles del producto y propón canales y tipo de cobertura.
= **Beneficio central:** convertir una comida normal en algo especial o quedar bien con un regalo. **Producto real:** sal con hierbas, tarro de cristal, etiqueta, marca. **Producto aumentado:** recetas, visita a la salina, envío para regalo.
**Canales.** Directo: tienda en la salina y web, con más margen y contacto con el cliente. Corto: tiendas gourmet, hoteles y vinotecas.
**Cobertura selectiva** o casi exclusiva: pocos puntos, elegidos por su imagen. La intensiva no encaja: no hay producción para estar en todas partes y dañaría el posicionamiento.
* Beneficio central como necesidad :: especial|regal|disfrut|quedar bien|sabor
* Producto real y aumentado bien separados :: (real|tarro|etiqueta)&(aumentad|receta|visita|envio)
* Canal directo y otro corto :: (direct|web|propia)&(tienda|hotel|gourmet|minorist|corto)
* Cobertura selectiva o exclusiva con motivo :: selectiva|exclusiva
* Descarta la intensiva o el supermercado :: intensiva|supermercado
% ¿Dónde esperaría encontrarla quien paga 4,50 €?

? 25 20,21,22,26 d
Diseña la promoción del primer año con poco dinero. Usa al menos tres herramientas y di en qué momento de la compra actúa cada una. Alba piensa escribir «sin química» en la etiqueta: ¿qué le dirías?
= **Antes de comprar.** **Relaciones públicas:** invitar a periodistas y cocineras a la recogida. Cuesta poco y tiene una historia que contar. Vídeos en redes (publicidad de bajo coste).
**Al comprar.** **Venta personal:** la dependienta la da a probar. **Promoción de ventas:** una muestra pequeña en los hoteles. Es **push**: hay que convencer antes a la tienda.
**Después.** **Marketing directo:** un correo con recetas a quien compró en la web.
**La etiqueta.** La sal **es** una sustancia química: «sin química» es falso y puede engañar. Es una práctica engañosa. Mejor algo cierto y comprobable: «recogida a mano, sin aditivos», si de verdad no los lleva.
* Tres herramientas distintas y bien nombradas :: (relaciones publicas|publicidad)&(venta personal|promocion de ventas|muestra|marketing directo)
* Las sitúa antes, durante o después :: antes&(durante|al comprar|momento|despues)
* Ajusta el plan al poco presupuesto :: barat|poco (dinero|presupuesto|coste)|bajo coste|gratis|cuesta poco
* «Sin química» es engañoso :: engan|fals|mentira|no es (cierto|verdad)|enganos
* Propone una frase cierta :: aditiv|a mano|comprobable|verdad|ciert
% Empieza por lo que cuesta poco: la historia.
`],
['El Faro, taller de lámparas',`**El Faro** fabrica lámparas para hoteles. Este año ha vendido 240.000 €. Ha gastado 84.000 € en materiales, 96.000 € en sueldos y Seguridad Social, 18.000 € en alquiler y 7.000 € en suministros. Amortiza 6.000 €. En diciembre reparó el horno por 1.000 €, que pagará en enero. Los intereses del préstamo son 2.400 €. El impuesto es del 25 %.
A 31 de diciembre tiene: máquinas por 60.000 €, un programa por 4.000 €, amortización acumulada de 18.000 € (con la de este año), existencias por 30.000 €, clientes por 34.000 € y 10.000 € en el banco. Debe 40.000 € de préstamo (8.000 € vencen el año que viene), 17.000 € a proveedores, 8.000 € a Hacienda y la reparación. El capital es de 30.000 € y las reservas, de 4.800 €, de las que 3.000 € son reserva legal.
Estudia comprar una cortadora láser.`,String.raw`
? 26 10,11 e
Prepara la cuenta de pérdidas y ganancias. ¿Por qué incluyes la reparación?
= | Concepto | € |
| Ventas | 240.000 |
| Materiales | −84.000 |
| Sueldos y Seguridad Social | −96.000 |
| Alquiler | −18.000 |
| Suministros | −7.000 |
| Reparación | −1.000 |
| Amortización | −6.000 |
| **BAII** | **28.000** |
| Intereses | −2.400 |
| **Antes de impuestos** | **25.600** |
| Impuesto, 25 % | −6.400 |
| **Resultado del ejercicio** | **19.200** |
**El orden.** Primero, las ventas menos todos los gastos de la actividad: sale el BAII, lo que gana el negocio sin contar la deuda. Después se restan los intereses y, al final, el impuesto.
La reparación se incluye por el principio de **devengo**: un gasto se apunta cuando ocurre, no cuando se paga. Se hizo este año, aunque se pague en enero.
* BAII de 28.000 € :: #28000
* Antes de impuestos: 25.600 € :: #25600
* Resultado de 19.200 € :: #19200
* Reparación por el devengo :: devengo|se hizo|ocurr
% Empieza por los gastos de la actividad y deja los intereses para después.

? 26 9 e
Construye el balance y comprueba que cuadra.
= | Activo | € | Neto y pasivo | € |
| **No corriente** | **46.000** | **Patrimonio neto** | **54.000** |
| Programa | 4.000 | Capital | 30.000 |
| Máquinas | 60.000 | Reservas | 4.800 |
| Amortización acumulada | −18.000 | Resultado | 19.200 |
| **Corriente** | **74.000** | **Pasivo no corriente** | **32.000** |
| Existencias | 30.000 | **Pasivo corriente** | **34.000** |
| Clientes | 34.000 | Préstamo corto plazo | 8.000 |
| Banco | 10.000 | Proveedores | 17.000 |
| | | Hacienda | 8.000 |
| | | Reparación pendiente | 1.000 |
| **Total** | **120.000** | **Total** | **120.000** |
**Tres puntos donde es fácil fallar.** El resultado de pérdidas y ganancias entra en el patrimonio neto, porque es dinero ganado que pertenece a las socias. El préstamo se parte: los 8.000 € que vencen el año que viene van al pasivo corriente y los otros 32.000 €, al no corriente. Y la reparación sin pagar aparece como deuda.
* Activo no corriente de 46.000 € y corriente de 74.000 € :: #46000&#74000
* Patrimonio neto de 54.000 €, con el resultado dentro :: #54000
* Pasivo no corriente de 32.000 € y corriente de 34.000 € :: #32000&#34000
* Total de 120.000 € en los dos lados :: #120000
% El préstamo se parte en dos.

? 26 12,13,14 e
Calcula el fondo de maniobra, la liquidez, el endeudamiento, la rentabilidad económica y la financiera. ¿Qué te preocupa y qué no?
= El fondo de maniobra (FM) y la liquidez comparan lo que será dinero este año, 74.000 €, con lo que hay que pagar este año, 34.000 €. El endeudamiento divide todo lo que debe (32.000 + 34.000) entre todo lo que tiene. La rentabilidad económica usa el BAII y el activo; la financiera, el resultado final y lo que es de las socias.
$$ FM=74.000-34.000=40.000 € ;; "Liquidez"=[74.000/34.000]=2,18 ;; "Endeudamiento"=[66.000/120.000]=0,55
$$ "Económica"=[28.000/120.000]=23,33 % ;; "Financiera"=[19.200/54.000]=35,56 %
**No preocupa:** paga bien a corto plazo, la deuda está en un nivel razonable y es muy rentable.
**A vigilar:** la liquidez pasa de 2. No es por tener mucho dinero en el banco, sino por existencias y clientes. Vende a hoteles que tardan en pagar: 34.000 € son más de mes y medio de ventas. Si un hotel grande no paga, el problema aparece rápido.
**Medidas:** acortar plazos de cobro y fabricar más bajo pedido.
* Fondo de maniobra de 40.000 € :: #40000
* Liquidez de 2,18 :: #2.18|#2.17|#2.2
* Endeudamiento de 0,55 :: #0.55
* Rentabilidades: 23,33 % y 35,56 % :: (#23.33|#23.3)&(#35.56|#35.6|#35.5)
* Comentario con sentido sobre clientes, existencias o recursos ociosos :: cliente|existencia|ocios|cobr|hotel
% Pasivo total: 32.000 + 34.000.

? 26 17 e
¿Cuánto debe llevar a la reserva legal? Si reparte la mitad de lo que queda, ¿cuánto se autofinancia en total este año, contando también la amortización?
= **Reserva legal.** Cada año hay que guardar el 10 % del beneficio, hasta que esa reserva llegue al 20 % del capital. El tope es el 20 % de 30.000 = 6.000 €. Tiene 3.000 €, así que faltan otros 3.000 €. El 10 % de 19.200 son 1.920 €, que caben. Guarda **1.920 €**.
**Reparto.** Quedan 19.200 − 1.920 = 17.280 €. Reparte la mitad, **8.640 €**, y lleva los otros 8.640 € a reservas voluntarias.
**Autofinanciación de enriquecimiento:** el beneficio que se queda y hace crecer la empresa, 1.920 + 8.640 = **10.560 €**.
**Autofinanciación de mantenimiento:** la amortización, 6.000 €. Es un gasto que no sale del banco y sirve para reponer las máquinas cuando se gasten.
En total: 10.560 + 6.000 = **16.560 €**.
* Reserva legal de 1.920 €, comprobando el tope de 6.000 € :: #1920
* Dividendo de 8.640 € :: #8640
* Autofinanciación de enriquecimiento de 10.560 € :: #10560
* Total de 16.560 € con la amortización :: #16560
% ¿Cuánto falta para el 20 % del capital?

? 26 22,25 e
La cortadora cuesta 30.000 €. Dará 26.000 € de cobros al año durante tres años. Los pagos serán de 14.000 € el primer año y subirán un 5 % anual. Al final se vende por 4.000 €. El dinero cuesta un 6 %. Calcula los flujos y el VAN. ¿Qué pasa si los cobros son un 10 % menores?
= **Pagos.** Suben un 5 % cada año, así que se multiplica por 1,05: 14.000; 14.700; 15.435 €.
**Flujos.** Cada año, cobros menos pagos. En el último se suman los 4.000 € de la venta.
$$ Q_1=26.000-14.000=12.000 ;; Q_2=26.000-14.700=11.300 ;; Q_3=26.000-15.435+4.000=14.565
**VAN.** Se trae cada flujo a euros de hoy, dividiendo entre 1,06 una vez por cada año de espera, y se resta la inversión.
$$ VAN=-30.000+[12.000/1,06]+[11.300/1,06^2]+[14.565/1,06^3]=3.606,77 €
Es positivo: recupera los 30.000 €, paga el 6 % que cuesta el dinero y aún sobran 3.606,77 €. **Se acepta**.
**Con un 10 % menos de cobros** (23.400 €): los flujos son 9.400, 8.700 y 11.965 €.
$$ VAN=-30.000+[9.400/1,06]+[8.700/1,06^2]+[11.965/1,06^3]=−3.343,06 €
Negativo. El proyecto es bueno, pero **depende mucho** de las ventas: antes de comprar convendría tener pedidos firmados.
* Flujos de 12.000, 11.300 y 14.565 € :: #12000&#11300&#14565
* VAN de 3.606,77 €, se acepta :: #3606.77|#3606.8|#3606.7|#3607|#3606
* Con menos cobros, VAN negativo de 3.343,06 € :: #3343.06|#3343.1|#3343
* Concluye sobre el riesgo :: riesgo|depend|sensib|pedido|seguro
% El valor residual se suma al tercer flujo.

? 26 18,20 d
¿Cómo financiarías la cortadora? Compara un préstamo a cinco años, un leasing y ampliar capital, usando el endeudamiento.
= **Préstamo entero:** endeudamiento (66.000 + 30.000) / 150.000 = 0,64. Pasa de 0,6: algo alto.
**Leasing:** se paga poco a poco y se decide al final si se compra. Encaja con una máquina que puede quedarse anticuada. También es una obligación de pago cada mes, y suele salir algo más caro.
**Ampliar capital:** el endeudamiento bajaría a 66.000 / 150.000 = 0,44, pero las socias tienen que poner 30.000 € o dejar entrar a otras personas.
**Recomendación.** Las socias ponen la mitad, 15.000 €, y la otra mitad es un préstamo a cinco años: (66.000 + 15.000) / 150.000 = **0,54**. El beneficio que no se reparte ayuda a pagar las cuotas. **Nunca a corto plazo**: la máquina tarda unos dos años y medio en recuperar lo que cuesta, y el préstamo vencería antes.
* Endeudamiento con préstamo entero: 0,64 :: #0.64
* Explica el leasing con su opción de compra :: leasing&(opcion|comprar|final|alquil)
* Efecto de ampliar capital :: capital&(#0.44|baj|socias|no se devuelve|dueñ|duen)
* Recomienda una opción con un número o un motivo del caso :: recom|mejor|propon|elegir|mitad
* Usa largo plazo para un bien que dura años :: largo plazo|cinco anos|5 anos
% ¿Cuánto debería y cuánto tendría después de comprarla?
`],
['Lavandería Nube: un caso con los seis módulos',`**Nube** lava ropa de hoteles y restaurantes. Es una sociedad limitada de dos socios con 14 empleados. Lava 140.000 kilos al mes, a 1,20 € el kilo. El coste variable es de 0,40 € por kilo y los costes fijos son de 96.000 € al mes. Puede lavar hasta 200.000 kilos.
Una cadena de hoteles ofrece 50.000 kilos más al mes, pero solo paga 0,90 € por kilo. Una normativa europea limitará en dos años los microplásticos que salen de las lavadoras. La plantilla, casi toda con contratos temporales, cambia mucho.
Usa 1.800 garrafas de detergente al año. Cada pedido cuesta 20 € y guardar una garrafa un año, 5 €.`,String.raw`
? 21 12,18 d
Un amigo les dice: «Con 14 empleados ya sois una empresa mediana y, si os endeudáis, os quitarán la casa». Corrige las dos ideas.
= **Tamaño.** Para la Unión Europea, con 14 empleados y las ventas que se deducen (140.000 · 1,20 · 12 = 2.016.000 € al año) es una empresa **pequeña**: tiene entre 10 y 49 personas y no pasa de 10 millones de ventas. Mediana sería desde 50 personas.
**Responsabilidad.** En una sociedad limitada los socios responden **solo con lo aportado**. Las deudas son de la sociedad. **Excepción práctica:** si firman un aval personal al banco, ese banco sí podría ir contra sus bienes.
* Es una empresa pequeña, por tener entre 10 y 49 personas :: pequena
* Usa el límite de 50 o los criterios de la Unión Europea :: 50|union europea|10 millones
* La SL limita la responsabilidad a lo aportado :: limitad|aportad|solo (con|responden)
* Señala la excepción del aval personal :: aval|garantia personal|personalmente
% Mira primero el número de personas.

? 22 4,18,19 d
Clasifica la nueva normativa y di qué debería hacer Nube para que sea una oportunidad. ¿Qué estrategia ambiental sería?
= Entorno **general**, factor **legal** (con motivo ecológico). Es una **amenaza** si espera: tendrá que comprar filtros deprisa.
**Convertirla en oportunidad:** instalar los filtros ya, medir los resultados y ofrecer a los hoteles un certificado que ellos puedan enseñar a sus huéspedes. Los competidores tardarán dos años.
Es una estrategia **activista**. Prepararse en silencio por si acaso sería defensiva.
**Coste.** Hay que calcular la inversión y comprobar que los hoteles lo valoran.
* Factor legal del entorno general :: legal
* Amenaza si no actúa :: amenaza|coste|obligad|multa
* Adelantarse y diferenciarse :: adelant|antes|diferenci|certific|ya
* Estrategia activista :: activista
% La misma norma ayuda a quien llega antes.

? 23 16,19,21 d
La plantilla cambia mucho. Explica una causa con Maslow y propón una medida de contratación y otra de retribución o desarrollo.
= **Causa.** Con contratos temporales no está cubierta la **seguridad**, el segundo nivel de Maslow. Quien no sabe si seguirá busca otro empleo, y las charlas de motivación no sirven.
**Contratación.** Contratos indefinidos después de un periodo de prueba y contar bien el trabajo en la entrevista: calor, turnos y peso.
**Desarrollo y retribución.** Un camino claro (operaria, responsable de turno) y una prima por calidad del equipo.
**Por qué compensa.** Cada persona que se va cuesta tiempo de selección y formación, y más errores. Habría que comparar ese gasto con el de hacer contratos estables.
* Falta seguridad por los contratos temporales, según Maslow :: segurid
* Medida de contratación :: indefinid|estable|entrevista|seleccion|acogida
* Medida de retribución o desarrollo :: prima|sueldo|ascen|formacion|turno|carrera
* Relaciona la rotación con un coste :: coste|caro|gasto|errores|tiempo
% ¿Qué le preocupa a alguien cuyo contrato acaba en un mes?

? 24 8 e
Calcula el umbral de rentabilidad y el beneficio mensual actual. ¿Debe aceptar la oferta de la cadena?
= Cada kilo se cobra a 1,20 € y gasta 0,40 €: deja 0,80 €. Con eso se pagan primero los costes fijos, y lo que sobra es beneficio.
$$ Q^{*}=[96.000/1,20-0,40]=120.000 "kg" ;; B=0,80·140.000-96.000=16.000 €
**Oferta.** Puede lavar 60.000 kilos más, así que caben los 50.000. Cada uno deja 0,90 − 0,40 = 0,50 €:
$$ 0,50·50.000=25.000 € ;; B=16.000+25.000=41.000 €
**Con los números, conviene**: los costes fijos ya se pagan con los clientes de siempre, y el beneficio pasa a 41.000 € al mes.
**Riesgos.** Ese cliente sería el 26 % de los kilos (50.000 de 190.000) y tendría poder para pedir más rebajas. Los demás pueden exigir el mismo precio: si todos pagaran 0,90 €, con 190.000 kilos ganaría 0,50 · 190.000 − 96.000 = **−1.000 €**. Y queda poca capacidad libre.
**Concluye.** Aceptar con contrato de un año y un motivo claro para el descuento: el volumen.
* Umbral de 120.000 kg :: #120000
* Beneficio actual de 16.000 € al mes :: #16000
* La oferta aporta 25.000 € más :: #25000|#41000
* Comprueba la capacidad :: capacidad|200\.?000|caben|60\.?000
* Señala el riesgo de depender del cliente o de bajar el precio a todos :: depend|poder|rebaj|otros clientes|mismo precio|demas
% Los costes fijos ya se pagan con o sin la cadena.

? 24 16 e
Calcula cuántas garrafas debe pedir cada vez, cuántos pedidos hará, cada cuántos días (año de 360) y el coste anual.
= Pedir muchas veces gasta en pedidos; pedir mucho de una vez gasta en almacén. El pedido óptimo es el que hace menor la suma de los dos costes:
$$ Q^{*}=√(2·20·1.800/5)=√(14.400)=120 "garrafas"
$$ [1.800/120]=15 "pedidos" ;; [360/15]=24 "días" ;; CT=20·15+5·60=300+300=600 €
En el almacén hay de media la mitad del pedido, 60 garrafas, y por eso se multiplica 5 · 60. **Comprobación:** en el pedido óptimo los dos costes son iguales, 300 € cada uno.
* Pedido de 120 garrafas :: #120
* 15 pedidos, uno cada 24 días :: #15&#24
* Coste de 600 € :: #600
% De media se guarda la mitad del pedido.

? 25 1,8,9,20 d
Nube quiere llegar a clínicas y residencias. ¿Qué tipo de mercado es? Propón un posicionamiento y la herramienta de promoción más adecuada.
= **Mercado de organizaciones** (B2B): pocos clientes, compras grandes y repetidas, y deciden varias personas con criterios técnicos.
**En Ansoff** es desarrollo de mercados: el mismo servicio para otro tipo de cliente.
**Posicionamiento:** «higiene comprobada», con un certificado de desinfección. A una clínica le importa más eso que el precio.
**Herramienta:** **venta personal**. Una visita con muestras y una semana de prueba. Un anuncio en televisión llegaría a mucha gente que no compra.
* Mercado de organizaciones o B2B :: organizac|b2b|empresas
* Posicionamiento en una idea ligada a la higiene o la seguridad :: higien|desinfec|segurid|certific|confian
* Venta personal, con motivo :: venta personal|visita|comercial
* Lo relaciona con Ansoff o con quién decide la compra :: ansoff|desarrollo de(l)? mercado|deciden|tecnic
% ¿Cuántas clínicas hay? ¿Quién decide?

? 26 22,23,25 e
Los filtros cuestan 240.000 € y permitirían cobrar 0,06 € más por kilo a los 140.000 kilos actuales de cada mes. El mantenimiento cuesta 8.400 € al año. Duran tres años y el dinero cuesta un 5 %. ¿Compensan económicamente? ¿Los pondrías?
= **Flujo anual.** Los kilos son de un mes, así que se multiplica por 12. Cobros extra: 0,06 · 140.000 · 12 = **100.800 €**. Menos el mantenimiento: 100.800 − 8.400 = **92.400 €** al año.
$$ VAN=-240.000+[92.400/1,05]+[92.400/1,05^2]+[92.400/1,05^3]=11.628,12 €
**Payback:** 240.000 / 92.400 = 2,6 años, unos 2 años y 7 meses.
**Sí compensa**, por poco: sobran 11.628 € de hoy sobre una inversión de 240.000 €. Además será obligatorio dentro de dos años y da imagen ante los hoteles. El riesgo es que los clientes no acepten pagar esos 6 céntimos: conviene preguntarles antes.
* Flujo anual de 92.400 € :: #92400
* VAN de 11.628,12 € :: #11628.12|#11628.1|#11628
* Payback de unos 2,6 años (2 años y 7 meses) :: #2.6|#2.59|7 meses
* Decide y nombra otra razón: la norma, la imagen o el riesgo de precio :: norma|obligat|imagen|clientes|precio|ley
% Convierte los kilos del mes en kilos del año.
`]);
EMCASOS.push(['Miel del Cerro',String.raw`**Miel del Cerro** envasa y vende miel de su comarca. Este año ha producido y vendido **24.000 tarros** a **6 €**. El coste variable es de **2,50 €** por tarro y los costes fijos son de **52.500 €** al año. Usar el dinero invertido en la nave y las máquinas le cuesta otros **7.500 €** (coste de capital).
La plantilla ha trabajado **6.400 horas**. El año pasado fueron 6.000 horas para 21.000 tarros.
Compra 24.000 tarros de cristal vacíos al año. Cada pedido cuesta **30 €** y guardar un tarro un año, **0,16 €**. Hasta ahora pide 6.000 de una vez.
Una cadena de supermercados quiere comprar 10.000 tarros al año para venderlos con la marca de la cadena. Pagaría 4 €.`,String.raw`
? 24 3,4 e
Calcula la productividad del trabajo de los dos años y su variación. Calcula también la productividad global de este año. ¿Qué significan los resultados?
= **Productividad del trabajo:** tarros entre horas trabajadas, cada año con sus datos.
$$ "Este año"=[24.000/6.400]=3,75 ;; "El año pasado"=[21.000/6.000]=3,5 ;; [3,75-3,5/3,5]·100=7,14 %
Cada hora de trabajo da **3,75 tarros**. Es un 7,14 % más que el año pasado: la producción ha subido más que las horas.
**Productividad global:** el valor de todo lo producido entre todo lo que ha costado, con tres costes: variables, fijos y de capital.
$$ PG=[24.000·6/60.000+52.500+7.500]=[144.000/120.000]=1,2
El 60.000 es el coste variable total: 2,50 · 24.000. **Cada euro gastado en factores produce 1,20 € de valor.** Como pasa de 1, lo producido vale más de lo que cuesta.
**Matiz.** La productividad del trabajo sube también si se compra una máquina mejor. No demuestra por sí sola que la plantilla trabaje más.
* Productividad del trabajo: 3,75 y 3,5 tarros por hora :: #3.75&#3.5
* Variación del 7,14 % :: #7.14|#7.1
* Productividad global de 1,2, con el coste de capital incluido :: #1.2&(#120000|capital|7\.?500)
* Explica con una frase qué significa cada número :: hora|cada euro|por euro
% El formulario pone tres costes en el denominador de la productividad global. Búscalos en el caso.

? 24 8,6 e
Calcula el umbral de rentabilidad, el beneficio y el coste medio. ¿Cuántos tarros tendría que vender para ganar 42.000 €? Usa los costes fijos de 52.500 €, sin el coste de capital.
= Cada tarro deja 6 − 2,50 = 3,50 €. El umbral dice cuántos hacen falta para pagar los costes fijos. El coste medio reparte **todos** los costes entre los tarros producidos.
$$ Q^{*}=[52.500/6-2,50]=15.000 "tarros"
$$ B=IT-CT=144.000-(52.500+60.000)=31.500 € ;; C_{me}=[112.500/24.000]=4,69 €
**Para ganar 42.000 €** cada tarro deja 3,50 € y hay que cubrir los costes fijos y además ese beneficio:
$$ Q=[52.500+42.000/3,50]=27.000 "tarros"
**Qué significa.** Desde el tarro 15.000 empieza a ganar. Ahora vende 9.000 más que eso: las ventas podrían caer un 37,5 % antes de entrar en pérdidas.
* Umbral de 15.000 tarros :: #15000
* Beneficio de 31.500 € :: #31500
* Coste medio de 4,69 € :: #4.69|#4.6875|#4.7
* 27.000 tarros para ganar 42.000 € :: #27000
* Interpreta el margen hasta el umbral :: #9000|#37.5|perdida|a partir|por encima
% Para un beneficio concreto, súmalo a los costes fijos antes de dividir.

? 24 16 e
Calcula el pedido óptimo de tarros vacíos, cuántos pedidos hará, cada cuántos días (año de 360) y cuánto ahorra frente a lo que hace ahora.
= Se busca el tamaño de pedido con menos coste entre pedir y almacenar. Después se calcula el coste anual de las dos formas, la óptima y la de ahora, con la misma fórmula: almacén (la mitad del pedido, de media) más pedidos.
$$ Q^{*}=√(2·30·24.000/0,16)=√(9.000.000)=3.000 "tarros"
$$ n=[24.000/3.000]=8 "pedidos" ;; [360/8]=45 "días"
$$ CT_{"óptimo"}=0,16·[3.000/2]+30·8=240+240=480 €
$$ CT_{"ahora"}=0,16·[6.000/2]+30·4=480+120=600 €
**Ahorra 120 € al año.** Pide menos veces de las que conviene y guarda demasiados tarros.
**Lectura.** El ahorro es pequeño. Si el proveedor hiciera un buen descuento por pedir 6.000, podría compensar seguir igual: habría que calcularlo.
* Pedido óptimo de 3.000 tarros :: #3000
* 8 pedidos, uno cada 45 días :: #8&#45
* Coste óptimo de 480 € :: #480
* Coste actual de 600 € y ahorro de 120 € :: #600&#120
% El coste total del formulario sirve para cualquier Q, también para los 6.000 de ahora.

? 22 6,8 d
Analiza la oferta del supermercado con las fuerzas de Porter. ¿La aceptarías?
= **La fuerza que cambia es el poder de negociación de los clientes.** Hoy vende a muchas tiendas pequeñas. Con la oferta, un solo comprador se llevaría 10.000 tarros. Un cliente grande puede exigir después mejor precio o plazos de pago más largos, porque perderlo haría mucho daño.
**También toca la rivalidad.** La miel con la marca de la cadena estaría en el mismo estante que la suya, más barata. Miel del Cerro competiría contra su propio producto.
**Los números.** Cada tarro dejaría 4 − 2,50 = 1,50 €: 15.000 € más al año, si los costes fijos no suben y hay capacidad para producirlos.
**Decisión.** La aceptaría con límites: contrato de dos años con precio cerrado, un máximo de tarros y un envase distinto del suyo. Si no se aceptan esas condiciones, buscaría crecer con su propia marca.
* Nombra el poder de negociación de los clientes :: poder&(client|comprador)
* Explica por qué ese cliente tiene poder: tamaño o dependencia :: grande|volumen|depend|10\.?000|concentra
* Relaciona la marca de la cadena con la rivalidad o la competencia con su propio producto :: rival|compet|marca (blanca|propia)|estante
* Usa el margen de 1,50 € o los 15.000 € :: #1.5|#15000
* Toma una decisión con condiciones o motivo :: acept|rechaz|contrato|limite|condicion
% ¿Qué pasaría si dentro de tres años ese cliente se va?

? 25 10,12,14 d
La empresa quiere que su propia marca valga más. Propón un posicionamiento y una decisión para cada una de las 4 P que sea coherente con él.
= **Posicionamiento:** «la miel de un solo cerro, con nombre y fecha». No compite por precio, sino por origen.
**Producto.** Tarro con la fecha de cosecha y el nombre de quien cuida las colmenas. El producto básico es endulzar; lo que se añade es la historia y la confianza.
**Precio.** Más alto que la miel corriente, por ejemplo 7,50 €. Un precio de oferta contradiría la idea de calidad.
**Distribución.** Selectiva: tiendas de alimentación cuidada, ferias y web propia. Si estuviera en todas partes, dejaría de parecer especial.
**Promoción.** Degustaciones, visitas a las colmenas y publicaciones que enseñen el trabajo. Son baratas y dejan ver el origen.
**Por qué encajan.** Las cuatro decisiones dicen lo mismo. Una sola que contradiga a las demás, como un 3 × 2 permanente, estropea el conjunto.
* Posicionamiento en una idea clara y distinta de la competencia :: posicion|origen|calidad|artesan|natural
* Producto, con algo concreto :: producto|tarro|envase|etiqueta
* Precio coherente con la idea :: precio
* Distribución y promoción concretas :: (distribu|tienda|web|canal)&(promoci|degust|feria|redes|public)
* Explica que las cuatro deben ser coherentes :: coheren|encaj|contradi|mism[oa]
% Primero la idea. Después comprueba cada P: ¿la refuerza o la estropea?
`]);
EMCASOS.push(['Imprenta Trazo',String.raw`**Trazo** es una imprenta con tres personas. Estos son sus datos del año:
Ventas, 240.000 €. Coste del papel y la tinta de lo vendido, 90.000 €. Personal, 84.000 €. Alquiler y suministros, 26.000 €. Amortización de las máquinas, 10.000 €. Intereses de los préstamos, 5.000 €. Impuesto de sociedades, 25 %.
A final de año tiene máquinas por valor de 110.000 € (ya descontada la amortización), existencias por 14.000 €, facturas por cobrar por 26.000 € y 10.000 € en el banco. Debe 28.000 € a proveedores, 12.000 € de un préstamo que vence en seis meses y 45.000 € de otro a cinco años. El resto lo han puesto los socios o son beneficios.
Piensa comprar por 40.000 € una máquina para imprimir sobre tela.`,String.raw`
? 26 11 e
Prepara la cuenta de resultados. Calcula también el margen bruto y el margen de beneficio.
= | Concepto | € |
| Ventas | 240.000 |
| − Papel y tinta | −90.000 |
| − Personal | −84.000 |
| − Alquiler y suministros | −26.000 |
| − Amortización | −10.000 |
| **Resultado de explotación (BAII)** | **30.000** |
| − Intereses (resultado financiero) | −5.000 |
| **Resultado antes de impuestos** | **25.000** |
| − Impuesto, 25 % | −6.250 |
| **Resultado del ejercicio** | **18.750** |
Los dos márgenes comparan una parte de las ventas con el total vendido:
$$ "Margen bruto"=[240.000-90.000/240.000]·100=62,5 % ;; "Margen de beneficio"=[18.750/240.000]·100=7,81 %
**Qué significan.** De cada 100 € vendidos quedan 62,50 € después de pagar el material, y solo 7,81 € después de pagarlo **todo**. La diferencia se va sobre todo en personal.
* Resultado de explotación de 30.000 € :: #30000
* Resultado financiero de −5.000 € y resultado antes de impuestos de 25.000 € :: #25000
* Resultado del ejercicio de 18.750 € :: #18750
* Margen bruto del 62,5 % y de beneficio del 7,81 % :: #62.5&(#7.81|#7.8)
* Explica la diferencia entre los dos márgenes :: personal|todos los gastos|material|solo (resta|descuenta)|papel
% El margen bruto solo descuenta lo que cuesta lo vendido. El de beneficio lo descuenta todo.

? 26 10,13,14 e
Construye el balance y calcula el fondo de maniobra y los ratios de liquidez, disponibilidad, garantía y endeudamiento. ¿Cómo está la empresa?
= Activo no corriente: 110.000 €. Activo corriente: 14.000 + 26.000 + 10.000 = **50.000 €**. Total: **160.000 €**.
Pasivo corriente: 28.000 + 12.000 = **40.000 €**. Pasivo no corriente: 45.000 €. Pasivo total: 85.000 €.
Patrimonio neto: 160.000 − 85.000 = **75.000 €**. De ellos, 18.750 € son el beneficio de este año.
$$ FM=50.000-40.000=10.000 € ;; "Liquidez"=[50.000/40.000]=1,25 ;; "Disponibilidad"=[10.000/40.000]=0,25
$$ "Garantía"=[160.000/85.000]=1,88 ;; "Endeudamiento"=[85.000/160.000]=0,53
**Diagnóstico.** Está sana. Puede pagar lo que vence este año (liquidez mayor que 1 y fondo de maniobra positivo), el efectivo es razonable, y tiene casi el doble de lo que debe. El endeudamiento está dentro de lo habitual, entre 0,5 y 0,6.
**Qué vigilaría.** Más de la mitad del activo corriente son facturas por cobrar. Si los clientes se retrasan, los 40.000 € a corto plazo aprietan.
* Total del balance de 160.000 € y patrimonio neto de 75.000 € :: #160000&#75000
* Fondo de maniobra de 10.000 € :: #10000
* Liquidez de 1,25 y disponibilidad de 0,25 :: #1.25&#0.25
* Garantía de 1,88 y endeudamiento de 0,53 :: #1.88&#0.53
* Diagnóstico que usa los ratios, no solo los enumera :: puede pagar|sana|equilibr|solven|dentro|a corto
% El patrimonio neto no te lo dan: sale por diferencia.

? 26 15,16,26 e
Calcula la rentabilidad económica y la financiera, y descompón la financiera en margen, rotación y apalancamiento. Después calcula el VAN de la máquina de tela con flujos de 16.000, 18.000 y 15.000 € y un coste del dinero del 6 %.
= La económica (ROI) compara lo que gana el negocio, el BAII, con todo lo que tiene. La financiera (ROE) compara lo que queda al final con lo que es de los socios. Los datos salen de la cuenta de resultados y del balance anteriores.
$$ ROI=[30.000/160.000]·100=18,75 % ;; ROE=[18.750/75.000]·100=25 %
$$ "Rotación"=[240.000/160.000]=1,5 ;; "Apalancamiento"=[160.000/75.000]=2,13
$$ ROE=7,81 %·1,5·2,13≈25 %
En palabras: gana 7,81 € por cada 100 € vendidos, vende 1,5 veces al año lo que valen sus bienes y tiene 2,13 € en bienes por cada euro de los socios.
La financiera es mayor porque Trazo usa dinero prestado que le cuesta menos de lo que gana con él.
$$ VAN=-40.000+[16.000/1,06]+[18.000/1,06^2]+[15.000/1,06^3]=3.708,56 €
**El VAN es positivo: conviene comprarla.** Recupera los 40.000 €, paga el 6 % y sobran 3.708,56 € de hoy.
**Riesgo.** Es menos del 10 % de lo invertido. Unas ventas algo peores lo dejarían en negativo.
* ROI del 18,75 % :: #18.75
* ROE del 25 % :: #25
* Rotación de 1,5 y apalancamiento de 2,13 :: #1.5&(#2.13|#2.1)
* VAN de 3.708,56 € :: #3708.56|#3708.57|#3708.6|#3709|#3708
* Decide y comenta el riesgo o el margen :: conviene|compra|acept|hacerla|riesgo
% En el ROI se usa el BAII y en el ROE, el resultado del ejercicio.

? 26 19,21 d
¿Cómo financiarías la máquina de tela? Compara un préstamo a cinco años, un arrendamiento financiero (leasing) y que los socios pongan más dinero.
= **Préstamo a cinco años.** Trazo es dueña de la máquina desde el primer día. El pasivo sube a 125.000 € y el activo a 200.000 €: el endeudamiento pasa de 0,53 a **0,63**, algo por encima de lo recomendable. La liquidez no cambia al principio, porque la deuda es a largo plazo, pero cada año habrá una parte que pagar.
**Leasing.** Paga cuotas por usarla y al final puede comprarla por un precio pequeño. No tiene que adelantar los 40.000 € y es más fácil cambiarla si queda anticuada. A cambio, suele salir más caro en total. **No borra la deuda**: las cuotas son una obligación igual que las del préstamo.
**Ampliar capital.** No hay intereses ni fecha de devolución, y el endeudamiento baja a 85.000 / 200.000 = 0,43. Pero los socios tienen que tener ese dinero, y con más patrimonio neto baja la rentabilidad financiera.
**Qué haría.** Una mezcla: los socios ponen 15.000 € y se piden 25.000 € a cinco años. El endeudamiento queda en 110.000 / 200.000 = **0,55**. El plazo es largo, como la vida de la máquina.
**Lo que no haría:** pagarla con una póliza a corto plazo. Una inversión que dura años se financia con dinero que se devuelve en años.
* Explica el préstamo y su efecto en el endeudamiento :: prestamo&(endeud|deuda|interes)
* Explica el leasing: cuotas, uso y opción de compra :: (leasing|arrendamiento)&(cuota|opcion de compra|alquil)
* Explica la ampliación de capital, con una ventaja y un inconveniente :: (capital|socios)&(sin interes|no hay interes|no se devuelve|rentabilidad|diluy|control)
* Usa los datos del balance :: #0.53|#0.63|#0.55|#0.43|85\.?000|125\.?000
* Decide y relaciona el plazo con la vida de la máquina :: largo plazo|vida|a cinco|mezcla|combin
% Calcula cómo quedaría el endeudamiento con cada opción.

? 23 7,3 d
Las webs de impresión en línea cobran menos por tarjetas y folletos. ¿Qué estrategia competitiva debería seguir Trazo? Escribe también una misión y un objetivo que encajen con ella.
= **No liderazgo en costes.** Las webs imprimen miles de pedidos iguales y reparten sus costes fijos entre muchísimas unidades. Con tres personas no se puede ganar esa carrera.
**Enfoque con diferenciación.** Elegir un grupo de clientes y darle algo por lo que pague más: estudios de diseño, museos y marcas de ropa de la zona que necesitan tiradas cortas, telas y papeles especiales, y alguien que revise el archivo con ellos.
**Misión:** «Ayudamos a quien diseña en nuestra ciudad a ver su idea bien impresa, aunque solo necesite veinte copias».
**Objetivo:** que la impresión en tela y en papeles especiales sea el 30 % de las ventas en dos años. Tiene cifra y plazo, así que se puede comprobar.
**Lo que hay que dejar.** Bajar precios en tarjetas corrientes para competir con las webs gastaría dinero y rompería la idea.
* Descarta el liderazgo en costes con un motivo del caso :: (coste|precio)&(webs?|escala|tres|volumen|unidades|tamano)
* Propone diferenciación o enfoque :: diferenci|enfoque|nicho|segment
* Dice para quién y qué ofrece de distinto :: tela|especial|disen|asesor|tirada|personaliz
* Misión: qué hace y para quién :: mision|ayudamos|somos
* Objetivo con cifra y plazo :: %|años|meses|20\d\d
% ¿Puede una imprenta de tres personas ser la más barata?
`]);
EMCASOS.push(['Cafés Altura',String.raw`**Cafés Altura** compra café verde, lo tuesta y lo vende por kilos a cafeterías. Vende **6.000 kilos** al año a **18 €**. Cada kilo le cuesta **10 €** de costes variables y los costes fijos son **36.000 €**.
Quiere abrir una tienda con tostadora a la vista. Hay que hacer estas tareas (en días): **A**, conseguir la licencia (12); **B**, reformar el local (20), después de A; **C**, encargar y recibir la tostadora (25), que puede empezar ya; **D**, instalarla (5), después de B y de C; **E**, formar al personal con la tostadora de muestra que llega con el pedido (10), después de C; **F**, preparar la apertura (2), después de D y de E.
La tienda cuesta **30.000 €** y el local se alquila por dos años. Se esperan unos flujos de caja de **18.000 €** el primer año y **16.500 €** el segundo. El dinero cuesta un **6 %**.
Hasta ahora la dueña lo decide todo: compras, tueste, precios y ventas.`,String.raw`
? 24 6,8 e
Calcula el umbral de rentabilidad, el beneficio y el coste medio por kilo. Un proveedor propone un café mejor: el coste variable subiría a 12 € y se podría vender a 21 €. ¿Interesa si se venden los mismos kilos?
= Hoy cada kilo deja 18 − 10 = 8 € para pagar los costes fijos. El umbral divide esos costes entre 8. El coste medio reparte los costes fijos y los variables entre los 6.000 kilos.
$$ Q^{*}=[36.000/18-10]=4.500 "kg" ;; B=8·6.000-36.000=12.000 €
$$ C_{me}=[36.000+60.000/6.000]=16 €
**Con el café mejor**, cada kilo deja 21 − 12 = 9 €:
$$ Q^{*}=[36.000/9]=4.000 "kg" ;; B=9·6.000-36.000=18.000 €
**Interesa si se mantienen los 6.000 kilos**: gana 6.000 € más y empieza a ganar 500 kilos antes.
**¿Y si se venden menos?** Para ganar los mismos 12.000 € bastarían (36.000 + 12.000) / 9 = **5.333 kilos**. Puede perder hasta un 11 % de las ventas y no empeora.
* Umbral de 4.500 kg y beneficio de 12.000 € :: #4500&#12000
* Coste medio de 16 € :: #16
* Con el café mejor: umbral de 4.000 kg y beneficio de 18.000 € :: #4000&#18000
* Decide y avisa de que las ventas pueden bajar :: (interesa|conviene|si)&(vend|cafeter|client|baj|perd|#5333)
% Calcula primero cuánto deja cada kilo en los dos casos.

? 24 9,10,11,12 e
Calcula cuántos días tarda el proyecto, el camino crítico y las holguras. ¿Qué pasa si la tostadora se retrasa cinco días?
= Hay tres caminos hasta la apertura. El más largo marca la duración:
| Camino | Días |
| A, B, D, F | 12 + 20 + 5 + 2 = **39** |
| C, D, F | 25 + 5 + 2 = 32 |
| C, E, F | 25 + 10 + 2 = 37 |
**Duración: 39 días. Camino crítico: A, B, D, F.** Ninguna de esas tareas se puede retrasar.
**Holguras.** C puede acabar como tarde el día 27 (para que E acabe el 37): 27 − 25 = **2 días**. E puede acabar el 37 y acaba el 35: **2 días**.
**Si C tarda 30 días**, el camino C, E, F pasa a 30 + 10 + 2 = **42 días**. Es el más largo, así que la apertura se retrasa **3 días**. Son los 5 de retraso menos los 2 de holgura.
* Duración de 39 días :: #39
* Camino crítico A, B, D, F :: a ?[,\-– ]+ ?b ?[,\-– ]+ ?d ?[,\-– ]+ ?f|abdf
* Holgura de 2 días en C y en E :: holgura&#2
* Con el retraso, 42 días: 3 más :: #42|3 dias
% Escribe todos los caminos de principio a fin y suma cada uno.

? 26 24,26,27 e
Calcula el plazo de recuperación, el VAN y la TIR de la tienda. ¿La abrirías?
= **Plazo de recuperación.** El primer año entran 18.000 €. Faltan 12.000 €, y el segundo entran 16.500 €: 12.000 / 16.500 = 0,73 años. En total, **1,73 años** (1 año y casi 9 meses).
**VAN.** Los dos flujos, en euros de hoy, menos los 30.000 €:
$$ VAN=-30.000+[18.000/1,06]+[16.500/1,06^2]=1.666,07 €
**TIR.** Es el interés que deja el VAN en cero. Se llama x a 1 + r, se multiplica todo por x² y queda una ecuación de segundo grado:
$$ 30.000x^2-18.000x-16.500=0
$$ √(18.000^2+4·30.000·16.500)=48.000
$$ x=[18.000+48.000/60.000]=1,1
**TIR = 10 %**, mayor que el 6 % que cuesta el dinero.
**Decisión.** Los dos métodos dicen que sí. Pero el margen es corto: si el segundo año entraran 2.000 € menos, el VAN sería de −113,92 €. Intentaría alargar el alquiler a tres años antes de firmar, porque la reforma ya estaría pagada.
* Plazo de recuperación de unos 1,73 años :: #1.73|#1.7|9 meses
* VAN de 1.666,07 € :: #1666.07|#1666.1|#1666
* TIR del 10 % :: #10
* Compara la TIR con el 6 % y decide :: (6 ?%|mayor|supera)
* Comenta un riesgo o una condición :: riesgo|margen|alquiler|menos|dos anos|condicion
% El VAN de una cifra pequeña frente a la inversión pide un comentario sobre el riesgo.

? 25 3,4,8 d
Sitúa la tienda en la matriz de Ansoff. ¿Qué deberían averiguar antes de abrir y cómo?
= **Ansoff.** El producto es casi el mismo, café tostado. El mercado es nuevo: antes vendía a cafeterías y ahora a personas que compran para su casa. Es **desarrollo de mercados**. Si además vendiera tazas, cursos o desayunos, sería **diversificación**, con más riesgo.
**Qué averiguar:** cuánta gente del barrio compra café en grano, cuánto paga hoy, dónde lo compra y si le importa verlo tostar.
**Primero, fuentes secundarias**, que ya existen y son baratas: los datos de población del ayuntamiento y los estudios publicados sobre consumo de café.
**Después, fuentes primarias**, hechas a medida. Una técnica **cualitativa** para entender los motivos: una charla con ocho personas del barrio. Una **cuantitativa** para medir: una encuesta corta a 200. Y lo más útil: un puesto en el mercado durante dos sábados, para ver si **compran** y no solo si dicen que comprarían.
**Para qué sirve.** Los 18.000 € del primer año son una previsión. Con estos datos se puede corregir antes de gastar los 30.000 €.
* Desarrollo de mercados, con motivo :: desarrollo de(l)? mercado|mercado nuevo|nuevo mercado
* Distingue fuentes primarias y secundarias :: primari&secundari
* Una técnica cualitativa y otra cuantitativa :: (entrevista|grupo|charla|cualitativ)&(encuesta|cuantitativ)
* Dice qué dato concreto busca y para qué decisión :: cuanto|precio|paga|frecuencia|compra
* Lo relaciona con la previsión de ventas o la inversión :: prevision|flujo|18\.?000|30\.?000|antes de (abrir|gastar|invertir)
% ¿Qué cambia: el producto, el cliente o los dos?

? 23 12,9,24 d
Hoy trabajan la dueña y un ayudante. Con la tienda serán seis personas en dos sitios. ¿Qué problema tiene la organización actual? Propón una estructura y dos controles.
= **Problema.** Hoy es una **estructura simple**: todo pasa por la dueña. Con dos personas es rápida y barata. Con seis y dos locales, las decisiones hacen cola: si la dueña está comprando café, nadie puede arreglar un problema en la tienda.
**Propuesta: estructura funcional pequeña.** Una persona responsable de **producción** (tueste y almacén), otra de **ventas** (cafeterías) y otra de la **tienda**. La dueña se queda con las compras, el dinero y la estrategia. **Delega** decisiones con un límite: por ejemplo, la tienda puede resolver sola una devolución de hasta 50 €.
**Riesgo.** Que cada parte mire solo lo suyo: ventas promete un café que producción no ha tostado. Lo evita una reunión corta cada lunes.
**Controles.** Cada uno necesita un objetivo, una medida y qué hacer si no se cumple:
**Primero, kilos tostados que no pasan la prueba de calidad**, menos del 2 %. Si sube, se revisa la máquina.
**Segundo, ventas de la tienda por semana**, comparadas con la previsión. Si tres semanas seguidas quedan por debajo, se cambia el horario o la promoción.
* Identifica la estructura simple y la concentración de decisiones :: simple|centraliz|todo pasa|decide todo|cuello
* Propone una estructura con responsables :: funcional|departament|responsable
* Habla de delegar o de los límites de cada persona :: deleg|autonom|limite|autoridad
* Señala un riesgo de la nueva estructura :: coordina|riesgo|cada (uno|parte|departamento)|comunicac
* Dos controles con un objetivo medible :: (control|indicador|medir|mide)&(%|semana|mes|objetivo|prevision)
% ¿Qué pasa en la tienda si la dueña está de viaje?
`]);
EMCASOS.push(['Residencia canina Huella',String.raw`Marta y Leo cuidan perros mientras sus dueños viajan. **Huella** empezó como comunidad de bienes entre los dos y ya tiene cuatro personas contratadas a media jornada. Este año ha vendido **4.200 noches** a **25 €**. El coste variable es de **7 €** por noche y los costes fijos son de **63.000 €**. Tiene 20 plazas y abre los 365 días.
A final de año, el activo no corriente es de 71.000 €. Hay 3.000 € en el banco y 6.000 € por cobrar. Debe 12.000 € a corto plazo y 36.000 € a largo. Ha pagado 2.100 € de intereses. Para comparar con otras empresas, calcula el impuesto como si fuera una sociedad: un 25 %.
Gasta **900 sacos** de pienso al año. Cada pedido cuesta **16 €** y guardar un saco un año, **2 €**. El proveedor tarda **8 días** y quieren tener siempre **15 sacos** de seguridad.
Dos personas de la plantilla se han ido este año. Cobraban un sueldo normal en el sector, pero cambiaban de turno cada semana y nadie les decía si lo hacían bien.`,String.raw`
? 24 8,7 e
Calcula el umbral de rentabilidad, el beneficio de explotación y el porcentaje de plazas que ocupa. Si el precio sube a 28 €, se calcula que venderá 3.900 noches. ¿Conviene?
= Cada noche deja 25 − 7 = 18 €. Con eso se pagan primero los 63.000 € fijos.
$$ Q^{*}=[63.000/25-7]=3.500 "noches" ;; B=18·4.200-63.000=12.600 €
**Ocupación.** Puede vender 20 · 365 = 7.300 noches. Usa 4.200 / 7.300 = **57,5 %**. Para no perder necesita llenar el 47,9 %.
**Con el precio a 28 €:**
$$ Q^{*}=[63.000/28-7]=3.000 "noches" ;; B=21·3.900-63.000=18.900 €
**Conviene**: gana 6.300 € más con menos perros. El precio sube un 12 % y las noches bajan un 7,1 %, así que la demanda es poco sensible al precio (**inelástica**).
**Riesgo.** Los 3.900 son una estimación. Con 28 €, para ganar los mismos 12.600 € hacen falta (63.000 + 12.600) / 21 = 3.600 noches. Si se venden menos de 3.600, la subida habría sido mala idea.
* Umbral de 3.500 noches y beneficio de 12.600 € :: #3500&#12600
* Ocupación del 57,5 % :: #57.5|#57.53|#58
* Con 28 €: umbral de 3.000 y beneficio de 18.900 € :: #3000&#18900
* Decide y comenta que la bajada de noches es una estimación :: (conviene|sube|si)&(estimac|prevision|riesgo|elastic|#3600)
% Las plazas de un año son las plazas por los días que abre.

? 24 16 e
Calcula cuántos sacos pedir cada vez, cuándo pedirlos y el coste anual del almacén con el stock de seguridad. Usa un año de 360 días.
= $$ Q^{*}=√(2·16·900/2)=√(14.400)=120 "sacos" ;; n=[900/120]=7,5 "pedidos"
Un pedido cada 360 / 7,5 = **48 días**.
**Cuándo pedir.** Se gastan 900 / 360 = 2,5 sacos al día. En los 8 días de espera se gastan 20. Más 15 de seguridad: **cuando queden 35 sacos, se pide**.
$$ CT=16·7,5+2·([120/2]+15)=120+150=270 €
Sin seguridad serían 240 €. Esos 15 sacos cuestan **30 € al año**, muy poco comparado con quedarse sin comida para los perros.
**Dos cosas que no están en el formulario:** el punto de pedido y sumar el stock de seguridad al coste. El formulario solo trae el caso sin seguridad.
* Pedido de 120 sacos :: #120
* 7,5 pedidos al año, uno cada 48 días :: #7.5|#48
* Punto de pedido de 35 sacos :: #35
* Coste de 270 € :: #270
* Valora si compensa el stock de seguridad :: seguridad&(compensa|30 €|barato|poco|quedarse)
% El stock de seguridad no entra en la raíz, pero sí en el almacén y en el punto de pedido.

? 26 13,14,15 e
Calcula el fondo de maniobra, la liquidez, la garantía, el endeudamiento, el ROI y el ROE. ¿Puede ser rentable y tener problemas a la vez?
= Activo corriente: 3.000 + 6.000 = 9.000 €. Activo total: **80.000 €**. Pasivo: 48.000 €. Patrimonio neto: **32.000 €**.
$$ FM=9.000-12.000=-3.000 € ;; "Liquidez"=[9.000/12.000]=0,75
$$ "Garantía"=[80.000/48.000]=1,67 ;; "Endeudamiento"=[48.000/80.000]=0,6
Beneficio: 12.600 − 2.100 = 10.500; menos el 25 %, **7.875 €**.
$$ ROI=[12.600/80.000]·100=15,75 % ;; ROE=[7.875/32.000]·100=24,61 %
**Sí puede.** El negocio rinde bien, pero en los próximos meses vencen 12.000 € y solo hay 9.000 € entre banco y clientes. Eso es un **problema de liquidez**, no de rentabilidad. El beneficio puede estar metido en la nave y no en la cuenta del banco.
**Qué haría.** Pasar parte de la deuda corta a largo plazo, cobrar una señal al reservar y no repartir beneficios este año. Pedir otro préstamo grande no: el endeudamiento ya está en el límite de 0,6.
* Fondo de maniobra de −3.000 € y liquidez de 0,75 :: #3000&#0.75
* Garantía de 1,67 y endeudamiento de 0,6 :: (#1.67|#1.7)&#0.6
* ROI del 15,75 % :: #15.75
* ROE del 24,61 % :: #24.61|#24.6
* Distingue liquidez y rentabilidad, y propone una solución :: (liquid|corto plazo)&(largo plazo|senal|cobrar|repart|renegoc|refinanc|amplia)
% Ganar dinero y tener dinero en el banco no es lo mismo.

? 21 17,19 d
Huella sigue siendo una comunidad de bienes. ¿Qué riesgo corren Marta y Leo? ¿Les conviene pasar a otra forma jurídica?
= **El riesgo.** Una comunidad de bienes no tiene personalidad jurídica. Marta y Leo responden de las deudas con **todos sus bienes**, los del negocio y los suyos. Si un perro muerde a alguien, o si no pagan los 48.000 €, se les puede reclamar su casa o sus ahorros.
**La propuesta: sociedad limitada.** La sociedad es una persona distinta de ellos y responde con lo suyo. Los socios arriesgan **lo que han aportado**. Desde 2022 se puede crear con 1 € de capital (los manuales antiguos dicen 3.000 €), aunque con menos de 3.000 € hay obligaciones añadidas.
**Lo que cuesta.** Escritura ante notario, inscripción en el Registro Mercantil, contabilidad completa y presentar cuentas cada año. Pagará el impuesto de sociedades, en lugar de que cada uno declare su parte en su renta.
**Dos avisos.** Las deudas que ya existen no desaparecen: por las anteriores pueden seguir respondiendo. Y el banco pedirá seguramente un aval personal, que vuelve a poner en juego sus bienes para ese préstamo.
**Decisión.** Con cuatro personas contratadas, animales a su cargo y 48.000 € de deuda, el cambio compensa. Un seguro de responsabilidad civil hace falta con cualquier forma.
* En la comunidad de bienes responden con sus bienes personales :: (ilimitad|personal|todos sus bienes)
* Propone la SL, con responsabilidad limitada a lo aportado :: (limitada|\bsl\b)&(aport|limit)
* Señala un coste o trámite de la SL :: notari|registro|contabil|tramite|escritura|impuesto de sociedades
* Usa datos del caso: deuda, plantilla o riesgo con los perros :: 48\.?000|perro|muerd|contratad|cuatro
* Matiza con el aval o las deudas anteriores :: aval|anterior|ya existen
% ¿Con qué dinero se pagaría una indemnización grande?

? 23 17,22 d
Explica con Herzberg y con Vroom por qué se han ido dos personas. Propón tres medidas que no sean solo subir el sueldo.
= **Herzberg** separa dos grupos. Los factores **higiénicos** (sueldo, horario, condiciones) causan malestar si fallan, pero no motivan aunque estén bien. Los **motivadores** (reconocimiento, responsabilidad, crecer) son los que dan ganas de hacer las cosas bien. En Huella fallan los dos: los turnos cambian cada semana (higiénico) y nadie dice si el trabajo está bien hecho (motivador). El sueldo es normal, así que subirlo quitaría algo de malestar y poco más.
**Vroom** dice que alguien se esfuerza si cree tres cosas: que **puede** hacerlo bien, que hacerlo bien **tendrá una recompensa** y que esa recompensa **le importa**. Si una falla, la motivación cae. Aquí falla la segunda: trabajar mejor no cambia nada, porque nadie lo mira.
**Medidas:**
1. **Turnos fijos por meses** y publicados con dos semanas. Arregla el factor higiénico.
2. **Una conversación al mes** con cada persona: qué va bien y qué mejorar, con ejemplos. Da reconocimiento.
3. **Responsabilidad propia**: cada persona lleva a un grupo de perros y habla con sus dueños. Quien lo haga bien pasa a formar a los nuevos.
**Cómo comprobarlo.** Contar cuántas personas se van el año que viene y preguntarles por qué.
* Factores higiénicos de Herzberg, con un ejemplo del caso :: higienic&(turno|horario|sueldo|condicion)
* Factores motivadores, con un ejemplo del caso :: motivador&(reconoc|nadie|bien hecho|responsab|crecer)
* Vroom: esfuerzo, resultado y recompensa que importa :: vroom&(recompensa|expectativ|esfuerzo|valor)
* Tres medidas concretas :: turno&(reconoc|convers|reunion|evalua)&(respons|forma|ascen|promoc)
* Explica por qué el sueldo no basta :: sueldo|salario
% Separa lo que molesta cuando falta de lo que anima cuando está.
`]);
