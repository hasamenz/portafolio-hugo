
const certificados = [

    {
        id: 1,
        nombre: "Fundamentos de Linux",
        institucion: "Institución por confirmar",
        fecha: "Fecha por confirmar",
        categoria: "infraestructura",
        tipo: "Certificado de curso",
        imagen: "img/certificados/linux.jpg",
        pdf: "docs/certificados/linux.pdf",
        verificacion: ""
    },

    {
        id: 2,
        nombre: "Programación con Java",
        institucion: "Institución por confirmar",
        fecha: "Fecha por confirmar",
        categoria: "desarrollo",
        tipo: "Certificado de curso",
        imagen: "img/certificados/java.jpg",
        pdf: "docs/certificados/java.pdf",
        verificacion: ""
    },

    {
        id: 3,
        nombre: "Fundamentos de redes",
        institucion: "Institución por confirmar",
        fecha: "Fecha por confirmar",
        categoria: "redes",
        tipo: "Certificado de curso",
        imagen: "img/certificados/redes.jpg",
        pdf: "docs/certificados/redes.pdf",
        verificacion: ""
    },

    {
    id: 4,
    nombre: "Certificado de prueba",
    institucion: "Laboratorio",
    fecha: "Documento de ejemplo",
    categoria: "automatizacion",
    tipo: "Prueba",
    imagen: "img/certificados/linux.jpg",
    pdf: "",
    verificacion: ""
}


];

let categoriaCertificados = "todos";

const cantidadInicialCertificados = 3;

let cantidadVisibleCertificados =
    cantidadInicialCertificados;


function mostrarCertificados() {

    const contenedor = document.getElementById(
        "certificates-grid"
    );

    const contador = document.getElementById(
        "certificates-counter"
    );

    const botonMostrarMas = document.getElementById(
        "show-more-certificates"
    );

    const certificadosFiltrados =
        categoriaCertificados === "todos"
            ? certificados
            : certificados.filter(certificado =>
                certificado.categoria === categoriaCertificados
            );

    const certificadosVisibles =
        certificadosFiltrados.slice(
            0,
            cantidadVisibleCertificados
        );

    contenedor.innerHTML = "";

    if (certificadosVisibles.length === 0) {

        contenedor.innerHTML = `
            <p class="empty-projects">
                No hay certificados en esta categoría.
            </p>
        `;

    }

    certificadosVisibles.forEach(certificado => {

        contenedor.innerHTML += `

            <article class="certificate-card">

                <div class="certificate-image">

                    <img src="${certificado.imagen}"
                         alt="${certificado.nombre}"
                         loading="lazy">

                </div>

                <div class="certificate-content">

                    <span class="certificate-type">
                        ${certificado.tipo}
                    </span>

                    <h3>${certificado.nombre}</h3>

                    <p class="certificate-institution">
                        ${certificado.institucion}
                    </p>

                    <p class="certificate-date">

                        <i class="fa-regular fa-calendar"></i>

                        ${certificado.fecha}

                    </p>

                    <div class="certificate-actions">

                        <button type="button"
                                class="certificate-view"
                                data-id="${certificado.id}">

                            <i class="fa-solid fa-eye"></i>
                            Ver certificado

                        </button>

                        ${certificado.pdf ? `
                            <a href="${certificado.pdf}"
                               download>
                                <i class="fa-solid fa-download"></i>
                                Descargar
                            </a>
                        ` : ""}

                        ${certificado.verificacion ? `
                            <a href="${certificado.verificacion}"
                               target="_blank"
                               rel="noopener noreferrer">
                                <i class="fa-solid fa-shield-halved"></i>
                                Verificar
                            </a>
                        ` : ""}

                    </div>

                </div>

            </article>
        `;

    });

    contador.textContent =
        `Mostrando ${certificadosVisibles.length} de
         ${certificadosFiltrados.length} certificados`;

    botonMostrarMas.hidden =
        certificadosFiltrados.length <=
        cantidadInicialCertificados;

    botonMostrarMas.textContent =
        cantidadVisibleCertificados <
        certificadosFiltrados.length
            ? "Mostrar más certificados"
            : "Mostrar menos";

}


const botonesCertificados =
    document.querySelectorAll(".cert-filter-btn");

botonesCertificados.forEach(boton => {

    boton.addEventListener("click", () => {

        botonesCertificados.forEach(b => {
            b.classList.remove("active");
        });

        boton.classList.add("active");

        categoriaCertificados =
            boton.dataset.category;

        cantidadVisibleCertificados =
            cantidadInicialCertificados;

        mostrarCertificados();

    });

});


const botonMasCertificados =
    document.getElementById("show-more-certificates");

botonMasCertificados.addEventListener("click", () => {

    const totalFiltrados =
        categoriaCertificados === "todos"
            ? certificados.length
            : certificados.filter(certificado =>
                certificado.categoria === categoriaCertificados
            ).length;

    if (cantidadVisibleCertificados < totalFiltrados) {

        cantidadVisibleCertificados += 3;

    } else {

        cantidadVisibleCertificados =
            cantidadInicialCertificados;

    }

    mostrarCertificados();

});



const modalCertificado = document.getElementById(
    "certificate-modal"
);

function abrirCertificado(id) {

    const certificado = certificados.find(
        c => c.id === id
    );

    if (!certificado) {
        return;
    }

    document.getElementById(
        "modal-certificate-title"
    ).textContent = certificado.nombre;

    const imagenModal = document.getElementById(
        "modal-certificate-image"
    );

    imagenModal.src = certificado.imagen;
    imagenModal.alt = certificado.nombre;

    const descargaModal = document.getElementById(
        "modal-certificate-download"
    );

    if (certificado.pdf) {

        descargaModal.href = certificado.pdf;
        descargaModal.hidden = false;

    } else {

        descargaModal.removeAttribute("href");
        descargaModal.hidden = true;

    }

    modalCertificado.showModal();

}


document.getElementById(
    "close-certificate-modal"
).addEventListener("click", () => {

    modalCertificado.close();

});


modalCertificado.addEventListener("click", evento => {

    if (evento.target === modalCertificado) {

        const limites =
            modalCertificado.getBoundingClientRect();

        const fuera =
            evento.clientX < limites.left ||
            evento.clientX > limites.right ||
            evento.clientY < limites.top ||
            evento.clientY > limites.bottom;

        if (fuera) {
            modalCertificado.close();
        }

    }

});



const contenedorCertificados =
    document.getElementById("certificates-grid");

contenedorCertificados.addEventListener("click", evento => {

    const boton = evento.target.closest(
        ".certificate-view"
    );

    if (!boton) {
        return;
    }

    const id = Number(boton.dataset.id);

    abrirCertificado(id);

});


mostrarCertificados();
