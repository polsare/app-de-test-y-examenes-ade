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
1. Poner algo de **fuera** como fortaleza o debilidad.
2. Confundir PESTEL (todos) con Porter (tu sector).
3. Escribir la **decisión** en el DAFO en lugar del hecho.
4. Llamar **sustitutivo** a otra marca del mismo producto.
5. Calcular la variación dividiendo entre el dato **nuevo**.
6. En PERT, coger la menor al ir hacia delante. Es la **mayor**.
7. No **partir** la deuda entre corto y largo plazo.
8. Restar la amortización en los **flujos de caja**.
9. Usar el beneficio **neto** en la rentabilidad económica.
10. Olvidar el **valor residual** o la fianza en el último año.

# 2 | Qué hago si me piden…
## Pistas 1 | Del enunciado al método: teoría | 3
| Si te piden… | Haz | Manual |
| Elegir forma jurídica | Socios, riesgo, dinero, impuestos | 21 |
| Describir el negocio | Canvas: los nueve bloques | 21 |
| Clasificar situaciones del entorno | General o específico; factor o fuerza; oportunidad o amenaza | 22 |
| Decir si el sector es atractivo | Cinco fuerzas: alta, media o baja, y conclusión | 22 |
| Nivel de responsabilidad social | Carroll: ¿ganar, ley, correcto o regalo? | 22 |
| Misión, visión y valores | Hoy, mañana, cómo | 23 |
| Corregir un DAFO | ¿Dentro o fuera? ¿Ayuda o perjudica? | 23 |
| Pasar del DAFO a la acción | CAME: corregir, afrontar, mantener, explotar | 23 |
| Proponer una estructura | Lineal si es pequeña; funcional si crece; di un inconveniente | 23 |
| Tipo de proceso | ¿Cuántas iguales seguidas? | 24 |
| Stock o JIT | Mira cada proveedor por separado | 24 |
| Crecer | Ansoff: ¿producto nuevo?, ¿mercado nuevo? | 25 |
| Público objetivo | Tres criterios; usuario y comprador | 25 |
| Mezcla de promoción | Etapa de compra: antes, durante, después | 25 |

## Pistas 2 | Del enunciado al método: cálculos | 3
| Si te piden… | Haz | Manual |
| Mejor ubicación | Peso × nota, suma, la mayor | 21 |
| Productividad y su cambio | Producción / horas; después (nueva − vieja) / vieja | 24 |
| Cuántas vender para no perder | CF / (P − CVme) | 24 |
| Beneficio con Q unidades | (P − CVme) × Q − CF | 24 |
| Duración de un proyecto | PERT: early del último nudo | 24 |
| ¿Afecta un retraso? | Compáralo con la holgura | 24 |
| Cantidad de pedido | Raíz de 2Dk/g | 24 |
| Cuándo pedir | Consumo diario × plazo + seguridad | 24 |
| ¿Puede pagar a corto? | AC − PC y AC / PC | 26 |
| ¿Está muy endeudada? | Pasivo / total | 26 |
| ¿Es rentable? | BAII / activo; BN / neto | 26 |
| ¿Por qué ha subido la rentabilidad? | DuPont: margen, rotación, apalancamiento | 26 |
| ¿Invierto? | Flujos, VAN, TIR frente a k | 26 |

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
| Esto | No es esto | Cómo se separan |
| **Inventar** | Innovar | La innovación llega al mercado |
| **Shareholder** | Stakeholder | El primero es accionista. El segundo, cualquiera afectado |
| **Entorno general** | Específico | El general afecta a todas las empresas. El específico, a tu sector |
| **Sustitutivo** | Competidor | El sustitutivo cubre la necesidad de otra manera |
| **Ética** | Filantrópica | La ética es cómo trabajas. La filantrópica, un regalo añadido |
| **Misión** | Visión | La misión es hoy. La visión, mañana |
| **Desarrollo** | Formación | La formación sirve para el puesto actual. El desarrollo, para el futuro |
| **Funcional** | Staff | El jefe funcional manda. El staff aconseja |
| **Higiénico** | Motivador | El higiénico evita el malestar. El motivador da ganas |

## Parejas 2 | Producción, marketing y finanzas | 3
| Esto | No es esto | Cómo se separan |
| **Coste fijo** | Indirecto | Fijo: no cambia con la cantidad. Indirecto: no se sabe a qué producto va |
| **Job-shop** | Flow-shop | Job-shop: variedad y lotes pequeños. Flow-shop: mucha cantidad y pocos modelos |
| **Nudo** | Actividad | La actividad es la flecha y gasta tiempo. El nudo solo marca principio o final |
| **Punto de pedido** | Pedido óptimo | El primero dice cuándo pedir. El segundo, cuánto |
| **Promoción** | Promoción de ventas | La primera es toda la P. La segunda, solo descuentos y muestras |
| **Push** | Pull | Push empuja a la tienda. Pull convence al consumidor |
| **Extensión de línea** | De marca | Línea: producto parecido. Marca: otra categoría |
| **Gasto** | Pago | El gasto ocurre. El pago mueve dinero |
| **Externa** | Ajena | El capital es externo, pero propio |
| **Liquidez** | Solvencia | Liquidez: pagar a corto plazo. Solvencia: poder con todas las deudas |
| **Leasing** | Renting | El leasing tiene opción de compra |
| **VAN** | TIR | El VAN son euros. La TIR, un porcentaje |

## Falsos | Frases que suenan bien y son falsas | 3
| Frase | Por qué es falsa |
| «Más producción es más productividad» | Depende de los **recursos** usados |
| «Con una SL nunca pierdo mi casa» | El banco puede pedir un **aval** personal |
| «La RSC es cumplir la ley» | Empieza donde **acaba** la ley |
| «Un sector con fuerzas intensas es muy rentable» | Al revés: cuanto más fuertes, **menos** |
| «El sueldo siempre motiva» | Para Herzberg solo **evita** la insatisfacción |
| «La actividad crítica es la más larga» | Es la que tiene holgura **cero** |
| «El JIT siempre es mejor» | Falla con un proveedor **único** o lejano |
| «Marketing es publicidad» | La publicidad es una parte de **una** de las P |
| «El mejor producto siempre gana» | Gana el mejor **percibido** |
| «Si hay beneficio, hay dinero en el banco» | Puede no haber **cobrado** |
| «Cuanta más liquidez, mejor» | Por encima de 2 hay dinero **parado** |
| «La autofinanciación es gratis» | Tiene **coste de oportunidad** |
| «El proyecto que antes se recupera es el mejor» | El payback **no mira** lo que viene después |

# 5 | Plan
## Plan | De cero al examen | 3
| Fase | Qué haces | Cuándo pasas a la siguiente |
| 1. Entender | El resumen de un manual y su explicación donde te pierdas | Puedes contarlo con otro ejemplo tuyo |
| 2. Fijar | Tarjetas y test de ese manual | 80 % de aciertos |
| 3. Hacer | Ejercicios del 24 y del 26 con papel | Te salen sin mirar |
| 4. Mezclar | Global y casos | Eliges la herramienta en 10 segundos |
| 5. Simular | Exámenes de 90 minutos con reloj, usando solo el formulario | Dos seguidos con más de 6 en cada parte |
| 6. La víspera | Esquemas, fórmulas y ratios | |
+ Orden: 21, 22, 23, 25 y después 24 y 26. Los dos últimos llevan los cálculos: dales más días y repítelos.
! Reconocer una respuesta no es saber escribirla. Contesta las preguntas abiertas **escribiendo**.
`;
