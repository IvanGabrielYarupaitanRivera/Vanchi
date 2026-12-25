import { createOpenAI } from '@ai-sdk/openai';

/**
 * Cliente de OpenCode Go (API compatible con OpenAI).
 * OPENCODE_API_KEY está declarada en convex.config.ts y se configura en cada
 * entorno con `npx convex env set OPENCODE_API_KEY`. Nunca va en el repositorio.
 */
const opencodeGo = createOpenAI({
	name: 'opencode-go',
	apiKey: process.env.OPENCODE_API_KEY,
	baseURL: 'https://opencode.ai/inference/go/openai/v1',
	headers: { 'User-Agent': 'vanchi-chat/1.0' }
});

/**
 * Modelo del chat. Elegido el 25-12-2026 frente a `deepseek-v4.1-flash` con las mismas
 * preguntas de clientes: misma calidad y respuesta más rápida (unos 2 s frente a 3 s).
 */
export const languageModel = opencodeGo.chat('muse-ember-1.1');

/**
 * Razonamiento mínimo: con el normal tardaba más del doble y no respondía mejor.
 * forceReasoning hace que el SDK envíe el esfuerzo aunque no reconozca el modelo.
 */
export const opcionesDelModelo = {
	openai: { reasoningEffort: 'minimal', forceReasoning: true, systemMessageMode: 'system' }
};

/** OpenCode Go pide un identificador estable por conversación. */
export const cabecerasDeSesion = (threadId: string) => ({ 'x-opencode-session': threadId });
