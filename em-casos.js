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
= $$ "Año pasado"=[5.440/40·1.700]=[5.440/68.000]=0,08 ;; "Este año"=[6.885/45·1.700]=[6.885/76.500]=0,09
En bicis por hora trabajada.
$$ [0,09-0,08/0,08]·100=12,5 %
La producción ha crecido (6.885 − 5.440) / 5.440 = 26,56 %. Una parte se debe a que hay más personas (un 12,5 % más de horas) y otra a que cada hora rinde más.
* Productividades de 0,08 y 0,09 bicis por hora :: #0.08&#0.09
* Variación de +12,5 % :: #12.5
* La producción ha crecido un 26,56 % :: #26.56|#26.6|#26.5
* Lo explica por el aumento de personal o de horas :: hora|persona|plantilla|personal
% Divide las bicis entre las horas de todas las personas.

? 24 8 e
Calcula el umbral de rentabilidad y el beneficio de los dos años.
= $$ Q^{*}=[1.800.000/1.500-1.050]=[1.800.000/450]=4.000 "bicis"
En euros: 4.000 · 1.500 = 6.000.000 €.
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
El producto se acabaría en siete meses si vendiera más de 30.000 tarros: la salina no da para más.`,String.raw`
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
= **Según el coste:** 1,60 · 1,60 = **2,56 €**. Margen por tarro: 0,96 €.
**Según el valor:** unos **4,50 €**. Margen por tarro: 2,90 €.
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
La reparación se incluye por el principio de **devengo**: se hizo este año, aunque se pague en enero.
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
El resultado de pérdidas y ganancias entra en el patrimonio neto, y la reparación sin pagar aparece como deuda.
* Activo no corriente de 46.000 € y corriente de 74.000 € :: #46000&#74000
* Patrimonio neto de 54.000 €, con el resultado dentro :: #54000
* Pasivo no corriente de 32.000 € y corriente de 34.000 € :: #32000&#34000
* Total de 120.000 € en los dos lados :: #120000
% El préstamo se parte en dos.

? 26 12,13,14 e
Calcula el fondo de maniobra, la liquidez, el endeudamiento, la rentabilidad económica y la financiera. ¿Qué te preocupa y qué no?
= $$ FM=74.000-34.000=40.000 € ;; "Liquidez"=[74.000/34.000]=2,18 ;; "Endeudamiento"=[66.000/120.000]=0,55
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
= Tope: 20 % de 30.000 = 6.000 €. Tiene 3.000 €: faltan 3.000 €. El 10 % del beneficio son 1.920 €, que no llegan al tope. Dota **1.920 €**.
Quedan 19.200 − 1.920 = 17.280 €. Reparte **8.640 €** y lleva 8.640 € a reservas voluntarias.
**Enriquecimiento:** 1.920 + 8.640 = 10.560 €. **Mantenimiento:** amortización de 6.000 €. En total: **16.560 €**.
* Reserva legal de 1.920 €, comprobando el tope de 6.000 € :: #1920
* Dividendo de 8.640 € :: #8640
* Autofinanciación de enriquecimiento de 10.560 € :: #10560
* Total de 16.560 € con la amortización :: #16560
% ¿Cuánto falta para el 20 % del capital?

? 26 22,25 e
La cortadora cuesta 30.000 €. Dará 26.000 € de cobros al año durante tres años. Los pagos serán de 14.000 € el primer año y subirán un 5 % anual. Al final se vende por 4.000 €. El dinero cuesta un 6 %. Calcula los flujos y el VAN. ¿Qué pasa si los cobros son un 10 % menores?
= Pagos: 14.000; 14.700; 15.435 €.
$$ Q_1=26.000-14.000=12.000 ;; Q_2=26.000-14.700=11.300 ;; Q_3=26.000-15.435+4.000=14.565
$$ VAN=-30.000+[12.000/1,06]+[11.300/1,06^2]+[14.565/1,06^3]=3.606,77 €
Positivo: **se acepta**.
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
**Recomendación.** Mitad autofinanciación y capital, mitad préstamo a cinco años: (66.000 + 15.000) / 150.000 = **0,54**. La empresa tiene 8.640 € que irían a reservas. **Nunca a corto plazo**, porque la máquina se recupera en casi tres años.
* Endeudamiento con préstamo entero: 0,64 :: #0.64
* Explica el leasing con su opción de compra :: leasing&(opcion|comprar|final|alquil)
* Efecto de ampliar capital :: capital&(#0.44|baj|socias|no se devuelve|dueñ|duen)
* Recomienda una opción con un número o un motivo del caso :: recom|mejor|propon|elegir|mitad
* Usa largo plazo para un bien que dura años :: largo plazo|cinco anos|5 anos
% ¿Cuánto debería y cuánto tendría después de comprarla?
`],
['Lavandería Nube: un caso con los seis módulos',`**Nube** lava ropa de hoteles y restaurantes. Es una sociedad limitada de dos socios con 14 empleados. Lava 14.000 kilos al mes, a 1,20 € el kilo. El coste variable es de 0,40 € por kilo y los costes fijos son de 9.600 € al mes. Puede lavar hasta 20.000 kilos.
Un gran hotel ofrece 5.000 kilos más al mes, pero solo paga 0,90 € por kilo. Una normativa europea limitará en dos años los microplásticos que salen de las lavadoras. La plantilla, casi toda con contratos temporales, cambia mucho.
Usa 1.800 garrafas de detergente al año. Cada pedido cuesta 20 € y guardar una garrafa un año, 5 €.`,String.raw`
? 21 12,18 d
Un amigo les dice: «Con 14 empleados ya sois una empresa mediana y, si os endeudáis, os quitarán la casa». Corrige las dos ideas.
= **Tamaño.** Para la Unión Europea, con 14 empleados y las ventas que se deducen (14.000 · 1,20 · 12 = 201.600 € al año) es una empresa **pequeña**: tiene entre 10 y 49 personas. Mediana sería desde 50.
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
Calcula el umbral de rentabilidad y el beneficio mensual actual. ¿Debe aceptar la oferta del hotel?
= $$ Q^{*}=[9.600/1,20-0,40]=12.000 "kg" ;; B=0,80·14.000-9.600=1.600 €
**Oferta.** Puede lavar 6.000 kilos más, así que caben los 5.000. Cada uno deja 0,90 − 0,40 = 0,50 €:
$$ 0,50·5.000=2.500 € ;; B=1.600+2.500=4.100 €
**Con los números, conviene**: los costes fijos no cambian y el beneficio pasa a 4.100 €.
**Riesgos.** Ese cliente sería el 26 % de los kilos (5.000 de 19.000) y tendría poder para pedir más rebajas. Los demás pueden exigir el mismo precio: si todos pagaran 0,90 €, con 19.000 kilos ganaría 0,50 · 19.000 − 9.600 = **−100 €**. Y queda poca capacidad libre.
**Concluye.** Aceptar con contrato de un año y un motivo claro para el descuento: el volumen.
* Umbral de 12.000 kg :: #12000
* Beneficio actual de 1.600 € :: #1600
* La oferta aporta 2.500 € más :: #2500|#4100
* Comprueba la capacidad :: capacidad|20\.?000|caben|6\.?000
* Señala el riesgo de depender del cliente o de bajar el precio a todos :: depend|poder|rebaj|otros clientes|mismo precio|demas
% Los costes fijos ya se pagan con o sin el hotel.

? 24 16 e
Calcula cuántas garrafas debe pedir cada vez, cuántos pedidos hará, cada cuántos días (año de 360) y el coste anual.
= $$ Q^{*}=√(2·20·1.800/5)=√(14.400)=120 "garrafas"
$$ [1.800/120]=15 "pedidos" ;; [360/15]=24 "días" ;; CT=20·15+5·60=300+300=600 €
Los dos costes son iguales: está bien calculado.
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
Los filtros cuestan 24.000 € y permitirían cobrar 0,06 € más por kilo a los 14.000 kilos actuales. El mantenimiento cuesta 840 € al año. Duran tres años y el dinero cuesta un 5 %. ¿Compensan económicamente? ¿Los pondrías?
= Cobros extra al año: 0,06 · 14.000 · 12 = **10.080 €**. Flujo anual: 10.080 − 840 = **9.240 €**.
$$ VAN=-24.000+[9.240/1,05]+[9.240/1,05^2]+[9.240/1,05^3]=1.162,81 €
**Payback:** 24.000 / 9.240 = 2,6 años, unos 2 años y 7 meses.
**Sí compensa**, por poco. Además será obligatorio dentro de dos años y da imagen ante los hoteles. El riesgo es que los clientes no acepten pagar esos 6 céntimos: conviene preguntarles antes.
* Flujo anual de 9.240 € :: #9240
* VAN de 1.162,81 € :: #1162.81|#1162.8|#1163
* Payback de unos 2,6 años (2 años y 7 meses) :: #2.6|#2.59|7 meses
* Decide y nombra otra razón: la norma, la imagen o el riesgo de precio :: norma|obligat|imagen|clientes|precio|ley
% Convierte los kilos del mes en kilos del año.
`]);
