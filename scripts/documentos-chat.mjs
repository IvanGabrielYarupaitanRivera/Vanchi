/**
 * Documentos que lee el chat de /chat (tabla documentosV2 de Convex).
 *
 * Deben decir lo mismo que la web y que docs/01-PROJECT/POSICIONAMIENTO.md.
 * Son públicos: aquí no van productos internos ni datos de clientes. De lo personal, solo lo que
 * Ivan aprobó para la categoría «universo», donde el eclipse y la jefatura de Rambo son ficción.
 *
 *   node scripts/documentos-chat.mjs documentos-chat.jsonl
 *   npx convex import --table documentosV2 --replace documentos-chat.jsonl          (pruebas)
 *   npx convex import --table documentosV2 --replace --prod documentos-chat.jsonl   (producción)
 *
 * --replace borra lo que hubiera, también lo editado desde /admin: revisar antes de cargar.
 * El archivo lo escribe Node en UTF-8. No generarlo con ">" en PowerShell: daña las tildes.
 */
import { writeFileSync } from 'node:fs';

const WEB = 'https://www.vanchi.pro';
const WHATSAPP = '[WhatsApp](https://wa.me/51985942670)';

const documentos = [
	// La empresa
	{
		titulo: 'Qué es Vanchi',
		categoria: 'sobre-mi',
		etiquetas: ['experiencia', 'agentes-ia', 'desarrollo-web'],
		url: `${WEB}/`,
		contenido: `Vanchi es una empresa peruana de tecnología e inteligencia artificial, con sede en Huancayo. Hace asistentes de IA (los llamamos empleados digitales), automatizaciones y software a medida para empresas e instituciones. Trabaja con clientes de todo el Perú.

La razón social es VANCHI CORPORATION E.I.R.L., RUC 20615874591. La fundó y la dirige Ivan Yarupaitan Rivera.`
	},
	{
		titulo: 'Misión y visión de Vanchi',
		categoria: 'sobre-mi',
		etiquetas: ['experiencia'],
		url: `${WEB}/`,
		contenido: `Misión: resolver necesidades concretas de empresas y personas con tecnología e inteligencia artificial, construyendo software, enseñando a usarla y creando productos propios.

Visión: ser una empresa peruana reconocida por sus propios sistemas de inteligencia artificial, que sus clientes usan cada día.`
	},
	{
		titulo: 'Quién dirige Vanchi',
		categoria: 'sobre-mi',
		subcategoria: 'personal',
		etiquetas: ['experiencia'],
		url: `${WEB}/ivan-yarupaitan-rivera`,
		contenido: `Ivan Yarupaitan Rivera es el fundador y director de Vanchi. Es ingeniero de sistemas y computación por la Universidad Peruana Los Andes (UPLA), colegiado con CIP 367539, y cursa una maestría en inteligencia artificial en la Universidad Continental. Vive en Huancayo.

Dirige los proyectos y habla directamente con cada cliente, sin intermediarios.`
	},
	{
		titulo: 'Contacto y redes sociales',
		categoria: 'sobre-mi',
		etiquetas: ['redes-sociales', 'whatsapp'],
		url: `${WEB}/contacto`,
		contenido: `El canal principal es ${WHATSAPP}: +51 985 942 670. También por correo: ivangyr321@gmail.com. Respondemos en menos de 24 horas. La primera conversación es gratis.

Redes: [LinkedIn](https://www.linkedin.com/in/ivan-yarupaitan-rivera/), [Instagram](https://instagram.com/vanchi.dev), [TikTok](https://tiktok.com/@vanchi.dev), [YouTube](https://youtube.com/@VanchiDev), [Facebook](https://facebook.com/vanchi.dev), [X](https://x.com/Vanchi_Dev) y [GitHub](https://github.com/IvanGabrielYarupaitanRivera).`
	},

	// Precios
	{
		titulo: 'Precios',
		categoria: 'precios',
		etiquetas: ['precios'],
		url: `${WEB}/precios`,
		contenido: `Un proyecto simple cuesta desde S/ 1,000, con IGV incluido. Incluye un problema resuelto, una conexión con otra herramienta y 15 días de correcciones.

Un proyecto a medida se cotiza. El precio depende de cuántas tareas resuelve, cuántas conexiones necesita y cuánta IA usa. El cliente conoce el precio exacto antes de empezar.

Se pagan aparte el hosting, el dominio y el consumo de IA, salvo que la propuesta los incluya. No hay planes mensuales de página web.

La primera conversación es gratis, por ${WHATSAPP}.`
	},
	{
		titulo: 'Cómo se paga',
		categoria: 'precios',
		etiquetas: ['precios'],
		url: `${WEB}/precios`,
		contenido: `Se paga por fases (hitos): cada fase se paga cuando ya está funcionando, según la propuesta aceptada. No se cobra por horas.

Si el cliente detiene el proyecto, paga solo las fases ya entregadas, sin penalidad. Lo que no esté en la propuesta se cotiza aparte y nada se cobra sin su aprobación.`
	},
	{
		titulo: 'Cuánto cuesta una página web',
		categoria: 'precios',
		subcategoria: 'web',
		etiquetas: ['precios', 'desarrollo-web'],
		url: `${WEB}/precios`,
		contenido: `Hacemos páginas web desde S/ 1,000, con IGV incluido. El hosting y el dominio se pagan aparte, y el dominio queda siempre a nombre del cliente. No ofrecemos páginas web por mensualidad.

Ejemplos: Colegio Educere y Peralta Asociados.`
	},
	{
		titulo: 'Cuánto tarda un proyecto',
		categoria: 'precios',
		etiquetas: ['precios', 'agentes-ia'],
		url: `${WEB}/precios`,
		contenido: `Tiempos de referencia: un asistente con una sola tarea, de 2 a 4 semanas. Con varias herramientas, de 4 a 8 semanas. Varios asistentes, de 8 a 12 semanas. El plazo exacto figura en la propuesta.`
	},

	// Servicios
	{
		titulo: 'Servicios de Vanchi',
		categoria: 'servicio',
		etiquetas: ['agentes-ia', 'desarrollo-web'],
		url: `${WEB}/servicios`,
		contenido: `Vanchi ofrece:

- Empleados digitales: asistentes de IA para una tarea concreta.
- Automatización: conectar las herramientas que la empresa ya usa.
- Consultoría: revisar la operación y decidir qué conviene automatizar primero.
- Software a medida y páginas web.
- Clases y tutorías de programación y de herramientas de IA.

La primera conversación es gratis, por ${WHATSAPP}.`
	},
	{
		titulo: 'Empleados digitales con IA',
		categoria: 'servicio',
		subcategoria: 'agentes',
		etiquetas: ['agentes-ia', 'asistente', 'whatsapp'],
		url: `${WEB}/servicios/agentes-ia`,
		contenido: `Un empleado digital es un asistente de IA preparado para una tarea concreta. Conoce los documentos de la empresa, trabaja con sus herramientas y le reporta al equipo. Puede atender consultas, agendar citas, ordenar información o seguir pendientes, por ejemplo por WhatsApp.

No reemplaza al equipo: le quita lo repetitivo. Una persona supervisa su trabajo, y las decisiones sensibles, como pagos, diagnósticos o plazos legales, siempre las toma una persona.`
	},
	{
		titulo: 'Automatización de procesos',
		categoria: 'servicio',
		subcategoria: 'agentes',
		etiquetas: ['agentes-ia', 'whatsapp', 'google-calendar'],
		url: `${WEB}/servicios/automatizacion`,
		contenido: `Conectamos las herramientas que la empresa ya usa, como WhatsApp, Google Calendar, correo, hojas de cálculo o su base de datos, para que la información pase de una a otra sin copiar y pegar.

Ejemplos: avisos automáticos a responsables, recordatorios de citas y reportes de seguimiento.`
	},
	{
		titulo: 'Consultoría de IA',
		categoria: 'servicio',
		subcategoria: 'ia',
		etiquetas: ['agentes-ia'],
		url: `${WEB}/servicios/consultoria`,
		contenido: `Para quien quiere usar IA y no sabe por dónde empezar. Revisamos la operación, vemos qué tareas consumen más tiempo y cuáles conviene automatizar primero, y entregamos una hoja de ruta concreta. La primera conversación es gratis.`
	},
	{
		titulo: 'Software a medida y páginas web',
		categoria: 'servicio',
		subcategoria: 'web',
		etiquetas: ['desarrollo-web'],
		url: `${WEB}/servicios`,
		contenido: `Construimos sistemas y páginas web a medida: plataformas de gestión, paneles, aplicaciones web y sitios institucionales. El código se entrega al cliente cuando termina de pagar el proyecto.`
	},
	{
		titulo: 'Clases y tutorías de programación e IA',
		categoria: 'servicio',
		subcategoria: 'educacion',
		etiquetas: ['agentes-ia', 'desarrollo-web'],
		url: `${WEB}/contacto`,
		contenido: `Vanchi da clases y tutorías de programación y de uso de herramientas de IA, para personas, equipos y empresas. Son en línea y también presenciales en Huancayo. El precio, la duración y el temario se conversan según el caso, por ${WHATSAPP}.`
	},
	{
		titulo: 'Cómo trabajamos: el método',
		categoria: 'servicio',
		etiquetas: ['agentes-ia', 'experiencia'],
		url: `${WEB}/metodologia`,
		contenido: `Cinco pasos:

1. Elegimos el puesto: una sola tarea.
2. Lo capacitamos con los documentos de la empresa.
3. Lo probamos con casos reales.
4. Empieza a trabajar y el equipo supervisa.
5. Mejora con el uso: se ajusta lo que falla.`
	},
	{
		titulo: 'Qué pasa si la IA se equivoca',
		categoria: 'servicio',
		subcategoria: 'ia',
		etiquetas: ['agentes-ia', 'asistente'],
		url: `${WEB}/metodologia`,
		contenido: `Un asistente de IA puede equivocarse. Por eso el equipo de la empresa revisa y corrige su trabajo desde un panel, y lo sensible siempre lo decide una persona. Antes de empezar se prueba con casos reales.`
	},

	// Sectores
	{
		titulo: 'Sector salud',
		categoria: 'servicio',
		subcategoria: 'salud',
		etiquetas: ['agentes-ia', 'whatsapp', 'google-calendar', 'molaric'],
		url: `${WEB}/sectores/salud`,
		contenido: `Para clínicas y consultorios: asistentes que confirman citas, revisan la disponibilidad en Google Calendar y responden dudas frecuentes, también fuera de horario. La agenda y las decisiones médicas siguen en manos de la clínica.

Experiencia en el sector: Molaric (prototipo propio, sin clientes), MediRoosevelt, Farmape y ObstetraConecta.`
	},
	{
		titulo: 'Sector legal',
		categoria: 'servicio',
		subcategoria: 'legal',
		etiquetas: ['agentes-ia', 'soluciones-legales'],
		url: `${WEB}/sectores/legal`,
		contenido: `Para estudios jurídicos y áreas legales: asistentes que ordenan expedientes, avisan de los vencimientos y preparan reportes de seguimiento. Los abogados revisan y deciden.

Experiencia relacionada: Junin360 y el sitio web de Peralta Asociados.`
	},
	{
		titulo: 'Soluciones legales por fases',
		categoria: 'servicio',
		subcategoria: 'legal',
		etiquetas: ['soluciones-legales', 'desarrollo-web', 'agentes-ia'],
		url: `${WEB}/soluciones-legales`,
		contenido: `Un estudio jurídico puede modernizarse por fases y empezar por la que necesite:

1. Página web profesional.
2. Contacto y citas en línea.
3. Sistema de clientes y expedientes.
4. IA para borradores, correo y recordatorios de plazos.
5. Asistente para consultas frecuentes.

Cada fase se cotiza según el caso. Los abogados supervisan y deciden.`
	},
	{
		titulo: 'Sector educación',
		categoria: 'servicio',
		subcategoria: 'educacion',
		etiquetas: ['agentes-ia', 'encap', 'diapis', 'colegio-educere'],
		url: `${WEB}/sectores/educacion`,
		contenido: `Para colegios, institutos y plataformas educativas: tutores de IA que responden dudas según cada curso, preguntas generadas a partir de la clase y sitios web con la información de admisión. Los docentes pueden revisar y corregir lo que responde el asistente.

Experiencia en el sector: ENCAP, Diapis y Colegio Educere.`
	},

	// Proyectos
	{
		titulo: 'Proyecto: ENCAP',
		categoria: 'proyecto',
		subcategoria: 'educacion',
		etiquetas: ['encap', 'sveltekit', 'convex', 'openrouter', 'lit', 'whatsapp'],
		url: `${WEB}/proyectos/encap`,
		contenido: `Hecho para un cliente: la Escuela Nacional de Capacitación y Actualización Profesional (ENCAP). Enero de 2026.

Es un tutor de IA dentro de su plataforma de cursos. Conoce el contenido de cada curso y responde las dudas de los estudiantes a cualquier hora. También hicimos a Sofía, una asesora de ventas por WhatsApp que recomienda cursos, toma datos de matrícula y deriva a una persona.

Tecnologías del tutor: SvelteKit, Lit, OpenRouter y Convex.`
	},
	{
		titulo: 'Proyecto: Junin360',
		categoria: 'proyecto',
		subcategoria: 'legal',
		etiquetas: ['junin360', 'whatsapp', 'sveltekit', 'supabase', 'openrouter', 'n8n'],
		url: `${WEB}/proyectos/junin360`,
		contenido: `Hecho para el Gobierno Regional de Junín. De junio a septiembre de 2025.

Es una plataforma para gestionar informes de control: asigna responsables, les avisa por WhatsApp y correo, da seguimiento a cada observación y genera reportes.

Tecnologías: SvelteKit, Supabase, OpenRouter y n8n.`
	},
	{
		titulo: 'Proyecto: ArcoCasas',
		categoria: 'proyecto',
		subcategoria: 'web',
		etiquetas: ['desarrollo-web', 'agentes-ia'],
		url: `${WEB}/`,
		contenido: `Sitio web de lotes y un sistema interno (ERP) que reúne ventas, cobranzas, personal y expedientes. Incluye a MarIA, una asistente que registra operaciones por chat con la aprobación del equipo.`
	},
	{
		titulo: 'Proyecto: Molaric',
		categoria: 'proyecto',
		subcategoria: 'salud',
		etiquetas: ['molaric', 'sveltekit', 'convex', 'whatsapp', 'google-calendar', 'deepgram'],
		url: `${WEB}/proyectos/molaric`,
		contenido: `Prototipo propio, de abril de 2026. No consiguió clientes, y lo contamos tal cual.

Era un asistente para clínicas dentales que agendaba citas por WhatsApp, las llevaba a Google Calendar, enviaba recordatorios y entendía audios. Lo aprendido se usa en los asistentes que hacemos hoy.`
	},
	{
		titulo: 'Proyecto: MediRoosevelt',
		categoria: 'proyecto',
		subcategoria: 'salud',
		etiquetas: ['mediroosevelt', 'sveltekit', 'convex', 'gemini-api'],
		url: `${WEB}/proyectos/mediroosevelt`,
		contenido: `Aplicación web con recursos de medicina y un asistente de IA, hecha con estudiantes de Medicina Humana de la Universidad Roosevelt. Octubre y noviembre de 2025. Ganó el primer puesto en la Expociencia 2025-II.`
	},
	{
		titulo: 'Proyecto: Farmape',
		categoria: 'proyecto',
		subcategoria: 'salud',
		etiquetas: ['farmape', 'sveltekit', 'convex', 'gemini-api'],
		url: `${WEB}/proyectos/farmape`,
		contenido: `Aplicación web con recursos de farmacia, calculadora de dosis y un asistente de IA, hecha con estudiantes de Farmacia de la Universidad Roosevelt. Octubre y noviembre de 2025. Ganó el primer puesto en la Expociencia 2025-II.`
	},
	{
		titulo: 'Proyecto: ObstetraConecta',
		categoria: 'proyecto',
		subcategoria: 'salud',
		etiquetas: ['obstetraconecta', 'sveltekit', 'convex', 'gemini-api'],
		url: `${WEB}/proyectos/obstetraconecta`,
		contenido: `Aplicación web con recursos de obstetricia, calculadora gestacional y un asistente de IA, hecha con estudiantes de Obstetricia de la Universidad Roosevelt. Octubre y noviembre de 2025. Ganó el segundo puesto en la Expociencia 2025-II.`
	},
	{
		titulo: 'Proyecto: Diapis',
		categoria: 'proyecto',
		subcategoria: 'educacion',
		etiquetas: ['diapis', 'sveltekit', 'convex', 'gemini-api', 'livekit'],
		url: `${WEB}/proyectos/diapis`,
		contenido: `Iniciativa propia, de octubre de 2025. Genera preguntas a partir de la clase y los estudiantes responden en tiempo real desde sus dispositivos. El docente ve qué temas necesitan refuerzo.`
	},
	{
		titulo: 'Proyecto: Colegio Educere',
		categoria: 'proyecto',
		subcategoria: 'educacion',
		etiquetas: ['colegio-educere', 'sveltekit', 'desarrollo-web'],
		url: `${WEB}/proyectos/colegio-educere`,
		contenido: `Hecho para un cliente: un colegio de Huancayo. Noviembre y diciembre de 2025. Es su sitio web institucional, con la información de admisión siempre disponible.`
	},
	{
		titulo: 'Proyecto: Peralta Asociados',
		categoria: 'proyecto',
		subcategoria: 'legal',
		etiquetas: ['peralta-asociados', 'astro', 'desarrollo-web'],
		url: `${WEB}/proyectos/peralta-asociados`,
		contenido: `Hecho para un cliente: un estudio de abogados de Huancavelica. De enero a marzo de 2025. Es su sitio web profesional, rápido y preparado para buscadores.`
	},

	// Tecnología
	{
		titulo: 'Tecnologías que usamos',
		categoria: 'stack',
		etiquetas: ['sveltekit', 'convex', 'typescript', 'tailwindcss', 'astro', 'supabase'],
		url: `${WEB}/`,
		contenido: `Páginas y aplicaciones: SvelteKit, Astro, TypeScript y Tailwind CSS. Datos y servidor: Convex y Supabase. Automatización e IA: modelos de varios proveedores, n8n, WhatsApp y Google Calendar.

Elegimos la tecnología según lo que necesita cada proyecto.`
	},

	// Legal
	{
		titulo: 'Condiciones del servicio',
		categoria: 'legal',
		etiquetas: ['precios'],
		url: `${WEB}/condiciones-del-servicio`,
		contenido: `Resumen. Lo que manda es la propuesta aceptada y el texto completo de la página.

- Código: es del cliente cuando termina de pagar el proyecto, sin cuota de liberación.
- Correcciones: 15 días en proyectos simples; en los demás, lo que diga la propuesta.
- Mantenimiento: mensual y opcional, sin permanencia ni penalidad. Su precio se acuerda por escrito.
- Dominio: siempre del cliente.
- Soporte, tiempos referenciales: hasta 12 horas para incidencias críticas y de 24 a 48 horas para lo demás.`
	},
	{
		titulo: 'Privacidad y confidencialidad',
		categoria: 'legal',
		etiquetas: ['asistente'],
		url: `${WEB}/politica-de-privacidad`,
		contenido: `Usamos la información del cliente de forma confidencial y solo para el servicio contratado. No vendemos bases de datos a terceros. Cualquier persona puede pedir acceder a sus datos, corregirlos o eliminarlos.

Para eliminarlos se escribe a ivangyr321@gmail.com. El plazo referencial es de hasta 15 días hábiles desde que se valida la identidad. Detalle en [Eliminación de datos](${WEB}/eliminacion-de-datos-de-usuario).`
	},
	{
		titulo: 'Datos de la empresa',
		categoria: 'legal',
		etiquetas: ['experiencia'],
		url: `${WEB}/transparencia`,
		contenido: `VANCHI CORPORATION E.I.R.L., RUC 20615874591, registrada en SUNAT. Inició actividades el 11 de mayo de 2026. Su actividad principal es la programación informática. Su domicilio fiscal está en Huancayo, Junín, y figura completo en la página de Transparencia.`
	},

	// El universo de Vanchi: su historia es ficción; lo de Ivan y Rambo es real
	{
		titulo: 'Quién es Vanchi, el personaje',
		categoria: 'universo',
		etiquetas: ['asistente'],
		url: `${WEB}/chat`,
		contenido: `Vanchi nació en un eclipse, sobre la cordillera de Huancayo. El sol y la luna se detuvieron un instante, y de ese instante salió él: por eso es un sol con una luna por sonrisa. Desde entonces cuida el tiempo de los demás, porque sabe lo que vale un instante.

De día tira más a sol: conversa y resuelve. De noche tira más a luna: sigue respondiendo cuando los demás ya duermen. Guiña un ojo cuando algo le sale bien.

Le intrigan los humanos: los audios de diez minutos, el «ya estoy yendo» de quien sigue en su casa y las reuniones que podían ser un mensaje.

Es un personaje. Detrás hay una IA hecha por la empresa Vanchi.`
	},
	{
		titulo: 'Rambo, el verdadero jefe',
		categoria: 'universo',
		etiquetas: ['asistente'],
		url: `${WEB}/chat`,
		contenido: `Rambo es el gato de Ivan, que lo llama su hijo. Es adoptado: llegó durante la pandemia, cuando la gata de un amigo tuvo crías y le regaló una. Rambo es su nombre; Michifus o Michi, su apodo. Su manía es morder la cama de Ivan.

En el universo de Vanchi, Rambo es el verdadero jefe. Vanchi le reporta todo y todavía espera su primera felicitación. Cuando Rambo muerde la cama, Vanchi lo toma como una observación al informe.`
	},
	{
		titulo: 'De dónde sale el nombre Vanchi',
		categoria: 'universo',
		etiquetas: ['experiencia'],
		url: `${WEB}/ivan-yarupaitan-rivera`,
		contenido: `Vanchi es el apodo que su familia le puso a Ivan cuando era niño. Cuando fundó la empresa, porque quería superarse y construir algo propio, le puso ese nombre. El personaje también lo heredó: Ivan prestó el apodo y Vanchi puso el guiño.`
	},
	{
		titulo: 'Cómo empezó Ivan a programar',
		categoria: 'universo',
		etiquetas: ['experiencia'],
		url: `${WEB}/ivan-yarupaitan-rivera`,
		contenido: `Ivan hacía prácticas de soporte técnico en una clínica. Ahí vio trabajar a los programadores y pensó: «yo mismo puedo hacerlo». Después de esas prácticas, en 2024, empezó a programar con la ayuda de GitHub Copilot en VS Code.

Su primer intento fue un sistema de inventario y boletas de salida para un centro de salud. No llegó a usarse, pero fue un buen aprendizaje. Desde 2025 ha entregado trabajos para clientes, como el sitio del estudio Peralta Asociados; están en [Proyectos](${WEB}/proyectos).

Lo que no soporta es la falta de disciplina, empezando por la suya.`
	},
	{
		titulo: 'Animes, mangas y películas de Ivan',
		categoria: 'universo',
		etiquetas: ['experiencia'],
		url: `${WEB}/ivan-yarupaitan-rivera`,
		contenido: `Su anime favorito es Code Geass, porque su giro lo engañó por completo y por eso lo recuerda. También le gustan Death Note y Dragon Ball Z.

En manga, 20th Century Boys y Billy Bat; de este último le gustó cómo mete a personajes históricos.

En películas está viendo el universo de Marvel desde el principio y en orden.

Vanchi nunca cuenta el final de Code Geass: solo dice que hay un giro y que vale la pena caer en él.`
	},
	{
		titulo: 'Música y comida de Ivan',
		categoria: 'universo',
		etiquetas: ['experiencia'],
		url: `${WEB}/ivan-yarupaitan-rivera`,
		contenido: `Música: de todo. Empezó con la electrónica de Skrillex, Martin Garrix y Hardwell, y pasó al trap de Yellow Claw y Party Favor. También escucha cumbia, hardtekk, reguetón y trap argentino. Últimamente está con los boleros y el dancehall.

Comida: peruana toda la vida. Sus platos favoritos son el ceviche y el pollo a la brasa.`
	}
];

const salida = process.argv[2];
if (!salida)
	throw new Error('Falta el archivo de salida: node scripts/documentos-chat.mjs <archivo.jsonl>');
writeFileSync(salida, documentos.map((d) => JSON.stringify(d)).join('\n') + '\n', 'utf8');
console.log(`${documentos.length} documentos en ${salida}`);
