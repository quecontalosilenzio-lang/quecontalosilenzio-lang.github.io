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
//   revisar   true = el emparejamiento foto/texto está deducido del Instagram y falta confirmarlo.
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
    { edificio: 21, casa: "Chorche" },
    { edificio: 6,  casa: "Jacinto" }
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
    { img: "fotos/a01.jpg", hecha: "En la canal de lo catalán", lona: "Fachada de casa Josepaguilar", historia: "",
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

    { img: "fotos/a02.jpg", hecha: "Calle Soldevilla", lona: "El Callizo", historia: "",
      personas: [
        { nombre: "Encarnación", apellidos: "Sarrablo", pos: [21, 45] },
        { nombre: "Lorenza", apellidos: "Clusa Castro", pos: [37, 38] },
        { nombre: "Josefina", apellidos: "Salamero", pos: [62, 45] },
        { nombre: "Orosia", apellidos: "Cosculluela Arasanz", pos: [87, 58] } ] },

    { img: "fotos/a03.jpg", hecha: "Calle Soldevilla", lona: "Calle de los Huertos con Calle Mayor", historia: "", revisar: true,
      personas: [
        { nombre: "Marieta", casa: "de Caldas", apellidos: "Samitier Nicolao" } ] },

    { img: "fotos/a04.jpg", hecha: "Calle Mayor", lona: "El café", historia: "",
      personas: [
        { nombre: "Ignacio", casa: "de la Plaza", apellidos: "Giral Nacenta", pos: [34, 25] },
        { nombre: "Reineta", pos: [58, 43] } ] },

    { img: "fotos/a05.jpg", hecha: "Cocón", lona: "Lo Mayo", historia: "", revisar: true,
      personas: [
        { nombre: "Marieta", casa: "de Caldas", apellidos: "Samitier Nicolao", pos: [47, 13] } ] },

    { img: "fotos/a06.jpg", hecha: "Lo cuatrón", lona: "Calle la Iglesia", historia: "",
      personas: [
        { nombre: "Julieta", apellidos: "Cereza Raso", pos: [12, 13] },
        { nombre: "Carmen", casa: "del Carpintero", apellidos: "Giral Nacenta", pos: [35, 15] },
        { nombre: "Lorenza", apellidos: "Clusa Castro", pos: [54, 26] },
        { nombre: "Teresa", casa: "de Rañín", apellidos: "López Rivera", pos: [71, 22] },
        { nombre: "Eleneta", apellidos: "Castro Maestro", pos: [88, 19] } ] },

    { img: "fotos/a07.jpg", hecha: "Calle Soldevilla", lona: "Pasadas las cuatro esquinas", historia: "", revisar: true,
      personas: [
        { nombre: "Teresa", casa: "de Rañín", apellidos: "López Rivera", pos: [39, 18] } ] },

    { img: "fotos/a08.jpg", hecha: "La Plana", lona: "Fachada de Casa Chorche, en La Plaza", historia: "", revisar: true,
      personas: [
        { nombre: "L'agüelo Chorche", casa: "Chorche", apellidos: "José Salamero Cosculluela", pos: [43, 8] } ] },

    { img: "fotos/a09.jpg", hecha: "Fuenmayor", lona: "La Plaza", historia: "", revisar: true,
      personas: [] },

    { img: "fotos/a10.jpg", hecha: "Era de la Revesilda", lona: "Fachada de Casa Jacinto, donde las casetas", historia: "",
      personas: [
        { nombre: "Jesús", casa: "de Maestro", pos: [36, 37] },
        { nombre: "Pablo", casa: "de Arnal", pos: [48, 26] },
        { nombre: "Manolón", casa: "de Raso", pos: [57, 54] },
        { nombre: "Ángel", casa: "de Maestro", pos: [67, 46] },
        { nombre: "Toñón", casa: "de la Revesilda", pos: [83, 44] } ] },

    { img: "fotos/a11.jpg", hecha: "", lona: "Lateral de la subida la balsa, en la entrada de lo barrio", historia: "", revisar: true,
      personas: [] },

    { img: "fotos/a12.jpg", hecha: "Bajada de la carpintería", lona: "Lo forno", historia: "",
      personas: [
        { nombre: "Mariángela", apellidos: "Raso", pos: [53, 27] } ] },

    { img: "fotos/a13.jpg", hecha: "", lona: "", historia: "", revisar: true,
      personas: [
        { nombre: "Balbina", apellidos: "Montes Sazatornil" },
        { nombre: "Hervé", apellidos: "Cazcar" } ] },

    { img: "fotos/a14.jpg", hecha: "", lona: "", historia: "", revisar: true, personas: [] },

    { img: "fotos/a15.jpg", hecha: "", lona: "", historia: "", revisar: true, personas: [] }
  ]
};
