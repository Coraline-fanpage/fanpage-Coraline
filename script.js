document.addEventListener("DOMContentLoaded", () => {
  iniciarObservadorScroll();
  iniciarConmutadorPersonajes();
  iniciarModalTrailer();
});

function iniciarObservadorScroll() {
  const elementos = document.querySelectorAll(".fade-scroll");
  if (!elementos.length) return;

  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observador = new IntersectionObserver((entradas, sensor) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        sensor.unobserve(entrada.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  elementos.forEach((el) => observador.observe(el));
}

const DATOS_PERSONAJES = {
  coraline: {
    nombre: "CORALINE JONES",
    foto: "resources/FOTO PJ.png",
    alt: "Coraline Jones con impermeable amarillo",
    resumen: "Decidida, aventurera y de carácter fuerte. Se muda al Palacio Rosa, donde se siente sola porque sus padres están ocupados. Sus vecinos la llaman “Caroline”.",
    apodos: "<p>Caroline (por Sr. Bobinski y April Spink)</p><p>Jonesy (por Wybie Lovat)</p>",
    edad: "11 años",
    estatus: "Viva",
    cita: "«Y no me gusta ser<br>espiada, ni por tontos<br>locos ni sus gatos.»",
    acerca: "Coraline Jones es la protagonista principal de Coraline. Es una aventurera inteligente, ingeniosa, valiente, perspicaz, franca, luchadora y curiosa que se mudó desde Pontiac (Michigan) con sus padres a los apartamentos Pink Palace, en Ashland (Oregón). Como sus padres están siempre trabajando y le prestan poca atención, Coraline se siente cada vez más aburrida y abandonada, por lo que decide convertirse en exploradora de su nuevo hogar.",
    personalidad: "Es una niña curiosa, inteligente, rebelde, ingeniosa y aventurera. Es decidida y valiente. Desconfía especialmente de sus padres porque siente que no cumplen sus promesas. Coraline odia que los adultos no la tomen en serio ni la escuchen. Aunque intenta parecer madura, Coraline conserva actitudes infantiles y una gran imaginación. Para ella, ser valiente significa hacer algo incluso cuando te asusta."
  },
  mel: {
    nombre: "MEL JONES",
    foto: "resources/Rectangle 604 (1).png",
    alt: "Mel Jones con taza de café",
    resumen: "Madre de Coraline. Editora de catálogos de jardinería, siempre ocupada con fechas límite. Estricta y pragmática, pero preocupada por el bienestar de su familia.",
    apodos: "<p>Mamá (por Coraline)</p><p>Señora Jones (por vecinos)</p>",
    edad: "38 años",
    estatus: "Viva",
    cita: "«Coraline, no estoy<br>de humor. Tengo un<br>catálogo que entregar.»",
    acerca: "Mel Jones trabaja junto a su esposo Charlie redactando y editando catálogos comerciales de plantas desde casa. Recién mudada al Palacio Rosa y recuperándose de un accidente automovilístico que le dejó dolores en el cuello, se encuentra bajo enorme estrés laboral, lo que la vuelve distante e impaciente frente a las demandas de atención de su hija.",
    personalidad: "Es una mujer realista, organizada y de carácter firme. Aunque a menudo parece fría o impaciente con Coraline, sus acciones demuestran un amor incondicional: le prohíbe ir al pozo por seguridad y, cuando es secuestrada por la Otra Madre, busca la forma de advertir a su hija escribiendo un mensaje de auxilio en el espejo."
  },
  charlie: {
    nombre: "CHARLIE JONES",
    foto: "resources/Rectangle 604 (2).png",
    alt: "Charlie Jones con gafas",
    resumen: "Padre de Coraline. Escritor distraído y cocinero excéntrico. Pasa el día tecleando frente al ordenador mientras intenta mantener el optimismo en el hogar.",
    apodos: "<p>Papá (por Coraline)</p><p>Señor Jones (por vecinos)</p>",
    edad: "40 años",
    estatus: "Vivo",
    cita: "«¡La cena está lista!<br>Es una receta mía:<br>fango vegetal sorpresa.»",
    acerca: "Charlie Jones comparte con su esposa la extenuante labor de completar el catálogo botánico. Es el más paciente y cariñoso de los dos padres, aunque su permanente cansancio y sus extraños experimentos culinarios hacen que Coraline sienta que nadie en casa la comprende realmente.",
    personalidad: "Amable, bonachón, bromista y algo despistado. A pesar de sus largas jornadas de trabajo, siempre intenta sacarle una sonrisa a Coraline tocando el piano con sus muñecos o inventando nombres divertidos. Su versión del Otro Mundo toca el piano mecánico y compone canciones alegres dedicadas a su hija."
  },
  wybie: {
    nombre: "WYBIE LOVAT",
    foto: "resources/1750425175-cor_c11floatingtext_sketch_wybie_1184x666px 1.png",
    alt: "Boceto de Wybie Lovat",
    resumen: "Nieto de la dueña del Palacio Rosa. Chico excéntrico, tímido y solitario que caza babosas con guantes de soldador. Se convierte en el mejor aliado de Coraline.",
    apodos: "<p>Wyborn (nombre de pila)</p><p>El chico raro (por Coraline)</p>",
    edad: "11 años",
    estatus: "Vivo",
    cita: "«No se supone que<br>deba estar aquí... Mi<br>abuela no me deja.»",
    acerca: "Wybie vive en las colinas cercanas con su abuela, la señora Lovat. Conoce las leyendas siniestras que rodean al Palacio Rosa, donde su tía abuela desapareció misteriosamente décadas atrás. Al encontrar la muñeca de trapo con ojos de botón idéntica a Coraline, decide regalársela sin sospechar la trampa.",
    personalidad: "Hablador, nervioso, bondadoso y sumamente leal. Aunque al principio choca con Coraline por sus comentarios extravagantes, termina siendo crucial para salvarla: rescata la mano de metal de la Beldam y destruye la llave en el pozo para sellar el mal para siempre."
  },
  otra_madre: {
    nombre: "LA OTRA MADRE",
    foto: "resources/Rectangle 604 (5).png",
    alt: "La Otra Madre cosiendo botones",
    resumen: "Entidad oscura conocida como la Beldam. Creadora del Otro Mundo, donde utiliza ilusiones perfectas para atraer a niños solitarios y coserles botones en los ojos.",
    apodos: "<p>La Beldam</p><p>La Bruja de Agujas</p>",
    edad: "Ancestral",
    estatus: "Atrapada",
    cita: "«Pronto lo verás a<br>nuestra manera... solo<br>unos lindos botones.»",
    acerca: "La Otra Madre habita la dimensión paralela detrás de la pequeña puerta secreta. Conoce los deseos y carencias de los niños que habitan el Palacio Rosa y teje una realidad a medida con comidas deliciosas, teatros y jardines mágicos para convencerlos de renunciar a sus vidas.",
    personalidad: "Seductora, manipuladora, paciente y despiadada. A medida que Coraline rechaza sus ofertas de coserse los botones, su apariencia afectuosa se transforma en una criatura arácnida esquelética hecha de agujas de coser y porcelana rota, dispuesta a atrapar a sus víctimas en su telaraña."
  }
};

let idPersonajeActivo = "coraline";

function iniciarConmutadorPersonajes() {
  const grilla = document.getElementById("grilla-otros-personajes");
  if (!grilla) return;

  grilla.addEventListener("click", (evento) => {
    const mini = evento.target.closest(".personaje-mini");
    if (!mini) return;
    const id = mini.dataset.id;
    if (id && DATOS_PERSONAJES[id]) {
      seleccionarPersonaje(id);
    }
  });

  grilla.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter" || evento.key === " ") {
      const mini = evento.target.closest(".personaje-mini");
      if (!mini) return;
      evento.preventDefault();
      const id = mini.dataset.id;
      if (id && DATOS_PERSONAJES[id]) {
        seleccionarPersonaje(id);
      }
    }
  });
}

function seleccionarPersonaje(idNuevo) {
  if (idNuevo === idPersonajeActivo) return;

  const datos = DATOS_PERSONAJES[idNuevo];
  if (!datos) return;

  idPersonajeActivo = idNuevo;

  const foto = document.getElementById("pj-foto");
  const nombre = document.getElementById("pj-nombre");
  const resumen = document.getElementById("pj-resumen");
  const apodos = document.getElementById("pj-apodos");
  const edad = document.getElementById("pj-edad");
  const estatus = document.getElementById("pj-estatus");
  const cita = document.getElementById("pj-cita");
  const acerca = document.getElementById("pj-acerca");
  const personalidad = document.getElementById("pj-personalidad");
  const seccionDetalle = document.querySelector(".seccion-detalle-personaje");

  if (foto) {
    foto.src = datos.foto;
    foto.alt = datos.alt;
  }
  if (nombre) nombre.textContent = datos.nombre;
  if (resumen) resumen.textContent = datos.resumen;
  if (apodos) apodos.innerHTML = datos.apodos;
  if (edad) edad.textContent = datos.edad;
  if (estatus) estatus.textContent = datos.estatus;
  if (cita) cita.innerHTML = datos.cita;
  if (acerca) acerca.textContent = datos.acerca;
  if (personalidad) personalidad.textContent = datos.personalidad;

  renderizarListaOtros();

  if (seccionDetalle) {
    seccionDetalle.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderizarListaOtros() {
  const grilla = document.getElementById("grilla-otros-personajes");
  if (!grilla) return;

  grilla.innerHTML = "";

  const idsTodos = ["coraline", "mel", "charlie", "wybie", "otra_madre"];
  const idsDisponibles = idsTodos.filter((id) => id !== idPersonajeActivo);

  idsDisponibles.forEach((id) => {
    const pj = DATOS_PERSONAJES[id];
    const div = document.createElement("div");
    div.className = "personaje-mini fade-scroll visible";
    div.dataset.id = id;
    div.setAttribute("role", "button");
    div.setAttribute("tabindex", "0");
    div.setAttribute("title", `Ver perfil de ${pj.nombre}`);

    const marco = document.createElement("div");
    marco.className = "marco-avatar-circular";

    const img = document.createElement("img");
    img.src = pj.foto;
    img.alt = pj.nombre;
    img.className = "foto-avatar";

    marco.appendChild(img);

    const p = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = pj.nombre;
    p.appendChild(strong);

    div.appendChild(marco);
    div.appendChild(p);
    grilla.appendChild(div);
  });
}

function iniciarModalTrailer() {
  const btnAbrir = document.getElementById("btn-ver-trailer");
  const modal = document.getElementById("modal-trailer");
  if (!btnAbrir || !modal) return;

  const btnCerrar = modal.querySelector(".btn-cerrar-modal");
  const contenedorVideo = modal.querySelector(".modal-video-marco");
  const videoUrl = "https://www.youtube.com/embed/m9bOpeuvNwY?autoplay=1";

  function abrirModal(e) {
    e.preventDefault();
    modal.classList.add("activo");
    if (contenedorVideo) {
      contenedorVideo.innerHTML = `<iframe src="${videoUrl}" title="Tráiler oficial de Coraline" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }
    document.body.style.overflow = "hidden";
  }

  function cerrarModal() {
    modal.classList.remove("activo");
    if (contenedorVideo) {
      contenedorVideo.innerHTML = "";
    }
    document.body.style.overflow = "";
  }

  btnAbrir.addEventListener("click", abrirModal);

  if (btnCerrar) {
    btnCerrar.addEventListener("click", cerrarModal);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      cerrarModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("activo")) {
      cerrarModal();
    }
  });
}
