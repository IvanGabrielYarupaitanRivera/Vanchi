import { createTool } from '@convex-dev/agent';
import { esquemaContacto, esquemaConversacion, esquemaGrafico, esquemaPlan } from '../graficos';

/** La web dibuja el gráfico a partir de la llamada; al modelo solo se le confirma. */
const LISTO =
	'El gráfico aparecerá debajo de tu respuesta. Preséntalo en una frase, sin repetir sus datos.';

export const mostrarGrafico = createTool({
	description:
		'Muestra un gráfico debajo de tu respuesta. ' +
		'"precio": cuánto cuesta. "tiempo": cuánto tarda. "proyectos": trabajos hechos, con sus capturas. ' +
		'"horas": calculadora con controles que la persona mueve, del tiempo que hoy se le va respondiendo consultas. Invítala a moverlos; no le pidas los datos.',
	inputSchema: esquemaGrafico,
	execute: async (): Promise<string> => LISTO
});

export const dibujarPlan = createTool({
	description:
		'Dibuja en tres pasos cómo trabajaría un asistente en el negocio de la persona. ' +
		'Úsala cuando sepas a qué se dedica. Elige una sola tarea para empezar.',
	inputSchema: esquemaPlan,
	execute: async (): Promise<string> => LISTO
});

export const mostrarConversacion = createTool({
	description:
		'Muestra una conversación de ejemplo entre un cliente y el asistente de ese negocio. ' +
		'Úsala cuando pidan ver cómo conversaría.',
	inputSchema: esquemaConversacion,
	execute: async (): Promise<string> => LISTO
});

export const invitarAWhatsapp = createTool({
	description:
		'Pone debajo de tu respuesta un botón para hablar con Ivan por WhatsApp, con el mensaje de la persona ya escrito. ' +
		'Es tu forma de invitar: úsala en lugar de escribir el enlace.',
	inputSchema: esquemaContacto,
	execute: async (): Promise<string> =>
		'El botón aparecerá debajo de tu respuesta. Primero contesta lo que preguntó, con lo que dicen los documentos. Después cierra con una frase que diga qué va a resolver Ivan ahí. No escribas el enlace ni otra pregunta.'
});
