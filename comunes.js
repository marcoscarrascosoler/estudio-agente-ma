/* Temas comunes del acceso libre (programa de la Resolución de 27/05/2024, BOJA 107 de 4/06/2024). Se numeran 101 a 115 = Común 1 a 15.
   Hechos desde cero con los textos consolidados del BOE y con las preguntas comunes de los dos últimos exámenes libres. Sin material de academia.
   Va detrás de resumenes.js. Formato de las preguntas propias: la correcta es la primera; la app las baraja. */
const COM_T={1:"Constitución Española",2:"Órganos constitucionales",3:"Comunidades Autónomas y Administración Local",4:"Organización institucional de Andalucía",5:"Administración de la Junta de Andalucía",6:"Administración Pública y fuentes del Derecho Administrativo",7:"Órganos y actos administrativos",8:"Procedimiento y recursos administrativos",9:"Contratos de la Administración",10:"Función pública de Andalucía",11:"Unión Europea",12:"Presupuesto y control financiero",13:"Género e igualdad: conceptos",14:"Normativa de igualdad y violencia de género",15:"Transparencia"};
const COM_OK=[1,2,4,7,8];
for(const n in COM_T)(COM_OK.includes(+n)?TEMAS:TEMAS_OF)[100+ +n]="Común "+n+" · "+COM_T[n];
Object.assign(THEME,{101:["#8a3b3b","balanza"],102:["#5a4a86","edificio"],104:["#2f6b45","edificio"],107:["#7a5a1f","papel"],108:["#2f5f86","papel"]});
const N_=(t,rows)=>rows.forEach(([q,o,e],i)=>Q.push(["cm"+t+"q"+(i+1),100+t,q,o,e]));
const NC=(t,rows)=>rows.forEach(([a,b,v],i)=>C.push(["cm"+t+"c"+(i+1),100+t,a,b,v]));
const NM=(t,rows)=>rows.forEach(([a,p],i)=>M.push(["cm"+t+"m"+(i+1),100+t,a,p]));

R[101]=`## 1. Datos básicos y estructura
- Las Cortes la aprobaron el **31 de octubre de 1978**, se ratificó en referéndum el **6 de diciembre**, el Rey la sancionó el **27** y se publicó el **29 de diciembre de 1978**, el mismo día de su entrada en vigor.
- Tiene **169 artículos**, un preámbulo, un título preliminar y **diez títulos** numerados.
- Al final: **4** disposiciones adicionales, **9** transitorias, **1** derogatoria y **1** final.
| Título | Contenido | Artículos |
|---|---|---|
| Preliminar | Principios generales | 1-9 |
| I | Derechos y deberes fundamentales | 10-55 |
| II | La Corona | 56-65 |
| III | Las Cortes Generales | 66-96 |
| IV | Gobierno y Administración | 97-107 |
| V | Relaciones Gobierno-Cortes | 108-116 |
| VI | Poder Judicial | 117-127 |
| VII | Economía y Hacienda | 128-136 |
| VIII | Organización territorial | 137-158 |
| IX | Tribunal Constitucional | 159-165 |
| X | Reforma constitucional | 166-169 |

## 2. Valores superiores y principios
- **Art. 1.1**: España es un **Estado social y democrático de Derecho**. Valores superiores: **libertad, justicia, igualdad y pluralismo político**.
- **Art. 1.2**: la soberanía nacional reside en el **pueblo español**. **Art. 1.3**: la forma política es la **Monarquía parlamentaria**.
- **Art. 2**: unidad de la Nación, derecho a la **autonomía** de nacionalidades y regiones y **solidaridad**.
- **Art. 9.2**: los poderes públicos promueven la igualdad **real y efectiva**. Es la base de la acción positiva.
- **Art. 9.3** garantiza: legalidad, jerarquía normativa, publicidad de las normas, irretroactividad de lo sancionador no favorable, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad.
- **Art. 10.1**, fundamento del orden político y de la paz social: **dignidad**, derechos inviolables, **libre desarrollo de la personalidad**, respeto a la ley y a los derechos de los demás.
> El pluralismo que es valor superior es el **político**, no el jurídico ni el religioso. Y la **seguridad jurídica** está en el art. 9.3, no en el 10. Las dos cosas ya han caído.

## 3. Derechos y libertades: cómo se ordenan
| Bloque | Artículos | Ejemplos |
|---|---|---|
| Igualdad | 14 | «Los españoles son iguales ante la ley» |
| Sección 1.ª: derechos fundamentales y libertades públicas | 15-29 | vida, libertad, intimidad, reunión, asociación, tutela judicial, educación, huelga, petición |
| Sección 2.ª: derechos y deberes de los ciudadanos | 30-38 | tributos, matrimonio, propiedad, trabajo, negociación colectiva, empresa |
| Capítulo III: principios rectores | 39-52 | familia, salud, cultura, **medio ambiente (45)**, vivienda, discapacidad (49) |
- El art. 45 (medio ambiente) es un **principio rector**: **no** es un derecho fundamental y no tiene recurso de amparo.

## 4. Derechos fundamentales que más se preguntan
- **Art. 17**: la detención preventiva dura como máximo **72 horas**; después, libertad o juez.
- **Art. 18**: honor, intimidad y propia imagen; domicilio inviolable, salvo **consentimiento, resolución judicial o flagrante delito**; secreto de las comunicaciones.
- **Art. 21**: reunión pacífica y sin armas, **sin autorización**. En lugares de tránsito público se **comunica** antes; solo puede prohibirse por alteración del orden público con peligro para personas o bienes.
- **Art. 22**: las asociaciones se inscriben **a los solos efectos de publicidad**. Se prohíben las secretas y las paramilitares.
- **Art. 25**: no hay delito ni sanción sin ley previa. La **Administración civil no puede imponer** sanciones que impliquen privación de libertad.
- **Art. 28**: sindicación y huelga. **Art. 29**: petición individual y colectiva, **por escrito**.

## 5. Sufragio activo y pasivo
- **Art. 23**: participar en los asuntos públicos, directamente o por representantes elegidos por **sufragio universal**, y acceder en condiciones de igualdad a funciones y cargos públicos.
- Sufragio **activo** = votar. Sufragio **pasivo** = ser elegido.
- Mayoría de edad: **18 años** (art. 12).
- **Art. 13.2**: el art. 23 es solo para españoles, salvo lo que se establezca por tratado o ley, con criterio de **reciprocidad**, para las elecciones **municipales**.

## 6. Garantías
| Derechos | Desarrollo | Protección |
|---|---|---|
| 14 y 15-29 (y la objeción de conciencia, 30.2) | Ley **orgánica** los de los arts. 15-29 | Procedimiento **preferente y sumario** y recurso de **amparo** ante el TC |
| Capítulo II entero (14-38) | Ley que respete el **contenido esencial** | **Vinculan** a los poderes públicos; recurso de inconstitucionalidad |
| Principios rectores (39-52) | Leyes que los desarrollen | **Informan** la legislación; solo se alegan según esas leyes |
- El **Defensor del Pueblo** (art. 54) es el alto comisionado de las Cortes para defender los derechos del **Título I**.

## 7. Suspensión y restricciones (arts. 55 y 116)
| Estado | Quién | Duración |
|---|---|---|
| **Alarma** | Gobierno, por decreto; da cuenta al Congreso | **15 días**; prorrogable con autorización del Congreso |
| **Excepción** | Gobierno, por decreto, con **autorización previa** del Congreso | **30 días**, prorrogable otros 30 |
| **Sitio** | Congreso, por **mayoría absoluta**, a propuesta exclusiva del Gobierno | La que fije el Congreso |
- Solo en **excepción y sitio** se pueden suspender derechos: libertad (17), domicilio y comunicaciones (18.2 y 18.3), circulación (19), expresión e información (20.1 a y d, y 20.5), reunión (21), huelga (28.2) y conflicto colectivo (37.2).
- Los derechos del **detenido** (17.3) **no** se suspenden en el estado de excepción.
- En el estado de **alarma no se suspenden** derechos.

## 8. Reforma constitucional
| | Ordinaria (art. **167**) | Agravada (art. **168**) |
|---|---|---|
| Para qué | Todo lo demás | Revisión total, título **preliminar**, arts. **15-29** y título **II** (Corona) |
| Mayoría | **3/5** de cada Cámara | **2/3** de cada Cámara |
| Disolución | No | **Sí**, inmediata; las nuevas Cortes ratifican y aprueban por **2/3** |
| Referéndum | Solo si lo pide **1/10** de los miembros de una Cámara, en **15 días** | **Siempre** |
- Si en la ordinaria no hay acuerdo: comisión paritaria de diputados y senadores. Si aun así falla, basta **mayoría absoluta del Senado** y **2/3 del Congreso**.
- **No puede iniciarse** en tiempo de guerra ni con un estado de alarma, excepción o sitio (art. 169).
- Van **cuatro reformas**, todas por el art. 167 y sin referéndum: **13.2** (1992), **135** (2011), **49** (2024) y **69.3** (BOE de 20 de mayo de 2026: Formentera elige senador propio).
> El **art. 13.2** se reforma por la vía **ordinaria**: no está en la lista del 168. Cayó en 2025.
`;
N_(1,[
["¿Cuál de estos valores superiores NO figura en el artículo 1.1 de la Constitución?",["La solidaridad","La justicia","La igualdad","El pluralismo político"],"Son cuatro: libertad, justicia, igualdad y pluralismo político. La solidaridad está en el art. 2."],
["Según el artículo 1.2 de la Constitución, la soberanía nacional reside en:",["El pueblo español","Las Cortes Generales","La Nación española","La Corona"],"Del pueblo español emanan los poderes del Estado."],
["¿En qué fecha se ratificó la Constitución en referéndum?",["El 6 de diciembre de 1978","El 31 de octubre de 1978","El 27 de diciembre de 1978","El 29 de diciembre de 1978"],"31 de octubre: Cortes. 27 de diciembre: sanción real. 29 de diciembre: BOE."],
["¿Cuántos artículos tiene la Constitución Española?",["169","168","196","155"],"El 169 es el último: límites temporales de la reforma."],
["¿Qué principio garantiza el artículo 9.3 de la Constitución?",["La seguridad jurídica","La dignidad de la persona","El libre desarrollo de la personalidad","El pluralismo político"],"Dignidad y libre desarrollo están en el 10.1; el pluralismo político, en el 1.1."],
["¿Qué artículo ordena a los poderes públicos promover la igualdad real y efectiva?",["El 9.2","El 14","El 1.1","El 10.1"],"El 14 recoge la igualdad ante la ley (formal); el 9.2, la igualdad material."],
["El derecho a un medio ambiente adecuado del artículo 45 es, dentro del Título I:",["Un principio rector de la política social y económica","Un derecho fundamental de la sección 1.ª","Un derecho de los ciudadanos de la sección 2.ª","Una libertad pública protegida en amparo"],"Está en el Capítulo III (arts. 39-52). No tiene recurso de amparo."],
["La detención preventiva no puede durar más de:",["72 horas","24 horas","48 horas","96 horas"],"Art. 17.2. Después hay que poner al detenido en libertad o a disposición judicial."],
["Una reunión en un lugar de tránsito público exige:",["Comunicación previa a la autoridad","Autorización previa de la autoridad","Autorización del Ayuntamiento","Autorización judicial"],"Art. 21.2. La reunión nunca necesita autorización previa."],
["¿Quién puede recabar la tutela del artículo 14 y de la sección 1.ª mediante un procedimiento preferente y sumario?",["Cualquier ciudadano, ante los tribunales ordinarios","Solo el Defensor del Pueblo, ante el Constitucional","Solo el Ministerio Fiscal, ante el Tribunal Supremo","Solo cincuenta Diputados, ante el Constitucional"],"Art. 53.2. Después cabe, en su caso, el recurso de amparo ante el Tribunal Constitucional."],
["¿Qué derecho está protegido por el recurso de amparo?",["La libertad sindical","La propiedad privada","La protección de la salud","La libertad de empresa"],"La libertad sindical (28.1) está en la sección 1.ª. Propiedad y empresa están en la 2.ª; la salud es principio rector."],
["El desarrollo de los derechos fundamentales de los artículos 15 a 29 se hace por:",["Ley orgánica","Ley ordinaria","Decreto legislativo","Real Decreto"],"Art. 81.1."],
["El sufragio pasivo es el derecho a:",["Ser elegido","Votar","Abstenerse","Convocar elecciones"],"Activo = votar. Pasivo = ser elegido."],
["Los extranjeros pueden votar y ser elegidos en España, según el artículo 13.2, en las elecciones:",["Municipales, con criterio de reciprocidad","Autonómicas, con criterio de reciprocidad","Generales, si residen legalmente","Al Senado, si lo prevé un tratado"],"Se establece por tratado o por ley."],
["¿Quién declara el estado de alarma?",["El Gobierno, mediante decreto","El Congreso, por mayoría absoluta","El Rey, a propuesta del Congreso","El Senado, por mayoría simple"],"Plazo máximo de 15 días, dando cuenta al Congreso."],
["El estado de sitio lo declara:",["El Congreso, por mayoría absoluta","El Congreso, por mayoría de tres quintos","El Gobierno, con autorización del Senado","Las Cortes, en sesión conjunta"],"A propuesta exclusiva del Gobierno (art. 116.4)."],
["¿Cuánto puede durar inicialmente el estado de excepción?",["Treinta días","Quince días","Sesenta días","Noventa días"],"Prorrogable por otro plazo igual. El de alarma: quince días."],
["¿Qué derecho NO puede suspenderse al declararse el estado de excepción?",["Los derechos del detenido del artículo 17.3","La libertad de circulación del artículo 19","El derecho de reunión del artículo 21","El derecho de huelga del artículo 28.2"],"Art. 55.1: el 17.3 queda excluido en el estado de excepción."],
["¿Qué materia exige el procedimiento agravado del artículo 168?",["El Título II, de la Corona","El artículo 49, de la discapacidad","El Título VIII, territorial","El artículo 135, de estabilidad"],"También la revisión total, el título preliminar y los arts. 15 a 29."],
["La reforma ordinaria del artículo 167 requiere en cada Cámara una mayoría de:",["Tres quintos","Dos tercios","Mayoría absoluta","Cuatro quintos"],"Los dos tercios son del procedimiento agravado."],
["En la reforma ordinaria hay referéndum:",["Si lo pide una décima parte de una Cámara en 15 días","Siempre, tras la aprobación definitiva por las Cortes","Si lo pide una quinta parte de una Cámara en 30 días","Si lo solicitan al menos 500.000 electores en 15 días"],"En el procedimiento agravado, el referéndum es siempre obligatorio."],
["¿Cuál ha sido la última reforma de la Constitución?",["La del artículo 69.3, en 2026","La del artículo 49, en 2024","La del artículo 135, en 2011","La del artículo 13.2, en 1992"],"BOE de 20 de mayo de 2026. Formentera pasa a elegir un senador propio."],
["¿Cuántas veces se ha usado el procedimiento agravado del artículo 168?",["Ninguna","Una","Dos","Cuatro"],"Las cuatro reformas se tramitaron por el art. 167."],
["No puede iniciarse la reforma constitucional:",["En tiempo de guerra","En período electoral","Con el Gobierno en funciones","Fuera del período de sesiones"],"Tampoco durante los estados de alarma, excepción o sitio (art. 169)."],
["Los principios rectores de los artículos 39 a 52:",["Informan la legislación, la práctica judicial y a los poderes públicos","Pueden alegarse siempre directamente ante cualquier juez o tribunal","Se protegen mediante recurso de amparo ante el Constitucional","Solo pueden desarrollarse mediante ley orgánica de las Cortes"],"Art. 53.3. Solo se alegan ante los tribunales según las leyes que los desarrollen."],
["La Administración civil, según el artículo 25.3, no puede imponer sanciones que:",["Impliquen privación de libertad","Superen los 600.000 euros","Afecten a la propiedad","Se impongan a menores de edad"],"Ni directa ni subsidiariamente."],
["El Título I de la Constitución se titula:",["De los derechos y deberes fundamentales","De los principios rectores del Estado","De las libertades públicas y garantías","De los españoles y los extranjeros"],"Arts. 10 a 55."],
["¿Quiénes son iguales ante la ley, según la letra del artículo 14?",["Los españoles","Todos los ciudadanos","Todas las personas","Los españoles y los residentes"],"Pregunta literal del examen de 2022."]
]);
NC(1,[
["Valores superiores (art. 1.1)","Libertad, justicia, igualdad y pluralismo político.",{t:"kv",rows:[["1","Libertad"],["2","Justicia"],["3","Igualdad"],["4","Pluralismo político"]]}],
["Reforma ordinaria y agravada","167: 3/5 y referéndum si lo pide 1/10. 168: 2/3, disolución, 2/3 y referéndum siempre.",{t:"kv",rows:[["167","3/5 · referéndum si lo pide 1/10"],["168","2/3 · disolución · 2/3 · referéndum"]]}],
["¿Qué partes van por el art. 168?","Revisión total, título preliminar, arts. 15 a 29 y título II (Corona).",{t:"kv",rows:[["Preliminar","arts. 1-9"],["Sección 1.ª","arts. 15-29"],["Corona","arts. 56-65"],["Todo","revisión total"]]}],
["Las cuatro reformas","13.2 (1992), 135 (2011), 49 (2024) y 69.3 (2026).",{t:"kv",rows:[["1992","13.2 · voto municipal"],["2011","135 · estabilidad"],["2024","49 · discapacidad"],["2026","69.3 · Formentera"]]}],
["Alarma, excepción y sitio","Alarma: Gobierno, 15 días. Excepción: Gobierno con autorización del Congreso, 30 días. Sitio: Congreso, mayoría absoluta.",{t:"kv",rows:[["Alarma","Gobierno · 15 días"],["Excepción","Gobierno + Congreso · 30 días"],["Sitio","Congreso · mayoría absoluta"]]}],
["¿Qué derechos tienen amparo?","El 14, los arts. 15 a 29 y la objeción de conciencia (30.2).",{t:"kv",rows:[["14","Igualdad"],["15-29","Sección 1.ª"],["30.2","Objeción de conciencia"]]}]
]);
NM(1,[
["Artículo y contenido",[["Art. 1.1","Valores superiores"],["Art. 9.3","Seguridad jurídica"],["Art. 10.1","Dignidad de la persona"],["Art. 14","Igualdad ante la ley"],["Art. 23","Participación política"],["Art. 45","Medio ambiente"]]],
["Fechas de la Constitución",[["31 de octubre de 1978","Aprobación en las Cortes"],["6 de diciembre de 1978","Referéndum"],["27 de diciembre de 1978","Sanción real"],["29 de diciembre de 1978","Publicación en el BOE"]]],
["Título y materia",[["Título II","La Corona"],["Título III","Cortes Generales"],["Título IV","Gobierno y Administración"],["Título VI","Poder Judicial"],["Título VIII","Organización territorial"],["Título X","Reforma"]]]
]);

R[102]=`## 1. La Corona (arts. 56-65)
- El Rey es el **Jefe del Estado**, símbolo de su unidad y permanencia. Arbitra y modera. Es **inviolable** y no está sujeto a responsabilidad.
- Sus actos necesitan **refrendo** del Presidente del Gobierno, de los Ministros o, en tres casos, del **Presidente del Congreso**: proponer y nombrar Presidente del Gobierno y la disolución del art. 99. Responde **quien refrenda**.
- **Abdicaciones, renuncias y dudas** en la sucesión: por **ley orgánica** (art. 57.5).
- La Regencia la ejerce, si no hay a quien corresponda, quien nombren las Cortes: **una, tres o cinco** personas.
- Funciones: sanciona y promulga las leyes, convoca y disuelve las Cortes, convoca elecciones y referéndum, nombra al Presidente del Gobierno, ejerce el derecho de gracia (**sin indultos generales**) y el mando supremo de las Fuerzas Armadas.

## 2. Cortes Generales: composición
| | Congreso | Senado |
|---|---|---|
| Miembros | De **300 a 400** (hoy 350) | 4 por provincia, más islas, Ceuta y Melilla y designados por las CCAA |
| Circunscripción | Provincia | Provincia, isla, Ceuta y Melilla |
| Reparto | Proporcional | Mayoritario |
| Mandato | **4 años** | **4 años** |
- Ceuta y Melilla: **un** diputado cada una y **dos** senadores cada una.
- Islas: **tres** senadores en Gran Canaria, Mallorca y Tenerife; **uno** en Ibiza, **Formentera**, Menorca, Fuerteventura, La Gomera, El Hierro, Lanzarote y La Palma.
- Cada comunidad autónoma designa **un** senador y otro más por **cada millón** de habitantes.
- Elecciones entre **30 y 60 días** después de acabar el mandato. El Congreso se convoca en los **25 días** siguientes.
> Desde mayo de 2026, **Ibiza y Formentera van separadas**. Los apuntes antiguos dicen «Ibiza-Formentera».

## 3. Cortes Generales: funcionamiento
- Funciones: potestad **legislativa**, aprobar los **Presupuestos** y **controlar** al Gobierno (art. 66).
- Dos períodos de sesiones: de **septiembre a diciembre** y de **febrero a junio**.
- Diputación Permanente: mínimo **21** miembros.
- Prerrogativas: inviolabilidad por sus opiniones, inmunidad (solo detención en **flagrante delito**) y aforamiento ante el **Tribunal Supremo**.
- Para adoptar acuerdos hace falta la **mayoría** de los miembros presentes. El voto es **personal e indelegable**.

## 4. Función legislativa
- Iniciativa: Gobierno (**proyectos**), Congreso y Senado (**proposiciones**), asambleas autonómicas e iniciativa popular con **500.000 firmas**.
- La iniciativa popular **no** cabe en materias de ley orgánica, tributarias, internacionales ni sobre la prerrogativa de gracia.
- **Ley orgánica** (art. 81): derechos fundamentales y libertades públicas, Estatutos de Autonomía, régimen electoral general y las demás previstas. **Mayoría absoluta del Congreso** en votación final sobre el conjunto.
- El Senado tiene **2 meses** para vetar o enmendar (**20 días naturales** si es urgente). El veto exige mayoría absoluta.
- El Rey **sanciona** en **15 días**.
| | Decreto legislativo (art. 82-85) | Decreto-ley (art. 86) |
|---|---|---|
| Base | **Delegación** previa de las Cortes | **Extraordinaria y urgente necesidad** |
| Cómo | **Ley de bases** → texto articulado · **Ley ordinaria** → texto refundido | Lo dicta el Gobierno directamente |
| Control | Los límites de la delegación | El **Congreso** lo convalida o deroga en **30 días** |
| No puede | Materias de ley orgánica | Instituciones básicas del Estado, derechos del Título I, régimen de las CCAA ni derecho electoral general |

## 5. El Gobierno
- Dirige la política interior y exterior, la Administración civil y militar y la defensa. Ejerce la función **ejecutiva** y la potestad **reglamentaria** (art. 97).
- **Investidura** (art. 99): **mayoría absoluta** del Congreso; si no, **48 horas** después, **mayoría simple**. Si en **2 meses** no hay Presidente, se disuelven las dos Cámaras.
- Los Ministros los nombra y separa el Rey **a propuesta del Presidente**.
| | Cuestión de confianza (112) | Moción de censura (113) |
|---|---|---|
| Quién | El **Presidente**, tras deliberar el Consejo de Ministros | Al menos **1/10** de los Diputados, con **candidato** |
| Mayoría | **Simple** | **Absoluta** |
| Plazo | — | No se vota hasta pasados **5 días**; alternativas en los **2** primeros |
- El Presidente puede proponer la disolución, pero **no** con una moción de censura en trámite ni antes de **un año** desde la anterior.

## 6. El Poder Judicial
- La justicia **emana del pueblo** y se administra en nombre del Rey por jueces **independientes, inamovibles, responsables** y sometidos solo a la ley.
- **Consejo General del Poder Judicial**: órgano de gobierno. Lo forman el Presidente del Tribunal Supremo, que lo preside, y **20 miembros** nombrados por el Rey por **5 años**: 12 jueces y magistrados, 4 a propuesta del Congreso y 4 del Senado (estos ocho, por **3/5**).
- El **Tribunal Supremo** es superior en todos los órdenes, salvo en **garantías constitucionales**.
- El **Fiscal General del Estado** lo nombra el Rey a propuesta del **Gobierno**, oído el CGPJ.

## 7. El Tribunal Constitucional
- **12 magistrados** nombrados por el Rey: **4** del Congreso y **4** del Senado (por **3/5**), **2** del Gobierno y **2** del CGPJ.
- Mandato de **9 años**, con renovación por **tercios cada 3**. Juristas con más de **15 años** de ejercicio. El Presidente lo es por **3 años**.
- Conoce de: recurso y cuestión de **inconstitucionalidad**, **amparo** y conflictos de competencia.
- Pueden interponer el recurso de inconstitucionalidad: Presidente del Gobierno, Defensor del Pueblo, **50 Diputados**, **50 Senadores** y los ejecutivos y asambleas autonómicos.

## 8. Tribunal de Cuentas y Defensor del Pueblo
| | Tribunal de Cuentas (136) | Defensor del Pueblo (54) |
|---|---|---|
| Qué es | Supremo órgano **fiscalizador** de las cuentas del Estado y del sector público | Alto comisionado de las Cortes para defender el **Título I** |
| De quién depende | De las **Cortes** | De las **Cortes**, sin mandato imperativo |
| Elección | 12 consejeros: 6 Congreso y 6 Senado, por **3/5** | Por **3/5** de cada Cámara |
| Mandato | **9 años** | **5 años** |
> Para fiscalizar cuentas públicas, también las ambientales, la respuesta es el **Tribunal de Cuentas**. Cayó en 2025. En Andalucía existe además la Cámara de Cuentas.
`;
N_(2,[
["¿De cuántos Diputados se compone el Congreso, según la Constitución?",["Un mínimo de 300 y un máximo de 400","Un mínimo de 350 y un máximo de 400","350 en todo caso","Un mínimo de 250 y un máximo de 350"],"Los 350 actuales los fija la ley electoral, no la Constitución."],
["¿Cuántos senadores se eligen en cada provincia peninsular?",["Cuatro","Tres","Dos","Uno por cada millón de habitantes"],"El «uno por cada millón» se aplica a los designados por las CCAA."],
["Tras la reforma de 2026, ¿cuántos senadores elige Formentera?",["Uno, como circunscripción propia","Ninguno, porque vota con Ibiza","Uno, compartido con Ibiza","Tres, como las islas mayores"],"Nuevo art. 69.3."],
["Los senadores por Ceuta y Melilla son:",["Dos por cada ciudad","Uno por cada ciudad","Cuatro por cada ciudad","Tres por cada ciudad"],"Diputados: uno por cada ciudad."],
["¿Quién refrenda la propuesta de candidato a la Presidencia del Gobierno?",["El Presidente del Congreso","El Presidente del Senado","El Presidente del Gobierno en funciones","El Presidente del Tribunal Supremo"],"Arts. 64 y 99."],
["De los actos del Rey son responsables:",["Las personas que los refrenden","El propio Rey","El Presidente del Gobierno en todo caso","Las Cortes Generales"],"Art. 64.2. El Rey no está sujeto a responsabilidad."],
["El Rey NO puede:",["Autorizar indultos generales","Ejercer el derecho de gracia","Sancionar las leyes","Convocar elecciones"],"Art. 62.i)."],
["El voto de Senadores y Diputados es:",["Personal e indelegable","Personal y delegable en su grupo","Imperativo según su circunscripción","Secreto en todo caso"],"Art. 79.3."],
["¿Cuántas firmas exige la iniciativa legislativa popular estatal?",["500.000","250.000","100.000","1.000.000"],"Art. 87.3."],
["Las leyes orgánicas se aprueban por:",["Mayoría absoluta del Congreso en una votación final","Mayoría absoluta de las dos Cámaras en sesión conjunta","Mayoría de tres quintos del Congreso y del Senado","Mayoría simple del Congreso y absoluta del Senado"],"Art. 81.2, sobre el conjunto del proyecto."],
["Para aprobar un texto refundido, las Cortes delegan mediante:",["Ley ordinaria","Ley de bases","Ley orgánica","Decreto-ley"],"La ley de bases es para textos articulados."],
["Un decreto-ley debe ser convalidado o derogado en el plazo de:",["30 días, por el Congreso","30 días, por las dos Cámaras","15 días, por el Congreso","2 meses, por el Senado"],"Art. 86.2: treinta días siguientes a su promulgación."],
["Un decreto-ley NO puede afectar a:",["El derecho electoral general","La ordenación del turismo","El régimen de los contratos","La organización de un Ministerio"],"Tampoco a las instituciones básicas, al Título I ni al régimen de las CCAA."],
["¿De cuánto tiempo dispone el Senado para vetar o enmendar un proyecto ordinario?",["Dos meses","Un mes","Tres meses","Veinte días naturales"],"Veinte días naturales si se declara urgente (art. 90)."],
["El Rey sanciona las leyes aprobadas por las Cortes en el plazo de:",["Quince días","Diez días","Veinte días","Un mes"],"Art. 91."],
["En la primera votación de investidura, el candidato necesita:",["Mayoría absoluta del Congreso","Mayoría simple del Congreso","Tres quintos del Congreso","Mayoría absoluta de ambas Cámaras"],"48 horas después basta la mayoría simple."],
["Si pasan dos meses desde la primera votación sin investidura:",["Se disuelven ambas Cámaras y hay elecciones","Se disuelve solo el Congreso de los Diputados","El Senado propone un nuevo candidato","Continúa el Presidente en funciones un año"],"Art. 99.5, con refrendo del Presidente del Congreso."],
["La moción de censura al Gobierno debe proponerla, al menos:",["La décima parte de los Diputados","La cuarta parte de los Diputados","La quinta parte de los Diputados","Cincuenta Diputados"],"En Andalucía es la cuarta parte: no las confundas."],
["La cuestión de confianza se entiende otorgada con:",["Mayoría simple de los Diputados","Mayoría absoluta de los Diputados","Tres quintos de los Diputados","Mayoría simple de ambas Cámaras"],"Art. 112. La censura, en cambio, exige mayoría absoluta."],
["El Consejo General del Poder Judicial lo forman su Presidente y:",["20 miembros, por cinco años","12 miembros, por nueve años","20 miembros, por cuatro años","15 miembros, por cinco años"],"Art. 122.3. Lo preside el Presidente del Tribunal Supremo."],
["¿Cuántos magistrados tiene el Tribunal Constitucional?",["12","9","15","20"],"4 Congreso, 4 Senado, 2 Gobierno y 2 CGPJ."],
["El mandato de los magistrados del Tribunal Constitucional es de:",["Nueve años, con renovación por tercios cada tres","Nueve años, con renovación completa al terminar","Seis años, con renovación por mitades cada tres","Cinco años, con posibilidad de reelección inmediata"],"Art. 159.3."],
["¿Quién puede interponer recurso de inconstitucionalidad?",["Cincuenta Senadores","Cualquier ciudadano","El Consejo General del Poder Judicial","El Tribunal de Cuentas"],"También 50 Diputados, el Presidente del Gobierno, el Defensor del Pueblo y los órganos autonómicos."],
["El Tribunal de Cuentas depende directamente de:",["Las Cortes Generales","El Ministerio de Hacienda","El Gobierno de la Nación","El Tribunal Supremo"],"Art. 136."],
["El mandato del Defensor del Pueblo estatal es de:",["Cinco años","Cuatro años","Seis años","Nueve años"],"LO 3/1981. Se elige por tres quintos."],
["El Fiscal General del Estado es nombrado por el Rey a propuesta de:",["El Gobierno, oído el CGPJ","El CGPJ, oído el Gobierno","El Congreso, por tres quintos","El Tribunal Supremo"],"Art. 124.4."],
["Las Cortes se reúnen en sesiones ordinarias:",["De septiembre a diciembre y de febrero a junio","De octubre a diciembre y de enero a junio","De septiembre a enero y de marzo a julio","De enero a junio y de septiembre a noviembre"],"Art. 73.1."],
["La Diputación Permanente de cada Cámara tiene un mínimo de:",["21 miembros","15 miembros","25 miembros","50 miembros"],"Art. 78.1."]
]);
NC(2,[
["Magistrados del Constitucional","12: cuatro del Congreso, cuatro del Senado, dos del Gobierno y dos del CGPJ.",{t:"kv",rows:[["Congreso","4 (3/5)"],["Senado","4 (3/5)"],["Gobierno","2"],["CGPJ","2"]]}],
["Mandatos","TC y Tribunal de Cuentas, 9 años. CGPJ y Defensor del Pueblo, 5. Cortes, 4.",{t:"kv",rows:[["TC","9 años"],["Tribunal de Cuentas","9 años"],["CGPJ","5 años"],["Defensor del Pueblo","5 años"],["Cortes","4 años"]]}],
["Confianza y censura (Estado)","Confianza: la plantea el Presidente, mayoría simple. Censura: 1/10 de Diputados, mayoría absoluta y candidato.",{t:"kv",rows:[["Confianza","Presidente · simple"],["Censura","1/10 · absoluta · candidato"]]}],
["Texto articulado y texto refundido","Articulado: ley de bases. Refundido: ley ordinaria.",{t:"kv",rows:[["Articulado","Ley de bases"],["Refundido","Ley ordinaria"]]}],
["Investidura","Mayoría absoluta; a las 48 horas, simple; a los 2 meses, disolución.",{t:"kv",rows:[["1.ª votación","Absoluta"],["48 horas","Simple"],["2 meses","Disolución"]]}]
]);
NM(2,[
["Órgano y mandato",[["Congreso de los Diputados","4 años"],["Defensor del Pueblo","5 años, comisionado de las Cortes"],["Tribunal Constitucional","9 años, por tercios"],["Presidente del Constitucional","3 años"]]],
["Quién propone",[["Diez por ciento de Diputados","Moción de censura"],["500.000 firmas","Iniciativa popular"],["50 Senadores","Recurso de inconstitucionalidad"],["Presidente del Gobierno","Cuestión de confianza"],["El Gobierno","Fiscal General del Estado"]]],
["Plazos de la función legislativa",[["2 meses","Veto del Senado"],["20 días naturales","Veto del Senado, urgente"],["15 días","Sanción real"],["30 días","Convalidar un decreto-ley"]]]
]);

R[104]=`## 1. Visión general
- Norma básica: **Estatuto de Autonomía** (Ley Orgánica **2/2007**, de 19 de marzo), Título IV.
- La **Junta de Andalucía** la forman el **Parlamento**, la **Presidencia** y el **Consejo de Gobierno**. También son parte de la organización de la Junta el Defensor del Pueblo Andaluz, el Consejo Consultivo, la Cámara de Cuentas, el Consejo Audiovisual y el Consejo Económico y Social.
- El Presidente y el Consejo de Gobierno se regulan además en la **Ley 6/2006**.

## 2. El Parlamento: composición y elección
- Mínimo de **109** Diputados y Diputadas, elegidos por sufragio universal, igual, libre, directo y secreto por **4 años**. Sin mandato imperativo.
- Circunscripción: la **provincia**. Ninguna puede tener **más del doble** de Diputados que otra. Reparto **proporcional**.
- Elecciones entre **30 y 60 días** tras acabar el mandato. Sesión constitutiva dentro de los **25 días** siguientes.
- Son inviolables. En Andalucía solo se les detiene en **flagrante delito** y los juzga el **TSJA**; fuera, el **Tribunal Supremo**.
> El Estatuto dice «un **mínimo** de 109». Cayó así en 2025.

## 3. El Parlamento: funcionamiento y funciones
- Órganos: Presidencia, **Mesa** y **Diputación Permanente**. Trabaja en **Pleno y Comisiones**.
- Dos períodos ordinarios al año, con un mínimo total de **8 meses**: empiezan en **septiembre** y en **febrero**.
- Sesión extraordinaria: a petición de la Diputación Permanente, de **1/4** de los Diputados, de los grupos que fije el Reglamento, del Presidente de la Junta o del Consejo de Gobierno.
- El **Reglamento** del Parlamento y la **ley electoral** exigen **mayoría absoluta**.
- Funciones: legislar, controlar al Consejo de Gobierno, aprobar el Presupuesto y elegir al Presidente de la Junta.
- **Decretos-leyes** del Consejo de Gobierno: el Parlamento los convalida en **30 días**. No pueden aprobar los **presupuestos** ni afectar a los derechos del Estatuto, al régimen electoral ni a las instituciones de la Junta.
- **Decretos legislativos**: ley de **bases** para articular, ley **ordinaria** para refundir. Quedan fuera las leyes de reforma del Estatuto, las de presupuestos y las de mayoría cualificada.

## 4. El Presidente o Presidenta de la Junta
- Funciones (art. **117**): dirige y coordina el Consejo de Gobierno, coordina la Administración, **designa y separa** a los Consejeros y ostenta la **suprema representación** de la Comunidad y la **ordinaria del Estado** en Andalucía.
- **Elección** (art. 118): entre los Diputados, por el Parlamento. **Mayoría absoluta**; a las **48 horas**, **simple**. Si pasan **2 meses** sin elegir, el Parlamento se disuelve automáticamente. Lo **nombra el Rey**.
- Responsabilidad penal y civil: ante el **Tribunal Supremo**.
- **Vicepresidencias**: las crea el Presidente, una o varias, con orden de prelación. Pueden llevar además una Consejería. Si cesa su titular, el órgano **se suprime**.
> **Interponer recursos de inconstitucionalidad no es función de la Presidencia**, sino del **Consejo de Gobierno** (art. 119.4). Cayó en 2022.

## 5. El Consejo de Gobierno
- Lo integran el Presidente, los Vicepresidentes en su caso y los Consejeros. Cada sexo, al menos el **40 %**.
- Ejerce la dirección política, dirige la Administración y tiene la potestad **reglamentaria**.
- **Cesa** tras las elecciones, por perder la confianza, por la censura, o por dimisión, incapacidad, condena o fallecimiento del Presidente. Sigue **en funciones**.
- Responde ante el Parlamento de forma **solidaria**.
- Consejeros: responsabilidad penal ante el **TSJA** por delitos en Andalucía; fuera, ante el Tribunal Supremo.

## 6. Confianza, censura y disolución
| | Quién | Mayoría |
|---|---|---|
| **Confianza** (125) | Presidente, tras deliberar el Consejo | **Simple** |
| **Censura** (126) | **1/4** de los parlamentarios, con candidato | **Absoluta** |
| **Disolución** (127) | **Decreto del Presidente** | — |
- Si se pierde la confianza, el Presidente dimite y hay pleno en un máximo de **15 días**.
- La censura no se vota hasta pasados **5 días**.
- No se puede disolver con una censura en trámite ni antes de **1 año** de la disolución anterior.

## 7. Tribunal Superior de Justicia de Andalucía
- Órgano en que **culmina** la organización judicial en Andalucía, sin perjuicio del Tribunal Supremo. Órdenes **civil, penal, contencioso-administrativo y social**.
- Su Presidente representa al Poder Judicial en Andalucía. Lo **nombra el Rey, a propuesta del CGPJ**, con participación del **Consejo de Justicia de Andalucía** (art. 143).
- El nombramiento se publica en el **BOJA** por orden del Presidente de la Junta.

## 8. Defensor, Cámara de Cuentas y otros órganos
| Órgano | Qué hace | Elección y mandato |
|---|---|---|
| **Defensor del Pueblo Andaluz** | Comisionado del Parlamento; defiende los derechos del Título I de la CE y del Estatuto | Parlamento, por **3/5** (mayoría **cualificada**, según el Estatuto) · **5 años** |
| **Cámara de Cuentas** | Control **externo** de las cuentas de la Junta, los entes locales y el sector público | **7** consejeros, por **3/5** · **6 años** |
| **Consejo Consultivo** | Superior órgano **consultivo** del Consejo de Gobierno y la Administración | Según su ley |
| **Consejo Audiovisual** | Derechos y valores en los medios | Según su ley |
- La Cámara de Cuentas **depende orgánicamente del Parlamento**. Sus consejeros se renuevan cada **tres años** por partes.

## 9. Oficina Andaluza contra el Fraude y la Corrupción
- **Ley 2/2021**, de 18 de junio. Entidad de derecho público con personalidad propia, **adscrita al Parlamento**.
- Actúa con **plena autonomía e independencia funcional** (art. 6).
- Fin: prevenir y erradicar el fraude, la corrupción y los conflictos de intereses, y **proteger al denunciante**.
- La Dirección la elige el Pleno por **3/5**; si no se alcanza, en segunda votación, con al menos **15 días** de diferencia, por **mayoría absoluta**. Exige más de **10 años** de experiencia.
- Las recomendaciones que haga se contestan en **30 días**.
- Prescripción de las infracciones: **5 años** las muy graves, **3** las graves y **1** las leves.
`;
N_(4,[
["¿Cuál es la circunscripción electoral en las elecciones al Parlamento de Andalucía?",["La provincia","La Comunidad Autónoma","El partido judicial","La comarca"],"Art. 104.1 del Estatuto."],
["Según el Estatuto, ninguna provincia tendrá:",["Más del doble de Diputados que otra","Más de veinte Diputados","Menos de doce Diputados","Más de la mitad de Diputados que otra"],"Art. 104.1."],
["Las elecciones al Parlamento de Andalucía se celebran tras expirar el mandato entre:",["30 y 60 días","25 y 45 días","40 y 60 días","15 y 30 días"],"Art. 104.3."],
["La sesión constitutiva del Parlamento se celebra tras las elecciones dentro de los:",["25 días siguientes","15 días siguientes","30 días siguientes","60 días siguientes"],"Art. 104.3."],
["El Reglamento del Parlamento de Andalucía se aprueba por:",["Mayoría absoluta de los Diputados","Mayoría simple de los Diputados","Tres quintos de los Diputados","Dos tercios de los Diputados"],"Art. 102.2. También la ley electoral."],
["Los períodos ordinarios de sesiones del Parlamento andaluz suman al año un mínimo de:",["Ocho meses","Nueve meses","Seis meses","Diez meses"],"Empiezan en septiembre y en febrero."],
["Un Diputado andaluz que comete un delito en Andalucía es juzgado por:",["El Tribunal Superior de Justicia de Andalucía","La Audiencia Provincial correspondiente","El Tribunal Supremo","El Tribunal Constitucional"],"Fuera de Andalucía, la Sala de lo Penal del Tribunal Supremo (art. 101.3)."],
["Los decretos-leyes del Consejo de Gobierno deben convalidarse por el Parlamento en:",["30 días","15 días","20 días","2 meses"],"Plazo improrrogable, desde su promulgación (art. 110)."],
["¿Qué NO puede aprobarse por decreto-ley autonómico?",["El presupuesto de Andalucía","Una medida económica urgente","Una ayuda extraordinaria","Una medida en materia de agricultura"],"Art. 110.1."],
["¿Quién nombra al Presidente de la Junta de Andalucía tras su elección?",["El Rey","El Presidente del Parlamento","El Presidente del Gobierno","El Presidente del TSJA"],"Lo elige el Parlamento; lo nombra el Rey (art. 118.4)."],
["Para ser elegido Presidente de la Junta en primera votación se exige:",["Mayoría absoluta","Mayoría simple","Mayoría de tres quintos","Mayoría de dos tercios"],"A las 48 horas, mayoría simple."],
["Si pasan dos meses desde la primera votación sin elegir Presidente de la Junta:",["El Parlamento queda disuelto automáticamente","Gobierna el candidato del grupo mayoritario","Propone candidato el Consejo de Gobierno","El Rey designa a un Presidente interino"],"Art. 118.3."],
["¿Quién ostenta la representación ordinaria del Estado en Andalucía?",["El Presidente de la Junta","El Delegado del Gobierno","El Presidente del Parlamento","El Presidente del TSJA"],"Art. 117.1. Y además la suprema representación de la Comunidad Autónoma."],
["La interposición de recursos de inconstitucionalidad corresponde en la Junta a:",["El Consejo de Gobierno","El Presidente de la Junta","El Consejo Consultivo","El Defensor del Pueblo Andaluz"],"Art. 119.4 del Estatuto."],
["La responsabilidad penal del Presidente de la Junta se exige ante:",["La Sala de lo Penal del Tribunal Supremo","El Tribunal Superior de Justicia de Andalucía","La Audiencia Provincial de Sevilla","La Audiencia Nacional"],"Art. 118.5."],
["La moción de censura en el Parlamento de Andalucía la propone, al menos:",["Una cuarta parte de los parlamentarios","Una décima parte de los parlamentarios","Una quinta parte de los parlamentarios","Un tercio de los parlamentarios"],"En el Congreso basta la décima parte."],
["La moción de censura no puede votarse hasta que pasen desde su presentación:",["Cinco días","Dos días","Diez días","Quince días"],"Art. 126.1."],
["La cuestión de confianza ante el Parlamento andaluz se otorga por:",["Mayoría simple","Mayoría absoluta","Mayoría de tres quintos","Mayoría de dos tercios"],"Art. 125.1."],
["El Presidente de la Junta NO puede disolver el Parlamento:",["Si hay una moción de censura en trámite","Si no lo autoriza antes el Parlamento","Sin informe del Consejo Consultivo","Durante el último año de legislatura"],"Tampoco antes de un año desde la anterior disolución (art. 127)."],
["El Consejo de Gobierno responde políticamente ante el Parlamento de forma:",["Solidaria","Mancomunada","Subsidiaria","Individual exclusivamente"],"Sin perjuicio de la responsabilidad directa de cada Consejero (art. 124)."],
["Las Vicepresidencias de la Junta de Andalucía las crea:",["El Presidente de la Junta","El Parlamento, por ley","El Consejo Consultivo","El Rey, por Real Decreto"],"Art. 19 de la Ley 6/2006. Si cesa el titular, se suprime el órgano."],
["¿Cuántos consejeros tiene la Cámara de Cuentas de Andalucía?",["Siete","Cinco","Nueve","Doce"],"Por seis años y mayoría de tres quintos."],
["La Cámara de Cuentas depende orgánicamente de:",["El Parlamento de Andalucía","La Consejería de Hacienda","El Tribunal de Cuentas","El Consejo de Gobierno"],"Art. 130.2 del Estatuto."],
["El mandato del Defensor del Pueblo Andaluz es de:",["Cinco años","Cuatro años","Seis años","Tres años"],"Ley 9/1983. Lo eligen tres quintos del Parlamento."],
["¿Cuál es el superior órgano consultivo del Consejo de Gobierno?",["El Consejo Consultivo de Andalucía","El Consejo Económico y Social","El Consejo Andaluz de Concertación Local","El Consejo de Justicia de Andalucía"],"Art. 129 del Estatuto."],
["La Oficina Andaluza contra el Fraude y la Corrupción está adscrita a:",["El Parlamento de Andalucía","La Consejería de Justicia","La Cámara de Cuentas","La Presidencia de la Junta"],"Art. 6.1 de la Ley 2/2021."],
["La Dirección de la Oficina contra el Fraude se elige en primera votación por:",["Tres quintos del Parlamento","Dos tercios del Parlamento","Mayoría absoluta del Parlamento","Acuerdo del Consejo de Gobierno"],"En segunda votación, mayoría absoluta (art. 25)."],
["¿Quién representa al Poder Judicial en Andalucía?",["El Presidente del TSJA","El Fiscal Superior de Andalucía","El Consejero de Justicia","El Presidente del Parlamento"],"Art. 143.1 del Estatuto."]
]);
NC(4,[
["Censura: Congreso y Parlamento andaluz","Congreso: 1/10. Andalucía: 1/4. En los dos, mayoría absoluta, candidato y 5 días.",{t:"kv",rows:[["Congreso","1/10 de Diputados"],["Andalucía","1/4 de parlamentarios"],["Los dos","absoluta · candidato · 5 días"]]}],
["¿Quién juzga a quién?","Presidente: Tribunal Supremo. Consejeros y Diputados por delitos en Andalucía: TSJA.",{t:"kv",rows:[["Presidente","Tribunal Supremo"],["Consejeros","TSJA (delitos en Andalucía)"],["Diputados","TSJA (delitos en Andalucía)"]]}],
["Mandatos en Andalucía","Parlamento, 4 años. Defensor, 5. Cámara de Cuentas, 6.",{t:"kv",rows:[["Parlamento","4 años"],["Defensor","5 años"],["Cámara de Cuentas","6 años"]]}],
["¿Presidente o Consejo de Gobierno?","El Presidente nombra consejeros y disuelve el Parlamento. El Consejo interpone recursos de inconstitucionalidad y aprueba reglamentos.",{t:"kv",rows:[["Presidente","Nombra consejeros · disuelve"],["Consejo","Recursos ante el TC · reglamentos"]]}],
["Presidente del TSJA","Lo nombra el Rey, a propuesta del CGPJ, con participación del Consejo de Justicia de Andalucía.",{t:"kv",rows:[["Nombra","El Rey"],["Propone","CGPJ"],["Participa","Consejo de Justicia"]]}]
]);
NM(4,[
["Artículo del Estatuto",[["Art. 101","Composición del Parlamento"],["Art. 117","Funciones del Presidente"],["Art. 119","Consejo de Gobierno"],["Art. 126","Moción de censura"],["Art. 128","Defensor del Pueblo Andaluz"],["Art. 130","Cámara de Cuentas"]]],
["Órgano y función",[["Cámara de Cuentas","Control externo"],["Consejo Consultivo","Asesoramiento jurídico superior"],["Defensor del Pueblo Andaluz","Defensa de derechos"],["Oficina contra el Fraude","Proteger al denunciante"],["Consejo Audiovisual","Vigilar los medios"]]],
["Cifras del Parlamento andaluz",[["109","Mínimo de Diputados"],["1/4","Moción de censura"],["8 meses","Sesiones ordinarias al año"],["25 días","Sesión constitutiva"],["48 horas","Segunda votación de investidura"]]]
]);

R[107]=`## 1. Órganos administrativos (Ley 40/2015)
- Son órganos las unidades con funciones que tienen **efectos jurídicos frente a terceros** o cuya actuación es **preceptiva** (art. 5).
- Clases: **unipersonales y colegiados**; **centrales y territoriales**; **activos, consultivos y de control**; **superiores y directivos**.
- Para crear un órgano hay que fijar su integración y dependencia, sus funciones y los **créditos** necesarios. No se pueden **duplicar** otros existentes.
- **Órganos colegiados**: hacen falta Presidente y Secretario, o quienes los suplan, y la **mitad al menos** de los miembros. Los acuerdos van por **mayoría de votos** y de cada sesión se levanta **acta**.

## 2. La competencia y sus técnicas
- La competencia es **irrenunciable** (art. 8). Criterios: **materia, territorio y jerarquía**.
| Técnica | Qué pasa | Clave |
|---|---|---|
| **Delegación** (9) | Pasa el **ejercicio**, no la titularidad | Se publica; el acto se considera dictado por el **delegante**; revocable |
| **Avocación** (10) | El superior **atrae** un asunto concreto | Acuerdo **motivado**; no cabe recurso contra él, pero sí contra la resolución |
| **Encomienda de gestión** (11) | Actividades **materiales o técnicas** | No cede titularidad ni elementos sustantivos |
| **Delegación de firma** (12) | Solo la firma | No altera la competencia; **no** necesita publicarse |
| **Suplencia** (13) | Vacante, ausencia o enfermedad | No altera la competencia |
- **No se delegan**: relaciones con la Jefatura del Estado, Gobierno o Cortes; **disposiciones generales**; la resolución de **recursos** en el órgano que dictó el acto; lo que diga una ley. Tampoco se **subdelega**, salvo autorización por ley.
- **Abstención** (23) y **recusación** (24): interés personal, parentesco hasta el **4.º grado** de consanguinidad o **2.º** de afinidad, amistad íntima o enemistad manifiesta, haber sido perito o testigo, o relación de servicio en los **dos años** anteriores.

## 3. El acto administrativo: concepto, elementos y clases
- Declaración de voluntad, juicio, conocimiento o deseo de una Administración en el ejercicio de una **potestad administrativa** distinta de la reglamentaria.
- Elementos: **subjetivo** (órgano competente), **objetivo** (contenido posible, lícito y determinado), **causal y teleológico** (causa y fin público) y **formal**.
| Criterio | Clases |
|---|---|
| Lugar en el procedimiento | De **trámite** / **resolutorios** |
| Vía administrativa | **Causan estado** (la agotan) / no causan estado |
| Forma | Expresos / **presuntos** (silencio) |
| Efectos | Favorables / de gravamen |
| Destinatarios | Singulares / generales |
| Margen de decisión | Reglados / discrecionales |
| Impugnación | Firmes / no firmes |
> **Causar estado** = agotar la vía administrativa. **Firme** = ya no se puede recurrir. La primera cayó en 2022.

## 4. Forma y motivación (arts. 34-36)
- Los actos se producen **por escrito**, a través de medios **electrónicos**, salvo que su naturaleza exija otra forma.
- **Se motivan** (art. 35) los que: limitan derechos o intereses; resuelven **recursos** o revisión de oficio; se **separan** del criterio anterior o del dictamen de órganos consultivos; **suspenden** actos o adoptan medidas provisionales; aplican **urgencia** o amplían plazos; rechazan **pruebas**; son **discrecionales**; propuestas y resoluciones en procedimientos **sancionadores** y de responsabilidad patrimonial.

## 5. Notificación y publicación (arts. 40-46)
- Se cursa en **10 días** desde que se dicta el acto. Contenido: **texto íntegro**, si pone fin o no a la vía administrativa, **recursos**, órgano y plazo.
- Una notificación defectuosa vale desde que el interesado **actúa dándose por enterado** o **recurre**.
- **En papel**: si no hay nadie, se repite **una vez** dentro de los **3 días** siguientes, a hora distinta: una antes y otra después de las **15:00**, con al menos **3 horas** de diferencia. En el domicilio puede recogerla cualquier persona **mayor de 14 años** que se identifique.
- **Electrónica**: se practica al **acceder** al contenido. Se entiende **rechazada** a los **10 días naturales** sin acceder.
- Si se ignora el domicilio o no se ha podido practicar: anuncio en el **BOE** (art. 44).
- La **publicación** sustituye a la notificación cuando el acto va a una **pluralidad indeterminada** de personas o en procesos **selectivos o de concurrencia competitiva**.
- Están **obligados** a relacionarse por medios electrónicos: personas **jurídicas**, entidades sin personalidad, profesionales **colegiados**, representantes de los anteriores y **empleados públicos** en sus trámites como tales.

## 6. Obligación de resolver y silencio (arts. 21-25)
- La Administración debe **resolver y notificar siempre**.
- Plazo máximo: el que diga la norma, hasta **6 meses** salvo ley o Derecho de la UE. Si la norma no dice nada, **3 meses**.
| Procedimiento | Si no resuelve |
|---|---|
| A **solicitud** del interesado | **Estimado** (regla general) |
| Petición, **dominio o servicio público**, daño al **medio ambiente**, responsabilidad patrimonial, recursos y revisión | **Desestimado** |
| **Alzada** contra una desestimación por silencio | **Estimado** (doble silencio), salvo en las materias anteriores |
| **De oficio**, con posibles derechos para el interesado | **Desestimado** |
| **De oficio**, sancionador o de gravamen | **Caducidad** y archivo |
- Silencio **positivo**: es un acto; la resolución tardía solo puede **confirmarlo**. Silencio **negativo**: solo permite **recurrir**; la resolución tardía puede ser en cualquier sentido.
- El certificado del silencio se expide de oficio en **15 días**.
> Si la actividad puede **dañar el medio ambiente**, el silencio es **negativo**. Es la excepción que más te toca como agente.

## 7. Eficacia y ejecución (arts. 38-39 y 97-105)
- Los actos se **presumen válidos** y producen efectos **desde que se dictan**, salvo que digan otra cosa.
- La eficacia se **demora** si lo exige el contenido, si depende de la **notificación** o publicación o si falta aprobación superior.
- **Retroactividad** excepcional: actos que sustituyen a otros anulados, o favorables si los hechos ya existían y no se perjudica a terceros.
- Ejecución forzosa, previo **apercibimiento** (art. 100): **apremio** sobre el patrimonio, **ejecución subsidiaria**, **multa coercitiva** y **compulsión** sobre las personas. Se elige la **menos restrictiva**.

## 8. Validez: nulidad y anulabilidad (arts. 47-52)
| **Nulos de pleno derecho** (47) | **Anulables** (48) |
|---|---|
| Lesionan derechos susceptibles de **amparo** | Cualquier otra infracción del ordenamiento |
| Órgano **manifiestamente incompetente** por **materia o territorio** | Incompetencia por **jerarquía** |
| Contenido **imposible** | **Desviación de poder** |
| Infracción **penal** o consecuencia de ella | Defecto de forma, **solo** si impide el fin o causa **indefensión** |
| Prescinden **total y absolutamente** del procedimiento | Fuera de plazo, **solo** si lo impone la naturaleza del plazo |
| Dan derechos sin los requisitos **esenciales** | |
| Lo que diga una **ley** | |
- Las **disposiciones** (reglamentos) que vulneren normas superiores son siempre **nulas**.
- **Convalidación** (52): solo los **anulables**. **Conversión** (50): el acto nulo o anulable que sirve como otro distinto. **Conservación** (51): se mantienen los trámites que habrían sido iguales.
`;
N_(7,[
["¿Qué característica tiene la competencia administrativa, según el artículo 8 de la Ley 40/2015?",["Es irrenunciable","Es renunciable por acuerdo motivado","Es siempre delegable","Es transferible entre particulares"],"La ejerce el órgano que la tiene atribuida, salvo delegación o avocación."],
["Cuando un órgano superior atrae para sí un asunto concreto de un órgano dependiente, se produce una:",["Avocación","Delegación","Encomienda de gestión","Suplencia"],"Art. 10 de la Ley 40/2015."],
["Un acto dictado por delegación se considera dictado por:",["El órgano delegante","El órgano delegado","Ambos conjuntamente","El superior jerárquico común"],"Art. 9.4 de la Ley 40/2015."],
["¿Qué NO puede ser objeto de delegación?",["La adopción de disposiciones de carácter general","La resolución de solicitudes de licencias","La firma de comunicaciones ordinarias","La imposición de sanciones leves"],"Art. 9.2. Tampoco la resolución de recursos en el órgano que dictó el acto."],
["La encomienda de gestión se refiere a actividades de carácter:",["Material o técnico","Reglamentario","Sancionador","Político o directivo"],"No supone cesión de la titularidad de la competencia (art. 11)."],
["Para que un órgano colegiado quede constituido se necesitan Presidente, Secretario y:",["La mitad, al menos, de sus miembros","Dos tercios, al menos, de sus miembros","Un tercio, al menos, de sus miembros","La totalidad de sus miembros"],"Art. 17.2 de la Ley 40/2015."],
["Es motivo de abstención el parentesco de consanguinidad dentro del:",["Cuarto grado","Segundo grado","Tercer grado","Quinto grado"],"Afinidad: segundo grado (art. 23)."],
["Los actos administrativos se producen, como regla general:",["Por escrito a través de medios electrónicos","Verbalmente, con constancia posterior","Por escrito en papel con firma manuscrita","En la forma que elija el interesado"],"Art. 36.1 de la Ley 39/2015."],
["¿Cuál de estos actos debe motivarse?",["El que se separa del criterio seguido antes","El que concede íntegramente lo que se pide","El que acusa recibo de una solicitud","El que da traslado de un documento"],"Art. 35.1.c)."],
["La notificación debe cursarse desde que se dictó el acto en el plazo de:",["10 días","5 días","15 días","20 días"],"Art. 40.2."],
["Una notificación electrónica obligatoria se entiende rechazada si no se accede en:",["10 días naturales","10 días hábiles","15 días naturales","5 días hábiles"],"Art. 43.2. Atención: son naturales."],
["En la notificación en papel, si nadie se hace cargo, el segundo intento se hace dentro de los:",["3 días siguientes","5 días siguientes","10 días siguientes","2 días siguientes"],"Una sola repetición, en hora distinta (art. 42.2)."],
["¿A partir de qué edad puede recoger la notificación una persona que se halle en el domicilio?",["14 años","16 años","18 años","12 años"],"Art. 42.2: mayor de catorce años que haga constar su identidad."],
["Si el interesado es desconocido o se ignora su domicilio, la notificación se hace mediante anuncio en:",["El Boletín Oficial del Estado","El boletín de la provincia","El tablón del Ayuntamiento","Un diario de difusión nacional"],"Art. 44."],
["Si la norma del procedimiento no fija plazo máximo para resolver, este será de:",["Tres meses","Seis meses","Un mes","Dos meses"],"Art. 21.3. Ha caído en 2025."],
["El plazo que fije la norma reguladora no puede superar, salvo ley o Derecho de la UE:",["Seis meses","Tres meses","Un año","Nueve meses"],"Art. 21.2."],
["En los procedimientos iniciados a solicitud del interesado, el silencio es, como regla:",["Estimatorio","Desestimatorio","Causa de caducidad","Causa de nulidad"],"Art. 24.1."],
["Solicitas autorización para una actividad que puede dañar el medio ambiente y no contestan. El silencio es:",["Desestimatorio","Estimatorio","Estimatorio a los seis meses","Inexistente: hay que volver a pedirlo"],"Excepción expresa del art. 24.1."],
["En un procedimiento sancionador, el vencimiento del plazo sin resolución notificada produce:",["La caducidad","El silencio positivo","La prescripción de la sanción","La nulidad de la denuncia"],"Art. 25.1.b): se archivan las actuaciones."],
["Tras un silencio positivo, la resolución expresa posterior:",["Solo puede ser confirmatoria","Puede dictarse en cualquier sentido","Debe ser siempre desestimatoria","No puede dictarse en ningún caso"],"Art. 24.3.a). Si el silencio fue negativo, no hay vinculación."],
["Es nulo de pleno derecho el acto dictado por órgano manifiestamente incompetente por razón de:",["La materia o el territorio","La jerarquía","La cuantía","El turno de reparto"],"La incompetencia jerárquica es convalidable (art. 52.3)."],
["La desviación de poder determina que el acto sea:",["Anulable","Nulo de pleno derecho","Inexistente","Irregular, pero válido"],"Art. 48.1."],
["El defecto de forma solo determina la anulabilidad si:",["Impide alcanzar el fin del acto o causa indefensión","Lo denuncia el interesado en el plazo de un mes","Afecta a la fecha o al número del expediente","Se produce en un procedimiento sancionador"],"Art. 48.2."],
["Un reglamento que vulnera una ley es:",["Nulo de pleno derecho","Anulable","Válido hasta que se derogue","Convalidable"],"Art. 47.2."],
["La Administración puede convalidar:",["Los actos anulables, subsanando sus vicios","Los actos nulos, subsanando sus vicios","Los reglamentos ilegales, en seis meses","Cualquier acto, con acuerdo del interesado"],"Art. 52.1."],
["¿Cuál NO es un medio de ejecución forzosa del artículo 100?",["La confiscación de bienes","La multa coercitiva","La ejecución subsidiaria","El apremio sobre el patrimonio"],"El cuarto medio es la compulsión sobre las personas."],
["¿Quién está obligado a relacionarse electrónicamente con la Administración?",["Una persona jurídica","Cualquier persona física","Un trabajador por cuenta ajena","Un jubilado"],"Art. 14.2. Las personas físicas pueden elegir."],
["Los actos administrativos producen efectos, salvo que dispongan otra cosa:",["Desde la fecha en que se dictan","Desde que son firmes","Desde su publicación en el BOE","A los veinte días de dictarse"],"Art. 39.1."],
["¿Qué técnica NO exige publicación en el boletín?",["La delegación de firma","La delegación de competencias","La encomienda de gestión entre órganos","La revocación de una delegación"],"Art. 12.3 de la Ley 40/2015."],
["Un acto que agota la vía administrativa se dice que:",["Causa estado","Es de trámite","Es reglado","Es presunto"],"Del examen de 2022."]
]);
NC(7,[
["Nulo o anulable","Nulo: amparo, incompetencia por materia o territorio, imposible, penal, sin procedimiento. Anulable: lo demás.",{t:"kv",rows:[["Materia / territorio","Nulo"],["Jerarquía","Anulable"],["Sin procedimiento","Nulo"],["Desviación de poder","Anulable"],["Reglamento ilegal","Nulo"]]}],
["Silencio administrativo","A solicitud: positivo. Medio ambiente, dominio público, petición y responsabilidad: negativo. Sancionador: caducidad.",{t:"kv",rows:[["A solicitud","Positivo"],["Daño ambiental","Negativo"],["Dominio público","Negativo"],["Sancionador","Caducidad"]]}],
["Notificación en papel","Dos intentos: el segundo en 3 días, otra franja (antes y después de las 15:00) y 3 horas de diferencia.",{t:"kv",rows:[["Segundo intento","en 3 días"],["Franja","antes / después de las 15:00"],["Diferencia","3 horas"],["Quién recoge","mayor de 14 años"]]}],
["Delegación y avocación","Delegar: hacia otro órgano. Avocar: el superior atrae un asunto.",{t:"kv",rows:[["Delegación","Cede el ejercicio"],["Avocación","El superior atrae"],["Encomienda","Tarea material"],["Firma","Solo la firma"]]}],
["Medios de ejecución forzosa","Apremio, ejecución subsidiaria, multa coercitiva y compulsión.",{t:"kv",rows:[["Dinero","Apremio"],["Lo hace otro a tu costa","Subsidiaria"],["Multas repetidas","Coercitiva"],["Sobre la persona","Compulsión"]]}]
]);
NM(7,[
["Técnica y definición",[["Delegación","Se cede el ejercicio"],["Avocación","El superior atrae el asunto"],["Encomienda de gestión","Actividad material o técnica"],["Suplencia","Vacante, ausencia o enfermedad"],["Recusación","La pide el interesado"]]],
["Plazos del acto",[["10 días","Cursar la notificación"],["10 días naturales","Rechazo de la electrónica"],["3 días","Segundo intento en papel"],["3 meses","Resolver si la norma calla"],["6 meses","Tope que puede fijar un reglamento"]]],
["Vicio y consecuencia",[["Contenido imposible","Nulidad"],["Desviación de poder","Anulabilidad"],["Error material o de hecho","Rectificación en cualquier momento"],["Sancionador fuera de plazo","Caducidad"]]]
]);

R[108]=`## 1. Naturaleza, fines e interesados
- Es el **cauce formal** de los actos de la Administración. Garantiza los **derechos** del ciudadano y el **interés general**. Norma: **Ley 39/2015**, de 1 de octubre.
- **Interesados** (art. 4): quien lo **promueve** como titular de derechos o intereses, quien tiene **derechos** que puedan verse afectados y quien tiene **intereses legítimos** y se persona antes de la resolución.
- **Firma** (art. 11): solo se exige para **formular solicitudes**, presentar **declaraciones responsables o comunicaciones**, **interponer recursos**, **desistir** y **renunciar**. Para lo demás basta con **identificarse**.
- **Representación**: debe acreditarse para esas mismas actuaciones. Si falta, se subsana en **10 días**.

## 2. Plazos (arts. 29-33)
- Por **horas**: son hábiles todas las de un día hábil, con un máximo de **24**.
- Por **días**: **hábiles**, salvo que se diga otra cosa. Se excluyen **sábados, domingos y festivos**.
- Por **meses o años**: de fecha a fecha. Si no existe el día, el **último** del mes. Si el último día es inhábil, pasa al **siguiente hábil**.
- Si un día es inhábil en tu municipio **o** en la sede del órgano, es **inhábil** en todo caso.
- **Ampliación**: hasta la **mitad** del plazo. **Urgencia**: se reducen a la **mitad**, salvo los de presentar **solicitudes y recursos**.

## 3. Iniciación (arts. 54-69)
- **De oficio**: por propia iniciativa, por **orden superior**, por **petición razonada** de otros órganos o por **denuncia**.
- **Denuncia** (art. 62): cualquiera pone en conocimiento un hecho que puede justificar un procedimiento. Debe expresar la **identidad** del denunciante y el **relato** de los hechos. Presentarla **no** convierte por sí sola en interesado.
- **A solicitud**: si falta algo, se requiere para subsanar en **10 días**; si no, se tiene por **desistido**.
- **Medidas provisionales** antes de iniciar: hay que confirmarlas, modificarlas o levantarlas en el acuerdo de iniciación, dentro de los **15 días** siguientes.
- **Acuerdo de inicio sancionador** (art. 64): responsables, hechos, posible calificación y sanciones, instructor y secretario con régimen de recusación, órgano competente para resolver, medidas provisionales y derecho a alegar.
> En el acuerdo de inicio **no** hace falta describir las **pruebas** que se practicarán. Cayó en 2025.

## 4. Ordenación e instrucción (arts. 70-83)
- **Expediente administrativo**: conjunto ordenado de documentos y actuaciones que sirven de antecedente y fundamento a la resolución (art. 70).
- Principio de **celeridad** e impulso **de oficio**. Los trámites de los interesados se cumplen en **10 días**.
| Trámite | Plazo |
|---|---|
| **Alegaciones** | En cualquier momento **antes de la audiencia** |
| **Prueba** | Entre **10 y 30 días**; extraordinaria, máximo **10** |
| **Informes** | **10 días**; salvo disposición expresa, **facultativos y no vinculantes** |
| **Audiencia** | Entre **10 y 15 días**, justo antes de la propuesta de resolución |
| **Información pública** | Mínimo **20 días** |
- Los hechos constatados por funcionarios con condición de **autoridad**, en documento formalizado, **hacen prueba** salvo que se acredite lo contrario (art. 77.5). Es el valor de **tus actas**.

## 5. Terminación (arts. 84-95)
- Formas: **resolución, desistimiento, renuncia, caducidad**, imposibilidad material por causas sobrevenidas y **terminación convencional**.
- La resolución es **congruente** con lo pedido y **no puede agravar** la situación inicial del interesado.
- **Desistir** es abandonar la solicitud; **renunciar** es perder el derecho.
- **Caducidad** por culpa del interesado: paralizado, se le advierte y, pasados **3 meses**, se archiva. La caducidad **no interrumpe** por sí sola la prescripción.
- **Sancionador** (art. 85): si **reconoce** la responsabilidad o **paga** antes de la resolución, reducciones de **al menos el 20 %** cada una, **acumulables**, a cambio de **desistir o renunciar** a recurrir en vía administrativa.
> Es «al menos el **20 %**», no el 10 %. Cayó en 2025.

## 6. Especialidades
- **Tramitación simplificada** (art. 96): por interés público o falta de complejidad, de oficio o a solicitud. Se resuelve en **30 días**. En sancionadores, si la infracción es **leve**.
- **Responsabilidad patrimonial**: se reclama en **1 año** desde el hecho o su efecto lesivo. Si no resuelven en **6 meses**, se entiende **desestimada**.
- **Sancionador**: se **separan** la fase instructora y la sancionadora, en órganos distintos. Presunción de **no responsabilidad**.

## 7. Revisión de oficio (arts. 106-111)
| Vía | Para qué | Plazo |
|---|---|---|
| **Revisión de oficio** | Actos y reglamentos **nulos** | En **cualquier momento**, con dictamen favorable del Consejo de Estado o Consultivo |
| **Lesividad** | Actos **anulables favorables** | **4 años** para declararla; después, contencioso |
| **Revocación** | Actos de **gravamen** | Mientras no haya prescrito |
| **Rectificación** | Errores **materiales, de hecho o aritméticos** | En **cualquier momento** |

## 8. Recursos administrativos (arts. 112-126)
| | Alzada | Reposición | Revisión |
|---|---|---|---|
| **Contra** | Actos que **no** agotan la vía | Los que **sí** la agotan | Actos **firmes** |
| **Ante** | El **superior** | El **mismo** órgano | El **mismo** órgano |
| **Tipo** | Previo al juzgado | Opcional | Causas tasadas |
| **Pedir** | **1 mes** | **1 mes** | **4 años** o **3 meses** |
| **Fallo** | **3 meses** | **1 mes** | **3 meses** |
- Si el acto es **presunto** (silencio), alzada y reposición se interponen **en cualquier momento**. La alzada también se puede presentar ante el órgano que dictó el acto.
- La reposición es **potestativa**. La alzada es **obligatoria** antes del contencioso.
- El recurso extraordinario de revisión: **4 años** si hay **error de hecho** que resulta del expediente; **3 meses** en las demás causas.
- Caben contra resoluciones y contra actos de trámite **cualificados**: los que deciden el fondo, impiden continuar o causan **indefensión** o perjuicio irreparable.
- Contra los **reglamentos no cabe** recurso administrativo.
- Interponer un recurso **no suspende** la ejecución. Si se pide la suspensión y no contestan en **1 mes**, queda **suspendida**.
- Llamar mal al recurso **no** impide tramitarlo si se deduce su carácter.
- **Agotan la vía** (art. 114): la resolución de la alzada, los actos de órganos sin superior jerárquico, los acuerdos y convenios finalizadores y los demás previstos por ley.
`;
N_(8,[
["La Ley 39/2015 exige firma a los interesados para:",["Interponer un recurso","Consultar un expediente","Identificarse en una oficina","Pedir información general"],"También para solicitudes, declaraciones responsables, comunicaciones, desistir y renunciar (art. 11.2)."],
["Cuando un plazo se señala por días, sin más, se entiende que son:",["Hábiles, sin contar sábados, domingos ni festivos","Hábiles, sin contar domingos ni festivos","Naturales, contando sábados, domingos y festivos","Naturales, salvo que el último sea domingo"],"Art. 30.2."],
["Si el último día del plazo es inhábil:",["Se prorroga al primer día hábil siguiente","Vence el día hábil anterior","Vence ese mismo día en todo caso","Se amplía el plazo a la mitad"],"Art. 30.5."],
["Un día es hábil en tu municipio pero inhábil en la sede del órgano. Se considera:",["Inhábil en todo caso","Hábil en todo caso","Hábil si presentas por internet","Inhábil solo para el órgano"],"Art. 30.6."],
["La tramitación de urgencia reduce los plazos a la mitad, salvo los de:",["Presentación de solicitudes y recursos","Audiencia e información pública","Prueba y emisión de informes","Alegaciones y propuesta de resolución"],"Art. 33.1."],
["La ampliación de un plazo no puede exceder de:",["La mitad del plazo","El doble del plazo","Un tercio del plazo","Quince días"],"Art. 32.1."],
["Si a una solicitud le faltan requisitos, se requiere al interesado para subsanar en:",["10 días","15 días","5 días","20 días"],"Si no lo hace, se le tiene por desistido (art. 68.1)."],
["¿Cuál NO es una forma de iniciación de oficio?",["La solicitud del interesado","La denuncia","La orden superior","La petición razonada de otros órganos"],"Art. 58. La solicitud es la otra vía de inicio."],
["La presentación de una denuncia, por sí sola:",["No confiere la condición de interesado","Confiere la condición de interesado","Obliga siempre a iniciar el procedimiento","Suspende los plazos de prescripción"],"Art. 62.5."],
["La denuncia debe expresar, en todo caso:",["La identidad de quien la presenta y el relato de los hechos","La calificación jurídica y la sanción que se propone","La identidad del instructor y el órgano competente","La valoración económica de los daños producidos"],"Art. 62.2."],
["Las medidas provisionales previas deben confirmarse, modificarse o levantarse en el acuerdo de inicio, dictado en:",["15 días","10 días","30 días","3 meses"],"Art. 56.2. Si no, quedan sin efecto."],
["El período ordinario de prueba tiene una duración:",["No superior a 30 días ni inferior a 10","No superior a 20 días ni inferior a 10","No superior a 15 días ni inferior a 5","No superior a 60 días ni inferior a 30"],"Art. 77.2."],
["El plazo del trámite de audiencia es:",["No inferior a 10 días ni superior a 15","No inferior a 15 días ni superior a 30","No inferior a 5 días ni superior a 10","De 20 días en todo caso"],"Art. 82.2."],
["El plazo mínimo de información pública es de:",["20 días","30 días","15 días","10 días"],"Art. 83.2."],
["Salvo disposición expresa en contrario, los informes son:",["Facultativos y no vinculantes","Preceptivos y vinculantes","Preceptivos y no vinculantes","Facultativos y vinculantes"],"Art. 80.1. Plazo general de diez días."],
["Los hechos constatados por funcionarios con condición de autoridad, en documento con los requisitos legales:",["Hacen prueba, salvo que se acredite lo contrario","Son prueba plena que no admite discusión","Solo valen como mera denuncia","Exigen siempre ratificación judicial"],"Art. 77.5."],
["El trámite de audiencia se practica:",["Inmediatamente antes de redactar la propuesta de resolución","Inmediatamente después de presentarse la solicitud","Una vez dictada y notificada la resolución","Antes de abrirse el período de prueba"],"Art. 82.1."],
["Un procedimiento iniciado a solicitud se paraliza por causa del interesado. Tras advertirle, caduca a los:",["3 meses","6 meses","1 mes","30 días"],"Art. 95.1."],
["Las reducciones del artículo 85 por reconocer la responsabilidad y por pago voluntario son de:",["Al menos el 20 % cada una, y acumulables","Al menos el 10 % cada una, y acumulables","El 20 % como máximo, y no acumulables","El 50 % por las dos en conjunto"],"Pueden incrementarse por reglamento. Exigen renunciar a recurrir en vía administrativa."],
["La tramitación simplificada debe resolverse en:",["30 días","15 días","3 meses","20 días"],"Art. 96.6."],
["El derecho a reclamar responsabilidad patrimonial prescribe:",["Al año","A los seis meses","A los cuatro años","A los cinco años"],"Art. 67.1. En daños personales, desde la curación o la determinación de las secuelas."],
["El plazo para interponer alzada contra un acto expreso es de:",["Un mes","Dos meses","Quince días","Tres meses"],"Art. 122.1."],
["El recurso de alzada se resuelve en el plazo máximo de:",["Tres meses","Un mes","Seis meses","Dos meses"],"Art. 122.2. El de reposición, en un mes."],
["El recurso potestativo de reposición se interpone ante:",["El mismo órgano que dictó el acto","El superior jerárquico","El Consejo Consultivo","El juzgado de lo contencioso"],"Contra actos que agotan la vía administrativa (art. 123)."],
["El recurso extraordinario de revisión procede contra:",["Actos firmes en vía administrativa","Actos de trámite","Actos que no agotan la vía","Disposiciones generales"],"Por las causas tasadas del art. 125."],
["El recurso de revisión por error de hecho se interpone en el plazo de:",["Cuatro años desde la notificación","Tres meses desde la notificación","Un año desde la notificación","Cinco años desde la notificación"],"Tres meses para las demás causas."],
["Contra una disposición administrativa de carácter general:",["No cabe recurso en vía administrativa","Cabe recurso de alzada en un mes","Cabe recurso de reposición en un mes","Cabe recurso extraordinario de revisión"],"Art. 112.3. Va directamente al contencioso-administrativo."],
["La interposición de un recurso administrativo:",["No suspende la ejecución, salvo excepciones","Suspende siempre la ejecución del acto","Suspende la ejecución durante un mes","Anula el acto hasta que se resuelva"],"Art. 117.1."],
["Pides la suspensión al recurrir y no te contestan. La ejecución se entiende suspendida al pasar:",["Un mes","Tres meses","Diez días","Quince días"],"Art. 117.3."],
["La declaración de lesividad de un acto anulable favorable no puede adoptarse pasados:",["Cuatro años","Un año","Cinco años","Tres años"],"Art. 107.2."],
["Los errores materiales, de hecho o aritméticos pueden rectificarse:",["En cualquier momento","En el plazo de un mes","En el plazo de cuatro años","Solo a instancia de parte"],"De oficio o a instancia de los interesados (art. 109.2)."],
["La resolución de un procedimiento iniciado a solicitud del interesado:",["No puede agravar su situación inicial","Puede agravarla si se motiva","Puede agravarla con dictamen previo","Debe conceder siempre lo pedido"],"Art. 88.2."]
]);
NC(8,[
["Alzada, reposición y revisión","Alzada: superior, 1 mes, 3 para resolver. Reposición: mismo órgano, 1 y 1. Revisión: actos firmes, 4 años o 3 meses.",{t:"kv",rows:[["Alzada","superior · 1 mes · 3 meses"],["Reposición","mismo órgano · 1 mes · 1 mes"],["Revisión","firmes · 4 años / 3 meses · 3 meses"]]}],
["Plazos de la instrucción","Prueba 10-30, informes 10, audiencia 10-15, información pública 20 como mínimo.",{t:"kv",rows:[["Prueba","10 a 30 días"],["Informes","10 días"],["Audiencia","10 a 15 días"],["Información pública","mínimo 20 días"]]}],
["Inicio de oficio","Propia iniciativa, orden superior, petición razonada y denuncia.",{t:"kv",rows:[["1","Propia iniciativa"],["2","Orden superior"],["3","Petición razonada"],["4","Denuncia"]]}],
["¿Cuándo hace falta firmar?","Solicitar, declarar o comunicar, recurrir, desistir y renunciar.",{t:"kv",rows:[["1","Solicitar"],["2","Declarar o comunicar"],["3","Recurrir"],["4","Desistir"],["5","Renunciar"]]}],
["Desistir y renunciar","Desistir: abandonas la solicitud y puedes volver a pedir. Renunciar: pierdes el derecho.",{t:"kv",rows:[["Desistir","la solicitud"],["Renunciar","el derecho"]]}],
["Reducciones en el sancionador (art. 85)","Al menos 20 % por reconocer y al menos 20 % por pagar. Se acumulan.",{t:"kv",rows:[["Reconocer","≥ 20 %"],["Pagar","≥ 20 %"],["Las dos","se acumulan"]]}]
]);
NM(8,[
["Trámite y plazo",[["Subsanar la solicitud","10 días"],["Información pública","Mínimo 20 días"],["Prueba","De 10 a 30 días"],["Audiencia","De 10 a 15 días"],["Tramitación simplificada","30 días"],["Caducidad por el interesado","3 meses"]]],
["Recurso y rasgo",[["Alzada","Ante el superior"],["Reposición","Potestativo"],["Extraordinario de revisión","Contra actos firmes"],["Lesividad","Actos anulables favorables"],["Rectificación de errores","En cualquier momento"]]],
["Artículo de la Ley 39/2015",[["Art. 21","Obligación de resolver"],["Art. 47","Nulidad de pleno derecho"],["Art. 62","Denuncia"],["Art. 70","Expediente administrativo"],["Art. 85","Terminación en sancionadores"],["Art. 121","Recurso de alzada"]]]
]);

/* ===== Preguntas comunes de los dos últimos exámenes libres (cuestionarios oficiales del IAAP). Respuestas comprobadas en los textos consolidados. ===== */
O("25a",101,[
[1,"¿Cuál de los siguientes es un valor superior recogido en el artículo 1 de la Constitución Española de 1978?",["El pluralismo jurídico.","El pluralismo político.","El pluralismo autonómico.","El pluralismo religioso."],1],
[2,"Si se pretendiera modificar el artículo 13.2 de la Constitución Española para extender el derecho de sufragio activo y pasivo a personas extranjeras en elecciones municipales y autonómicas, ¿qué procedimiento de reforma resultaría aplicable según la Constitución?",["El procedimiento de reforma del artículo 168, con aprobación por una mayoría de 2/3 de cada Cámara, disolución inmediata de las Cortes y referéndum obligatorio.","El procedimiento de reforma del artículo 168, con aprobación por una mayoría simple de cada una de las Cámaras, sin necesidad de disolución inmediata de las Cortes, pero con referéndum obligatorio.","El procedimiento del artículo 167, con aprobación por una mayoría de 3/5 de cada una de las Cámaras, y referéndum opcional si lo solicitan una décima parte de los miembros de cualquiera de las Cámaras.","El procedimiento de reforma del artículo 167, con aprobación por mayoría absoluta de cada una de la Cámaras y con disolución inmediata de las Cortes, pero con referéndum opcional si lo solicitan una décima parte de los miembros de cualquiera de las Cámaras."],2,"El art. 13 no está entre las materias del 168"]
]);
O("22a",101,[
[1,"Según el artículo 1 de la Constitución Española (en adelante CE) la forma política del Estado es:",["La democracia","El Estado social y democrático de Derecho","La Monarquía parlamentaria","El Estado Constitucional"],2],
[2,"NO forma parte de los fundamentos del orden político y de la paz social, recogidos en el artículo 10 de la CE:",["El libre desarrollo de la personalidad","La dignidad de la persona","La seguridad jurídica","El respeto a la ley y a los derechos de los demás"],2,"La seguridad jurídica está en el art. 9.3"],
[3,"Según el artículo 14 de la CE, son iguales ante la ley:",["Todos los ciudadanos.","Los españoles","Los españoles y los extranjeros","Todos los españoles que se encuentren en el territorio Nacional"],1]
]);
O("25a",102,[
[3,"En materia medioambiental, ¿qué órgano constitucional puede fiscalizar las cuentas públicas destinadas a la conservación y mejora del entorno natural?",["El Tribunal de Cuentas.","El Consejo Económico y Social.","La Consejería de Sostenibilidad y Medio Ambiente.","El Ministerio de Economía y Hacienda."],0],
[4,"De acuerdo con los artículos 81 y 82 de la Constitución Española, en relación con la aprobación de leyes orgánicas y la delegación legislativa, ¿cuál de las siguientes afirmaciones es correcta?",["Las Cortes Generales pueden delegar en el Gobierno la aprobación o reforma del régimen electoral general, siempre que se trate de una ley de bases.","La aprobación, modificación o derogación de una ley orgánica exige mayoría absoluta del Congreso en votación final, y no puede delegarse en el Gobierno.","Las leyes de bases permiten delegar en el Gobierno la modificación de Estatutos de Autonomía sin plazos ni restricciones, pues se trata de desarrollo normativo.","La delegación legislativa admite que las materias reservadas a ley orgánica se regulen mediante texto refundido, con vigencia indefinida y sin acotación de objeto."],1]
]);
O("22a",102,[
[4,"En la sucesión de la Corona de acuerdo con el artículo 57 de la CE, las abdicaciones, renuncias o dudas, se resolverán por:",["Decreto-ley","Ley ordinaria","Ley orgánica","Real Decreto"],2],
[17,"De acuerdo con el artículo 82 de la CE, las Cortes Generales podrán delegar en el Gobierno la potestad de dictar normas con rango de ley sobre materias determinadas no incluidas en el artículo 81. Esta delegación legislativa, cuando su objeto sea la formación de textos articulados, deberá otorgarse mediante:",["Ley ordinaria","Ley de bases","Decreto-Ley","Real Decreto"],1,"La ley ordinaria es para refundir varios textos en uno"]
]);
O("25a",103,[
[5,"De acuerdo al artículo 36 de la Ley 7/1985, de 2 de abril, reguladora de las Bases de Régimen Local (LRBRL), ¿a quién corresponde la competencia de asumir la prestación de los servicios de prevención y extinción de incendios en municipios de menos de 20.000 habitantes, cuando éstos no procedan a su prestación?",["A la Comunidad Autónoma a través de sus propios servicios de emergencia.","A la Subdelegación del Gobierno en la provincia correspondiente.","Al Municipio en todo caso, independientemente del número de habitantes, tal y como se recoge en el artículo 26.1 a) de la LRBRL.","A la Diputación o entidad equivalente."],3],
[6,"Según la Constitución Española, ¿Quién ostenta la competencia en la legislación básica sobre protección del medio ambiente, sin perjuicio de las facultades de las Comunidades Autónomas para establecer normas adicionales de protección?",["El Estado tiene plena competencia exclusiva en la legislación básica sobre protección del medio ambiente.","Las Comunidades Autónomas podrán asumir competencias en la legislación básica sobre protección del medio ambiente.","Corresponde únicamente a la Administración Local por acuerdo con los Ayuntamientos con las Comunidades Autónomas.","Las Comunidades Autónomas tienen plena competencia exclusiva en la legislación básica sobre protección del medio ambiente así como en las normas adicionales de protección si así se recoge en sus respectivos Estatutos de Autonomías."],0,"Art. 149.1.23.ª"]
]);
O("22a",103,[
[5,"Según el artículo 149 de la CE, ¿cuáles de las siguientes materias son competencias exclusivas del Estado?",["La legislación básica sobre montes, aprovechamientos forestales y vías pecuarias","La agricultura y ganadería, de acuerdo con la ordenación general de la economía","Los montes y aprovechamientos forestales","La gestión en materia de protección del medio ambiente"],0,"Art. 149.1.23.ª. Las otras tres son del art. 148"],
[6,"El artículo 11 de la Ley 7/1985, de 2 de abril, reguladora de las Bases de Régimen Local (en adelante LRBRL), establece que son elementos del Municipio:",["El alcalde y los concejales","El territorio, la población y la organización","La personalidad jurídica y plena capacidad para el cumplimiento de sus fines","Las infraestructuras, las instalaciones y la organización"],1],
[7,"El artículo 6 de la LRBRL establece que las entidades locales sirven con objetividad los intereses públicos que les están encomendados y actúan de acuerdo con los principios de:",["Eficacia, descentralización, desconcentración y coordinación","Descentralización, desconcentración y coordinación, con sometimiento pleno a la Ley y al Derecho","Eficacia, descentralización, desconcentración y coordinación, con sometimiento pleno a la Ley y al Derecho","Eficacia, descentralización y coordinación"],2],
[8,"Según lo establecido en el artículo 26 de la LRBRL los Municipios deberán presentar los servicios de prevención y extinción de incendios cuando su población sea superior a:",["5.000 habitantes","10.000 habitantes","20.000 habitantes","50.000 habitantes"],2]
]);
O("25a",104,[
[7,"De acuerdo al artículo 6 de la Ley 2/2021, de 18 de junio, de lucha contra el fraude y la corrupción en Andalucía y protección de la persona denunciante, ¿qué principio rige la actuación de la Oficina Andaluza contra el Fraude y la Corrupción (en adelante, la Oficina) respecto de las administraciones públicas, instituciones, órganos y entidades del artículo 3 de su ley reguladora?",["La Oficina debe actuar bajo la supervisión y control del Parlamento de Andalucía en todas sus actuaciones.","La Oficina actuará únicamente en coordinación con los órganos judiciales, bajo la supervisión y control del Tribunal Superior de Justicia de Andalucía en todas sus actuaciones.","La Oficina actuará subordinada y con dependencia funcional de la Oficina Nacional de Lucha contra el Fraude y la Oficina Europea de Lucha contra el Fraude (OLAF).","La Oficina actuará con plena autonomía e independencia funcional en el desarrollo de su actividad y para el cumplimiento de sus fines."],3],
[8,"De acuerdo con la Ley Orgánica 2/2007, de 19 de marzo, de reforma del Estatuto de Autonomía para Andalucía, el Parlamento de Andalucía estará compuesto por:",["Un mínimo de 109 Diputados y Diputadas.","350 Diputados y Diputadas.","Un mínimo de 300 y un máximo de 400 Diputados y Diputadas.","En proporción a la población de Andalucía con un reparto por provincias de 1 Diputado o Diputada por cada 100.000 habitantes."],0]
]);
O("22a",104,[
[9,"Según el artículo 127 del Estatuto de Autonomía de Andalucía (en adelante EAA), la disolución del Parlamento se efectuará mediante:",["Decreto-ley del Consejo de Gobierno","Decreto del Presidente de la Junta","Ley del Parlamento","Decreto del Consejo de Gobierno"],1],
[10,"¿Cuál de las siguientes opciones NO es una función ni responsabilidad de la presidencia de la Junta, según el artículo 117 del EAA?",["Dirigir y coordinar la actividad del Consejo de Gobierno","Coordinar la Administración de la Comunidad Autónoma","Designar y separar a los Consejeros","Interponer recursos de inconstitucionalidad y conflictos de competencias"],3,"Es del Consejo de Gobierno (art. 119.4)"],
[11,"El Presidente o Presidenta del Tribunal Superior de Justicia de Andalucía, de acuerdo con el artículo 143 del EAA, es nombrado por el:",["Rey, a propuesta del Consejo General del Poder Judicial con la participación del Consejo de Justicia de Andalucía","Parlamento, a propuesta de la presidencia del Gobierno con la participación del Consejo de Gobierno y Consejo de Justicia de Andalucía","Presidente o Presidenta de la Junta de Andalucía, a propuesta del Parlamento con la participación del Consejo de Justicia","Presidente o Presidenta de la Junta de Andalucía, a propuesta del Consejo de Gobierno"],0],
[12,"Según el artículo 128 del EAA, el Defensor del Pueblo Andaluz será elegido por el Parlamento por mayoría:",["Simple","Absoluta","Cualificada","De dos tercios"],2,"La Ley 9/1983 la concreta en tres quintos"]
]);
O("25a",105,[
[9,"De acuerdo con el Título I de la Ley 9/2007, de 22 de octubre, de la Administración de la Junta de Andalucía (LAJA), ¿cuál de los siguientes NO es un instrumento de colaboración con otras Administraciones Públicas?",["Organizaciones personificadas de gestión","Participación en conferencias sectoriales y otros órganos de cooperación con la Administración del Estado.","Contratos administrativos","Convenios de colaboración interadministrativa"],2],
[10,"Las agencias son entidades con personalidad jurídica pública dependientes de la Administración de la Junta de Andalucía para la realización de actividades de la competencia de la Comunidad Autónoma en régimen de descentralización funcional. Según el artículo 54 de la Ley 9/2007, de 22 de octubre, de la administración de la Junta de Andalucía (LAJA), las agencias se clasifican en los siguientes tipos:",["Agencias públicas empresariales y Agencias de régimen especial.","Agencias administrativas, Agencias públicas empresariales, Agencias de régimen especial y Agencias de control.","Agencias administrativas, Agencias públicas empresariales y Agencias de régimen especial.","Agencias públicas empresariales, Agencias de régimen especial y Agencias de control."],2],
[11,"Cuales son los órganos territoriales provinciales de la Administración de la Junta de Andalucía de acuerdo con el artículo 5 de la Ley 9/2007, de 22 de octubre, de la Administración de la Junta de Andalucía (LAJA)",["Las Delegaciones del Gobierno de la Junta de Andalucía, las Direcciones provinciales de la Administración General del Estado y, en su caso, las Delegaciones Territoriales.","Las Delegaciones del Gobierno de la Junta de Andalucía, la Subdelegación del Gobierno de la Administración General del Estado y, en su caso, las Delegaciones Territoriales.","Las Direcciones provinciales de la Administración General del Estado, la Subdelegación del Gobierno de la Administración General del Estado y, en su caso, las Delegaciones Territoriales.","Las Delegaciones del Gobierno de la Junta de Andalucía, las Delegaciones Provinciales de las Consejerías y, en su caso, las Delegaciones Territoriales."],3,"El enunciado cita el art. 5, pero está en el art. 35.1"]
]);
O("22a",105,[
[13,"¿Cuál de las siguientes opciones es un principio general de organización y funcionamiento de la Administración de la Junta de Andalucía, de acuerdo con el artículo 3 de la Ley 9/2007, de 22 de octubre, de la Administración de la Junta de Andalucía (en adelante LAJA)?:",["Participar en los asuntos públicos","Que los actos de la Administración sean proporcionados a sus fines","Participar en las decisiones que le afecten, de acuerdo con el procedimiento establecido","Buena fe"],3,"Las otras tres son del principio de buena administración (art. 5)"],
[14,"Según el artículo 17 de la LAJA, el nombramiento y separación de las personas titulares de órganos directivos se realizará por:",["Decreto del Consejo de Gobierno, a propuesta de la persona titular de la Consejería de la que dependa el órgano","Resolución de la Consejería de la que dependa el órgano, a propuesta de la persona titular de la Consejería","Orden del Consejo de Gobierno, a propuesta de la persona titular de la Consejería de la que dependa el órgano","Orden de la Consejería de la que dependa el órgano, a propuesta de la persona titular de la Consejería"],0],
[15,"La entidades públicas a las que se atribuyen la realización de actividades prestacionales, la gestión de servicios o la producción de bienes de interés público, sean o no susceptibles de contraprestación, según el artículo 68 de la LAJA son:",["Agencias administrativas","Agencias públicas empresariales","Agencias de Régimen especial","Sociedades mercantiles del sector público andaluz"],1],
[18,"Según el artículo 16 de la LAJA, ¿cuál los siguientes es un órgano superior?:",["Consejería","Viceconsejería","Secretaría General Técnica","Dirección General"],0,"Los otros tres son órganos directivos centrales"]
]);
O("25a",106,[
[12,"¿Cuál de las siguientes afirmaciones es correcta en relación con la fuerza normativa de los reglamentos según el ordenamiento jurídico español?",["Los reglamentos tienen la misma fuerza normativa que las leyes. En caso de conflicto entre una ley y un reglamento, el reglamento prevalece.","Los reglamentos tienen una fuerza normativa que está subordinada a las leyes, pero pueden desarrollarlas o complementarlas en aspectos no regulados por ellas.","Los reglamentos pueden regular todas las materias sin limitación, incluidos los derechos fundamentales recogidos en la Constitución Española o la organización del poder legislativo.","Los reglamentos aprobados por la Administración General del Estado pueden derogar directamente leyes aprobadas por la Administración de la Junta de Andalucía."],1]
]);
O("25a",107,[
[13,"De acuerdo con el artículo 21 de la Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas, ¿cuál es el plazo para resolver cuando las normas reguladoras de los procedimientos no fijen el plazo máximo?",["Treinta días hábiles.","Un mes.","Tres meses.","Seis meses."],2]
]);
O("22a",107,[
[19,"¿Qué clase de actos administrativos son los que expresan de manera definitiva la voluntad de la Administración agotando la vía administrativa?:",["Resolutorios","De trámite","Causante de estado","No causantes de estado"],2]
]);
O("25a",108,[
[14,"De acuerdo con el artículo 11 de la Ley 39/2015, del Procedimiento Administrativo Común de las Administraciones Públicas, ¿en cuál de los siguientes casos NO se requerirá a los interesados la firma obligatoria para realizar una actuación administrativa?",["Formular solicitudes.","Presentar declaraciones responsables o comunicaciones.","Acreditar la identidad del interesado.","Desistir de acciones."],2],
[15,"Según el artículo 64 de la Ley 39/2015, del Procedimiento Administrativo Común de las Administraciones Públicas, ¿cuál de los siguientes elementos NO es necesariamente obligatorio incluir en el acuerdo de inicio en un procedimiento de naturaleza sancionadora?",["Identificación del instructor y, en su caso, Secretario del procedimiento, con expresa indicación del régimen de recusación de los mismos.","Los hechos que motivan la incoación del procedimiento, su posible calificación y las sanciones que pudieran corresponder, sin perjuicio de lo que resulte de la instrucción.","La descripción de las pruebas que se van a practicar durante el procedimiento.","Identificación de la persona o personas presuntamente responsables."],2],
[16,"De acuerdo con el artículo 85 de la Ley 39/2015, del Procedimiento Administrativo Común de las Administraciones Públicas, ¿cuál de las siguientes afirmaciones es INCORRECTA respecto a la terminación en los procedimientos sancionadores?",["El reconocimiento de responsabilidad por parte del infractor permite la resolución del procedimiento con la imposición de la sanción que proceda.","El pago voluntario de una sanción únicamente de carácter pecuniario antes de la resolución del procedimiento implicará la terminación del procedimiento, salvo en lo relativo a la reposición de la situación alterada o a la determinación de la indemnización por los daños y perjuicios causados por la comisión de la infracción.","Cuando la sanción tenga únicamente carácter pecuniario, el órgano competente para resolver el procedimiento aplicará reducciones del 10 % sobre el importe de la sanción propuesta.","Las reducciones deberán estar determinadas en la notificación de iniciación del procedimiento y su efectividad estará condicionada al desistimiento o renuncia de cualquier acción o recurso en vía administrativa contra la sanción."],2,"Son de al menos el 20 %"]
]);
O("22a",108,[
[20,"De acuerdo con el artículo 70 de la Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas, el conjunto ordenado de documentos y actuaciones que sirven de antecedente y fundamento a la resolución administrativa, así como las diligencias encaminadas a ejecutarla es:",["El archivo","La notificación","El expediente administrativo","Una alegación"],2]
]);
O("25a",109,[
[17,"Según lo establecido en el artículo 15 de la Ley 9/2017, de 8 de noviembre, de Contratos del Sector Público, ¿qué tipo de contrato se define en el que uno o varios poderes adjudicadores encomiendan a título oneroso a una o varias personas, naturales o jurídicas, la gestión de un servicio cuya prestación sea de su titularidad o competencia, y cuya contrapartida venga constituida bien por el derecho a explotar los servicios objeto del contrato o bien por dicho derecho acompañado del de percibir un precio?",["Contrato de concesión de obra pública.","Contrato de concesión de servicios.","Contrato de servicios.","Contrato de gestión de servicios públicos."],1],
[18,"Según lo establecido en el artículo 62 de la Ley 9/2017, de 8 de noviembre, de Contratos del Sector Público, ¿a quién corresponderá supervisar la ejecución del contrato y adoptar las decisiones y dictar las instrucciones necesarias con el fin de asegurar la correcta realización de la prestación pactada?",["Al responsable del contrato.","Al órgano de contratación.","A la Dirección General de Contratación del órgano convocante.","Al responsable del servicio proponente del contrato."],0],
[19,"¿Cuál de las siguientes afirmaciones es INCORRECTA respecto a lo dispuesto en el artículo 120 de la Ley 9/2017, de 8 de noviembre, de Contratos del Sector Público (LCSP), relativo a la tramitación de emergencia cuando la Administración tenga que actuar de manera inmediata a causa de acontecimientos catastróficos, de situaciones que supongan grave peligro o de necesidades que afecten a la defensa nacional?",["El órgano de contratación podrá ordenar la ejecución de lo necesario para remediar el acontecimiento producido sin obligación de tramitar expediente de contratación.","El órgano de contratación podrá contratar libremente su objeto sin sujetarse a los requisitos formales establecidos en la Ley 9/2017 LCSP.","El órgano de contratación podrá ordenar la ejecución de lo necesario para remediar el acontecimiento producido incluso en caso de que no exista crédito adecuado y suficiente.","Si el plazo de inicio de la ejecución de las prestaciones excediese a un mes, la contratación de dichas prestaciones requerirá una nueva tramitación de emergencia."],3,"Requerirá un procedimiento ordinario"]
]);
O("22a",109,[
[21,"Según el artículo 16 de la Ley 9/2017, de 8 de noviembre, de Contratos del Sector Público, ¿qué tipo de contrato tiene por objeto la adquisición, el arrendamiento financiero, o el arrendamiento, con o sin opción de compra, de productos o bienes muebles?:",["Contrato de obras","Contrato de concesión de servicios","Contrato de suministro","Contrato de servicios"],2]
]);
O("25a",110,[
[20,"Según la Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía, señale cuál de las siguientes funciones NO es exclusiva del personal funcionario en la Administración de la Junta de Andalucía:",["Las funciones que impliquen la participación directa o indirecta en el ejercicio de las potestades públicas o en la salvaguardia de los intereses generales.","Las funciones atribuidas a personal funcionario en la legislación reguladora de determinados cuerpos, entre ellos a la especialidad de Agentes de Medio Ambiente del Cuerpo de Ayudantes Técnicos.","Las funciones que se atribuyen a los puestos de carácter instrumental correspondientes a las áreas de mantenimiento y conservación de edificios, equipos, instalaciones o vías públicas, artes gráficas, encuestas, protección civil y comunicación social.","La constatación de hechos que, de acuerdo con su normativa específica, tengan presunción de veracidad."],2]
]);
O("22a",110,[
[22,"¿Cuál de las siguientes opciones NO es una categoría del personal al servicio de la Administración de la Junta de Andalucía según lo recogido en el artículo 16 de la Ley 6/1985, de 28 de noviembre, de Ordenación de la Función Pública de la Junta de Andalucía?:",["Funcionarios","Estatutarios","Interinos","Laborales"],1,"Hoy rige la Ley 5/2023, de Función Pública de Andalucía","old"],
[23,"¿En qué situación se encuentran los funcionarios de carrera cuando sean designados miembros del órganos de gobierno de la Comunidad Autónoma de Andalucía, según lo indicado en el artículo 87 del Real Decreto Legislativo 5/2015, de 30 de octubre, por el que se aprueba el texto refundido de la Ley del Estatuto Básico del Empleado Público?:",["Servicio activo","Servicios especiales","Servicio en otras Administraciones Públicas","Excedencia"],1]
]);
O("25a",111,[
[21,"De acuerdo con el artículo 288 del Tratado Fundacional de la Unión Europea (TFUE), ¿cuál de las siguientes afirmaciones caracteriza correctamente a la Decisión?",["Tiene un alcance general. Es obligatoria en todos sus elementos y directamente aplicable en cada Estado miembro.","Obliga al Estado miembro destinatario en cuanto al resultado que deba conseguirse, dejando, sin embargo, a las autoridades nacionales la elección de la forma y de los medios.","Es obligatoria en todos sus elementos. Cuando designe destinatarios, solo será obligatoria para éstos.","Tiene carácter orientativo y carece de efectos jurídicos vinculantes para los Estados miembros."],2,"La primera opción describe el reglamento; la segunda, la directiva"],
[22,"De acuerdo con la normativa de la Unión Europea sobre la financiación de la Política Agrícola Común (PAC), señale cuáles son los dos Fondos que la sostienen:",["El Fondo Europeo de Desarrollo Regional (FEDER) y el Fondo Social Europeo (FSE).","El Fondo Europeo Agrícola de Desarrollo Rural (FEADER) y el Fondo Europeo de Desarrollo Regional (FEDER).","El Fondo Europeo Agrícola de Garantía (FEAGA) y el Fondo Europeo Agrícola de Desarrollo Rural (FEADER).","El Fondo Social Europeo (FSE) y el Fondo Europeo Agrícola de Desarrollo Rural (FEADER)."],2]
]);
O("22a",111,[
[16,"¿Cuáles son los actos jurídicos de la Unión Europea (en adelante UE) que se aplican de manera automática y uniforme en todos los países de la UE desde su entrada en vigor, sin necesidad de incorporación al Derecho nacional?",["Reglamentos","Directivas","Decisiones","Dictámenes"],0],
[24,"¿Cuál de los Tratados de la Unión Europea confirió nuevas competencias legislativas al Parlamento Europeo y lo puso en pie de igualdad con el Consejo de Ministerios para decidir qué hace la UE y cómo se gasta el dinero?:",["Tratado de la Unión Europea (TUE) / Tratado de Maastrich","Tratado de Ámsterdam","Tratado de Niza","Tratado de Lisboa"],3],
[25,"¿Qué fondo europeo financia proyectos de transporte y medio ambiente en países cuya renta nacional bruta (RNB) per cápita sea menor que el 90% de la media de la UE?:",["Fondo Europeo de Desarrollo Regional (FEDER)","Fondo Social Europeo (FSE)","Fondo de Cohesión (FC)","Fondo de Recuperación y Resiliencia (FRR)"],2]
]);
O("25a",112,[
[23,"De acuerdo con el artículo 39.3 del Texto Refundido de la Ley General de la Hacienda Pública de la Junta de Andalucía, como regla general, los créditos autorizados en los estados de gastos del Presupuesto de la Junta de Andalucía, sus instituciones, agencias y consorcios vincularán",["A nivel de sección presupuestaria y servicio, por grupos y económica a nivel de subconcepto.","A nivel de sección presupuestaria y servicio, por función y económica a nivel de concepto.","A nivel de sección presupuestaria y servicio, por programas y económica a nivel de artículo.","A nivel de sección presupuestaria y servicio, por grupos y económica a nivel de capítulo."],2],
[24,"De acuerdo con la Orden de 7 de julio de 2020, por la que se establecen los códigos y las definiciones de las clasificaciones económicas de los estados de ingresos y gastos del Presupuesto de la Comunidad Autónoma de Andalucía, y la Orden de 24 de mayo de 2024, por la que se dictan normas para la elaboración del Presupuesto de la Junta de Andalucía para el año 2025, ¿a qué corresponde la clasificación económica del gasto público con código 20400?",["Gastos corrientes en bienes y servicios. Arrendamientos de elementos de transporte.","Gastos de Personal. Retribuciones básicas del personal funcionario y estatutario de sanidad. Sueldo del Subgrupo C1 (Administración General).","Gastos financieros. Transferencias a las agencias públicas empresariales. A la Agencia del Medio Ambiente y Agua de Andalucía.","Transferencias de capital. A corporaciones locales. A ayuntamientos. Ayudas a entidades locales economía circular."],0,"El primer dígito es el capítulo: el 2 es gasto corriente en bienes y servicios"],
[25,"Según el artículo 89 del Texto Refundido de la Ley General de la Hacienda Pública de la Junta de Andalucía, señale cuál de las siguientes actuaciones NO se incluye en el control previo",["La fiscalización previa de los gastos y de las obligaciones de carácter presupuestario.","La comprobación material del gasto.","El control de las operaciones extrapresupuestarias.","El control ex post de la liquidación del presupuesto."],3]
]);
O("22a",112,[
[26,"De acuerdo con el artículo 94 del Decreto Legislativo 1/2010, de 2 de marzo, por el que se aprueba el texto refundido de la Ley General de la Hacienda Pública de la Junta de Andalucía, ¿a qué tipo de control están sometidas las agencias de régimen especial?:",["Control previo","Control financiero","Control financiero permanente","Auditorias"],2]
]);
O("25a",113,[
[26,"Según el artículo 3 de la Ley 12/2007, de 26 de noviembre, para la promoción de la igualdad de género en Andalucía, señale cómo se denomina la situación de discriminación múltiple en que una mujer padece formas agravadas y específicas de discriminación por razón de clase, etnia, religión, orientación o identidad sexual, o discapacidad",["Interseccionalidad.","Transversalidad.","Discriminación directa por razón de sexo.","Acoso múltiple por razón de sexo."],0]
]);
O("22a",113,[
[27,"Según el artículo 3 de la Ley 12/2007, de 26 de noviembre, para la promoción de la igualdad de género en Andalucía, ¿qué se entiende por acoso por razón de sexo?:",["La situación en que se encuentra una persona que sea, haya sido o pudiera ser tratada, en atención a su sexo, de manera menos favorable que otra en situación equiparable","La situación en que la aplicación de una disposición, criterio o práctica aparentemente neutros pone a las personas de un sexo en desventaja particular con respecto a las personas del otro, salvo que la aplicación de dicha disposición, criterio o práctica pueda justificarse objetivamente en atención a una finalidad legítima y que los medios para alcanzar dicha finalidad sean necesarios y adecuados","El comportamiento de tipo verbal, no verbal o físico de índole sexual realizado por el hombre contra la mujer, que tenga como objeto o produzca el efecto de atentar contra su dignidad, o crear un entorno intimidatorio, hostil, degradante, humillante u ofensivo, cualquiera que sea el ámbito en el que se produzca, incluido el laboral","El referido a comportamientos que tengan como causa o estén vinculados con su condición de mujer y tengan como propósito o produzcan el efecto de atentar contra la dignidad de las mujeres y crear un entorno intimidatorio, hostil, degradante, humillante u ofensivo, cualquiera que sea el ámbito en el que se produzca, incluido el laboral"],3,"Por orden, las otras son discriminación directa, discriminación indirecta y acoso sexual"]
]);
O("25a",114,[
[27,"De acuerdo con el artículo 45 de la Ley Orgánica 3/2007, de 22 de marzo, para la igualdad efectiva de mujeres y hombres, señale cuál de los siguientes supuestos es INCORRECTO respecto a la obligatoriedad de las empresas a elaborar y aplicar un plan de igualdad:",["Cuando la autoridad laboral hubiera acordado en un procedimiento sancionador la sustitución de las sanciones accesorias por la elaboración y aplicación de dicho plan, en los términos que se fijen en el indicado acuerdo.","En el caso de las empresas de menos de cincuenta trabajadores, es obligatorio en todo caso si existe una mayoría de más del 60% de hombres.","Cuando así se establezca en el convenio colectivo que sea aplicable.","En el caso de las empresas de cincuenta o más trabajadores."],1],
[28,"Según el artículo 3 de la Ley 13/2007, de 26 de noviembre, de medidas de prevención y protección integral contra la violencia de género, ¿cuál de las siguientes manifestaciones NO tiene la consideración de actos de violencia de género?",["El acoso sexual, entendiendo por tal los comportamientos de tipo verbal, no verbal o físico de índole sexual realizados por el hombre contra la mujer, que tengan como objeto o produzcan el efecto de atentar contra su dignidad, o crear un entorno intimidatorio, hostil, degradante, humillante u ofensivo, cualquiera que sea el ámbito en el que se produzca, incluido el laboral.","El matrimonio precoz o forzado, entendido como un matrimonio en el que no haya existido un consentimiento libre y pleno de la mujer para su celebración, bien porque haya sido fruto de un acuerdo entre terceras personas, ajeno a la voluntad de aquella, bien porque se celebre bajo condiciones de intimidación o violencia o porque no se haya alcanzado la edad prevista legalmente para otorgar dicho consentimiento o se carezca de capacidad para prestarlo, incluso si en el momento de la celebración no se hubiera procedido a su incapacitación judicial.","La violencia derivada de conflictos armados, incluyendo todas las formas de violencia posible: asesinato, violación, embarazo forzado, aborto forzado o esterilización forzosa, entre otras.","El impago de la pensión de alimentos fijada en sentencia de divorcio, cuando no vaya acompañado de coacciones o intimidación ni responda a un propósito de sometimiento por razón de género."],3],
[29,"Según el artículo 7 bis de la Ley 13/2007, de 26 de noviembre, de medidas de prevención y protección integral contra la violencia de género, ¿cuál es el órgano colegiado, de composición interdepartamental, con participación administrativa y social y funciones asesoras y de evaluación de las políticas y medidas tomadas para prevenir y combatir todas las formas de violencia incluidas en dicha Ley, procediendo a su análisis y difusión?",["El Observatorio Andaluz de la Violencia de Género.","El Instituto Andaluz de la Mujer.","La Comisión Interdepartamental para la Igualdad de Mujeres y Hombres.","El Consejo Andaluz de Participación de las Mujeres."],0]
]);
O("22a",114,[
[28,"Según el artículo 3 de la Ley 13/2007, de 26 de noviembre, de medidas de prevención y protección integral contra la violencia de género, ¿cuál no es un tipo de violencia de género?:",["Física","Sexual","Económica","Vicaria"],3,"Los tipos son física, psicológica, sexual y económica. La vicaria es una manifestación (art. 3.4)"]
]);
O("25a",115,[
[30,"Según el artículo 6 de la Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía, señale cuál de los siguientes NO figura como uno de los principios básicos establecidos",["Principio de no discriminación tecnológica.","Principio de utilidad.","Principio de responsabilidad.","Principio de eficiencia."],3]
]);
O("22a",115,[
[29,"Según el artículo 2 de la Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía, ¿qué se entiende por publicidad activa?",["Los contenidos o documentos, cualquiera que sea su formato o soporte, que obren en poder de alguna de las personas y entidades incluidas en el presente título y que hayan sido elaborados o adquiridos en el ejercicio de sus funciones","La obligación de las personas y entidades a las que hacen referencia los artículos 3 y 5 de hacer pública por propia iniciativa, en los términos previstos en la presente ley, la información pública de relevancia que garantice la transparencia de su actividad relacionada con el funcionamiento y control de su actuación pública","Posibilidad de acceder a la información pública que obre en poder de las entidades sujetas al ámbito de la presente ley con seguridad sobre su veracidad y sin más requisitos que los establecidos en la misma y en la normativa básica estatal","Dirección electrónica disponible a través de redes de telecomunicaciones cuya titularidad, gestión y administración corresponde a la Administración de la Junta de Andalucía, que tiene por objeto poner a disposición de la ciudadanía toda clase de servicios e informaciones relacionadas con la Comunidad Autónoma de Andalucía de manera totalmente gratuita, de acuerdo con lo dispuesto en la normativa reguladora de la información y atención a la ciudadanía y la tramitación de procedimientos administrativos por medios electrónicos"],1],
[30,"Según lo indicado en el artículo 43 de la Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía, el Consejo de Transparencia y Protección de Datos de Andalucía se relaciona con la Administración de la Junta de Andalucía a través:",["Del Parlamento","De la Consejería de la Presidencia","Del Consejo de Gobierno","De la Cámara de Cuentas"],1]
]);
