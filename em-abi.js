// Preguntas abiertas de Introducción a la empresa. Mismo formato que mi-abi.js.
const EMABI=[];
EMABI.push(String.raw`
? 21 0,5 d
Una quesería compra leche, la transforma y vende queso en ferias. Describe esta empresa como un sistema: entradas, transformación, salidas y retroalimentación. Después clasifica cuatro de sus tareas en las áreas funcionales.
= **Como sistema.** Entradas: leche, sal, energía, una cámara de curado, el trabajo de los queseros y dinero. Transformación: cuajar, prensar y curar. Salida: el queso. Retroalimentación: lo que dicen los clientes en la feria («demasiado salado») y las ventas de cada variedad, que sirven para corregir la receta.
**Crea valor** si el queso vale más que todos los recursos que ha gastado.
**Áreas.** Elaborar el queso es producción. Averiguar qué variedades gustan y atender el puesto es marketing. Pedir un préstamo para la cámara es finanzas. Contratar a un ayudante es recursos humanos. Decidir a qué ferias ir y comprobar si salió bien es administración.
**Concluye.** Las áreas dependen unas de otras: si marketing consigue el doble de pedidos y producción no puede hacerlos, el sistema falla.
* Entradas concretas del caso (leche, trabajo, energía, dinero) :: leche&(trabajo|emplead|personal|queser|energia|dinero|maquin|camara)
* Transformación y salida bien separadas :: (transform|cuaj|prens|cura|elabor|proces)&queso
* Explica la retroalimentación con un ejemplo :: retroaliment|feedback|opinion|queja|clientes? (dicen|opin)
* Clasifica tareas en al menos tres áreas funcionales :: produccion&(marketing|comercial)&(finan|recursos humanos|administra)
* Relaciona las áreas entre sí o habla del valor creado :: valor|depend|coordin|relacion
% ¿Qué entra, qué se hace con ello, qué sale y qué información vuelve?

? 21 1 d
Una empresa vende auriculares y dona el 1 % de sus beneficios a una ONG. Otra vende auriculares fabricados por personas con discapacidad y reinvierte sus ganancias en contratar a más. ¿Cuál es una empresa social? Justifícalo.
= **Define.** Una empresa social vende productos o servicios como cualquier otra, pero su objetivo principal es resolver un problema social o ambiental. El beneficio es un medio.
**Aplica.** La primera es una empresa tradicional con una acción solidaria: su fin es ganar dinero y la donación es un añadido. La segunda es una **empresa social**: existe para dar empleo a personas con discapacidad y reinvierte las ganancias en ese fin.
**Tampoco es una ONG**, porque vive de sus ventas y no de donativos.
**Concluye.** Lo que decide no es si gana dinero ni si dona, sino para qué existe y qué hace con el beneficio.
* Define empresa social por su objetivo o misión :: (objetivo|fin|mision|finalidad)&social
* Identifica la segunda como empresa social :: segunda|discapacidad
* Explica que la primera solo añade una donación :: primera|don(a|acion)
* Dice que puede tener beneficios y que los reinvierte :: beneficio|gana|reinv
* La distingue de una ONG o de una empresa tradicional :: ong|donativ|tradicional|lucro
% ¿Para qué existe cada una? ¿Qué hace con lo que gana?

? 21 4 d
Las socias de una cadena de gimnasios contratan a una directora. A los dos años se ha comprado un coche de empresa de lujo y ha abierto un local en una zona sin clientes que da prestigio. Explica qué teoría describe el problema, por qué ocurre y propón tres soluciones.
= **Define.** Es la **teoría de la agencia**. El principal (las socias) encarga una tarea al agente (la directora). El conflicto aparece porque la propiedad y la dirección están separadas.
**Por qué ocurre.** Los intereses son distintos: las socias quieren rentabilidad y la directora, también prestigio y comodidad. Además hay información asimétrica: ella sabe por qué abre cada local y las socias no.
**Soluciones.**
1. **Incentivos:** una parte del sueldo ligada al beneficio de varios años, o participaciones de la empresa.
2. **Control:** informes periódicos, una auditoría y la autorización de las socias para gastos grandes.
3. **Reglas claras:** un límite para coches y otros gastos, y un estudio de clientes obligatorio antes de abrir.
**Concluye.** Estas medidas también cuestan dinero (costes de agencia): deben costar menos que el problema que evitan.
* Nombra la teoría de la agencia :: agencia
* Identifica al principal y al agente en el caso :: (principal|propietari|socias)&(agente|directora|directiv)
* Explica los intereses distintos o la información asimétrica :: interes|informacion
* Propone incentivos ligados al resultado :: incentiv|variable|participaciones|acciones|bonus|prima
* Propone control o supervisión :: control|auditor|supervis|informe|limite|autoriz
* Señala que las medidas tienen un coste o que el incentivo debe mirar a largo plazo :: coste|largo plazo|varios anos
% ¿Quién es dueño y quién decide? ¿Quieren lo mismo?

? 21 8,9 d
Dos amigas quieren abrir un taller donde la gente alquila mesa y herramientas por horas para arreglar sus muebles. Resume su modelo de negocio con el canvas y señala si hay algún punto que no encaje.
= **El valor.** Propuesta: «arregla tus muebles sin comprar herramientas ni tener garaje». Segmento: personas que viven en pisos y tienen poco espacio. Canales: el local, una web de reservas y redes. Relación: ayuda de una monitora y una comunidad de usuarios. Ingresos: precio por hora, bonos y cursos.
**Lo que hace falta.** Recursos clave: local, herramientas y monitora. Actividades clave: mantener las máquinas, gestionar reservas y enseñar. Socios clave: una ferretería y una aseguradora.
**Costes.** Alquiler, sueldos, mantenimiento y seguro. Casi todos son fijos.
**Qué puede no encajar.** Costes altos y fijos frente a ingresos por hora, que dependen de llenar el local. Los bonos mensuales darían ingresos más estables.
**Concluye.** Un canvas no es rellenar nueve casillas: hay que comprobar que se apoyan entre sí.
* Propuesta de valor escrita como problema resuelto, no como lista de productos :: propuesta|valor
* Segmento de clientes, canales y relaciones :: (segmento|cliente)&canal&relacion
* Recursos, actividades y socios clave :: recurso&actividad&(socio|alianza|asociacion)
* Estructura de costes y fuentes de ingresos :: coste&ingreso
* Detecta un punto débil o comprueba la coherencia entre bloques :: encaj|coheren|riesgo|fijos|debil|depende
% Empieza por el cliente y lo que resuelves; después, cómo lo haces y cuánto cuesta.

? 21 7 d
Un ingeniero ha diseñado una taza que mantiene el café caliente seis horas. Lleva dos años en un cajón. ¿Es una innovación? ¿Qué le falta? Pon después un ejemplo de innovación que no sea un producto nuevo.
= **Define.** Un invento es una idea o un objeto nuevo. Una **innovación** es una novedad que se aplica y llega al mercado o al trabajo diario de la empresa.
**Aplica.** La taza es un invento. Le falta comprobar que alguien la quiere, fabricarla a un coste razonable y venderla.
**Otro ejemplo.** Una cafetería que deja pedir desde el móvil y recoger sin cola no vende un café nuevo: cambia la **forma de prestar el servicio**. También se puede innovar en el proceso, en la organización o en el modelo de negocio.
**Concluye.** Innovar no exige inventar algo desde cero. Exige aplicar algo que mejora lo anterior y crea valor.
* Distingue invento e innovación :: invent&innova
* Dice que falta llevarla al mercado o aplicarla :: mercado|vend|comerciali|aplica|fabric
* Da un ejemplo de innovación en proceso, organización, servicio o modelo de negocio :: proceso|organiza|servicio|modelo de negocio|forma de
* Lo relaciona con crear valor :: valor|mejor|util
% ¿Alguien la está usando o comprando?

? 21 15,18,23 d
Marta es diseñadora web, factura 28.000 € al año y trabaja sola. Su hermano Leo va a abrir con dos socios una sala de escalada con 400.000 € de inversión. Recomienda una forma jurídica a cada uno y justifícala.
= **Marta: autónoma.** Es rápido y barato, no necesita capital mínimo y tiene poca gestión. Su actividad tiene poco riesgo, así que la responsabilidad ilimitada le preocupa menos. Con ese nivel de ingresos, el IRPF no la perjudica claramente. Si creciera mucho, podría pasar a sociedad limitada.
**Leo y sus socios: sociedad limitada.** Hay mucha inversión y riesgo de accidentes y deudas. En la SL cada socio responde solo con lo aportado, salvo que avale personalmente un préstamo. Exige escritura, registro, estatutos y más contabilidad. El capital mínimo legal es muy bajo, pero con esta inversión deberán aportar bastante más.
**¿Por qué no SA?** Necesita 60.000 € de capital y está pensada para empresas con muchos socios.
**Concluye.** Deciden sobre todo el riesgo, el número de socios, el dinero que hace falta y los impuestos.
* Marta como autónoma, por sencillez y poco riesgo :: autonom&(sencill|rapid|barat|poco riesgo|tramite|facil)
* Señala que el autónomo tiene responsabilidad ilimitada :: ilimitad|patrimonio personal|sus bienes|todos sus
* Leo como sociedad limitada, porque limita la responsabilidad a lo aportado :: (limitada|sl)&(aporta|responsab)
* Habla de impuestos o de trámites en al menos un caso :: irpf|sociedades|impuesto|escritura|registro
* Descarta con un motivo otra opción :: anonima|sa |cooperativa|60\.?000|laboral
% Pregúntate cuántos son, cuánto arriesgan y cuánto dinero hace falta.

? 21 21,22 d
Ocho trabajadores quieren comprar el taller en el que trabajan, que cierra. Dudan entre una sociedad laboral y una cooperativa. Explica la diferencia principal, qué límites tiene cada una y qué les preguntarías para decidir.
= **Lo que comparten.** En las dos, quienes trabajan son los dueños, y la responsabilidad se limita a lo aportado.
**Sociedad laboral.** Es una sociedad de capital (SL o SA). La mayoría del capital debe ser de trabajadores con contrato indefinido, y ningún socio puede tener más de un tercio, salvo excepciones. Se vota según el capital.
**Cooperativa.** Gestión democrática: **un socio, un voto**, aunque uno aporte más. El mínimo son tres socios. Parte del resultado va a fondos obligatorios.
**Qué preguntaría.** ¿Aportan todos lo mismo? Si uno pone mucho más y quiere decidir más, encaja la laboral. ¿Quieren que todas las voces pesen igual? Cooperativa. ¿Habrá socios que solo pongan dinero?
**Concluye.** La diferencia está en quién manda: el capital, con límites, o las personas.
* Las dos: los trabajadores son propietarios :: trabajador&(propiet|duen|soci)
* Laboral: mayoría del capital de trabajadores indefinidos :: indefinid|mayoria del capital|mitad del capital
* Laboral: tope de un tercio por socio :: tercio|33
* Cooperativa: un socio, un voto :: un voto|democra
* Propone criterios para elegir según aportaciones o decisiones :: aport|decid|depende|si (uno|todos|quieren)
% ¿Se vota por persona o por dinero?
`,String.raw`
? 22 2 d
Un ayuntamiento y una empresa quieren construir una planta de biogás junto a un pueblo. Identifica cuatro grupos de interés, di qué quiere cada uno y explica un conflicto entre dos de ellos y cómo lo tratarías.
= **Define.** Un grupo de interés o stakeholder es cualquiera que afecta a la empresa o al que la empresa afecta. Los accionistas son solo uno de ellos.
**Quiénes son.** Accionistas: rentabilidad. Trabajadores: empleo estable y seguro. Vecinos: que no haya olores ni camiones. Ganaderos, que son proveedores de residuos: buen precio y recogida puntual. También están el ayuntamiento, los bancos y los ecologistas.
**Conflicto.** Los accionistas quieren construir cerca de las granjas, porque es más barato. Los vecinos no quieren olores. La empresa puede cubrir los depósitos, pactar un horario de camiones y publicar cada mes las mediciones.
**Concluye.** Escuchar a los vecinos cuesta dinero, pero no hacerlo puede costar más: retrasos, juicios y mala imagen.
* Define grupo de interés de forma amplia, no solo accionistas :: afect|cualquier|grupo de interes|stakeholder
* Identifica al menos cuatro grupos del caso :: vecin&(trabajador|emplead|plantilla)&(accionist|propietari|soci|inversor)&(ganader|proveedor|ayuntamiento|banco|ecolog|client)
* Dice qué quiere cada uno :: quieren|interes|busca|rentab|empleo
* Explica un conflicto entre dos grupos :: conflicto|pero|frente|choc|contr
* Propone una medida concreta :: pact|horario|cubrir|filtro|inform|reun|compens|medicion
% Piensa en quién vive cerca, quién trabaja, quién vende y quién pone el dinero.

? 22 3,4 d
Clasifica estas noticias para una empresa de alquiler de patinetes: a) sube el precio del seguro obligatorio por una ley nueva; b) una rival baja sus precios; c) mejora la duración de las baterías; d) el único taller que repara sus patinetes duplica las tarifas. Indica entorno, factor o fuerza y si es oportunidad o amenaza.
= **a)** Entorno **general**, factor **legal** (PESTEL). Amenaza: aumenta sus costes.
**b)** Entorno **específico**, fuerza de **rivalidad** entre competidores (Porter). Amenaza: puede perder clientes o margen.
**c)** Entorno **general**, factor **tecnológico**. Oportunidad: cada patinete se alquila más horas y se carga menos.
**d)** Entorno **específico**, **poder de negociación de los proveedores**. Amenaza: es el único taller y no tiene alternativa.
**Criterio.** Es general si afecta a empresas de muchos sectores y específico si afecta sobre todo a las suyas. Un mismo hecho puede ser amenaza para una empresa y oportunidad para otra: la ley perjudica menos a quien ya estaba bien asegurado.
* a) General, legal y amenaza :: general&legal
* b) Específico y rivalidad :: especific&rivalidad|competidor
* c) Tecnológico y oportunidad :: tecnolog&oportunidad
* d) Poder de los proveedores y amenaza :: proveedor&amenaza
* Explica el criterio para separar general y específico :: todas las empresas|muchos sectores|sector|cualquier empresa|afecta a
% Pregunta: ¿le importaría esta noticia a una panadería?

? 22 5,6,7,8 d
Analiza con las cinco fuerzas de Porter el sector de las academias de idiomas y concluye si es atractivo para entrar.
= **Nuevos competidores: alta.** Se abre con poco dinero y sin autorizaciones difíciles.
**Clientes: media-alta.** Hay muchas academias parecidas y cambiar cuesta poco. Una empresa que contrata a 200 alumnos puede exigir descuentos.
**Proveedores: media-baja.** Son el profesorado, los locales y las editoriales. Hay muchos, aunque un profesorado muy bueno puede pedir más.
**Sustitutivos: alta.** Aplicaciones, vídeos gratis y clases particulares por videollamada cubren la misma necesidad.
**Rivalidad: alta.** Muchas empresas, poca diferencia y competencia en precio.
**Concluye.** En general es poco atractivo: casi todas las fuerzas empujan los márgenes hacia abajo. Aun así, una academia puede ir bien si se diferencia o se especializa, por ejemplo en inglés para personal sanitario. Porter explica la rentabilidad media del sector, no la de cada empresa.
* Nuevos competidores: pocas barreras de entrada :: (entrada|nuevos competidores|entrar)&(facil|poc|baj|alta)
* Sustitutivos concretos, no otras academias :: (sustitut)&(app|aplicacion|video|internet|particular)
* Poder de clientes y de proveedores :: cliente&proveedor
* Rivalidad entre academias :: rivalidad|compet
* Conclusión sobre si es atractivo, con motivo :: atractiv|rentab|margen|conviene
* Propone cómo defenderse o recuerda que habla del sector :: diferenci|especiali|enfoque|nicho|sector
% Para cada fuerza, escribe si es alta o baja y un porqué.

? 22 11,12,13 d
Una empresa de comida para mascotas retira un colorante legal porque un estudio sugiere que puede ser dañino. Además, financia una perrera municipal. Sitúa cada acción en la pirámide de Carroll. ¿Qué dirían Friedman y Porter?
= **Carroll.** Retirar el colorante es responsabilidad **ética**: la ley no obliga, pero es lo correcto y afecta a cómo hace su producto. Financiar la perrera es **filantrópica**: una aportación voluntaria a la comunidad. Debajo están la económica (ganar dinero) y la legal (cumplir las normas).
**Friedman** criticaría pagar la perrera: el dinero es de los accionistas y la función de la empresa es ganar dinero dentro de las reglas. Podría aceptar la retirada del colorante si evita perder clientes.
**Porter** vería valor para las dos partes: si la perrera acerca la marca a futuros dueños de perros, gana la sociedad y gana la empresa.
**Concluye.** La diferencia es si ven la acción social como un gasto o como una inversión.
* Colorante: responsabilidad ética, porque la ley no lo exige :: etic
* Perrera: responsabilidad filantrópica :: filantrop
* Nombra la base económica o la legal :: economic|legal
* Friedman: el dinero es de los accionistas o su función es el beneficio :: friedman&(accionist|beneficio)
* Porter: puede beneficiar a la vez a la empresa y a la sociedad :: porter&(sociedad|social|ambas|dos|empresa)
% ¿Cambia cómo trabaja la empresa o es algo añadido?

? 22 16,17 d
Una discoteca hace ruido de madrugada y los vecinos no duermen. Explica qué es una externalidad negativa y compara las soluciones de Pigou y de Coase en este caso.
= **Define.** Una externalidad negativa es un daño que una actividad causa a otros sin pagarlo. El ruido lo sufren los vecinos y no aparece en las cuentas de la discoteca: es un coste externo.
**Pigou.** El Ayuntamiento pone un impuesto o una tasa igual al daño. La discoteca lo tiene en cuenta y reduce el ruido o insonoriza. Problema: es difícil calcular el importe justo.
**Coase.** Si está claro quién tiene derecho (a dormir o a hacer ruido) y negociar es barato, las partes llegan a un acuerdo: por ejemplo, la discoteca paga la insonorización de los pisos.
**Concluye.** Con tres vecinos, Coase puede funcionar. Con doscientos, ponerse de acuerdo es muy caro y tiene más sentido una norma o un impuesto.
* Define externalidad negativa como daño a terceros que no se paga :: (dano|perjuic|coste)&(otros|tercer|vecin)
* Pigou: impuesto :: pigou&(impuesto|tasa)
* Coase: negociar con derechos claros :: coase&(negoci|acuerdo|pact)
* Pone una condición o límite a Coase :: derecho|costes? de transaccion|muchos|barat|pocos
* Decide cuál encaja según el caso :: conviene|mejor|funciona|depende|si (hay|son)
% ¿Quién sufre el daño? ¿Quién lo paga ahora?

? 22 18,19 d
Un fabricante de colchones quiere aplicar la economía circular. Propón una medida para cuatro de las siete R, explica por qué reciclar no es la primera opción y di qué estrategia ambiental estaría siguiendo.
= **Rediseñar:** un colchón por capas que se desmonta con cremalleras. **Reducir:** enviarlo enrollado, con menos plástico y menos camiones. **Reparar:** cambiar solo la capa hundida. **Recuperar:** recoger el viejo al entregar el nuevo. **Reciclar:** triturar la espuma para hacer aislante.
**Por qué reciclar va al final.** Destruye el producto y gasta energía. Reparar o reutilizar conserva casi todo el valor que ya se había creado.
**Estrategia.** Si cambia su producto y su logística antes de que nadie se lo exija, es **activista**. Si solo se prepara por si llega una ley, es defensiva.
**Concluye.** El cambio de fondo es pasar de vender y olvidarse a acompañar el producto toda su vida. Puede dar ingresos nuevos, como el alquiler a hoteles.
* Cuatro R distintas con una medida concreta para colchones :: (redisen|reduc)&(repar|reutiliz|renov)&(recuper|recicl|recog)
* Explica por qué reciclar es la última opción :: recicl&(energia|ultim|destru|final|valor)
* Identifica la estrategia activista o la justifica :: activista|defensiva
* Compara con el modelo lineal de usar y tirar o con sus ventajas :: lineal|tirar|residuo|vida|ingreso|ahorr
% Ordena las R desde el diseño hasta el final de la vida del producto.
`,String.raw`
? 23 2 d
Una empresa de trenes turísticos escribe: «Nuestra misión es ser líderes en Europa en 2040. Nuestra visión es ofrecer viajes en tren por la montaña. Nuestro valor es ganar 2 millones». Corrige los errores y escribe una versión mejor.
= **Errores.** Lo que llaman misión es una **visión**: dice adónde quieren llegar. Lo que llaman visión es la **misión**: dice a qué se dedican hoy. Ganar 2 millones no es un valor, sino un **objetivo**, y le falta la fecha.
**Versión mejor.** Misión: «Descubrimos la montaña a familias y viajeros con trayectos tranquilos en tren». Visión: «Ser en 2040 el tren de montaña preferido de Europa». Valores: seguridad, respeto por el paisaje y puntualidad. Objetivo: «Alcanzar 2 millones de euros de beneficio en 2030».
**Concluye.** La misión habla del presente; la visión, del futuro; los valores, de cómo actuar; los objetivos se miden.
* Ve que misión y visión están intercambiadas :: mision&vision&(cambi|reves|intercambi|error|confund)
* Misión: a qué se dedica hoy :: hoy|dedica|presente|actual
* Visión: adónde quiere llegar :: futuro|llegar|2040|aspira
* Ganar 2 millones es un objetivo, no un valor :: objetivo&(millones|medi|valor)
* Escribe una versión corregida con valores reales :: segurid|respeto|honest|puntual|calidad|compromiso|sostenib
% Pregunta a cada frase: ¿presente, futuro, principio o cifra?

? 23 3,6 d
Una marca de gafas quiere competir con diseño y buena atención. Otra quiere ser la más barata. Compara cómo cambiarían dos actividades primarias y una de apoyo de la cadena de valor en cada una.
= **Define.** La cadena de valor divide la empresa en actividades primarias (logística interna, producción, logística externa, marketing y ventas, servicio) y de apoyo (infraestructura, recursos humanos, tecnología y compras).
**Diferenciación.** Producción: series cortas, materiales especiales y control de cada pieza. Servicio: ajuste gratis y cambios sin preguntas. Recursos humanos: vendedores formados en estilo y salud visual.
**Liderazgo en costes.** Producción: pocos modelos en grandes tandas. Servicio: preguntas frecuentes en la web. Recursos humanos: pocas personas y tareas sencillas.
**Riesgos.** La primera debe cuidar que el cliente siga pagando más por la diferencia. La segunda depende de que nadie produzca más barato.
**Concluye.** La estrategia solo funciona si **todas** las actividades empujan en la misma dirección. Quedarse a medias deja a la empresa sin ventaja.
* Nombra la diferenciación y el liderazgo en costes :: diferenci&coste
* Compara dos actividades primarias (producción, logística, marketing o servicio) :: (produccion|operaciones)&(servicio|marketing|logistica|venta)
* Compara una actividad de apoyo :: recursos humanos|tecnolog|compras|aprovisiona|infraestructura
* Concreta con ejemplos distintos para cada empresa :: modelos|material|formad|serie|barat|web
* Relaciona las actividades con la estrategia de forma coherente :: coheren|misma direccion|encaj|ventaja
% Elige una actividad y pregúntate qué haría cada empresa en ella.

? 23 4,5 d
Una empresa de cosmética natural tiene buenas recetas y clientes fieles, pero vende solo en una tienda y tarda semanas en producir. Crece el interés por lo natural y una gran marca prepara su propia línea. Haz el DAFO y propón una acción CAME para cada parte.
= **DAFO.** Fortalezas: recetas propias y clientes fieles. Debilidades: un solo punto de venta y producción lenta. Oportunidad: crece el interés por lo natural. Amenaza: la línea de la gran marca.
**CAME.**
**Corregir** la debilidad: abrir una tienda en internet y producir por tandas programadas.
**Afrontar** la amenaza: destacar el origen y la fabricación local, que la gran marca no puede copiar fácilmente.
**Mantener** la fortaleza: un club para clientes fieles.
**Explotar** la oportunidad: vender en herbolarios y hoteles rurales.
**Concluye.** Lo primero es la producción: de nada sirve atraer más clientes si no se les puede servir.
* Fortalezas y debilidades son internas y están bien puestas :: fortaleza&debilidad
* Oportunidad y amenaza son externas y están bien puestas :: oportunidad&amenaza&(gran marca|competid|linea)
* Corregir la debilidad con una acción :: corregir&(internet|web|online|produc|tienda)
* Afrontar, mantener y explotar con acciones concretas :: afrontar&mantener&explotar
* Prioriza o justifica una de las acciones :: primero|priorid|antes|lo mas (urgente|importante)
% Primero separa lo interno de lo externo.

? 23 8,11 d
Una empresa de reformas ha pasado de 10 a 70 personas. El fundador aprueba cada compra y nadie sabe a quién preguntar. ¿Qué estructura tiene, qué problemas causa y qué cambio propones? Señala también un inconveniente del cambio.
= **Situación.** Es una estructura **lineal** o jerárquica: todo depende de una persona. Con diez personas daba rapidez y claridad.
**Problemas.** Con setenta, el fundador es un cuello de botella, su ámbito de control es excesivo y le falta conocimiento especializado en todo.
**Propuesta.** Una estructura **funcional**: responsables de obra, compras, comercial y administración, con capacidad para decidir hasta cierto importe. Una alternativa es la lineal con staff, si solo faltan asesores.
**Inconveniente.** Los departamentos pueden mirar solo por lo suyo y una persona puede recibir órdenes de varios jefes. Hace falta coordinación: una reunión semanal por obra y funciones escritas.
**Concluye.** No hay una estructura mejor para siempre: depende del tamaño, la actividad y el entorno.
* Identifica la estructura lineal o jerárquica :: lineal|jerarquic|simple
* Explica el cuello de botella o la concentración de decisiones :: cuello|todo depende|concentra|lent|retras|ambito|centraliz
* Propone una estructura funcional con áreas concretas :: funcional&(compras|obra|comercial|administra)
* Habla de delegar o descentralizar :: deleg|descentral|decidir hasta|autonomia
* Señala un inconveniente del cambio y cómo reducirlo :: coordina|varios jefes|conflicto|unidad de mando|reunion
% ¿Quién decide todo? ¿Qué pasa cuando esa persona no está?

? 23 13,18 d
En un equipo de urgencias, Teresa es la jefa y reparte los turnos. Pero todo el mundo hace lo que dice Rubén, un enfermero con veinte años de experiencia y muy querido. ¿Qué tipos de poder tienen? ¿Es bueno para la organización? ¿Qué debería hacer Teresa?
= **Teresa** tiene poder **formal**, que viene del cargo: puede recompensar con buenos turnos (recompensa) o sancionar (coercitivo).
**Rubén** tiene poder **informal**: de **experto**, por lo que sabe, y **referente**, porque lo admiran.
**¿Es bueno?** Puede serlo. La organización informal da rapidez y confianza. Es malo si los dos dan instrucciones opuestas y el equipo no sabe a quién seguir.
**Qué debería hacer.** Apoyarse en Rubén, no competir con él: consultarle, encargarle la formación de los nuevos y acordar los mensajes en privado. Un estilo participativo encaja mejor que uno autoritario.
**Concluye.** El cargo da autoridad, pero el liderazgo se gana. Lo ideal es que las dos cosas trabajen juntas.
* Teresa: poder formal, con recompensa o coercitivo :: formal&(recompensa|coercitiv|castig|sancion|cargo)
* Rubén: poder de experto :: expert
* Rubén: poder referente :: referente|admir|querido|carisma
* Valora lo bueno y lo malo de la organización informal :: informal&(bueno|ventaj|confian|rapid|riesgo|malo|contradic|confus)
* Propone algo concreto a Teresa :: consult|contar con|aliad|particip|formacion|apoy
% ¿El poder viene del puesto o de la persona?

? 23 16 d
En un almacén, la empresa paga bien y ha renovado los vestuarios, pero la plantilla sigue desmotivada: tareas repetitivas y ninguna posibilidad de ascenso. Explícalo con Herzberg y Maslow y propón dos medidas.
= **Herzberg.** El sueldo y los vestuarios son factores **higiénicos**: si faltan, hay insatisfacción, pero si están no motivan por sí mismos. Faltan factores **motivadores**: reconocimiento, responsabilidad, un trabajo interesante y desarrollo.
**Maslow.** Lo fisiológico y la seguridad están cubiertos. Lo que ahora pesa está más arriba: pertenencia, estima y autorrealización. Una necesidad cubierta deja de motivar.
**Medidas.** Rotar tareas y dar a cada equipo la responsabilidad de una zona, con capacidad para decidir. Crear un plan de ascensos con formación. Ambas atacan lo que falta.
**Lo que no funcionaría.** Otra pequeña subida de sueldo: calmaría las quejas un tiempo, sin cambiar el trabajo.
* Herzberg: sueldo y condiciones son factores higiénicos :: higienic
* Faltan factores motivadores, con ejemplos :: motivador|reconocimiento|responsabilidad|logro
* Maslow: lo básico cubierto y ahora pesan niveles superiores :: maslow&(estima|autorrealiz|social|pertenen)
* Dos medidas que cambian el trabajo o el desarrollo :: rota|ascen|formacion|autonomia|responsab|equipo
* Explica por qué más sueldo no basta :: sueldo|salario|dinero
% ¿Qué quita las quejas y qué da ganas de trabajar?

? 23 19,20,21 d
Una empresa de atracciones acuáticas necesita 40 socorristas cada verano y todos los años la mitad se va en julio. Explica las fases para contratarlos y qué cambiarías en formación, evaluación y retribución.
= **Contratar.** 1. **Reclutamiento:** conseguir candidatos en cursos de socorrismo y con recomendaciones. 2. **Selección:** comprobar el título, una prueba en el agua y una entrevista sobre el horario real. 3. **Socialización:** dos días de acogida, un compañero veterano y normas claras.
**Formación:** práctica de emergencias antes de abrir. Es para el puesto actual. **Desarrollo:** preparar a los mejores para ser jefes de zona el año siguiente.
**Evaluación:** observar la vigilancia con criterios conocidos y comentarla cada dos semanas.
**Retribución:** un sueldo justo frente a otros empleos y una prima por acabar la temporada.
**Concluye.** La fuga puede venir de una selección que no contó bien las condiciones. Antes de gastar en primas, conviene preguntar a quienes se van.
* Las tres fases en orden: reclutamiento, selección y socialización :: reclutam&seleccion&(socializ|acogida)
* Distingue formación (ahora) y desarrollo (futuro) :: formacion&(desarrollo|futur|ascen|jefe)
* Evaluación con criterios conocidos :: evalua&(criterio|objetiv|observ|coment)
* Retribución relacionada con quedarse :: prima|incentiv|sueldo|retribu|salario
* Busca la causa de que se vayan :: causa|pregunt|porque|condiciones|motivo
% Ordena: atraer, elegir, acoger, preparar, medir y pagar.

? 23 23,24,25 d
Un hotel quiere que sus clientes vuelvan más. Diseña un objetivo, un indicador y una meta para cada perspectiva del cuadro de mando integral y explica cómo se conectan. Añade una acción de benchmarking.
= **Aprendizaje.** Objetivo: mejorar el trato. Indicador: horas de formación por persona. Meta: 20 al año.
**Procesos internos.** Objetivo: entrada más rápida. Indicador: minutos en recepción. Meta: menos de 5.
**Clientes.** Objetivo: fidelizar. Indicador: porcentaje que repite. Meta: pasar del 18 % al 25 %.
**Finanzas.** Objetivo: ganar más con lo mismo. Indicador: ingresos por habitación. Meta: +8 %.
**Causa y efecto.** Un personal mejor formado atiende más deprisa; el cliente queda contento y vuelve; los ingresos suben.
**Benchmarking.** Comparar el proceso de entrada con el de la empresa que mejor lo haga, aunque sea de otro sector, como una compañía aérea.
**Concluye.** El cuadro de mando no es una lista de números: si se forma al personal y los minutos no bajan, la cadena se ha roto en ese punto.
* Usa las cuatro perspectivas :: (finan)&(cliente)&(proceso)&(aprendiz|innovacion|formacion)
* Separa objetivo, indicador y meta :: objetivo&indicador&meta
* Las metas llevan números :: \d
* Explica la relación causa-efecto :: causa|efecto|porque|asi|provoc|hace que
* Añade una comparación con los mejores :: benchmark|compar|mejor(es)? empresa|referencia
% Empieza por abajo: personas, procesos, clientes y dinero.
`,String.raw`
? 24 1 d
Una empresa hace mesas a medida para restaurantes, una por una. Quiere pasar a vender tres modelos fijos en grandes cantidades. ¿De qué proceso a qué proceso pasa? Explica qué gana, qué pierde y qué necesita.
= **Ahora:** producción por lotes de tipo **job-shop a medida**. Mucha variedad, lotes mínimos, artesanos y máquinas sencillas.
**Después:** **flow-shop**. Pocos modelos parecidos en grandes tandas y una línea especializada, que se prepara al cambiar de modelo. No es continua, porque hay tres modelos y paradas.
**Gana:** más volumen, menos coste por mesa y plazos más cortos. **Pierde:** variedad y el cliente que quería algo único.
**Necesita:** inversión en máquinas, ventas suficientes para usarlas y otra organización del trabajo.
**Concluye.** Solo conviene si hay demanda para llenar la línea. Si no, tendrá más costes fijos y almacenes llenos.
* Proceso actual: job-shop o a medida, con motivo :: job|medida
* Proceso nuevo: flow-shop, con motivo :: flow|en linea
* Gana volumen o reduce el coste por unidad :: volumen|coste (por unidad|unitario|medio)|mas barat|cantidad
* Pierde variedad o personalización :: variedad|personaliz|a medida|unic
* Necesita inversión y demanda suficiente :: inversion|maquin|demanda
% ¿Cuántas unidades iguales se hacen seguidas?

? 24 4,18 d
Un director dice: «No puedo mejorar la calidad porque bajaría la productividad». Respóndele con la reacción en cadena de Deming y con dos de las 5 S. Pon ejemplos de una fábrica de zapatillas.
= **Deming.** El director supone que hay que elegir. Deming mostró lo contrario: con más calidad hay **menos errores** y menos zapatillas que rehacer; bajan los **costes** y sobran horas y materiales; sube la **productividad**; se gana mercado con mejor calidad y precio; el negocio dura y crea empleo.
**Ejemplo.** Si el 8 % de las zapatillas se despega, se paga dos veces la misma suela. Arreglar la máquina de pegar baja las devoluciones y aumenta los pares buenos por hora.
**5 S.** **Seiri:** retirar moldes que ya no se usan. **Seiton:** marcar el sitio de cada molde, para no perder tiempo buscándolo.
**Matiz.** Al principio puede costar dinero y tiempo. El beneficio llega después.
**Concluye.** La calidad no es revisar más al final, sino hacerlo bien desde el principio.
* Calidad: menos errores y menos trabajo repetido :: menos (error|defecto|devolu|fallo)|rehac|repet
* Menos costes y más productividad :: coste&productividad
* Completa la cadena con mercado o empleo :: mercado|empleo|precio
* Dos S bien definidas con ejemplo :: seiri|seiton|seiso|seiketsu|shitsuke
* Matiza el corto plazo o habla de prevenir :: principio|corto plazo|preveni|inversion|despues
% Sigue la pista de una zapatilla defectuosa: ¿cuánto cuesta?

? 24 11,12 d
Una compañera dice: «El camino crítico es el más corto, porque marca el tiempo mínimo. Y si una tarea con holgura se retrasa, el proyecto se retrasa». Corrige las dos frases y explica para qué sirve conocer las holguras.
= **Primera frase.** El camino crítico es el **más largo**. El proyecto no acaba hasta que se hace todo, así que la cadena más larga marca el mínimo de días posible. Está formado por actividades con holgura **cero**.
**Segunda frase.** Una tarea con holgura puede retrasarse **hasta esa holgura** sin cambiar el final. Si tiene 4 días y se retrasa 3, no pasa nada; si se retrasa 6, el proyecto se retrasa 2.
**Para qué sirve.** Para vigilar más las tareas críticas, mover personas desde tareas con margen a tareas críticas y saber qué acortar si hay prisa.
**Concluye.** Acelerar una tarea no crítica cuesta dinero y no adelanta el final. Además, al acortar mucho una crítica, el camino crítico puede pasar a ser otro.
* El camino crítico es el más largo :: mas larg
* Está formado por actividades con holgura cero :: holgura (cero|0|nula)|sin holgura|sin margen
* Un retraso menor que la holgura no afecta :: (menor|hasta|dentro|no supera|no pasa)&holgura|margen
* Explica el uso: vigilar, mover recursos o acortar :: vigil|recurso|persona|acort|priori|aceler
% ¿Cuándo está terminado un proyecto: con la primera cadena o con la última?

? 24 17 d
Una fábrica de sillas de ruedas compra ruedas a cuatro proveedores de la zona y un motor especial a un único fabricante que tarda dos meses. ¿Le recomiendas trabajar en Just in Time? Explica también la metáfora del río.
= **Define.** En Just in Time las piezas llegan cuando hacen falta y casi no hay almacén.
**El río.** El barco es la empresa, el agua es el stock y las rocas son los problemas. Con mucha agua no se ven. El JIT baja el agua para verlas y quitarlas.
**Recomendación mixta.** **Ruedas: sí.** Hay varios proveedores cercanos y, si uno falla, sirve otro. **Motor: no por ahora.** Un único proveedor y dos meses de plazo: un retraso pararía la fábrica. Conviene un stock de seguridad y buscar un segundo proveedor.
**Coste.** Guardar motores cuesta espacio y dinero, pero menos que dejar de producir.
**Concluye.** El JIT no es todo o nada: se decide pieza a pieza.
* Define JIT: recibir o producir cuando hace falta, con poco stock :: justo|cuando (hace|se necesita)|sin (almacen|stock)|poco stock|bajo pedido
* Explica el río: agua, stock; rocas, problemas :: (agua|rio)&(roca|problema)
* Ruedas en JIT por tener varios proveedores cercanos :: rueda&(cerca|varios|cuatro|si)
* Motor con stock de seguridad por el proveedor único y el plazo :: motor&(seguridad|stock|unico|dos meses)
* Propone una solución mixta o un segundo proveedor :: mixt|segundo proveedor|otro proveedor|cada pieza|alternativ
% ¿Qué pasa si mañana no llega cada una de las piezas?
`,String.raw`
? 25 2,3 d
Una biblioteca ha perdido un tercio de sus visitantes jóvenes. Diseña una investigación comercial con sus cuatro fases, una fuente secundaria y dos métodos para obtener datos primarios.
= **1. Diseño.** Problema: por qué vienen menos personas de 16 a 25 años. Hipótesis: el horario no encaja con el de estudio; falta sitio para trabajar en grupo.
**2. Recogida de datos.** Fuente **secundaria**: los registros de préstamo de la propia biblioteca y los datos de población del municipio. Datos **primarios**: una **encuesta** a 300 jóvenes, también a quienes **no** vienen, y **observación** de la sala durante dos semanas.
**3. Análisis.** Cruzar horario, edad y motivo.
**4. Informe.** Conclusiones y propuestas: por ejemplo, abrir hasta las 22:00 en exámenes.
**Concluye.** Lo más importante es la primera fase. Y preguntar solo a quienes ya vienen daría una imagen falsa. Antes de cambiar el horario para siempre, se podría probar un mes y medir: sería un experimento.
* Primera fase: define el problema e hipótesis :: problema&hipotesis
* Nombra una fuente secundaria concreta :: secundari
* Dos métodos primarios :: (encuesta|entrevista)&(observ|experiment|panel|delphi|entrevista)
* Análisis e informe con conclusiones :: anali&(informe|conclus)
* Cuida a quién pregunta o prueba antes de decidir :: no vienen|muestra|represent|prueb|experiment
% ¿Qué quieres averiguar? ¿Quién lo sabe?

? 25 7,8,9 d
Una empresa vende robots de cocina a familias. Propón una acción para cada estrategia de Ansoff, elige una y describe a qué segmento se dirigiría y con qué posicionamiento.
= **Penetración:** plan renove para que las familias que ya la conocen cambien de modelo. **Desarrollo de productos:** una báscula conectada para esos mismos clientes. **Desarrollo de mercados:** vender el robot a comedores de residencias. **Diversificación:** ropa de trabajo para hostelería.
**Elección.** Desarrollo de mercados: ya tiene el producto y la población mayor aumenta. Es más arriesgado que la penetración, pero mucho menos que la diversificación.
**Segmento.** Residencias pequeñas con cocina propia. Quien **usa** el robot es la cocinera; quien **compra**, la dirección. A una se le habla de comodidad y a la otra, de ahorro.
**Posicionamiento.** «El robot que cuida»: texturas adaptadas y seguridad. Una sola idea, según la ley del enfoque.
**Concluye.** El precio, la distribución y la promoción deben decir lo mismo que ese posicionamiento.
* Las cuatro estrategias con un ejemplo correcto :: penetracion&productos?&mercados?&diversific
* Elige una y lo razona con riesgo o recursos :: riesgo|arriesg|ya tiene|conoce|crece
* Describe un segmento concreto :: segmento|dirig|residencia|familia|edad|jovenes|mayores
* Distingue usuario y comprador, o da criterios de segmentación :: compra|usa|psicograf|sociodemograf|socioeconom
* Posicionamiento en una idea clara :: posicion
% Producto actual o nuevo, mercado actual o nuevo: cuatro casillas.

? 25 11 d
Un pianista premiado da un concierto gratis en una estación a las 8 de la mañana. Casi nadie se para. Meses después llena un auditorio a 90 €. Explica con las 4 P y el público objetivo por qué cambia tanto el resultado.
= **Producto:** es el mismo, y excelente. Eso demuestra que un buen producto no basta.
**Distribución:** en la estación hay ruido y prisa; el auditorio está pensado para escuchar.
**Promoción:** en la estación nadie sabía quién era; el auditorio se anunció con su nombre y sus premios.
**Precio:** gratis hace pensar que vale poco; 90 € comunican calidad.
**Público objetivo:** personas que van al trabajo frente a personas que han elegido oír música.
**Concluye.** El valor depende también de cómo, dónde y a quién se ofrece. Las cuatro P deben ser coherentes entre sí y con el público. Si se quisiera acercar la música a la gente de la estación, habría que cambiar la hora, avisar y elegir piezas cortas.
* El producto es el mismo y no basta :: producto&(mismo|igual|no basta|excelente|buen)
* Lugar o distribución inadecuados :: lugar|distribucion|estacion|sitio
* Falta de promoción :: promocion|anunci|nadie sabia|no sabian|public
* El precio también comunica :: precio|gratis|90
* Público objetivo equivocado :: publico objetivo|publico|target|segmento
* Concluye que las P deben ser coherentes :: coheren|juntas|combin|encaj
% Mira qué cambia de un concierto a otro y qué sigue igual.

? 25 13,14 d
Un fabricante vende un collar con GPS para perros. Lleva cuatro años en el mercado, las ventas ya casi no crecen y hay diez marcas parecidas. Describe sus tres niveles de producto, di en qué fase de vida está y qué harías con el precio y la promoción.
= **Beneficio central:** tranquilidad, no perder al perro. **Producto real:** collar, localizador, batería, aplicación, marca y diseño. **Producto aumentado:** garantía, seguro y atención las 24 horas.
**Fase: madurez.** Señales: ventas que casi no crecen y muchos competidores parecidos.
**Precio:** medio y estable, con ofertas puntuales. Bajarlo mucho empezaría una guerra de precios.
**Promoción:** recordar la marca y dar motivos para cambiar: descuento por entregar el collar viejo.
**Además,** diferenciarse en el producto aumentado, donde es más difícil copiar, o buscar mercados nuevos, como ganado o personas mayores.
**Concluye.** Si no renueva el producto, lo siguiente es el declive.
* Beneficio central como necesidad, no como característica :: tranquil|segurid|no perder|encontrar
* Producto real y aumentado con ejemplos bien puestos :: real&aumentado&(garantia|seguro|atencion|servicio)
* Fase de madurez con dos señales :: madurez&(competid|marcas)&(ventas|crec)
* Precio adecuado a la fase :: precio
* Promoción de recuerdo o descuentos :: record|descuento|promocion|cupon
% ¿Qué compra de verdad quien compra este collar?

? 25 16,17 d
Una empresa lanza una bicicleta plegable muy ligera, sin nada igual en el mercado. ¿Fijarías el precio según el coste o según el valor? ¿Penetración o descremación? Justifícalo y di cuándo cambiarías.
= **Coste o valor.** Mejor según el **valor**: preguntar cuánto pagaría quien va en tren y sube la bici cada día. El coste marca el **suelo**, pero no dice cuánto está dispuesta a pagar la gente.
**Descremación.** Precio alto al principio, porque es innovadora y no hay sustitutos parecidos. Los primeros compradores miran menos el precio y ayudan a recuperar lo invertido.
**Cuándo cambiar.** Cuando lleguen imitadores o se agote ese primer grupo: bajar el precio poco a poco para llegar a más gente.
**Cuándo elegiría penetración.** Si fuera fácil de copiar o si producir mucho bajara mucho el coste, convendría entrar barato y ganar cuota deprisa.
**Concluye.** El precio alto debe acompañarse de tiendas especializadas y buen servicio; si no, no resulta creíble.
* Explica precio según valor frente a coste :: valor&coste
* El coste es el límite inferior :: suelo|minimo|por debajo|cubrir
* Elige descremación por ser novedosa y sin sustitutos :: descremac&(innova|nov|sustitu|unic|igual)
* Dice cuándo bajaría el precio :: competid|imitador|bajar|copi
* Contrasta con la penetración :: penetrac
% ¿Tiene sustitutos? ¿Quién la compraría primero?

? 25 18,19 d
Compara la distribución que conviene a: a) agua embotellada, b) lavadoras, c) relojes de 9.000 €. Explica el tipo de cobertura, un canal posible y para qué sirven los intermediarios.
= **a) Agua: intensiva.** En todos los sitios posibles, porque nadie va lejos a buscarla. Canal largo: fabricante, mayorista, bares y tiendas.
**b) Lavadoras: selectiva.** Algunas tiendas que sepan explicar, llevar e instalar. Canal corto: fabricante, cadena de electrodomésticos, cliente.
**c) Relojes: exclusiva.** Muy pocos puntos de venta, para controlar la imagen y el margen. Canal corto o tienda propia (directo).
**Intermediarios.** Reducen el número de tratos, acercan el producto, guardan existencias, informan y asumen riesgos. A cambio se quedan un margen y el fabricante pierde control.
**Concluye.** Decide sobre todo cómo compra el cliente: deprisa y cerca, comparando o buscando una experiencia.
* Agua: distribución intensiva :: agua&intensiva
* Lavadoras: selectiva :: lavadora&selectiva
* Relojes: exclusiva :: reloj&exclusiva
* Describe canales con intermediarios (mayorista, minorista) o directos :: mayorista|minorista|directo|corto|largo
* Función de los intermediarios :: intermediari&(reduc|acerc|riesgo|contact|inform|servicio|almacen)
% ¿Cuánto esfuerzo hará el cliente para encontrarlo?

? 25 20,21,22 d
Una empresa lanza un filtro de ducha que ahorra agua. Propón qué herramientas de promoción usarías antes de la compra, durante y después. Explica si usarías push, pull o las dos.
= **Antes: dar a conocer.** Pesa más la **publicidad** en redes, con el ahorro en euros al año, y las **relaciones públicas**: una noticia sobre la sequía en la que se hable del filtro.
**Durante: cerrar la compra.** Pesa más la **venta personal** en la ferretería, que resuelve la duda «¿servirá para mi ducha?». Ayuda una **promoción de ventas**: 10 % de descuento el primer mes.
**Después: confirmar y repetir.** Un correo (**marketing directo**) con el agua ahorrada y un aviso para cambiar el cartucho.
**Push y pull.** Las dos: **push** para que la ferretería lo exponga y lo recomiende, con margen y formación; **pull** para que la gente lo pida.
**Concluye.** Como es nuevo, el primer objetivo es informar. Recordar vendrá más adelante.
* Antes: publicidad o relaciones públicas, para dar a conocer :: antes&(publicidad|relaciones publicas)
* Durante: venta personal o promoción de ventas :: venta personal|vendedor|promocion de ventas|descuento
* Después: contacto que confirma o fideliza :: despues&(correo|directo|fidel|confirm|postventa|posventa|public)
* Distingue push (tiendas) y pull (consumidor) :: push&pull
* Dice cuál pesa más en cada momento, con motivo :: pesa|mas importante|sobre todo|porque|principal
% En cada momento, ¿qué necesita el cliente: saber que existe, decidirse o quedar tranquilo?

? 25 4,26 d
Un supermercado usa una tarjeta de fidelidad para saber qué compra cada familia. Quiere vender esos datos a una aseguradora. Explica qué ventajas tiene usar datos en marketing y qué problemas éticos ves.
= **Ventajas.** Conocer mejor al cliente (CRM) y encontrar patrones con muchos datos (big data) permite ofertas útiles, menos desperdicio y mejor atención.
**Problemas.** **Intimidad:** la familia dio sus datos para obtener descuentos, no para que una aseguradora deduzca su salud. **Uso distinto** del que se le explicó. Además puede perjudicarla, si le suben el seguro.
**Qué haría.** Pedir permiso claro, recoger solo lo necesario, usarlo para lo que se dijo y dejar borrarlo. No vender datos que identifiquen a personas.
**También por interés propio:** si se descubre, pierde confianza y clientes.
**Concluye.** Que algo se pueda hacer técnicamente no quiere decir que sea honrado. Aparte de la ética, hay normas de protección de datos que cumplir.
* Ventaja del CRM o del big data :: crm|big data|personaliz|conocer|oferta|patron
* Problema de intimidad o privacidad :: intimidad|privac
* Uso distinto del que se explicó o sin permiso :: permiso|consent|para que|otro fin|distinto|sin saber
* Propone una medida concreta :: pedir|limit|solo lo necesario|anonim|borrar|transparen|inform
* Habla de la confianza o del daño para la empresa :: confian|reputac|imagen|perder
% ¿Para qué dio el cliente sus datos?
`,String.raw`
? 26 4,11 d
En noviembre una imprenta repara una máquina por 2.400 € y pagará en febrero. También ha amortizado 6.000 € este año. Explica cómo afecta cada operación al resultado, al balance y a la caja de este año.
= **Reparación.** Resultado: gasto de 2.400 €, porque ha ocurrido este año (principio de **devengo**). Balance: una **deuda** de 2.400 € en pasivo corriente. Caja: nada hasta febrero.
**Amortización.** Resultado: gasto de 6.000 €, por el valor que pierden las máquinas. Balance: aumenta la amortización acumulada, que **resta** del activo no corriente. Caja: **nada**, ni ahora ni después; el dinero salió al comprar.
**Diferencia.** La reparación se pagará; la amortización, no.
**Concluye.** El beneficio baja 8.400 € antes de impuestos, y la caja de este año no cambia. Por eso beneficio y dinero no son lo mismo.
* Reparación: gasto de este año por devengo :: devengo|este ano&gasto
* Reparación: deuda o pasivo corriente :: deuda|pasivo|acreedor|debe
* Amortización: gasto que baja el resultado :: amortiz&(gasto|resultado|beneficio)
* Amortización: resta del activo :: resta|acumulada|activo|valor
* Ninguna de las dos cambia la caja este año :: caja|no (sale|se paga)|dinero|febrero
% Contesta por tres sitios: resultado, balance y caja.

? 26 12,13 d
Una empresa tiene muchas máquinas y un gran local, pero no puede pagar a sus proveedores este mes. ¿Está en suspensión de pagos o en quiebra? Explica la diferencia, qué ratio mirarías y tres medidas para salir.
= **Diferencia.** **Suspensión de pagos:** falta de **liquidez**. Tiene bienes que valen más que sus deudas, pero no dinero a tiempo. **Quiebra:** **insolvencia**. Debe más de lo que tiene. Aquí parece lo primero, si el local y las máquinas valen más que las deudas.
**Ratios.** Liquidez (activo corriente entre pasivo corriente): estará por debajo de 1 y el fondo de maniobra será negativo. Garantía (activo entre pasivo): si pasa de 1, no hay quiebra.
**Medidas.** Pasar deuda a largo plazo; vender y alquilar el local (lease-back); ampliar capital; cobrar antes a los clientes, con factoring.
**Concluye.** Hay que actuar pronto: pedir otro préstamo a corto plazo solo retrasa el problema. Legalmente, las dos situaciones pueden acabar en concurso de acreedores.
* Suspensión de pagos: falta de liquidez, con bienes suficientes :: liquidez|suspension
* Quiebra: debe más de lo que tiene :: quiebra|insolven
* Decide que el caso apunta a la suspensión de pagos :: suspension
* Usa el ratio de liquidez o el fondo de maniobra y el de garantía :: (ratio|fondo de maniobra)&(garantia|liquidez)
* Propone tres medidas correctas :: (largo plazo|refinanci|capital|vender|lease|factoring|cobrar)
% ¿Le faltan bienes o le falta dinero a tiempo?

? 26 14,15 d
Una joyería y un supermercado tienen la misma rentabilidad económica, un 12 %. Explica con el modelo DuPont cómo puede ser y qué debería vigilar cada uno. Después explica por qué la deuda puede subir la rentabilidad financiera.
= **DuPont.** Rentabilidad económica = **margen × rotación**. Joyería: margen 24 % y rotación 0,5. Supermercado: margen 2 % y rotación 6. Las dos dan 12 %.
**Qué vigilar.** La joyería, no bajar precios: vive del margen. El supermercado, vender sin parar y no tener género quieto: vive de la rotación.
**Deuda.** La rentabilidad financiera mide lo que ganan los socios sobre **su** dinero. Si el negocio rinde un 12 % y el banco cobra un 5 %, la diferencia se la quedan los socios: es el **apalancamiento**.
**El riesgo.** Si el negocio baja al 3 %, los intereses siguen siendo del 5 % y la deuda reduce la rentabilidad de los socios.
**Concluye.** La deuda multiplica lo bueno y lo malo.
* Margen por rotación :: margen&rotacion
* Ejemplo numérico que da 12 % en los dos casos :: 12
* Qué debe cuidar cada negocio :: joyeria&supermercado
* Deuda más barata que la rentabilidad: sube la financiera :: apalanc|interes&(menor|menos|barat|5)
* El efecto contrario si el negocio rinde menos :: riesgo|contrario|al reves|si (baja|rinde menos)
% ¿Cuánto gana en cada venta? ¿Cuántas veces vende?

? 26 16,17,20 d
Una empresa de barcos eléctricos necesita 300.000 € para una nave. Su endeudamiento es 0,65 y su liquidez, 1,1. Compara tres fuentes de financiación y recomienda una combinación.
= **Ampliar capital:** propia y externa. No se devuelve ni paga intereses, y baja el endeudamiento. Inconveniente: entran socios nuevos que deciden y cobran dividendos.
**Reservas:** propia e interna. Da independencia, pero quizá no haya suficiente y tiene coste de oportunidad.
**Préstamo a 15 años:** ajena y a largo plazo. Encaja con una nave, que dura muchos años. Pero su endeudamiento ya pasa de 0,6 y pagaría intereses.
**Recomendación.** La mayor parte con capital y reservas, y un préstamo pequeño a largo plazo. Nunca a corto plazo: con liquidez 1,1 no podría pagarlo.
**Concluye.** Conviene calcular el endeudamiento después de la operación y mirar los tipos de interés actuales en una fuente oficial.
* Interpreta el endeudamiento de 0,65 como alto :: 0\.65|endeud&(alto|elevad|supera|0\.6)
* Compara al menos tres fuentes con ventajas e inconvenientes :: capital&(reserva|autofinanc)&prestamo
* Las clasifica como propias o ajenas :: propi&ajen
* Descarta el corto plazo con motivo :: corto plazo
* Recomienda una combinación razonada :: recom|combin|mayor parte|propong|mejor
% Mira primero cuánto debe ya y cuánto dura lo que compra.

? 26 18,19 d
Explica con un ejemplo la diferencia entre leasing y renting, entre préstamo y crédito y entre factoring y descuento de efectos.
= **Leasing y renting.** Los dos son alquileres. En el **leasing** hay **opción de compra** al final: un panadero alquila un horno y puede quedárselo por un precio pequeño. En el **renting** no, pero suele incluir mantenimiento: una empresa cambia de furgonetas cada cuatro años.
**Préstamo y crédito.** **Préstamo:** recibes todo al principio y pagas intereses por todo. Para comprar el horno. **Crédito:** tienes un límite y pagas por lo que usas. Para meses con más gastos de los previstos.
**Factoring y descuento.** Los dos adelantan lo que te deben los clientes. En el **descuento**, si el cliente no paga, **respondes tú**. En el **factoring**, según el manual, el **riesgo** pasa a la empresa que compra las facturas; por eso cuesta más.
**Concluye.** En cada pareja hay una palabra que decide: compra, límite y riesgo.
* Leasing con opción de compra y renting sin ella :: leasing&renting&opcion
* Préstamo: todo al principio; crédito: límite y se paga por lo usado :: prestamo&credito&(limite|usa|dispone|dispuest)
* Factoring: el riesgo pasa a la otra empresa :: factoring&(riesgo|asume)
* Descuento: responde la empresa si no pagan :: descuento&(respond|devolver|no paga|riesgo)
* Da ejemplos adecuados :: ejemplo|horno|furgoneta|maquina|coche|local|factura
% Busca la palabra que separa a cada pareja.

? 26 23,25,26 d
Una directora elige siempre el proyecto que antes recupera el dinero. Explícale los límites del payback y qué aportan el VAN y la TIR. Di qué harías si el VAN y la TIR no coinciden al comparar dos proyectos.
= **Payback.** Mide en cuánto tiempo se recupera lo invertido. Es fácil y útil si preocupa la liquidez. **Dos límites:** trata igual un euro de hoy y uno de dentro de cinco años, e ignora lo que pasa **después** de recuperar.
**VAN.** Trae todos los flujos a euros de hoy y resta la inversión. Dice cuánto valor crea. Si es positivo, se acepta.
**TIR.** Es el interés que hace que el VAN sea cero. Se acepta si supera el coste del dinero.
**Si no coinciden.** Para un solo proyecto normal, dicen lo mismo. Al comparar dos de distinto tamaño, uno puede tener más TIR y menos VAN. Se prefiere el **VAN**, porque mide los euros que se ganan.
**Concluye.** Usa el payback como información extra sobre el riesgo, no como único criterio.
* Payback: tiempo para recuperar :: tiempo|plazo|recuper
* Límite 1: no tiene en cuenta el valor del dinero en el tiempo :: valor del dinero|euro (de )?hoy|tiempo&valor|actualiz|descuent
* Límite 2: ignora los flujos posteriores :: despues|posterior
* VAN y su criterio :: van&(positiv|mayor que cero|crea)
* TIR y su criterio :: tir&(coste|mayor|k|cero)
* En caso de discrepancia prefiere el VAN :: prefer|elegir|eleg|mejor el van|van
% ¿Qué pasa con el dinero que llega después de recuperar la inversión?
`);
