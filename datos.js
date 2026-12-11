// Contenido de la exposición. Para corregir o ampliar textos, edita solo este archivo.
//
// Cada lona:
//   img       foto de archivo (fotos/aNN.jpg)
//   hecha     dónde se hizo la fotografía
//   lona      dónde está colgada hoy
//   historia  texto largo de la foto (lo que manda Carla). Separa párrafos con una línea en blanco (\n\n).
//   personas  de izquierda a derecha:
//               nombre     cómo se la conocía en el pueblo
//               casa       la casa a la que pertenecía, tal y como se dice: "de Caldas", "del Carpintero"...
//               apellidos  si se conocen
//               pos        [x, y] en % sobre la foto, para poner su número encima (opcional)
//   direccion dónde está colgada la lona (la dio Cristina el 2026-12-10).
//   nota      texto bajo «Quién aparece» (p. ej. alguien sin identificar). Cada persona puede llevar también «nota».
//
// La posición de cada lona en el plano está en "puntos" de plano.js (mismo orden que aquí).

window.EXPO = {
  titulo: "Lo silenzio que conta",
  pueblo: "Coscojuela de Fantova",
  pregunta: "¿Qué sería de los lugares sin su gente?",
  manifiesto: [
    "Si empezáramos a crear una lista con los elementos que creemos que hacen que un pueblo sea considerado como tal, ésta, seguramente, sería infinita. No nos podríamos olvidar de las tradiciones, de los caminos, ni de los lugares singulares o los oficios que se practicaban.",
    "Pero el elemento principal e indispensable son las personas. Aquellas que llenaron las casas e hicieron de estas cuatro calles su hogar.",
    "En estas lonas hemos querido recoger y recordar aquella cotidianeidad que hoy en día resulta cada vez más difícil de identificar, con la esperanza de que sea más fácil no olvidar de dónde venimos."
  ],
  creditos: "Fotografías del archivo histórico del pueblo, la mayoría de Antonio Buil (FotoNosotros), recopiladas con la colaboración de las vecinas y vecinos.",
  organiza: "AAVV de Coscojuela de Fantova",
  instagram: "losilenzioqueconta",
  // Dirección pública de la web. Los QR y las vistas previas de WhatsApp apuntan aquí:
  // si cambia, vuelve a ejecutar herramientas/publicar.py y reimprime los QR.
  web: "https://quecontalosilenzio-lang.github.io/",
  borrador: true,   // pon false al publicar la versión definitiva

  // Casas rotuladas en el plano: número de edificio (se ven todos abriendo la web con ?edificios al final) y nombre de la casa.
  // Las tres primeras salen de los textos de las lonas (la lona está colgada en su fachada); faltan las demás.
  casasPlano: [
    { edificio: 61, casa: "Josepaguilar" },
    { edificio: 41, casa: "Chorche" },
    { edificio: 3,  casa: "Jacinto" }
  ],

  // Textos del proyecto publicados en Substack (losilenzioqueconta.substack.com), copiados tal cual. Copia: herramientas/fuentes/substack-textos.md
  substack: "https://losilenzioqueconta.substack.com/",
  textos: [
    {
      "titulo": "Lo silenzio que conta",
      "firma": "Javi Giral y el equipo del proyecto",
      "fecha": "21 de abril de 2026",
      "url": "https://losilenzioqueconta.substack.com/p/lo-silenzio-que-conta",
      "parrafos": [
        "Me miro en ixos libros e no trobo garra parola d’a mia yaya.",
        "Totas ixas charradas plenas de sabiduría no i son escritas en garra libro ni en garra enziglopedia.",
        "Ixos ratos debant d’o fogaril, cuan nos asentábanos a ascuitar-la… ixo sí que yera aprender.",
        "Ella nunca no fue t’a universidat, pero yera más sabia que toz ixos mayestros que dicen que l’esito ye fer diners.",
        "Ella yera tradizión, yera esperenzia, yera valors… e yera luita en silenzio.",
        "Nunca no deciba cosa, pero nunca no deixaba de cudiar-nos.",
        "Nunca no deixaba d’amostrar-nos, sin fer rudio, como han feito siempre as mullers d’os nuestros lugars.",
        "Agora ella ya no i está…",
        "pero encara bi ha un silenzio que conta.",
        "Iste ye o nuestro homenache a las mullers grans de Coscojuela.",
        "- Javi Giral, hijo de Coscojuela.",
        "Lo silenzio que conta es un proyecto que nace en el marco de Reenfoca Agenda 2030 y que se basa en la recuperación de la memoria visual y oral de Coscojuela de Fantova con enfoque comunitario, intergeneracional y de género.",
        "Somos hijas e hijos, nietas del pueblo, personas que aparecieron un día por allí, se enamoraron de lo lugar y ahora són una más. Cada una aporta un punto de vista distinto, ideas, lenguas y modos de escribir, por eso encontraréis diferentes huellas en el mismo camino.",
        "Creemos que todo saber es importante y por eso, decidimos que queríamos salvaguardar de algún modo todo aquello que nos ha hecho ser como somos y llegar a donde estamos. Honrar las raíces recopilando la mayor cantidad de información posible. Y la lengua, que se olvida, se ridiculiza y se deja de usar. Pues la vamos a recuperar todo lo que podamos.",
        "Hemos hecho entrevistas a diferentes personas del pueblo y les hemos preguntado sobre diferentes cosas. Cuando leímos el guión pensamos que estaba bastante completo pero… qué equivocadas estábamos! A pesar de recopilar muchísima información, nos siguen saliendo nuevos temas sobre los que queremos saber más cosas; las olivas, la siega, la vendimia, tradiciones, juegos… Todas aquellas cosas que formaban parte del dia a dia de la gente de lo lugar y que fueron cambiando con el tiempo y al final desapareciendo.",
        "Con estos escritos queremos recuperar todo eso y compartirlo con vosotros y con las personas que han aportado sus palabras y recuerdos para que esto fuera posible.",
        "Todavía no tenemos muy claro el formato; si haremos artículos, si escribiremos en primera persona, o en tercera… Lo que sí tenemos claro es que queremos escribir sobre nuestros antepasados, sus costumbres, su forma de vivir. Y honrarlos haciendo que su sabiduría no se pierda.",
        "Mi tía me dijo que llegábamos tarde, que ya quedan pocos mayores que se acuerden de todas esas cosas, que teníamos que haber hecho esto antes. Y razón no le falta, pero tampoco perderemos la oportunidad que todavía tenemos.",
        "Así que, bienvenius ta iste viache a lo pasau."
      ]
    },
    {
      "titulo": "Mujeres, agüelas, madres",
      "firma": "Merche Salamero Castro",
      "fecha": "13 de mayo de 2026",
      "url": "https://losilenzioqueconta.substack.com/p/mujeres-aguelas-madres",
      "parrafos": [
        "De chicota, a l’ora de dormir, la mía agüela Paca me contaba lo cuento de “Marieta estoy en la primera escalereta”. Pasado lo miedo, la leyenda - no olvidemos que en todas las partes hay algo de verdad - de dónde veniba lo nombre de lo nuestro pueblo.",
        "Prencipiaba asinas: “ En lo monte Cillas, en la redolada de l’ermita del Socorro, estaba lo lugar de Fantova feba muitas añadas, pero por los tiempos de Maricastaña vino una peste, muriendo todos sus habitantes, excepto una agüela con la nieta y un agüelo con lo nieto. Metieron lo poco que teneban en las alforjas y cuevanos, agarraron lo burro y llegando a las faldas del monte Pisa decidión quedásene y llamar a lo nuevo lugar Coscojuela y para no olvidar de donde veniban, añadieron de Fantova.”",
        "Para mí es leyenda, para l’agüela Paca verdad, que asinas se lo abeban contado los suyos agüelos.",
        "Hecha esta pequeña introducción tengo que decir y afirmar que las mujeres de Coscojuela, desde esta primera agüela y nieta, han sido cruciales para el sostenimiento de la casa, el campo y la familia, aunque nunca han tenido su reconocimiento y valor.",
        "Sencillamente han sido silenciadas y olvidadas durante siglos.",
        "Nunca han gozado del pedestal que merecían y merecen.",
        "Mujeres, agüelas, madres que nos enseñaron a no desprendernos de nada porque todo fa onra, que zurziban mantas d’olivas, calzons, debantals, sayas, enaguas y lo que no teneba solución pa zarrios.",
        "Mujeres, agüelas, madres que nos han dejado las falsas con enseres que hoy miramos y pensamos: ¿ixo pa que lo farían servir?. En casa de mi madre todavía está l’aventador, lo caldero, cabezals de fierro de camas que mi madre nunca ha visto paradas, cuezos, lo brasero, cañizos, alforjas y un sin fin de trastes y potras que me hablan de vidas sencillas, humildes. Vidas de pueblo. De comunidad.",
        "Mujeres, agüelas, madres que entrecababan huertos, iban a por agua a la fuente, cudiaban enfermos - fuesen família o no -, esgarrapaban marguins pa fer yerba pa los conejos que llevaban bajo lo brazo y en l’otro l’encendallo para, al llegar a casa, fer fuego en lo fogaril y colgar en los cremallos l’olla.",
        "Y todo ésto sin chemecar.",
        "Mujeres, agüelas, madres que enterraron hijos, maridos, hermanos y pasaron a ser un punto negro.",
        "Mujeres, agüelas, madres que nunca atrancaban las puertas de casa por si alguno precisaba ayuda. Lo que abeba se compartiba, ya fuese comida u aparejos de monte.",
        "Mujeres, agüelas, madres que nacieron siendo resilientes ignorando el significado y la existencia de esta palabra.",
        "Mujeres, agüelas, madres que en lo suyo tozuelo soniaban ser como los esparveros, gurrions, petred, golondrinetas y así contrarrestar su nula libertad e independencia.",
        "Mujeres, agüelas, madres que nos han enseñado y enseñan, con amor y respeto, de dónde venimos, lo que somos o deberíamos ser: humildes, descendientes de labradoras. Que somos pueblo.",
        "Y yo, generación con voz propia, como mujer, agüela, madre, quiero agradeceros y reconocer públicamente vuestro sacrificio, esfuerzo y entrega POR y PARA los demás.",
        "A mis bisagüelas: Elena Ribera, Serafina Cosculluela, Ángela Juste y Leonor Mora.",
        "A mis agüelas: Dolores Subías y Paca Maestro.",
        "A mi madre: Angelina Castro, última en su linaje de labradoras.",
        "Y a todas las que fuisteis antes para que yo, hoy, esté aquí en esta tierra que siempre será vuestra."
      ]
    },
    {
      "titulo": "Banderines y pasodobles",
      "firma": "Carla Duatis Salamero",
      "fecha": "1 de junio de 2026",
      "url": "https://losilenzioqueconta.substack.com/p/banderines-y-pasodobles",
      "parrafos": [
        "El otro día, hablando con mi prima Leyre mientras dábamos vueltas bailando un pasodoble, llegamos a la conclusión de que somos la última generación que llegó a vivir las fiestas del pueblo en la plaza de manera consciente.",
        "Y puede que nuestros recuerdos todavía no tengan la misma importancia que los de nuestras abuelas, pero de un modo u otro, también son historia del pueblo.",
        "Nosotras no vivimos los años en los que las semanas previas a las fiestas se encalaban las casas y se llamaba al colchonero de Naval para que lo dejara todo listo. Tampoco íbamos a los hornos a cocer los bizcochos que se hacían específicamente para las fiestas y tampoco hemos bailado en la placeta de la iglesia.",
        "Pero nosotras sí que vimos la plaza adornada con banderines y a las mujeres del pueblo barrer para que estuviera limpia para el baile.",
        "Vivimos que Teresa de la Plaza nos preguntara si ya subíamos a bailar cuando pasábamos por delante del escalón gigante en el que se sentaba, justo al lado de la puerta de su casa.",
        "Vimos a orquestas que traían trajes y luces de colores y vimos a Pepe de Raso bailar todas las rancheras mientras nosotras nos peleábamos por bailar con Manuela.",
        "Yo no tengo ni idea de cómo era el bar que recuerda mi abuela en casa Valero, pero sí recuerdo cómo era el que yo entraba. Siempre lleno de risas y gente entre la que te tenías que abrir paso para poder comprarle chuches a Víctor.",
        "Y la incertidumbre de si se haría el baile o no porque daban lluvias. Y el tener que cancelar a media canción porque caían cuatro gotas. Llegar a casa y oír que la orquesta volvía a tocar. Creo que no ha vuelto a llover ningún año por la noche desde que se hace el baile en las escuelas bajo techo.",
        "Ya no venía la familia de otros pueblos a quedarse en casa, pero sí que venían a comer y cenar. Se llenaba el comedor de tablones para que cupiésemos todos y al día siguiente los cargaban en el Patrol de mi tío para llevarlo todo al Socorro.",
        "Recuerdo ver a mi abuela y a mis tías hablar con gente en la ermita; era y es el evento del año en el que gente a la que ves poco se reúne en el mismo espacio-tiempo y se produce una simbiosis increíble en la que nos ponemos al día hablando como si nos hubiéramos visto la semana anterior.",
        "Preparaban a la Virgen, estaban en la misa y luego desaparecían: se iban a la carrasca a preparar la comida, porque otras tradiciones no, pero la de comer en exceso se conserva.",
        "Yo no sé cómo era el ambiente en las otras carrascas, pero en la nuestra, en cuanto se sacaba el poncho, se cantaba. Y si eras menor de 6 años, encima de la mesa.",
        "Tengo una imagen mental nítida de alguno de los últimos años en los que comimos todos a la sombra; veo a mi abuelo sentado junto a Echevarría, los dos cantando, y a mi tío enfrente riendo. A mi tía Nuri de pie con la mano en la cadera y la pinza de dar la vuelta a la carne en la otra, mirándolos, y a mi abuela sirviendo el melocotón con vino en los vasos.",
        "El baile del domingo era muy distinto. En casa subíamos aunque estuviéramos cansados, había que hacer bulto en la plaza porque la mayoría de gente ya se había ido del pueblo. A mi me gustaba porque yayo me sacaba a bailar.",
        "¿Cómo no me van a gustar los pasodobles si era lo único que bailaba con él?",
        "Y pensándolo bien, todas las tradiciones que recuerdo con cariño, siempre tienen a una persona detrás que las mantiene.",
        "Y las mantiene para que el esfuerzo que puso una persona anteriormente no caiga en el olvido. Y no es bonito eso? Recordar a los que estuvieron con el simple gesto de bailar un pasodoble.",
        "Porque yayo y Manuela ya no están, pero los bailan todos conmigo."
      ]
    },
    {
      "titulo": "Ni olvido, ni perdón",
      "firma": "Merche Salamero Castro",
      "fecha": "18 de julio de 2026",
      "url": "https://losilenzioqueconta.substack.com/p/ni-olvido-ni-perdon",
      "parrafos": [
        "Naciste en Salas Altas en el año 1.905 en casa “Martínjuan”.",
        "El mismo año que nació Federica Montseny.",
        "Tu infancia y adolescencia, intuyo, sería como la de todas las mujeres desde que el mundo es mundo, con una gran excepción: ir a la escuela. El resto seguía inalterable en el transcurso de la vida rural: IR A MISA, apagentar el ganado, llevar la comida al monte para los hombres, torcer esparceta, CALLAR, jugar a las tabas, coger olivas del suelo, ir a por agua, SUFRIR EN SILENCIO, engavillar, coger gorrotillas, OBEDECER, coser, bordar y remendar, jugar a las carpetas, IR AL ROSARIO, vendimiar, SER SUMISA, lavar la ropa, SER INVISIBLE, la huerta, cocinar, hacer conservas …, A DECIR AMÉN.",
        "Con los quehaceres aprendidos y comportamiento asumido llegó el momento de marchar a otro lugar. ¿Fue decisión tuya?. Lo dudo.",
        "Creo que tus padres anhelaban un futuro mejor para tí.",
        "Puesto de trabajo: cocinera en un hospital psiquiátrico, que por aquel entonces eran llamados de otra manera.",
        "¿Cuántos años tenías cuando te fuiste del lugar que te vió nacer y cuánto duró tu gran aventura?. Lo desconozco.",
        "¿Cuándo regresaste?. No lo sé pero sí por qué.",
        "¡Barcelona!.",
        "Siento las mariposas de tu estómago en el mío al oír el nombre.",
        "Siento el asombro de tu primera vez al contemplar el mar, inspirar su olor, saborear su sal.",
        "Siento la brisa de semilibertad al rozarte paseando por sus calles, pagando un helado con TU dinero, yendo en tranvía.",
        "Siento tu alegría al descubrir que más allá del cuplé, las jotas y la copla, existe el charlestón y su moda.",
        "Y siento tu perplejidad por las huelgas, manifestaciones y ante los primeros pasitos de mujeres feministas para que otras mujeres abrieran los ojos y su mente.",
        "Abuela, ¿tuviste el tiempo suficiente para vivir todo ésto y más?.",
        "Deseo que sí.",
        "Yo, empiezo a vislumbrar nubes negras en el horizonte y tú no lo sabes.",
        "-”Mándale una carta a la zagala y dile que vuelva, que l'emos apalabrao con un heredero”-.",
        "Hoy nos escandalizamos pero así era.",
        "Sin opción a réplica.",
        "¿Os conocíais con el abuelo?. Probable que sí. Tenía dos hermanas casadas en Salas Altas.",
        "Te casaste en 1.933.",
        "Tú tenías 28 años o los ibas a cumplir.",
        "José 30 o los iba a cumplir.",
        "¡Viva la República!.",
        "¡Ni amos, ni patrón!.",
        "Te recibieron:",
        "Tu suegro, con todas las llaves de la casa: despensa, bodega, granero, cuarto del aceite, etc., en su bolsillo, llevándolas hasta el día de su muerte en 1.949 con 89 años,",
        "Y tu cuñada, mayor que tu marido, se fue de casa en el año 1.948 al contraer nupcias.",
        "No hablaré de tu cuñada, mi tía.",
        "Sólo saboreaste tres años de semilibertad …",
        "En 1.935 fuiste madre por primera vez. ¿Cuánto duró TU felicidad?.",
        "Nada.",
        "Murió a los pocos días de nacer.",
        "El 4 de febrero de 1.936 volviste a ser madre por segunda vez de mellizos: Adolfo y Rodolfo, mi padre.",
        "La madre naturaleza te premió con dos.",
        "Tu nombre es Dolores.",
        "Fiel reflejo, tu nombre, del resto de tu vida.",
        "Doce días después de nacer tus hijos, el 16 de febrero, están convocadas las elecciones generales ganando el Frente Popular.",
        "El 18 de julio comienza la guerra civil.",
        "Ya sabes que entre estas dos fechas, en Coscojuela, han habido cambios:",
        "Se ha colectivizado el campo y la moneda ha sido sustituída por vales. La calle Mayor ahora se llama 14 de Abril y tenemos una placeta llamada Libertad. Germán Tornil, el cura, fue *”invitado a marchar” el mismo día de las elecciones alojándose en el Grado. Hay un nuevo alcalde y Miguel Blasco Balfangón, valenciano, es secretario en el ayuntamiento. Blasco, ha formado un comité revolucionario, se han requisado las armas que hay en las casas y quemado el retablo de la iglesia junto con misales, santos y ornamentos religiosos, incluso los particulares de todas las casas del lugar.",
        "Los hechos que acontecieron los días 26 de julio y 3 de septiembre no los voy a relatar. En las guerras quien más pierde son las mujeres. Lo leí hace poco y es verdad.",
        "Días después del 3 de septiembre, el que será compañero del abuelo en penurias y adversidades durante muchos años y como **”cabeza dirigente de la operación anti comité, convoca a todo el pueblo para ir en manifestación hasta la puerta del comité y cárcel -casa Pano- para exigir la libertad de todos los detenidos que de inmediato es concedida” y para evitar que hubieran más enfrentamientos, el día 12 de septiembre ***5 vecinos republicanos, entre ellos tu marido José y su compañero, deciden ir a Barbastro para pedir al comité central sustituya el del pueblo.",
        "La preocupación ha subido de nivel, ahora empieza tu CALVARIO.",
        "José ya no llega a casa.",
        "El compañero y él se dan cuenta que si ponen un pie en el pueblo serán fusilados por el comité.",
        "Deciden esconderse en el monte.",
        "¿Quién te avisó?. Yo no lo sé.",
        "Tienen recursos, son hábiles cazadores. De tanto en tanto, la tía que vive en Costean y la hermana del compañero les llevan un puchero de judías.",
        "Más de una, dos y tres veces cambian de sitio. Alguien se ha ido de la lengua.",
        "Hablando de lengua,",
        "CHAFARDERA/O:",
        "Persona que habla de otras con malas intenciones. Cotilla, chismosa, calumniadora, RUIN, lengüilarga, cizañera.",
        "Diccionario de la lengua española.",
        "En los pueblos se habla mucho …",
        "Tú lo sabes mejor que nadie abuela y las tienes, son tres, al lado de casa.",
        "NUNCA JAMÁS te preguntaron si necesitabas ayuda, consuelo, compañía, apoyo, protección, amparo.",
        "Están muy ocupadas afilando su lengua …",
        "El abuelo y el compañero de vez en cuando, por la noche, van al pueblo para estar tiempo con la familia. Desde la salida del sol hasta el ocaso se esconden en la falsa de sus casas. Cuando huelen “peligro” se van al monte otra vez.",
        "Así estuvieron desde el 12 de septiembre de 1.936 hasta pasado el 1 de abril de 1.939 que Paquito dijo: Espaaañoooles …",
        "31 MESES, o lo que es lo mismo 2 años y 7 meses.",
        "Tu tercer alumbramiento fue en 1.938.",
        "Una hermosa niña, Luceta.",
        "Y tu marido, mi abuelo, por el monte.",
        "Tus niños. Tu refugio.",
        "El campo, desde 1.936 que José está escondido, labrar, segar, coger olivas, almendras, vendimiar, etc.., lo trabaja/te ayuda el cuñado de José que vive en Salas Altas en casa Español y lo seguirá haciendo hasta enero de 1.943.",
        "En 1.939 nació Asunción. Cuánta alegría entre tantas penas, problemas, angustias, desvelos y zozobras.",
        "Y la felicidad, como ya es habitual, dura muy poco en casa.",
        "Desde que Paquito se ha auto nombrado salvador de la patria los del tricornio se pasean a sus anchas por las casas y el campo.",
        "Buscan ROJOS por todos los sitios y pueblos.",
        "Tienen listas interminables.",
        "Dicen que se los llevan de paseíllo.",
        "Estar por el monte empieza a ser peligroso.",
        "El compañero y José deciden que ha llegado la hora de esconderse cada uno en su casa y cruzan los dedos.",
        "Circula el rumor, hace un tiempo, que los dos se han exiliado a Francia como algunos del comité revolucionario a principios de 1.939.",
        "Y tú recibiendo palizas constantes de la guardia civil para que delates a José.",
        "PUEBLOS PEQUEÑOS, GRANDES INFIERNOS.",
        "Las tres vecinas no ¿oían? las palizas pero sí vieron que estabas embarazada de 7 meses y tu marido, según ellas, en Francia.",
        "Así te ayudaron …",
        "No fuiste a la cárcel por ROJA.",
        "No te fusilaron.",
        "No te cortaron el pelo y pasearon por las calles por ser mujer de ROJO.",
        "Te difamaron.",
        "José se entregó a los mismos que te pegaban el 15 de noviembre de 1.940.",
        "Su compañero también, el mismo día.",
        "¿Lealtad y solidaridad hasta el final?.",
        "ROTUNDAMENTE SÍ.",
        "José y su compañero entran en prisión preventiva -convento de Las Capuchinas, Barbastro- el 17 de noviembre de 1940.",
        "El 31 de enero de 1941 nace tu hija Nuria con tu marido en la cárcel en espera de juicio.",
        "Y tú con 36 años estás a cargo en casa Chorche de tu suegro de 80 años, tu cuñada de la que no hablo, Adolfo y Rodolfo 4 años, Luceta 2, Asunción 1 y una recién nacida.",
        "No creo que tengas tiempo para un ataque de ansiedad o depresión.",
        "Ahora que los dos zagaled ya tienen 4 años, para aliviar tu trabajo, algunos días se van a casa de Trinidad a cenar y pasar la noche. Irán muchas veces. Mayor, viuda y pobre entre las pobres. ¡Gracias infinitas Trinidad!.",
        "El 11 de febrero de 1.941 se celebra el primer juicio en Barbastro siendo condenado el abuelo a 12 años y 1 día por auxilio a la rebelión. Es imposible que ese día no te quedaras sin aliento y se nublara tu vista.",
        "El 10 de julio de 1.942 se celebra un nuevo juicio en Zaragoza conmutando la pena a 6 años y 1 día.",
        "El 31 de diciembre de 1.942 sale en ¿libertad? condicional con la orden de fichar todos los meses en su ayuntamiento.",
        "José llega a casa prácticamente sordo por las palizas en la cárcel y fumador.",
        "Adolfo y Rodolfo 6 años, Luceta 4, Asunción 3, Nuri 1, José 39 y tú 37.",
        "El 11 de noviembre de 1.946 se da por extinguida su libertad condicional y condena.",
        "¿Una?, grande y ¿libre?.",
        "Vosotros sólo podéis sobrevivir callados.",
        "Pasan los días, pasan los años.",
        "No te encuentras bien desde hace mucho tiempo. A base de tisanas vas tirando. Entre “ahora me encuentro mejor” y “a ver mañana” te llevan al hospital de Huesca.",
        "El 31 de julio de 1.952 a los 46 años nos dices adiós.",
        "Tu adiós no evitó que Luceta, tu hija de 15 años, diez meses después, el 28 de mayo de 1.953, también nos dijera adiós.",
        "El único dolor que la vida no te dió.",
        "Cuando no haya supervivientes que puedan contar lo que allí ocurrió, estarán sus hijas, estarán sus nietas.",
        "In Memorian,",
        "A mis bisabuelas,",
        "Ángela madre de ROJO y Elena que vió como, cuatro de sus seis hijos varones, marcharon a la guerra. Dos estuvieron en campos de concentración, uno de ellos de la 5ª del biberón -José y Joaquín-. Paco volvió antes de acabar la guerra con tuberculosis falleciendo poco después en casa y Antonio, que descansa en una fosa común o cuneta como muchos otros desaparecidos.",
        "A mi abuela Paca hermana y cuñada de ROJOS.",
        "Lo silenzio que conta …",
        "Bibliografía: */**/*** José María Azpiroz Pascual. Del espejismo de la revolución a la venganza de la victoria. Guerra y posguerra en Barbastro y el Somontano 1936-1945. Pregunta ediciones 2.018."
      ]
    },
    {
      "titulo": "15 de octubre",
      "firma": "",
      "fecha": "15 de octubre de 2026",
      "url": "https://losilenzioqueconta.substack.com/p/15-de-octubre",
      "parrafos": [
        "Te despiertas; a veces no esperas a que cante el gallo, tu ritmo circadiano es más efectivo. O la lista mental de las cosas que hay por hacer, quien sabe. No hay despertadores, pero nunca llegas tarde. El día que te despierta el gallo seguro que piensas que ojalá fuera guiso. Te has dado la vuelta algún día para seguir durmiendo?",
        "Te vistes a oscuras, sin molestar y vas a recordar a los mayores, a los niños, a los enfermos de casa. Coges los cántaros y a por agua. Agua para lavarse la cara, las manos, para fregar, para cocinar, para la colada. Te lavas la cara en la fuente, un momento para tí, nimio, minúsculo y vuelves a casa, hay mucho por hacer.",
        "Levantas a los críos, los vistes. Ayudas a los mayores a salir de la cama. Recuerdas a los enfermos. Siempre servicial. Con tantas mujeres en casa a veces te libras de cocinar, pero entonces haces camas, escobas la habitación, las alcobas. La casa está en marcha, cada persona con su tarea.",
        "Hoy vas al lavadero, hoy tocan sábanas. Lo cargas todo en el cesto y te lo pones encima de la cabeza, alguien se habrá llevado la mula. A mitad de camino ya no sientes las cervicales. Llegas, saludas y sumerges la ropa en el agua fría. Sabes que después se te cortarán las manos, pero aprietas los dientes y frotas las manchas un poco más fuerte. Queda poco jabón, tendrás que hacer más pronto y repasas mentalmente la cantidad de aceite recogido. Si esperas otra semana te dará para 12 pastillas en vez de 6, habrá que alargar esta.",
        "Hoy en el lavadero no habían muchas mujeres pero todas llevabais una cara parecida. No le has comentado a ninguna lo cansada que estás. Todas lo estáis pero no se dice, para qué, siempre hay alguna que está peor que tú y te hace sentir mal. Como si estar cansada y sentir que no puedes más fuera malo. Porque todas las mujeres antes que tú han hecho lo mismo y ojo, que años atrás era todavía peor, que no tenían tantas facilidades. Pero a tí eso te da igual, tú estás cansada ahora y te duele la espalda hoy y se te cortarán las manos de camino a casa con el viento.",
        "Recoges, vuelves a casa, sigues con tu día. Sigues con la colada porque ahora tienes que pasar la ropa blanca por la mezcla de agua caliente y cenizas para que todo quede bien blanco. Colocas, cuelas y vuelves a empezar hasta que te parece que está todo bien níveo. Después cargas la mula y vuelves al lavadero, porque ahora se tiene que aclarar todo. ¿Cuántas horas llevas tocando la misma ropa, sintiendo que se te cuartea la piel? Ni lo sabes. Sumerges, aclaras, aprietas, escurres. Una sábana menos, te queda todo el resto. Ya no están las mismas mujeres. Las de ahora hablan del baile del domingo; quién bailó con quién. Tú ya no vas, cuando eres madre ya no puedes hacer estas cosas. ¿Cuánto hace que no sales? No lo sabes, siempre hay algo productivo que hacer.",
        "Preparas la mula, vuelves a casa, toca tender. Llegas, extiendes la ropa, subes, recuerdas a los abuelos, a los niños, a los enfermos. Comes algo, poco. Te has sentado en algún momento en lo que va de día? No te suena.",
        "Hay que ir a la huerta. Alguno de tus hijos te acompaña. Te explica qué ha hecho en el colegio y con quién ha jugado. Tú nunca hiciste eso, te pusieron a cuidar familiares enfermos muy pronto. Y luego te casaste. Y luego tuviste hijos. Después tendrás nietos. Y siempre hay algún enfermo que cuidar entre medio. No existe ningún tipo de oportunidad para que se te olvide cómo hacerlo. Siempre hay que cuidar de alguien. Pero, ¿Quién te cuida a ti?",
        "Llegáis a la huerta, recolectáis, volvéis. Recuerdas a los mayores, a los otros niños, a los enfermos. Cenáis. Te sientas por primera vez en todo el día. Nadie te pregunta qué has hecho hoy. Se da por supuesto que has estado ocupada. En el rato entre cenar y dormir escoscais almendras. Te duelen las manos pero no se puede estar ociosa.",
        "Ayudas a poner pijamas a los mayores, a los niños, a los enfermos y cuando todos se meten en la cama, tú vuelves a la cocina. Hay que fregar los platos y los cacharros.",
        "Vuelves a sumergir las manos en agua. Tienes la sensación de que se te va a caer la piel a tiras. Pero sabes que no sucederá. Sangrarán después, pero todavía no. Respiras hondo y el consuelo que tendrías que sentir al pensar que todas estáis igual, no llega. Qué pasaría si todas pararais? El eje del mundo se rompería. Quizá así os reconocerían el mérito de algo. De mientras solo os ignoran, porque todo lo que hacéis parece que no tenga importancia. Aunque sea lo que sostiene todo lo que se conoce. Suspiras, terminas, aún hay cosas por hacer. Frotas las cadieras, friegas el suelo. Te vas a la cama.",
        "Mañana hay que bajar al monte a trabajar, aunque a vosotras os dicen que ayudáis. No entiendes porqué esa diferencia si le dedicas el mismo esfuerzo que los hombres.",
        "Te dolerán las manos pero hay que faenar. Siegas cuando toca, tiras almendras, recoges las olivas, trenzas esparceta. Y te ocupas de la casa. Y de la gente que vive en ella. Y de los animales. Pero no hables, no opines, no te quejes, que es lo que te toca.",
        "No me hace falta corroborarlo en ningún lado, estoy convencida de que el día a día de mis bisabuelas era así. Y el de mi tía. Y el de mi abuela antes de emigrar a Barcelona. Y el de todas las mujeres nacidas y crecidas en pueblos.",
        "Alguna vez alguien les dijo que eran listísimas? No listas de leer libros; listas de saber desenvolverse en la vida a pesar de todas las dificultades que el mundo puso en su camino.",
        "Ojalá alguien en su momento les hubiese dicho que todo lo que hacían a lo largo del día era la base de todo lo conocido. Y que lo sigue siendo. Aunque se siga invisibilizando tres cuartas partes de todo lo que hacen. Porque las mujeres siguen viviendo en pueblos, siguen trabajando, siguen haciendo que la vida ocurra.",
        "Feliz día de la mujer rural a todas las que me precedieron y a las que continúan. Tardamos, pero al fin os reconocemos el esfuerzo y honramos vuestros saberes."
      ]
    }
  ],

  // Pestaña «Historia»: el pueblo en registros y archivos. Cada dato lleva su fuente.
  historia: {
    nombre: "Coscujuela",   // el nombre en aragonés
    intro: [
      "Coscojuela de Fantova, Coscujuela en aragonés, se asoma desde una ladera del Somontano de Barbastro, entre los 610 y los 650 metros de altitud. Fue municipio propio hasta 1976, cuando se incorporó a El Grado.",
      "Lo que sigue no son recuerdos, sino lo que dicen de él los registros: censos, catastros, museos y vuelos fotográficos. Los recuerdos están en las lonas."
    ],
    // Habitantes del núcleo en cada censo (IAEST, Catálogo de pueblos y municipios de Aragón)
    habitantes: [[1900, 399], [1910, 350], [1920, 365], [1930, 316], [1940, 309], [1950, 249], [1960, 194], [1970, 110], [1981, 62], [1991, 47], [2001, 42], [2004, 37], [2010, 38], [2015, 30], [2020, 27], [2025, 27]],
    padronDesde: 2010,   // desde este año la cifra es del padrón (INE), no del censo: se dibuja en discontinuo
    fuenteHabitantes: "Censos 1900-2004: Instituto Aragonés de Estadística, Catálogo de pueblos y municipios de Aragón. 2010-2025 (en discontinuo): padrón, INE, vía citypopulation.de",
    hitos: [
      { cuando: "Siglos I-II", epoca: "roma", lugar: { alrededor: "El Socorro" }, titulo: "Monte Cillas", texto: "Asentamiento romano ligado a una antigua vía que cruzaba el Pirineo, a unos 2,5 km al suroeste del pueblo. Algunos arqueólogos proponen que aquí estuvo la ciudad romana de Barbotum; es una hipótesis, no un hecho probado. Quedan inscripciones romanas en piedra: cuatro en el muro sur de la ermita y dos en el pórtico de la catedral de Barbastro.",
        enlaces: [{ t: "F. Beltrán, Notas sobre las inscripciones latinas de Coscojuela (2005)", url: "https://www.academia.edu/35717489/" }, { t: "Barb(otum?): una ciudad romana en el somontano pirenaico (Salduie, 2000)", url: "https://papiro.unizar.es/ojs/index.php/salduie/es/article/view/6425" }] },
      { cuando: "Siglo IV", epoca: "roma", lugar: { alrededor: "El Socorro" }, inscripciones: [{ latin: "MACEDONIO PRB C B CONIVGI SVO MARIA", trad: "María, a su esposo Macedonio, presbítero" }, { latin: "RVFO DVLCISSIMO CONIVGI SVO VIVENTIVS SEPVLCRVM ADORNAVIT", trad: "Vivencio adornó el sepulcro de Rufo, su queridísimo cónyuge" }], titulo: "Las lápidas de mosaico", texto: "En la necrópolis de Monte Cillas, junto a la ermita del Socorro, se cubrieron tumbas con mosaicos con nombres y dedicatorias; el Museo de Huesca los fecha entre los años 350 y 400. En uno, María recuerda a su esposo Macedonio, presbítero, que aparece como el Buen Pastor; en otro, Rufo reza con los brazos alzados y se lee: «Vivencio adornó el sepulcro de Rufo, su queridísimo cónyuge». Se conocen cinco: tres están en el Museo de Huesca y de dos se ha perdido el rastro.",
        enlaces: [{ t: "Lápida de Macedonio", url: "https://artsandculture.google.com/asset/mosaic-of-macedonio/RAGhUyQ1eKhJrQ" }, { t: "Lápida de Rufo", url: "https://artsandculture.google.com/asset/rufo-s-tombstone-unknown/NQFGuP8D8BhWnw" }, { t: "Ficha del Museo de Huesca", url: "https://ceres.mcu.es/pages/Main?idt=122264&inventary=00679&museum=MHU&table=FMUS" }, { t: "F. Beltrán, Notas sobre las inscripciones latinas de Coscojuela (2005)", url: "https://www.academia.edu/35717489/" }] },
      { cuando: "1092", epoca: "media",  titulo: "Coscollola", texto: "El repertorio de toponimia histórica de Aragón identifica la Coscollola de un documento del rey Pedro I con Coscojuela de Fantova, aunque otros estudios la sitúan cerca de Esplús. La primera mención más segura es de 1203: «Cosculluela de Fantova» figura entre las iglesias de Barbastro que el papa Inocencio III asigna a la diócesis de Huesca.",
        enlaces: [{ t: "Toponimia histórica de El Grado (ICEARAGÓN)", url: "https://icearagon.aragon.es/toponimia/t22115.htm" }, { t: "A. Durán Gudiol, Geografía medieval de los obispados de Jaca y Huesca", url: "https://dialnet.unirioja.es/descarga/articulo/2112431.pdf" }] },
      { cuando: "15 de agosto de 1270", epoca: "media",  titulo: "Dos molinos, una acequia y un azud", texto: "Un pergamino del monasterio de Roda deja constancia de dos molinos en el término de Coscojuela, con su acequia, su azud y los derechos sobre el agua. Seis siglos después, Madoz todavía describe un molino movido por el arroyo Ariño.",
        enlaces: [{ t: "Pergaminos de Roda (Arxiu Capitular de Lleida)", url: "https://acl.cat/web/sites/default/files/Roda%20online_minimacion%20datos.pdf" }] },
      { cuando: "4 de octubre de 1468", epoca: "media", titulo: "Veinte sueldos, una vez hecho el aceite", texto: "Martín Crabero, vecino de Paúl, se hace vasallo de Martín de Lanuza, señor de Coscojuela, y se compromete a vivir en el pueblo seis años. Arrienda las casas y heredades de Petrico de los Benedetes, con un campo y olivar en La Sigon: debe reparar las casas y pagar 20 sueldos al año, una vez hecho el aceite.",
        enlaces: [{ t: "M. Gómez de Valenzuela, La vida de los concejos aragoneses, doc. 15", url: "https://ifc.dpz.es/recursos/publicaciones/29/50/_ebook.pdf" }] },
      { cuando: "1484", epoca: "media",  titulo: "Un olivar en Lo Ferron", texto: "Un vecino musulmán de Naval compra un olivar en Coscojuela, en la partida de Lo Ferron, por 201 sueldos, y campos en Lo Puyal y La Valle. Los nombres de las partidas ya eran los de entonces.",
        enlaces: [{ t: "Á. Conte, Los moros de Naval en los siglos XV y XVI", url: "https://dialnet.unirioja.es/descarga/articulo/4754684.pdf" }] },
      { cuando: "23 de noviembre de 1495", epoca: "media", gente: { n: 18, tipo: "casa", unidad: "fuegos" }, titulo: "Dieciocho fuegos", texto: "El fogaje que manda hacer Fernando el Católico cuenta las casas de todo el Reino de Aragón. En «Coscoluela de Fantova», lugar de señorío de la sobrecullida de Barbastro, registra 18 fuegos: unos 90 habitantes, si se cuentan cinco por casa (unos años antes, hacia 1489-1491, se habían contado 19). El jurado es Domingo de Panno. Estos son los cabezas de cada casa, con la grafía del documento:",
        lista: ["Pedro de Verbegal", "Guillem Despanyol", "Remon de la Penyella", "Domingo de Panno, menor", "Domingo Ferrando, menor", "Domingo Panno, mayor", "Johan de Paul", "Johan de Ballobriga", "Domingo Ferrando", "Guillem de Beruegal", "Johan de Bat", "Johan Nauarro", "Jayme Moras", "Marquo Palacio", "Andreu de Badel", "Bernat de Panno", "Mossen Martin, vicario", "Maria de Benedet"],
        enlaces: [{ t: "Ficha en Sobrecullidas", url: "https://www.sobrecullidas.com/sobrecullida/barbastro/coscoluela_de_fantova" }, { t: "I. Falcón, población aragonesa a fines del siglo XV", url: "https://dialnet.unirioja.es/descarga/articulo/2365900.pdf" }] },
      { cuando: "26 de mayo de 1533", epoca: "moderna", titulo: "Se vende el castillo y el lugar", texto: "Los tutores de Ferrer de Lanuza y su madre, Beatriz de Éspes, venden a Juan de Moncayo «el castillo y lugar de Coscojuela de Fantova» por 60.000 sueldos. Empieza el señorío de los Moncayo. Dónde estaba el castillo no lo dice la escritura: quizá sea el torreón que Madoz vio sobre el monte.",
        enlaces: [{ t: "Archivo de la Corona de Aragón", url: "https://fondohistoricodearagon.fundacionibercaja.es/ficha/256470" }] },
      { cuando: "1540", epoca: "moderna",  titulo: "La bula de la rectoría", texto: "El papa Pablo III confirma a Juan de Moncayo el patronato de la rectoría de Coscojuela, es decir, el derecho a presentar al cura.",
        enlaces: [{ t: "Archivo de la Corona de Aragón", url: "https://fondohistoricodearagon.fundacionibercaja.es/ficha/256518" }] },
      { cuando: "Siglo XVI", epoca: "moderna", lugar: { edificio: 35, nombre: "La iglesia de San Miguel" }, titulo: "San Miguel Arcángel", texto: "Se construyó en la primera mitad del siglo XVI, aprovechando sillares más antiguos, y se reformó a comienzos del XX. Ricardo del Arco vio en ella un retablo mayor de madera policromada del siglo XVI. Tiene una sola nave con cabecera poligonal, bóvedas de crucería estrellada y una torre de sillería al sur. Las reformas le dieron una nueva portada, nervios de formas muy dinámicas en las bóvedas y un coro alto de aire modernista, al que se sube por una escalera de caracol.",
        enlaces: [{ t: "Ficha del SIPCA", url: "https://www.sipca.es/censo/1-INM-HUE-007-115-005/Iglesia/de/San/Miguel/Arc%C3%A1ngel.html" }, { t: "Comarca de Somontano", url: "https://somontano.org/el-grado" }] },
      { cuando: "1543-1646", epoca: "moderna", gente: { n: 32, tipo: "casa", unidad: "vecinos en 1646" }, titulo: "De dieciocho a treinta y dos", texto: "Los registros fiscales de las Cortes de 1542 y 1547 cuentan 18 fuegos. En el vecindario de 1646, «Cosculluela de Fantova» tiene 32 vecinos.",
        enlaces: [{ t: "Fogajes de 1542 y 1547 (Geographicalia)", url: "https://papiro.unizar.es/ojs/index.php/geographicalia/es/article/download/2766/2456/7292" }, { t: "Vecindarios de 1646 (INE)", url: "https://www.ine.es/prodyser/pubweb/vecindarios/vecindarios_1646.pdf" }] },
      { cuando: "19 de noviembre de 1675", epoca: "moderna", titulo: "El pueblo compra Cillas", texto: "Tras años de pleitos con los señores de Cillas, Félix de Berbegal vende la pardina de Cillas «al concejo y lugar de Coscojuela de Fantova»: los vecinos, juntos, compran el monte de la ermita.", lugar: { alrededor: "El Socorro" },
        enlaces: [{ t: "Archivo de la Corona de Aragón", url: "https://fondohistoricodearagon.fundacionibercaja.es/ficha/256482" }] },
      { cuando: "5 de octubre de 1745", epoca: "moderna", lugar: { alrededor: "El Socorro" }, titulo: "El Monte de Cillas cambia de manos", texto: "Juan Joaquín de Pignatelli toma posesión del Monte de Cillas, «jurisdicción de Coscojuela de Fantova».",
        enlaces: [{ t: "Archivo de la Corona de Aragón", url: "https://fondohistoricodearagon.fundacionibercaja.es/ficha/256490" }] },
      { cuando: "Hacia 1845", epoca: "xix", gente: { n: 24, tipo: "casa", unidad: "casas" }, cita: { t: "Tiene 24 casas inclusa la municipal, en la que hay un departamento destinado para cárcel; escuela de niños, cuyo maestro es el rector", de: "Madoz, 1847" }, imagen: { src: "fotos/h-madoz.jpg", pie: "La entrada original: Diccionario de Madoz, tomo VII, página 140 (1847). Internet Archive, dominio público." }, titulo: "Veinticuatro casas", texto: "El Diccionario de Madoz describe el pueblo «al S. y falda del monte Pisa», de «clima templado y sano». Tiene 24 casas; en la del ayuntamiento hay un cuarto «destinado para cárcel». Hay escuela de niños, «cuyo maestro es el rector», y el cementerio está junto a la iglesia. Sobre el monte quedan «restos de fortificaciones moriscas, mayormente un torreón cuadrado de piedra cantería», y la ermita del Socorro, sobre el monte Cillas, está «en el día destruida». Beben de 2 fuentes; el arroyo Ariño, que solo corre a ratos, riega «un pedacito de huerta» y mueve un molino harinero. Se cosechan granos, vino y aceite. Cuenta 24 vecinos y 120 almas, una cifra que parece corta frente a los 399 habitantes de 1900.",
        enlaces: [{ t: "Madoz, tomo VII", url: "https://archive.org/details/diccionariogeogr07mado" }] },
      { cuando: "Siglo XIX", epoca: "xix", titulo: "Veinte perdices y dos perniles", texto: "Cada año, los vecinos de Coscojuela pagaban a sus señores, los marqueses, 20 perdices y 2 perniles de tocino. Entre 1824 y 1868 un abogado, Manuel Villalba, estudia si había que seguir pagándolos.",
        enlaces: [{ t: "Archivo de la Corona de Aragón", url: "https://fondohistoricodearagon.fundacionibercaja.es/serie/apartado/292487/7" }] },
      { cuando: "27 de septiembre de 1863", epoca: "xix", titulo: "Una colecta para Manila", texto: "Un terremoto destruye Manila y España abre una suscripción. El Ayuntamiento y los vecinos de Coscojuela también dan dinero; la Gaceta de Madrid publica sus nombres, entre ellos José Buera, José Cazcarra, Antonio Arasanz, Juan Balaguer, Miguel Maestro y Pablo Coscullo.",
        enlaces: [{ t: "Gaceta de Madrid, 1863", url: "https://www.boe.es/gazeta/dias/1863/09/27/pdfs/GMD-1863-270.pdf" }] },
      { cuando: "1867", epoca: "xix",  titulo: "Las dos campanas", texto: "Francisco y Jacinto Barnola, fundidores de Barbastro, hacen las dos campanas de San Miguel: la de santa Bárbara y san Sebastián (82 cm) y la de san Miguel y san Gregorio (91 cm).",
        enlaces: [{ t: "Inventario de campanas (Campaners)", url: "https://campaners.com/php/cat_fonedor.php?numer=547" }] },
      { cuando: "1900", epoca: "xix", gente: { n: 399, de: 399, tipo: "persona", unidad: "vecinos" }, titulo: "399 vecinos", texto: "Primer censo del siglo XX. Es la cifra más alta registrada." },
      { cuando: "1919", epoca: "xix", titulo: "Nace un poeta", texto: "Guillermo Gúdel Martí nace en Coscojuela. Huérfano, crece en la Beneficencia de Huesca y en el Hogar Pignatelli de Zaragoza; será tipógrafo, corrector de la Imprenta Provincial y poeta, y sus versos vuelven a menudo al pueblo que lo vio nacer. Muere en 2001; en 2019, por su centenario, el pueblo lo recuerda.",
        enlaces: [{ t: "Ayuntamiento de El Grado", url: "https://elgrado.es/guillermo-gudel/" }, { t: "Égloga nueva de la tierra propia (IFC)", url: "https://ifc.dpz.es/recursos/publicaciones/06/94/_ebook.pdf" }, { t: "Homenaje de 2019 (Radio Huesca)", url: "https://cadenaser.com/aragon/los-vecinos-de-coscojuela-de-fantova-recuerdan-al-poeta-guillermo-gudel-marti-19082019-128433-radio-huesca/" }] },
      { cuando: "1919-1920", epoca: "xix", lugar: { alrededor: "El Socorro" }, imagen: { src: "fotos/h-macedonio-1919.jpg", pie: "El mosaico de Macedonio recién hallado. Boletín de la Real Academia de la Historia, 1919. Dominio público." }, titulo: "Aparece Macedonio", texto: "Nivelando una finca junto a la ermita del Socorro, propiedad de Vicenta Laplana y Matheo, los operarios dan con una lápida de mosaico. Ricardo del Arco la estudia y lee: «María, buena esposa, a su esposo Macedonio, presbítero». En 1920 dirige una excavación al norte de la ermita y aparecen otras tres laudas, entre ellas la de Rufo.",
        enlaces: [{ t: "Informe de Ricardo del Arco (1919)", url: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Bolet%C3%ADn_-_Real_Academia_de_la_Historia_%28IA_boletnrealacad75realuoft%29.pdf" }, { t: "F. Beltrán, Notas sobre las inscripciones latinas de Coscojuela (2005)", url: "https://www.academia.edu/35717489/" }] },
      { cuando: "12 de febrero de 1927", epoca: "xix", titulo: "El término dibujado a mano", texto: "Los topógrafos del Instituto Geográfico firman la planimetría del término, a escala 1:25.000: barrancos, caminos, campos y los nombres de las partidas, del Tozal de las Brujas y Las Zanconas a El Pinar, Las Meleras, Fuenmayor, La Romerosa, El Viñero, El Raso y El Vedado. Una nota en rojo de 1945 apunta la superficie del término: 2.141 hectáreas.",
        imagen: { src: "fotos/h-planimetria-1927.jpg", pie: "Planimetría de Coscojuela de Fantova (zona norte), 1927. Instituto Geográfico Nacional, CNIG, CC BY 4.0." },
        enlaces: [{ t: "Ficha en el Centro de Descargas del CNIG", url: "https://centrodedescargas.cnig.es/CentroDescargas/detalleArchivo?sec=61167" }] },
      { cuando: "1 de marzo de 1927", epoca: "xix", titulo: "El plano del pueblo", texto: "Tres semanas después levantan el plano de población, a escala 1:5.000. Rotulan la calle Mayor, la de Santa Bárbara, la del Rosario y la plaza de la Iglesia con su torre; al norte, la balsa, los corrales y las Casas de la Fuente, y más allá el Barrio Nuevo; alrededor, el cementerio, el molino y los pajares de las eras. Junto a la iglesia, un edificio con su nota: «Escuela y Ayuntamiento».",
        imagen: { src: "fotos/h-plano-1927.jpg", pie: "Plano de población de Coscojuela de Fantova, 1 de marzo de 1927. Instituto Geográfico Nacional, CNIG, CC BY 4.0." },
        enlaces: [{ t: "Ficha en el Centro de Descargas del CNIG", url: "https://centrodedescargas.cnig.es/CentroDescargas/detalleArchivo?sec=87219" }] },
      { cuando: "1935-1976", epoca: "xix", lugar: { edificio: 67, nombre: "Probablemente las antiguas escuelas: el edificio público de la calle Soldevilla" }, titulo: "La escuela", texto: "En 1935 se aprueba el proyecto de un edificio con dos escuelas, una de niños y otra de niñas. En 1965 se suprime la de niños y la de niñas pasa a ser mixta. En agosto de 1976 se suprime también esa. Las antiguas escuelas, en la calle Soldevilla, son hoy sala de reuniones y consultorio.",
        enlaces: [{ t: "Gaceta de Madrid, 1935", url: "https://www.boe.es/gazeta/dias/1935/01/23/pdfs/GMD-1935-23.pdf" }, { t: "BOE, 1965", url: "https://www.boe.es/boe/dias/1965/07/13/pdfs/A09866-09870.pdf" }, { t: "BOE, 1976", url: "https://www.boe.es/boe/dias/1976/08/03/pdfs/A15038-15042.pdf" }] },
      { cuando: "1947-1953", epoca: "xix", titulo: "El molino de aceite", texto: "El registro industrial guarda el expediente de una fábrica de aceite en Coscojuela, el molino oleario. Cinco siglos después del olivar de La Sigon, el aceite seguía siendo del pueblo.",
        enlaces: [{ t: "Archivo Histórico Provincial de Huesca (DARA)", url: "https://dara.aragon.es/opac/app/results?ft=description_level%3A7&pl=%22Coscojuela+de+Fantova%22" }] },
      { cuando: "1956", epoca: "xix",  titulo: "El pueblo desde el aire", texto: "El 23 de febrero y el 19 de julio el vuelo americano fotografía Coscojuela. Son las imágenes aéreas más antiguas que se pueden descargar." },
      { cuando: "1960-1981", epoca: "xix",  titulo: "Se van dos de cada tres", texto: "En veinte años el pueblo pasa de 194 a 62 habitantes." },
      { cuando: "1976", epoca: "xix",  titulo: "Deja de ser municipio", texto: "Por el Decreto 1275/1976, de 7 de mayo, Coscojuela de Fantova se incorpora a El Grado." },
      { cuando: "2 y 3 de junio de 1979", epoca: "xix", titulo: "Un cartel de fiestas", texto: "Fiesta mayor en honor de la Virgen del Socorro. El cartel, en color e impreso en Huesca, se conserva en la Biblioteca Nacional de España.",
        enlaces: [{ t: "Biblioteca Nacional de España", url: "https://datos.bne.es/edicion/a6528743.html" }] },
      { cuando: "28 de abril de 1994", epoca: "xix", lugar: { alrededor: "El Socorro" }, titulo: "Vuelve un altar romano", texto: "Tras un aviso anónimo, el Museo de Huesca recupera en un barranco de Berbegal un altar funerario de piedra de finales del siglo II, sacado de un corral al sur de la ermita. Dice: «A los dioses Manes. Turrania Eniola, madre amantísima, lo hizo para su hija, de 26 años».",
        enlaces: [{ t: "F. Beltrán, Notas sobre las inscripciones latinas de Coscojuela (2005)", url: "https://www.academia.edu/35717489/" }] },
      { cuando: "2004", epoca: "hoy", gente: { n: 37, de: 399, tipo: "persona", unidad: "vecinos" }, titulo: "37 vecinos", texto: "Último dato de la serie de censos del siglo XX." },
      { cuando: "2022-2023", epoca: "hoy", titulo: "Vuelve San Miguel", texto: "En 2022 el pueblo recupera la fiesta de San Miguel, su patrón. Al año siguiente, el taller de ganchillo de las vecinas cubre la plaza de la iglesia con un toldo de 76 mandalas.",
        enlaces: [{ t: "Diario del AltoAragón, 2023", url: "https://www.diariodelaltoaragon.es/noticias/comarcas/somontano/2023/05/08/san-miguel-encumbra-los-actos-de-la-fiesta-de-coscojuela-de-fantova-1650138-daa.html" }, { t: "Ronda Somontano, junio de 2023", url: "https://rondasomontano.com/wp-content/uploads/2023/11/DESCARGA-aqui-REVISTA-DE-JUNIO-2023.pdf" }] },
      { cuando: "2025", epoca: "hoy", gente: { n: 27, de: 399, tipo: "persona", unidad: "vecinos" }, titulo: "27 vecinos", texto: "Según el padrón. Y según el Catastro, de los 74 edificios del plano, 11 viviendas están deterioradas y 2 edificios en ruina." },
      { cuando: "Otoño de 2026", epoca: "hoy",  titulo: "La memoria sale a la calle", texto: "Lo silenzio que conta cuelga en las fachadas las fotografías del pueblo que fue, aportadas por los vecinos y de Antonio Buil, de FotoNosotros.",
        enlaces: [{ t: "El Cruzado", url: "https://www.elcruzado.es/las-calles-de-coscojuela-de-fantova-se-llenan-de-fotos-que-muestran-el-pueblo-que-fue/" }] },
      { cuando: "Cada Pentecostés", epoca: "siempre", lugar: { alrededor: "El Socorro" }, titulo: "La ermita del Socorro", texto: "Sobre un cerro a unos 2,5 km al suroeste, encima del yacimiento romano. Es una ermita sencilla de los siglos XVII-XIX; hacia 1845 estaba destruida. Ricardo del Arco anotó en ella una Virgen sentada, románica, del siglo XIII. El domingo de Pentecostés se sube en romería desde la plaza Mayor, con los vecinos de Hoz de Barbastro: se lleva a la Virgen y la bandera de Coscojuela, hay misa baturra, torta y vino y comida en el campo.",
        enlaces: [{ t: "Ficha del SIPCA", url: "https://www.sipca.es/censo/1-INM-HUE-007-115-006/Ermita/de/la/Virgen/del/Socorro.html" }, { t: "Romería de 2014", url: "https://rondasomontano.com/popular-domingo-de-romerias-en-el-somontano/" }, { t: "Fiestas de 2025", url: "https://rondasomontano.com/fiestas-socorro-coscojuela-fantova/" }] },
      { cuando: "Cada fiesta", epoca: "siempre", titulo: "Coscojuela está en lo alto", texto: "Una copla de jota recogida en el Archivo de Tradición Oral Rafael Ayerbe.", cita: { t: "Coscojuela está en lo alto, / Costean está en lo valle, / y la calle de Alcalá / que es a dónde iba a trabajar, / que te lo digan el martes, / que era el día que empezaba", de: "Copla popular" },
        enlaces: [{ t: "Ficha y letra en el SIPCA", url: "https://www.sipca.es/censo/1-IAL-HUE-007-115-011/Coscojuela/est%C3%A1/en/lo/alto.html&oral" }] },
      { cuando: "Cada 17 de enero", epoca: "siempre",  titulo: "La hoguera de San Antón", texto: "Se enciende la hoguera y se bendicen los animales, como en El Grado y Artasona." },
      { cuando: "Sin fecha", epoca: "siempre",  titulo: "El molino harinero", texto: "El molino que movía el arroyo Ariño. Un catálogo de molinos del Alto Aragón lo recoge, con una muela de 140 cm de diámetro.",
        enlaces: [{ t: "Ficha del molino", url: "https://elve.net/mol/coscojf.htm" }] }
    ],
    // Épocas de la línea del tiempo (cada momento lleva su «epoca»)
    epocas: [
      { id: "roma", t: "Roma", frase: "Monte Cillas: una ciudad junto a la vía que cruzaba el Pirineo." },
      { id: "media", t: "Edad Media", frase: "Coscollola: molinos, olivares y dieciocho casas." },
      { id: "moderna", t: "Edad Moderna", frase: "Señores, bulas y vecindarios." },
      { id: "xix", t: "Siglos XIX y XX", frase: "De la escuela del cura a la última escuela cerrada." },
      { id: "hoy", t: "Hoy", frase: "Veintisiete vecinos y la memoria colgada en la calle." },
      { id: "siempre", t: "Cada año", frase: "Lo que vuelve: la romería, la hoguera, el agua." }
    ],
    // Alrededores: parajes con nombre (OpenStreetMap). tipo: torre, ermita, ruina, cima o paraje; lado: "izq" pone el nombre a la izquierda
    centro: [42.14228, 0.16902],
    alrededores: [
      { t: "Pisa", lat: 42.1645, lon: 0.15425, tipo: "torre", nota: "la atalaya" },
      { t: "El Socorro", lat: 42.13008, lon: 0.14885, tipo: "ermita", nota: "ermita y Monte Cillas" },
      { t: "Tozal de las Brujas", lat: 42.16898, lon: 0.16504, tipo: "cima" },
      { t: "Cerro Miragüelo", lat: 42.15631, lon: 0.14284, tipo: "cima" },
      { t: "Las Eras", lat: 42.13928, lon: 0.16756, tipo: "paraje" },
      { t: "La Cuesta", lat: 42.14165, lon: 0.16272, tipo: "paraje", lado: "izq" },
      { t: "Fuenarroya", lat: 42.14816, lon: 0.16866, tipo: "paraje" },
      { t: "Fuenmayor", lat: 42.14996, lon: 0.16039, tipo: "paraje", lado: "izq" },
      { t: "Sierra Sancho", lat: 42.14385, lon: 0.18053, tipo: "paraje" },
      { t: "La Naval", lat: 42.14003, lon: 0.1554, tipo: "paraje", lado: "izq" },
      { t: "El Pinar", lat: 42.15645, lon: 0.18286, tipo: "paraje" }
    ],
    fuentes: [
      { t: "IAEST · Catálogo de pueblos y municipios de Aragón", url: "https://www.aragon.es/documents/20127/674325/CATALOGO_PUEBLOS.pdf/c4909c73-dd9c-c67e-869d-bb3c81513a92" },
      { t: "Sobrecullidas · El fogaje del Reino de Aragón de 1495", url: "https://sobrecullidas.com/" },
      { t: "Madoz · Diccionario geográfico-estadístico-histórico, tomo VII (1847)", url: "https://archive.org/details/diccionariogeogr07mado" },
      { t: "Población 2010-2025 por localidad (INE, citypopulation.de)", url: "https://www.citypopulation.de/en/spain/localities/huesca/22115__el_grado" },
      { t: "Parajes: OpenStreetMap (nombres del IGN)", url: "https://www.openstreetmap.org/#map=14/42.1423/0.1600" },
      { t: "Fiestas de Coscojuela y hogueras de San Antón", url: "https://www.festivalesdeespana.com/festival/fiestas-de-coscojuela-de-fantova-el-grado" },
      { t: "J. M. Brun Samitier · Apuntes contra el olvido. El Grado, Artasona, Coscojuela de Fantova, Enate (1999)", url: "https://elgrado.es/jose-maria-brun-samitier/" },
      { t: "R. del Arco · Catálogo monumental de la provincia de Huesca (original)", url: "https://simurg.csic.es/view/990013594830204201_V01T/catalogo-monumental-y-artistico-de-la-provincia-de-huesca-formado-por-real-orden-de-1o-de-agosto-de-1920-vol-01t" },
      { t: "J. Andreu · Barbotum (Coscojuela de Fantova), Oppida Imperii Romani", url: "https://oppidaimperiiromani.blogspot.com/2011/05/barbotvm-coscojuela-de-fantova.html" },
      { t: "Beltrán · Notas sobre las inscripciones latinas de Coscojuela de Fantova (2005)", url: "https://www.academia.edu/35717489/" },
      { t: "SIPCA · Ermita de la Virgen del Socorro", url: "https://www.sipca.es/censo/1-INM-HUE-007-115-006/Ermita/de/la/Virgen/del/Socorro.html" },
      { t: "SIPCA · Iglesia de San Miguel Arcángel", url: "https://www.sipca.es/censo/1-INM-HUE-007-115-005/Iglesia/de/San/Miguel/Arc%C3%A1ngel.html" },
      { t: "ICEARAGÓN · Toponimia histórica de El Grado", url: "https://icearagon.aragon.es/toponimia/t22115.htm" },
      { t: "Fondo Centelles-Solferino (Archivo de la Corona de Aragón)", url: "https://fondohistoricodearagon.fundacionibercaja.es/ficha/256518" },
      { t: "IAEST · Modificaciones de municipios, Huesca", url: "https://www.aragon.es/documents/20127/674325/MODIFICACIONES_MUNICIPIOS_ARAGONESES_1900_2001_HUESCA.pdf/2e1f6d3e-b2bf-33d3-0832-769da2b7e5f2" },
      { t: "Universidad de Zaragoza · Mosaicos sepulcrales de Coscojuela", url: "https://zaguan.unizar.es/record/121848/files/texto_completo.pdf" },
      { t: "Turismo Somontano · Coscojuela de Fantova", url: "https://turismosomontano.es/en/things-to-see-and-do/towns/fantovas-coscojuela" },
      { t: "Gracia Trell · Lengua y toponimia de El Grado (Alazet 29)", url: "https://hispadoc.es/descarga/articulo/6465295.pdf" },
      { t: "Fototeca del CNIG · vuelos históricos", url: "https://fototeca.cnig.es/" },
      { t: "Dirección General del Catastro", url: "https://www.sedecatastro.gob.es/" }
    ]
  },

  fotos: [
    { img: "fotos/a01.jpg", direccion: "Calle Soldevilla, 7", hecha: "En la canal de lo catalán", lona: "Fachada de casa Josepaguilar", historia: "",
      personas: [
        { nombre: "Fina", casa: "de Caldas", apellidos: "Castro Montes" },
        { nombre: "Eleneta", apellidos: "Castro Maestro" },
        { nombre: "Mari Pili", casa: "de Caldas", apellidos: "Castro Montes" },
        { nombre: "Jaime", casa: "de Carrasquetas", apellidos: "Montes Montes" },
        { nombre: "Pilar", casa: "de Carrasquetas", apellidos: "Montes Montes" },
        { nombre: "Prima", apellidos: "Juste" },
        { nombre: "Lorenza", apellidos: "Clusa Castro" },
        { nombre: "Teresa", casa: "de Rañín", apellidos: "López Rivera" },
        { nombre: "Cándido", apellidos: "Mur" } ] },

    { img: "fotos/a02.jpg", direccion: "Calle el Rosario, 4 (el Callizo)", hecha: "Calle Soldevilla", lona: "El Callizo", historia: "",
      personas: [
        { nombre: "Encarnación", apellidos: "Sarrablo", pos: [22, 43] },
        { nombre: "Lorenza", apellidos: "Clusa Castro", pos: [37, 37] },
        { nombre: "Josefina", apellidos: "Salamero", pos: [61, 43] },
        { nombre: "Orosia", apellidos: "Cosculluela Arasanz", pos: [85, 55] } ] },

    { img: "fotos/a03.jpg", direccion: "Calle Mayor, 3, en el cruce con la calle las Huertas", hecha: "Calle Soldevilla", lona: "Calle de los Huertos con Calle Mayor", historia: "",
      nota: "En esta fotografía no aparece nadie del pueblo: solo las cabras.",
      personas: [] },

    { img: "fotos/a04.jpg", direccion: "Calle Mayor, 7", hecha: "Calle Mayor", lona: "El café", historia: "",
      personas: [
        { nombre: "Ignacio", casa: "de la Plaza", apellidos: "Giral Nacenta", pos: [34, 29] },
        { nombre: "Reineta", pos: [57, 46] } ] },

    { img: "fotos/a05.jpg", direccion: "Calle del Mayo, sin número", hecha: "Cocón", lona: "Lo Mayo", historia: "",
      personas: [
        { nombre: "Marieta", casa: "de Caldas", apellidos: "Samitier Nicolao", pos: [49, 17] } ] },

    { img: "fotos/a06.jpg", direccion: "Calle Iglesia, 5", hecha: "Lo cuatrón", lona: "Calle la Iglesia", historia: "",
      personas: [
        { nombre: "Julieta", apellidos: "Cereza Raso", pos: [13, 11] },
        { nombre: "Carmen", casa: "del Carpintero", apellidos: "Giral Nacenta", pos: [36, 13] },
        { nombre: "Lorenza", apellidos: "Clusa Castro", pos: [54, 23] },
        { nombre: "Teresa", casa: "de Rañín", apellidos: "López Rivera", pos: [71, 19] },
        { nombre: "Eleneta", apellidos: "Castro Maestro", pos: [88, 16] } ] },

    { img: "fotos/a07.jpg", direccion: "Calle del Mayo, 1", hecha: "Calle Soldevilla", lona: "Pasadas las cuatro esquinas", historia: "",
      personas: [
        { nombre: "Teresa", casa: "de Rañín", apellidos: "López Rivera", pos: [33, 24] } ] },

    { img: "fotos/a08.jpg", direccion: "Plaza Mayor", hecha: "La Plana", lona: "Fachada de Casa Chorche, en La Plaza", historia: "",
      personas: [
        { nombre: "L'agüelo Chorche", casa: "Chorche", apellidos: "José Salamero Cosculluela", pos: [41, 12] } ] },

    { img: "fotos/a09.jpg", direccion: "Plaza Mayor", hecha: "Fuenmayor", lona: "La Plaza", historia: "",
      personas: [] },

    { img: "fotos/a10.jpg", direccion: "Calle del Barrio, 4", hecha: "Era de la Revesilda", lona: "Fachada de Casa Jacinto, donde las casetas", historia: "",
      personas: [
        { nombre: "Jesús", casa: "de Maestro", pos: [37, 38] },
        { nombre: "Pablo", casa: "de Arnal", pos: [48, 28] },
        { nombre: "Manolón", casa: "de Raso", pos: [57, 53] },
        { nombre: "Ángel", casa: "de Maestro", pos: [67, 46] },
        { nombre: "Toñón", casa: "de la Revesilda", pos: [82, 44] } ] },

    { img: "fotos/a11.jpg", direccion: "Calle del Barrio, 10 A", hecha: "", lona: "Lateral de la subida la balsa, en la entrada de lo barrio", historia: "",
      personas: [] },

    { img: "fotos/a12.jpg", direccion: "Calle del Barrio, 9", hecha: "Bajada de la carpintería", lona: "Lo forno", historia: "",
      personas: [
        { nombre: "Mariángela", apellidos: "Raso", pos: [47, 29] } ] },

    { img: "fotos/a13.jpg", direccion: "Calle del Barrio, 9", hecha: "", lona: "", historia: "",
      nota: "No sabemos quién es el niño que va subido al caballo. Si lo reconoces, cuéntanoslo.",
      personas: [
        { nombre: "Balbina", apellidos: "Montes Sazatornil" },
        { nombre: "Galindo" },
        { nombre: "Hervé", apellidos: "Cazcar" } ] },

    { img: "fotos/a14.jpg", direccion: "Calle del Barrio, 13", hecha: "", lona: "", historia: "",
      personas: [
        { nombre: "Teresa", casa: "de Rañín", apellidos: "López Rivera", nota: "La comadrona del pueblo" } ] },

    { img: "fotos/a15.jpg", direccion: "Calle del Barrio, 20", hecha: "", lona: "", historia: "", personas: [] }
  ]
};
