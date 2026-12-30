const projectsData = (language: string) => {
  if (language === 'es') {
    return [
      {
        projectImage: '/images/proyectoRepolis.jpeg',
        projectTitle: "Repolis",
        projectDescription: "Visualizá cualquier repo público de GitHub como una ciudad 3D: carpetas como barrios y archivos como edificios, con altura según tamaño y color según actividad. La ciudad se arma en vivo por streaming. Next.js + Three.js + Prisma.",
        githubUrl: 'https://github.com/santimontironi/repolis-city',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://repolis-city.vercel.app/'
      },
      {
        projectImage: '/images/proyectoSago.png',
        projectTitle: "Sago - Mi Lenguaje de Programación",
        projectDescription: "Lenguaje de programación propio para principiantes: sintaxis simple, tipos desde el principio y errores que explican cómo arreglarlos. Hecho desde cero en TypeScript, con consola interactiva, paquete en npm y extensión para VS Code.",
        githubUrl: 'https://github.com/santimontironi/sago-my-language-programming',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff"
      },
      {
        projectImage: '/images/proyectoGarsonicV2.png',
        projectTitle: "Garsonic V2",
        projectDescription: "Versión mejorada de Garsonic, plataforma musical estilo Spotify con roles de Artista y Usuario. Nueva UI y UX, gestión de canciones, playlists y reproductor, con backend desarrollado en NestJS.",
        githubUrl: 'https://github.com/santimontironi/garsonic-music-app',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://garsonic-frontend.vercel.app/'
      },
      {
        projectImage: '/images/proyectoRoadmap.png',
        projectTitle: "The Developer Kingdom - Roadmap FullStack",
        projectDescription: "Roadmap interactivo para aprender Full Stack desde cero, ambientado en una isla medieval 3D. Cada región es una etapa y cada edificio una tecnología, con teoría, código y ejercicios.",
        githubUrl: 'https://github.com/santimontironi/roadmap-fullstack',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://kingdom-developer.netlify.app/'
      },
      {
        projectImage: '/images/proyectoFrigorifico.png',
        projectTitle: "Frigorifico 5 estrellas",
        projectDescription: "Proyecto para un cliente desarrollado con stack MERN. Que consiste en un frigorífico con catálogo de productos, carrito de compras, realización de pedidos, historiales y panel de administración.",
        githubUrl: 'https://github.com/santimontironi/frigorifico-5-estrellas-app-web',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://www.frigorifico5estrellas.com'
      },
      {
        projectImage: '/images/proyectoMiBolsillo.png',
        projectTitle: "Mi Bolsillo",
        projectDescription: "Proyecto para mi novia desarrollado con stack MERN. Que consiste en la gestión de gastos, categorías y reportes diarios/mensuales de los gastos. Credenciales de prueba en README.",
        githubUrl: 'https://github.com/santimontironi/expense-manager-MERN',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://expense-manager-mern-zeta.vercel.app/'
      },
      {
        projectImage: '/images/proyectoBarbershop.png',
        projectTitle: "Barbería FullStack",
        projectDescription: "Proyecto de desarrollo web FullStack. Que consiste en una barbería con catálogo de servicios, reservas online y panel de administración. Desarrollado con stack PERN + TailwindCSS.",
        githubUrl: 'https://github.com/santimontironi/barbershop-pern-stack',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://barbershop-pern-stack.vercel.app/',
        videoURL: 'https://www.youtube.com/watch?v=jHwb0ouNiFA'
      },
      {
        projectImage: '/images/proyectoNunoDeportes.png',
        projectTitle: "Nuno Deportes",
        projectDescription: "Proyecto de desarrollo web FullStack. Que consiste en una tienda online de artículos deportivos con gestión de inventario, carrito de compras y procesamiento de pagos con Mercado Pago API. Desarrollado con stack MERN + TailwindCSS.",
        githubUrl: 'https://github.com/santimontironi/ecommerce-express',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://nuno-deportes.vercel.app/',
      },
      {
        projectImage: '/images/proyectoVaquitapp.png',
        projectTitle: "Vaquitapp",
        projectDescription: "App Web que gestiona los gastos de un plan dentro de un grupo de personas. Se utiliza un algoritmo Greedy para resolver las deudas de los gastos. Desarrollada con stack MERN + TailwindCSS.",
        githubUrl: 'https://github.com/santimontironi/vaquitapp---web-application-for-expenses',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://vaquitapp-frontend.vercel.app/',
      },
      {
        projectImage: '/images/proyectoClonSlack.jpeg',
        projectTitle: "Clon de Slack",
        projectDescription: "TP final de la Diplomatura Full Stack de UTN Bs. As. Clon de Slack con autenticación, canales de chat en tiempo real y stack MERN + TailwindCSS. Backend testeado con Jest.",
        githubUrl: 'https://github.com/santimontironi/clon-slack-UTN',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://clon-slack-utn-frontend.vercel.app/',
      },
      {
        projectImage: '/images/proyectoGarsonic.png',
        projectTitle: "Garsonic (Aplicación de música)",
        projectDescription: "Plataforma musical estilo Spotify con roles de Artista y Usuario. Gestión de canciones, playlists y reproductor. Stack MERN + TailwindCSS.",
        githubUrl: 'https://github.com/santimontironi/ecommerce-express',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://garsonic.netlify.app/',
      },
      {
        projectImage: '/images/proyectoMorfiBot.png',
        projectTitle: 'MorfiBot - Generador de recetas',
        projectDescription: "Generador de recetas impulsado por la API de OpenAI. Ingresás ingredientes y la IA crea la receta. Stack MERN + TailwindCSS.",
        githubUrl: 'https://github.com/santimontironi/aplicacion-recetas-IA',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://morfibot.netlify.app/',
      },
      {
        projectImage: '/images/proyectoClonWhatsapp.png',
        projectTitle: "Clon de Whatsapp",
        projectDescription: "Clon de WhatsApp con lista de chats, búsqueda y agregado de contactos. Proyecto final de Frontend en UTN. Desarrollado con ReactJS y CSS.",
        githubUrl: 'https://github.com/santimontironi/clon-whatsapp',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://clon-whatsapp-sm.vercel.app/',
      },
      {
        projectImage: '/images/proyectoFulboApp.png',
        projectTitle: "Organizador de partidos de fútbol",
        projectDescription: "Herramienta para organizar partidos de fútbol. Ingresá los jugadores y los equipos se generan de forma aleatoria al instante.",
        githubUrl: 'https://github.com/santimontironi/fulboApp',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://fulboapp.netlify.app/',
      },
      {
        projectImage: '/images/proyectoFullWeb.png',
        projectTitle: "Mi emprendimiento",
        projectDescription: "Sitio web de mi agencia de desarrollo. Muestra servicios, tecnologías y formulario de contacto para potenciales clientes.",
        githubUrl: 'https://github.com/santimontironi/fullweb-landing-page',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://fullwebportfolio.com/',
      },
      {
        projectImage: '/images/proyectoWordle.png',
        projectTitle: "Juego Wordle",
        projectDescription: "Clon del famoso juego Wordle. Tenés 5 intentos para adivinar la palabra; cada intento revela qué letras son correctas.",
        githubUrl: 'https://github.com/santimontironi/wordle-game',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://wordlegamebysm.netlify.app/',
      }
    ]

  } else {
    return [
      {
        projectImage: '/images/proyectoRepolis.jpeg',
        projectTitle: "Repolis",
        projectDescription: "Visualize any public GitHub repo as a 3D city: folders as neighborhoods and files as buildings, with height based on size and color based on activity. The city is built live via streaming. Next.js + Three.js + Prisma.",
        githubUrl: 'https://github.com/santimontironi/repolis-city',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://repolis-city.vercel.app/'
      },
      {
        projectImage: '/images/proyectoSago.png',
        projectTitle: "Sago - My Programming Language",
        projectDescription: "My own programming language for beginners: simple syntax, types from the start and errors that explain how to fix them. Built from scratch in TypeScript, with an interactive console, npm package and VS Code extension.",
        githubUrl: 'https://github.com/santimontironi/sago-my-language-programming',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff"
      },
      {
        projectImage: '/images/proyectoGarsonicV2.png',
        projectTitle: "Garsonic V2",
        projectDescription: "Improved version of Garsonic, a Spotify-like music platform with Artist and User roles. New UI and UX, song, playlist and playback management, with a backend built in NestJS.",
        githubUrl: 'https://github.com/santimontironi/garsonic-music-app',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://garsonic-frontend.vercel.app/'
      },
      {
        projectImage: '/images/proyectoRoadmap.png',
        projectTitle: "The Developer Kingdom - Roadmap FullStack",
        projectDescription: "Interactive roadmap for learning Full Stack from scratch, set on a 3D medieval island. Each region is a stage and each building a technology, with theory, code and exercises.",
        githubUrl: 'https://github.com/santimontironi/roadmap-fullstack',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://kingdom-developer.netlify.app/'
      },
      {
        projectImage: '/images/proyectoFrigorifico.png',
        projectTitle: "Frigorífico 5 estrellas",
        projectDescription: "This project for a customer was developed with the MERN stack. It consists of a frigorifico with product catalog, shopping cart, order realization, history and admin panel.",
        githubUrl: 'https://github.com/santimontironi/frigorifico-5-estrellas-app-web',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://www.frigorifico5estrellas.com'
      },
      {
        projectImage: '/images/proyectoMiBolsillo.png',
        projectTitle: "Mi Bolsillo",
        projectDescription: "Project for my girlfriend developed with the MERN stack. It consists of expense management, categories and daily/monthly expense reports. Test credentials are in the repository's README.",
        githubUrl: 'https://github.com/santimontironi/expense-manager-MERN',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://expense-manager-mern-zeta.vercel.app/'
      },
      {
        projectImage: '/images/proyectoBarbershop.png',
        projectTitle: "FullStack Barbershop",
        projectDescription: "FullStack web development project. Consists in a barbershop with service catalog, online booking and admin panel. Built with PERN stack + TailwindCSS.",
        githubUrl: 'https://github.com/santimontironi/barbershop-pern-stack',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://barbershop-pern-stack.vercel.app/',
        videoURL: 'https://www.youtube.com/watch?v=jHwb0ouNiFA'
      },
      {
        projectImage: '/images/proyectoNunoDeportes.png',
        projectTitle: "Nuno Deportes",
        projectDescription: "Project of FullStack web development. It consists in an online store of sports articles with inventory management, shopping cart and payment processing with Mercado Pago API. Built with MERN stack + TailwindCSS.",
        githubUrl: 'https://github.com/santimontironi/ecommerce-express',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://nuno-deportes.vercel.app/',
      },
      {
        projectImage: '/images/proyectoVaquitapp.png',
        projectTitle: "Vaquitapp",
        projectDescription: "This Web App consists in the management of the plan in a group of people. It´s implemented a Greedy algorithm to solve the debts of the expenses. Developed with MERN stack + TailwindCSS.",
        githubUrl: 'https://github.com/santimontironi/vaquitapp---web-application-for-expenses',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://vaquitapp-frontend.vercel.app/',
      },
      {
        projectImage: '/images/proyectoClonSlack.jpeg',
        projectTitle: "Slack Clone",
        projectDescription: "Final project of the Full Stack Diploma at UTN Bs. As. Slack clone with authentication, real-time chat channels and MERN + TailwindCSS. Backend unit-tested with Jest.",
        githubUrl: 'https://github.com/santimontironi/clon-slack-UTN',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://clon-slack-utn-frontend.vercel.app/',
      },
      {
        projectImage: '/images/proyectoGarsonic.png',
        projectTitle: "Garsonic (Music Application)",
        projectDescription: "Spotify-like music platform with Artist and User roles. Manage songs, playlists and playback. Built with MERN + TailwindCSS.",
        githubUrl: 'https://github.com/santimontironi/ecommerce-express',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://garsonic.netlify.app/',
      },
      {
        projectImage: '/images/proyectoMorfiBot.png',
        projectTitle: 'MorfiBot - Recipes generator',
        projectDescription: "AI-powered recipe generator using the OpenAI API. Enter your ingredients and get a full recipe instantly. Built with MERN + TailwindCSS.",
        githubUrl: 'https://github.com/santimontironi/aplicacion-recetas-IA',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://morfibot.netlify.app/',
      },
      {
        projectImage: '/images/proyectoClonWhatsapp.png',
        projectTitle: "WhatsApp Clone",
        projectDescription: "WhatsApp clone with chat list, contact search and add features. Final Frontend project at UTN. Built with ReactJS and CSS.",
        githubUrl: 'https://github.com/santimontironi/clon-whatsapp',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://clon-whatsapp-sm.vercel.app/',
      },
      {
        projectImage: '/images/proyectoFulboApp.png',
        projectTitle: "Soccer Match Organizer",
        projectDescription: "Tool to organize soccer matches. Enter players' names and balanced teams are generated randomly in an instant.",
        githubUrl: 'https://github.com/santimontironi/fulboApp',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://fulboapp.netlify.app/',
      },
      {
        projectImage: '/images/proyectoFullWeb.png',
        projectTitle: "My Startup Website",
        projectDescription: "Website for my web development agency. Showcases services, tech stack and a contact form for potential clients.",
        githubUrl: 'https://github.com/santimontironi/fullweb-landing-page',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://fullwebportfolio.com/',
      },
      {
        projectImage: '/images/proyectoWordle.png',
        projectTitle: "Wordle Game",
        projectDescription: "Clone of the famous Wordle game. You have 5 attempts to guess the word; each try reveals which letters are correct.",
        githubUrl: 'https://github.com/santimontironi/wordle-game',
        githubIcon: "https://img.icons8.com/?size=100&id=12599&format=png&color=ffffff",
        deployUrl: 'https://wordlegamebysm.netlify.app/',
      }
    ]
  }
}

export default projectsData
