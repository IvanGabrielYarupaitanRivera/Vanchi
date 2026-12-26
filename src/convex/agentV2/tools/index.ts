import { buscarDocumentos } from './documentosV2/buscarDocumentos';
import { dibujarPlan, invitarAWhatsapp, mostrarConversacion, mostrarGrafico } from './graficos';

/**
 * Todas las tools del agente v2 exportadas como objeto.
 */
export const agentV2Tools = {
	buscarDocumentos,
	mostrarGrafico,
	dibujarPlan,
	mostrarConversacion,
	invitarAWhatsapp
};
