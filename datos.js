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
    habitantes: [[1900, 399], [1910, 350], [1920, 365], [1930, 316], [1940, 309], [1950, 249], [1960, 194], [1970, 110], [1981, 62], [1991, 47], [2001, 42], [2004, 37]],
    fuenteHabitantes: "Instituto Aragonés de Estadística, Catálogo de pueblos y municipios de Aragón (1900-2004)",
    hitos: [
      { cuando: "Siglos I-II", titulo: "Monte Cillas", texto: "Asentamiento romano ligado a una antigua vía que cruzaba el Pirineo. De esa época quedan restos de inscripciones." },
      { cuando: "Siglo IV", titulo: "Las lápidas de mosaico", texto: "En la necrópolis de Monte Cillas, junto a la ermita del Socorro, aparecieron lápidas paleocristianas hechas de mosaico. La de Macedonio lo representa como el Buen Pastor; la de Rufo, rezando con los brazos alzados. Hoy se conservan en el Museo de Huesca.",
        enlaces: [{ t: "Lápida de Macedonio", url: "https://artsandculture.google.com/asset/mosaic-of-macedonio/RAGhUyQ1eKhJrQ" }, { t: "Lápida de Rufo", url: "https://artsandculture.google.com/asset/rufo-s-tombstone-unknown/NQFGuP8D8BhWnw" }] },
      { cuando: "Siglo a siglo", titulo: "San Miguel Arcángel", texto: "La iglesia parroquial. Sus muros tapiados cuentan las muchas reformas que ha tenido a lo largo del tiempo." },
      { cuando: "Cada Pentecostés", titulo: "La ermita del Socorro", texto: "Rodeada de almendros. Las fiestas del pueblo se celebran el domingo de Pentecostés, en honor a la Virgen del Socorro." },
      { cuando: "Sin fecha", titulo: "El molino harinero", texto: "Un catálogo de molinos del Alto Aragón recoge el de Coscojuela, con una muela de 140 cm de diámetro.",
        enlaces: [{ t: "Ficha del molino", url: "https://elve.net/mol/coscojf.htm" }] },
      { cuando: "1900", titulo: "399 vecinos", texto: "Primer censo del siglo XX. Es la cifra más alta registrada." },
      { cuando: "1956", titulo: "El pueblo desde el aire", texto: "El 23 de febrero y el 19 de julio el vuelo americano fotografía Coscojuela. Son las imágenes aéreas más antiguas que se pueden descargar." },
      { cuando: "1960-1981", titulo: "Se van dos de cada tres", texto: "En veinte años el pueblo pasa de 194 a 62 habitantes." },
      { cuando: "1976", titulo: "Deja de ser municipio", texto: "Por el Decreto 1275/1976, de 7 de mayo, Coscojuela de Fantova se incorpora a El Grado." },
      { cuando: "2004", titulo: "37 vecinos", texto: "Último dato de la serie histórica. Según el Catastro de hoy, de los 74 edificios del plano, 11 viviendas están deterioradas y 2 edificios en ruina." }
    ],
    fuentes: [
      { t: "IAEST · Catálogo de pueblos y municipios de Aragón", url: "https://www.aragon.es/documents/20127/674325/CATALOGO_PUEBLOS.pdf/c4909c73-dd9c-c67e-869d-bb3c81513a92" },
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
