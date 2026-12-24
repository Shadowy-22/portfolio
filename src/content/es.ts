import type { Content } from "./types";

export const es: Content = {
  meta: {
    title: "Juan Bautista Aguilar | Desarrollador backend y full stack",
    description:
      "Creo aplicaciones web de punta a punta con Java, Spring Boot y React. Mirá mis proyectos y mi recorrido.",
  },
  nav: {
    projects: "Proyectos",
    path: "Recorrido",
    tech: "Tecnologías",
    about: "Sobre mí",
    contact: "Contacto",
  },
  ui: {
    skip: "Ir al contenido",
    home: "Juan Bautista Aguilar, inicio",
    menu: "Menú",
    language: "Idioma",
    all: "Todos",
    fullstack: "Full stack",
    frontend: "Frontend",
    withDemo: "Con demo",
    filterProjects: "Filtrar proyectos",
    featured: "Destacado",
    position: "{n} de {total}",
    more: "Ver más",
    code: "Código",
    viewCode: "Ver código",
    prevShot: "Captura anterior",
    nextShot: "Captura siguiente",
    play: "Reproducir el carrusel",
    pause: "Pausar el carrusel",
    close: "Cerrar",
    backHome: "Volver al inicio",
    technologies: "Tecnologías",
  },
  hero: {
    role: "Desarrollador backend y full stack",
    text: "Creo aplicaciones web de punta a punta, desde una API segura en Java y Spring Boot hasta una interfaz clara en React. Más de 3 años desarrollando software.",
    cta: "Ver proyectos",
  },
  projectsIntro:
    "Cada uno me hizo resolver un problema distinto. Elegí uno para ver sus pantallas, cómo funciona y con qué está hecho.",
  shots: {
    panel: "Panel",
    garita: "Garita",
    historial: "Historial",
    usuarios: "Ingreso",
    devwebcamp: "Inicio",
    "devwebcamp-elegir": "Charlas",
    "devwebcamp-pase": "Pase",
    "devwebcamp-panel": "Panel",
    appsalon: "Servicios",
    "appsalon-resumen": "Resumen",
  },
  projects: {
    "control-de-accesos": {
      name: "Control de Accesos",
      tagline: "Ingreso a barrios privados",
      summary:
        "Plataforma que decide quién puede entrar a un barrio privado, y por qué. Fui el líder técnico de un equipo de cinco y me encargué de la seguridad.",
      intro:
        "Un barrio privado necesita saber quién entra, si tiene los papeles al día y quién lo autorizó. Este sistema lo resuelve de punta a punta.",
      demoLabel: "Probar la demo",
      blocks: [
        {
          title: "Cómo funciona",
          paragraphs: [
            "Las empresas cargan a sus trabajadores con su documentación, y el operador de cada barrio decide a quiénes habilita.",
            "En la entrada, el guardia busca por DNI y ve al instante si la persona puede pasar. Si no puede, ve el motivo.",
          ],
        },
        { image: "garita", caption: "La pantalla del guardia, pensada para usarse desde el celular." },
        {
          title: "Mi rol en el equipo",
          items: [
            "Propuse trabajar con una rama por historia y Pull Requests revisados entre todos.",
            "Repartí tareas y revisé código durante las doce semanas.",
            "Armé la base común del proyecto para que cada uno pudiera avanzar en paralelo.",
            "Me ocupé de la seguridad, la instalación y buena parte de la documentación.",
          ],
        },
        {
          title: "Un problema que resolví",
          paragraphs: [
            "Con JWT, una sesión sigue siendo válida hasta que vence, aunque suspendas a la persona. En un sistema que controla accesos, eso no podía pasar.",
            "Sumé al token un número de versión que se compara en cada pedido. Si alguien es suspendido o cambia su contraseña, la sesión abierta se corta al instante.",
          ],
        },
        {
          title: "Cómo está hecho",
          items: [
            "El backend es una API en Java con Spring Boot y Spring Security, con PostgreSQL como base de datos.",
            "El frontend está en React y TypeScript, y sus tipos se generan desde la documentación de la API.",
            "Todo se instala con un solo comando gracias a Docker Compose y nginx.",
            "Lo probamos con más de 400 pruebas automáticas y casi 500 casos manuales.",
          ],
        },
        { image: "historial", caption: "El historial de ingresos y egresos, con filtros." },
        {
          title: "Después de la entrega",
          paragraphs: [
            "Seguí mejorándolo por mi cuenta: publiqué una demo y la puse a prueba fuera del equipo. Observar a un usuario real recorrerla mostró qué partes no se entendían a primera vista.",
            "A partir de eso sumé una guía para recorrerla, búsqueda y orden en las tablas y mensajes más claros, y corregí un calendario que se abría cortado.",
          ],
        },
        {
          title: "El resultado",
          paragraphs: [
            "Entregamos la versión 1.0 dos días antes del plazo, con manual de instalación y documentación técnica. Hoy el sistema está publicado y sigue recibiendo mejoras.",
          ],
        },
      ],
    },
    "gestor-de-usuarios": {
      name: "Gestor de usuarios",
      tagline: "Inicio de sesión y permisos",
      summary:
        "Inicio de sesión y permisos para conectar los sistemas de tres equipos de la universidad. Desarrollé todo el frontend.",
      intro:
        "Tres equipos de la universidad hicieron cada uno su sistema y los conectaron por medio de APIs. El nuestro se ocupó de quién puede entrar y qué puede hacer.",
      demoLabel: "Ver el sitio",
      blocks: [
        {
          title: "Lo que hice",
          items: [
            "Desarrollé todo el frontend con React, TypeScript y Material UI.",
            "Colaboré en el backend, con Spring Boot y Spring Security.",
          ],
        },
        {
          title: "El resultado",
          paragraphs: [
            "Los tres sistemas quedaron integrados y publicados en un servidor Linux de AWS. Coordinamos cada cambio entre los equipos, porque tocar una API afectaba a los demás.",
          ],
        },
      ],
    },
    devwebcamp: {
      name: "DevWebCamp",
      tagline: "Entradas para un evento tech",
      summary:
        "Sitio para un evento de tecnología, con conferencias, inscripciones y pagos. Lo programé en PHP, de la base de datos a la pantalla.",
      intro:
        "Un sitio para organizar un evento de tecnología: publica las conferencias, inscribe a los asistentes y les entrega su pase.",
      blocks: [
        {
          title: "Cómo funciona",
          items: [
            "Los asistentes crean su cuenta, la confirman por correo y eligen un pase gratis, virtual o presencial.",
            "Los pases pagos se cobran con PayPal, y cada inscripción genera un pase con su propio código.",
            "Quien va en persona reserva sus conferencias según los lugares disponibles.",
            "La administración carga eventos y ponentes, y ve ingresos, inscriptos y cupos en un panel.",
          ],
        },
        { image: "devwebcamp-elegir", caption: "Quien va en persona elige sus charlas y un regalo." },
        { image: "devwebcamp-pase", caption: "El pase que recibe cada asistente, con su propio código." },
        {
          image: "devwebcamp-panel",
          caption: "El panel de la organización, con ingresos, inscriptos y cupos.",
        },
        {
          title: "Cómo está hecho",
          paragraphs: [
            "Está programado en PHP con arquitectura MVC y sin framework: el enrutador y el acceso a datos con Active Record son parte del proyecto. La base es MySQL, y las pantallas usan SASS y JavaScript.",
          ],
        },
      ],
    },
    appsalon: {
      name: "AppSalon",
      tagline: "Turnos para una peluquería",
      summary:
        "Reserva de turnos para una peluquería. El cliente elige servicios, día y hora en tres pasos, y el local ve su agenda.",
      intro:
        "Un proyecto de práctica con una idea simple: que reservar un turno en la peluquería sea fácil y se entienda paso a paso.",
      blocks: [
        {
          title: "Cómo funciona",
          items: [
            "El cliente crea su cuenta, la confirma por correo y elige uno o más servicios.",
            "Después indica el día y la hora, dentro del horario de atención, y revisa el resumen antes de confirmar.",
            "La administración ve los turnos de cada día, con los datos del cliente y el total.",
            "También puede agregar, editar y borrar los servicios y sus precios.",
          ],
        },
        { image: "appsalon-resumen", caption: "El resumen antes de confirmar el turno." },
        {
          title: "Cómo está hecho",
          paragraphs: [
            "Está programado en PHP con arquitectura MVC y sin framework, con MySQL como base de datos. La reserva funciona en una sola pantalla: JavaScript pide los servicios y guarda el turno por medio de una API propia.",
          ],
        },
      ],
    },
  },
  path: {
    intro: "Estudio, trabajo y proyectos: qué hice en cada etapa y qué me llevé para la siguiente.",
    strengthLabel: "Lo que me aportó:",
    items: [
      {
        when: "2023 – 2026",
        title: "Analista en Informática",
        note: "Universidad Nacional de San Antonio de Areco (UNSAdA)",
        text: "Una base técnica sólida en programación, estructuras de datos, bases de datos y redes, y también en lo que rodea al código: requerimientos, diseño de software y gestión de proyectos. Completé las 23 materias con un promedio de 9/10.",
        strength:
          "el hábito de analizar el problema, definir los requerimientos y planificar antes de programar, para construir lo que realmente hace falta.",
      },
      {
        when: "Dic 2023 – sept 2024",
        title: "Desarrollador front end en Servi",
        text: "Servi es una plataforma que conecta profesionales con clientes. Desarrollé interfaces responsive y componentes reutilizables con React, Next.js y TypeScript.",
        strength:
          "una forma de trabajo ordenada, con Scrum, ramas y revisiones de código, y buena comunicación con diseño y negocio. La llevé después a mis siguientes equipos.",
      },
      {
        when: "Mar 2024 – ago 2024",
        title: "Operador de centro de monitoreo",
        text: "Seguí alarmas y cámaras en tiempo real y respondí a emergencias según protocolo. También detecté fallas, propuse mejoras y resolví incidencias antes de que interviniera el equipo técnico.",
        strength:
          "criterio para priorizar bajo presión y comunicar un incidente con claridad, lo mismo que hace falta cuando falla un sistema en producción.",
      },
      {
        when: "2026",
        title: "Control de Accesos, proyecto final",
        text: "Fui el líder técnico de un equipo de cinco durante 12 semanas. Propuse el flujo de trabajo, dividí las tareas y revisé el código hasta llegar a la versión 1.0.",
        strength:
          "liderazgo técnico y una mirada completa del producto, desde los requerimientos hasta una versión publicada que sigo mejorando.",
      },
    ],
  },
  tech: {
    intro: "Las que ya usé en mis proyectos y en el trabajo, para construir, probar y publicar.",
    groups: {
      backend: {
        title: "Backend",
        text: "Para crear APIs REST seguras, con sus reglas de negocio y sus datos.",
      },
      frontend: {
        title: "Frontend",
        text: "Para armar interfaces claras y responsive, conectadas a una API.",
      },
      infrastructure: {
        title: "Infraestructura",
        text: "Para que lo que programo se pueda instalar, publicar y mantener.",
      },
      tools: {
        title: "Herramientas",
        text: "Para probar lo que hago y trabajar en equipo, con Scrum y GitFlow.",
      },
    },
  },
  about: {
    paragraphs: [
      "Antes de la informática estudié Psicología. Cambié de carrera, pero me quedó la costumbre de preguntar por qué: me gusta entender un problema a fondo antes de darlo por resuelto.",
      "En los equipos suelo terminar ordenando el flujo de trabajo y la arquitectura, y ayudando a quien está aprendiendo. Lo que aprendo en un lugar trato de llevarlo al siguiente.",
      "Ahora quiero llevar todo eso a un equipo de trabajo, seguir creciendo en backend y sumar experiencia en la nube.",
    ],
    location: ["Ubicación", "Buenos Aires, Argentina"],
    languagesLabel: "Idiomas",
    languages: ["Español, ", "inglés C2", " y portugués B2"],
  },
  contact: {
    title: "Hablemos",
    text: "¿Tenés una idea, un proyecto en marcha o un equipo donde pueda sumar? Contame y vemos qué podemos crear juntos.",
    email: "Mail",
  },
  notFound: { title: "Esta página no existe", text: "Puede que el enlace haya cambiado." },
};
