// Supuestos breves e independientes, como los de un examen de seis preguntas en dos horas. Cada uno: [id, tema, pregunta, modelo, [identificar, justificar, aplicar], artículos, [tres pistas], [manual, apartado]].
const CORTOS=[
['ds1',1,'Telares Umbría, S.A. vende cortinas en su tienda por internet. Solo se entra con una cuenta de cliente. El consejo quiere ahorrar y publicar allí, dentro de dos semanas, el anuncio de la próxima junta general, a la que están llamados sus 40 accionistas.\n\n¿Puede convocar la junta en esa página? ¿Qué requisitos se exigen y qué órgano decide?',
`Todavía no. Una tienda en internet no es, por sí sola, la página web corporativa de la sociedad.

La página web corporativa es la que la sociedad crea para comunicarse legalmente con sus socios. Tenerla es voluntario, salvo para las sociedades cotizadas. Su creación la acuerda la junta general, y el asunto debe figurar expresamente en el orden del día. Después hay que inscribir el acuerdo en el Registro Mercantil y publicarlo en el BORME. Hasta esa publicación, lo que se inserte en la página no tiene efectos jurídicos (art. 11 bis LSC).

La sociedad debe garantizar además la seguridad de la página, la autenticidad de los documentos y un acceso gratuito, con posibilidad de descargar e imprimir (art. 11 ter LSC).

Aquí no consta ningún acuerdo de la junta, ni inscripción, ni publicación. Y exigir una cuenta de cliente no garantiza el acceso de los accionistas.

Los órganos se reparten el trabajo. La junta crea la página. Los administradores pueden modificarla, trasladarla o suprimirla, salvo que los estatutos digan otra cosa, y son quienes convocan la junta (art. 166 LSC).

Mientras no exista la página, el anuncio debe publicarse en el BORME y en un diario de gran circulación en la provincia, salvo que los estatutos prevean una comunicación individual y escrita (art. 173 LSC). Entre el anuncio y la reunión debe pasar al menos un mes (art. 176 LSC).

Por tanto, esta junta se convoca por la vía ordinaria. Puede aprovecharse para votar la creación de la página y usarla en las siguientes.`,
['Identifica la página web corporativa y la distingue de una tienda en internet','Explica que la crea la junta con el asunto en el orden del día, que se inscribe en el Registro Mercantil y se publica en el BORME, y que antes no produce efectos','Aplica que no hay acuerdo ni inscripción y que se exige cuenta de cliente, y concluye que debe convocar en el BORME y en un diario'],'arts. 11 bis, 11 ter, 166, 173 y 176 LSC',
['Una sociedad puede vender por internet y no tener lo que la ley llama «página web de la sociedad». ¿Qué le falta?','Ley de Sociedades de Capital: art. 11 bis (crear la página) y art. 173 (cómo se convoca).','1) Qué es la página corporativa. 2) Quién la crea y cómo. 3) Desde cuándo tiene efectos. 4) Qué falta aquí. 5) Quién la cambia y quién convoca. 6) Qué hacer mientras tanto.'],[2,'3.5.1']],
['ds2',2,'Abril tiene 200.000 seguidores y vende sus propias botellas de deporte. Son de plástico nuevo y las fabrica un taller que no aplica ninguna medida ambiental. En la campaña dirá que son «100 % ecológicas», «hechas con plástico reciclado del mar» y «buenas para el planeta». Las cobra al triple que otras parecidas.\n\n¿Cómo se califica jurídicamente esta campaña? ¿Qué se puede hacer contra ella?',
`Es publicidad engañosa: un acto de engaño y, por tanto, competencia desleal. Cuando se presume en falso de ser sostenible, se habla de ecopostureo o greenwashing.

Abril no es solo una persona conocida. Vende un producto en el mercado, así que actúa como empresaria y su mensaje busca que se contrate: es publicidad (art. 2 LGP).

Es desleal por engañosa la conducta que contiene información falsa, o que siendo veraz induce a error, si puede influir en la decisión de compra y se refiere a aspectos como la naturaleza, la composición o la fabricación del producto (art. 5 LCD). También lo es ocultar información necesaria o darla de forma ambigua (art. 7 LCD). La publicidad engañosa es, además, publicidad ilícita (art. 3 LGP).

Decir que el plástico es reciclado del mar es falso: es plástico nuevo. «100 % ecológicas» y «buenas para el planeta» son frases genéricas que no puede demostrar. Influyen en la compra, porque justifican pagar el triple.

La Unión Europea ha reforzado estas reglas con la Directiva (UE) 2024/825, que persigue las afirmaciones ambientales genéricas sin prueba. Una directiva no obliga por sí sola a un particular, pero la campaña ya es ilícita con la ley española.

Los competidores, los consumidores afectados y sus asociaciones pueden pedir que se prohíba antes de empezar, que cese, que se rectifique y una indemnización si hay dolo o culpa (arts. 32 y 33 LCD). Quien compre puede exigir lo anunciado (art. 61 LGDCU).

Por tanto, Abril debe retirar esos mensajes o limitarse a datos concretos, verdaderos y comprobables.`,
['Identifica la publicidad engañosa como acto de competencia desleal, o el ecopostureo (greenwashing)','Explica que engaña la información falsa o que induce a error sobre la composición o la fabricación y puede influir en la compra, y que es publicidad ilícita','Aplica el plástico nuevo, las frases genéricas y el precio triple, y concluye que pueden pedirse la cesación, la rectificación y una indemnización'],'arts. 5, 7, 32 y 33 LCD; arts. 2 y 3 LGP; art. 61 LGDCU',
['Compara cada frase del anuncio con lo que se sabe del producto. ¿Cuál es falsa y cuál no se puede demostrar?','Ley de Competencia Desleal, arts. 5 y 7, y Ley General de Publicidad, art. 3.','1) Abril es empresaria y esto es publicidad. 2) Acto de engaño: requisitos. 3) Cada frase con su hecho. 4) ¿Influye en la compra? 5) Acciones y quién las ejerce. 6) Cómo hacerlo bien.'],[4,'4.2.2 y 4.4']],
['ds3',4,'Omar trabaja en un restaurante y vuelve siempre a casa en bicicleta.\n\na) El lunes va directo y un coche lo atropella a mitad de camino.\nb) El martes entra quince minutos en una farmacia que está en su ruta, sigue hacia casa y sufre el mismo atropello.\nc) El miércoles va al cine con unos amigos en otro barrio. Tres horas después, de camino a casa, lo atropellan.\n\n¿Es accidente de trabajo en los tres casos?',
`En el a) sí. En el b) también, con toda probabilidad. En el c) no.

Es accidente de trabajo el que sufre el trabajador al ir o al volver del lugar de trabajo. Se llama accidente in itinere (art. 156.2.a LGSS). La ley no da más detalles. Los tribunales comprueban cuatro elementos: que el viaje una el trabajo y el domicilio, que siga el trayecto habitual, que ocurra en un tiempo razonable, sin interrupciones personales que rompan la relación, y que el medio de transporte sea adecuado.

**Caso a).** Se cumplen todos: va directo a casa, por su ruta y en su medio habitual.

**Caso b).** Hay una parada personal, pero no toda parada rompe la relación con el trabajo. Una gestión corta, normal en la vida diaria y sin desvío, no la rompe. El Tribunal Supremo lo aceptó con una compra en un supermercado de camino a casa (sentencia de 17 de abril de 2018). Quince minutos en una farmacia de la misma ruta son comparables. Además, el atropello ocurre cuando ya ha retomado el trayecto.

**Caso c).** Cambia la finalidad del viaje. Son tres horas de ocio, en otro barrio y fuera de la ruta. El riesgo ya no viene de volver del trabajo: es un accidente no laboral.

La calificación importa. En a) y b) no se exige cotización previa y cobra el 75 % de la base reguladora desde el día siguiente a la baja. En c) tampoco se exige cotización previa, por ser accidente, pero no cobra los tres primeros días y después empieza en el 60 %.

Por tanto, lo decisivo no es si paró, sino si la parada fue breve y razonable.`,
['Identifica el accidente de trabajo in itinere','Explica los requisitos: domicilio y trabajo, trayecto habitual, tiempo razonable y medio adecuado, y que una parada breve y normal no rompe la relación','Aplica los tres casos: directo, quince minutos en la farmacia y tres horas de cine en otro barrio, y concluye que solo el último no es laboral'],'art. 156.2.a LGSS; arts. 172 y 173 LGSS',
['¿Qué cambia de un día a otro? Fíjate en el tiempo, la ruta y el motivo de la parada.','Ley General de la Seguridad Social, art. 156, segundo apartado, letra a).','1) Figura y regla. 2) Los cuatro elementos. 3) Caso a. 4) Caso b: ¿rompe la parada? 5) Caso c: ¿qué es distinto? 6) Por qué importa la calificación.'],[7,'8.1']],
['ds4',2,'Inés y Jon son los únicos socios de Faro Norte Pan, S.L. Registraron «Faro Norte Pan» como nombre comercial y con él abrieron una panadería. Ahora solo hacen tartas de boda y quieren presentarse al público como «La Miga Loca».\n\n¿Qué deben hacer para cambiar de nombre? ¿Están obligados a cambiar también la denominación de la sociedad?',
`Deben solicitar el registro de «La Miga Loca» como nombre comercial nuevo. No están obligados a cambiar la denominación social.

Son dos cosas distintas. El **nombre comercial** identifica a la empresa en el mercado y la distingue de otras (art. 87 LM). Se registra en la Oficina Española de Patentes y Marcas. La **denominación social** identifica a la sociedad como persona jurídica, figura en los estatutos y consta en el Registro Mercantil.

**Para el nombre comercial.** El registro anterior protege «Faro Norte Pan», no otro signo. Primero deben comprobar que nadie tenga ya una marca o un nombre parecido para actividades semejantes. Después presentan la solicitud, indican las actividades por clases y pagan las tasas (arts. 88 y 89 LM). El derecho exclusivo nace con el registro y dura diez años, renovables (arts. 90 y 31 LM). El nombre anterior pueden conservarlo o dejar de renovarlo. Si dejan de usarlo cinco años, puede caducar.

Si quieren distinguir también las propias tartas, les conviene registrar «La Miga Loca» como marca.

**Para la denominación.** Pueden seguir siendo Faro Norte Pan, S.L. y operar como La Miga Loca. Es habitual que no coincidan. Eso sí, los contratos y las facturas deben identificar a la sociedad, porque es ella quien se obliga.

Si prefieren cambiarla, hay que modificar los estatutos: acuerdo de la junta con más de la mitad de los votos, escritura pública e inscripción (arts. 199, 285 y 290 LSC), con un certificado de que el nombre está libre.

Por tanto, un trámite en la oficina de marcas basta. El cambio de denominación es voluntario.`,
['Identifica el nombre comercial y lo distingue de la denominación social','Explica que el nombre comercial se registra en la Oficina Española de Patentes y Marcas y que la denominación exige modificar los estatutos e inscribirlo en el Registro Mercantil','Aplica que el registro de «Faro Norte Pan» no cubre «La Miga Loca» y concluye que hace falta una solicitud nueva y que la sociedad puede conservar su denominación'],'arts. 87 a 90 LM; arts. 199, 285 y 290 LSC',
['Hay dos nombres con funciones distintas. Uno lo ve el cliente y otro firma los contratos. ¿Dónde se registra cada uno?','Ley de Marcas, art. 87, para el primero. Ley de Sociedades de Capital, art. 285, para el segundo.','1) Qué identifica cada nombre. 2) Dónde se registra. 3) Pasos para el nuevo nombre comercial. 4) ¿Qué pasa con el antiguo? 5) ¿Es obligatorio cambiar la denominación? 6) Cómo se cambiaría.'],[4,'4.3.1']],
['ds5',3,'Un juzgado declara el concurso de Aluminios Teide, S.A. y nombra administradora concursal a Brújula Asesores, S.L.P. La sociedad tiene cuatro socios: Elvira, abogada en ejercicio desde hace ocho años y con formación especializada en derecho concursal; Germán, economista desde hace doce años, dedicado a concursos; Rita, auditora desde hace tres años; y Hugo, abogado desde hace veinte años, que solo lleva asuntos penales.\n\n¿Puede ser nombrada una sociedad? ¿Quién puede representarla en el cargo?',
`Sí puede. Pueden representarla Elvira y Germán, pero no Rita ni Hugo.

La administración concursal es el órgano que vigila o sustituye al deudor y protege el interés del concurso. La forma un solo miembro, que puede ser una persona natural o jurídica (art. 57 TRLC).

**Requisitos de la persona natural.** Hacen falta dos cosas a la vez: cinco años de experiencia profesional efectiva y formación o especialización concursal. Se exige a los abogados en ejercicio y a los economistas, titulados mercantiles o auditores.

**Requisitos de la sociedad.** Debe integrar, al menos, a un abogado en ejercicio y a un economista, titulado mercantil o auditor, y garantizar su independencia y su dedicación. Al aceptar, tiene que comunicar qué persona natural la representará. Esa persona debe reunir la cualificación por la que se nombró a la sociedad (art. 63 TRLC).

**La sociedad.** Cumple: tiene a Elvira, abogada, y a Germán, economista.

**Los socios.** Elvira tiene ocho años y formación concursal: sí. Germán tiene doce y se dedica a concursos: sí. Rita no llega a los cinco años: no. Hugo tiene experiencia de sobra, pero ninguna formación concursal: no.

La persona elegida tampoco puede ser incompatible, por ejemplo por haber prestado servicios a Aluminios Teide en los tres últimos años (art. 64 TRLC).

Un matiz de fechas. La ley prevé que en el futuro se exija un examen y la inscripción en el Registro público concursal (arts. 60 y 61 TRLC). Eso depende de un reglamento pendiente. Mientras no se apruebe, se aplican los requisitos anteriores.

Por tanto, el nombramiento es válido si Brújula designa a Elvira o a Germán.`,
['Identifica la administración concursal y que puede ejercerla una persona jurídica','Explica los requisitos: cinco años de experiencia y formación concursal, y en la sociedad un abogado y un economista o auditor, con un representante que los cumpla','Aplica los datos de los cuatro socios: Elvira y Germán cumplen, Rita no llega a cinco años y Hugo no tiene formación concursal'],'arts. 57 y 60 a 64 TRLC; art. 27 de la Ley 22/2003, aplicable de forma transitoria',
['Haz una tabla con cuatro filas y dos columnas: años de ejercicio y formación concursal. ¿Quién cumple las dos?','Texto Refundido de la Ley Concursal, arts. 57 y 63, y su disposición transitoria única.','1) Qué es el cargo. 2) ¿Puede ser una sociedad? 3) Requisitos de la sociedad. 4) Requisitos del representante. 5) Socio por socio. 6) Incompatibilidades.'],[5,'5.1']],
['ds6',2,'Lorena ha obtenido la patente de un cierre magnético para mochilas. Cree que ya está todo hecho: durante veinte años nadie podrá copiarla y ella no tendrá que hacer nada más. De momento no piensa fabricarlo ni dejar que lo fabrique otro.\n\n¿Qué se puede patentar? ¿Tiene razón Lorena al pensar que la patente solo le da derechos?',
`Se patentan invenciones nuevas, con actividad inventiva y con aplicación industrial. Lorena no tiene razón: la patente también impone obligaciones.

**Qué se puede patentar.** Puede ser un producto o un procedimiento, de cualquier campo de la técnica. Debe ser nuevo en todo el mundo, no resultar evidente para un experto y poder fabricarse o usarse en la industria (art. 4 LP). No son invenciones los descubrimientos, las teorías, los planes de negocio ni los programas de ordenador como tales. Tampoco se patentan las razas animales, las variedades vegetales ni lo contrario al orden público (art. 5 LP).

**Qué derecho da.** Explotar el invento en exclusiva durante veinte años desde la solicitud, y prohibir que otros lo fabriquen, vendan o importen.

**Qué obligaciones impone.**
1. **Describir** el invento con claridad suficiente para que un experto pueda realizarlo (art. 27 LP). Es el precio de la exclusiva: el conocimiento se hace público.
2. **Pagar las anualidades.** Si no se pagan, la patente caduca (arts. 184 y 108 LP).
3. **Explotarla**, por sí misma o por medio de otra persona autorizada, lo bastante para abastecer el mercado español. El plazo es de cuatro años desde la solicitud o tres desde que se publica la concesión: se aplica el que termine más tarde (art. 90 LP).

Si Lorena guarda el invento, cualquiera podrá pedir después de ese plazo una **licencia obligatoria**. No sería exclusiva y Lorena cobraría una compensación (arts. 91, 92 y 100 LP). Si dos años después de la primera licencia sigue sin explotarse, la patente puede caducar (art. 108 LP).

Por tanto, debe pagar cada año y fabricar el cierre o conceder una licencia.`,
['Identifica la patente y sus requisitos: novedad, actividad inventiva y aplicación industrial','Explica que también obliga: describir el invento, pagar las anualidades y explotarlo en plazo, con el riesgo de licencia obligatoria o de caducidad','Aplica que Lorena no piensa fabricar ni conceder licencias y concluye que debe explotar el cierre y pagar cada año'],'arts. 4, 5, 27, 90 a 92, 100, 108 y 184 LP',
['La exclusiva es un trato con la sociedad. ¿Qué tiene que dar el titular a cambio? Hay al menos tres cosas.','Ley de Patentes: art. 4 (requisitos), art. 90 (obligación de explotar) y art. 184 (pagos anuales).','1) Tres requisitos. 2) Qué no se patenta. 3) Qué derecho da. 4) Tres obligaciones. 5) Qué pasa si no explota. 6) Consejo a Lorena.'],[4,'4.3.2']],
['ds7',1,'En una aplicación para alquilar herramientas entre particulares hay dos anuncios. Marcos alquila su taladro una vez, porque no lo usa. Julia ha comprado 14 máquinas, las alquila todas las semanas y tiene tarifas y horario de entrega. Sara alquila una lijadora a Julia para arreglar su casa. La máquina llega rota y Julia le contesta: «Aquí todos somos particulares, no hay garantías».\n\n¿Quién es empresario? ¿Tiene razón Julia?',
`Julia es empresaria y Marcos no. Julia se equivoca: Sara es consumidora y está protegida.

Este mercado se llama economía colaborativa: una plataforma pone en contacto a personas que comparten o alquilan bienes. Usar la plataforma no convierte a nadie en empresario, pero tampoco lo impide.

Lo decide el concepto de siempre. Es empresario quien ejerce de forma habitual y en nombre propio una actividad económica organizada para el mercado (art. 1 CCom). Para la ley de consumidores, es empresario quien actúa con un propósito relacionado con su actividad comercial o empresarial (art. 4 LGDCU). No importa si está inscrito ni cómo se llame a sí mismo.

**Marcos** presta un bien propio una sola vez. Falta la habitualidad y falta la organización.

**Julia** cumple todas las notas. Compró 14 máquinas para alquilarlas, lo que demuestra organización. Lo hace cada semana, así que hay habitualidad. Y ofrece el servicio a cualquiera, con tarifas y horario.

**Sara** contrata para arreglar su casa, un fin ajeno a una actividad profesional. Es consumidora (art. 3 LGDCU). Puede exigir una lijadora que funcione o que se le devuelva lo pagado. Los derechos del consumidor no se pueden renunciar de antemano (art. 10 LGDCU).

La plataforma también tiene un deber: antes de contratar, debe informar de si quien ofrece el bien es empresario o no, según lo que este haya declarado (art. 97 bis LGDCU).

Por tanto, Julia debe responder, llevar contabilidad y cumplir las normas de consumo. Marcos solo responde como particular.`,
['Identifica el concepto de empresario en la economía colaborativa y a Sara como consumidora','Explica que lo decisivo es la habitualidad, la organización y la actuación para el mercado, no usar una plataforma ni estar inscrito','Aplica las 14 máquinas, los alquileres semanales y las tarifas de Julia frente al único taladro de Marcos, y concluye que Sara puede reclamar'],'art. 1 CCom; arts. 3, 4, 10 y 97 bis LGDCU',
['La aplicación dice que todos son particulares. ¿Decide eso la aplicación o lo que hace cada persona?','Código de Comercio, art. 1, y Ley de Consumidores, arts. 3 y 4.','1) Qué es la economía colaborativa. 2) Notas del empresario. 3) Marcos. 4) Julia. 5) Sara: qué es y qué puede pedir. 6) Qué debe hacer la plataforma.'],[1,'4.1 y 4.2']],
['ds8',3,'Harinas Sil suministra harina cada semana a Obrador Prado, S.L. Obrador entra en concurso voluntario cuando debe 9.000 € de entregas anteriores. El contrato dice: «Si una parte entra en concurso, el contrato queda resuelto». Harinas Sil deja de servir y exige cobrar los 9.000 € antes que nadie.\n\n¿Puede dar por terminado el contrato por el concurso? ¿Cómo cobrará lo que ya se debía y lo que sirva a partir de ahora?',
`No puede terminarlo por el concurso. Los 9.000 € van a la lista de acreedores, y las entregas nuevas se pagan con cargo a la masa.

El concurso no es, por sí mismo, causa para resolver un contrato. La cláusula que permite terminarlo por esa razón se tiene por no puesta (art. 156 TRLC). El motivo es sencillo: si todos los proveedores se marcharan, la empresa no podría salvarse.

Es un contrato con **obligaciones recíprocas pendientes**: quedan entregas por hacer y precios por pagar. En esos casos sigue vigente. Las dos partes deben cumplir, y lo que le toca pagar al concursado se paga con cargo a la masa (art. 158 TRLC).

**Los 9.000 € anteriores.** Son un crédito concursal, en principio ordinario. Harinas Sil debe comunicarlo en el mes siguiente a la publicación del concurso en el BOE y cobrará según el orden de los créditos.

**Las entregas posteriores.** Son créditos contra la masa y se pagan cuando vencen.

¿Tiene alguna salida Harinas Sil? Sí. Como es un contrato de tracto sucesivo, puede pedir al juez la resolución por el impago anterior al concurso (art. 160 TRLC). El deudor, con la intervención de la administración concursal, puede oponerse, y el juez puede mantener el contrato si conviene al concurso (art. 164 TRLC). Lo que no puede hacer es dejar de servir por su cuenta.

Por tanto, debe volver a suministrar, comunicar los 9.000 € y cobrar a su vencimiento lo nuevo.`,
['Identifica el efecto del concurso sobre un contrato con obligaciones recíprocas pendientes','Explica que el contrato sigue vigente, que la cláusula de resolución por concurso se tiene por no puesta y que se distingue crédito concursal y crédito contra la masa','Aplica los 9.000 € anteriores y las entregas nuevas, y concluye que Harinas Sil debe seguir sirviendo'],'arts. 156, 158, 160, 164 y 242 TRLC',
['Hay una fecha que parte el problema en dos: la declaración de concurso. ¿Qué deuda es anterior y cuál posterior?','Texto Refundido de la Ley Concursal: art. 156 (vigencia de los contratos) y art. 158 (obligaciones pendientes de las dos partes).','1) ¿Vale la cláusula? 2) Qué tipo de contrato es. 3) Deuda anterior. 4) Deuda posterior. 5) ¿Puede pedir la resolución al juez? 6) Qué debe hacer.'],[5,'1.2']],
['ds9',3,'Damián paga a su carpintera, Uxía, con un cheque de 5.000 €. Uxía lo presenta en el banco cuatro días después. En la cuenta de Damián solo hay 2.000 €. El banco le dice que el cheque no vale nada porque falta dinero.\n\n¿Es válido el cheque? ¿Cuánto puede cobrar Uxía y de quién?',
`El cheque es válido. Uxía puede cobrar 2.000 € del banco y reclamar el resto a Damián, con un recargo del 10 %.

El cheque es una orden de pago contra un banco. Quien lo firma, el librador, debe tener dinero disponible en la cuenta: es la **provisión de fondos**. Pero si falta, el título sigue valiendo como cheque (art. 108 LCCh).

**El banco.** No responde con su propio dinero, porque en el cheque no existe la aceptación. Sí está obligado a pagar con los fondos que haya, y cuando solo cubren una parte tiene que entregarla (art. 108 LCCh). Debe pagar 2.000 €.

**Damián.** Como librador, garantiza el pago. Faltan 3.000 €. Además debe el 10 % de la parte no cubierta y los daños y perjuicios:
1. Parte no cubierta: 3.000 €.
2. Recargo: 300 €.
3. Total: 3.300 €, más los intereses y los gastos que procedan.

**Cómo conservar la acción.** Uxía lo presentó a tiempo, porque el plazo es de quince días (art. 135 LCCh). Debe acreditar el impago con un protesto notarial o con una declaración del banco escrita en el cheque (art. 146 LCCh). Después puede acudir al juicio cambiario. La acción prescribe a los seis meses.

Emitir el cheque no extingue la deuda por la carpintería hasta que se cobra (art. 1170 CC). Por eso conserva también la acción del contrato.

Por tanto, debe pedir al banco los 2.000 € y la declaración de impago del resto, y reclamar 3.300 € a Damián.`,
['Identifica el cheque sin provisión de fondos suficiente','Explica que sigue siendo válido, que el banco debe hacer el pago parcial y que el librador responde del resto con un 10 % más y los daños','Aplica las cifras: 2.000 € del banco, 3.000 € pendientes y 300 € de recargo, y que se presentó en plazo'],'arts. 108, 135 y 146 LCCh; art. 1170 CC',
['¿Falta dinero o falta un requisito del documento? No es lo mismo.','Ley Cambiaria y del Cheque, art. 108: habla de los fondos, del pago parcial y del recargo.','1) ¿Es válido? 2) Qué debe hacer el banco. 3) Qué debe Damián, con la cuenta. 4) Plazo de presentación. 5) Cómo probar el impago. 6) Vías para reclamar.'],[6,'3']],
['ds10',3,'Saúl necesita dinero y pide un favor a su cuñada Pura: que firme como aceptante una letra de 8.000 €, aunque no le debe nada. Saúl, que es el librador, la descuenta en Banco Lima. Al vencer, Saúl ha gastado el dinero y el banco reclama los 8.000 € a Pura. Ella contesta que solo firmó por hacer un favor.\n\n¿Debe pagar al banco? ¿Y si quien le reclamara fuera Saúl?',
`Al banco debe pagarle. A Saúl podría negarle el pago.

Es una **letra de favor**: el aceptante firma sin deber nada, para que el librador consiga dinero con la letra. No es nula. Quien acepta se obliga a pagar al vencimiento (art. 33 LCCh).

La clave son las **excepciones**, los motivos que puede alegar el deudor para no pagar. La letra es abstracta: circula separada del negocio que hay detrás. El deudor puede oponer las excepciones personales solo a la persona con la que tuvo esa relación. Frente a otro tenedor no puede, salvo que este adquiriera la letra a sabiendas en perjuicio del deudor (arts. 20 y 67 LCCh).

**Frente al banco.** Es un tercero que entregó dinero por la letra. El trato entre los cuñados le es ajeno. Que supiera que la firma era de favor no bastaría: habría que demostrar que actuó para perjudicar a Pura. No hay ningún dato de ello.

**Frente a Saúl.** Él sabe que Pura no le debe nada, porque ese fue el acuerdo. Ella puede oponerle el pacto de favor.

¿Y si Saúl hubiera puesto la letra a nombre de un amigo solo para cobrarla? Ese amigo sería un **testaferro**. Pura podría defenderse como si reclamara Saúl, probando el engaño (exceptio doli).

Después de pagar, Pura puede exigir a Saúl los 8.000 €, por el acuerdo que tenían.

Por tanto, firmar «por favor» tiene el mismo riesgo que deber el dinero.`,
['Identifica la letra de favor y la excepción personal','Explica que el aceptante queda obligado y que las excepciones personales solo valen frente a la otra parte, salvo que el tenedor actuara a sabiendas en perjuicio del deudor','Aplica que el banco es un tercero que pagó por la letra y que Saúl conocía el pacto, y concluye que Pura paga al banco y puede reclamar a Saúl'],'arts. 20, 33 y 67 LCCh',
['¿Quién conocía el favor? Lo que se puede alegar depende de quién reclame.','Ley Cambiaria y del Cheque: art. 33 (efecto de aceptar) y art. 67 (excepciones).','1) Qué es una letra de favor. 2) A qué se obliga quien acepta. 3) Regla de las excepciones personales. 4) Banco. 5) Saúl. 6) ¿Puede Pura recuperar el dinero?'],[6,'2.5 y 2.9.3']],
['ds11',4,'Olga, administrativa, estuvo 200 días de baja por una enfermedad de la espalda no relacionada con su trabajo. Recibió el alta y volvió. Dos meses después recae por la misma enfermedad y le dan otra baja. La empresa le dice que es una baja nueva: que vuelve a tener 365 días por delante y que otra vez pasará tres días sin cobrar.\n\n¿Tiene razón la empresa? ¿Qué pasará si la baja se alarga?',
`No tiene razón. Es una recaída, y las dos bajas forman un solo proceso.

La incapacidad temporal protege a quien no puede trabajar por enfermedad o accidente mientras recibe asistencia sanitaria. Dura como máximo 365 días, prorrogables otros 180 si se espera la curación en ese tiempo (art. 169 LGSS).

Hay **recaída** cuando se produce una nueva baja por la misma patología, o por otra similar, dentro de los 180 días naturales siguientes al alta anterior. En ese caso los días se suman (art. 169.2 LGSS).

Aquí se cumplen las dos condiciones. La enfermedad es la misma y solo han pasado dos meses.

**Duración.** Olga ya ha consumido 200 días. Le quedan 165 hasta los 365. No empieza de cero.

**Cobro.** Al ser el mismo proceso, no se repiten los tres primeros días sin prestación. Tampoco se comprueba otra vez el período mínimo de cotización: vale el que tenía al principio. Como la primera baja ya superó el día 20, cobra el 75 % de la base reguladora.

**Si se alarga.** Al llegar al día 365, el INSS puede prorrogar, dar el alta o iniciar un expediente de incapacidad permanente. El límite es el día 545.

Si la nueva baja fuera por algo distinto, como una fractura, o llegara pasados los 180 días, sí sería otro proceso y se contaría desde cero.

Por tanto, la empresa debe tratarla como continuación de la primera baja.`,
['Identifica la recaída en la incapacidad temporal','Explica que hay un solo proceso si la nueva baja es por la misma patología o similar y llega dentro de los 180 días siguientes al alta, con un máximo de 365 días prorrogables','Aplica los 200 días ya gastados, los dos meses desde el alta y los 165 que quedan, y concluye que la empresa se equivoca'],'arts. 169, 172 y 173 LGSS',
['Compara dos cosas entre la primera baja y la segunda: el motivo y el tiempo que ha pasado.','Ley General de la Seguridad Social, art. 169, segundo apartado.','1) Qué es la incapacidad temporal. 2) Cuándo hay recaída. 3) ¿Se cumple? 4) Cuenta de días. 5) Efecto en el cobro. 6) Qué ocurre el día 365.'],[7,'9.2']],
['ds12',4,'El convenio de una empresa fija un pago de 10 € al mes para compensar a los sindicatos por negociar. La empresa lo descuenta a toda la plantilla sin preguntar. Además, tras una huelga, quita el salario del día a los 25 trabajadores que pagan su cuota sindical a través de la nómina, sin comprobar si fueron a la huelga.\n\n¿Son legales estos dos descuentos? ¿Qué pueden hacer los afectados?',
`Ninguno de los dos es legal. El primero exige un consentimiento por escrito. El segundo vulnera la libertad sindical.

**Los 10 € al mes.** Se llama **canon de negociación**: un pago que el convenio puede prever para que contribuyan a los gastos quienes se benefician de él. La ley lo permite, pero exige respetar la voluntad de cada trabajador, expresada por escrito (art. 11.1 LOLS). No hay que confundirlo con la **cuota sindical**, que pagan los afiliados y la empresa solo descuenta si lo solicita el sindicato y el trabajador está conforme (art. 11.2 LOLS). Aquí se descuenta sin preguntar, así que es ilícito.

**El día de huelga.** Quien hace huelga no cobra ese tiempo, porque el contrato queda suspendido (art. 6 RDLRT). Pero hay que comprobar quién participó. La empresa da por hecho que los afiliados pararon y usa para ello un dato que tiene con otro fin: pagar la cuota. Es una **conducta antisindical**, porque perjudica a unas personas por estar afiliadas (arts. 28.1 CE y 12 LOLS). El Tribunal Constitucional resolvió así un caso muy parecido (sentencia 11/1998).

**Qué pueden hacer.** En el primer caso, reclamar las cantidades. En el segundo, los trabajadores o el sindicato pueden acudir al proceso de tutela de los derechos fundamentales (art. 13 LOLS). El juez ordenará que cese la conducta y que se reparen sus consecuencias, con la devolución del salario y una indemnización (art. 15 LOLS).

Por tanto, la empresa debe devolver las dos cantidades, pedir autorización escrita para el canon y descontar la huelga solo a quien la hizo.`,
['Identifica el canon de negociación y la conducta antisindical','Explica que el canon exige voluntad individual por escrito y que no se puede perjudicar a nadie por su afiliación sindical','Aplica el descuento a toda la plantilla sin preguntar y el de los 25 afiliados sin comprobar la huelga, y concluye que se pide la devolución y la tutela judicial'],'arts. 11, 12, 13 y 15 LOLS; art. 28.1 CE; art. 6 RDLRT',
['Son dos descuentos distintos. En el primero, mira el consentimiento. En el segundo, de dónde sale la lista de nombres.','Ley Orgánica de Libertad Sindical: art. 11 (canon y cuota) y art. 12 (discriminación).','1) Qué es el canon. 2) Diferencia con la cuota. 3) Primer descuento. 4) Quién pierde el salario en una huelga. 5) Segundo descuento. 6) Qué se pide y ante quién.'],[8,'1.2.1 y 1.2.2']]
];
