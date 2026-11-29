/*
 * VITALIS English / Spanish language switcher.
 *
 * How it works: the pages are written in English. When Spanish is chosen this
 * script swaps each piece of text for its Spanish version from the dictionary
 * below (and swaps it back for English). It also translates text that other
 * scripts add later, such as the PDR feedback list.
 *
 * To fix or add a translation, edit the matching line in ES below:
 *   "English text exactly as it appears on the page": "Texto en español",
 */
(function () {
  "use strict";

  var ES = {
    "Skip to content": "Saltar al contenido",
    "Home": "Inicio",
    "Problem": "Problema",
    "Solution": "Solución",
    "Process": "Proceso",
    "Prototype": "Prototipo",
    "Media": "Medios",
    "Team": "Equipo",
    "Technology": "Tecnología",
    "Bibliography": "Bibliografía",
    "NASA HUNCH SFT 2026–27 • Lunar Sleep-Shift Scheduling Tool": "NASA HUNCH SFT 2026–27 • Herramienta de programación de sueño y turnos lunares",
    "Student project by Kitzel Mendiola and Hipolito Olvera.": "Proyecto estudiantil de Kitzel Mendiola y Hipolito Olvera.",
    "A student design prototype. Not a medical device.": "Un prototipo de diseño estudiantil. No es un dispositivo médico.",
    "Language": "Idioma",
    "More languages": "Más idiomas",
    "More…": "Más…",
    "Project Overview": "Resumen del proyecto",
    "Project Media": "Medios del proyecto",
    "Prototype Gallery": "Galería del prototipo",
    "The Problem": "El problema",
    "Our Process": "Nuestro proceso",
    "Milestones": "Hitos",
    "Product Refinement": "Mejoras del producto",
    "Testing": "Pruebas",
    "Our Solution": "Nuestra solución",
    "Contacts": "Contactos",
    "Materials & Technology": "Materiales y tecnología",
    "Media & Gallery": "Medios y galería",
    "PDR Feedback": "Comentarios del PDR",
    "Process & Milestones": "Proceso e hitos",
    "Prototype, Refinement & Testing": "Prototipo, mejoras y pruebas",
    "Team & Contacts": "Equipo y contactos",
    "Refinement": "Mejoras",
    "Gallery": "Galería",
    "Lunar Sleep-Shift Scheduling Tool": "Herramienta de programación de sueño y turnos lunares",
    "School ID": "ID escolar",
    "Our student-developed prototype for helping astronauts manage sleep, fatigue, naps, caffeine, and changing work shifts during space missions.": "Nuestro prototipo, desarrollado por estudiantes, para ayudar a los astronautas a manejar el sueño, la fatiga, las siestas, la cafeína y los cambios de turno de trabajo durante las misiones espaciales.",
    "VITALIS is our student-developed prototype for the NASA HUNCH SFT 2026–27 Lunar Sleep-Shift Scheduling Tool. NASA HUNCH challenged us to develop an onboard, offline system that can help astronauts manage sleep and work-shift changes while reducing fatigue during missions. The concept is designed to provide personalized sleep and wake recommendations, naps, caffeine and sleep-aid timing, fatigue monitoring, and feedback while still allowing mission operations to override recommendations when necessary.": "VITALIS es nuestro prototipo, desarrollado por estudiantes, para la Herramienta de programación de sueño y turnos lunares (Lunar Sleep-Shift Scheduling Tool) de NASA HUNCH SFT 2026–27. NASA HUNCH nos retó a desarrollar un sistema a bordo, sin conexión a internet, que ayude a los astronautas a manejar los cambios de sueño y de turno de trabajo y a reducir la fatiga durante las misiones. El concepto está diseñado para ofrecer recomendaciones personalizadas de sueño y de despertar, siestas, horarios de cafeína y de ayudas para dormir, monitoreo de la fatiga y retroalimentación, y a la vez permitir que las operaciones de la misión puedan anular las recomendaciones cuando sea necesario.",
    "Our team turned that challenge into VITALIS, a software-based prototype focused on making the system practical and accessible on mission computers or tablets. We researched astronaut sleep, circadian rhythms, fatigue, nutrition, caffeine, and wearable technology, then moved from our early hardware/wearable concept toward a software system. We built the prototype with Flutter and Dart and developed features including crew profiles, authentication, sleep planning, fatigue scoring, shift scheduling, mission events, food and caffeine tracking, check-ins, saved recommendations, feedback, and history. We continue to test the system with different inputs and refine the scheduling logic so that recommendations can better respond to each crew member and the demands of mission operations.": "Nuestro equipo convirtió ese reto en VITALIS, un prototipo basado en software que busca ser práctico y accesible en las computadoras o tabletas de la misión. Investigamos el sueño de los astronautas, los ritmos circadianos, la fatiga, la nutrición, la cafeína y la tecnología portátil, y después pasamos de nuestro concepto inicial de hardware o dispositivo portátil a un sistema de software. Construimos el prototipo con Flutter y Dart y desarrollamos funciones como perfiles de la tripulación, autenticación, planificación del sueño, puntuación de fatiga, programación de turnos, eventos de la misión, seguimiento de comida y cafeína, registros diarios, recomendaciones guardadas, retroalimentación e historial. Seguimos probando el sistema con diferentes datos y mejorando la lógica de programación para que las recomendaciones respondan mejor a cada miembro de la tripulación y a las exigencias de las operaciones de la misión.",
    "Why VITALIS?": "¿Por qué VITALIS?",
    "Changing schedules": "Horarios cambiantes",
    "Different shifts can make it difficult to keep a consistent sleep schedule.": "Los distintos turnos pueden dificultar mantener un horario de sueño constante.",
    "Fatigue": "Fatiga",
    "Not getting enough sleep can affect alertness, concentration, memory, mood, and performance.": "No dormir lo suficiente puede afectar el estado de alerta, la concentración, la memoria, el estado de ánimo y el rendimiento.",
    "Mission operations": "Operaciones de la misión",
    "Sleep opportunities need to work around important mission events and crew responsibilities.": "Los momentos de sueño deben ajustarse a los eventos importantes de la misión y a las responsabilidades de la tripulación.",
    "How VITALIS works": "Cómo funciona VITALIS",
    "Sleep Planner": "Planificador de sueño",
    "Creates recommendations using sleep history, fatigue, hours awake, caffeine, shifts, and mission events.": "Crea recomendaciones a partir del historial de sueño, la fatiga, las horas despierto, la cafeína, los turnos y los eventos de la misión.",
    "Fatigue Score": "Puntuación de fatiga",
    "Uses a 0–100 score to estimate fatigue and guide recommendations.": "Usa una puntuación de 0 a 100 para estimar la fatiga y orientar las recomendaciones.",
    "Shift Scheduling": "Programación de turnos",
    "Supports Night, Morning, and Evening shifts.": "Admite turnos de noche, de mañana y de tarde.",
    "Check-In": "Registro diario",
    "Crew can record sleep, alertness, fatigue, and recommendation effectiveness.": "La tripulación puede registrar su sueño, su estado de alerta, su fatiga y qué tan eficaz fue la recomendación.",
    "Food & Caffeine": "Comida y cafeína",
    "Tracks information that can be considered by the sleep planner.": "Registra información que el planificador de sueño puede tomar en cuenta.",
    "Feedback": "Retroalimentación",
    "Saved feedback can help VITALIS adjust future recommendations.": "La retroalimentación guardada ayuda a VITALIS a ajustar las recomendaciones futuras.",
    "From idea to prototype": "De la idea al prototipo",
    "Research": "Investigación",
    "Design": "Diseño",
    "Build": "Construcción",
    "Test & Refine": "Probar y mejorar",
    "Sleep, fatigue, circadian rhythms, nutrition, caffeine, and NASA research.": "Sueño, fatiga, ritmos circadianos, nutrición, cafeína e investigación de la NASA.",
    "Explored a wearable/device idea before moving toward a software solution.": "Exploramos la idea de un dispositivo portátil antes de pasar a una solución de software.",
    "Developed the prototype with Flutter, Dart, authentication, and a local database.": "Desarrollamos el prototipo con Flutter, Dart, autenticación y una base de datos local.",
    "Tested different inputs and continued improving the scheduling system.": "Probamos diferentes datos de entrada y seguimos mejorando el sistema de programación.",
    "“Success usually comes to those who are too busy to be looking for it.” — Henry David Thoreau": "“El éxito suele llegar a quienes están demasiado ocupados para andar buscándolo.” — Henry David Thoreau",
    "Project development": "Desarrollo del proyecto",
    "AUGUST 2026": "AGOSTO 2026",
    "Project beginning": "Inicio del proyecto",
    "We brainstormed solutions for astronaut sleep scheduling and explored hardware, biological sleep timing, health tracking, and recommendation systems.": "Pensamos soluciones para programar el sueño de los astronautas y exploramos hardware, los tiempos biológicos del sueño, el monitoreo de la salud y los sistemas de recomendación.",
    "SEPTEMBER 2026 • MILESTONE 1": "SEPTIEMBRE 2026 • HITO 1",
    "First working prototype": "Primer prototipo funcional",
    "We built the first software prototype and tested its sleep recommendations.": "Construimos el primer prototipo de software y probamos sus recomendaciones de sueño.",
    "SEPTEMBER–OCTOBER 2026 • MILESTONE 2": "SEPTIEMBRE–OCTUBRE 2026 • HITO 2",
    "Personalized scheduling system": "Sistema de programación personalizado",
    "We added fatigue scoring, shifts, mission events, crew management, food/caffeine tracking, check-ins, recommendations, feedback, authentication, and history.": "Agregamos la puntuación de fatiga, los turnos, los eventos de la misión, la gestión de la tripulación, el seguimiento de comida y cafeína, los registros diarios, las recomendaciones, la retroalimentación, la autenticación y el historial.",
    "NEXT": "SIGUIENTE",
    "Continue refinement": "Seguir mejorando",
    "Our next focus is improving the sleep algorithm and testing more scenarios.": "Nuestro siguiente enfoque es mejorar el algoritmo de sueño y probar más escenarios.",
    "What we built": "Lo que construimos",
    "VITALIS currently has nine main tabs. The information available depends on whether someone signs in as a crew member or as a crew manager.": "Actualmente VITALIS tiene nueve pestañas principales. La información disponible depende de si la persona inicia sesión como miembro de la tripulación o como administrador de la tripulación.",
    "Crew Member Account": "Cuenta de miembro de la tripulación",
    "A crew member can use the app for their own information and cannot access the full crew-management view.": "Un miembro de la tripulación puede usar la aplicación para su propia información y no puede acceder a la vista completa de gestión de la tripulación.",
    "Home:": "Home (Inicio):",
    "Personal status, fatigue information, and recommendations.": "Estado personal, información de fatiga y recomendaciones.",
    "Schedule:": "Schedule (Horario):",
    "View the schedule and mission events relevant to planning.": "Ver el horario y los eventos de la misión relevantes para la planificación.",
    "Sleep Plan:": "Sleep Plan (Plan de sueño):",
    "Generate and save a personalized sleep plan.": "Generar y guardar un plan de sueño personalizado.",
    "Crew:": "Crew (Tripulación):",
    "Opens a personal profile view rather than the full crew manager.": "Abre una vista de perfil personal en lugar del administrador completo de la tripulación.",
    "Food:": "Food (Comida):",
    "Track personal food and caffeine information.": "Registrar la información personal de comida y cafeína.",
    "Shift:": "Shift (Turno):",
    "View the assigned work shift.": "Ver el turno de trabajo asignado.",
    "Check-In:": "Check-In (Registro diario):",
    "Record sleep, alertness, fatigue, comments, and how effective the previous recommendation was.": "Registrar el sueño, el estado de alerta, la fatiga, comentarios y qué tan eficaz fue la recomendación anterior.",
    "History:": "History (Historial):",
    "Review personal check-ins, feedback, and saved sleep recommendations.": "Revisar los registros diarios, la retroalimentación y las recomendaciones de sueño guardadas.",
    "Settings:": "Settings (Ajustes):",
    "Change app appearance, font options, and account settings.": "Cambiar la apariencia de la aplicación, las opciones de letra y los ajustes de la cuenta.",
    "Crew Manager Account": "Cuenta de administrador de la tripulación",
    "A manager has access to broader crew information and can select crew members in supported screens.": "Un administrador tiene acceso a información más amplia de la tripulación y puede elegir a los miembros de la tripulación en las pantallas compatibles.",
    "View the overall crew dashboard.": "Ver el panel general de la tripulación.",
    "Review mission events that may affect sleep opportunities.": "Revisar los eventos de la misión que pueden afectar los momentos de sueño.",
    "Select a crew member and generate their plan using available sleep and fatigue information.": "Elegir a un miembro de la tripulación y generar su plan con la información de sueño y fatiga disponible.",
    "View and manage crew profiles.": "Ver y administrar los perfiles de la tripulación.",
    "Select crew members and review their food and caffeine tracking.": "Elegir a los miembros de la tripulación y revisar su seguimiento de comida y cafeína.",
    "Review and manage crew shift assignments.": "Revisar y administrar los turnos asignados a la tripulación.",
    "Select a crew member and save a check-in and recommendation feedback.": "Elegir a un miembro de la tripulación y guardar un registro diario y su opinión sobre la recomendación.",
    "Review crew members’ check-ins, feedback, and saved recommendations.": "Revisar los registros diarios, la retroalimentación y las recomendaciones guardadas de los miembros de la tripulación.",
    "Authentication": "Autenticación",
    "Email sign-in and verification identify the account and its assigned role.": "El inicio de sesión con correo electrónico y su verificación identifican la cuenta y el rol asignado.",
    "Local Data": "Datos locales",
    "The prototype stores operational app data in a local SQLite database, including sleep logs, mission events, shifts, food records, feedback, and recommendations.": "El prototipo guarda los datos de funcionamiento de la aplicación en una base de datos SQLite local, entre ellos registros de sueño, eventos de la misión, turnos, registros de comida, retroalimentación y recomendaciones.",
    "Recommendation Feedback": "Retroalimentación de las recomendaciones",
    "Check-ins can be linked to the recommendation being rated, allowing the system to consider past effectiveness when planning.": "Los registros diarios se pueden vincular con la recomendación que se está calificando, para que el sistema considere su eficacia anterior al planificar.",
    "The role-based screens are part of the current prototype. Full secure multi-device data synchronization and public deployment are future work, not completed features.": "Las pantallas según el rol forman parte del prototipo actual. La sincronización segura de datos entre varios dispositivos y el lanzamiento público son trabajo futuro, no funciones terminadas.",
    "What we added & refined": "Lo que agregamos y mejoramos",
    "What We Added": "Lo que agregamos",
    "Sleep planner": "Planificador de sueño",
    "Fatigue score": "Puntuación de fatiga",
    "Shift scheduling": "Programación de turnos",
    "Mission events": "Eventos de la misión",
    "Check-ins": "Registros diarios",
    "Food and caffeine tracking": "Seguimiento de comida y cafeína",
    "Sleep history": "Historial de sueño",
    "Crew profiles": "Perfiles de la tripulación",
    "Saved recommendations": "Recomendaciones guardadas",
    "Feedback system": "Sistema de retroalimentación",
    "What We Refined": "Lo que mejoramos",
    "More personalized sleep times": "Horarios de sueño más personalizados",
    "Fatigue calculations": "Cálculos de fatiga",
    "Sleep history in planning": "Historial de sueño en la planificación",
    "Hours awake": "Horas despierto",
    "Caffeine information": "Información de cafeína",
    "Work shifts": "Turnos de trabajo",
    "Mission conflicts": "Conflictos con la misión",
    "Feedback-based recommendations": "Recomendaciones basadas en la retroalimentación",
    "App layout and organization": "Diseño y organización de la aplicación",
    "How we tested and what we learned": "Cómo probamos y qué aprendimos",
    "Testing has been used to find weaknesses in the recommendations, check that new features save information correctly, and guide the next round of improvements. The results described here are prototype-development findings, not clinical validation.": "Usamos las pruebas para encontrar debilidades en las recomendaciones, comprobar que las funciones nuevas guarden bien la información y orientar la siguiente ronda de mejoras. Los resultados que se describen aquí son hallazgos del desarrollo del prototipo, no una validación clínica.",
    "1. Initial test": "1. Prueba inicial",
    "We began by testing the early prototype with five test subjects. We compared the sleep recommendations it produced and checked whether the results seemed individualized.": "Empezamos probando el prototipo inicial con cinco sujetos de prueba. Comparamos las recomendaciones de sueño que generó y revisamos si los resultados parecían individualizados.",
    "2. Main issue found": "2. Problema principal encontrado",
    "The first version recommended the same 22:00 sleep time to everyone. This showed that the prototype was not responding enough to differences between users.": "La primera versión recomendaba la misma hora de dormir, las 22:00, para todos. Esto demostró que el prototipo no respondía lo suficiente a las diferencias entre usuarios.",
    "3. Changes made": "3. Cambios realizados",
    "We expanded the sleep planner so it could consider more information instead of relying on one general sleep time.": "Ampliamos el planificador de sueño para que considere más información en lugar de depender de una sola hora de dormir general.",
    "Inputs we now check": "Datos que ahora revisamos",
    "Recent sleep history and estimated sleep debt": "Historial de sueño reciente y deuda de sueño estimada",
    "Hours the person has been awake": "Horas que la persona lleva despierta",
    "Previous fatigue score": "Puntuación de fatiga anterior",
    "Caffeine recorded for the day": "Cafeína registrada en el día",
    "Assigned work shift": "Turno de trabajo asignado",
    "Mission events and possible sleep conflicts": "Eventos de la misión y posibles conflictos con el sueño",
    "Check-in alertness rating": "Calificación de alerta del registro diario",
    "How effective the previous recommendation was": "Qué tan eficaz fue la recomendación anterior",
    "App and data checks": "Revisiones de la aplicación y de los datos",
    "Generated sleep plans and saved recommendations": "Planes de sueño generados y recomendaciones guardadas",
    "Check-ins recording sleep and feedback": "Registros diarios que guardan el sueño y la retroalimentación",
    "Feedback linked to the recommendation being rated": "Retroalimentación vinculada con la recomendación que se califica",
    "History displaying check-ins and saved recommendations": "Historial que muestra los registros diarios y las recomendaciones guardadas",
    "Different views for crew members and managers": "Vistas diferentes para los miembros de la tripulación y los administradores",
    "Database version update and retention of existing data during migration": "Actualización de la versión de la base de datos y conservación de los datos existentes durante la migración",
    "Flutter Analyzer to check the code for reported issues": "Flutter Analyzer para revisar el código en busca de problemas reportados",
    "What testing has shown so far": "Lo que han mostrado las pruebas hasta ahora",
    "The first test revealed that a fixed sleep time was not enough. As the prototype developed, the planner gained more inputs related to sleep, fatigue, caffeine, shifts, mission events, and feedback. These changes make the plan more responsive to the information entered, but they do not prove that every recommendation is correct or medically validated. Some different inputs may still produce similar results, so the scheduling logic needs continued refinement.": "La primera prueba reveló que una hora de dormir fija no era suficiente. A medida que se desarrolló el prototipo, el planificador incorporó más datos sobre el sueño, la fatiga, la cafeína, los turnos, los eventos de la misión y la retroalimentación. Estos cambios hacen que el plan responda mejor a la información ingresada, pero no prueban que cada recomendación sea correcta ni esté validada médicamente. Algunos datos distintos todavía pueden producir resultados parecidos, por lo que la lógica de programación necesita seguir mejorando.",
    "What we still need to test": "Lo que todavía falta probar",
    "Combinations of short sleep, high fatigue, long hours awake, and caffeine use.": "Combinaciones de poco sueño, fatiga alta, muchas horas despierto y consumo de cafeína.",
    "Mission events that overlap with a planned sleep period, including several conflicts on the same day.": "Eventos de la misión que coinciden con un periodo de sueño planeado, incluidos varios conflictos el mismo día.",
    "Changes between Night, Morning, and Evening shifts.": "Cambios entre los turnos de noche, de mañana y de tarde.",
    "Whether plans remain reasonable when little or no sleep history is available.": "Si los planes siguen siendo razonables cuando hay poco historial de sueño o ninguno.",
    "Whether repeated check-ins and effectiveness ratings consistently influence later recommendations.": "Si los registros diarios repetidos y las calificaciones de eficacia influyen de manera constante en las recomendaciones posteriores.",
    "Whether each role sees only the appropriate information when tested across more accounts and devices.": "Si cada rol ve solo la información que le corresponde al probar con más cuentas y dispositivos.",
    "More test cases with different users and edge cases before making stronger claims about performance.": "Más casos de prueba con distintos usuarios y casos extremos antes de afirmar con más fuerza cómo funciona.",
    "Videos, D.A.A.N., and Brochure": "Videos, D.A.A.N. y folleto",
    "VITALIS Project Channel": "Canal del proyecto VITALIS",
    "Watch our VITALIS prototype demonstrations, testing, and project updates.": "Mira las demostraciones de nuestro prototipo VITALIS, las pruebas y las novedades del proyecto.",
    "Open YouTube →": "Abrir YouTube →",
    "Our D.A.A.N.": "Nuestro D.A.A.N.",
    "View our Daily/Weekly engineering notebook and project documentation.": "Consulta nuestro cuaderno de ingeniería diario/semanal y la documentación del proyecto.",
    "Open D.A.A.N. →": "Abrir D.A.A.N. →",
    "Our Brochure": "Nuestro folleto",
    "Brochure — Side 1": "Folleto — Lado 1",
    "Brochure — Side 2": "Folleto — Lado 2",
    "Our Presentation": "Nuestra presentación",
    "Our Prototype Development": "Desarrollo de nuestro prototipo",
    "These images document the different stages of our VITALIS prototype and development process.": "Estas imágenes documentan las diferentes etapas de nuestro prototipo VITALIS y de su proceso de desarrollo.",
    "Gallery image": "Imagen de la galería",
    "Close": "Cerrar",
    "What the judges and other teams told us at our Preliminary Design Review, sorted by who said it and what it asks us to change, plus where each item lands in our next steps.": "Lo que nos dijeron los jueces y otros equipos en nuestra Revisión Preliminar de Diseño (PDR), ordenado por quién lo dijo y qué nos pide cambiar, y dónde queda cada punto en nuestros próximos pasos.",
    "What a PDR is": "Qué es un PDR",
    "The feedback": "Los comentarios",
    "Next steps": "Próximos pasos",
    "Source material": "Material de consulta",
    "Overview": "Resumen",
    "A Preliminary Design Review is an early checkpoint. The team presents its design and plan before the final build, and reviewers check that the approach can meet the requirements and point out risks while changes are still easy to make. Our review gave us comments from the judges, Ms. Westover and Mr. Hayes, and from the other teams.": "Una Revisión Preliminar de Diseño (PDR, por sus siglas en inglés) es un punto de control temprano. El equipo presenta su diseño y su plan antes de la construcción final, y los revisores comprueban que el enfoque pueda cumplir los requisitos y señalan riesgos mientras todavía es fácil hacer cambios. Nuestra revisión nos dio comentarios de los jueces, la Sra. Westover y el Sr. Hayes, y de los otros equipos.",
    "Done": "Listo",
    "Concept": "Concepto",
    "Problem, crew needs and a first version of the app.": "El problema, las necesidades de la tripulación y una primera versión de la aplicación.",
    "We are here • reviewed": "Estamos aquí • revisado",
    "Design presented, feedback collected, changes now being planned.": "Diseño presentado, comentarios recopilados y cambios en planeación.",
    "Next": "Siguiente",
    "Critical Design Review. Usually a more detailed, near-final check of the design.": "Revisión Crítica de Diseño (CDR). Normalmente es una revisión más detallada del diseño, casi final.",
    "Later": "Más adelante",
    "Final delivery": "Entrega final",
    "Finished app and project package.": "Aplicación terminada y paquete completo del proyecto.",
    "What reviewers look for": "Lo que buscan los revisores",
    "Does the design solve the stated problem for the real users, and what could go wrong?": "¿El diseño resuelve el problema planteado para los usuarios reales y qué podría salir mal?",
    "What we do with it": "Qué hacemos con esto",
    "List every comment, group the repeats, and decide what goes into the app and in what order.": "Anotamos cada comentario, agrupamos los que se repiten y decidimos qué entra en la aplicación y en qué orden.",
    "Why repeats matter": "Por qué importan los comentarios repetidos",
    "When both judges raise the same point, it moves to the top of our list.": "Cuando los dos jueces plantean el mismo punto, pasa al principio de nuestra lista.",
    "Judges and teams": "Jueces y equipos",
    "Each line is one request, reworded for clarity. Tags show who asked. A dashed tag means the item is not yet part of our next steps.": "Cada línea es una petición, redactada de nuevo para que sea más clara. Las etiquetas muestran quién la hizo. Una etiqueta con línea punteada significa que el punto todavía no forma parte de nuestros próximos pasos.",
    "Who": "Quién",
    "Topic": "Tema",
    "Plan": "Plan",
    "Our plan": "Nuestro plan",
    "Our own plan, in the order we want to build it. The line under each step shows how many feedback items it covers.": "Nuestro propio plan, en el orden en que queremos construirlo. La línea debajo de cada paso muestra cuántos comentarios abarca.",
    "Links": "Enlaces",
    "Project slides": "Diapositivas del proyecto",
    "The deck with more background on the project.": "La presentación con más información de fondo sobre el proyecto.",
    "Open in Google Slides": "Abrir en Google Slides",
    "Research notes from the NASA HUNCH site.": "Notas de investigación del sitio de NASA HUNCH.",
    "Open in Google Docs": "Abrir en Google Docs",
    "Examples of Excellence": "Ejemplos de excelencia",
    "Samples of innovation and other points and comments.": "Ejemplos de innovación y otros puntos y comentarios.",
    "Mr. Hayes wrote doses as grams. Melatonin and caffeine doses are normally given in milligrams, so we will confirm the units with a reliable source before they go into the app.": "El Sr. Hayes escribió las dosis en gramos. Las dosis de melatonina y de cafeína normalmente se expresan en miligramos, así que confirmaremos las unidades con una fuente confiable antes de incluirlas en la aplicación.",
    "All": "Todos",
    "Ms. Westover": "Sra. Westover",
    "Mr. Hayes": "Sr. Hayes",
    "Raised by both": "Planteado por ambos",
    "In our plan": "En nuestro plan",
    "Not in plan yet": "Aún no está en el plan",
    "From our own plan": "De nuestro propio plan",
    "No feedback matches these filters.": "Ningún comentario coincide con estos filtros.",
    "Shifts and overrides": "Turnos y anulaciones",
    "Caffeine, melatonin and dosing": "Cafeína, melatonina y dosificación",
    "Falling asleep, waking and tracking": "Quedarse dormido, despertar y seguimiento",
    "Fatigue and alertness": "Fatiga y estado de alerta",
    "Real-time data": "Datos en tiempo real",
    "Food and light": "Comida y luz",
    "Sleeping, deep blue": "Dormir, azul oscuro",
    "Laying down, light blue": "Acostado, azul claro",
    "Eating, orange": "Comer, naranja",
    "Working, yellow": "Trabajar, amarillo",
    "Free time, green": "Tiempo libre, verde",
    "Exercising, red": "Ejercicio, rojo",
    "Full-week color-coded schedule": "Horario semanal completo con colores",
    "Every hour of the week on the home screen, built from the sleep and check-in tabs. Managers click a name to see and edit that person's schedule. Crew see their own.": "Cada hora de la semana en la pantalla de inicio, creada a partir de las pestañas de sueño y de registro diario. Los administradores hacen clic en un nombre para ver y editar el horario de esa persona. La tripulación ve el suyo.",
    "Food system": "Sistema de comida",
    "Add calories, tie meals to the schedule and the recommendations, and tell astronauts when to eat so they are not eating right before bed.": "Agregar calorías, vincular las comidas con el horario y las recomendaciones, y avisar a los astronautas cuándo comer para que no coman justo antes de dormir.",
    "Shift change warning and override": "Aviso de cambio de turno y anulación",
    "Warn before a shift changes and let the user override the recommended schedule. Today the app blocks changes after a full week of check-ins.": "Avisar antes de que cambie un turno y dejar que el usuario anule el horario recomendado. Hoy la aplicación bloquea los cambios después de una semana completa de registros diarios.",
    "Review the NASA HUNCH links": "Revisar los enlaces de NASA HUNCH",
    "Read the research links on the HUNCH site, report what they say, and add them to the plan.": "Leer los enlaces de investigación del sitio de HUNCH, informar lo que dicen y agregarlos al plan.",
    "Astronaut-chosen sleep time": "Hora de dormir elegida por el astronauta",
    "Let each astronaut pick when they sleep in the sleep tab, since some prefer to sleep later.": "Dejar que cada astronauta elija cuándo duerme en la pestaña de sueño, ya que algunos prefieren dormir más tarde.",
    "Epworth Sleepiness Scale in check-in": "Escala de somnolencia de Epworth en el registro diario",
    "Use the scale to produce an alertness score and feed it into the check-in and the rest of the app.": "Usar la escala para obtener una puntuación de alerta e incorporarla al registro diario y al resto de la aplicación.",
    "UTC clock": "Reloj UTC",
    "Run a UTC clock and base the app's timing on it.": "Usar un reloj UTC y basar en él los tiempos de la aplicación.",
    "Email reminders": "Recordatorios por correo electrónico",
    "Email reminders to check in and log sleep.": "Recordatorios por correo electrónico para hacer el registro diario y anotar el sueño.",
    "Apple Watch and Apple Health": "Apple Watch y Apple Health",
    "Bring in temperature and heart rate, and connect to Apple Health, to fit sleep recommendations to each astronaut and track sleep quality.": "Incorporar la temperatura y la frecuencia cardiaca, y conectarse a Apple Health, para ajustar las recomendaciones de sueño a cada astronauta y dar seguimiento a la calidad del sueño.",
    "Other devices": "Otros dispositivos",
    "Make the app run on other devices so we can start sharing it.": "Hacer que la aplicación funcione en otros dispositivos para poder empezar a compartirla.",
    "Ask “Are you changing your shift? Yes or No” and warn before a shift is changed.": "Preguntar “¿Va a cambiar de turno? Sí o No” y avisar antes de que se cambie un turno.",
    "Change shifts gradually, never from day to night in one step, and give a plan for how to shift the work schedule step by step for the best sleep.": "Cambiar los turnos de forma gradual, nunca de día a noche de un solo paso, y dar un plan para mover el horario de trabajo paso a paso y lograr el mejor sueño.",
    "Fix the override. It does not work when the app has picked the best sleep schedule.": "Arreglar la anulación. No funciona cuando la aplicación ya eligió el mejor horario de sueño.",
    "Auto-navigate shifts so the schedule can be rebuilt quickly in an emergency such as a solar storm.": "Reorganizar los turnos automáticamente para poder rehacer el horario con rapidez en una emergencia, como una tormenta solar.",
    "Shifts follow the schedule automatically. The mission plan comes first, ahead of sleep.": "Los turnos siguen el horario automáticamente. El plan de la misión va primero, antes que el sueño.",
    "When a shift starts early, show the fatigue score and a recommendation.": "Cuando un turno empieza temprano, mostrar la puntuación de fatiga y una recomendación.",
    "Operations crew have no time for tests, so the app should do the scheduling work and give recommendations.": "El personal de operaciones no tiene tiempo para pruebas, así que la aplicación debe encargarse de la programación y dar recomendaciones.",
    "Step 6 adds a questionnaire. Keep it short or let the watch fill in what it can.": "El paso 6 agrega un cuestionario. Hay que mantenerlo corto o dejar que el reloj llene lo que pueda.",
    "Give dosage recommendations, for example melatonin to sleep and caffeine to wake.": "Dar recomendaciones de dosis, por ejemplo melatonina para dormir y cafeína para despertar.",
    "Mr. Hayes noted grams. Check units before building.": "El Sr. Hayes anotó gramos. Hay que revisar las unidades antes de construirlo.",
    "Account for caffeine metabolism and how it affects sleep. Crew may have no space in the schedule to sleep if caffeine is timed badly.": "Tomar en cuenta el metabolismo de la cafeína y cómo afecta el sueño. Es posible que la tripulación no tenga espacio en el horario para dormir si la cafeína se toma a mala hora.",
    "Offer medical aids and specific caffeine and melatonin levels.": "Ofrecer ayudas médicas y niveles específicos de cafeína y melatonina.",
    "Measure when someone falls asleep, not when they lie down, and optimize the time it takes to fall asleep.": "Medir cuándo se duerme una persona, no cuándo se acuesta, y optimizar el tiempo que tarda en dormirse.",
    "Include the wake-up process and routine, and different ways of waking.": "Incluir el proceso y la rutina de despertar, y distintas maneras de despertar.",
    "Recommend a sleep time and schedule a wind-down before it.": "Recomendar una hora de dormir y programar un tiempo para relajarse antes.",
    "Optimize the amount of sleep and track when people sleep.": "Optimizar la cantidad de sueño y registrar cuándo duerme la gente.",
    "Take sleep apnea into account.": "Tomar en cuenta la apnea del sueño.",
    "Schedule every 15 minutes of the day.": "Programar cada 15 minutos del día.",
    "Our plan is hourly. A 15-minute grid is the finer option.": "Nuestro plan es por hora. Una cuadrícula de 15 minutos sería la opción más precisa.",
    "Connect the Epworth Sleepiness Scale to alertness in the check-in tab.": "Conectar la escala de somnolencia de Epworth con el estado de alerta en la pestaña de registro diario.",
    "Explain the fatigue score: 0 is not fatigued and 100 is very fatigued.": "Explicar la puntuación de fatiga: 0 es sin fatiga y 100 es mucha fatiga.",
    "Look up what cognitive impact means and how to measure it.": "Investigar qué significa el impacto cognitivo y cómo medirlo.",
    "Use real-time data. Pick one method, such as an Apple Watch, to collect data, measure sleep quality and factor in brain waves.": "Usar datos en tiempo real. Elegir un método, como un Apple Watch, para recopilar datos, medir la calidad del sueño y tomar en cuenta las ondas cerebrales.",
    "Let people access their data as a log.": "Dejar que las personas consulten sus datos en forma de registro.",
    "Research foods that help with waking and with sleeping.": "Investigar alimentos que ayuden a despertar y a dormir.",
    "Look at LED light frequencies.": "Estudiar las frecuencias de la luz LED.",
    "Our team": "Nuestro equipo",
    "Student team member • Research, project planning, and reviewing how the design communicates the VITALIS concept.": "Integrante estudiantil del equipo • Investigación, planeación del proyecto y revisión de cómo el diseño comunica el concepto de VITALIS.",
    "Helps organize project information and supporting research.": "Ayuda a organizar la información del proyecto y la investigación de apoyo.",
    "Contributes ideas during design discussions and reviews project materials for clarity.": "Aporta ideas en las conversaciones sobre el diseño y revisa que los materiales del proyecto se entiendan con claridad.",
    "Student team member • Project coordination, research, and software development.": "Integrante estudiantil del equipo • Coordinación del proyecto, investigación y desarrollo de software.",
    "Coordinates development priorities and helps track the team’s progress.": "Coordina las prioridades del desarrollo y ayuda a dar seguimiento al avance del equipo.",
    "Works on the Flutter prototype, database features, testing, and troubleshooting.": "Trabaja en el prototipo de Flutter, las funciones de la base de datos, las pruebas y la solución de problemas.",
    "Teacher and project mentor • Provides guidance and supports the team through the NASA HUNCH project process.": "Maestra y mentora del proyecto • Orienta al equipo y lo apoya durante el proceso del proyecto de NASA HUNCH.",
    "Team role descriptions summarize our project responsibilities and can be updated as responsibilities change.": "Las descripciones de los roles del equipo resumen nuestras responsabilidades en el proyecto y se pueden actualizar cuando cambien.",
    "Contact the VITALIS team": "Comunícate con el equipo de VITALIS",
    "What we used": "Lo que usamos",
    "Physical": "Físico",
    "Software": "Software",
    "Windows laptop/computer, 3D-printed presentation prototype/design, and presentation materials.": "Laptop o computadora con Windows, prototipo o diseño de presentación impreso en 3D y materiales de presentación.",
    "Visual Studio Code, Flutter, Dart, SQLite/local database tools, Supabase, and Bluetooth-related research/tools.": "Visual Studio Code, Flutter, Dart, herramientas de SQLite y bases de datos locales, Supabase e investigación y herramientas relacionadas con Bluetooth.",
    "NASA resources, NASA HUNCH information, sleep and circadian research, melatonin and caffeine research, fatigue research, and wearable technology research.": "Recursos de la NASA, información de NASA HUNCH, investigación sobre el sueño y los ritmos circadianos, investigación sobre la melatonina y la cafeína, investigación sobre la fatiga e investigación sobre tecnología portátil.",
    "References": "Referencias",
    "References are grouped by topic and numbered. They follow an APA-style format. Where we have written how a source supported our research or prototype development, the description appears under the entry.": "Las referencias están agrupadas por tema y numeradas. Siguen un formato de estilo APA. Cuando escribimos cómo una fuente apoyó nuestra investigación o el desarrollo del prototipo, la descripción aparece debajo de la entrada. Los títulos de las fuentes se muestran en su idioma original (inglés).",
    "NASA and spaceflight research": "Investigación de la NASA y de los vuelos espaciales",
    "Helped us understand food considerations in space and informed the context for the food-tracking feature.": "Nos ayudó a entender las consideraciones sobre la comida en el espacio y dio contexto a la función de seguimiento de comida.",
    "Supported our understanding of why nutrition matters for crew health and performance.": "Apoyó nuestra comprensión de por qué la nutrición importa para la salud y el rendimiento de la tripulación.",
    "Provided background on planning and managing food for spaceflight, informing our prototype food and inventory ideas.": "Aportó información de fondo sobre cómo planear y manejar la comida para los vuelos espaciales, y orientó nuestras ideas de comida e inventario para el prototipo.",
    "Helped ground our food and nutrition research in NASA’s crew-health context.": "Ayudó a situar nuestra investigación de comida y nutrición en el contexto de salud de la tripulación de la NASA.",
    "Provided broader context for the systems and crew needs that a spaceflight tool must consider.": "Dio un contexto más amplio sobre los sistemas y las necesidades de la tripulación que una herramienta para vuelos espaciales debe considerar.",
    "Helped us consider habitability and crew-support requirements when framing the project.": "Nos ayudó a considerar la habitabilidad y los requisitos de apoyo a la tripulación al plantear el proyecto.",
    "Provided an example of food planned for a real NASA mission and helped inform our NASA-inspired prototype food list.": "Dio un ejemplo de la comida planeada para una misión real de la NASA y ayudó a orientar la lista de comida del prototipo, inspirada en la NASA.",
    "Provided additional background on nutrition during spaceflight. Our in-app food values remain prototype estimates, not official NASA nutritional data.": "Aportó más información de fondo sobre la nutrición durante los vuelos espaciales. Los valores de comida de la aplicación siguen siendo estimaciones del prototipo, no datos nutricionales oficiales de la NASA.",
    "Sleep, fatigue, and circadian rhythm research": "Investigación sobre el sueño, la fatiga y los ritmos circadianos",
    "Caffeine, medication, and alertness research": "Investigación sobre la cafeína, los medicamentos y el estado de alerta",
    "Nutrition and lighting research": "Investigación sobre nutrición e iluminación",
    "Software and prototype development": "Desarrollo del software y del prototipo",
    "Used as a reference while building the app interface, navigation, screens, and desktop prototype.": "Se usó como referencia al construir la interfaz de la aplicación, la navegación, las pantallas y el prototipo de escritorio.",
    "Supported our coding work and helped us understand the language used to build VITALIS.": "Apoyó nuestro trabajo de programación y nos ayudó a entender el lenguaje con el que se construye VITALIS.",
    "Used while implementing email authentication and user profiles for account roles.": "Se usó al implementar la autenticación por correo electrónico y los perfiles de usuario según el rol de la cuenta.",
    "Helped us research possible Bluetooth connectivity for future wearable or sensor integration.": "Nos ayudó a investigar la posible conectividad Bluetooth para integrar en el futuro dispositivos portátiles o sensores.",
    "Supported our local SQLite database setup for storing prototype information on a desktop computer.": "Apoyó la configuración de nuestra base de datos SQLite local para guardar la información del prototipo en una computadora de escritorio.",
    "Provided utilities for working with file and database paths in the local app.": "Ofreció utilidades para trabajar con las rutas de archivos y de la base de datos en la aplicación local.",
    "VITALIS home": "Inicio de VITALIS",
    "VITALIS logo": "Logotipo de VITALIS",
    "VITALIS project image": "Imagen del proyecto VITALIS",
    "On this page": "En esta página",
    "VITALIS brochure side 1": "Folleto de VITALIS, lado 1",
    "VITALIS brochure side 2": "Folleto de VITALIS, lado 2",
    "VITALIS Project Presentation": "Presentación del proyecto VITALIS"
  };

  var KEY = "vitalis-lang";
  var lang = "en";

  // Extra languages use Google Translate (loaded only when one is chosen).
  var MORE = [
    ["zh-CN", "中文（简体）"], ["hi", "हिन्दी"], ["fr", "Français"], ["ar", "العربية"],
    ["bn", "বাংলা"], ["pt", "Português"], ["ru", "Русский"], ["ur", "اردو"],
    ["id", "Bahasa Indonesia"], ["de", "Deutsch"], ["ja", "日本語"], ["vi", "Tiếng Việt"],
    ["ko", "한국어"], ["it", "Italiano"], ["tr", "Türkçe"], ["tl", "Filipino"]
  ];
  var MORE_CODES = MORE.map(function (m) { return m[0]; });
  function isMore(l) { return MORE_CODES.indexOf(l) > -1; }
  var gtState = "idle"; // idle | loading | ready
  var textRec = new WeakMap();
  var attrRec = new WeakMap();
  var ATTRS = ["alt", "aria-label", "title"];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };

  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function norm(s) { return s.replace(/\s+/g, " ").trim(); }

  // Patterns for text that includes numbers or other changing parts.
  var PATTERNS = [
    [/^(\d{2}) • (.+)$/, function (m) { return m[1] + " • " + (tr(m[2]) || m[2]); }],
    [/^(\d)\. (.+)$/, function (m) { return m[1] + ". " + (tr(m[2]) || m[2]); }],
    [/^(.+) \| VITALIS NASA HUNCH$/, function (m) { var t = tr(m[1]); return t ? t + " | VITALIS NASA HUNCH" : null; }],
    [/^Gallery (\d+)$/, function (m) { return "Galería " + m[1]; }],
    [/^VITALIS prototype gallery image (\d+)$/, function (m) { return "Imagen " + m[1] + " de la galería del prototipo VITALIS"; }],
    [/^Showing (\d+) of (\d+) items\. (\d+) are not in our plan yet\.$/, function (m) {
      return "Mostrando " + m[1] + " de " + m[2] + " comentarios. " + m[3] + " todavía no están en nuestro plan.";
    }],
    [/^In plan: step (.+)$/, function (m) { return (m[1].indexOf(",") > -1 ? "En el plan: pasos " : "En el plan: paso ") + m[1]; }],
    [/^Covers (\d+) feedback items?$/, function (m) { return "Abarca " + m[1] + (m[1] === "1" ? " comentario" : " comentarios"); }]
  ];

  function tr(core) {
    if (has(ES, core)) return ES[core];
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = core.match(PATTERNS[i][0]);
      if (m) { var out = PATTERNS[i][1](m); if (out) return out; }
    }
    return null;
  }

  function translate(orig) {
    var core = norm(orig);
    if (!core) return orig;
    var t = tr(core);
    if (t === null) return orig;
    var m = orig.match(/^(\s*)[\s\S]*?(\s*)$/);
    return m[1] + t + m[2];
  }

  function processText(node) {
    var p = node.parentNode;
    if (!p || SKIP[p.nodeName]) return;
    var rec = textRec.get(node), orig;
    orig = rec && node.nodeValue === rec.t ? rec.o : node.nodeValue;
    var target = lang === "es" ? translate(orig) : orig;
    if (node.nodeValue !== target) node.nodeValue = target;
    textRec.set(node, { o: orig, t: target });
  }

  function processAttr(el, name) {
    var cur = el.getAttribute(name);
    if (cur === null) return;
    var recs = attrRec.get(el);
    if (!recs) { recs = {}; attrRec.set(el, recs); }
    var rec = recs[name];
    var orig = rec && cur === rec.t ? rec.o : cur;
    var target = lang === "es" ? translate(orig) : orig;
    if (cur !== target) el.setAttribute(name, target);
    recs[name] = { o: orig, t: target };
  }

  function walk(root) {
    if (root.nodeType === 3) { processText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    var base = root.nodeType === 9 ? root.documentElement : root;
    var w = document.createTreeWalker(base, NodeFilter.SHOW_TEXT, null);
    var n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(processText);
    var els = base.querySelectorAll("[alt],[aria-label],[title]");
    for (var i = 0; i < els.length; i++) ATTRS.forEach(function (a) { processAttr(els[i], a); });
    ATTRS.forEach(function (a) { if (base.hasAttribute && base.hasAttribute(a)) processAttr(base, a); });
  }

  var observer = null;
  function observe() {
    if (observer) observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  function onMutations(list) {
    observer.disconnect();
    if (lang === "es") {
      list.forEach(function (m) {
        if (m.type === "childList") {
          for (var i = 0; i < m.addedNodes.length; i++) walk(m.addedNodes[i]);
        } else if (m.type === "characterData") {
          processText(m.target);
        } else if (m.type === "attributes") {
          processAttr(m.target, m.attributeName);
        }
      });
    }
    observer.takeRecords();
    observe();
  }

  function save(l) { try { localStorage.setItem(KEY, l); } catch (e) { /* storage unavailable */ } }
  function load() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  // ----- Google Translate (only for the "More languages" menu) -----
  function setCookie(value) {
    var base = "googtrans=" + value + "; path=/";
    document.cookie = value ? base : "googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    if (!value && location.hostname.indexOf(".") > -1) {
      document.cookie = "googtrans=; path=/; domain=" + location.hostname + "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
  }

  function pickCombo(code, tries) {
    var combo = document.querySelector("select.goog-te-combo");
    if (combo) {
      if (combo.value !== code) {
        combo.value = code;
        combo.dispatchEvent(new Event("change"));
      }
      return;
    }
    if (tries < 40) setTimeout(function () { pickCombo(code, tries + 1); }, 150);
  }

  function ensureGoogle(code) {
    if (gtState === "ready") { pickCombo(code, 0); return; }
    if (gtState === "loading") return;
    gtState = "loading";
    var holder = document.createElement("div");
    holder.id = "google_translate_element";
    holder.className = "notranslate";
    holder.setAttribute("aria-hidden", "true");
    holder.style.cssText = "position:absolute;left:-9999px;top:0;width:1px;height:1px;overflow:hidden";
    document.body.appendChild(holder);
    window.vitalisGoogleInit = function () {
      try {
        new window.google.translate.TranslateElement({
          pageLanguage: "en", autoDisplay: false,
          includedLanguages: MORE_CODES.join(",")
        }, "google_translate_element");
        gtState = "ready";
        pickCombo(lang, 0);
      } catch (e) { gtState = "idle"; }
    };
    var sc = document.createElement("script");
    sc.src = "https://translate.google.com/translate_a/element.js?cb=vitalisGoogleInit";
    sc.async = true;
    sc.onerror = function () { gtState = "idle"; showNotice("error"); };
    document.head.appendChild(sc);
  }

  function showNotice(kind) {
    var n = document.getElementById("gt-notice");
    if (!isMore(lang) && kind !== "error") { if (n) n.remove(); return; }
    if (!n) {
      n = document.createElement("div");
      n.id = "gt-notice";
      n.setAttribute("role", "status");
      document.body.appendChild(n);
    }
    n.innerHTML = "";
    var span = document.createElement("span");
    span.textContent = kind === "error"
      ? "Could not load Google Translate. Check your connection and try again."
      : "Automatic translation by Google Translate. It may contain mistakes.";
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = kind === "error" ? "Close" : "Show original";
    b.addEventListener("click", function () { setLang("en", true); });
    n.appendChild(span); n.appendChild(b);
  }

  function setLang(l, persist) {
    var wasMore = isMore(lang);
    var next = l === "es" ? "es" : isMore(l) ? l : "en";
    // Going from a Google language back to English/Spanish: reload for a clean page.
    if (wasMore && !isMore(next)) {
      setCookie("");
      if (persist) save(next);
      if (next === "es") { try { var u = new URL(location.href); u.searchParams.set("lang", "es"); location.replace(u.toString()); return; } catch (e) { /* fall through */ } }
      location.reload();
      return;
    }
    lang = next;
    if (persist) save(lang);
    if (observer) observer.disconnect();
    if (isMore(lang)) {
      // Google translates from English, so make sure the page is in English first.
      var keep = lang; lang = "en"; walk(document); lang = keep;
      document.documentElement.setAttribute("lang", lang);
      setCookie("/en/" + lang);
      observe();
      ensureGoogle(lang);
    } else {
      document.documentElement.setAttribute("lang", lang);
      walk(document);
      observe();
    }
    syncToggle();
    showNotice();
    try { document.dispatchEvent(new CustomEvent("vitalis:langchange", { detail: { lang: lang } })); } catch (e) { /* old browser */ }
  }

  function syncToggle() {
    var btns = document.querySelectorAll(".lang-toggle button");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-lang") === lang ? "true" : "false");
    }
    var sel = document.querySelector(".lang-toggle select");
    if (sel) sel.value = isMore(lang) ? lang : "";
  }

  function buildToggle() {
    var nav = document.querySelector("header nav");
    if (!nav || nav.querySelector(".lang-toggle")) return;
    var box = document.createElement("div");
    box.className = "lang-toggle notranslate";
    box.setAttribute("translate", "no");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Language");
    [["en", "EN", "English"], ["es", "ES", "Español"]].forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-lang", o[0]);
      b.setAttribute("lang", o[0]);
      b.setAttribute("aria-label", o[2]);
      b.textContent = o[1];
      b.addEventListener("click", function () { setLang(o[0], true); });
      box.appendChild(b);
    });
    var sel = document.createElement("select");
    sel.setAttribute("aria-label", "More languages");
    var ph = document.createElement("option");
    ph.value = ""; ph.textContent = "More…";
    sel.appendChild(ph);
    MORE.forEach(function (m) {
      var o = document.createElement("option");
      o.value = m[0]; o.textContent = m[1];
      sel.appendChild(o);
    });
    sel.addEventListener("change", function () { if (sel.value) setLang(sel.value, true); });
    box.appendChild(sel);
    nav.appendChild(box);
  }

  function init() {
    buildToggle();
    if (typeof MutationObserver === "function") observer = new MutationObserver(onMutations);
    var wanted = null;
    try { wanted = new URLSearchParams(location.search).get("lang"); } catch (e) { /* ignore */ }
    if (wanted !== "es" && wanted !== "en" && !isMore(wanted)) wanted = load();
    setLang(wanted === "es" || isMore(wanted) ? wanted : "en", false);
  }

  window.VitalisLang = { set: function (l) { setLang(l, true); }, get: function () { return lang; } };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
