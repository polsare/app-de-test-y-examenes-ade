// Chuleta de Introducción a la empresa: método, pistas, fórmulas, cifras, parejas y plan. Mismas marcas que los demás resúmenes.
// Las tablas de los apartados «Fórmulas» y «Cifras» generan además tarjetas de memoria.
// Fórmulas que da el formulario de la prueba. Se ven también en el simulacro y al hacer ejercicios.
const EMFORM=String.raw`Productividad parcial | $["producción"/"factor utilizado"]$
Productividad global | $["valor de la producción"/"coste total de los factores"]$
Productividad global, con letras | $[Q·P/CVT+CF+CK]$
Coste total | $CT=CF+CVT$
Coste variable total | $CVT=CV_{me}·Q$
Costes medios | $C_{me}=[CT/Q]$; $CF_{me}=[CF/Q]$; $CV_{me}=[CVT/Q]$
Ingreso total | $IT=P·Q$
Ingreso medio | $I_{me}=[IT/Q]$
Beneficio | $B=IT−CT$
Umbral de rentabilidad (punto muerto) | $Q^{*}=[CF/P−CV_{me}]$
Número de pedidos al año | $n=[D/Q]$
Nivel medio de existencias | $N_{m}=[Q/2]$
Coste total de inventario | $CT=g·[Q/2]+k·[D/Q]$
Volumen óptimo de pedido | $Q^{*}=√(2·k·D/g)$
Resultado de explotación | Ingresos de explotación − gastos de explotación
Resultado financiero | Ingresos financieros − gastos financieros
Fondo de maniobra (FM) | Activo corriente − pasivo corriente
Rentabilidad económica (ROI) | $[BAII/"activo total"]$
Rentabilidad financiera (ROE) | $["resultado del ejercicio"/"patrimonio neto"]$
VAN | $−A+[Q_{1}/(1+k)]+[Q_{2}/(1+k)^{2}]+…+[Q_{n}/(1+k)^{n}]$
Ratio de liquidez | $["activo corriente"/"pasivo corriente"]$
Ratio de disponibilidad | $["efectivo y equivalentes"/"pasivo corriente"]$
Ratio de garantía | $["activo total"/"pasivo total"]$
Ratio de endeudamiento | $["pasivo total"/"patrimonio neto + pasivo"]$
Rotación de ventas | $["ventas"/"activo total"]$
Margen de beneficio | $["beneficio neto"/"ventas"]·100$
Margen bruto | $["ventas − coste de ventas"/"ventas"]·100$`.split('\n').map(l=>l.split(' | '));
MAN[29]=String.raw`
# 1 | Cómo sacar los puntos
## Método 1 | El test con penalización: cuándo contestar | 3
Cada fallo resta **0,25 puntos**: eso está confirmado. Lo que no dice el aviso es cuánto suma un acierto ni cuántas opciones hay. Una casilla en blanco no suma ni resta.
**¿Conviene arriesgar?** Si cada acierto vale 1 y hay cuatro opciones:
- Sin tener ni idea: 1 de 4 a favor, 3 de 4 en contra. De media, ganas **0,06**. Casi nada.
- Si descartas **una** opción: de media ganas **0,17**. Merece la pena.
- Si descartas **dos**: ganas **0,375**. Contesta siempre.
! Si un acierto vale menos de 1 punto y el fallo sigue restando 0,25, cambia: con aciertos de 0,5, contestar a ciegas **resta**, y hay que descartar al menos una opción para quedar a cero. Lee las instrucciones.
+ Subraya **no**, **siempre**, **solo** y **todos** en el enunciado. La mitad de las trampas está ahí.
? ¿Qué haces si dudas entre dos opciones? :: Contestar: con dos descartadas, de media se gana.

## Método 2 | El caso: dato, concepto, decisión | 3
Un caso no se contesta con teoría suelta. Cada idea necesita **tres trozos**:
1. **Dato** del caso: «solo tiene un proveedor de pantallas y está en otro continente».
2. **Concepto** de la asignatura: «es un poder de negociación del proveedor alto».
3. **Decisión** o consecuencia: «conviene buscar un segundo y mantener stock de seguridad».
~ **DCD**: dato, concepto, decisión.
! Definir el DAFO sin colocar nada del caso vale muy poco. Y colocar datos sin decir **por qué**, también.
+ Termina con una recomendación clara. «Depende» solo vale si dices **de qué**.
? ¿Qué tres partes tiene cada idea en un caso? :: Un dato del enunciado, el concepto que lo explica y la decisión que se deriva.

## Método 3 | Los cálculos: fórmula, números, unidades, frase | 3
> Umbral = 12.000 / (40 − 10) = **400 unidades**. Si vende menos de 400 al año, pierde dinero.
Escribe la **fórmula** con palabras, sustituye, pon la **unidad** (€, %, unidades, días) y acaba con una frase.
**Comprueba siempre:**
- Umbral: con esas unidades, el beneficio da **cero**.
- Balance: las dos columnas **suman igual**.
- PERT: early y last del último nudo **coinciden**.
- Wilson: coste de pedir y de guardar salen **iguales**.
- Fondo de maniobra: las dos fórmulas dan **lo mismo**.
- VAN y TIR: si el VAN es positivo, la TIR supera a **k**.
? ¿Cómo compruebas un umbral de rentabilidad? :: Calculando el beneficio con esas unidades: tiene que ser cero.

## Tiempo | Las reglas del examen y los 90 minutos | 3
La prueba final del curso 2026-27 se hace en línea, entre el **16 y el 20 de enero de 2027**. Tú eliges cuándo empezar. Desde ese momento corren **90 minutos** y solo hay **un intento**.
**Dos partes, dos notas.** El test vale el **60 %** y el caso práctico, el **40 %**. Además, hay que sacar al menos un **4 en cada parte**.
> Test: 8. Caso: 3. La media sería 8 × 0,6 + 3 × 0,4 = **6**. Pero no se supera la prueba, porque el caso no llega a 4.
Por eso no sirve llevar solo el test. En el caso, contesta **algo en todas** las preguntas: un 4 se consigue sumando trozos.
**Qué puedes usar:** el formulario, la calculadora de Canvas y una hoja de cálculo de Google. Nada más: ni apuntes ni manuales.
**Qué pide el caso:** una parte con cálculos y otra con teoría. En las dos hay que **justificar**. Un número sin explicar o una respuesta de una línea no bastan.
Un reparto posible del tiempo:
| Parte | Minutos | Cómo |
| Leer todo | 4 | Marca los números del caso |
| Test, primera vuelta | 30 | Las seguras |
| Caso | 40 | Primero los cálculos, después la teoría |
| Test, segunda vuelta | 10 | Las que puedas reducir a dos |
| Repaso | 6 | Unidades, signos y preguntas del caso sin contestar |
? Sacas un 9 en el test y un 3,5 en el caso. ¿Superas la prueba? :: No. Hace falta un 4 como mínimo en cada parte.

## Errores | Los que más puntos cuestan | 3
Diez fallos con su ejemplo. Tapa lo que va después de «Bien» y corrígelo tú.
1. __Poner algo de fuera como fortaleza.__ Mal: «fortaleza: cada vez vienen más turistas». Eso pasa **fuera** del hotel. Bien: es una **oportunidad**. Fortaleza sería «estamos en primera línea de playa».
2. __Confundir PESTEL con Porter.__ Sube la luz: afecta a **todas** las empresas, es PESTEL. Abren otra panadería en tu calle: afecta a **tu sector**, es Porter.
3. __Escribir la decisión en el DAFO.__ Mal: «debilidad: abrir una tienda en internet». Bien: «no vendemos por internet». El DAFO recoge **hechos**. Lo que harás va en el CAME.
4. __Llamar sustitutivo a otra marca.__ Para un café, otra marca de café es un **competidor**. El sustitutivo es el té: cubre la misma necesidad con **otro producto**.
5. __Dividir la variación entre el dato nuevo.__ Pasas de 200 a 250 pedidos. Mal: 50 / 250 = 20 %. Bien: 50 / **200** = 25 %.
6. __Coger la menor en el PERT al ir hacia delante.__ A un nudo llegan dos tareas: una acaba el día 8 y otra el 12. Hasta el 12 no puedes seguir, así que el early es **12**, el mayor. Hacia atrás, al revés: el menor.
7. __No partir la deuda.__ Un préstamo de 30.000 € que se devuelve en tres años a partes iguales no va entero a largo plazo: **10.000 €** son pasivo corriente y 20.000 €, no corriente.
8. __Restar la amortización en los flujos de caja.__ Cobras 20.000 €, pagas 12.000 € y amortizas 3.000 €. El flujo es **8.000 €**: la amortización no sale del banco.
9. __Usar el beneficio neto en la rentabilidad económica.__ Con BAII de 12.000 €, beneficio neto de 7.000 € y activo de 100.000 €, la económica es **12 %**, no 7 %.
10. __Olvidar el valor residual o la fianza en el último año.__ Si al terminar vendes la máquina por 2.000 €, el último flujo lleva **2.000 € más**.

# 2 | Qué hago si me piden…
## Pistas 1 | Del enunciado al método: teoría | 3
Cada pista dice qué hacer y termina con una respuesta corta de muestra. En el examen, desarróllala con los datos de tu caso.
### Elegir forma jurídica (Manual 1)
Repasa cuatro cosas en este orden: cuántos **socios** hay, cuánto **riesgo** aceptan, cuánto **dinero** tienen e **impuestos**.
> «Son tres amigas, van a pedir un préstamo y no quieren arriesgar sus casas. Propongo una **SL**: limita la responsabilidad a lo aportado y el capital mínimo es bajo. Aviso: el banco puede pedirles un aval personal.»
### Describir el negocio (Manual 1)
Usa el **canvas** y pasa por sus nueve bloques. Empieza por el cliente y por lo que le ofreces: el resto sale de ahí.
> «Escuela de surf. Clientes: familias en vacaciones. Propuesta de valor: aprender en una semana con grupos de cuatro. Ingresos: cursos y alquiler de tablas. Costes: monitores y seguro.»
### Clasificar una situación del entorno (Manual 2)
Haz tres preguntas: ¿afecta a todas las empresas o a mi sector? ¿Qué **factor** o qué **fuerza** es? ¿Me ayuda o me perjudica?
> «Suben los tipos de interés. Afecta a todas: entorno **general**, factor **económico**. A una constructora le perjudica, porque sus clientes compran con hipoteca: **amenaza**.»
### Decir si un sector es atractivo (Manual 2)
Valora las **cinco fuerzas** de Porter con alta, media o baja, y di siempre por qué. Cuanto más fuertes son, menos se gana.
> «Bares de una calle turística: rivalidad alta (hay veinte), entrada fácil, clientes que cambian sin coste. Con tres fuerzas altas, el sector es **poco atractivo** salvo que el bar se diferencie.»
### Nivel de responsabilidad social (Manual 2)
Mira qué mueve la acción según Carroll: **ganar** dinero (económica), cumplir la **ley** (legal), hacer lo **correcto** sin que obligue la ley (ética) o un **regalo** a la sociedad (filantrópica).
> «La empresa paga a sus proveedores pequeños antes de lo que marca la ley: **ética**. Además dona material a un colegio: **filantrópica**.»
### Misión, visión y valores (Manual 3)
La misión es a qué te dedicas **hoy**. La visión, dónde quieres estar **mañana**. Los valores, **cómo** te comportas.
> «Misión: alquilar bicis a quien visita la ciudad. Visión: ser en cinco años la forma normal de moverse por el centro. Valor: seguridad, ninguna bici sale sin revisar.»
### Corregir un DAFO (Manual 3)
Pregunta dos cosas de cada frase: ¿está **dentro** o **fuera** de la empresa? ¿**Ayuda** o **perjudica**?
> «"Un competidor ha cerrado" estaba en fortalezas. Es de fuera y ayuda: va a **oportunidades**.»
### Pasar del DAFO a la acción (Manual 3)
Es el **CAME**: corregir debilidades, afrontar amenazas, mantener fortalezas y explotar oportunidades.
> «Debilidad: solo una persona sabe usar el horno. **Corregir**: formar a otra este trimestre.»
### Proponer una estructura (Manual 3)
Si es pequeña, **lineal**. Si crece y necesita especialistas, **funcional**. Nombra siempre un inconveniente.
> «Son seis personas y manda la dueña: estructura **lineal**, rápida y clara. Inconveniente: todo depende de ella.»
### Tipo de proceso productivo (Manual 4)
Pregunta cuántas unidades **iguales** se hacen **seguidas**.
> «Muebles a medida, uno distinto cada vez: por lotes, **job-shop**. Camisetas en tres colores, parando la línea para cambiar de color: **flow-shop**. Cemento día y noche: **continua**.»
### Tener stock o trabajar con JIT (Manual 4)
Mira **cada proveedor** por separado: ¿está cerca?, ¿cumple?, ¿hay otro que lo sustituya?
> «La fruta viene de una cooperativa a 5 km cada mañana: **JIT**. Los envases los hace un único fabricante en otro país: mejor un **stock de seguridad**.»
### Crecer (Manual 5)
Es la matriz de **Ansoff**. Dos preguntas: ¿el **producto** es nuevo? ¿El **mercado** es nuevo?
> «Una heladería abre en otra ciudad con los mismos helados: producto actual y mercado nuevo, **desarrollo del mercado**.»
### Público objetivo (Manual 5)
Descríbelo con **tres criterios** y distingue a quien **usa** de quien **compra**.
> «Mochilas escolares. Usan: niños de 6 a 10 años. Compran: familias urbanas, de renta media, que buscan que dure más de un curso.»
### Elegir la promoción (Manual 5)
Piensa en qué **etapa** está el cliente: antes de comprar, en el momento o después.
> «Nadie conoce la marca: **publicidad** en redes. Duda en la tienda: **muestra** gratis. Ya compró: correo con un descuento para que vuelva.»

## Pistas 2 | Del enunciado al método: cálculos | 3
Cada pista lleva una cuenta pequeña. Tápala, hazla y comprueba.
### Mejor ubicación (Manual 1)
Multiplica el **peso** de cada factor por la **nota** de cada local, suma y elige el que saque **más**.
> Pesos: clientes 0,6 y alquiler 0,4. Local A (notas 8 y 5): 4,8 + 2 = 6,8. Local B (6 y 9): 3,6 + 3,6 = **7,2**. Se elige B.
### Productividad y su cambio (Manual 4)
Divide lo producido entre las horas. Para el cambio: (nueva − vieja) / **vieja**.
> 600 panes en 40 horas son 15 por hora. Con 720 panes en 45 horas, 16. Sube (16 − 15) / 15 = **6,7 %**.
### Cuántas vender para no perder (Manual 4)
Es el **umbral**: costes fijos entre lo que deja cada unidad, $CF/(P−CV_{me})$.
> Fijos 9.000 €, precio 50 €, variable 20 €. Cada venta deja 30 €: 9.000 / 30 = **300 unidades**.
### Beneficio con Q unidades (Manual 4)
Lo que deja cada unidad por las que vendes, menos los fijos: $(P−CV_{me})·Q−CF$.
> Con los datos anteriores y 400 unidades: 30 × 400 − 9.000 = **3.000 €**. Son las 100 que pasan del umbral, a 30 € cada una.
### Duración de un proyecto (Manual 4)
Haz el PERT hacia delante. La duración es el **early del último nudo**.
> Dos caminos: uno tarda 14 días y otro 20. El proyecto dura **20**, porque hay que terminar los dos.
### ¿Afecta un retraso? (Manual 4)
Compáralo con la **holgura**: last final − early inicial − duración.
> Last final 14, early inicial 0, duración 10: holgura **4**. Un retraso de 3 días no se nota. Uno de 6 alarga el proyecto **2**.
### Cantidad de pedido (Manual 4)
Es la fórmula de Wilson: $√(2·D·k/g)$. D es la demanda del año, k lo que cuesta **hacer** un pedido y g lo que cuesta **guardar** una unidad un año.
> D = 1.000, k = 20 € y g = 4 €: raíz de 10.000 = **100 unidades**. Son 1.000 / 100 = 10 pedidos al año.
### Cuándo pedir (Manual 4)
Lo que gastas mientras **llega** el pedido, más el stock de seguridad.
> Gastas 20 al día, tarda 5 días y guardas 30 por si acaso: 20 × 5 + 30 = **130**. Cuando queden 130, pides.
### ¿Puede pagar a corto plazo? (Manual 6)
Resta y divide: fondo de maniobra **AC − PC** y liquidez **AC / PC**.
> AC 30.000 € y PC 20.000 €: fondo de maniobra **10.000 €** y liquidez **1,5**. Puede pagar, y está entre 1 y 2.
### ¿Está muy endeudada? (Manual 6)
Divide el **pasivo** entre el total de neto y pasivo.
> 60.000 / 100.000 = **0,6**. De cada 100 €, 60 son prestados. Está en el límite alto de lo recomendado (0,5 a 0,6).
### ¿Es rentable? (Manual 6)
Dos miradas. Económica: **BAII / activo**, lo que rinde el negocio. Financiera: **beneficio neto / patrimonio neto**, lo que rinde para los socios.
> BAII 12.000 €, activo 100.000 €: **12 %**. Beneficio neto 6.000 €, patrimonio neto 40.000 €: **15 %**.
### ¿Por qué ha subido la rentabilidad? (Manual 6)
Descomponla con **DuPont**: margen × rotación × apalancamiento, y mira cuál ha cambiado.
> Con esos datos y ventas de 120.000 €: margen 5 %, rotación 1,2 y apalancamiento 2,5. 5 × 1,2 × 2,5 = **15 %**. Si el año pasado el margen era 4 %, la subida viene de ganar **más en cada venta**.
### ¿Invierto? (Manual 6)
Escribe los **flujos**, calcula el **VAN** y compara la **TIR** con k. Se invierte si el VAN es positivo.
> Inviertes 10.000 € y recibes 4.000, 4.000 y 5.000 €, con k del 5 %. VAN = **1.756,83 €**. TIR = 13,8 %, mayor que 5 %. Se acepta.

# 3 | Fórmulas y cifras
## Formulario | Qué te dan en el examen y qué no | 3
Tendrás delante estas fórmulas. No gastes tiempo en memorizarlas: practica **cuál usar y con qué datos**.
| Qué | Fórmula |
${EMFORM.map(f=>`| ${f.join(' | ')} |`).join('\n')}
**Lo que NO está y tienes que saber:**
- **PERT:** early, last, holguras y camino crítico. No aparece nada.
- **Punto de pedido:** consumo al día × días que tarda el proveedor + stock de seguridad.
- **Stock de seguridad en el coste:** el formulario trae el caso sin él. Si lo hay, el almacén cuesta $g·([Q/2]+S_{s})$.
- **Cantidad para ganar un beneficio concreto:** (costes fijos + beneficio) / (precio − coste variable medio).
- **Variación en porcentaje:** (nuevo − antiguo) / antiguo × 100.
- **TIR y plazo de recuperación.** Solo está el VAN.
- **Apalancamiento:** activo / patrimonio neto. Hace falta para descomponer el ROE.
- **Qué valores son buenos** en cada ratio y **cómo se interpretan**. En el caso no basta con el número: hay que explicarlo.
**Tres nombres que despistan:**
- **CK** es el **coste de capital**: lo que cuesta usar el dinero invertido. Solo sale en la productividad global.
- **CT** aparece dos veces. En producción es el coste **total de producir**; en inventario, el coste de **pedir y guardar**.
- **Q** también cambia: unidades vendidas en el umbral, tamaño del pedido en el inventario y **flujo de caja** en el VAN.
! El formulario usa el beneficio **neto** en el margen. Para descomponer el **ROI** el margen se calcula con el **BAII**; para el **ROE**, con el neto.
? ¿Qué parte del PERT viene en el formulario? :: Ninguna: hay que saber hacerlo.

## Hoja de cálculo | VAN, TIR y Wilson en la hoja de Google | 3
Está permitida, y evita errores de cuentas. Practica estas tres cosas antes del examen, en tu propia cuenta.
Escribe la inversión y los flujos en una columna, la inversión con signo **menos**: en A1, −10000; en A2, 4000; en A3, 4000; en A4, 5000.
- **VAN** con un 5 %: **=VNA(5%;A2:A4)+A1**. Sale 1.756,83.
- **TIR:** **=TIR(A1:A4)**. Sale 13,8 %. Si ves «14 %» o «0,14», añade decimales.
- **Pedido óptimo:** **=(2*50*3600/4)^0,5**. Sale 300. Elevar a 0,5 es hacer la raíz.
! No metas la inversión **dentro** de VNA. Esa función trata el primer número como si llegara dentro de un año, y el VAN sale mal. La inversión se suma fuera.
+ Si tu hoja está en inglés, los nombres son **NPV** e **IRR**.
En la respuesta del caso no basta con el resultado. Escribe la **fórmula**, los **números** que has metido y una **frase** con lo que significa.
? ¿Por qué se escribe =VNA(5%;A2:A4)+A1 y no =VNA(5%;A1:A4)? :: Porque la inversión se paga hoy y no hay que descontarla.

## Fórmulas 1 | Producción | 3
| Qué | Fórmula |
| Productividad del trabajo | $"producción"/"horas"$ |
| Productividad global | $"valor de lo producido"/"valor de los factores"$ |
| Variación porcentual | $("nueva"−"antigua")/"antigua"·100$ |
| Coste total | $CT=CF+CV$ |
| Coste medio | $CT/Q$ |
| Umbral de rentabilidad | $CF/(P−CV_{me})$ |
| Beneficio | $(P−CV_{me})·Q−CF$ |
| Early de un nudo | El mayor de (early anterior + duración) |
| Last de un nudo | El menor de (last siguiente − duración) |
| Holgura total | Last final − early inicial − duración |
| Pedido óptimo de Wilson | $√(2·D·k/g)$ |
| Número de pedidos | $D/Q$ |
| Existencias medias | $Q/2+"stock de seguridad"$ |
| Punto de pedido | Consumo diario × plazo + stock de seguridad |

## Fórmulas 2 | Finanzas | 3
| Qué | Fórmula |
| Ecuación fundamental | Activo = neto + pasivo |
| Fondo de maniobra | $AC−PC$, o bien $N+PNC−ANC$ |
| Disponibilidad | $"efectivo"/PC$ |
| Liquidez | $AC/PC$ |
| Garantía | $"activo"/"pasivo"$ |
| Endeudamiento | $"pasivo"/("neto"+"pasivo")$ |
| Rentabilidad económica | $BAII/"activo"·100$ |
| Rentabilidad financiera | $"beneficio neto"/"neto"·100$ |
| Margen de explotación (para el ROI) | $BAII/"ventas"$ |
| Margen de beneficio (para el ROE) | $"beneficio neto"/"ventas"·100$ |
| Margen bruto | $("ventas"−"coste de ventas")/"ventas"·100$ |
| Rotación | $"ventas"/"activo"$ |
| Apalancamiento | $"activo"/"neto"$ |
| Flujo de caja | Cobros − pagos |
| Capitalizar | $C_n=C_0·(1+i)^n$ |
| Actualizar | $C_0=C_n/(1+i)^n$ |
| VAN | $−A+[Q_1/1+k]+[Q_2/(1+k)^2]+…$ |
| TIR | El k que hace VAN = 0 |

## Cifras 1 | Formas jurídicas y tamaño | 3
| Qué | Cifra |
| Capital mínimo de una SL | 1 € (el manual dice 3.000 €; cambió en 2022) |
| Capital mínimo de una SA | 60.000 € |
| Desembolso inicial de una SA | 25 % |
| Microempresa | Menos de 10 personas y hasta 2 millones € |
| Pequeña empresa | Menos de 50 personas y hasta 10 millones € |
| Mediana empresa | Menos de 250 personas y hasta 50 millones € de ventas |
| Sociedad laboral: máximo por socio | Un tercio del capital |
| Cooperativa de primer grado | Mínimo 3 socios |
| Impuesto de sociedades, tipo general | 25 % |
| Reserva legal | 10 % del beneficio hasta el 20 % del capital |

## Cifras 2 | Valores de los ratios | 3
| Ratio | Valores orientativos |
| Disponibilidad | 0,1 a 0,5 |
| Liquidez | 1 a 2 |
| Garantía | 1,5 a 2,5 |
| Endeudamiento | 0,5 a 0,6 |

## Cifras 3 | Quién dijo qué | 3
| Idea | Autor |
| El empresario asume el riesgo | Cantillon y Knight |
| El empresario aporta el capital | Smith |
| El empresario es el cuarto factor | Marshall |
| El empresario decide | Simon |
| El empresario lidera | Bennis y Schein |
| El empresario innova; destrucción creativa | Schumpeter |
| Tecnoestructura | Galbraith |
| Lienzo de modelo de negocio | Osterwalder y Pigneur |
| Cinco fuerzas, cadena de valor, rombo | Porter |
| Pirámide de la responsabilidad social | Carroll |
| La responsabilidad es aumentar el beneficio | Friedman |
| Impuesto a la externalidad | Pigou |
| Negociar si hay derechos claros | Coase |
| Funciones de la administración | Fayol |
| Pirámide de necesidades | Maslow |
| Factores higiénicos y motivadores | Herzberg |
| Teorías X e Y | McGregor |
| Expectativas | Vroom |
| Dirección por objetivos | Drucker |
| Malla de liderazgo | Blake y Mouton |
| Cuadro de mando integral | Kaplan y Norton |
| Reacción en cadena de la calidad | Deming |
| Pedido óptimo | Wilson |
| Matriz producto-mercado | Ansoff |
| Leyes de la mente, la percepción y el enfoque | Ries y Trout |
| Las 4 P | McCarthy |
| Las 4 P digitales | Mootee |

# 4 | Lo que se confunde
## Parejas 1 | La empresa y la dirección | 3
- __Inventar e innovar.__ Inventar es tener la idea. Innovar es que **llegue al mercado** o se use. Un prototipo de bici plegable en un garaje es un invento. Cuando se vende, es una innovación.
- __Shareholder y stakeholder.__ El primero es solo el **accionista**. El segundo, **cualquiera a quien afecte** la empresa: plantilla, vecinos, proveedores y también accionistas.
- __Entorno general y específico.__ El general afecta a **todas** las empresas, como una subida del IVA. El específico, a **tu sector**, como un proveedor de harina que cierra.
- __Sustitutivo y competidor.__ El competidor vende **lo mismo** que tú. El sustitutivo cubre la necesidad **de otra manera**. Para una línea de autobús, otra compañía de autobús es competidora. El tren es sustitutivo.
- __Responsabilidad ética y filantrópica.__ La ética es **cómo trabajas**: no comprar a talleres que explotan a la gente. La filantrópica es un **regalo añadido**: pagar una pista deportiva al barrio.
- __Misión y visión.__ La misión es lo que haces **hoy**: «reparamos móviles en una hora». La visión, lo que quieres ser **mañana**: «ser la cadena de reparación más conocida del país».
- __Formación y desarrollo.__ La formación sirve para el puesto **actual**: un cajero aprende el nuevo programa de cobro. El desarrollo prepara para el **futuro**: ese cajero aprende a llevar equipos para ser encargado.
- __Autoridad funcional y staff.__ El jefe funcional **manda** en su especialidad: el de calidad puede parar la línea. El staff solo **aconseja**: la abogada recomienda, pero no decide.
- __Factor higiénico y motivador.__ El higiénico solo **evita el malestar**: un sueldo correcto o una silla cómoda. El motivador **da ganas** de trabajar: un reto, un reconocimiento.
~ Lee solo la primera parte de cada línea y di tú la diferencia con otro ejemplo.

## Parejas 2 | Producción, marketing y finanzas | 3
- __Coste fijo e indirecto.__ Son dos preguntas distintas. Fijo: ¿**cambia con la cantidad**? No. Indirecto: ¿sé **a qué producto** va? No. El alquiler del obrador es las dos cosas. La luz del horno que hornea de todo es variable e indirecta.
- __Job-shop y flow-shop.__ Job-shop: mucha **variedad** y lotes pequeños, como una imprenta. Flow-shop: mucha **cantidad** y pocos modelos, como una línea de coches.
- __Nudo y actividad.__ La actividad es la **flecha** y gasta tiempo: «diseñar el cartel, 6 días». El nudo es el **círculo** y solo marca un momento: «cartel terminado».
- __Punto de pedido y pedido óptimo.__ El punto de pedido dice **cuándo**: al quedar 130 unidades. El óptimo dice **cuánto**: de 100 en 100.
- __Promoción y promoción de ventas.__ La primera es **toda** la P de comunicación. La segunda es una parte: **descuentos y muestras** por poco tiempo, como un 2 × 1.
- __Push y pull.__ Push **empuja a la tienda** para que venda tu producto: le das más margen. Pull **convence al consumidor** para que lo pida: un anuncio en televisión.
- __Extensión de línea y de marca.__ Línea: un producto **parecido**, como un yogur de sabor nuevo. Marca: **otra categoría**, como una marca de yogures que saca cremas para la piel.
- __Gasto y pago.__ El gasto se apunta cuando **ocurre**. El pago, cuando **sale el dinero**. Reparas la furgoneta en diciembre y pagas en febrero: gasto de diciembre, pago de febrero.
- __Financiación externa y ajena.__ Externa: viene **de fuera** de la empresa. Ajena: hay que **devolverla**. Lo que pone un socio nuevo es externo, pero **propio**, porque no se devuelve. Un préstamo es externo y ajeno.
- __Liquidez y solvencia.__ Liquidez: pagar lo que vence **a corto plazo**. Solvencia: poder con **todas** las deudas. Quien tiene tres pisos y 20 € en el banco es solvente, pero no tiene liquidez.
- __Leasing y renting.__ En los dos pagas una cuota por usar un bien. El leasing lleva **opción de compra** al final. El renting suele incluir mantenimiento y al acabar se devuelve.
- __VAN y TIR.__ El VAN son **euros**: cuánto ganas de más, en dinero de hoy. La TIR es un **porcentaje**: qué rentabilidad da el proyecto, para compararla con k.

## Falsos | Frases que suenan bien y son falsas | 3
Un test suele disfrazar estas frases con otros nombres. Fíjate en la palabra que las estropea.
- __«Más producción es más productividad.»__ Depende de los **recursos** usados. Si haces el doble de sillas con el triple de horas, produces más y tu productividad baja.
- __«Con una SL nunca pierdo mi casa.»__ El banco puede pedir un **aval** personal. Si lo firmas y la SL no paga, respondes tú.
- __«La RSC es cumplir la ley.»__ Empieza donde **acaba** la ley. Pagar el salario mínimo es una obligación. Pagar por encima para que nadie viva justo es responsabilidad social.
- __«Un sector con fuerzas intensas es muy rentable.»__ Al revés: cuanto más fuertes, **menos** se gana. Si hay veinte bares iguales en la calle, todos bajan precios.
- __«El sueldo siempre motiva.»__ Para Herzberg solo **evita** la insatisfacción. Un sueldo malo enfada, pero uno bueno no basta para que alguien se entusiasme.
- __«La actividad crítica es la más larga.»__ Es la que tiene holgura **cero**. Una tarea de un día puede ser crítica si todo lo demás espera por ella.
- __«El JIT siempre es mejor.»__ Falla con un proveedor **único** o lejano. Si un barco se retrasa, la fábrica se para.
- __«Marketing es publicidad.»__ La publicidad es una parte de **una** de las cuatro P. Elegir el precio o dónde se vende también es marketing.
- __«El mejor producto siempre gana.»__ Gana el mejor **percibido**. En una cata a ciegas puede ganar una marca que casi nadie compra.
- __«Si hay beneficio, hay dinero en el banco.»__ Puede no haber **cobrado**. Vendes 10.000 € en diciembre y te pagan en marzo: hay beneficio y la cuenta sigue vacía.
- __«Cuanta más liquidez, mejor.»__ Por encima de 2 puede haber dinero **parado**, que rendiría más invertido.
- __«La autofinanciación es gratis.»__ Tiene **coste de oportunidad**: ese beneficio podría haberse repartido o invertido en otra cosa.
- __«El proyecto que antes se recupera es el mejor.»__ El payback **no mira** lo que viene después. Uno que se recupera en 2 años y no da nada más puede ser peor que otro que tarda 3 y sigue dando dinero hasta el 10.

# 5 | Plan
## Plan | De cero al examen | 3
| Fase | Qué haces | Cuándo pasas a la siguiente |
| 1. Entender | El resumen de un manual y su explicación donde te pierdas | Puedes contarlo con otro ejemplo tuyo |
| 2. Fijar | Tarjetas y test de ese manual | 80 % de aciertos |
| 3. Hacer | Ejercicios de los manuales 4 y 6 con papel | Te salen sin mirar |
| 4. Mezclar | Global y casos | Eliges la herramienta en 10 segundos |
| 5. Simular | Exámenes de 90 minutos con reloj, usando solo el formulario | Dos seguidos con más de 6 en cada parte |
| 6. La víspera | Esquemas, fórmulas y ratios | |
+ Orden: manuales 1, 2, 3 y 5, y después 4 y 6. Los dos últimos llevan los cálculos: dales más días y repítelos.
! Reconocer una respuesta no es saber escribirla. Contesta las preguntas abiertas **escribiendo**.
`;
