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
