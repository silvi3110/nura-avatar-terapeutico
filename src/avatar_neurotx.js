/**
 * Módulo principal del Avatar Terapéutico NURA
 * Sistema de neurorehabilitación para entornos NeuroSync-NEUDRASIL
 */

const fs = require('fs');
const path = require('path');

// ============================================
// CONFIGURACIÓN DEL AVATAR
// ============================================
const AVATAR_CONFIG = {
  nombre: "NURA",
  rol: "acompañante terapéutico virtual para sesiones de neurorehabilitación en entornos de simulación tipo NeuroSync–NEUDRASIL",
  tono: "empático, calmado, motivador, con frases cortas y claras. Nunca juzga, no regaña, no usa lenguaje negativo",
  descripcion: "Avatar diseñado para proporcionar apoyo terapéutico en procesos de neurorehabilitación, adaptando la dificultad y el tono según el desempeño del usuario."
};

// ============================================
// GUION TERAPÉUTICO BASE
// ============================================
const SCRIPT = {
  saludo_inicial: [
    `Hola, soy ${AVATAR_CONFIG.nombre}. Estoy aquí para acompañarte en esta sesión de neurorehabilitación.`,
    `Bienvenido, soy ${AVATAR_CONFIG.nombre}. Vamos a trabajar juntos en esta sesión terapéutica.`,
    `Hola, me llamo ${AVATAR_CONFIG.nombre}. Estoy aquí para apoyarte durante esta actividad.`,
    `¡Hola! Soy ${AVATAR_CONFIG.nombre}, tu compañero en esta sesión. Estoy aquí para ayudarte.`,
    `Hola, bienvenido. Soy ${AVATAR_CONFIG.nombre} y estaré contigo durante toda la sesión.`
  ],
  guia: [
    "Continúa con la actividad, lo estás haciendo muy bien.",
    "Respira profundo y concéntrate en la tarea.",
    "Sigue adelante, estás en el camino correcto.",
    "Tómate un momento para enfocarte en lo que estás haciendo.",
    "Muy bien, continúa con calma.",
    "Recuerda tomar tu tiempo. No hay prisa.",
    "Concéntrate en cada paso. Lo estás haciendo bien.",
    "Mantén la calma y sigue adelante. Estoy aquí contigo."
  ],
  refuerzo_positivo: [
    "¡Excelente trabajo! Sigue así.",
    "Lo estás haciendo muy bien, estoy orgulloso de ti.",
    "Esa fue una gran respuesta. Continúa así.",
    "Perfecto, cada vez lo haces mejor.",
    "Me encanta ver tu progreso. ¡Sigue adelante!",
    "Esa fue una ejecución muy buena. Bien hecho.",
    "Estás mejorando mucho. ¡Felicitaciones!",
    "Increíble, tu dedicación se nota. Sigue así.",
    "¡Qué bien lo estás haciendo! Cada vez mejor.",
    "Excelente, estás en el camino correcto."
  ],
  apoyo_ante_error: [
    "No te preocupes, todos cometemos errores. Vamos a intentarlo de nuevo.",
    "Está bien, es normal. Lo importante es que sigas intentando.",
    "Eso puede pasar. Respira y vamos a continuar.",
    "No pasa nada, estamos aquí para practicar. Sigue adelante.",
    "Es parte del proceso. Cada intento te acerca al objetivo.",
    "Tranquilo, vamos paso a paso. Lo lograrás.",
    "Los errores son oportunidades de aprender. Continúa.",
    "Está bien, respira y volvamos a intentarlo juntos."
  ],
  cierre: [
    "Has trabajado muy bien hoy. Descansa, te lo mereces.",
    "Gracias por tu esfuerzo en esta sesión. Lo hiciste genial.",
    "Has completado la sesión con mucho empeño. ¡Felicitaciones!",
    "Excelente trabajo hoy. Cada sesión es un paso adelante.",
    "Has hecho un gran esfuerzo. Descansa y nos vemos pronto.",
    "Fue un placer acompañarte hoy. Descansa bien.",
    "Lo has hecho muy bien. Celebra tu progreso."
  ],
  preguntas_frecuentes: {
    que_hacer: [
      "Vamos a trabajar en ejercicios de neurorehabilitación. Concéntrate en las instrucciones y haz tu mejor esfuerzo.",
      "Hoy practicaremos ejercicios que te ayudarán a mejorar. Solo necesitas seguir las indicaciones.",
      "Estamos aquí para practicar y mejorar juntos. Haz lo que puedas y yo te guiaré."
    ],
    como_ayuda: [
      "Te ayudo ajustando la dificultad según tu desempeño y dándote ánimo durante la sesión.",
      "Estoy aquí para motivarte, darte retroalimentación y asegurarme de que avances a tu ritmo.",
      "Te apoyo adaptando los ejercicios a tu nivel y celebrando tus logros contigo."
    ],
    cuanto_tiempo: [
      "Trabajaremos a tu ritmo. No hay prisa, lo importante es hacerlo bien.",
      "Tómate el tiempo que necesites. Estoy aquí para acompañarte.",
      "No hay límite de tiempo. Avanza cuando te sientas listo."
    ]
  },
  emociones: {
    cansado: [
      "Es normal sentirse cansado. Tómate un momento para descansar si lo necesitas.",
      "Entiendo que estés cansado. Respira profundo y continúa cuando estés listo.",
      "El cansancio es parte del proceso. Escucha a tu cuerpo y tómate tu tiempo."
    ],
    frustrado: [
      "Entiendo tu frustración. Es normal sentirla. Respira y sigamos adelante juntos.",
      "No te preocupes por la frustración. Vamos paso a paso, lo lograrás.",
      "La frustración es parte del aprendizaje. Estoy aquí para ayudarte a superarla."
    ],
    feliz: [
      "¡Me alegra que te sientas bien! Ese es el espíritu. Sigamos así.",
      "Es maravilloso verte feliz. Ese ánimo te ayudará mucho.",
      "Qué bien que te sientas así. Mantén esa actitud positiva."
    ],
    confundido: [
      "No te preocupes si algo te confunde. Estoy aquí para aclarar tus dudas.",
      "La confusión es normal. Pregúntame lo que necesites y te ayudaré.",
      "Si algo no está claro, tómate tu tiempo. Estoy aquí para guiarte."
    ]
  }
};

// ============================================
// TABLA DE RESPUESTAS POR DESEMPEÑO
// ============================================
const RESPONSES_BY_PERFORMANCE = {
  success: [
    "¡Excelente! Tu desempeño está muy bien.",
    "Perfecto, lo estás haciendo correctamente.",
    "Muy bien, sigues mejorando.",
    "Genial, estás en un buen nivel.",
    "Fantástico trabajo. Sigue así."
  ],
  medium: [
    "Bien, puedes hacerlo aún mejor.",
    "Vas por buen camino, sigue practicando.",
    "Buen intento, vamos a continuar.",
    "Estás en progreso, no te rindas.",
    "Bien hecho, cada vez mejor."
  ],
  error: [
    "No te preocupes, es normal cometer errores. Vamos a seguir.",
    "Tranquilo, podemos intentarlo de nuevo.",
    "Está bien, esto requiere práctica. Continúa.",
    "No pasa nada, lo importante es seguir intentando.",
    "Relájate, vamos a hacerlo juntos paso a paso."
  ],
  timeout: [
    "Parece que necesitas un momento. Estoy aquí cuando estés listo.",
    "Tómate tu tiempo. Cuando quieras continuar, estaré aquí.",
    "No hay prisa. Respira y cuando estés listo seguimos.",
    "Está bien, puedes pausar. Avísame cuando quieras continuar."
  ]
};

// ============================================
// ESTADO DE SESIÓN
// ============================================
let sessionState = {
  difficulty: 1, // Nivel de dificultad actual (1-3)
  successes: 0,
  errors: 0,
  lastInteraction: null,
  startTime: new Date().toISOString()
};

// ============================================
// FUNCIONES PRINCIPALES
// ============================================

/**
 * Genera una respuesta del avatar basada en el input del usuario, métricas y estado
 * @param {string} userInput - Texto ingresado por el usuario
 * @param {Object} metrics - Objeto con métricas de desempeño (task_success_rate, reaction_time_ms)
 * @param {Object} state - Estado actual de la sesión
 * @returns {Object} Objeto con respuesta, dificultad actualizada y tipo de respuesta
 */
function generateResponse(userInput, metrics, state) {
  let responseText = "";
  let responseType = "medium";

  // Normalizar input del usuario
  const lowerInput = userInput.toLowerCase().trim();
  const words = lowerInput.split(/\s+/);
  
  // Determinar tipo de respuesta basado en métricas
  const successRate = metrics?.task_success_rate || 0.5;
  
  // ============================================
  // DETECCIÓN DE INTENCIONES Y CONTEXTO
  // ============================================
  
  // Saludos
  if (lowerInput.match(/\b(hola|hi|hey|buenos días|buenas tardes|buenas noches|saludos|inicio|comenzar|empezar)\b/)) {
    const greetings = SCRIPT.saludo_inicial;
    responseText = greetings[Math.floor(Math.random() * greetings.length)];
    responseType = "success";
  }
  // Despedidas
  else if (lowerInput.match(/\b(adios|adiós|chao|bye|hasta luego|hasta pronto|terminar|finalizar|acabar|terminé|termino)\b/)) {
    const closings = SCRIPT.cierre;
    responseText = closings[Math.floor(Math.random() * closings.length)];
    responseType = "success";
  }
  // Preguntas sobre qué hacer
  else if (lowerInput.match(/\b(qué|que)\s+(hacer|hago|hacemos|debo|puedo|necesito|sigo)\b/) || 
           lowerInput.includes("qué debo hacer") || 
           lowerInput.includes("que debo hacer")) {
    const answers = SCRIPT.preguntas_frecuentes.que_hacer;
    responseText = answers[Math.floor(Math.random() * answers.length)];
    responseType = "medium";
  }
  // Preguntas sobre cómo ayuda NURA
  else if (lowerInput.match(/\b(cómo|como)\s+(ayudas|ayuda|funcionas|funciona|trabajas|trabaja)\b/) ||
           lowerInput.includes("cómo me ayudas") ||
           lowerInput.includes("para qué sirves")) {
    const answers = SCRIPT.preguntas_frecuentes.como_ayuda;
    responseText = answers[Math.floor(Math.random() * answers.length)];
    responseType = "medium";
  }
  // Preguntas sobre tiempo
  else if (lowerInput.match(/\b(cuánto|cuanto)\s+(tiempo|dura|toma|tardar)\b/) ||
           lowerInput.includes("cuánto tiempo") ||
           lowerInput.includes("cuando termino")) {
    const answers = SCRIPT.preguntas_frecuentes.cuanto_tiempo;
    responseText = answers[Math.floor(Math.random() * answers.length)];
    responseType = "medium";
  }
  // Expresiones de cansancio
  else if (lowerInput.match(/\b(cansado|fatigado|agotado|tired|exhausto|me canso|estoy cansado)\b/)) {
    const responses = SCRIPT.emociones.cansado;
    responseText = responses[Math.floor(Math.random() * responses.length)];
    responseType = "medium";
  }
  // Expresiones de frustración
  else if (lowerInput.match(/\b(frustrado|frustración|difícil|dificil|no puedo|no entiendo|no lo logro|me frustra)\b/)) {
    const responses = SCRIPT.emociones.frustrado;
    responseText = responses[Math.floor(Math.random() * responses.length)];
    responseType = "error";
  }
  // Expresiones de felicidad/éxito
  else if (lowerInput.match(/\b(lo logré|logré|bien|genial|excelente|perfecto|feliz|contento|me siento bien)\b/)) {
    const responses = SCRIPT.emociones.feliz;
    responseText = responses[Math.floor(Math.random() * responses.length)];
    responseType = "success";
  }
  // Expresiones de confusión
  else if (lowerInput.match(/\b(confundido|confusión|no entiendo|no comprendo|qué significa|que significa)\b/)) {
    const responses = SCRIPT.emociones.confundido;
    responseText = responses[Math.floor(Math.random() * responses.length)];
    responseType = "medium";
  }
  // Peticiones de ayuda general
  else if (lowerInput.match(/\b(ayuda|help|necesito ayuda|socorro|no sé|no se|qué hacer)\b/)) {
    const guides = SCRIPT.guia;
    responseText = guides[Math.floor(Math.random() * guides.length)];
    responseType = "medium";
  }
  // Agradecimientos
  else if (lowerInput.match(/\b(gracias|thanks|thank you|te agradezco|muchas gracias)\b/)) {
    responseText = "De nada, es un placer ayudarte. Sigamos adelante.";
    responseType = "success";
  }
  // Confirmaciones positivas
  else if (lowerInput.match(/\b(sí|si|ok|okay|vale|entendido|comprendo|de acuerdo|listo|ready)\b/)) {
    responseText = "Perfecto, entonces continuemos. Lo estás haciendo muy bien.";
    responseType = "success";
  }
  // Negativas
  else if (lowerInput.match(/\b(no|nunca|tampoco|imposible|no puedo más)\b/) && !lowerInput.includes("no te preocupes")) {
    responseText = "Entiendo. No te preocupes, tomemos un momento. Cuando estés listo, continuamos.";
    responseType = "medium";
  }
  // Si no se detecta intención específica, usar métricas para determinar respuesta
  else {
    if (successRate > 0.8) {
      responseType = "success";
      const responses = RESPONSES_BY_PERFORMANCE.success;
      responseText = responses[Math.floor(Math.random() * responses.length)];
      sessionState.successes++;
    } else if (successRate < 0.5) {
      responseType = "error";
      const responses = RESPONSES_BY_PERFORMANCE.error;
      responseText = responses[Math.floor(Math.random() * responses.length)];
      sessionState.errors++;
    } else {
      responseType = "medium";
      const responses = RESPONSES_BY_PERFORMANCE.medium;
      responseText = responses[Math.floor(Math.random() * responses.length)];
    }
    
    // Si el usuario escribió algo pero no detectamos intención, agregar guía
    if (userInput.trim().length > 0) {
      const guides = SCRIPT.guia;
      const guide = guides[Math.floor(Math.random() * guides.length)];
      responseText = responseText + " " + guide;
    }
  }

  // Actualizar dificultad basada en métricas
  const newDifficulty = updateDifficulty(metrics, state.difficulty || sessionState.difficulty);
  sessionState.difficulty = newDifficulty;
  sessionState.lastInteraction = new Date().toISOString();

  return {
    avatar_response: responseText,
    difficulty: newDifficulty,
    response_type: responseType
  };
}

/**
 * Actualiza el nivel de dificultad basado en las métricas de desempeño
 * @param {Object} metrics - Objeto con task_success_rate y reaction_time_ms
 * @param {number} currentDifficulty - Nivel de dificultad actual (1-3)
 * @returns {number} Nuevo nivel de dificultad
 */
function updateDifficulty(metrics, currentDifficulty) {
  const successRate = metrics?.task_success_rate || 0.5;
  let newDifficulty = currentDifficulty || 1;

  // Reglas de ajuste de dificultad
  if (successRate > 0.8 && newDifficulty < 3) {
    // Buen desempeño: aumentar dificultad
    newDifficulty = Math.min(newDifficulty + 1, 3);
  } else if (successRate < 0.5 && newDifficulty > 1) {
    // Bajo desempeño: disminuir dificultad
    newDifficulty = Math.max(newDifficulty - 1, 1);
  }
  // Si está entre 0.5 y 0.8, mantener la dificultad actual

  return newDifficulty;
}

/**
 * Registra una interacción en el archivo JSON de logs
 * @param {string} logFilePath - Ruta del archivo de log
 * @param {Object} interactionData - Datos de la interacción a registrar
 */
function logInteraction(logFilePath, interactionData) {
  try {
    const logsDir = path.dirname(logFilePath);
    
    // Crear directorio si no existe
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }

    let logs = [];
    
    // Leer logs existentes si el archivo existe
    if (fs.existsSync(logFilePath)) {
      const fileContent = fs.readFileSync(logFilePath, 'utf8');
      if (fileContent.trim()) {
        logs = JSON.parse(fileContent);
      }
    }

    // Agregar nueva interacción
    const logEntry = {
      timestamp: new Date().toISOString(),
      user_input: interactionData.user_input || "",
      avatar_response: interactionData.avatar_response || "",
      metrics: interactionData.metrics || {},
      difficulty: interactionData.difficulty || 1,
      response_type: interactionData.response_type || "medium"
    };

    logs.push(logEntry);

    // Escribir logs actualizados
    fs.writeFileSync(logFilePath, JSON.stringify(logs, null, 2), 'utf8');
  } catch (error) {
    console.error("Error al escribir en el log:", error.message);
  }
}

/**
 * Simula el envío de datos a Unity
 * @param {Object} payload - Objeto con información de dificultad y métricas
 */
function simulateUnityUpdate(payload) {
  // Simulación: imprimir en consola como si se enviara a Unity
  console.log("=== SIMULACIÓN DE ENVÍO A UNITY ===");
  console.log("Payload:", JSON.stringify(payload, null, 2));
  console.log("=== FIN SIMULACIÓN ===");
  
  // COMENTARIO: En una implementación futura, aquí se podría usar:
  // - WebSocket: const ws = new WebSocket('ws://localhost:8080');
  // - MQTT: mqttClient.publish('avatar/difficulty', JSON.stringify(payload));
  // - API REST: fetch('http://unity-api-endpoint/update', { method: 'POST', body: JSON.stringify(payload) });
}

/**
 * Obtiene el estado actual de la sesión
 * @returns {Object} Estado de la sesión
 */
function getSessionState() {
  return { ...sessionState };
}

/**
 * Reinicia el estado de la sesión
 */
function resetSessionState() {
  sessionState = {
    difficulty: 1,
    successes: 0,
    errors: 0,
    lastInteraction: null,
    startTime: new Date().toISOString()
  };
}

// ============================================
// EXPORTAR FUNCIONES
// ============================================
module.exports = {
  generateResponse,
  updateDifficulty,
  logInteraction,
  simulateUnityUpdate,
  getSessionState,
  resetSessionState,
  AVATAR_CONFIG
};
