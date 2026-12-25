{
// Casos y preguntas originales. Las respuestas siguen los manuales de la asignatura.
// rub = [identificar la institución, justificar en derecho, aplicar y concluir]; art = plus por citar artículos.
const M=['','Introducción al derecho y al marco jurídico del mercado','Formas societarias y grupos de sociedades','Contratación empresarial','El derecho mercantil como derecho del tráfico económico','Derecho de la insolvencia','Los títulos-valor','Derecho de la Seguridad Social','Derecho colectivo del trabajo','Chuleta para el 10'];
const B=[];let G=null;
const p=(id,tema,q,modelo,rub,art,pistas,[m,ap])=>B.push({id,tema,q,modelo,rub,art,pistas,rep:`${M[m]}, apartado ${ap}`,...(G?{tipo:'caso',...G}:{tipo:'desarrollo'})});

G={grupo:'Lumbre Viva, S.L.',ctx:`Nora, Hugo y Vera deciden vender velas artesanas por internet. El 1 de marzo firman ante notario la escritura de Lumbre Viva, S.L., con un capital de 12.000 €. Nora aporta 6.000 € en dinero. Hugo aporta en propiedad una furgoneta que valoran en 4.000 €. Vera quiere recibir participaciones por 2.000 € a cambio de encargarse de las redes sociales durante dos años.

El 15 de marzo, antes de la inscripción, Hugo alquila un almacén en nombre de la sociedad por 900 € al mes. No es administrador ni tiene poder. La sociedad se inscribe en el Registro Mercantil el 20 de abril y Nora es nombrada administradora única.

Meses después, Nora compra para la sociedad 10.000 € de cera a su hermano Mateo, mayorista, un 30 % por encima del precio de mercado. No informa a los demás socios.

La web vende a particulares. Sus condiciones, iguales para todos, dicen: «No se admiten devoluciones. Si el cliente se retrasa en el pago, abonará el triple del precio». Iria compra tres velas para su casa por 75 € y, nueve días después de recibirlas, quiere devolverlas sin dar motivo.

La sociedad tiene registrada la marca LUMBRE VIVA para velas. Un competidor empieza a vender velas con el nombre LUMBRE BIVA y una etiqueta muy parecida.

Carla, agente independiente, lleva cuatro años promoviendo las ventas entre hoteles. Ha conseguido 60 clientes nuevos que siguen comprando. La sociedad pone fin al contrato sin que Carla haya incumplido.

Para cobrar un pedido, la sociedad libra una letra de 8.000 € contra Hotel Faro, S.A., que la acepta. Después la endosa a Banco Norte. Al vencimiento, Hotel Faro no paga y alega que las velas eran defectuosas.

Años más tarde la empresa tiene 56 trabajadores y entra en concurso. Debe 60.000 € a un banco, con hipoteca sobre una nave cuyo valor a efectos de la garantía es de 40.000 €; 5.000 € de retenciones de IRPF; 9.000 € a un proveedor; 7.000 € que le prestó Nora, y una multa de 1.500 €.

Pol, contratado hace dos meses, se cae de la bicicleta al ir de casa al trabajo por su ruta de siempre y se rompe la muñeca. Por otra parte, la plantilla convoca una huelga, con el preaviso debido, para exigir que se pague un plus de nocturnidad que el convenio vigente ya reconoce. La empresa contrata a ocho personas para sustituir a los huelguistas.`};
p('dA1',1,'¿Son válidas las aportaciones de los tres socios al capital de la sociedad?',
`Son válidas las de Nora y Hugo, pero no la de Vera.

En una sociedad de capital solo pueden aportarse bienes o derechos patrimoniales que se puedan valorar económicamente (art. 58 LSC). El trabajo y los servicios no pueden ser objeto de aportación. Además, en la sociedad limitada el capital debe estar totalmente desembolsado desde el principio.

La aportación de Nora es dineraria. Debe acreditar los 6.000 € con un certificado bancario, o bien los fundadores pueden declarar en la escritura que responden solidariamente de que existe (art. 62 LSC).

La de Hugo es no dineraria. La furgoneta debe describirse en la escritura, con su valoración y las participaciones que recibe a cambio (art. 63 LSC). En la S.L. no hace falta informe de experto, pero los fundadores y los socios responden solidariamente de que el bien existe y vale lo declarado (art. 73 LSC).

Vera ofrece trabajo futuro, así que no puede recibir participaciones por ello. Podría aportar 2.000 € en dinero y pactar su trabajo como prestación accesoria, retribuida o no (art. 86 LSC), o firmar un contrato con la sociedad.

Por tanto, la aportación de Vera debe sustituirse antes de constituir la sociedad.`,
['Identifica las aportaciones sociales y distingue dinerarias, no dinerarias y trabajo','Explica que solo se aportan bienes o derechos valorables, que el trabajo queda excluido y qué garantías hay en la S.L.','Aplica la regla a Nora, Hugo y Vera, y concluye que la aportación de Vera no vale'],'arts. 58, 62, 63 y 73 LSC',
['¿Qué se puede entregar a cambio de participaciones? Clasifica lo que ofrece cada socio: dinero, un bien o trabajo.','Ley de Sociedades de Capital, el bloque de los arts. 58 y siguientes: el primero dice qué puede ser objeto de aportación y qué no.','1) Regla general. 2) Nora: cómo se acredita. 3) Hugo: descripción, valoración y responsabilidad. 4) Vera: por qué no y qué podría hacer.'],[2,'3.3.3 y 3.3.6']);
p('dA2',1,'¿Quién responde de las rentas del almacén que alquiló Hugo?',
`Responde Hugo, salvo que la sociedad acepte el contrato después de inscribirse.

El 15 de marzo la sociedad ya tenía escritura pública, pero no estaba inscrita: era una sociedad en formación. De los contratos celebrados en su nombre antes de la inscripción responden solidariamente quienes los celebraron, salvo que su eficacia se hubiera condicionado a la inscripción y a la posterior asunción por la sociedad (art. 36 LSC).

Existen excepciones en las que responde la propia sociedad en formación con el patrimonio aportado: actos indispensables para la inscripción, actos de los administradores dentro de las facultades que la escritura les da para esta fase y actos realizados por mandato específico de todos los socios (art. 37 LSC). Hugo no era administrador ni tenía mandato, y el alquiler no era indispensable para inscribirse. No se aplica ninguna.

La sociedad se inscribió el 20 de abril. Desde esa fecha tiene tres meses para aceptar el contrato. Si lo hace, queda obligada ella y cesa la responsabilidad de Hugo (art. 38 LSC).

Por tanto, el arrendador puede reclamar las rentas a Hugo y, si hay aceptación en plazo, a la sociedad.`,
['Identifica la sociedad en formación','Explica la responsabilidad de quien contrata, las excepciones y la aceptación en tres meses','Descarta las excepciones con los hechos de Hugo y concluye quién paga antes y después de aceptar'],'arts. 36, 37 y 38 LSC',
['Fíjate en las fechas: hay escritura, pero todavía no hay inscripción. ¿Cómo se llama la sociedad en ese intervalo?','LSC, arts. 36 a 38: responsabilidad de quienes contratan, excepciones y qué pasa tras la inscripción.','1) Situación de la sociedad el 15 de marzo. 2) Regla general. 3) ¿Encaja Hugo en alguna excepción? 4) ¿Qué puede hacer la sociedad ya inscrita y en qué plazo?'],[2,'3.3.4']);
p('dA3',1,'¿Ha actuado correctamente Nora al comprar la cera a su hermano? ¿Qué pueden hacer los otros socios?',
`No. Nora ha infringido el deber de lealtad del administrador.

El administrador debe actuar como un fiel representante y anteponer el interés de la sociedad al suyo (art. 227 LSC). Eso incluye evitar los conflictos de interés, propios o de personas vinculadas, comunicarlos y abstenerse de decidir en ellos (arts. 228 y 229 LSC). Un hermano es una persona vinculada (art. 231 LSC).

Nora contrató con Mateo sin comunicarlo y pagó un 30 % más que el mercado. Hay conflicto y también daño: la diferencia entre lo pagado y el precio normal. No puede ampararse en la libertad para tomar decisiones de negocio, porque esta exige no tener interés personal en el asunto.

El perjudicado es el patrimonio social, de modo que procede la acción social de responsabilidad (arts. 236 y 238 LSC). La acuerda la junta y supone la destitución de Nora. Si la junta no la ejercita, pueden hacerlo los socios con al menos el 5 % del capital. Además, como aquí se ha infringido el deber de lealtad, esos socios pueden demandar directamente, sin esperar a que lo decida la junta (art. 239 LSC). Nora tendría que indemnizar el daño y devolver el enriquecimiento injusto obtenido.

Por tanto, Hugo puede promover esa acción contra Nora. Vera también, si llega a ser socia con al menos el 5 %.`,
['Identifica el deber de lealtad y el conflicto de intereses con persona vinculada','Explica qué exige el deber y por qué la vía es la acción social de responsabilidad','Usa los hechos (hermano, 30 % más, sin informar) y concluye qué consigue la sociedad'],'arts. 227 a 229, 236, 238 y 239 LSC',
['No es solo una mala compra. ¿Qué deber del administrador entra en juego cuando el vendedor es su hermano?','LSC, arts. 225 a 229 para los deberes y 236 a 241 para la responsabilidad. Distingue diligencia y lealtad.','1) Qué deber se infringe. 2) Persona vinculada y falta de comunicación. 3) Quién sufre el daño: la sociedad o el socio. 4) Qué acción corresponde y quién la ejercita.'],[2,'3.5.2']);
p('dA4',2,'¿Puede Iria devolver las velas? ¿Qué validez tienen las condiciones de la web?',
`Sí, puede devolverlas, y las dos condiciones son nulas.

Iria compra para su casa, fuera de una actividad empresarial, así que es consumidora (art. 3 LGDCU). Lumbre Viva actúa como empresaria y vende a distancia. En estos contratos el consumidor puede desistir sin dar motivo en 14 días naturales desde que recibe el bien (art. 102 LGDCU). Iria está en el día nueve, por lo que llega a tiempo. Debe recuperar el precio, aunque puede tener que asumir el coste directo de la devolución.

Las cláusulas están redactadas de antemano para todos los clientes. Son condiciones generales y, al no haberse negociado, se someten al control de abusividad (arts. 80 y 82 LGDCU). «No se admiten devoluciones» priva de un derecho que la ley reconoce. Pagar el triple por retrasarse es una indemnización desproporcionada. Ambas perjudican al consumidor en contra de la buena fe.

La consecuencia es la nulidad de esas cláusulas, que se tienen por no puestas, mientras el resto del contrato sigue vigente (art. 83 LGDCU).

Por tanto, Iria puede devolver las velas y recuperar los 75 €.`,
['Identifica a Iria como consumidora, el desistimiento y las cláusulas abusivas','Explica el plazo de 14 días naturales, el control de abusividad y la nulidad parcial','Aplica el día nueve y las dos cláusulas, y concluye que recupera los 75 €'],'arts. 3, 80 a 83 y 102 LGDCU',
['Primero, ¿qué es Iria jurídicamente? Después, compra por internet: hay un derecho que no exige dar motivos.','Ley General para la Defensa de los Consumidores y Usuarios: art. 102 para la devolución y arts. 80 y siguientes para las cláusulas.','1) Condición de consumidora. 2) Derecho y plazo. 3) Naturaleza de las cláusulas y por qué son abusivas. 4) Efecto sobre el contrato.'],[3,'1.2.3, 1.3 y 1.4.3']);
p('dA5',2,'¿Puede la sociedad impedir que el competidor use LUMBRE BIVA?',
`Sí. El competidor infringe su derecho de marca.

El registro da al titular un derecho exclusivo a usar la marca en el tráfico económico y le permite prohibir que otros usen, sin su consentimiento, signos idénticos o semejantes para productos idénticos o similares cuando exista riesgo de confusión del público (art. 34 LM). Ese riesgo incluye el de asociación: que el cliente crea que hay relación entre las empresas.

LUMBRE BIVA suena igual que LUMBRE VIVA, solo cambia una letra y va en una etiqueta muy parecida. Además se usa para el mismo producto, velas. El principio de especialidad, que limita la protección a la clase de productos registrada, no ayuda al competidor. Tampoco hace falta demostrar que la marca sea renombrada, porque los productos coinciden.

La sociedad puede pedir que cese el uso, que se retiren los productos y que se le indemnicen los daños. Si la marca no estuviera registrada, tendría que acudir a los actos de confusión de la Ley de Competencia Desleal (art. 6 LCD).

Por tanto, la acción por infracción de marca debería prosperar.`,
['Identifica el derecho de marca y su infracción','Explica el derecho exclusivo, el riesgo de confusión o asociación y la especialidad','Compara signos y productos y concluye qué puede pedir'],'art. 34 LM (y art. 6 LCD si no hubiera registro)',
['El dato clave es que el nombre está registrado. ¿Qué derecho da ese registro frente a terceros?','Ley de Marcas, art. 34: tres supuestos en los que el titular puede prohibir el uso. ¿Cuál es este?','1) Qué derecho tiene la sociedad. 2) Semejanza de los signos. 3) Identidad de los productos. 4) Riesgo para el público. 5) Qué se puede reclamar.'],[4,'4.3.1']);
p('dA6',2,'¿Tiene Carla derecho a alguna indemnización cuando termina su contrato?',
`Sí. Tiene derecho a la indemnización por clientela y, si prueba perjuicios, también a la de daños.

Carla promueve operaciones por cuenta de la sociedad de forma continuada, a cambio de remuneración y como intermediaria independiente. Es un contrato de agencia (art. 1 Ley 12/1992). No es corretaje, porque este se agota en una operación concreta. Tampoco es una relación laboral, ya que Carla organiza su propia actividad.

Al extinguirse el contrato, el agente tiene derecho a una indemnización si aportó clientes nuevos o aumentó sensiblemente las operaciones con los existentes y su actividad puede seguir dando ventajas sustanciales al empresario (art. 28). Carla ha conseguido 60 hoteles que siguen comprando, por lo que se cumplen ambos requisitos. No la pierde, porque no ha incumplido (art. 30). El importe máximo es la media anual de sus remuneraciones en los últimos cinco años o, si duró menos, en toda la vigencia del contrato.

Es compatible con la indemnización de daños por inversiones que no haya podido amortizar (art. 29). Un pacto que las excluyera por adelantado sería nulo, porque la ley es imperativa.

Por tanto, Carla puede reclamar. Dispone de un año desde la extinción (art. 31).`,
['Identifica el contrato de agencia','Explica los requisitos de la indemnización por clientela y su compatibilidad con la de daños','Aplica los 60 clientes y la falta de incumplimiento, y concluye que procede'],'arts. 1, 28, 29 y 31 Ley 12/1992',
['Es una colaboración estable e independiente para promover ventas ajenas. ¿Qué contrato es?','Ley 12/1992. La indemnización principal lleva el nombre de lo que el agente deja a la empresa: sus clientes (art. 28).','1) Calificar el contrato. 2) Requisitos de la indemnización. 3) Comprobar que no hay causa que la excluya. 4) Segunda indemnización posible.'],[3,'4.1.3']);
p('dA7',3,'¿Puede Hotel Faro negarse a pagar la letra a Banco Norte porque las velas eran defectuosas?',
`No. Debe pagar al banco y reclamar después a Lumbre Viva por los defectos.

Al aceptar la letra, Hotel Faro se convirtió en obligado cambiario principal y directo (art. 33 LCCh). Banco Norte la recibió por endoso, que transmite todos los derechos incorporados a la letra, y es su tenedor legítimo.

El defecto de las velas nace de la compraventa entre Lumbre Viva y el hotel. Es una excepción personal. El deudor no puede oponer al tenedor excepciones basadas en sus relaciones personales con el librador o con tenedores anteriores, salvo que el tenedor hubiera adquirido la letra a sabiendas en perjuicio del deudor (arts. 20 y 67 LCCh). Nada indica que el banco conociera el problema ni que actuara de mala fe.

El banco puede ejercitar la acción directa contra el hotel, sin necesidad de protesto y durante tres años (arts. 49 y 88 LCCh). También podría ir en vía de regreso contra Lumbre Viva, acreditando antes el impago.

Si fuera Lumbre Viva quien reclamara el pago, el hotel sí podría oponerle los defectos, porque ambos son parte de la venta.

Por tanto, Hotel Faro debe pagar los 8.000 € al banco.`,
['Identifica la aceptación, el endoso y la excepción personal','Explica por qué no se opone al tenedor de buena fe y cuál es la salvedad','Aplica que el banco no intervino en la venta y concluye que el hotel debe pagar'],'arts. 20, 33, 49 y 67 LCCh',
['La letra ha cambiado de manos. ¿El problema de las velas afecta a quien no participó en la venta?','Ley Cambiaria y del Cheque: art. 20 y art. 67, sobre las excepciones que puede oponer el deudor.','1) Posición de cada sujeto: librador, aceptante y endosatario. 2) Tipo de excepción. 3) Regla y salvedad de mala fe. 4) Qué pasaría si reclamara el librador.'],[6,'2.6.2 y 2.9.3']);
p('dA8',3,'Clasifica los créditos del concurso e indica en qué orden se cobran.',
`Los créditos concursales se clasifican en privilegiados, ordinarios y subordinados.

Banco, 60.000 €: tiene hipoteca, así que goza de privilegio especial, pero solo hasta el valor de la garantía, 40.000 € (art. 270 TRLC). Los 20.000 € restantes son crédito ordinario.
Retenciones de IRPF, 5.000 €: privilegio general (art. 280.2.º TRLC).
Proveedor, 9.000 €: crédito ordinario, porque no encaja en ninguna otra categoría.
Préstamo de Nora, 7.000 €: subordinado. Es administradora y tiene más del 10 % del capital, por lo que es persona especialmente relacionada con la concursada (arts. 281 y 283 TRLC).
Multa, 1.500 €: subordinado (art. 281 TRLC).

Orden de pago: primero se atienden los créditos contra la masa, como los gastos del concurso. El privilegio especial se paga con el dinero de la nave. Después van el privilegio general, los ordinarios a prorrata y, si queda algo, los subordinados.

Ordinarios hay 29.000 €: 20.000 € del banco y 9.000 € del proveedor. Si solo quedaran 14.500 €, cada uno cobraría la mitad.

Por tanto, Nora y la multa solo cobran cuando los ordinarios han cobrado por completo.`,
['Identifica las tres clases de crédito concursal','Explica el límite de la garantía y por qué se subordina a las personas relacionadas','Clasifica los cinco créditos con sus importes y ordena el pago'],'arts. 270, 280, 281 y 283 TRLC',
['Hay tres cajones: privilegiados (de dos tipos), ordinarios y subordinados. ¿Dónde va cada deuda?','Texto Refundido de la Ley Concursal: 270 (especial), 280 (general) y 281 a 283 (subordinados y personas relacionadas).','1) Banco: separa la parte cubierta por la nave y el resto. 2) Retenciones. 3) Proveedor. 4) Nora: ¿qué relación tiene con la sociedad? 5) Multa. 6) Orden de cobro.'],[5,'4.2 y 6']);
p('dA9',4,'¿Cómo se califica la caída de Pol? ¿Tiene derecho a una prestación si solo lleva dos meses trabajando?',
`Es un accidente de trabajo in itinere, y Pol tiene derecho al subsidio por incapacidad temporal.

Es accidente de trabajo toda lesión que el trabajador por cuenta ajena sufra con ocasión o por consecuencia del trabajo, y se incluye el que ocurre al ir o al volver de él (art. 156.1 y 156.2.a LGSS). Se exige que el trayecto sea el habitual, entre el domicilio y el trabajo, sin desvíos por interés personal y con un medio de transporte adecuado.

Pol iba de casa al trabajo, por su ruta de siempre y en bicicleta, que es un medio racional. No consta desvío ni imprudencia temeraria, que excluiría la calificación.

La rotura de muñeca le impide trabajar y requiere asistencia sanitaria, así que procede la incapacidad temporal (art. 169 LGSS). Al derivar de un accidente, no se exige cotización previa (art. 172 LGSS), por lo que da igual que lleve dos meses. Debe estar en alta.

Cobra el 75 % de la base reguladora desde el día siguiente al accidente. El salario del día del accidente lo paga la empresa (art. 173 LGSS).

Por tanto, la contingencia es profesional y Pol cobra el subsidio.`,
['Identifica el accidente de trabajo in itinere y la incapacidad temporal','Explica los requisitos del trayecto y que en accidente no se exige carencia','Aplica ruta, medio y dos meses, y concluye qué cobra y desde cuándo'],'arts. 156, 169, 172 y 173 LGSS',
['La lesión ocurre fuera del centro, pero yendo hacia él. Hay una expresión latina para este accidente.','Ley General de la Seguridad Social: 156 (qué es accidente de trabajo) y 172 (requisitos para el subsidio).','1) Calificar la contingencia. 2) Requisitos del trayecto, uno a uno. 3) Prestación que corresponde. 4) ¿Cotización previa? 5) Cuantía y quién paga el primer día.'],[7,'8.1 y 9.2']);
p('dA10',4,'¿Es legal la huelga con un convenio en vigor? ¿Puede la empresa contratar a esas ocho personas?',
`La huelga es legal y la contratación de sustitutos no lo es.

La huelga es un derecho fundamental (art. 28.2 CE). Mientras un convenio está vigente existe un deber de paz relativo: no cabe una huelga para modificar lo pactado, llamada novatoria (art. 11.c RDLRT). Sin embargo, el Tribunal Constitucional admite la huelga durante el convenio cuando no busca alterarlo, por ejemplo si reclama su interpretación o su cumplimiento (STC 11/1981).

La plantilla pide que se pague un plus que el convenio ya reconoce. No quiere cambiarlo, sino que se cumpla, y además respetó el preaviso. Solo sería distinto si el convenio incluyera una renuncia expresa a cualquier huelga, el deber de paz absoluto, y no consta.

En cuanto a los ocho contratados, la empresa no puede sustituir a los huelguistas por trabajadores que no estuvieran vinculados a ella cuando se comunicó la huelga (art. 6.5 RDLRT). Es el esquirolaje externo. La excepción es que se incumplan los servicios de seguridad y mantenimiento, y no se menciona.

Por tanto, los huelguistas no pueden ser sancionados. Pierden el salario de esos días, y la empresa vulnera su derecho de huelga al sustituirlos.`,
['Identifica el derecho de huelga, el deber de paz y el esquirolaje externo','Explica la diferencia entre modificar y exigir el cumplimiento del convenio, y la prohibición de sustituir','Aplica el plus ya pactado y los ocho contratos, y concluye sobre ambas cosas'],'art. 28.2 CE; arts. 6.5 y 11.c RDLRT; STC 11/1981',
['¿Quieren cambiar el convenio o que se cumpla? La respuesta decide si la huelga es legal.','Real Decreto-ley 17/1977: art. 11 (huelgas ilegales) y art. 6.5 (sustitución de huelguistas).','1) Derecho fundamental. 2) Deber de paz y huelga novatoria. 3) Qué piden aquí. 4) Regla sobre sustitutos y excepción. 5) Dos conclusiones separadas.'],[8,'5.3.1 a 5.3.3']);

G={grupo:'Arga Componentes, S.A.',ctx:`Bruno, Olga, Iván y Sara fundan Arga Componentes, S.A., que fabrica piezas metálicas. El capital es de 100.000 € y cada uno suscribe acciones por 25.000 €. Olga, Iván y Sara desembolsan 5.000 € cada uno. Bruno aporta una máquina que él mismo valora en 25.000 €, sin ningún otro trámite.

Años después, el consejo de administración vende la nave principal por 3,2 millones de euros. El último balance aprobado refleja activos por 8 millones. Los socios se enteran por la prensa.

Más tarde la junta acuerda un aumento de capital con emisión de acciones nuevas a cambio de dinero. Olga, que conserva el 25 %, pide suscribir su parte. Los administradores le responden que todas las acciones se han reservado a un fondo de inversión, aunque la junta no ha acordado nada sobre ello.

Arga compra a Rodal, S.L. 2.000 engranajes para montarlos en sus productos. Los recibe el 3 de mayo sin defectos visibles. El 20 de mayo descubre grietas internas y reclama el día 25.

El director comercial acuerda por mensajes con otras dos empresas del sector no vender por debajo de cierto precio y repartirse los clientes por provincias.

Irene, contratada como operaria de montaje, idea un sensor que detecta grietas. Lo desarrolla con el material y los conocimientos del laboratorio de la empresa. Al contratarla le hicieron firmar que renunciaba a cualquier derecho sobre sus inventos.

La empresa paga hoy con normalidad, pero calcula que no podrá devolver varios préstamos que vencen dentro de catorce meses. El negocio es viable y sus administradores no saben si están obligados a pedir el concurso. Arga tiene 120 trabajadores.

Para pagar a Rodal, Arga le entrega un cheque nominativo de 12.000 € con fecha de emisión de 30 de junio. Rodal lo presenta al banco el 10 de junio, cuando en la cuenta hay 9.000 €.

Samir empieza a trabajar el 2 de septiembre. La empresa olvida darle de alta y al día siguiente se lesiona al caer de una plataforma.

Marta es miembro del comité de empresa. Difunde entre la plantilla un informe sobre accidentes laborales que la empresa le entregó sin advertir que fuera reservado. La empresa la despide por revelar información, mediante una carta y sin ningún trámite previo.`};
p('dB1',1,'¿Se ha desembolsado correctamente el capital al constituir la sociedad?',
`No. Ni el desembolso de Olga, Iván y Sara ni la aportación de Bruno cumplen la ley.

En la sociedad anónima el capital debe estar totalmente suscrito y desembolsado al menos en una cuarta parte del valor nominal de cada acción al otorgar la escritura (art. 79 LSC). El resto queda como desembolsos pendientes, que se pagan en la forma y el plazo que fijen los estatutos (art. 81 LSC).

Olga, Iván y Sara suscribieron 25.000 € cada uno, así que debían entregar como mínimo 6.250 €. Solo han puesto 5.000 €, un 20 %, y a cada uno le faltan 1.250 € para llegar al mínimo.

La máquina de Bruno es una aportación no dineraria. En la S.A. exige un informe de experto independiente designado por el registrador mercantil, que la describa y diga si su valor se corresponde con las acciones entregadas (art. 67 LSC). Existen excepciones tasadas (art. 69 LSC), pero no consta ninguna, y no basta la valoración del propio socio. En una S.L. el informe no sería obligatorio: allí la garantía es la responsabilidad solidaria.

El capital sí supera el mínimo de 60.000 € (art. 4 LSC).

Por tanto, el notario y el registrador deberían exigir que se corrijan ambos defectos.`,
['Identifica el desembolso mínimo y la aportación no dineraria en la S.A.','Explica la cuarta parte de cada acción y el informe de experto independiente','Calcula 6.250 € frente a 5.000 € y concluye que hay dos defectos'],'arts. 4, 67, 79 y 81 LSC',
['Es una S.A., no una S.L. ¿Cuánto hay que pagar al principio y quién valora los bienes?','LSC: art. 79 (desembolso mínimo) y art. 67 (quién informa sobre los bienes aportados).','1) Regla del desembolso. 2) Haz el cálculo para 25.000 €. 3) Máquina: requisito propio de la S.A. 4) Comparación con la S.L. 5) Conclusión.'],[2,'3.3.3']);
p('dB2',1,'¿Podía el consejo vender la nave sin consultar a los socios?',
`No. La venta de un activo esencial es competencia de la junta general.

En las sociedades de capital los administradores gestionan y representan a la sociedad, pero la ley reserva a la junta las decisiones más importantes. Entre ellas está adquirir, enajenar o aportar a otra sociedad activos esenciales. Se presume que un activo es esencial cuando el importe de la operación supera el 25 % del valor de los activos del último balance aprobado (art. 160.f LSC).

La nave se vendió por 3,2 millones y los activos eran 8 millones: un 40 %. Se aplica la presunción. Admite prueba en contrario, pero además se trata de la nave principal de una empresa industrial, lo que apunta también a su importancia para el objeto social.

El consejo se extralimitó. La sociedad puede exigir responsabilidad a los administradores por el daño causado (arts. 236 y siguientes LSC).

Lo discutido es si la venta vale frente al comprador. Unas sentencias la mantienen para proteger al tercero de buena fe, por analogía con el art. 234 LSC. Otras la consideran nula, por ser competencia exclusiva de la junta.

Por tanto, faltaba el acuerdo de la junta. Los administradores responden y la eficacia frente al comprador es dudosa.`,
['Identifica la venta de un activo esencial y la competencia de la junta','Explica que esa decisión corresponde a la junta y la presunción del 25 % del activo','Calcula el 40 % y concluye que faltaba el acuerdo de la junta'],'arts. 160.f, 234 y 236 LSC',
['Hay decisiones de gestión que la ley quita a los administradores. Compara 3,2 con 8 millones.','LSC, art. 160: lista de competencias de la junta. Busca la letra que habla de activos.','1) Reparto de competencias. 2) Cuándo se presume esencial. 3) Porcentaje. 4) Responsabilidad interna. 5) ¿Y el comprador?'],[2,'3.5.1 y 3.5.3']);
p('dB3',1,'¿Tiene razón Olga al reclamar acciones de la ampliación?',
`Sí. Olga tiene derecho de suscripción preferente.

En los aumentos de capital con nuevas acciones a cambio de aportaciones dinerarias, cada socio puede suscribir un número de acciones proporcional al valor nominal de las que ya tiene (art. 304 LSC). La finalidad es que pueda conservar su porcentaje y no pierda peso político ni económico.

Olga tiene el 25 % y puede suscribir el 25 % de las acciones nuevas. Si todas fueran al fondo, su participación se diluiría.

El derecho puede suprimirse o limitarse cuando lo exija el interés de la sociedad, pero la decisión corresponde a la junta y no a los administradores por su cuenta (arts. 160.e y 308 LSC). En la S.A. exige además un quórum reforzado y una mayoría cualificada (arts. 194 y 201 LSC). Según el caso, la junta solo aprobó el aumento y no acordó nada sobre la exclusión.

Por tanto, la negativa de los administradores no tiene cobertura. Olga puede exigir su parte y, si no se respeta, impugnar la operación y reclamar responsabilidad. Si no quisiera acudir a la ampliación, podría transmitir su derecho en las mismas condiciones que sus acciones.`,
['Identifica el derecho de suscripción preferente','Explica su finalidad y que solo la junta puede excluirlo, con requisitos','Aplica el 25 % y la falta de acuerdo, y concluye que Olga puede suscribir'],'arts. 304 y 308 LSC',
['¿Qué le pasa al 25 % de Olga si entran acciones nuevas y ella no puede comprar?','LSC, art. 304. En la S.L. se llama asunción preferente; en la S.A. recibe otro nombre.','1) Qué derecho es y para qué sirve. 2) Cuánto le corresponde. 3) ¿Se puede suprimir? ¿Quién decide? 4) ¿Se decidió aquí?'],[2,'3.4.2 y 3.6']);
p('dB4',2,'¿Ha reclamado Arga a tiempo por los engranajes defectuosos? ¿Y si lo hubiera hecho en agosto?',
`Sí ha reclamado a tiempo. En agosto ya no podría hacerlo por esta vía.

Es una compraventa mercantil: Arga y Rodal son empresas y Arga compra para incorporar las piezas a sus productos y lucrarse con su venta (art. 325 CCom). No se aplica la normativa de consumidores.

El vendedor responde de los vicios de la cosa. Si son aparentes, el comprador debe rechazar la mercancía al recibirla. Si son ocultos, en la compraventa mercantil dispone de 30 días desde la entrega (art. 342 CCom). Es un plazo más corto que el civil, de seis meses.

Las grietas eran internas y no se veían, así que son vicios ocultos. La entrega fue el 3 de mayo y la reclamación el 25, dentro de los 30 días. Arga puede exigir que Rodal responda del saneamiento.

En agosto ese plazo habría caducado. Solo quedaría sostener que las piezas son del todo inútiles para su destino. Entonces habría entrega de cosa distinta y no un simple vicio, lo que permite reclamar por incumplimiento durante cinco años (art. 1964 CC). Es una vía más exigente, porque hay que probar esa inutilidad.

Por tanto, la reclamación del 25 de mayo es válida.`,
['Identifica la compraventa mercantil y los vicios ocultos','Explica el plazo de 30 días desde la entrega y qué ocurre al pasar','Cuenta los días desde el 3 de mayo y concluye: en mayo reclama a tiempo y en agosto ya no'],'arts. 325 y 342 CCom; arts. 1490 y 1964 CC',
['Dos preguntas: ¿la venta es civil, mercantil o de consumo? ¿El defecto se veía al recibir las piezas?','Código de Comercio, arts. 325 y 342. El plazo es mucho más corto que en el Código Civil.','1) Calificar la venta. 2) Tipo de vicio. 3) Plazo y cuenta desde el 3 de mayo. 4) Escenario de agosto y vía alternativa.'],[3,'2.1.1 y 2.1.2']);
p('dB5',2,'¿Qué calificación jurídica tiene el acuerdo con las otras dos empresas y qué consecuencias puede tener?',
`Es un acuerdo colusorio prohibido, un cártel.

La Ley de Defensa de la Competencia prohíbe todo acuerdo, decisión o práctica concertada que tenga por objeto o efecto impedir, restringir o falsear la competencia en todo o parte del mercado nacional. En particular, menciona la fijación de precios y el reparto del mercado (art. 1 LDC). Si afecta al comercio entre Estados de la UE, se aplica también el art. 101 TFUE.

Aquí hay las dos conductas: un precio mínimo común y el reparto de clientes por provincias. Que se haya hecho por mensajes y sin contrato es indiferente, porque la norma no exige forma. Tampoco es posible defender que beneficia a los consumidores: elimina la competencia en precio entre los participantes.

Las consecuencias son la nulidad del acuerdo, multas de la CNMC, que pueden llegar al 10 % del volumen de negocio, y la obligación de indemnizar a los clientes que pagaron de más.

Arga puede acogerse al programa de clemencia: si es la primera en aportar pruebas, puede quedar exenta de la multa.

No es abuso de posición dominante, porque no actúa una empresa dominante, sino varias que coordinan su conducta.

Por tanto, Arga debe abandonar el acuerdo y valorar la clemencia.`,
['Identifica la conducta colusoria o cártel','Explica la prohibición, que no exige forma escrita, y sus consecuencias','Aplica el precio mínimo y el reparto de clientes, y concluye que el acuerdo está prohibido'],'art. 1 LDC y art. 101 TFUE',
['Son competidores que dejan de competir porque se han puesto de acuerdo. ¿Cómo se llama esa conducta?','Ley de Defensa de la Competencia: el art. 1 y el art. 2 regulan dos conductas distintas. ¿Cuál es esta?','1) Calificar. 2) Requisitos: acuerdo y efecto en el mercado. 3) Las dos conductas del caso. 4) Consecuencias. 5) Salida posible para Arga.'],[4,'4.2.1']);
p('dB6',2,'¿A quién pertenece el sensor de Irene? ¿Vale la renuncia que firmó?',
`Es una invención mixta: la empresa puede quedarse con la titularidad o con un derecho de uso, pero debe compensar a Irene. La renuncia es nula.

La Ley de Patentes distingue tres casos. Si el trabajador fue contratado para investigar, el invento es de la empresa (art. 15 LP). Si no tiene relación con ese cometido ni con los medios de la empresa, es del trabajador (art. 16 LP). Si no fue contratado para investigar, pero han influido de forma predominante los conocimientos adquiridos en la empresa o los medios de esta, el empresario puede asumir la titularidad o reservarse el uso (art. 17 LP).

Irene es operaria de montaje, así que no se le aplica el primer supuesto. Desarrolló el sensor con material y conocimientos del laboratorio, por lo que encaja en el tercero.

A cambio tiene derecho a una compensación económica justa, según la importancia industrial y comercial del invento, los medios de la empresa y su propia aportación. Irene debe comunicar la invención por escrito a Arga en el plazo de un mes desde que la termina; si no lo hace, pierde sus derechos. Desde que recibe esa comunicación, Arga tiene tres meses para evaluarla y decir por escrito si la asume. Si deja pasar el plazo, Irene puede pedir la patente (art. 18 LP).

La renuncia anticipada a estos derechos es nula (art. 19 LP).

Por tanto, Arga puede asumir el sensor, pero pagando a Irene.`,
['Identifica la invención laboral y sus tres tipos','Explica por qué es mixta, la compensación y la nulidad de la renuncia anticipada','Aplica que Irene es operaria y usó el laboratorio, y concluye que Arga puede asumir el invento pagando'],'arts. 15 a 19 LP',
['¿Contrataron a Irene para investigar? ¿Con qué medios inventó? Con eso se elige entre tres categorías.','Ley 24/2015, de Patentes, arts. 15 a 19: invenciones de la empresa, libres y mixtas.','1) Las tres clases. 2) Descarta con los hechos. 3) Derechos de cada parte. 4) Deber de comunicar. 5) La renuncia.'],[4,'4.3.2, sobre invenciones laborales']);
p('dB7',3,'¿Está Arga obligada a pedir el concurso? ¿Qué puede hacer para evitar la insolvencia?',
`No está obligada. Puede acudir al preconcurso y negociar un plan de reestructuración.

La ley distingue tres situaciones. Hay insolvencia actual cuando el deudor no puede cumplir regularmente sus obligaciones exigibles. Es inminente cuando prevé que no podrá hacerlo en los tres meses siguientes (art. 2 TRLC). Y hay probabilidad de insolvencia cuando es previsible que, sin un plan, no podrá cumplir las obligaciones que venzan en los dos años siguientes (art. 584 TRLC).

Arga paga hoy y el problema llegará en catorce meses: está en probabilidad de insolvencia. El deber de pedir el concurso en dos meses solo nace con la insolvencia actual (art. 5 TRLC).

Puede comunicar al juzgado la apertura de negociaciones con los acreedores (art. 585 TRLC). Durante tres meses, prorrogables por otros tres, no se pueden iniciar ejecuciones sobre los bienes necesarios para la actividad, y los contratos necesarios siguen en vigor. Los administradores mantienen sus facultades.

El objetivo es un plan de reestructuración (art. 614 TRLC), por ejemplo con esperas o quitas. Si se homologa, puede extenderse a acreedores que votaron en contra. No es una microempresa, porque tiene 120 trabajadores, así que puede usar esta vía.

Por tanto, debe actuar ya, pero sin necesidad de concurso.`,
['Identifica la probabilidad de insolvencia y el derecho preconcursal','Explica los tres grados de insolvencia, la comunicación y el plan de reestructuración','Aplica los catorce meses y concluye que no hay deber de pedir el concurso'],'arts. 2, 5, 584 y 585 TRLC',
['Hoy paga. El problema llega en catorce meses. ¿Es insolvencia actual, inminente o un tercer estado?','TRLC: art. 5 (cuándo nace el deber) y libro segundo, arts. 584 y siguientes (preconcurso).','1) Los tres estados y sus plazos. 2) Encaja a Arga. 3) ¿Hay deber de pedir concurso? 4) Comunicación y efectos. 5) Qué es el plan.'],[5,'1.1.1, 9.1 y 9.2']);
p('dB8',3,'¿Qué debe hacer el banco con el cheque y cuánto puede reclamar Rodal a Arga?',
`El banco debe pagar los 9.000 € disponibles, y Rodal puede reclamar a Arga los 3.000 € restantes, más un 10 % y los daños.

El cheque vence siempre a la vista. Aunque lleve fecha posterior, si se presenta antes es pagadero el día de su presentación (art. 134 LCCh). Que Arga pusiera 30 de junio no impide cobrarlo el 10.

El librado que tiene fondos del librador está obligado a pagar. Si la provisión es parcial, debe entregar esa parte (art. 108 LCCh): 9.000 €.

Rodal no puede actuar cambiariamente contra el banco por el resto. En el cheque no hay aceptación, así que el librado no es obligado cambiario (art. 109 LCCh). Su acción es de regreso contra Arga, la libradora, tras acreditar el impago con protesto o con una declaración equivalente del banco o de la cámara de compensación (art. 146 LCCh).

Quien libra un cheque sin fondos suficientes debe pagar además el 10 % de la cantidad no cubierta y los daños (art. 108 LCCh). El 10 % de 3.000 € son 300 €.

Por tanto, Rodal cobra 9.000 € del banco y reclama a Arga 3.300 €, más los daños que pruebe.`,
['Identifica el cheque posdatado y la provisión de fondos parcial','Explica el vencimiento a la vista, el pago parcial y que el banco no es obligado cambiario','Calcula 9.000 €, 3.000 € y 300 €, y concluye a quién se reclama'],'arts. 108, 109, 134 y 146 LCCh',
['¿Sirve de algo poner una fecha futura en un cheque? Piensa cuándo vence siempre.','LCCh: art. 134 (vencimiento) y art. 108 (fondos insuficientes y recargo).','1) Vencimiento. 2) Qué paga el banco. 3) ¿Acción contra el banco? 4) Acción contra Arga. 5) Cálculo del recargo.'],[6,'3.1 a 3.3']);
p('dB9',4,'Samir no estaba de alta. ¿Queda protegido? ¿Qué responsabilidad tiene la empresa?',
`Sí queda protegido, y la empresa puede tener que asumir el coste de las prestaciones.

El empresario debe solicitar el alta antes de que el trabajador empiece a prestar servicios. Si no lo hace, la ley evita que el perjudicado sea el trabajador: a efectos de accidentes de trabajo, enfermedades profesionales, desempleo y asistencia sanitaria se le considera en alta de pleno derecho (art. 166.4 LGSS). Es la llamada alta presunta.

Samir se lesionó mientras trabajaba, en tiempo y lugar de trabajo, por lo que se presume accidente laboral (art. 156.3 LGSS). Tiene derecho a asistencia sanitaria y, si no puede trabajar, al subsidio de incapacidad temporal. No se exige cotización previa por tratarse de un accidente, así que no importa que fuera su segundo día.

La empresa incumplió sus obligaciones de alta y cotización y puede ser declarada responsable de las prestaciones (art. 167 LGSS). La entidad gestora o la mutua las anticipa al trabajador y después puede reclamárselas a la empresa. Además comete una infracción administrativa grave (art. 22 LISOS) y debe las cuotas con recargo. Dar el alta después del accidente no borra esa responsabilidad.

Por tanto, Samir cobra y Arga responde.`,
['Identifica el alta de pleno derecho y la responsabilidad empresarial','Explica para qué contingencias opera y cómo se anticipa y se reclama el pago','Aplica el accidente del segundo día y concluye: protegido, y la empresa responde'],'arts. 156.3, 166.4 y 167 LGSS',
['¿Sería justo que Samir pagara el olvido de la empresa? La ley crea un alta automática para algunas contingencias.','LGSS: art. 166.4 (alta de pleno derecho) y art. 167 (responsabilidad en las prestaciones).','1) Obligación de alta previa. 2) Efecto de no cumplirla para Samir. 3) Tipo de contingencia y prestación. 4) Consecuencias para Arga.'],[7,'6.3, 7.2.4 y 8.1']);
p('dB10',4,'¿Infringió Marta su deber de sigilo? ¿Es correcta la forma en que la han despedido?',
`No infringió el sigilo, y además la empresa incumplió las garantías de los representantes.

Los miembros del comité deben guardar sigilo sobre la información que la empresa les haya comunicado expresamente con carácter reservado, en legítimo y objetivo interés de esta (art. 65.2 ET). No alcanza a cualquier dato. El informe trataba de accidentes laborales, un asunto de interés directo para la plantilla, y se entregó sin advertir que fuera reservado. Informar a sus representados forma parte de las funciones de Marta (art. 64.7.e ET).

En cuanto a la forma, el despido disciplinario de un representante exige un expediente contradictorio previo, en el que se oye a la persona interesada y al resto del comité (arts. 55.1 y 68.a ET). Aquí solo hubo una carta.

Tampoco puede ser despedida por actos propios de su representación, garantía que dura hasta un año después de acabar el mandato (art. 68.c ET). Si el despido se declara improcedente, es Marta, y no la empresa, quien elige entre la readmisión y la indemnización (art. 56.4 ET). Si se acredita que es una represalia por su actividad representativa, sería nulo por vulnerar la libertad sindical, con readmisión obligatoria.

Por tanto, el despido no es ajustado a derecho.`,
['Identifica el deber de sigilo y las garantías de los representantes unitarios','Explica el límite del sigilo, el expediente contradictorio y el derecho de opción','Aplica el informe no reservado y la simple carta, y concluye sobre el despido'],'arts. 64.7, 65.2, 68 y 56.4 ET',
['Marta no es una trabajadora cualquiera: tiene deberes propios, pero también garantías propias.','Estatuto de los Trabajadores: art. 65 (sigilo) y art. 68 (garantías).','1) Qué información está protegida. 2) ¿Lo estaba esta? 3) Trámite obligatorio antes de despedirla. 4) Quién elige si es improcedente. 5) Posible nulidad.'],[8,'3.1.4 y 3.1.5']);

G={grupo:'Tomás y Horno Real, S.L.',ctx:`Tomás tiene un obrador de pan en Valladolid, a su nombre y sin sociedad. Está casado con Julia en régimen de gananciales. Compraron juntos su vivienda en 2018. Julia es dueña, además, de un piso que heredó de su abuela. Tomás debe 45.000 € a su proveedor de harina por compras del negocio.

Tomás también tiene el 20 % de Horno Real, S.L., una fábrica de pan con 60 trabajadores. Los demás socios son Rosa, administradora única, y Félix. Los estatutos no dicen nada sobre la transmisión de participaciones. Tomás quiere vender las suyas a su vecino Andrés mediante un documento privado, y no piensa avisar a nadie.

Horno Real tiene un capital de 20.000 €. En enero las pérdidas dejaron su patrimonio neto en 4.000 €. En julio Rosa aún no ha convocado la junta ni tomado ninguna medida. En abril compró levadura por 6.000 € que la sociedad no puede pagar.

El obrador de Tomás está asegurado contra incendios por 60.000 €, aunque su valor real es de 100.000 €. Un fuego causa daños por 30.000 €. La aseguradora se niega a pagar porque Tomás no dijo que tenía un horno de leña. El cuestionario que le presentó no preguntaba por el tipo de horno.

Un competidor, Pan Norte, anuncia que su pan es «100 % masa madre», lo que es falso, y publica en redes que Tomás usa harina caducada, algo que también es falso.

Tomás usa una amasadora mediante un contrato de leasing con Lease Duero, S.A. Un acreedor consigue que se embarguen sus bienes y quiere incluir la máquina.

Tomás firma un pagaré de 6.000 € a favor de Harinas Duero. Su hermano Raúl lo avala. Al vencimiento nadie paga y Harinas Duero reclama directamente a Raúl. Este contesta que antes deben ir contra Tomás y que, además, la harina llegó en mal estado.

Finalmente Tomás es declarado en concurso y se liquidan sus bienes. Siempre ha actuado de buena fe. Quedan sin pagar 30.000 € a un banco, 4.000 € a la Agencia Tributaria, 3.000 € de alimentos a un hijo y 2.000 € de indemnización a un trabajador por un accidente laboral.

Tomás cierra el obrador y despide por causas económicas a Lucía, que ha cotizado 800 días en los últimos seis años. Otro empleado, Marc, se había marchado antes por voluntad propia.

En Horno Real los trabajadores inician una huelga legal y pacífica. Rosa cierra la fábrica «para que aprendan» y lo comunica a la autoridad laboral tres días después.`};
p('dC1',1,'¿Con qué bienes se puede cobrar el proveedor de harina?',
`Con todos los bienes de Tomás y con los gananciales, incluida la vivienda. No con el piso heredado de Julia.

Tomás ejerce el comercio en nombre propio: es empresario individual (art. 1 CCom). No hay una sociedad que separe patrimonios, de modo que responde con todos sus bienes, presentes y futuros (art. 1911 CC).

Al estar casado en gananciales hay que distinguir masas. La vivienda se compró durante el matrimonio, así que es común. Los bienes gananciales responden directamente de las deudas contraídas por un cónyuge en el ejercicio de su profesión u oficio (arts. 1362.4.º y 1365.2.º CC). Desde la Ley 16/2022 no hace falta el consentimiento de Julia.

El piso es privativo de Julia, porque lo recibió por herencia. Solo respondería si ella hubiera consentido, por ejemplo avalando la deuda, y no consta.

Si Tomás se hubiera inscrito como emprendedor de responsabilidad limitada, podría haber protegido su vivienda habitual dentro de ciertos límites (Ley 14/2013). El caso no lo dice. Con separación de bienes, régimen supletorio en Cataluña o Baleares, no habría bienes comunes.

Por tanto, el proveedor puede dirigirse contra los bienes de Tomás y la vivienda común.`,
['Identifica al empresario individual y la responsabilidad patrimonial universal','Explica que los gananciales responden de las deudas del negocio y los privativos del cónyuge no','Clasifica vivienda y piso heredado y concluye con cuáles se cobra'],'arts. 1911, 1362.4.º y 1365.2.º CC',
['No hay sociedad: ¿con qué responde Tomás? Después separa tres grupos: lo suyo, lo común y lo de Julia.','Código Civil: art. 1911 y, para los gananciales, arts. 1362 y 1365. Cuidado: los arts. 6 a 12 CCom se derogaron en 2022.','1) Condición de Tomás. 2) Responsabilidad universal. 3) Vivienda de 2018: ¿de quién es? 4) Piso heredado: ¿de quién es? 5) Forma de limitarla.'],[4,'3.2.1 y 3.2.2']);
p('dC2',1,'¿Puede Tomás vender así sus participaciones a Andrés?',
`No. Debe pedir la autorización de la sociedad y formalizar la venta en documento público.

La sociedad limitada tiene carácter cerrado: importa quién es socio. Por eso la transmisión voluntaria de participaciones entre vivos está restringida, al contrario que la de las acciones, que es libre por regla general.

La ley la declara libre entre socios y a favor del cónyuge, ascendientes, descendientes o sociedades del mismo grupo (art. 107.1 LSC). Andrés es un vecino, así que no entra en ninguna excepción.

Como los estatutos no dicen nada, se aplica el régimen legal (art. 107.2 LSC). Tomás debe comunicar por escrito a los administradores el número de participaciones, la identidad del comprador y el precio. La junta decide por mayoría ordinaria. Solo puede denegarlo si presenta a otros socios o terceros que compren todas las participaciones, y la propia sociedad también podría adquirirlas.

Además, la transmisión debe constar en documento público (art. 106 LSC), por lo que el documento privado no basta.

Si vende sin cumplir, la transmisión no producirá efectos frente a la sociedad, que no reconocerá a Andrés como socio (art. 112 LSC).

Por tanto, Tomás puede vender, pero siguiendo el procedimiento.`,
['Identifica la transmisión de participaciones y el carácter cerrado de la S.L.','Explica las transmisiones libres, el procedimiento de autorización y la forma','Comprueba que Andrés es un extraño y concluye qué efectos tendría vender sin avisar'],'arts. 106, 107 y 112 LSC',
['Son participaciones, no acciones. ¿Se puede meter a cualquiera en una S.L.?','LSC, arts. 106 (forma) y 107 (cuándo es libre y cuándo no).','1) Diferencia con las acciones. 2) A quién se puede vender libremente. 3) ¿Encaja Andrés? 4) Pasos a seguir. 5) Forma y consecuencia de incumplir.'],[2,'3.4.4']);
p('dC3',1,'¿Puede el vendedor de la levadura reclamar a Rosa personalmente los 6.000 €?',
`Sí. Rosa responde solidariamente de esa deuda por no haber promovido la disolución.

En una S.L. los socios y administradores no responden, en principio, de las deudas sociales. Sin embargo, la ley obliga a actuar cuando existe una causa de disolución. Una de ellas es que las pérdidas dejen el patrimonio neto por debajo de la mitad del capital social (art. 363.1.e LSC). La mitad de 20.000 € son 10.000 €, y el patrimonio neto es de 4.000 €. La causa existe desde enero.

El administrador debe convocar la junta en dos meses para que acuerde la disolución o las medidas que la eviten, como aumentar o reducir el capital. Si la sociedad es insolvente, debe pedir el concurso (art. 365 LSC). En julio Rosa no había hecho nada y el plazo venció en marzo.

El administrador que incumple responde solidariamente de las obligaciones sociales posteriores a la causa de disolución (art. 367 LSC). La levadura se compró en abril, así que la deuda es posterior. Además, se presume posterior salvo prueba en contrario.

Por tanto, el proveedor puede exigir los 6.000 € tanto a Horno Real como a Rosa. No necesita probar que ella causó el daño.`,
['Identifica la causa de disolución por pérdidas y la responsabilidad por deudas','Explica el deber de convocar en dos meses y la responsabilidad solidaria por deudas posteriores','Calcula 10.000 € frente a 4.000 €, ordena las fechas y concluye que Rosa responde'],'arts. 363.1.e, 365 y 367 LSC',
['Compara el patrimonio neto con el capital. ¿Qué tendría que haber hecho Rosa y cuándo?','LSC, arts. 363 (causas), 365 (deber) y 367 (consecuencia para el administrador).','1) Haz el cálculo de la mitad del capital. 2) Deber y plazo. 3) Fecha en que venció. 4) ¿La compra es anterior o posterior a la causa? 5) Quién responde.'],[2,'3.8.1']);
p('dC4',2,'¿Debe pagar la aseguradora? ¿Cuánto?',
`Sí debe pagar, pero 18.000 € y no 30.000 €.

El tomador tiene el deber de declarar el riesgo, pero la ley lo limita al cuestionario que le presenta el asegurador. Si algo no se pregunta, no hay obligación de decirlo (art. 10 LCS). El cuestionario no preguntaba por el tipo de horno, así que Tomás no ocultó nada. Es la aseguradora la que debía elaborar un cuestionario completo. Solo quedaría liberada si Tomás hubiera mentido con dolo o culpa grave.

En los seguros de daños rige el principio indemnizatorio: el seguro repara, pero no enriquece. Se compara la suma asegurada con el valor del interés. Tomás aseguró por 60.000 € algo que vale 100.000 €: existe infraseguro. En ese caso la aseguradora paga en la misma proporción en que cubre el interés (art. 30 LCS), salvo que se haya pactado otra cosa.

60.000 / 100.000 = 60 %. El 60 % de 30.000 € son 18.000 €. Tomás soporta los 12.000 € restantes.

La aseguradora debe pagar el importe mínimo que pueda deber en 40 días desde que se le comunicó el siniestro (art. 18 LCS). Si se retrasa sin causa justificada, debe intereses de demora especiales (art. 20 LCS).

Por tanto, Tomás puede exigir 18.000 €.`,
['Identifica el deber de declaración del riesgo y el infraseguro','Explica el papel del cuestionario y la regla proporcional','Calcula el 60 % y concluye que se pagan 18.000 €'],'arts. 10, 18, 20 y 30 LCS',
['Son dos problemas. Uno: ¿había que decir algo que no te preguntan? Otro: aseguró 60 de algo que vale 100.','Ley 50/1980, de Contrato de Seguro: art. 10 (cuestionario) y art. 30 (cuando la suma asegurada es menor que el valor).','1) Deber de declarar y límite. 2) ¿Hubo ocultación? 3) Relación entre suma y valor. 4) Regla de tres. 5) Plazo de pago.'],[3,'7.4 y 7.5.1']);
p('dC5',2,'¿Qué infracciones comete Pan Norte y qué puede hacer Tomás?',
`Comete dos actos de competencia desleal: engaño y denigración. Tomás puede demandarla.

Ambas conductas se realizan en el mercado y buscan atraer clientes, por lo que se aplica la Ley de Competencia Desleal.

Anunciar «100 % masa madre» sin serlo es un acto de engaño: es información falsa sobre las características del producto, capaz de alterar la decisión de compra (art. 5 LCD). También es publicidad ilícita por engañosa (art. 3 LGP).

Decir que Tomás usa harina caducada es un acto de denigración: son manifestaciones sobre un tercero aptas para menoscabar su crédito (art. 9 LCD). Solo serían lícitas si fueran exactas, verdaderas y pertinentes, y son falsas. No es publicidad comparativa permitida, porque esta exige comparar de forma objetiva características verificables (art. 10 LCD).

Tomás puede pedir que se declare la deslealtad, que cese la conducta, que se retiren y rectifiquen las publicaciones y que se le indemnicen los daños si hubo dolo o culpa (art. 32 LCD). El plazo es de un año desde que pudo actuar y conoció al autor, y como máximo tres desde que terminó la conducta (art. 35 LCD).

Por tanto, Tomás tiene acción por ambas conductas.`,
['Identifica dos ilícitos distintos: engaño y denigración','Explica los requisitos de cada uno y las acciones disponibles','Asigna cada mensaje a su ilícito y concluye qué puede pedir Tomás'],'arts. 5, 9, 10 y 32 LCD; art. 3 LGP',
['Hay dos mensajes: uno sobre el pan propio y otro sobre el de Tomás. Son dos conductas con nombres distintos.','Ley 3/1991, de Competencia Desleal: art. 5, art. 9 y, para las acciones, art. 32.','1) Ámbito de la ley. 2) Primer mensaje. 3) Segundo mensaje y prueba de veracidad. 4) Acciones. 5) Plazos.'],[4,'4.2.2 y 4.4.2']);
p('dC6',2,'¿Puede embargarse la amasadora? Si la máquina no sirve para lo que Tomás necesitaba, ¿responde Lease Duero?',
`No puede embargarse y, normalmente, Lease Duero no responde de que la máquina no sea adecuada.

En el leasing o arrendamiento financiero intervienen tres sujetos. El usuario elige un bien, la sociedad de leasing lo compra al fabricante y se lo cede por un tiempo a cambio de cuotas. Al final, el usuario puede prorrogar, devolver el bien o comprarlo por un valor residual. Esta opción de compra lo distingue de un simple alquiler. Su regulación legal es parcial, y muchas reglas proceden de cláusulas habituales.

Mientras Tomás no ejerza la opción, la amasadora es de Lease Duero. Tomás responde con sus bienes (art. 1911 CC), no con los ajenos. Si se embarga por error, Lease Duero puede acreditar su propiedad y pedir que se levante el embargo, mediante una tercería de dominio.

Respecto de la adecuación, lo habitual es que el contrato diga que el usuario ha elegido el bien y que la sociedad de leasing no responde de que sirva para sus fines. También suelen corresponder al usuario el seguro y el mantenimiento. Tomás tendría que dirigirse contra el fabricante, según lo pactado.

Por tanto, el acreedor no puede cobrarse con la máquina. Habría que leer el contrato para confirmar lo segundo.`,
['Identifica el leasing, sus tres sujetos y la opción de compra','Explica quién es propietario y cómo se reparten los riesgos en las cláusulas habituales','Aplica el embargo y la inadecuación, y concluye sobre ambos'],'art. 1911 CC y disp. adic. 3.ª Ley 10/2014',
['Tomás usa la máquina y paga cuotas. ¿Es suya? El contrato tiene nombre inglés.','No hay una ley completa que lo regule. Apóyate en el art. 1911 CC: se responde con los bienes propios.','1) Definir el contrato. 2) Quién es el dueño. 3) Consecuencia para el embargo. 4) Cláusula típica sobre la elección del bien. 5) Contra quién reclamar.'],[3,'5.3']);
p('dC7',3,'¿Tiene razón Raúl al negarse a pagar el pagaré?',
`No. Como avalista responde igual que Tomás y no puede usar ninguno de los dos argumentos.

En el pagaré el firmante promete pagar una cantidad y queda obligado como el aceptante de una letra (art. 97 LCCh). Al pagaré se le aplican también las normas del aval (art. 96 LCCh).

El aval cambiario es una garantía personal por la que alguien asegura el pago de otro obligado. No es una simple fianza. La fianza ordinaria es accesoria y subsidiaria, y el fiador puede pedir que antes se persigan los bienes del deudor (beneficio de excusión, art. 1830 CC). El avalista, en cambio, es deudor solidario. Harinas Duero puede empezar por él.

Tampoco puede alegar el mal estado de la harina. El avalista responde de igual manera que el avalado, pero no puede oponer las excepciones personales de este (art. 37 LCCh). El aval es autónomo, y vale incluso si la obligación garantizada fuera nula por una causa distinta de un vicio de forma. Ese defecto pertenece a la compraventa entre Tomás y Harinas Duero.

La acción contra el firmante y su avalista es directa, no necesita protesto y prescribe a los tres años (art. 88 LCCh).

Por tanto, Raúl debe pagar los 6.000 €. Después podrá reclamárselos a Tomás.`,
['Identifica el pagaré y el aval cambiario, distinto de la fianza','Explica la solidaridad, la autonomía y la falta de beneficio de excusión','Rechaza los dos argumentos de Raúl y concluye que paga y puede repetir'],'arts. 37, 88, 96 y 97 LCCh; art. 1830 CC',
['Raúl habla como si fuera un fiador. ¿Lo es, o su garantía es más fuerte?','LCCh, arts. 35 a 37 (aval), aplicables al pagaré. Compáralo con el art. 1830 CC.','1) Posición de Tomás. 2) Naturaleza de la garantía. 3) Primer argumento: orden de reclamación. 4) Segundo argumento: la harina. 5) Qué puede hacer Raúl tras pagar.'],[6,'2.7 y 4.1']);
p('dC8',3,'¿Puede librarse Tomás de las deudas que quedan? ¿De cuáles?',
`Sí. Puede obtener la exoneración del pasivo insatisfecho, conocida como segunda oportunidad, pero solo de parte de las deudas.

Al terminar el concurso de una persona natural, el deudor sigue obligado a pagar lo que falta, salvo que obtenga la exoneración (arts. 486 y siguientes TRLC). Es un derecho del deudor persona natural de buena fe. No la obtendría si su concurso fuera declarado culpable, si hubiera sido condenado por ciertos delitos o si hubiera incumplido sus deberes de colaboración (art. 487 TRLC). Tomás cumple, y como sus bienes ya se han liquidado puede pedirla sin plan de pagos.

Deuda por deuda (art. 489 TRLC):
Banco, 30.000 €: se exonera, porque es un crédito ordinario sin garantía.
Agencia Tributaria, 4.000 €: la regla es que el crédito público no se exonera, pero hay una excepción hasta 10.000 €. Los primeros 5.000 € se exoneran íntegros, así que se cancela.
Alimentos, 3.000 €: no se exonera.
Indemnización por accidente de trabajo, 2.000 €: no se exonera.

Los acreedores podrían pedir la revocación dentro de los tres años siguientes, por ejemplo si ocultó bienes.

Por tanto, Tomás se libera de 34.000 € y sigue debiendo 5.000 €. Una sociedad como Horno Real no podría acogerse.

Matiz: por su tamaño, el obrador seguiría probablemente el procedimiento especial para microempresas y no el concurso ordinario. La exoneración también puede pedirse en él.`,
['Identifica la exoneración del pasivo insatisfecho','Explica la buena fe, quién puede pedirla y qué deudas quedan fuera','Clasifica las cuatro deudas y concluye: 34.000 € exonerados y 5.000 € pendientes'],'arts. 486, 487 y 489 TRLC',
['Popularmente se llama segunda oportunidad. Pero algunas deudas no se perdonan nunca.','TRLC, arts. 486 y siguientes. El art. 489 enumera las deudas no exonerables.','1) Nombre y finalidad. 2) Requisitos personales. 3) Las cuatro deudas, una a una. 4) Suma. 5) Riesgo de revocación.'],[5,'8.2']);
p('dC9',4,'¿Tienen Lucía y Marc derecho a la prestación por desempleo? ¿Durante cuánto tiempo?',
`Lucía sí, durante 240 días. Marc no.

La prestación contributiva por desempleo exige estar en alta o situación asimilada, haber cotizado al menos 360 días en los seis años anteriores, encontrarse en situación legal de desempleo, no haber alcanzado la edad de jubilación e inscribirse como demandante de empleo con el acuerdo de actividad (art. 266 LGSS).

Lucía ha perdido su trabajo por un despido por causas económicas, es decir, por decisión del empresario. Está en situación legal de desempleo (art. 267 LGSS). Ha cotizado 800 días, más de los 360 exigidos. Según la escala legal, de 720 a 899 días cotizados corresponden 240 días de prestación (art. 269 LGSS).

La cuantía es el 70 % de la base reguladora los primeros 180 días y el 60 % desde el día 181, con topes máximos y mínimos (art. 270 LGSS). Debe solicitarla en los quince días siguientes. Si se retrasa, pierde los días que hayan pasado (art. 268 LGSS).

Marc se fue por voluntad propia. La baja voluntaria no es situación legal de desempleo (art. 267.2 LGSS), aunque tenga cotización suficiente. Sería distinto si se hubiera ido por un incumplimiento grave del empresario.

Por tanto, solo cobra Lucía.`,
['Identifica la prestación contributiva por desempleo y la situación legal de desempleo','Explica los requisitos, la duración según lo cotizado y la cuantía','Aplica 800 días y la baja voluntaria, y concluye para cada uno'],'arts. 266 a 270 LGSS',
['Los dos están en paro, pero ¿cómo perdió cada uno su trabajo?','LGSS, arts. 266 (requisitos), 267 (situación legal de desempleo) y 269 (duración).','1) Requisitos. 2) Lucía: causa y días cotizados. 3) Duración: es un tercio aproximado de lo cotizado, por tramos. 4) Porcentajes. 5) Marc.'],[7,'9.11']);
p('dC10',4,'¿Es legal el cierre de la fábrica? ¿Qué consecuencias tiene?',
`No. Es un cierre patronal ilegal, y Horno Real debe pagar los salarios.

El cierre patronal es el cierre temporal del centro decidido por el empresario en un conflicto colectivo. La Constitución permite a los empresarios adoptar medidas de conflicto (art. 37.2 CE), pero no lo equipara a la huelga, que es un derecho fundamental (art. 28.2 CE). Solo se admite el cierre defensivo y en tres casos: peligro notorio de violencia para las personas o daño grave para las cosas, ocupación ilegal del centro, o irregularidades que impidan gravemente el proceso normal de producción (art. 12 RDLRT).

La huelga de Horno Real es legal y pacífica, y no se menciona ninguna de esas circunstancias. Rosa cierra «para que aprendan»: es un cierre de represalia que vacía de contenido el derecho de huelga (STC 11/1981).

Además falla la forma. No se necesita autorización, pero hay que comunicarlo a la autoridad laboral en 12 horas (art. 13 RDLRT), y Rosa tardó tres días.

El cierre ilegal obliga a abonar los salarios de quienes no pudieron trabajar por él y a cotizar por ellos, y puede sancionarse (art. 15 RDLRT). Quienes hacían huelga no cobran por los días en que la secundaron.

Por tanto, Rosa debe reabrir de inmediato.`,
['Identifica el cierre patronal y su diferencia con el derecho de huelga','Explica las tres causas, el plazo de comunicación y los efectos','Aplica la huelga pacífica, la frase de Rosa y los tres días, y concluye que es ilegal'],'arts. 12, 13 y 15 RDLRT; arts. 28.2 y 37.2 CE',
['La empresa también tiene una medida de presión, pero no vale lo mismo que la huelga. ¿Cuándo se admite?','RDLRT, art. 12 (tres causas) y art. 13 (plazo para comunicarlo, contado en horas).','1) Concepto. 2) Jerarquía frente a la huelga. 3) Las tres causas: ¿hay alguna? 4) Forma. 5) Quién cobra.'],[8,'6']);

for(const c of CASOS){G={grupo:c.grupo,ctx:c.ctx};for(const x of c.ps)p(...x)}
G=null;
for(const [id,t,q,mo,...x] of CORTOS)p(id,t,q,mo.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'),...x);
p('dm1',1,'El Gobierno aprueba un reglamento sobre etiquetado que contradice una ley vigente. Al mismo tiempo entra en vigor un reglamento de la Unión Europea sobre esa materia, y una empresa dice que no le obliga hasta que España apruebe una ley.\n\n¿Qué norma se aplica en cada caso?',
`Prevalece la ley sobre el reglamento del Gobierno, y el reglamento europeo se aplica directamente.

Las normas españolas se ordenan por jerarquía. Un reglamento es una norma del Gobierno, sin fuerza de ley y de rango inferior. No puede contradecir la ley, y si lo hace carece de validez (art. 9.3 CE y art. 1.2 CC). No debe confundirse con el decreto ley ni con el decreto legislativo, que también dicta el Gobierno pero sí tienen rango de ley (arts. 82 a 86 CE).

En la Unión Europea hay que distinguir. El reglamento tiene alcance general, es obligatorio en todos sus elementos y directamente aplicable en cada Estado miembro. La directiva obliga en cuanto al resultado y necesita que cada Estado la transponga (art. 288 TFUE).

La empresa confunde ambas figuras. Al tratarse de un reglamento, le obliga desde su entrada en vigor, sin ley española. Si una norma nacional lo contradice, se aplica la europea por el principio de primacía.

Por tanto, el reglamento del Gobierno no puede aplicarse contra la ley, y la empresa debe cumplir el europeo.`,
['Identifica el principio de jerarquía y el tipo de norma europea','Explica que el reglamento interno no puede contradecir la ley y distingue reglamento y directiva','Aplica y concluye: la ley prevalece sobre el reglamento del Gobierno, y el europeo obliga a la empresa'],'art. 9.3 CE, art. 1.2 CC y art. 288 TFUE',
['Aparecen dos «reglamentos» que no tienen nada que ver. ¿Quién dicta cada uno?','Art. 1.2 del Código Civil para la jerarquía y art. 288 TFUE para las normas europeas.','1) Rango del reglamento del Gobierno. 2) Consecuencia de contradecir la ley. 3) Reglamento europeo frente a directiva. 4) Respuesta a la empresa.'],[1,'1.4 y 2.1.2']);
p('dm2',1,'Alba, Quim y Leo forman una sociedad comanditaria simple. Leo es socio comanditario y aportó 10.000 €. Durante la enfermedad de Alba, Leo negocia y firma contratos en nombre de la sociedad. Una de esas operaciones deja una deuda de 50.000 €.\n\n¿Podía Leo actuar así? ¿Cuánto arriesga?',
`No podía. El comanditario no puede intervenir en la gestión, y al hacerlo se arriesga a perder la protección de su responsabilidad limitada.

En la sociedad comanditaria simple hay dos clases de socios. Los colectivos gestionan y responden de las deudas de forma personal, ilimitada y solidaria, después de la sociedad. Los comanditarios aportan capital y solo responden hasta lo aportado o comprometido (art. 148 CCom).

A cambio de ese límite, la ley prohíbe al comanditario realizar actos de administración, ni siquiera como apoderado de los socios gestores (art. 148 CCom). Tampoco puede incluir su nombre en la razón social. Si lo hace, responde frente a terceros como un socio colectivo (art. 147 CCom).

En principio, el riesgo de Leo son sus 10.000 €. Pero negoció y firmó contratos, es decir, realizó actos de gestión prohibidos. Tendrá que responder ante la sociedad del daño causado. Además, el tercero puede sostener que creyó tratar con un socio gestor y reclamarle más allá de su aportación.

De los 50.000 € responde primero la sociedad y, si no basta, Alba y Quim con todo su patrimonio.

Por tanto, Leo incumplió la prohibición y puso en riesgo su límite.`,
['Identifica la sociedad comanditaria y la posición del comanditario','Explica la responsabilidad limitada y la prohibición de gestionar','Aplica los actos de Leo y concluye quién responde de los 50.000 €'],'arts. 147 y 148 CCom',
['Hay dos clases de socios. Uno pone dinero y no manda. ¿Qué pasa si manda?','Código de Comercio, arts. 145 a 150. El 148 contiene el límite de responsabilidad y la prohibición.','1) Clases de socios. 2) Qué responde cada uno. 3) Qué tiene prohibido Leo. 4) Consecuencias internas y frente a terceros. 5) Orden de responsabilidad.'],[2,'2.2']);
p('dm3',1,'Hace catorce meses que tres amigos firmaron la escritura de una sociedad limitada. Nunca la llevaron al Registro Mercantil, pero la empresa funciona y debe 25.000 € a un proveedor.\n\n¿Qué situación tiene la sociedad y quién responde de la deuda?',
`Es una sociedad devenida irregular. Responde ella y, en defecto de su patrimonio, los tres socios con el suyo.

La sociedad de capital adquiere la personalidad jurídica propia de su tipo con la inscripción (art. 33 LSC). La escritura debe presentarse a inscripción en dos meses (art. 32 LSC). Si se comprueba la voluntad de no inscribirla o ha pasado un año desde la escritura sin que se haya solicitado la inscripción, la sociedad es irregular (art. 39.1 LSC). Aquí han transcurrido catorce meses.

Como la sociedad sigue operando, se le aplican las normas de la sociedad colectiva, si su objeto es mercantil, o las de la sociedad civil. Los socios pierden el privilegio de la responsabilidad limitada. En la colectiva responden de forma personal, ilimitada y solidaria entre ellos, aunque subsidiaria respecto de la sociedad (art. 127 CCom).

Si se inscribe más tarde, la limitación solo sirve para el futuro. De las deudas anteriores los socios siguen respondiendo (art. 39.2 LSC).

Además, cualquier socio puede pedir la disolución y recuperar su cuota (art. 40 LSC).

Por tanto, el proveedor debe dirigirse primero contra la sociedad y después puede exigir los 25.000 € a cualquiera de los tres.`,
['Identifica la sociedad devenida irregular','Explica el plazo de un año y la aplicación de las reglas de la sociedad colectiva o civil','Aplica los catorce meses y concluye quién responde y en qué orden'],'arts. 39 y 40 LSC; art. 127 CCom',
['Hay escritura, pero no inscripción, y ha pasado más de un año. ¿Sigue estando «en formación»?','LSC, arts. 39 y 40. Remiten a las reglas de otro tipo de sociedad.','1) Efecto de la inscripción. 2) Cuándo aparece la irregularidad. 3) Régimen aplicable. 4) Responsabilidad de los socios. 5) ¿Se arregla inscribiendo ahora?'],[2,'3.3.4']);
p('dm4',1,'Una sociedad limitada no cotizada, inscrita hace ocho años, lleva cuatro ejercicios seguidos con beneficios y nunca ha repartido dividendos. En la junta ordinaria se vuelve a destinar todo a reservas. Elisa, socia con el 12 %, hace constar su protesta en el acta. Los estatutos no dicen nada.\n\n¿Puede marcharse de la sociedad y cobrar lo que valen sus participaciones?',
`Sí. Elisa puede ejercer el derecho de separación por falta de reparto de dividendos.

La separación permite al socio salir por su voluntad y recibir el valor razonable de sus participaciones. Una de sus causas protege a la minoría cuando la mayoría retiene siempre los beneficios (art. 348 bis LSC). Se exige que hayan pasado al menos cinco ejercicios desde la inscripción, que haya habido beneficios en los tres anteriores, que la junta no reparta al menos el 25 % de los del último ejercicio que sean legalmente repartibles y que el socio haya hecho constar su protesta en el acta.

No surge si lo repartido en los últimos cinco años equivale en conjunto a ese 25 %. Aquí nunca se ha repartido nada.

Elisa cumple todos los requisitos: ocho años, cuatro ejercicios con beneficios, reparto cero y protesta. Los estatutos no han excluido este derecho. Tiene un mes desde la junta para ejercerlo.

Después deberá acordar el valor con la sociedad. Si no hay acuerdo, lo fija un experto independiente designado por el registrador mercantil (art. 353 LSC). La sociedad reembolsa y reduce capital o adquiere las participaciones.

Por tanto, Elisa puede separarse si lo comunica en plazo.`,
['Identifica el derecho de separación por falta de dividendos','Explica sus requisitos, el plazo y cómo se fija el valor','Comprueba los ocho años, los beneficios, el reparto cero y la protesta, y concluye que Elisa puede separarse'],'arts. 348 bis y 353 LSC',
['Es una socia minoritaria que nunca cobra. ¿Es ella quien se va o la echan? Son dos figuras distintas.','LSC, arts. 346 a 349 (separación) y 350 (exclusión). El que interesa lleva «bis».','1) Nombre del derecho. 2) Lista de requisitos. 3) Comprobación uno a uno. 4) Plazo. 5) Valoración y reembolso.'],[2,'3.7']);
p('dm5',2,'Paula encarga a Dani, que no trabaja para ella, que le busque un comprador para su local a cambio del 3 % del precio. Dani le presenta a Omar. Paula y Omar firman la compraventa por 200.000 €, pero semanas después deciden no seguir adelante. Paula se niega a pagar a Dani porque «al final no se vendió».\n\n¿Tiene derecho Dani a cobrar?',
`Sí. Dani puede exigir 6.000 €, porque el contrato que buscaba llegó a celebrarse.

La relación es un contrato de corretaje o mediación. Una persona se compromete a poner en contacto a otra con un posible contratante a cambio de una comisión. Es un contrato atípico: no tiene regulación legal propia y se rige por lo pactado, los usos y la jurisprudencia, al amparo de la autonomía de la voluntad (art. 1255 CC).

No es agencia, porque el encargo es ocasional y no una colaboración estable. Tampoco es comisión, ya que Dani no contrata por cuenta de Paula, sino que se limita a acercar a las partes.

Salvo pacto distinto, la comisión se devenga cuando se perfecciona el contrato gracias a la mediación, no cuando se ejecuta. Paula y Omar firmaron la compraventa. Que después decidieran deshacerla es algo ajeno a Dani, que ya había cumplido.

El resultado cambiaría si se hubiera pactado que solo cobraría al otorgarse la escritura o al pagarse el precio. No consta.

Por tanto, Paula debe pagar el 3 % de 200.000 €, es decir, 6.000 €.`,
['Identifica el corretaje o mediación','Explica que es atípico y cuándo se devenga la comisión','Aplica que la compraventa se firmó y concluye que Paula debe 6.000 €'],'art. 1255 CC (no hay ley propia)',
['Dani solo acerca a las partes y una única vez. ¿Qué contrato de intermediación es?','No busques una ley especial: es un contrato atípico. Apóyate en la autonomía de la voluntad del Código Civil.','1) Calificar y descartar otras figuras. 2) En qué momento se gana la comisión. 3) ¿Llegó ese momento? 4) Importe. 5) Qué pacto lo cambiaría.'],[3,'4.1.2']);
p('dm6',2,'Una empresa de cosmética guarda su lista de proveedores y costes en un servidor con contraseña, y sus empleados firman un compromiso de confidencialidad. Rubén se va a la competencia y entrega una copia a su nuevo jefe. También aplica allí las técnicas de venta que aprendió con la experiencia.\n\n¿Puede reclamar la empresa por ambas cosas?',
`Puede reclamar por la lista, pero no por la experiencia de Rubén.

Es secreto empresarial la información que cumple tres requisitos: no es conocida ni fácilmente accesible en su sector, tiene valor por ser secreta y su titular ha tomado medidas razonables para protegerla (art. 1 Ley 1/2019). No tiene que ser técnica: también vale la comercial, como listas de clientes o proveedores.

La lista de proveedores y costes no es pública, da ventaja a la competencia y estaba protegida con contraseña y compromiso de confidencialidad. Cumple los tres requisitos. Copiarla y entregarla sin permiso es una violación del secreto (art. 3). También responde la nueva empresa si sabía, o debía saber, que procedía de una infracción.

La ley no puede usarse para limitar la movilidad laboral ni para impedir que el trabajador use la experiencia y las competencias adquiridas honestamente (art. 1.3). Las técnicas de venta pertenecen al bagaje profesional de Rubén.

La empresa puede pedir que cese el uso, que se devuelvan o destruyan las copias y que se le indemnicen los daños (art. 9). Es también un acto desleal (art. 13 LCD).

Por tanto, la acción prosperará solo respecto de la lista.`,
['Identifica el secreto empresarial','Explica los tres requisitos y el límite de la experiencia del trabajador','Separa lista y técnicas de venta, y concluye qué se puede reclamar'],'arts. 1, 3 y 9 Ley 1/2019; art. 13 LCD',
['Una cosa es un documento protegido y otra lo que uno sabe hacer. ¿Cómo se llama la primera?','Ley 1/2019. El art. 1 da los tres requisitos y también protege la movilidad de los trabajadores.','1) Tres requisitos. 2) Comprueba la lista. 3) Conducta ilícita y quién responde. 4) Experiencia de Rubén. 5) Qué se pide.'],[4,'4.3.2, sobre secretos empresariales']);
p('dm7',2,'Una compañía tiene el 80 % del mercado español de gas para laboratorios y los hospitales no encuentran alternativa. De repente exige que quien compre el gas contrate también su servicio de limpieza y cobra el doble a los hospitales pequeños sin explicar por qué.\n\n¿Es ilícito tener esa cuota de mercado? ¿Y esas prácticas?',
`Tener el 80 % no es ilícito. Abusar de esa posición sí lo es, y las dos prácticas son abusivas.

Una empresa tiene posición dominante cuando puede actuar en el mercado sin tener en cuenta a competidores, proveedores ni clientes. Para saberlo se delimita el mercado de referencia y se valoran la cuota y las barreras de entrada. Con un 80 % del gas para laboratorios en España y sin alternativa para los hospitales, la compañía es dominante.

La ley no prohíbe esa posición, que puede haberse ganado compitiendo bien, sino su explotación abusiva (art. 2 LDC). Entre los ejemplos están subordinar un contrato a prestaciones suplementarias que no guardan relación con su objeto y aplicar condiciones desiguales a prestaciones equivalentes.

La limpieza no tiene relación con el gas: es una venta vinculada. Cobrar el doble a los hospitales pequeños sin justificación es discriminatorio. Podría defenderse si probara costes distintos, pero no los ha explicado.

No es una conducta colusoria (art. 1 LDC), porque actúa una sola empresa, sin acuerdo. Si afectara al comercio entre Estados, se aplicaría también el art. 102 TFUE. La CNMC puede sancionarla y los hospitales pueden reclamar daños.

Por tanto, se sanciona el abuso, no el tamaño.`,
['Identifica el abuso de posición dominante','Explica que se prohíbe el abuso y no la posición, y cómo se determina el dominio','Encaja la venta vinculada y la discriminación, y concluye'],'art. 2 LDC y art. 102 TFUE',
['Actúa una sola empresa, muy grande. ¿Qué se castiga: ser grande o lo que hace con ello?','LDC, art. 2. Repasa su lista de ejemplos.','1) ¿Hay dominio? Mercado y cuota. 2) Qué prohíbe la ley. 3) Práctica de la limpieza. 4) Práctica de los precios. 5) Diferencia con el art. 1.'],[4,'4.2.1']);
p('dm8',2,'Una sociedad cesa a su administrador, Gil, e inscribe el cese. Se publica en el BORME el 1 de junio. El 5 de junio Gil firma un contrato en nombre de la sociedad con Berta, que no sabía nada. El 30 de junio firma otro con César, que tampoco lo sabía.\n\n¿Obligan esos contratos a la sociedad?',
`El de Berta puede obligarla, si prueba que no pudo conocer el cese. El de César no.

El Registro Mercantil da publicidad a los hechos relevantes de las empresas. Por el principio de oponibilidad, los actos inscritos se pueden hacer valer frente a terceros de buena fe desde su publicación en el BORME (art. 21 CCom y art. 9 RRM). Desde entonces nadie puede alegar que los desconocía.

Hay un margen: durante los quince días siguientes a la publicación, el acto no es oponible al tercero que pruebe que no pudo conocerlo.

Berta contrató el 5 de junio, cuatro días después. Está dentro de ese plazo. Si demuestra que no pudo conocer el cese, la sociedad no podrá oponérselo y quedará vinculada. Podrá reclamar después a Gil. No basta con que Berta diga que no lo sabía: tiene que probarlo.

César contrató el 30 de junio, cuando los quince días ya habían pasado. El cese le es oponible aunque lo ignorase.

Si alguno supiera que Gil estaba cesado, sería un tercero de mala fe y no quedaría protegido en ningún caso.

Por tanto, el resultado depende de la fecha y de la buena fe.`,
['Identifica el principio de oponibilidad del Registro Mercantil','Explica el efecto de la publicación en el BORME, los quince días y la mala fe','Cuenta los días para Berta y César y concluye en cada caso'],'art. 21 CCom y art. 9 RRM',
['Lo importante es la fecha del BORME. ¿Desde cuándo se supone que todos lo saben?','Código de Comercio, art. 21, sobre la publicidad registral. Hay un plazo breve de gracia.','1) Función del Registro. 2) Regla desde la publicación. 3) Excepción de los primeros días. 4) Berta. 5) César. 6) ¿Y si lo sabían?'],[4,'4.5.2']);
p('dm9',2,'Un transportista lleva por carretera, dentro de España, 400 kg de café valorados en 9.000 €. La lona del camión está rota, llueve y el café llega inservible. El transportista dice que la lluvia es fuerza mayor.\n\n¿Responde? ¿Hasta qué cantidad? Usa un límite de 6,66 € por kilo.',
`Sí responde, con un límite de 2.664 €, salvo que su conducta fuera dolosa.

Es un contrato de transporte terrestre de mercancías (Ley 15/2009, LCTTM). El porteador responde de la pérdida, la avería y el retraso desde que recibe la mercancía hasta que la entrega (art. 47). Se le presume responsable, y es él quien debe probar una causa de exoneración: culpa del cargador o del destinatario, vicio propio de la mercancía o circunstancias que no pudo evitar ni impedir (art. 48).

La lluvia es previsible y la causa real del daño fue la lona rota. El porteador no puede alegar los defectos de su propio vehículo (art. 48). No hay fuerza mayor.

La indemnización por avería tiene un máximo legal: un tercio del IPREM diario por kilo de peso bruto (art. 57). Con el dato del enunciado, 400 kg × 6,66 € = 2.664 €, aunque el café valiera 9.000 €.

El límite desaparece si el porteador actuó con dolo o con infracción consciente y voluntaria de su deber (art. 62). Si se prueba que conocía el estado de la lona y decidió salir igual, el cargador podría reclamar los 9.000 €.

Por tanto, debe 2.664 € como regla general.`,
['Identifica el contrato de transporte y la responsabilidad del porteador','Explica la presunción, las causas de exoneración y el límite con su excepción','Rechaza la fuerza mayor, calcula 2.664 € y concluye'],'arts. 47, 48, 57 y 62 LCTTM',
['¿Quién tiene que probar qué ocurrió? ¿El problema fue la lluvia o la lona?','Ley 15/2009, del contrato de transporte terrestre de mercancías: arts. 47 y 48, y 57 para el límite.','1) Contrato y deber de custodia. 2) Causas que exoneran y carga de la prueba. 3) ¿Vale la fuerza mayor? 4) Multiplica. 5) Cuándo no hay límite.'],[3,'4.4']);
p('dm10',3,'Catorce meses antes de pedir el concurso, una sociedad donó un local a la hija de su administrador. Dice que lo hizo de buena fe, cuando aún pagaba sus deudas.\n\n¿Puede recuperarse el local para los acreedores?',
`Sí, mediante la acción rescisoria concursal o de reintegración.

Declarado el concurso, son rescindibles los actos perjudiciales para la masa activa que el deudor haya realizado en los dos años anteriores a la solicitud, aunque no hubiera intención fraudulenta (art. 226 TRLC). La donación se hizo catorce meses antes, así que está dentro del plazo.

El requisito es el perjuicio. La ley lo presume sin admitir prueba en contrario cuando el acto de disposición es gratuito, salvo las liberalidades de uso (art. 227 TRLC). Donar un local no es un regalo de costumbre: salió un bien valioso sin nada a cambio. Por eso la buena fe que alega la sociedad no impide la rescisión.

Si en lugar de donarlo lo hubiera vendido a una persona especialmente relacionada, el perjuicio también se presumiría, pero cabría probar que el precio era justo (art. 228 TRLC).

La acción corresponde a la administración concursal. Si prospera, la donación se declara ineficaz y el local vuelve a la masa activa. Además, una salida fraudulenta de bienes en ese periodo podría llevar a un concurso culpable (art. 443 TRLC).

Por tanto, el local puede recuperarse para pagar a los acreedores.`,
['Identifica la acción rescisoria concursal o de reintegración','Explica el plazo de dos años, el perjuicio y la presunción en los actos gratuitos','Aplica los catorce meses y la donación, y concluye que el local vuelve a la masa'],'arts. 226 a 228 TRLC',
['Un bien salió gratis poco antes del concurso. ¿Se puede deshacer aunque no hubiera mala fe?','TRLC, arts. 226 y siguientes. Fíjate en el plazo hacia atrás.','1) Qué actos se rescinden. 2) Plazo. 3) Perjuicio: ¿hay que probarlo? 4) ¿Importa la buena fe? 5) Efecto.'],[5,'2.2']);
p('dm11',3,'El administrador de una sociedad supo en enero que ya no podía pagar a nadie. Pidió el concurso en diciembre. Además, llevaba dos contabilidades distintas. Faltan 120.000 € para pagar a los acreedores.\n\n¿Cómo puede calificarse el concurso y qué consecuencias tendría para él?',
`Como culpable, y el administrador puede ser inhabilitado y condenado a cubrir parte o todo el déficit.

En la sección de calificación se examina si la insolvencia es fortuita o culpable. Es culpable cuando el deudor o sus administradores la generaron o agravaron con dolo o culpa grave (art. 442 TRLC).

Hay supuestos en los que se declara culpable en todo caso. Uno es incumplir de forma sustancial el deber de llevar la contabilidad, llevar doble contabilidad o cometer irregularidades relevantes (art. 443 TRLC). Este hecho basta por sí solo.

En otros supuestos la culpa se presume, salvo prueba en contrario. Entre ellos está no pedir el concurso a tiempo (art. 444 TRLC). El plazo es de dos meses desde que se conoce la insolvencia actual (art. 5 TRLC). Debía solicitarlo en marzo y esperó hasta diciembre.

La sentencia señalará al administrador como persona afectada. Puede inhabilitarlo entre 2 y 15 años para administrar bienes ajenos, hacerle perder los créditos que tuviera y obligarle a indemnizar (art. 455 TRLC). Si se abre la liquidación, puede condenarle a cubrir el déficit, en la medida en que su conducta lo causó o agravó (art. 456 TRLC).

Por tanto, arriesga la inhabilitación y hasta 120.000 € de su patrimonio.`,
['Identifica la calificación del concurso como culpable','Explica qué supuestos hacen siempre culpable el concurso, cuáles solo se presumen y qué puede imponer la sentencia','Aplica la doble contabilidad y el retraso, y concluye qué arriesga'],'arts. 5, 442 a 444, 455 y 456 TRLC',
['El juez examina si alguien provocó o empeoró la insolvencia. ¿Qué dos hechos señalan al administrador?','TRLC: art. 443 (siempre culpable), art. 444 (se presume) y arts. 455 y 456 (condenas).','1) Fortuito o culpable. 2) Doble contabilidad. 3) Retraso: calcula el plazo. 4) Persona afectada. 5) Consecuencias personales.'],[5,'7']);
p('dm12',3,'Una empresa presenta en juicio una letra de cambio de 15.000 € en la que nunca se escribió el nombre del tomador, ni siquiera al vencer. El aceptante se opone.\n\n¿Puede cobrarse por la vía cambiaria?',
`No. El documento no vale como letra de cambio, aunque la deuda puede reclamarse por otra vía.

La letra es un título formal: solo tiene fuerza cambiaria si contiene las menciones que exige la ley. Entre las esenciales están la denominación «letra de cambio», el mandato puro y simple de pagar una cantidad, el nombre del librado, el del tomador, la fecha y la firma del librador (art. 1 LCCh). Si falta una mención que la ley no suple, el documento no es una letra (art. 2 LCCh).

El nombre del tomador es una mención esencial y no se suple. Sí se suplen, por ejemplo, el vencimiento, que se entiende a la vista, y el lugar de pago.

La ley permite emitir una letra en blanco y completarla después según lo acordado (art. 12 LCCh). Pero debe estar completa cuando se ejercita la acción. Según el Tribunal Supremo, carece de valor cambiario si al vencimiento sigue sin constar el tomador. El aceptante puede oponer la falta de formalidades necesarias (art. 67 LCCh).

El acreedor conserva la acción causal: puede reclamar los 15.000 € por el contrato que originó la letra, en el juicio declarativo que corresponda, con ella como documento de prueba.

Por tanto, pierde la vía cambiaria, no necesariamente el crédito.`,
['Identifica que a la letra le falta una mención esencial, el tomador','Explica las menciones esenciales, cuáles se suplen y cuándo debe estar completa','Aplica la falta del tomador y concluye: no hay acción cambiaria, pero sí causal'],'arts. 1, 2, 12 y 67 LCCh',
['La letra es muy formal. ¿Falta un dato esencial o uno que la ley completa por sí sola?','LCCh, arts. 1 y 2: menciones obligatorias y cuáles se pueden suplir.','1) Carácter formal. 2) ¿El tomador es esencial? 3) ¿Se podía completar y hasta cuándo? 4) Excepción que opone el deudor. 5) ¿Queda otra vía?'],[6,'2.1, 2.1.1 y 2.9.3']);
p('dm13',3,'Una fábrica entra en concurso voluntario. Un proveedor quiere embargarle ahora una máquina imprescindible, y el arrendador de la nave dice que el concurso extingue el alquiler.\n\n¿Tienen razón? ¿Quién dirige la empresa a partir de ahora?',
`Ninguno tiene razón, y los administradores siguen dirigiendo la empresa bajo supervisión.

El concurso busca un cobro ordenado para todos los acreedores. Por eso, desde su declaración no se pueden iniciar ejecuciones singulares sobre bienes de la masa activa, y las que estaban en marcha se suspenden (arts. 142 y 143 TRLC). El proveedor no puede embargar la máquina. Debe comunicar su crédito a la administración concursal y esperar a que se clasifique y se pague.

La declaración de concurso no extingue por sí sola los contratos con obligaciones recíprocas pendientes: siguen vigentes (arts. 156 y 158 TRLC), y sería ineficaz una cláusula que permitiera resolverlos solo por el concurso. El arrendamiento continúa. Las rentas posteriores a la declaración son créditos contra la masa, que se pagan con preferencia. Solo podría resolverse por incumplimiento o en interés del concurso, por decisión del juez.

En el concurso voluntario el deudor conserva sus facultades de administración y disposición, intervenidas por la administración concursal. En el necesario, pedido por un acreedor, normalmente se le suspenden y le sustituye la administración concursal (art. 106 TRLC). El juez puede acordar lo contrario.

Por tanto, la fábrica puede seguir produciendo en su nave y con su máquina.`,
['Identifica los efectos de la declaración de concurso sobre acciones, contratos y deudor','Explica la paralización de ejecuciones, la vigencia de los contratos y la intervención','Responde al proveedor y al arrendador, y concluye quién dirige'],'arts. 106, 142, 143, 156 y 158 TRLC',
['Son tres efectos distintos del mismo auto: sobre los acreedores, sobre los contratos y sobre el deudor.','TRLC: art. 106 (facultades), arts. 142 y siguientes (ejecuciones) y arts. 156 y siguientes (contratos).','1) Finalidad del concurso. 2) ¿Se puede embargar? 3) ¿Se extingue el alquiler? 4) Concurso voluntario frente a necesario.'],[5,'1.2']);
p('dm14',4,'Adela, cajera de un supermercado, sufre un infarto a media mañana mientras trabaja. La mutua dice que es una enfermedad común porque fumaba y no había hecho ningún esfuerzo.\n\n¿Cómo debe calificarse? ¿Qué cambia para ella?',
`En principio es accidente de trabajo, por la presunción legal.

Es accidente de trabajo toda lesión corporal sufrida con ocasión o por consecuencia del trabajo por cuenta ajena (art. 156.1 LGSS). «Lesión» se entiende en sentido amplio e incluye enfermedades que aparecen de forma súbita, como un infarto.

La ley presume, salvo prueba en contrario, que son accidente de trabajo las lesiones sufridas durante el tiempo y en el lugar de trabajo (art. 156.3 LGSS). Adela estaba en su puesto y en su horario. No tiene que demostrar la causa: es la mutua quien debe probar que no hay ninguna relación con el trabajo. Que fumara o no hiciera un esfuerzo especial es un factor de riesgo, pero no rompe por sí solo esa conexión.

No es enfermedad profesional, porque esta exige que la dolencia figure en el cuadro reglamentario y se deba a los agentes indicados en él (art. 157 LGSS).

La calificación importa. Por contingencia profesional no se exige cotización previa y se cobra el 75 % de la base reguladora desde el día siguiente. Por enfermedad común se exigen 180 días cotizados en cinco años y no se cobra hasta el cuarto día, al 60 % (arts. 172 y 173 LGSS).

Por tanto, debe calificarse como accidente de trabajo mientras la mutua no pruebe lo contrario.`,
['Identifica el accidente de trabajo y la presunción de tiempo y lugar','Explica quién debe probar y la diferencia con enfermedad común y profesional','Rebate lo que dice la mutua (fumar, falta de esfuerzo) y concluye que se cobra el 75 % desde el día siguiente'],'arts. 156.1, 156.3, 157 y 172 LGSS',
['¿Dónde y cuándo ocurrió? Con eso la ley te ahorra probar la causa.','LGSS, art. 156. Mira su apartado 3.','1) Concepto de accidente. 2) Presunción y carga de la prueba. 3) Argumentos de la mutua. 4) Por qué no es enfermedad profesional. 5) Diferencias económicas.'],[7,'8 y 9.2']);
p('dm15',4,'En una empresa de 90 trabajadores, 32 de ellos convocan una asamblea en el comedor del centro para el día siguiente, en horas de trabajo. La empresa se niega a ceder el local.\n\n¿Puede negarse?',
`Sí puede negarse, porque la convocatoria no cumple la antelación ni el horario legales, aunque la pide un número suficiente de personas.

Los trabajadores de una empresa o centro tienen derecho a reunirse en asamblea (arts. 4.1.f y 77 ET). Pueden convocarla los delegados de personal, el comité de empresa o un número de trabajadores no inferior al 33 % de la plantilla.

El 33 % de 90 son 29,7, es decir, 30 personas. Las 32 firmantes bastan.

Sin embargo, la convocatoria debe comunicarse al empresario con 48 horas de antelación como mínimo, con el orden del día (art. 79 ET). Se avisó para el día siguiente, así que no se respeta. Además, salvo acuerdo con el empresario, la asamblea debe celebrarse fuera de las horas de trabajo (art. 78 ET), y aquí se pide dentro de ellas.

El empresario debe facilitar el local si sus condiciones lo permiten. Solo puede negarse por causas tasadas: incumplimiento de las normas de convocatoria, menos de dos meses desde la última reunión, falta de resarcimiento de daños de una reunión anterior o cierre legal de la empresa. Se da la primera.

Por tanto, la negativa es válida. Si convocan de nuevo con 48 horas y fuera del horario, tendrá que ceder el comedor.`,
['Identifica el derecho de reunión en asamblea','Explica quién convoca, los requisitos y las causas para negar el local','Calcula el 33 %, detecta antelación y horario, y concluye cómo corregirlo'],'arts. 77, 78 y 79 ET',
['Comprueba tres cosas: cuántos convocan, con cuánta antelación y a qué hora.','Estatuto de los Trabajadores, arts. 77 a 80.','1) Derecho de reunión. 2) Porcentaje. 3) Antelación. 4) Horario. 5) Causas de negativa. 6) Cómo hacerlo bien.'],[8,'3.3']);
p('dm16',4,'En una empresa de 180 trabajadores, cinco afiliados a un sindicato sin presencia en el comité crean una sección sindical y nombran una portavoz. La empresa contesta que no la ha autorizado. El sindicato pide un local propio y crédito de horas para la portavoz.\n\n¿Quién tiene razón en cada punto?',
`La sección sindical es válida sin permiso de la empresa, pero no tiene derecho al local ni a las horas.

Los trabajadores afiliados a un sindicato pueden constituir secciones sindicales en la empresa conforme a los estatutos de este (art. 8.1 LOLS). Forma parte de la libertad sindical (art. 28.1 CE). No depende del tamaño de la plantilla, de la representatividad del sindicato ni del consentimiento del empresario. La empresa se equivoca.

Otra cosa son los derechos reforzados. El tablón, la negociación colectiva y el local corresponden a las secciones de sindicatos más representativos o con presencia en los órganos de representación (art. 8.2 LOLS). El local exige además más de 250 trabajadores. Aquí el sindicato no está en el comité y la empresa tiene 180.

Con el crédito de horas ocurre lo mismo. Las garantías del delegado sindical con respaldo legal se reconocen en empresas o centros de más de 250 trabajadores y a sindicatos con presencia en el comité (art. 10 LOLS). La portavoz es una delegada interna, sin esas garantías, salvo que el convenio las mejore.

La sección sí puede celebrar reuniones previo aviso, recaudar cuotas y distribuir información fuera de las horas de trabajo.

Por tanto, existe legalmente, pero con derechos básicos.`,
['Identifica la sección sindical y el delegado sindical','Explica quién la constituye y qué condiciones dan los derechos reforzados','Aplica 180 trabajadores y la falta de presencia en el comité, y concluye punto por punto'],'arts. 8 y 10 LOLS; art. 28.1 CE',
['Existir es una cosa y tener privilegios, otra. ¿De qué depende cada una?','Ley Orgánica de Libertad Sindical: art. 8 (secciones) y art. 10 (delegados). Busca un número de trabajadores.','1) ¿Hace falta permiso? 2) Requisitos del local. 3) Requisitos de las garantías del delegado. 4) Qué puede hacer de todos modos.'],[8,'3.2']);
p('dm17',4,'En una empresa hay dos conflictos. Primero: la plantilla y la dirección discrepan sobre si el plus de transporte del convenio se paga también en vacaciones. Segundo: los trabajadores quieren que se suba el salario pactado.\n\n¿Qué tipo de conflicto es cada uno y cómo puede resolverse?',
`El primero es un conflicto colectivo jurídico y puede decidirlo un juez. El segundo es un conflicto de intereses y debe negociarse.

Un conflicto es colectivo cuando afecta a intereses generales de un grupo de trabajadores, y no solo por el número de personas (art. 153 LRJS). Los dos lo son.

El conflicto jurídico o de aplicación versa sobre la interpretación o aplicación de una norma que ya existe. El de intereses, o económico, pretende modificar esa norma o crear una nueva.

Discutir si el plus se paga en vacaciones es interpretar el convenio. Primero conviene acudir a la comisión paritaria (art. 91 ET). Después se intenta la conciliación o mediación, que es obligatoria antes de demandar (art. 156 LRJS), y si no hay acuerdo se acude al proceso de conflicto colectivo, urgente y preferente.

Subir el salario es cambiar el convenio. Un juez no puede decidirlo, porque no hay una norma que aplicar. Se resuelve con negociación, mediación o arbitraje voluntario. También cabe la huelga, pero no para alterar el convenio mientras siga vigente, por el deber de paz (art. 11.c RDLRT). Habría que esperar a su vencimiento.

Por tanto, el primero puede ir a juicio y el segundo a la mesa de negociación.`,
['Identifica el conflicto jurídico y el conflicto de intereses','Explica que uno interpreta el convenio y lo decide un juez, y el otro quiere cambiarlo y se negocia','Clasifica los dos conflictos y concluye qué vía sigue cada uno'],'arts. 153 y 156 LRJS; art. 91 ET; art. 11.c RDLRT',
['En uno se discute qué dice la norma. En el otro se quiere cambiarla. ¿Puede un juez hacer las dos cosas?','Ley Reguladora de la Jurisdicción Social, arts. 153 y siguientes.','1) Por qué son colectivos. 2) Tipo del primero. 3) Tipo del segundo. 4) Vía para el primero, paso a paso. 5) Vía para el segundo y límite de la huelga.'],[8,'4.1.2 y 4.2']);

// ---- Generadores: a partir de las familias de der1.js y der2.js ----
const az=a=>a[Math.floor(Math.random()*a.length)], baraja=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const FEM='Ainhoa Bea Carmen Daniela Elena Fátima Gloria Helena Jimena Lucía Marina Noa Olivia Paloma Rocío Sofía Teresa Valeria Yolanda Zoe Amira Berta Candela Dolores Emma Greta Leire Mireia Nadia Sara Triana Xiomara'.split(' ');
const MAS='Adrián Bilal Carlos Diego Eduardo Fermín Gonzalo Hugo Javier Kevin Lucas Mario Nicolás Óscar Mauro Raúl Samuel Tomás Unai Víctor Wei Yago Álvaro Bruno César Dimas Esteban Gael Jordi Luis Marc Roque'.split(' ');
const EMP='Brisamar,Talleres Bidea,Norte Claro,Casa Duero,Lagar Viejo,Monteluz,Puente Azul,Rivera Sur,Tramontana,Valdeoro,Aldaba,Bosque Alto,Cantábrica Uno,Delta Nueve,Faro Gris,Garbí,Mareta,Nube Baja,Oliva y Sal,Piedra Fina,Quinta Vela,Ronda Norte,Sierra Plana,Tres Molinos,Vega Real,Albor,Caleta,Dársena,Fuente Clara,Loma Verde,Magnolia,Nogal,Peñalara,Robledo,Salitre,Tilo,Vértice,Zarzal,Cobalto,Marjal'.split(',');
const PRO='juguetes educativos,muebles de jardín,cascos de bicicleta,bolígrafos,zapatos de trabajo,altavoces,cuadernos,relojes,auriculares,termos,bolsos,patinetes,utensilios de cocina,filtros de agua,drones,instrumentos musicales,jabones,colchones,toldos,paneles solares,envases,cosméticos,neumáticos,uniformes,ventiladores,electrodomésticos,cristales,tejidos,azulejos,sensores'.split(',');
const CIU='Cádiz,Lugo,Murcia,Girona,Burgos,Vigo,Badajoz,Teruel,Pamplona,Almería,Santander,Cuenca,Palma,Huelva,Zamora,Tarragona,Logroño,Jaén,Gijón,Castellón'.split(',');
const eur=n=>n.toLocaleString('es-ES',{useGrouping:'always'})+' €',ent=(a,b,p)=>a+p*Math.floor(Math.random()*((b-a)/p+1));
const bolsa=()=>({f:baraja(FEM),m:baraja(MAS),e:baraja(EMP)});
// Un mundo: nombres, sector, ciudad e importes nuevos. Con fijo se conserva la empresa del caso.
const mundo=(b=bolsa(),fijo)=>{const w={F:b.f.pop(),G:b.f.pop(),M:b.m.pop(),N:b.m.pop(),X:b.e.pop(),Y:b.e.pop(),A:eur(ent(3000,9500,500)),B:eur(ent(30000,95000,1000))};
  return Object.assign(w,fijo||{E:b.e.pop(),P:az(PRO),C:az(CIU)})};
const pon=(s,w)=>s.replace(/@([A-Z])/g,(_,k)=>w[k]);
const apa=t=>(/ y | a |,/.test(t)?'apartados ':'apartado ')+t;
const baja=s=>/^[A-ZÁÉÍÓÚÑ]{2}|^[@§]/.test(s)?s:s[0].toLowerCase()+s.slice(1);
const nomin=g=>/^(Instituto Nac|Tesorería G|Servicio P|Régimen G)/.test(g[0])?g[0]:baja(g[0]);
const [NOM,DEF,CUA,CON,ART]=[0,1,2,3,4], nb=g=>`<b>${g[NOM]}.</b>`;
// Qué se pregunta en cada familia cuando hay que reconocer la figura de un caso.
const PRE=`¿Qué tipo de norma protagoniza el caso y cómo se define?
¿Qué forma de ejercer la empresa aparece en el caso y cómo se define?
¿Qué figura de la constitución de una sociedad aparece en el caso y cómo se define?
¿Qué deber o regla sobre los administradores decide el caso y cómo se define?
¿Qué vía de reclamación corresponde a este caso y cómo se define?
¿Qué derecho o mecanismo relativo al socio decide el caso y cómo se define?
¿Qué operación sobre el capital aparece en el caso y cómo se define?
¿Qué operación ha hecho la sociedad y cómo se define?
¿Qué contrato une a las partes del caso y cómo se define?
¿Qué contrato de financiación aparece en el caso y cómo se define?
¿Qué garantía aparece en el caso y cómo se define?
¿Qué clase de problema hay con el producto y cómo se define?
¿Qué protección legal corresponde al cliente de este caso y cómo se define?
¿Qué figura de la competencia desleal hay que examinar y cómo se define?
¿Qué conducta contra la competencia hay que examinar y cómo se define?
¿Qué forma de protección hay que examinar en el caso y cómo se define?
¿Qué figura del contrato de seguro decide el caso y cómo se define?
¿En qué situación económica está la empresa que no paga o no podrá pagar, y cómo se define?
¿A qué clase pertenece la deuda del caso y cómo se define?
¿Qué efecto del concurso decide el caso y cómo se define?
¿Qué salida de la crisis aparece en el caso y cómo se define?
¿Qué figura del concurso decide el caso y cómo se define?
¿Qué elemento de la letra de cambio decide el caso y cómo se define?
¿De qué forma se ha transmitido o se quiere transmitir la letra, y cómo se define?
¿Qué acción de cobro corresponde a este caso y cómo se define?
¿Qué documento de pago aparece en el caso y cómo se define?
¿Cómo se califica la lesión o la enfermedad del caso y cómo se define?
¿Cómo se califica la lesión definitiva del caso y cómo se define?
¿Qué prestación hay que examinar en el caso y cómo se define?
¿Qué trámite u obligación con la Seguridad Social decide el caso y cómo se define?
¿Qué forma de representación aparece en el caso y cómo se define?
¿Qué derecho o deber de los representantes decide el caso y cómo se define?
¿Qué clase de conflicto es el del caso y cómo se define?
¿Qué tipo de huelga o de protesta aparece en el caso y cómo se define?
¿Qué figura relacionada con la huelga decide el caso y cómo se define?`.split('\n');
// La pregunta del caso se muestra siempre, salvo que ya nombre la figura que hay que reconocer.
const raiz=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{5,}/g)?.map(x=>x.slice(0,7))||[];
const COMUN=raiz('sociedad crédito derecho contrato deudas acuerdo acuerdos trabajo accidente unión europea cláusula concurso concursal empresa letra cheque endoso acción acciones norma bienes personal sindical conflicto enfermedad lesiones convenio socio general participaciones nuevas garantía asegurador prestación procedimiento permanente huelga financiero gobierno sociales social');
const delata=(g,q)=>{const z=raiz(q).filter(x=>!COMUN.includes(x));return raiz(g[NOM]).some(x=>z.includes(x))};
const FIG=[];FAM.forEach((f,a)=>f.figs.forEach((g,b)=>FIG.push({f,g,b,id:`${a}-${b}`})));
const desa=(x,s,w)=>{const {f,g,b}=x,[h,q,r,k]=g[5+s].map(t=>pon(t,w)),o=f.figs[(b+1)%f.figs.length];return{h,k,
  q:q+' Justifica tu respuesta.',
  modelo:`<b>Respuesta.</b> ${r}\n\n<b>Qué figura es.</b> El problema se refiere a esta institución: ${nomin(g)} (${g[ART]}). Es ${/^(Lo|Un|El|La)\b/.test(g[DEF])?'':'la '}${baja(g[DEF])}.`.replace(/Es la (\S+)/,(m,p)=>`Se define así: ${p}`)+`\n\n<b>Qué dice la teoría.</b> Se aplica cuando ${g[CUA]}. ${g[CON]}\n\n<b>Cómo se razona.</b> ${GUIA[x.id][0]}\n\n<b>Qué ocurre en este caso.</b> ${k} No debe confundirse con «${nomin(o)}», que se aplica cuando ${o[CUA]}.\n\n<b>Cómo se debe actuar.</b> ${GUIA[x.id][1]}`,
  rub:[`Identifica la institución: ${nomin(g)}`,`Justifica la regla: se aplica cuando ${g[CUA]}. Efecto: ${baja(g[CON])}`,`Aplica los hechos y concluye. Dato clave: ${baja(k)} Conclusión: ${baja(r)}`],
  det:[g[NOM],g[DEF]+' '+g[CUA]+' '+g[CON],k+' '+r],art:g[ART],
  pistas:[`Esto va de ${f.titulo}. Fíjate en ${f.eje}. Duda entre: ${baraja(f.figs.map(y=>nomin(y))).join('; ')}.`,`${g[ART]}. Es la norma que regula lo que ocurre cuando ${g[CUA]}. ${GUIA[x.id][0]}`,`1) Contesta primero de forma directa. 2) Di qué institución es y defínela. 3) Señala el hecho del caso que lo demuestra. 4) Descarta la figura más parecida: ${nomin(o)}. 5) Termina con el efecto jurídico y di qué debería hacer cada parte.`],
  rep:`${M[f.man]}, ${apa(f.ap)}`}};
for(const x of FIG){const {f,g,b,id}=x,rep=`<br><b>Base:</b> ${g[ART]}. <b>Repásalo en:</b> ${M[f.man]}, ${apa(f.ap)}.`;
  const otras=()=>baraja(f.figs.filter(y=>y!==g)).slice(0,3), T=(t,gen)=>B.push({id:`t${id}${t}`,fig:id,tema:f.tema,tipo:'test',gen});
  for(const s of [0,1]){
    B.push({id:`g${id}-${s}`,fig:id,tema:f.tema,tipo:'desarrollo',gd:()=>{const d=desa(x,s,mundo());return{...d,q:d.h+'\n\n'+d.q}}});
    const caso=(pre,op,ve)=>()=>{const w=mundo(),[h,q,r,k]=g[5+s].map(t=>pon(t,w)),o=otras();
      return[h+(ve||!delata(g,q)?`\n\nPregunta del caso: ${q}\n\n${ve?'':'Antes de contestarla hay que reconocer la figura. '}`:'\n\n')+pre,[g,...o].map(op),'',[`Es la correcta. ${k} Por eso encaja con esta figura: ${nomin(g)}. Se aplica cuando ${g[CUA]}. ${g[CON]}<br><b>Cómo se razona:</b> ${GUIA[id][0]}<br><b>Respuesta al caso:</b> ${r}<br><b>Cómo se debe actuar:</b> ${GUIA[id][1]}${rep}`,...o.map(y=>`No encaja. ${nb(y)} Se aplica cuando ${y[CUA]}. En este caso el dato clave es otro: ${baja(k)}`)]]};
    T('a'+s,caso(f.pre||PRE[FAM.indexOf(f)],y=>`${nb(y)} ${y[DEF]}.`));
    T('b'+s,caso('¿Cuál de estas reglas sirve para contestarla?',y=>`${nb(y)} ${y[CON]}`,true));
    T('f'+s,()=>{const o=otras(),bo=bolsa(),c=[g,...o].map((y,i)=>{const w=mundo(i%2?undefined:bo),z=y[5+(i?az([0,1]):s)];return[pon(z[0]+' '+z[1],w),pon(z[3],w),pon(z[2],w)]});
      return[`Lee estos cuatro casos sobre ${f.titulo}. ¿Cuál se resuelve con las reglas de esta figura: «${nomin(g)}»?`,c.map(z=>z[0]),'',[`Es la correcta. ${c[0][1]} Esta figura se aplica cuando ${g[CUA]}. ${g[CON]}<br><b>Cómo se razona:</b> ${GUIA[id][0]}<br><b>Respuesta al caso:</b> ${c[0][2]}<br><b>Cómo se debe actuar:</b> ${GUIA[id][1]}${rep}`,...o.map((y,i)=>`No es esta. Aquí el problema se refiere a otra figura. ${nb(y)} ${c[i+1][1]} Se aplica cuando ${y[CUA]}.`)]]})}
  const teo=(q,op,que,def)=>()=>{const o=otras();return[q,[g,...o].map(op),'',[`Es la correcta. ${def?`Recuerda qué es: ${baja(g[DEF])}.`:`Recuerda cuándo se usa: cuando ${g[CUA]}.`} ${g[CON]}<br><b>Cómo se razona:</b> ${GUIA[id][0]}<br><b>Cómo se debe actuar:</b> ${GUIA[id][1]}${rep}`,...o.map(y=>`No. ${que} otra figura. ${nb(y)} ${def?y[DEF]:'Se aplica cuando '+y[CUA]}. En cambio, la figura de la pregunta se aplica cuando ${g[CUA]}.`)]]};
  T('c',teo(`Sobre ${f.titulo}: ¿cuál es la definición correcta de «${nomin(g)}»?`,y=>y[DEF]+'.','Esa es la definición de'));
  T('d',teo(`Sobre ${f.titulo}: ¿en qué situación hablamos de «${nomin(g)}»?`,y=>`Cuando ${y[CUA]}.`,'Ese supuesto es el de',true));
  T('e',teo(`Sobre ${f.titulo}: ¿qué regla o consecuencia legal corresponde a «${nomin(g)}»?`,y=>y[CON],'Esa regla es la de'))}
// Caso transversal nuevo: una empresa y diez situaciones de familias distintas, repartidas entre los retos.
const nuevo=(temas,visto)=>{const cu=temas?{[temas[0]]:5,[temas[1]]:5}:{1:3,2:3,3:2,4:2},bo=bolsa(),fijo={E:bo.e.pop(),P:az(PRO),C:az(CIU)},el=[];
  for(const t in cu){const fs=baraja(FAM.filter(f=>f.tema==t)),man={};let n=cu[t];
    // Se alternan los dos manuales de cada reto para no preguntar solo de uno.
    const a=fs.filter(f=>f.man===fs[0].man),b=fs.filter(f=>f.man!==fs[0].man),or=[];while(a.length||b.length){if(a.length)or.push(a.pop());if(b.length)or.push(b.pop())}
    for(const f of or.slice(0,n)){const c=baraja(FIG.filter(x=>x.f===f).flatMap(x=>[[x,0],[x,1]]));el.push(c.find(([x,s])=>!visto(`g${x.id}-${s}`))||c[0])}}
  // El reparto de nombres nunca repite persona dentro del mismo caso.
  let nf=baraja(FEM),nm=baraja(MAS),ne=bo.e;const ds=el.map(([x,s])=>{const raw=x.g[5+s].join(' '),w={...fijo,A:eur(ent(3000,9500,500)),B:eur(ent(30000,95000,1000))};for(const [k,p] of [['F',nf],['G',nf],['M',nm],['N',nm],['X',ne],['Y',ne]])if(raw.includes('@'+k)){if(!p.length)p.push(...baraja(p===nf?FEM:p===nm?MAS:EMP.filter(e=>e!==fijo.E)));w[k]=p.pop()}
    return[x,s,desa(x,s,w)]});
  const ctx=`${fijo.E} es una empresa de ${fijo.C} que fabrica y vende ${fijo.P}. En los últimos años, la empresa y las personas y sociedades con las que trata han vivido estas situaciones.\n\n`+ds.map(([,,d],i)=>`<b>Situación ${i+1}.</b> ${d.h}`).join('\n\n');
  return ds.map(([x,s,d],i)=>({...d,id:`g${x.id}-${s}`,tema:x.f.tema,tipo:'caso',ctx,q:`Situación ${i+1}. ${d.q}`}))};

ASIG.push({id:'derecho',nuevo,manuales:M,esquemas:[0,1,2,3,4,5,6,7,8],
 nota:'Resúmenes, historias y preguntas escritos para esta app a partir de los manuales de la asignatura. No los sustituyen ni son material oficial. Los nombres, sectores e importes cambian al azar. El reparto de puntos de cada respuesta es una estimación, no la rúbrica oficial. El examen real no tiene test: aquí sirve para memorizar.',
 txt:{num:'ocho',pri:'las cuatro PEC',man:'Cada manual tiene un resumen con definiciones, requisitos, plazos, ejemplos, errores típicos y trucos para recordarlo.',esq:'frases cortas, tablas, árboles de decisión y líneas de tiempo',chu:'Método de respuesta, pistas para reconocer cada figura, parejas que se confunden, plazos, cifras y plan de estudio',bus:'aval, huelga, consumidor',fin:'plazos y cifras sueltos',cla:'nombres de figuras y órganos, plazos, cifras y la palabra que decide cada regla',mem:'los plazos y las cifras'},nombre:'Derecho de la empresa',unidad:'Reto',real:true,
temas:['derecho, empresario y sociedades','contratos, competencia y propiedad industrial','insolvencia y títulos-valor','Seguridad Social y derecho colectivo'],
corto:{n:6,min:120,re:/^ds/},examen:{min:0,partes:[{tipo:'caso',n:10,pts:1,grupo:true,txt:'Caso práctico transversal: 10 preguntas de 1 punto'}],
 dado:'Un caso transversal con 10 preguntas de desarrollo, máximo 1 punto cada una. Sin test y sin materiales. Los primeros simulacros usan ocho casos con una historia seguida. Cuando los hayas hecho todos, la app monta casos nuevos con otra empresa y otros problemas. El examen de 6 supuestos imita el formato de una prueba real de enero de 2024: casos cortos e independientes, dos horas.',supuesto:'La duración. Este simulacro cuenta el tiempo, pero no tiene límite.'},
criterio:'Identifica la institución jurídica de la que se habla y justifica en derecho tu respuesta. Citar artículos no es obligatorio: suma si aciertas y no resta si no los pones. Contesta cada pregunta por separado: respuesta directa, regla, aplicación a los hechos y conclusión.',
banco:B});
}
