// Introducción a la empresa, manual 4: producción y logística. Mismas marcas que em-man1.js.
MAN[24]=String.raw`
# 1 | Producir
## 1.1 | Crear valor: cinco utilidades | 2
= Utilidad: lo que hace que un producto **satisfaga** una necesidad.
= Valor añadido: lo que vale el producto menos lo que costaron los factores **comprados** a otras empresas.
Producir no es solo fabricar. Una tarta de cumpleaños gana valor en cinco momentos:
- **De forma:** harina y huevos se convierten en tarta. Lo crea la **fabricación**.
- **De lugar:** llega a tu ciudad. Lo crean el **transporte** y la distribución.
- **De tiempo:** está lista el sábado, no el martes. Lo crea el **almacenaje**.
- **De posesión:** pasa a ser **tuya**. Lo crea la venta.
- **De información:** sabes que existe y qué lleva. Lo crea la **comunicación**.
? Una tienda abre las 24 horas. ¿Qué utilidad aumenta? :: La de tiempo: el producto está cuando se necesita.
? ¿Qué utilidad crea una etiqueta con los alérgenos? :: La de información.

## 1.2 | Tipos de procesos productivos | 3 | PEC 3
La pregunta clave es **cuántas unidades iguales** se hacen seguidas.
@ e4-proc
1. **Por proyectos:** uno o muy **pocos**, únicos y complejos. Un puente o un avión. Tardan mucho.
2. **Por lotes:** con las **mismas instalaciones** se hacen productos distintos, por tandas. Hay dos grandes tipos:
- **Job-shop:** mucha **variedad**, lotes pequeños y máquinas poco especializadas. Puede ser __a medida__, cuando una persona o un equipo hace todo el pedido, como un sastre. O __en batch__, cuando hay más operaciones y el cliente elige opciones de un catálogo, como una cocina con colores a elegir.
- **Flow-shop (en línea):** lotes **grandes** de pocos productos parecidos, con maquinaria especializada. Camisetas de tres colores.
3. **Continua:** siempre el **mismo** producto, sin parar. Una refinería o una fábrica de papel.
Al avanzar de la primera a la última aumentan el volumen, la **automatización** y la inversión. Baja la variedad.
**Joan Woodward** (1965) propuso antes otra clasificación: unitaria, lotes pequeños o grandes, en serie y continua. Tiene un problema: no está claro dónde acaba un lote pequeño y empieza uno grande.
! La diferencia entre **flow-shop** y **continua**: en flow-shop hay que **parar y preparar** la línea al cambiar de modelo.
+ Justifica con datos del caso: tamaño del lote, número de modelos, quién hace el pedido y si la línea se prepara de nuevo.
? Una imprenta hace invitaciones de boda distintas para cada pareja. ¿Qué proceso es? :: Por lotes, job-shop a medida.
? ¿Y la fábrica que solo produce cemento día y noche? :: Continuo.

## 1.3.1 | Productividad del trabajo | 3 | PEC 3
= Productividad: cuánto se produce **por cada unidad** de recurso. Mide lo bien que se usan los recursos.
$$ "Productividad del trabajo" = ["producción" / "horas trabajadas"] ;; "Horas" = "personas" × "horas por persona"
> Una panadería con 4 personas, 1.700 horas cada una, hace 13.600 panes.
> Horas: 4 × 1.700 = 6.800. Productividad: 13.600 / 6.800 = **2 panes por hora**.
Al año siguiente hay 5 personas y 17.850 panes. Horas: 8.500. Productividad: **2,1 panes por hora**.
**¿Cuánto ha cambiado?**
$$ "Variación" = ["valor nuevo" − "valor antiguo" / "valor antiguo"] × 100
> (2,1 − 2) / 2 × 100 = **+5 %**.
! **Producción no es productividad.** La producción subió un 31,25 %, pero con más gente. Cada hora rinde solo un 5 % más.
! Divide siempre entre el valor **antiguo**. Y no redondees a mitad: guarda cuatro decimales y redondea al final.
? Se produce un 20 % más con un 20 % más de horas. ¿Qué pasa con la productividad? :: Nada: se queda igual.
? ¿En qué unidades se expresa? :: En unidades de producto por hora trabajada, por ejemplo panes por hora.

## 1.3.2 | Productividad global | 2
La productividad **parcial** usa un solo factor. La **global** los usa todos. Como no se pueden sumar horas con kilos, se pasa todo a **euros**.
$$ "Productividad global" = ["valor de la producción en €" / "coste de todos los factores en €"]
> Un taller hace 10.000 velas y las vende a 6 €: **60.000 €**.
> Cera: 2.000 kg a 5 € = 10.000 €. Trabajo: 1.000 horas a 18 € = 18.000 €. Máquinas: 2.000 €. Total: **30.000 €**.
> Global: 60.000 / 30.000 = **2**. Cada euro gastado produce 2 € de valor.
Si sale **menos de 1**, el valor de lo producido no cubre su coste.
**En el formulario del examen** está escrita con letras:
$$ PG = [Q × P / CVT + CF + CK]
Arriba, cantidad por precio. Abajo, los costes variables totales, los fijos y **CK**, el **coste de capital**: lo que cuesta usar el dinero metido en la empresa. En el taller serían los 2.000 € de las máquinas.
? ¿Por qué la global se calcula en euros? :: Porque los factores tienen unidades distintas y hay que poder sumarlos.

## 1.4 | La calidad mejora la productividad: Deming | 2 | PEC 3
Antes se creía que había que **elegir**: o mucho, o bien hecho. **Deming** (Japón, 1950) dijo lo contrario.
= Reacción en cadena de Deming: mejorar la **calidad** lleva a más productividad y a más empleo.
@ e4-deming
Una fábrica de paraguas mejora la varilla que siempre se rompía:
1. **Menos errores** y menos paraguas que rehacer.
2. Bajan los **costes** y se pierden menos horas.
3. Sube la **productividad**.
4. Puede ofrecer mejor calidad a mejor precio y gana **mercado**.
5. Sigue en el negocio y crea **empleo**.
Si un paraguas se devuelve, se han gastado materiales y horas **para nada**. Por eso las devoluciones bajan la productividad real.
El manual cita también la **flexibilidad**: muchas empresas encuestadas por IWG (2019) dicen que trabajar en espacios flexibles mejoró su productividad.
? ¿Son la calidad y la productividad enemigas, según Deming? :: No. La calidad reduce errores y costes, y así aumenta la productividad.

## 1.5 | El ciclo de actividad | 2
Una empresa repite siempre el mismo recorrido: **dinero, mercancía, dinero**.
@ e4-ciclo
Una fábrica de mermelada compra fruta, la guarda, la cocina, vende los botes y los cobra. Con ese dinero compra más fruta.
Cuanto **más corto** es el ciclo, más veces se repite al año (más **giros**) y más rentable puede ser. Una panadería cobra en horas; una constructora, en años.
$$ "Beneficio" = "ingreso total" − "coste total"
? Dos empresas ganan 1 € por unidad y venden lo mismo cada vez, pero una completa el ciclo el doble de veces. ¿Cuál gana más? :: La que da más giros al año.

## 1.5.1 | Los costes | 3 | PEC 3
Un puesto de zumos:
- **Coste fijo (CF):** se paga **aunque no vendas nada**. El alquiler: 600 € al mes.
- **Coste variable (CV):** crece con lo que produces. Fruta y vasos: 1 € por zumo.
- **Coste total (CT):** la **suma** de los dos.
Con 300 zumos: CF 600 €, CV 300 €, CT **900 €**. Por unidad:
| Coste | Cómo se calcula | Con 300 zumos |
| Fijo medio (CFme) | CF / Q | 2 € |
| Variable medio (CVme) | CV / Q | 1 € |
| Total medio (Cme) | CT / Q | 3 € |
| Marginal (Cmg) | Lo que cuesta **uno más** | 1 € |
Si vendes 600 zumos, el CFme baja a 1 €. El alquiler se **reparte** entre más.
**Directos e indirectos.** Los **directos** se asignan claramente a un producto: las naranjas, al zumo de naranja. Los **indirectos** son de varios a la vez, como la luz del local, y hay que **repartirlos** con un criterio.
! Fijo no significa «que no cambia nunca». Significa que no depende de **cuánto produces**. El alquiler puede subir y sigue siendo fijo.
? ¿Qué coste baja siempre por unidad al producir más? :: El coste fijo medio, porque el mismo coste fijo se reparte entre más unidades.

## 1.5.2 | Los ingresos | 2
Con el zumo a 4 €:
- **Ingreso total (IT):** precio por cantidad. 300 × 4 = **1.200 €**.
- **Ingreso medio (Ime):** lo que entra **por zumo**. 1.200 / 300 = 4 €.
- **Ingreso marginal (Img):** lo que añade **uno más**. 4 €, si el precio no cambia.
- **Beneficio medio:** beneficio por unidad. (1.200 − 900) / 300 = **1 €**.
**¿Subir el precio da más ingresos?** Depende. Cobras más por cada zumo, pero vendes **menos**. Si la gente cambia fácilmente de puesto (demanda **elástica**), el ingreso baja. Si no puede escapar (demanda **inelástica**), sube.
? Subes el precio un 10 % y las ventas caen un 25 %. ¿Qué pasa con el ingreso? :: Baja: la demanda es elástica.

## 1.5.3 | El umbral de rentabilidad | 3 | PEC 3
= Umbral de rentabilidad (punto muerto): cantidad con la que **no se gana ni se pierde**. A partir de ahí hay beneficio.
Una escuela de surf paga 12.000 € fijos por temporada. Cada clase se cobra a 40 € y tiene 10 € de coste variable.
**La idea:** cada clase deja 40 − 10 = **30 €** para pagar lo fijo. Es el **margen** por unidad. ¿Cuántas clases hacen falta para juntar 12.000 €?
$$ Q^{*} = [CF / P − CV_{me}] = [12000 / 40 − 10] = 400 "clases"
@ e4-umbral
$$ "Beneficio" = (P − CV_{me}) × Q − CF
- Con **500** clases: 30 × 500 − 12.000 = **+3.000 €**.
- Con **300** clases: 30 × 300 − 12.000 = **−3.000 €**.
- **Umbral en euros:** 400 × 40 = 16.000 € de ventas.
- **Para ganar una cantidad:** súmala a los costes fijos. Para ganar 6.000 €: (12.000 + 6.000) / 30 = **600** clases.
! Si el resultado tiene decimales, redondea **hacia arriba**: 412,3 clases son 413. Con 412 aún pierdes.
! No restes el coste **total** medio. En el denominador va solo el **variable**.
+ Termina con una frase: «Vende 500, está por encima de 400 y gana 3.000 €».
? Sube el alquiler. ¿Qué pasa con el umbral? :: Sube: hay que vender más para cubrir más costes fijos.
? ¿Y si sube el precio y lo demás no cambia? :: Baja: cada unidad deja más margen.

# 2 | Planificar un proyecto: PERT
## 1.6 | Para qué sirve el PERT y la tabla de precedencias | 3 | PEC 3
= PERT: dibujo de un proyecto que dice **cuánto dura** como mínimo, qué tareas **no pueden retrasarse** y cuáles tienen margen.
Nació en la Marina de Estados Unidos hacia 1957. Hay un método hermano, el **CPM**. PERT trata las duraciones como inciertas y CPM como conocidas; hoy se usan juntos.
Cuatro pasos: lista de **actividades**, **precedencias**, dibujo del **grafo** y **tiempos**.
Ejemplo para todo el apartado: montar un mercadillo.
| Actividad | Qué es | Antes hay que acabar | Días |
| A | Pedir el permiso | – | 10 |
| B | Buscar los puestos | – | 4 |
| C | Diseñar el cartel | A | 6 |
| D | Repartir carteles | C | 3 |
| E | Montar los puestos | A y B | 5 |
| F | Inaugurar | D y E | 1 |
**Precedencia** es lo que tiene que estar **acabado** antes de empezar. No se montan puestos sin permiso ni sin puestos.
? ¿Qué pregunta te haces para llenar la columna de precedencias? :: «¿Qué tiene que estar terminado justo antes de empezar esta tarea?»

## 1.6.3 | El grafo y sus reglas | 2 | PEC 3
Cada **flecha** es una actividad. Cada **círculo** (nudo) es un momento: «ya está el permiso».
@ e4-pert
Reglas:
1. Un **solo** nudo inicial y un solo nudo final.
2. Se **numeran** seguidos, empezando por el 1.
3. Entre dos nudos solo puede haber **una** actividad.
= Actividad ficticia: flecha de **puntos** que dura **0**. No es una tarea; solo indica un «antes».
En el dibujo, f1 va del nudo 2 al 3. Dice que E necesita también que haya acabado **A**. Sin ella, el grafo diría que basta con B.
! Una actividad ficticia nunca «tarda». Si una pregunta dice que f1 dura una semana, es **falsa**.
? ¿Para qué sirve una actividad ficticia? :: Para mostrar una precedencia sin romper las reglas del dibujo.

## 1.6.4 | Tiempos early y last | 3 | PEC 3
En cada nudo se escriben dos números:
- **Early:** lo **antes** que se puede llegar.
- **Last:** lo más **tarde** que se puede llegar sin retrasar el final.
**Early: de izquierda a derecha, sumando.** Empieza en 0. Si llegan varias flechas, te quedas con el **mayor**, porque hay que esperar a la última.
> Nudo 3: por B llegas el día 4; por A y f1, el día 10. Early = **10**.
> Nudo 5: por D, 16 + 3 = 19; por E, 10 + 5 = 15. Early = **19**.
**Last: de derecha a izquierda, restando.** El último nudo copia su early. Si salen varias flechas, te quedas con el **menor**.
> Nudo 2: por C, 16 − 6 = 10; por f1, 14 − 0 = 14. Last = **10**.
$$ E_{j} = "máx" (E_{i} + d_{ij}) ;; L_{i} = "mín" (L_{j} − d_{ij})
Los seis nudos del mercadillo, con su cuenta:
- __Nudo 1, empezar.__ Early **0**. Last: el menor de 10 − 10 = 0 (por A) y 14 − 4 = 10 (por B), o sea **0**.
- __Nudo 2, permiso conseguido.__ Early: 0 + 10 = **10**. Last **10**, calculado arriba.
- __Nudo 3, permiso y puestos listos.__ Early **10**. Last: 19 − 5 = **14**.
- __Nudo 4, cartel diseñado.__ Early: 10 + 6 = **16**. Last: 19 − 3 = **16**.
- __Nudo 5, carteles repartidos y puestos montados.__ Early **19**. Last: 20 − 1 = **19**.
- __Nudo 6, mercadillo inaugurado.__ Early: 19 + 1 = **20**. Last: copia el early, **20**.
Mira el nudo 3: el permiso y los puestos están listos el día 10, pero se puede empezar a montar hasta el día 14 sin retrasar la inauguración. Por eso ese nudo tiene **margen** y los demás no.
El proyecto dura lo que dice el último nudo: **20 días**.
~ **I**da: **s**umo y me quedo el **mayor**. **V**uelta: **r**esto y me quedo el **menor**.
? En un nudo entran flechas que dan 12 y 17. ¿Cuál es el early? :: 17: hay que esperar a la que tarda más.
? ¿Cuánto vale el last del nudo final? :: Lo mismo que su early.

## 1.6.4 b | Holguras y camino crítico | 3 | PEC 3
= Holgura total: días que se puede **retrasar** una actividad sin retrasar el proyecto.
$$ H_{T} = L_{j} − E_{i} − d_{ij}
Last del nudo de **llegada**, menos early del nudo de **salida**, menos lo que **dura**.
| Actividad | Last de llegada | Early de salida | Días | Holgura |
| A | 10 | 0 | 10 | 0 |
| B | 14 | 0 | 4 | 10 |
| C | 16 | 10 | 6 | 0 |
| D | 19 | 16 | 3 | 0 |
| E | 19 | 10 | 5 | 4 |
| F | 20 | 19 | 1 | 0 |
= Camino crítico: las actividades con holgura **cero**, del principio al final. Aquí, **A-C-D-F**.
Es el camino **más largo**, y su duración es la del proyecto.
- ¿Se retrasa C dos días? El mercadillo se retrasa **dos días**.
- ¿Se retrasa E tres días? **No pasa nada**: tenía 4 de margen.
- ¿Quieres acabar antes? Acorta una tarea **crítica**. Acelerar E no sirve.
+ En la PEC salen frases de verdadero o falso. Calcula primero **todas** las holguras y justifica con un número.
! El camino crítico es el más **largo**, no el más corto. Es el tiempo mínimo del proyecto porque hay que hacerlo todo.
? ¿Reducir una actividad no crítica acorta el proyecto? :: No. Solo lo acorta actuar sobre las críticas.
? Una actividad con holgura 4 se retrasa 6 días. ¿Cuánto se retrasa el proyecto? :: 2 días.

# 3 | Logística
## 2 | Qué es la logística | 2
= Logística: que el producto esté en el **lugar**, el **momento** y la **cantidad** que se piden, al menor **coste** posible.
Una floristería el día de San Valentín:
- **Aprovisionamiento** (compra): que **lleguen** las rosas a la tienda.
- **Distribución** (venta): que cada ramo **salga** a su dirección.
Sus objetivos: ante todo, **satisfacer** al cliente; ser **flexible** y rápida; y no guardar de más.
Antes la logística era secundaria: todo lo que se fabricaba se vendía. Al haber más oferta que demanda, pasó a ser **estratégica**.
? ¿Cuál es el objetivo prioritario de la logística? :: Satisfacer la necesidad del cliente.

## 2.1 | Inventarios: tener mucho o poco | 3
= Inventario o stock: lo que la empresa tiene **almacenado**.
En una fábrica de lámparas hay tres clases:
- **Materias primas:** cable y metal por **transformar**.
- **Productos en curso:** lámparas **sin acabar**.
- **Productos terminados:** listas para **vender**.
**Tres costes que tiran en direcciones contrarias:**
- **De pedido:** transporte y gestión. Si pides mucho cada vez, haces **menos** pedidos y baja.
- **De almacenamiento:** alquiler, seguro, control. Si pides mucho, guardas más y **sube**.
- **De ruptura:** quedarte **sin existencias** y parar o perder ventas. Si guardas mucho, baja el riesgo.
Hay que buscar un equilibrio. De eso se ocupa el modelo de Wilson.
? Pasas de 12 pedidos al año a 4 más grandes. ¿Qué coste baja y cuál sube? :: Baja el de pedido y sube el de almacenamiento.

## 2.1.1 | El modelo de Harris-Wilson: idea y letras | 2
Responde a una pregunta: **¿cuánto pido cada vez** para que el coste total sea el menor? Lo creó Harris (1913) y lo difundió Wilson (1934).
Una tienda vende 3.600 mochilas al año. Cada pedido cuesta 50 €. Guardar una mochila un año cuesta 4 €.
| Letra | Qué es | En la tienda |
| D | Demanda anual | 3.600 |
| k | Coste de **hacer** un pedido | 50 € |
| g | Coste de **guardar** una unidad un año | 4 € |
| Q | Unidades por pedido | Se calcula |
| n | Pedidos al año | D / Q |
| t | Días que tarda el proveedor | 10 |
| Ss | Stock de **seguridad**, por si algo falla | 0 o 60 |
| Nm | Nivel medio en el almacén | Q / 2 + Ss |
| q | **Punto de pedido**: lo que queda al pedir | Se calcula |
**¿Por qué Q / 2?** El almacén empieza lleno (Q) y se vacía hasta 0. De media tiene la mitad.
**Supuestos:** todo se conoce de antemano, un solo producto, demanda **constante**, el proveedor tarda siempre lo mismo, cada pedido cuesta igual y todos son iguales. Es poco realista, pero ayuda a entender cómo funciona un almacén.
? ¿Qué diferencia hay entre Q y q? :: Q es cuánto pido. q es cuánto queda en el almacén cuando llamo al proveedor.

## 2.1.1 b | Wilson paso a paso | 3
$$ Q^{*} = √(2 × k × D / g)
**1. Cuánto pedir.** √(2 × 50 × 3.600 / 4) = √90.000 = **300 mochilas**.
**2. Cuántos pedidos.** 3.600 / 300 = **12** al año. Cada 360 / 12 = **30 días**.
**3. Punto de pedido.** Se venden 3.600 / 360 = 10 al día. El proveedor tarda 10 días: 10 × 10 = **100**. Cuando queden 100, se pide.
**4. Coste total.**
$$ CT = k × [D / Q] + g × ([Q / 2] + S_{s})
> Pedidos: 50 × 12 = 600 €. Almacén: 4 × 150 = 600 €. Total: **1.200 €**.
@ e4-wilson
En el óptimo, sin stock de seguridad, los dos costes son **iguales**. Sirve para comprobar.
**5. Con 60 mochilas de seguridad:**
- Q y n **no cambian**: 300 y 12.
- El punto de pedido **sube**: 100 + 60 = **160**.
- El coste de almacén sube: 4 × (150 + 60) = 840 €. Total: **1.440 €**.
@ e4-sierra
! El stock de seguridad **no entra** en la raíz.
! Usa los días que trabaja la empresa. El manual usa 360; si el enunciado dice 250, son 250.
? ¿Qué cambia al añadir stock de seguridad? :: El punto de pedido y el coste de almacenamiento. Q y el número de pedidos siguen igual.

## 2.2 | Just in Time | 3 | PEC 3
= Just in Time (JIT): producir **bajo pedido** y recibir las piezas justo cuando hacen falta, casi **sin almacén**. Lo extendió Toyota.
**El río de las existencias.** Imagina un barco (la empresa), el agua (el stock) y las rocas (los problemas).
@ e4-rio
- **Solución de siempre:** subir el agua. Con mucho stock no se notan ni las averías ni los proveedores lentos, pero **cuesta** dinero.
- **Solución JIT:** bajar el agua, **ver las rocas** y quitarlas.
**Qué exige:** proveedores **fiables** y cercanos, buena calidad y mucha organización.
**Cuándo es peligroso:** si dependes de **un solo** proveedor lejano o lento. Una pieza que falta para toda la fábrica.
> Una fábrica de pianos recibe tornillos cada dos días de cinco proveedores: JIT. El fieltro viene de un único taller que tarda seis semanas: mejor stock de seguridad mientras busca un segundo.
+ La respuesta que gana puntos suele ser **mixta**: JIT para unas piezas y stock de seguridad para otras, con el motivo de cada una.
? ¿Qué son las rocas del río? :: Los problemas que el exceso de stock esconde: averías, defectos, retrasos.

## 2.2 b | Calidad total y las 5 S | 2
= Calidad: lo que hace que un producto **satisfaga** al consumidor. La decide el **cliente**, no la empresa.
= Calidad total: **mejora continua** en todas las áreas para dar el mejor producto posible.
Cómo ha cambiado: el **artesano** hablaba con el cliente; la **fábrica** separó a quien piensa de quien ejecuta y solo revisaba defectos al final; desde fines del siglo XX, el cliente vuelve al **centro**.
**Las 5 S**, para ordenar un taller de bicicletas:
1. **Seiri, organización:** **tirar** lo que sobra. Fuera las llaves rotas.
2. **Seiton, orden:** un **lugar** para cada cosa. La silueta de cada herramienta en la pared.
3. **Seiso, limpieza:** **limpiar** y quitar la causa de la suciedad.
4. **Seiketsu, estandarizar:** **norma** visible para todos los días. Una lista a las 19:00.
5. **Shitsuke, disciplina:** **mantenerlo** y mejorar.
Resultado: un ambiente mejor y más **seguro**, más calidad y menos tiempo perdido.
~ **Sobra, sitio, suciedad, señal, seguir.** Cinco palabras con S, en orden.
! Seiri no es ordenar: es **separar** lo que sobra. Ordenar es Seiton.
? Pintas en el suelo dónde va cada carro. ¿Qué S es? :: Seiton, orden.
? ¿Quién determina la calidad? :: El cliente, según la satisfacción que obtiene.
`;
