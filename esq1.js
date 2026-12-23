// Esquemas de repaso para antes del examen. Condensan los apartados de prioridad alta y media de los resúmenes (man1.js a man8.js).
// Bloque: ## título | prioridad | apartados que resume (posición en su manual; 4/3 es el apartado 3 del manual 4).
// Marcas propias, además de las de los resúmenes: «: término: explicación» fila | «¿ pregunta» y «→ salida: respuesta» árbol | «% hito: qué pasa | hito: qué pasa» línea de tiempo.
const ESQ=[];
ESQ[0]=String.raw`
# El caso entero de un vistazo
Un caso transversal cuenta la vida de una empresa. Cada momento de esa vida lleva a un bloque de la asignatura. Úsalo para saber dónde estás antes de contestar.
## Antes de escribir | 3 |
Lee el caso entero y contesta estas cinco preguntas en el margen. Te dirán qué reglas hay que mirar.
: ¿Quién es quién?: persona física o sociedad, socio, administrador, consumidor, trabajador, tercero de buena fe. El mismo hecho cambia de regla según quién lo hace.
: ¿Hay un consumidor?: si lo hay, cambian las cláusulas válidas, el desistimiento y la garantía.
: ¿Qué fechas hay?: casi siempre están para calcular un plazo o para saber si algo ocurrió antes o después de inscribir la sociedad, del alta o del concurso.
: ¿Qué cifras hay?: compáralas con su umbral (mitad del capital, 25 % del activo, 5 % de los socios, 10 empleados).
: ¿Constaba en el Registro?: lo que no se publicó no perjudica al tercero de buena fe.
Después, cada respuesta sigue el orden RICA:
% Respuesta: sí o no, en una línea | Institución: qué figura es y qué regla tiene | Caso: qué hechos del enunciado encajan | Actuación: qué consecuencia tiene y qué puede hacer cada parte
! Si hay una figura parecida, descártala en una frase: «no es X, porque…». Y si la pregunta tiene dos partes, contesta a las dos.

## La vida de la empresa y dónde mirar | 3 |
| Momento del caso | Lo que hay que comprobar | Esquema |
| Alguien abre un negocio | ¿Es empresario? ¿Contabilidad, Registro? ¿Responde con su casa? | 1 |
| Varias personas montan una sociedad | ¿Tipo, capital, aportaciones? ¿Estaba inscrita? | 2 |
| La sociedad decide algo | ¿Le toca a la junta o a los administradores? ¿Hubo interés propio? | 2 |
| Compra, vende o encarga | ¿Qué contrato es? ¿Hay consumidor? ¿Qué plazo hay para reclamar? | 3 |
| Pide dinero o se asegura | ¿Préstamo o crédito? ¿Quién garantiza? ¿Está bien asegurado? | 3 |
| Inventa, registra o anuncia | ¿Marca, patente, diseño o secreto? ¿El anuncio engaña? | 4 |
| Choca con un competidor | ¿Pacto o abuso (CNMC), o juego sucio (juez)? | 4 |
| Paga con un papel | ¿Quién firmó? ¿Se presentó y se protestó a tiempo? | 6 |
| No puede pagar | ¿Qué grado de insolvencia? ¿Es microempresa? ¿Quién cobra antes? | 5 |
| Contrata a personas | ¿Alta, cotización? ¿Accidente o enfermedad? ¿Quién paga la baja? | 7 |
| Hay tensión con la plantilla | ¿Quién la representa? ¿La huelga o el cierre son legales? | 8 |

## Quién responde con qué | 3 |
«¿Quién paga?» aparece en los ocho manuales, y la respuesta cambia según la persona.
| Persona | Con qué responde |
| Empresario individual | Con **todos sus bienes**, presentes y futuros |
| Emprendedor de responsabilidad limitada inscrito | Con todo menos la **vivienda habitual**, dentro de sus límites |
| Socio de S.L. o S.A. | Solo arriesga **lo que aportó** |
| Socio colectivo | Con todos sus bienes: **subsidiaria, solidaria e ilimitadamente** |
| Socio comanditario | Hasta **lo que se obligó a aportar** |
| Quien firma antes de inscribir la sociedad | **Solidariamente**, salvo excepciones |
| Administrador que no actúa ante pérdidas graves | **Solidariamente**, por las deudas posteriores |
| Matriz por las deudas de su filial | Como regla, **no responde** |
| Fiador simple | Después del deudor: puede pedir que **vayan antes contra él** |
| Quien firma una letra | **Solidariamente**, cada uno por toda la deuda |
| Empresa que no dio de alta | Puede tener que **pagar la prestación** |
`;
ESQ[1]=String.raw`
# Derecho, empresario y consumidor
El hilo: qué norma manda, quién es empresario, qué obligaciones tiene, con qué responde y a quién protege la ley como consumidor.
## Qué norma manda | 3 | 1
Las fuentes dicen de dónde sale la regla de un caso. Si dos normas chocan, gana la superior.
1. **Constitución**: norma suprema. La vigila el Tribunal Constitucional.
2. **Tratados internacionales** publicados en España: por encima de la ley y por debajo de la Constitución.
3. Normas con rango de **ley**: ley orgánica, ley ordinaria, decreto legislativo y decreto ley.
4. **Reglamento** (decretos y órdenes): desarrolla la ley y no puede contradecirla.
5. **Costumbre**: solo si no hay ley. Quien la alega la prueba, salvo que sea muy conocida.
6. **Principios generales**: solo si no hay ley ni costumbre.
: Ley orgánica: derechos fundamentales, estatutos de autonomía y régimen electoral. Pide **mayoría absoluta** del Congreso.
: Ley ordinaria: el resto de materias, por mayoría simple.
: Decreto legislativo: lo dicta el Gobierno por **encargo previo** de las Cortes. Ejemplo: la Ley de Sociedades de Capital.
: Decreto ley: lo dicta el Gobierno por **urgencia**. El Congreso lo convalida en **30 días**.
! La jurisprudencia **no es fuente** en España. Complementa el ordenamiento y orienta a los tribunales.
~ LE-CO-PRI: ley, costumbre y principios. El legislativo viene delegado; el decreto ley, con prisa.

## Cómo entra el derecho de la Unión Europea | 3 | 2 3
La UE solo actúa si los tratados le dan competencia. Lo importante en un caso es saber si la norma europea se puede usar directamente.
: Reglamento: obliga a todos **directamente**, sin ley española.
: Directiva: fija el resultado. Cada Estado debe **transponerla** dentro de plazo.
: Decisión: obliga a **su destinatario**.
: Recomendación y dictamen: **no obligan**.
: Primacía: la norma europea obligatoria **se aplica antes** que la nacional contraria (sentencia Costa contra Enel).
: Efecto directo: un particular puede **invocarla ante el juez** sin esperar a una norma nacional (sentencia Van Gend en Loos).
¿ La directiva no se ha transpuesto, o se ha hecho mal. ¿Contra quién la usa el particular?
→ Contra el Estado: **sí**, si venció el plazo, es clara, precisa e incondicional y le da derechos.
→ Contra otro particular: **no**. Las directivas no tienen efecto horizontal.
→ Si sufrió un daño: puede pedir **indemnización al Estado**, sin probar culpa (sentencia Francovich).
: Subsidiariedad: fuera de sus competencias exclusivas, la UE actúa solo si los Estados **no pueden lograrlo** solos.
: Proporcionalidad: la UE no va más allá de **lo necesario**.
~ Con una directiva sin incorporar, el particular mira hacia arriba (el Estado), nunca hacia el lado.

## Quién es empresario | 3 | 5 6 4/3
= Empresario: quien ejerce **en nombre propio** y de forma **habitual** una actividad económica organizada para el mercado, y asume sus resultados.
- No hace falta **ánimo de lucro**: una fundación puede ser empresaria.
- El gerente y el administrador **no son empresarios**: actúan en nombre de otro.
- S.A. y S.L. son mercantiles **por su forma**, hagan lo que hagan.
- En una comunidad de bienes, los empresarios son **los comuneros**, porque ella no tiene personalidad.
- «Emprendedor» (Ley 14/2013) es más amplio: incluye a los **profesionales**.
Para ser empresario individual:
1. Capacidad: **mayor de edad** y con libre disposición de sus bienes.
2. Ejercicio **habitual**. Se presume desde que se anuncia al público.
3. Ninguna **prohibición**: absoluta (jueces, fiscales) o relativa (el administrador no compite con su sociedad).
¿ Un menor hereda un negocio. ¿Qué puede hacer?
→ Continuarlo: **sí**, por medio de su guardador.
→ Abrir uno nuevo: **no**, como regla.
! La condición se adquiere **ejerciendo**, no inscribiéndose.
~ HOMENAje: habitual, organizado, mercado, en nombre propio y actividad económica. El menor continúa, pero no inaugura.

## Contabilidad obligatoria | 3 | 7 4/5
La lleva todo empresario, también el autónomo. Es secreta, salvo los casos que marca la ley.
: Libros: **diario**, y de **inventarios y cuentas anuales**. Las sociedades llevan además libro de actas.
: Cuentas anuales: balance, pérdidas y ganancias y memoria. Cuando la ley lo pide, también cambios en el patrimonio neto y flujos de efectivo. Deben dar la **imagen fiel**.
: Quién las aprueba: en las sociedades las formulan los **administradores** y las aprueba la **junta**.
% Cierre del ejercicio: empieza la cuenta | 3 meses: formular las cuentas | 4 meses: legalizar los libros en el Registro | 6 años: conservarlos, aunque se cierre el negocio
~ Formulo en 3, legalizo en 4, guardo 6.

## Registro Mercantil | 3 | 8 4/18
Da a conocer quién es quién y qué ha decidido. Lo que está publicado se supone conocido por todos.
| Quién | ¿Se inscribe? |
| Empresario individual | **Voluntario**, salvo el naviero |
| Emprendedor de responsabilidad limitada | **Sí**, para tener esa protección |
| Sociedades mercantiles | **Obligatorio** |
¿ ¿Vale un hecho inscribible frente a un tercero?
→ No inscrito o no publicado: **no puede** oponerlo al tercero de buena fe.
→ Publicado en el BORME: vale **frente a todos**.
→ Primeros 15 días: no vale si el tercero **prueba que no pudo conocerlo**.
→ El tercero ya lo sabía: **no está protegido**, aunque no se publicara.
> La sociedad cesa a su gerente y no lo inscribe. Lo que firme con un proveedor que no lo sabía obliga a la sociedad.
Principios que hay que reconocer:
: Legalidad: el registrador **comprueba** que el acto es válido.
: Legitimación: lo inscrito **se presume exacto**, pero inscribir no cura un acto nulo.
: Fe pública: protege al **tercero de buena fe** que confió en el Registro.
: Eficacia declarativa: el acto **ya vale antes** de inscribirse. Si la ley exige inscribir para que exista, es **constitutiva**.
: Obligatoriedad: quien no inscribió **no puede usar ese olvido** a su favor.
: Prioridad: gana el documento que **entra primero**.
: Tracto sucesivo: para inscribir un acto, antes debe constar **aquel del que depende**.
: Titulación pública: hace falta un **documento público** (notario, juez o Administración), salvo excepción.
- Registro Central: gestiona las **denominaciones** y publica el BORME. El territorial inscribe.
~ «Oye, Pedro trae todos los libros firmados, don Óscar»: obligatoriedad, prioridad, tracto, titulación, legalidad, legitimación, fe pública, declarativa y oponibilidad.

## Con qué responde el empresario | 3 | 9 4/4
Regla del art. 1911 CC: con todos sus bienes, presentes y futuros. No hay un patrimonio del negocio separado del personal.
: Contractual: por **incumplir** un contrato.
: Extracontractual: por causar un **daño** fuera de un contrato. Hace falta culpa, salvo que la ley imponga responsabilidad objetiva.
: Por sus empleados: responde también de **lo que hacen** en el trabajo.
### Emprendedor de responsabilidad limitada
Protege la vivienda habitual si se inscribe en el Registro Mercantil e indica el inmueble.
- Valor máximo de la vivienda: **300.000 €** (450.000 € en ciudades de más de un millón de habitantes).
- No protege frente a **Hacienda y Seguridad Social** ni frente a deudas **anteriores** a la inscripción.
### Empresario casado en gananciales
| Bienes | ¿Responden? |
| Los suyos | Sí |
| Los comunes | **Sí, todos**, y el cónyuge no puede oponerse |
| Los privativos del cónyuge | **No**, salvo que consienta |
! La Ley 16/2022 derogó los arts. 6 a 12 CCom, que pedían el consentimiento del cónyuge para parte de los bienes comunes. El manual 1 aún los explica. Usa la regla de esta tabla.
- Sin capitulaciones rigen los **gananciales**; en Cataluña y Baleares, la **separación de bienes**.
~ Lo mío y lo nuestro, sí; lo tuyo, solo si firmas.

## Consumidor | 3 | 11 4/2
= Consumidor (art. 3 TRLGDCU): quien actúa con un fin **ajeno a su actividad** empresarial o profesional.
- No importa quién compra, sino **para qué**. La misma persona puede serlo en un contrato y no en otro.
- Una persona jurídica solo lo es **sin ánimo de lucro** y fuera de una actividad empresarial, como una comunidad de vecinos. Una sociedad mercantil, no.
- Se le protege porque **sabe menos** y casi nunca puede negociar.
- Consumidor vulnerable: persona física con **más dificultad** para ejercer sus derechos en esa relación concreta.
Sus derechos básicos: salud y seguridad, intereses económicos, indemnización, información, representación y procedimientos eficaces.
~ Salud, tres íes (intereses, indemnización, información), representación y procedimientos.

## Empresa, sucursal y filial | 2 | 10
La empresa es la actividad organizada. No tiene personalidad: la tiene el empresario.
| | ¿Personalidad propia? | ¿Quién paga sus deudas? |
| Establecimiento | No | El **empresario** |
| Sucursal | **No** | La **empresa** a la que pertenece |
| Filial | **Sí** | La **propia filial** |
~ La filial es una hija: otra persona. La sucursal es un brazo de la misma empresa.

## Libertad de empresa | 2 | 4/0
La Constitución no impone un modelo económico cerrado, pero descarta la planificación total y el mercado sin reglas.
: Art. 33: propiedad privada, limitada por su **función social**.
: Art. 38: libertad de empresa: **entrar**, **ejercer** y **salir** del mercado. Es su contenido esencial, y ninguna ley puede quitarlo.
: Arts. 128 y 131: el Estado puede tener **empresas** y planificar, sin vaciar esa libertad.
: Art. 51: protección de los **consumidores**.
- Quien cumple los requisitos legales **debe ser autorizado**: la Administración no decide a su gusto.
- La empresa pública que compite sigue **las mismas reglas** que las privadas.
`;
ESQ[2]=String.raw`
# Sociedades
El hilo: qué tipo de sociedad es, si nació bien, quién decide dentro de ella, qué pasa cuando va mal y cómo se une o se separa de otras.
## Persona jurídica y tipos | 3 | 0 1
La sociedad es una persona distinta de sus socios: contrata, demanda y paga con su propio patrimonio.
| | Personalistas | De capital |
| Cuáles | Colectiva y comanditaria simple | S.A., S.L. y comanditaria por acciones |
| Qué importa | **Quién** es el socio | **Cuánto** aporta |
| ¿Paga el socio las deudas? | **Sí**: subsidiaria, solidaria e ilimitada | **No** |
| ¿Se aporta trabajo? | **Sí** | **No** |
| Quién gestiona | Los socios | Los administradores |
: Subsidiaria: **primero** paga la sociedad; después, el socio.
: Solidaria: a un solo socio se le puede pedir **todo**.
: Ilimitada: con **todos sus bienes**.
Sociedades especiales, en una línea:
: Unipersonal: un solo socio. Si es sobrevenida y no se inscribe en **6 meses**, él responde de las deudas de ese periodo sin inscripción.
: Laboral: la mayoría del capital es de **trabajadores** indefinidos. Nadie tiene más de **un tercio**, como regla.
: Profesional: responden solidariamente la sociedad y **el profesional que actuó**. Seguro obligatorio.
: Cooperativa: **un socio, un voto**. Órganos: Asamblea General y Consejo Rector.
: Garantía recíproca: **avala** a pymes ante los bancos.

## Colectiva, comanditaria y civil | 3 | 3 4 2
= Sociedad colectiva: todos los socios responden de forma **personal, subsidiaria, solidaria e ilimitada**, gestionen o no.
- Gestionan **todos**, salvo pacto. Si uno contrata contra la oposición de otro, el contrato **vale** frente al tercero, pero él indemniza a la sociedad.
- Socio industrial: aporta **trabajo**. No soporta pérdidas entre socios, salvo pacto, pero **sí responde** ante terceros.
- El socio **no compite** con la sociedad sin permiso.
- La muerte de un socio **la disuelve**, salvo pacto de continuar.
En la comanditaria hay dos clases de socio. El colectivo gestiona y responde de todo. El comanditario solo invierte:
¿ Qué puede hacer el socio comanditario?
→ Responder: hasta **lo que aportó** o se obligó a aportar.
→ Poner su nombre en la razón social: **pierde la protección** y responde como colectivo.
→ Administrar: **no puede**, ni como apoderado. Sí puede informarse y competir.
: Sociedad civil: forma libre, incluso verbal. Sus socios responden de forma **mancomunada**: cada uno, su parte.
: Sociedad mixta: actividad civil con forma de **colectiva o comanditaria**.
~ Comanditario: ni nombre ni mando.

## S.L. y S.A. | 3 | 5 6
: Capital social: cifra **fija** de los estatutos. Mide votos y dividendos y sirve de garantía a los acreedores.
: Patrimonio: lo que la sociedad tiene y debe **en cada momento**.
| | S.L. | S.A. |
| Capital mínimo | **1 €** | **60.000 €** |
| Se paga al inicio | **100 %** | Al menos el **25 % de cada acción** |
| Dividido en | Participaciones | Acciones |
| Transmisión | **Restringida** | **Libre**, salvo estatutos |
| Bienes no dinerarios | Sin informe; **responden los fundadores** | **Informe de experto**, con excepciones |
| Cargo de administrador | Indefinido, salvo estatutos | Máximo **6 años**, renovable |
| Convocar la junta | **15 días** | **1 mes** |
| Quórum | No hay | Sí |
! S.L. con menos de 3.000 €: guarda al menos el **20 %** del beneficio en la reserva legal hasta sumar 3.000 € con el capital. Si se liquida sin bienes suficientes, los socios cubren solidariamente la diferencia entre su capital y esa cifra.
~ El capital es una foto; el patrimonio, un vídeo.

## Constituir la sociedad y aportar | 3 | 8 7
Hacen falta dos pasos: escritura pública ante notario e inscripción en el Registro Mercantil.
: Escritura: socios, voluntad de crearla, aportaciones, estatutos y primeros administradores.
: Estatutos: denominación, objeto, domicilio, capital, forma de administrar y de decidir.
¿ Qué quiere aportar el socio?
→ Dinero: válido. Se acredita con **certificado del banco** o entrega al notario. En la S.L. sobra si los fundadores asumen responsabilidad solidaria.
→ Un bien o un derecho: válido si **se puede valorar en dinero**. Mira quién responde de su valor.
→ Su trabajo: **nunca** es capital. Puede pactarse como **prestación accesoria**.
- Aportar un crédito: el socio responde de que **existe** y de que el deudor es **solvente**.
- Acción con pagos pendientes: quien la compra responde solidariamente con los titulares anteriores; estos, **3 años**.
> Un socio aporta a una S.L. un horno valorado en 10.000 € que vale 4.000 €. Los fundadores responden solidariamente de los 6.000 € que faltan.
~ Al capital van dinero o cosas, nunca sudor.

## Antes de inscribirse: formación e irregular | 3 | 9
La pregunta típica es quién paga un contrato firmado antes de inscribir. Dibuja la línea y sitúa la firma.
% Escritura: nace la sociedad en formación | 2 meses: plazo para presentarla al Registro | 1 año: sin pedir la inscripción, es irregular | Inscripción: responde la sociedad | 3 meses después: plazo para aceptar los contratos anteriores
¿ Firmaron un contrato en formación. ¿Quién paga?
→ Como regla: **quien firmó**, solidariamente.
→ Excepciones: **la sociedad**, si el acto era indispensable, estaba permitido en la escritura o lo hizo un mandatario de todos los socios.
→ Ya inscrita: **la sociedad**, por los actos de las excepciones y por los que acepte en 3 meses. Quien firmó queda libre.
= Sociedad irregular: no quieren inscribirla o pasa **un año** desde la escritura. Se le aplican las reglas de la **colectiva** (o la civil): los socios responden con sus bienes, y cualquiera puede pedir la disolución.
- Si se fijó que la actividad empieza con la escritura, los administradores pueden actuar **en todo el objeto social**.
- Hasta la inscripción **no se pueden vender** las acciones ni las participaciones.
~ 2-3-12: dos meses para presentarla, tres para aceptar y doce para volverse irregular.

## Derechos del socio y venta de su parte | 3 | 11
: Económicos: **dividendo** (hace falta beneficio y acuerdo de la junta) y **cuota de liquidación**.
: Políticos: **asistir, votar, informarse e impugnar**.
: Mixto: **preferencia** para adquirir las nuevas acciones o participaciones.
- Voto: en la S.A., siempre **proporcional** al valor nominal. En la S.L. los estatutos pueden dar **más votos** por participación.
- El socio **no vota** si se decide sobre su exclusión, un préstamo para él o su dispensa.
- Asistencia: en la S.L. no se puede limitar. En la S.A. se puede exigir un mínimo, nunca más del **uno por mil** del capital.
- Acciones: en títulos, anotaciones en cuenta o registros distribuidos. Las participaciones **no son valores**.
¿ Un socio de una S.L. quiere vender. ¿A quién?
→ Socio, cónyuge, ascendiente, descendiente o sociedad del grupo: **libre**.
→ Cualquier otra persona: necesita **permiso de la junta**. Si se lo niegan, deben **presentarle un comprador**.
- En ambos casos hace falta **documento público**. Son nulos los estatutos que dejan la venta prácticamente libre.
~ AVII: asistir, votar, informarse, impugnar. CADS: cónyuge, ascendientes, descendientes y socios.

## La junta decide lo importante | 3 | 12 14
Cuentas y reparto, nombrar y cesar administradores, estatutos, capital, activos esenciales, fusiones y disolución.
: Ordinaria: en los **6 primeros meses** del ejercicio, para aprobar gestión, cuentas y resultado.
: Extraordinaria: **cualquier otra**.
: Universal: está **todo el capital** y todos aceptan. No necesita convocatoria.
- Convocan los **administradores**, por decisión propia o si lo pide el **5 %** del capital.
- Se anuncia en la **web corporativa inscrita** o, si no hay, en el **BORME y un diario**. Una tienda en línea no es esa web.
| Mayoría para… | S.L. (todos los votos) | S.A. (votos presentes) |
| Asuntos normales | Más a favor que en contra y al menos **1/3** del total | Más a favor que en contra |
| Estatutos y capital | **Más de la mitad** | Absoluta si asiste más del 50 %; **2/3** si asiste entre el 25 y el 50 % |
| Fusiones, quitar la preferencia, excluir socios | **2/3** | Como la fila anterior, en fusiones y preferencia |
- Quórum en la S.A.: **25 %** en primera convocatoria y cualquiera en segunda. Asuntos importantes: **50 %** y **25 %**.
- Los acuerdos contra la ley, los estatutos o el interés social son **impugnables**.
= Activo esencial: comprarlo o venderlo exige **acuerdo de la junta**. Se presume si la operación supera el **25 %** del activo del último balance.
! Si se vende sin junta, el administrador puede responder. Sobre la validez de la venta los tribunales **están divididos**: explica las dos posturas.
- La junta puede dar **instrucciones** de gestión, pero es un límite interno: el contrato vale frente al tercero.
~ En la S.L. cuentan todos los votos que existen; en la S.A., los de la sala.

## Los administradores | 3 | 13
Gestionan y representan. Los nombra y los cesa la junta, aunque no esté en el orden del día. El cargo es gratuito, salvo que los estatutos digan otra cosa.
: Único: decide y firma **una persona**.
: Solidarios: **cualquiera** actúa solo.
: Mancomunados: firman **juntos**. En la S.A., máximo dos.
: Consejo: mínimo **3** miembros; en la S.L., máximo **12**. Puede delegar, pero no formular las cuentas ni convocar la junta.
¿ El administrador ha causado un daño. ¿Qué deber incumplió?
→ Diligencia: actuó **sin informarse o sin cuidado**. No responde si decidió de buena fe, sin interés propio, informado y con un procedimiento adecuado.
→ Lealtad: actuó **en su propio interés**: conflicto, competencia, uso de bienes sociales. Indemniza y **devuelve lo ganado**.
| | Acción social | Acción individual |
| Quién sufre el daño | **La sociedad** | **Un socio o tercero**, directamente |
| Quién reclama | La sociedad; si no actúa, el **5 %**; al final, los acreedores | **El dañado** |
| Quién cobra | La sociedad | El que reclama |
- Requisitos: acto **ilícito**, **culpa**, **daño** y **relación** entre ambos. Responden solidariamente, salvo quien no lo sabía o intentó evitarlo.
- Acordar la acción social **destituye** al administrador demandado.
~ Diligencia: ¿usaste la cabeza? Lealtad: ¿a quién servías?

## Pérdidas graves y disolución | 3 | 17
: Automáticas: fin del **plazo**, un año con capital **bajo el mínimo legal** por una reducción obligatoria, o **liquidación concursal**.
: Con acuerdo de la junta: más de **un año sin actividad**, fin del objeto, órganos paralizados, **pérdidas** o causa de los estatutos.
¿ El patrimonio neto es menor que la mitad del capital?
→ Sí: hay **causa de disolución**. Empiezan los plazos.
→ No: no hay causa por pérdidas, aunque el negocio vaya mal.
% Causa conocida: patrimonio neto bajo la mitad del capital | 2 meses: los administradores convocan la junta | Junta: disuelve o corrige (aumentar o reducir capital, aportaciones, préstamos participativos) | 2 meses más: si no hay acuerdo, piden la disolución al juez
! Si no lo hacen, los administradores responden **solidariamente** de las deudas **posteriores** a la causa.
> Capital de 60.000 €. Con 25.000 € de patrimonio neto hay causa, porque la mitad es 30.000 €. Con 35.000 € no la hay.
- Pérdidas graves no es insolvencia: una mira el **patrimonio**; la otra, si se **puede pagar**.
~ Mitad, dos y dos.

## Separarse o ser excluido | 3 | 16
: Separación: **el socio se va** por una causa de la ley o de los estatutos.
: Exclusión: **la sociedad lo echa** por incumplir.
- Causas de separación si no votó a favor: cambio sustancial del **objeto**, prórroga, reactivación, cambios en las **prestaciones accesorias** y, en la S.L., en el régimen de **transmisión**.
- Causas de exclusión en la S.L.: no cumplir **prestaciones accesorias**; si es administrador, **competir** sin permiso o ser **condenado** a indemnizar a la sociedad.
### No reparten dividendos: seis requisitos (art. 348 bis LSC)
1. Han pasado **5 ejercicios** desde la inscripción.
2. La junta reparte menos del **25 %** de los beneficios repartibles.
3. Hubo beneficios en los **3 ejercicios** anteriores.
4. Lo repartido en los últimos 5 años tampoco llega al **25 %** en total.
5. El socio **protesta en el acta**.
6. Lo ejerce en **1 mes** desde la junta.
- En los dos casos el socio cobra el **valor razonable** de su parte. Si no hay acuerdo, lo fija un experto independiente.
~ «Esperé cinco ejercicios, pedí un cuarto, ganasteis dinero tres años y tengo un mes para irme».

## Grupos de sociedades | 3 | 20
= Grupo de sociedades: varias sociedades independientes bajo una **dirección económica común**. Cada una conserva su personalidad, su patrimonio y sus deudas.
Se presume el control si una sociedad:
1. Tiene la mayoría de los **votos**.
2. Puede **nombrar o cesar** a la mayoría de los administradores.
3. Reúne la mayoría de los votos por **pactos** con otros.
4. **Ya nombró** a la mayoría de los administradores actuales.
: Por su origen: de **derecho** (un contrato) o de **hecho** (por ejemplo, tener la mayoría).
: Por su estructura: **vertical** (matriz y filiales) u **horizontal** (en pie de igualdad).
! El grupo no tiene personalidad. La matriz **no paga**, como regla, las deudas de la filial, y el interés del grupo no justifica cualquier daño a la filial.
~ VAPA: votos, administradores que puedo nombrar, pactos y administradores que ya nombré.

## Cambiar estatutos y capital | 2 | 15
Lo decide la junta con mayoría reforzada, y necesita escritura e inscripción.
- Excepción: los administradores pueden cambiar el **domicilio dentro de España**, salvo estatutos.
: Aumento: nuevas acciones o participaciones, o **más valor** de las que hay. Subir el valor pide el consentimiento de **todos**, salvo que se pague con reservas o beneficios.
: Reducción: para compensar **pérdidas**, dotar reservas, devolver aportaciones o, en la S.A., perdonar lo pendiente de pago.
: Operación acordeón: **reducir y aumentar** a la vez. Permite bajar del mínimo si el aumento lo alcanza.

## Unirse, dividirse o transformarse | 2 | 19
Pasos comunes: proyecto, informes, junta, escritura e inscripción.
| Operación | Qué pasa | Quién recibe las participaciones |
| Transformación | Cambia de tipo y **conserva la personalidad** | — |
| Fusión | Varias se integran en **una** | Los socios de las que desaparecen |
| Escisión total | Se divide y **se extingue** | Los socios |
| Escisión parcial | Pasa una parte y **sigue existiendo** | Los socios |
| Segregación | Pasa una parte y sigue existiendo | **La propia sociedad** |
| Cesión global | Transmite todo **a cambio de dinero** u otra cosa | Nadie |
¿Quién paga las deudas anteriores?
: Transformación: el colectivo **sigue respondiendo** de las anteriores, salvo que el acreedor aceptara.
: Fusión: quien ya respondía personalmente, **5 años** más.
: Escisión: las beneficiarias, **solidariamente**, hasta el activo neto recibido.
- Quien no votó a favor de una transformación puede **separarse**.
~ La fusión suma, la escisión reparte, la transformación cambia de traje y la cesión global vende.
`;
