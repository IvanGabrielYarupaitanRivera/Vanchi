# POSICIONAMIENTO — Qué es Vanchi y qué vende

> Fuente de verdad del negocio. Actualizado: 2026-12-05.
> Si otro documento contradice a este, manda este.

## La idea

**Vanchi pone a trabajar empleados digitales en las empresas.** El cliente elige un puesto, Vanchi lo prepara con la información de su empresa para que tenga contexto real, y el equipo del cliente lo supervisa.

Vanchi es una agencia de servicios que implementa asistentes de IA. Empieza por empresas peruanas, sin limitarse a ellas. Más adelante pueden salir líneas por sector, como Vanchi Educación o Vanchi Legal.

## Definiciones

| Término          | Significado                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------------- |
| Empleado digital | Asistente de IA preparado para un puesto, con la información de la empresa                                  |
| Puesto           | Lo que el cliente compra: un conjunto de tareas concretas                                                   |
| Supervisión      | Una persona del cliente revisa el trabajo y toma las decisiones sensibles                                   |
| GaaS             | Nombre del método de trabajo; ver [método](../00-GUIDE/LECCIONES-APRENDIDAS/2026-06-17-GAAS-METODOLOGIA.md) |

## Catálogo inicial de puestos

Es un punto de partida, no una lista cerrada.

| Puesto                   | Qué hace                                                                     | En qué se apoya               | Estado real                                                |
| ------------------------ | ---------------------------------------------------------------------------- | ----------------------------- | ---------------------------------------------------------- |
| Recepcionista            | Responde consultas y agenda citas                                            | Molaric                       | Prototipo propio, sin clientes                             |
| Asesora de ventas        | Recomienda, toma datos de matrícula, hace seguimiento y deriva a una persona | Sofía, por WhatsApp, en ENCAP | Hecho para un cliente                                      |
| Tutor                    | Resuelve dudas de estudiantes según cada curso                               | Tutor de ENCAP                | Hecho para un cliente                                      |
| Asistente de operaciones | Registra operaciones por chat, con aprobación del equipo                     | MarIA, en ArcoCasas           | Hecho para un cliente, dentro de un ERP a medida           |
| Asistente de seguimiento | Controla informes y pendientes, y envía avisos                               | Junin360                      | El sistema de informes existe; falta la parte de asistente |

Las descripciones de Sofía y MarIA salen de la web del rediseño (`src/lib/components/home/EncapCase.svelte` y `ClientShowcase.svelte`). No hay resultados medidos de ninguna.

## Principio: puestos flexibles

Un empleado digital debe poder adaptarse a la información y los procesos de cada empresa, para venderse muchas veces sin rehacerlo desde cero.

La forma técnica de lograrlo **está por decidir**. La idea a evaluar es un arnés (_harness_) construido sobre el SDK de alguno de los que ya existen.

## Propuestas por confirmar

- Cobro: implementación por hitos más una mensualidad (mantenimiento, mejoras y consumo de IA).
- Promocionar solo empleados digitales; las páginas web, ERP o CRM a medida no van en vitrina.

## Preguntas abiertas

1. ¿Qué arnés o SDK se usa y qué parte se construye propia?
2. ¿Qué se configura por cliente (información, herramientas, reglas) y qué es común a todos?
3. Precio de implementación y mensualidad de cada puesto.
4. A qué clientes concretos se vende primero.
5. Qué incluye y qué no incluye cada puesto.

## Reglas de comunicación

- No presentar prototipos como casos con clientes.
- No publicar métricas ni testimonios sin verificar.
- No prometer que el asistente decide solo en pagos, diagnósticos o plazos legales.
