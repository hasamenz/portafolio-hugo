
console.log("Mi portafolio funciona correctamente");

// =========================
// COPIAR CORREO ELECTRONICO
// =========================

const botonCopiarCorreo =
    document.getElementById("copy-email");

const correoContacto =
    document.getElementById("contact-email");

const mensajeCopia =
    document.getElementById("copy-message");


botonCopiarCorreo.addEventListener("click", async () => {

    try {

        const correo =
            correoContacto.textContent.trim();

        await navigator.clipboard.writeText(correo);

        mensajeCopia.textContent =
            "¡Correo copiado correctamente!";

    } catch (error) {

        mensajeCopia.textContent =
            "No se pudo copiar. Selecciona el correo manualmente.";

        console.error(error);

    }

});



let temporizadorCopia;

botonCopiarCorreo.addEventListener("click", async () => {

    clearTimeout(temporizadorCopia);

    try {

        const correo =
            correoContacto.textContent.trim();

        await navigator.clipboard.writeText(correo);

        mensajeCopia.textContent =
            "¡Correo copiado correctamente!";

    } catch (error) {

        mensajeCopia.textContent =
            "No se pudo copiar. Selecciona el correo manualmente.";

        console.error(error);

    }

    clearTimeout(temporizadorCopia);

    temporizadorCopia = setTimeout(() => {

        mensajeCopia.textContent = "";

    }, 3000);

});

// =========================
// AÑO AUTOMATICO DEL FOOTER
// =========================

const anioActual = new Date().getFullYear();

document.getElementById("current-year")
    .textContent = anioActual;




// =========================
// MENU RESPONSIVE
// =========================

const botonMenu =
    document.getElementById("menu-toggle");

const menuNavegacion =
    document.getElementById("nav-menu");

const iconoMenu =
    botonMenu.querySelector("i");


function actualizarMenu(abierto) {

    menuNavegacion.classList.toggle(
        "active",
        abierto
    );

    botonMenu.setAttribute(
        "aria-expanded",
        String(abierto)
    );

    botonMenu.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú" : "Abrir menú"
    );

    iconoMenu.classList.toggle(
        "fa-bars",
        !abierto
    );

    iconoMenu.classList.toggle(
        "fa-xmark",
        abierto
    );

}


botonMenu.addEventListener("click", () => {

    const menuAbierto =
        menuNavegacion.classList.contains("active");

    actualizarMenu(!menuAbierto);

});


const enlacesMenu =
    menuNavegacion.querySelectorAll("a");

enlacesMenu.forEach(enlace => {

    enlace.addEventListener("click", () => {

        actualizarMenu(false);

    });

});


const barraNavegacion =
    document.querySelector(".navbar");

document.addEventListener("click", evento => {

    const menuAbierto =
        menuNavegacion.classList.contains("active");

    const clicFuera =
        !barraNavegacion.contains(evento.target);

    if (menuAbierto && clicFuera) {

        actualizarMenu(false);

    }

});



document.addEventListener("keydown", evento => {

    if (
        evento.key === "Escape" &&
        menuNavegacion.classList.contains("active")
    ) {

        actualizarMenu(false);

        botonMenu.focus();

    }

});



const pantallaEscritorio =
    window.matchMedia("(min-width: 1025px)");

pantallaEscritorio.addEventListener("change", evento => {

    if (evento.matches) {

        actualizarMenu(false);

    }

});


// =========================
// ANIMACIONES AL HACER SCROLL
// =========================

const elementosAnimados =
    document.querySelectorAll(
        ".section-header, " +
        ".about-grid, " +
        ".skill-card, " +
        ".timeline-item, " +
        ".contact-card, " +
        ".contact-cta"
    );

const reducirMovimiento =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

if (
    "IntersectionObserver" in window &&
    !reducirMovimiento.matches
) {

    const observadorAnimaciones =
        new IntersectionObserver((entradas, observador) => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add(
                        "visible"
                    );

                    observador.unobserve(
                        entrada.target
                    );

                }

            });

        }, {
            threshold: 0.1
        });

    elementosAnimados.forEach(elemento => {

        elemento.classList.add("reveal");

        observadorAnimaciones.observe(elemento);

    });

}



// =========================
// FUNCIONES DE SCROLL
// =========================

const botonVolverArriba =
    document.getElementById("back-to-top");

const barraProgreso =
    document.getElementById("scroll-progress");


function actualizarScroll() {

    const desplazamiento = window.scrollY;

    const alturaDisponible =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progreso = alturaDisponible > 0
        ? desplazamiento / alturaDisponible
        : 0;

    barraProgreso.style.transform =
        `scaleX(${Math.min(1, Math.max(0, progreso))})`;

    botonVolverArriba.hidden =
        desplazamiento <= 400;

}


botonVolverArriba.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducirMovimiento.matches
            ? "instant"
            : "smooth"
    });

});



// =========================
// NAVEGACION ACTIVA
// =========================

const seccionesPortafolio =
    document.querySelectorAll("main section[id]");

const enlacesNavegacion =
    document.querySelectorAll(".nav-menu a");


function actualizarNavegacionActiva() {

    const alturaHeader =
        document.querySelector(".header").offsetHeight;

    const posicionActual =
        window.scrollY + alturaHeader + 50;

    let seccionActual = "inicio";

    seccionesPortafolio.forEach(seccion => {

        const posicionSeccion =
            seccion.getBoundingClientRect().top +
            window.scrollY;

        if (posicionActual >= posicionSeccion) {

            seccionActual = seccion.id;

        }

    });

    const finalPagina =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

    if (finalPagina) {

        seccionActual = "contacto";

    }

    enlacesNavegacion.forEach(enlace => {

        const activo =
            enlace.getAttribute("href") ===
            `#${seccionActual}`;

        enlace.classList.toggle("active", activo);

        if (activo) {

            enlace.setAttribute(
                "aria-current",
                "location"
            );

        } else {

            enlace.removeAttribute(
                "aria-current"
            );

        }

    });

}



// =========================
// OPTIMIZACION DE EVENTOS
// =========================

let actualizacionPendiente = false;


function solicitarActualizacion() {

    if (actualizacionPendiente) {
        return;
    }

    actualizacionPendiente = true;

    requestAnimationFrame(() => {

        actualizarScroll();

        actualizarNavegacionActiva();

        actualizacionPendiente = false;

    });

}


window.addEventListener(
    "scroll",
    solicitarActualizacion,
    { passive: true }
);

window.addEventListener(
    "resize",
    solicitarActualizacion
);

window.addEventListener(
    "load",
    solicitarActualizacion
);


// Detectar cambios de altura al filtrar
// proyectos o certificados.

if ("ResizeObserver" in window) {

    const observadorTamano =
        new ResizeObserver(solicitarActualizacion);

    observadorTamano.observe(
        document.querySelector("main")
    );

}


solicitarActualizacion();
