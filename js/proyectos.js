
const proyectos = [

    {
        id: 1,
        nombre: "Mis álbumes",
        categoria: "desarrollo",
        descripcion: "Aplicación web para gestionar álbumes, fotografías, usuarios y permisos.",
        imagen: "img/proyectos/mis-albumes.jpg",
        tecnologias: [
            "Java",
            "Spring Boot",
            "PostgreSQL",
            "JavaScript"
        ],
        github: "",
        demo: ""
    },

    {
        id: 2,
        nombre: "Laboratorio Active Directory",
        categoria: "infraestructura",
        descripcion: "Laboratorio de administración de dominios, usuarios y políticas de grupo.",
        imagen: "img/proyectos/active-directory.jpg",
        tecnologias: [
            "Windows Server",
            "Active Directory",
            "DNS",
            "GPO"
        ],
        github: "",
        demo: ""
    },

    {
        id: 3,
        nombre: "Servidor de archivos Linux",
        categoria: "infraestructura",
        descripcion: "Implementación de un servidor de archivos compartidos y administración de permisos.",
        imagen: "img/proyectos/servidor-linux.jpg",
        tecnologias: [
            "Ubuntu Server",
            "Samba",
            "TCP/IP"
        ],
        github: "",
        demo: ""
    },

    {
        id: 4,
        nombre: "Diagnóstico de equipos",
        categoria: "automatizacion",
        descripcion: "Script de diagnóstico de BitLocker, Secure Boot, drivers y certificados digitales.",
        imagen: "img/proyectos/powershell.jpg",
        tecnologias: [
            "PowerShell",
            "Windows"
        ],
        github: "",
        demo: ""
    }

];


function mostrarProyectos(listaProyectos) {

    const contenedor =
        document.getElementById("projects-grid");

    contenedor.innerHTML = "";

    if (listaProyectos.length === 0) {

        contenedor.innerHTML = `
            <p class="empty-projects">
                Próximamente nuevos proyectos.
            </p>
        `;

        return;
    }

    listaProyectos.forEach(proyecto => {

        const tecnologias = proyecto.tecnologias
            .map(tecnologia => `<span>${tecnologia}</span>`)
            .join("");

        contenedor.innerHTML += `

            <article class="project-card">

                <div class="project-image">

                    <img src="${proyecto.imagen}"
                         alt="${proyecto.nombre}"
                         loading="lazy">

                </div>

                <div class="project-content">

                    <span class="project-category">
                        ${proyecto.categoria}
                    </span>

                    <h3>${proyecto.nombre}</h3>

                    <p>${proyecto.descripcion}</p>

                    <div class="project-tags">
                        ${tecnologias}
                    </div>

                    <div class="project-links">

                        ${proyecto.github ? `
                            <a href="${proyecto.github}"
                               target="_blank"
                               rel="noopener noreferrer">
                                <i class="fa-brands fa-github"></i>
                                Código fuente
                            </a>
                        ` : ""}

                        ${proyecto.demo ? `
                            <a href="${proyecto.demo}"
                               target="_blank"
                               rel="noopener noreferrer">
                                <i class="fa-solid fa-arrow-up-right-from-square"></i>
                                Ver demo
                            </a>
                        ` : ""}

                    </div>

                </div>

            </article>

        `;

    });

}

mostrarProyectos(proyectos);


const botonesFiltro =
    document.querySelectorAll(".filter-btn");

botonesFiltro.forEach(boton => {

    boton.addEventListener("click", () => {

        botonesFiltro.forEach(b => {
            b.classList.remove("active");
        });

        boton.classList.add("active");

        const categoria = boton.dataset.category;

        if (categoria === "todos") {

            mostrarProyectos(proyectos);

        } else {

            const proyectosFiltrados = proyectos.filter(
                proyecto => proyecto.categoria === categoria
            );

            mostrarProyectos(proyectosFiltrados);

        }

    });

});


