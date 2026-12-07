# Propuesta: motor de puestos (Cloudflare + Convex)

> Fecha: 2026-12-05. Estado: **propuesta sin prototipo; nada de esta combinación se ha probado.**
> Complementa [ESTUDIO-ARNESES](./ESTUDIO-ARNESES.md). Los precios y estados cambian: volver a comprobarlos.

## Estado (2026-12-07)

El dueño confirma que **este es el stack que planea usar**, a falta de investigarlo y probarlo. Referencia: [anuncio de Cloudflare Computer](https://blog.cloudflare.com/cloudflare-computer/) (2026-08-03), que lo presenta como un experimento en vista previa.

## Idea

Cada empleado digital tiene su propia computadora. Cloudflare ejecuta al empleado; Convex administra el negocio.

```
Convex (administración)                Cloudflare (el empleado)
empresas, puestos, fichas   ──HTTP──>  Worker: autentica
datos del negocio           <──HTTP──  Durable Object por empresa y puesto
aprobaciones y consumo                   ├─ arnés (Think o Pi) y conversación
panel                                    └─ Computer: archivos y skills
                                              ├─ JavaScript aislado
                                              ├─ contenedor Linux (experimental)
                                              └─ navegador (Browser Run)
```

- La conversación vive en el Durable Object. Convex recibe una copia para el panel. No se usan dos memorias que decidan.
- La ficha de puesto vive en Convex y se escribe en la computadora como instrucciones y [skills](https://developers.cloudflare.com/agents/skills/sources/computer/): cambiar un `SKILL.md` cambia el comportamiento en el siguiente turno, sin desplegar.
- No encontré una integración oficial entre ambos: se conectan por HTTP con código propio.

## Piezas

| Pieza                                                                                           | Para qué                                                                                                                                                          | Estado según su documentación                           |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| [Agents SDK](https://developers.cloudflare.com/agents/)                                         | Identidad, estado, horarios, rutas                                                                                                                                | `agents` 0.35.0                                         |
| [Pi](https://developers.cloudflare.com/agents/harnesses/pi/)                                    | Arnés que Cloudflare recomienda para empezar                                                                                                                      | Pi Durable experimental                                 |
| [Think](https://developers.cloudflare.com/agents/harnesses/think/)                              | Arnés con archivos, skills, canales y [acciones](https://developers.cloudflare.com/agents/harnesses/think/actions/) con aprobación y registro contra repeticiones | Experimental                                            |
| [Computer](https://github.com/cloudflare/computer/blob/main/packages/computer/README.md#status) | Archivos y ejecución                                                                                                                                              | Núcleo estable; contenedor experimental                 |
| [Navegador](https://developers.cloudflare.com/agents/tools/browser/)                            | Usar sitios web                                                                                                                                                   | Browser Run                                             |
| [Chat SDK WhatsApp](https://www.npmjs.com/package/@chat-adapter/whatsapp)                       | Canal WhatsApp                                                                                                                                                    | Think documenta Telegram; WhatsApp con Think sin probar |

## Reglas de diseño

1. Autenticar en el Worker antes de llegar al agente: [quien conoce la URL puede escribirle](https://developers.cloudflare.com/agents/runtime/routing/authentication/).
2. El nombre del agente incluye empresa y puesto, derivado de la autenticación, nunca del modelo.
3. Las credenciales no se guardan en la computadora del agente.
4. Toda acción con efecto (cobro, matrícula, mensaje) lleva aprobación según la ficha y una clave estable que impida repetirla. El registro de Think reduce duplicados, pero una caída a mitad de una acción puede dejar el resultado incierto: confirmar contra el sistema de destino.
5. El contenedor solo cuando un puesto lo necesite.
6. La ficha no depende del arnés.

## Costos de infraestructura (sin modelo)

- [Workers Paid](https://developers.cloudflare.com/workers/platform/pricing/): mínimo US$5 al mes por cuenta.
- [Contenedores](https://developers.cloudflare.com/containers/platform/pricing/): incluyen 25 GiB-hora de memoria y 375 minutos de vCPU al mes; con una instancia `standard-1` (4 GiB), la memoria incluida alcanza unas 6 horas. El disco y el exceso se cobran.
- [Código aislado](https://developers.cloudflare.com/dynamic-workers/pricing/): requiere plan de pago; incluye 1000 Workers dinámicos únicos al mes.
- [Navegador](https://developers.cloudflare.com/browser-run/pricing/): 10 horas al mes incluidas en el plan de pago.
- [Límite por agente](https://developers.cloudflare.com/agents/platform/limits/): 1 GB de estado.

El modelo de IA, WhatsApp y Convex se pagan aparte.

## Prototipo propuesto

Un puesto de **Asistente de seguimiento** con dos empresas ficticias y datos inventados, sin tocar Sofía ni producción:

1. Ficha en Convex que genera instrucciones y un skill.
2. Recibe un archivo, lo procesa en su computadora y entrega un informe.
3. Pide aprobación antes de enviar; provocar una caída y comprobar que no se envía dos veces.
4. Una empresa no puede leer nada de la otra.
5. Medir costo y tiempo de preparar la segunda empresa.

Arnés para el prototipo: Think, porque trae lo que la prueba necesita. Si su inestabilidad estorba, pasar a Pi.
