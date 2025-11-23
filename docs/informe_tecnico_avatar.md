# Informe Técnico: Avatar Terapéutico NURA para Neurorehabilitación

## Introducción

El presente documento describe el desarrollo de un sistema de avatar terapéutico denominado NURA, diseñado para proporcionar acompañamiento virtual en sesiones de neurorehabilitación. El avatar está orientado a su integración en entornos de simulación como NeuroSync-NEUDRASIL, donde los pacientes interactúan mediante tareas de rehabilitación cognitiva y motora.

NURA actúa como un acompañante terapéutico virtual que ajusta su comportamiento y la dificultad de las sesiones según el desempeño del usuario, proporcionando retroalimentación empática, motivadora y adaptativa. El objetivo principal es facilitar un proceso de rehabilitación más personalizado y efectivo, manteniendo un registro detallado de las interacciones para análisis posterior.

## Arquitectura del Sistema

El sistema se estructura en dos componentes principales: un backend desarrollado en Node.js con Express y un frontend web simple implementado con HTML, CSS y JavaScript puro.

El módulo central del sistema es `avatar_neurotx.js`, que contiene toda la lógica del avatar terapéutico. Este módulo gestiona la generación de respuestas, el ajuste dinámico de dificultad, el registro de logs y la simulación de comunicación con sistemas externos. El servidor Express (`server.js`) actúa como intermediario entre el frontend y la lógica del avatar, exponiendo endpoints REST para el procesamiento de mensajes y la actualización de métricas.

Los endpoints principales incluyen `/api/message` para el procesamiento de mensajes del usuario, `/api/metrics` para la actualización de métricas desde sistemas externos, y `/api/state` para consultar el estado actual de la sesión. Todos los datos de interacción se almacenan en archivos JSON dentro de la carpeta `/logs`, con un formato estructurado que incluye timestamp, entrada del usuario, respuesta del avatar, métricas y nivel de dificultad.

## Lógica de Interacción y Ajuste de Dificultad

El sistema genera respuestas del avatar mediante un guion terapéutico predefinido que incluye saludos, guías, refuerzos positivos, mensajes de apoyo ante errores y cierres de sesión. Además, utiliza una tabla de respuestas basada en el desempeño que clasifica las interacciones en estados como "success", "medium", "error" o "timeout".

El ajuste de dificultad se realiza mediante la función `updateDifficulty`, que analiza métricas de desempeño como `task_success_rate` (tasa de éxito en las tareas) y `reaction_time_ms` (tiempo de reacción en milisegundos). La lógica implementada establece que si la tasa de éxito supera el 80%, la dificultad se incrementa en un nivel (máximo nivel 3), mientras que si la tasa de éxito es inferior al 50%, la dificultad disminuye (mínimo nivel 1). Para valores intermedios, se mantiene la dificultad actual, proporcionando un balance entre desafío y accesibilidad.

Las métricas principales utilizadas son: `task_success_rate`, un valor entre 0 y 1 que representa el porcentaje de aciertos, y `reaction_time_ms`, que mide el tiempo de respuesta del usuario en milisegundos. Estas métricas permiten al sistema evaluar el desempeño y adaptar la experiencia terapéutica de manera dinámica.

## Gestión de Logs

El sistema implementa un registro detallado de todas las interacciones en archivos JSON dentro de la carpeta `/logs`. Cada archivo de sesión se nombra según la fecha (formato `session_YYYY-MM-DD.json`) y contiene un array de objetos donde cada objeto representa una interacción individual.

Cada entrada de log incluye: timestamp en formato ISO, texto ingresado por el usuario, respuesta generada por el avatar, métricas de desempeño asociadas, nivel de dificultad actual y tipo de respuesta (success, medium, error, timeout). Este registro permite realizar análisis posteriores del progreso del paciente, identificar patrones de comportamiento y evaluar la efectividad de las intervenciones terapéuticas.

La gestión de logs se realiza de forma segura, creando el directorio si no existe y manejando errores de lectura/escritura sin interrumpir el flujo de la aplicación. El sistema preserva el historial completo de interacciones, permitiendo auditorías y análisis longitudinales.

## Integración con Unity (Futuro)

El sistema incluye una función `simulateUnityUpdate` que simula el envío de datos a entornos de simulación como Unity. Actualmente, esta función imprime en consola el payload que se enviaría, pero está diseñada para facilitar una integración futura mediante diferentes protocolos de comunicación.

Para una integración real, se podría utilizar WebSocket para comunicación bidireccional en tiempo real, permitiendo que Unity reciba actualizaciones de dificultad y estado de sesión mientras envía métricas de desempeño en tiempo real. Alternativamente, se podría implementar MQTT para un sistema de mensajería pub/sub más robusto, o una API REST local para comunicación HTTP estándar.

La arquitectura modular del sistema facilita esta integración, ya que los endpoints y funciones están claramente separados, permitiendo reemplazar la simulación por llamadas reales a APIs externas sin modificar la lógica core del avatar.

## Limitaciones y Trabajo Futuro

Actualmente, el sistema utiliza métricas simuladas generadas aleatoriamente en el frontend. En producción, estas métricas deberían provenir de un sistema de simulación real como Unity o NeuroSync-NEUDRASIL, proporcionando datos precisos de desempeño del usuario en tareas de rehabilitación.

Otras áreas de mejora incluyen el desarrollo de modelos más sofisticados de generación de respuestas, posiblemente utilizando procesamiento de lenguaje natural o análisis emocional para adaptar el tono y contenido de las respuestas. También se podría implementar un sistema de aprendizaje automático para ajustar dinámicamente las reglas de dificultad basándose en datos históricos de múltiples pacientes.

Además, se podría mejorar la personalización del avatar incorporando información demográfica del paciente, historial médico previo y preferencias de comunicación. El sistema actual proporciona una base sólida sobre la cual se pueden construir estas funcionalidades avanzadas.
