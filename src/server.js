/**
 * Servidor Node.js con Express para el Avatar Terapéutico NURA
 * Procesa mensajes del usuario, gestiona métricas y logs
 */

const express = require('express');
const path = require('path');
const fs = require('fs');
const avatar = require('./avatar_neurotx');

const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Servir archivos estáticos desde la carpeta /public
app.use(express.static(path.join(__dirname, '..', 'public')));

// ============================================
// ENDPOINTS
// ============================================

/**
 * Endpoint POST /api/message
 * Recibe mensaje del usuario y métricas, procesa la interacción
 */
app.post('/api/message', (req, res) => {
  try {
    const { user_input, metrics } = req.body;

    // Validación básica
    if (!user_input) {
      return res.status(400).json({ 
        error: 'El campo user_input es requerido' 
      });
    }

    // Obtener estado actual de la sesión
    const sessionState = avatar.getSessionState();

    // Generar respuesta del avatar
    const response = avatar.generateResponse(
      user_input,
      metrics || { task_success_rate: 0.5, reaction_time_ms: 1000 },
      sessionState
    );

    // Preparar datos para el log
    const interactionData = {
      user_input: user_input,
      avatar_response: response.avatar_response,
      metrics: metrics || { task_success_rate: 0.5, reaction_time_ms: 1000 },
      difficulty: response.difficulty,
      response_type: response.response_type
    };

    // Registrar interacción en el log
    const logsDir = path.join(__dirname, '..', 'logs');
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
    
    // Generar nombre de archivo basado en la fecha actual
    const today = new Date().toISOString().split('T')[0];
    const logFileName = `session_${today}.json`;
    const logFilePath = path.join(logsDir, logFileName);

    avatar.logInteraction(logFilePath, interactionData);

    // Simular envío a Unity
    const unityPayload = {
      difficulty: response.difficulty,
      metrics: metrics || {},
      timestamp: new Date().toISOString(),
      session_state: sessionState
    };
    avatar.simulateUnityUpdate(unityPayload);

    // Responder al frontend
    res.json({
      avatar_response: response.avatar_response,
      difficulty: response.difficulty,
      response_type: response.response_type
    });

  } catch (error) {
    console.error('Error en /api/message:', error);
    res.status(500).json({ 
      error: 'Error interno del servidor',
      message: error.message 
    });
  }
});

/**
 * Endpoint POST /api/metrics
 * Permite actualizar métricas desde otro sistema
 */
app.post('/api/metrics', (req, res) => {
  try {
    const { metrics } = req.body;

    if (!metrics) {
      return res.status(400).json({ 
        error: 'El campo metrics es requerido' 
      });
    }

    const sessionState = avatar.getSessionState();
    
    // Actualizar dificultad basada en las nuevas métricas
    const newDifficulty = avatar.updateDifficulty(
      metrics,
      sessionState.difficulty
    );

    // Simular envío a Unity con nuevas métricas
    const unityPayload = {
      difficulty: newDifficulty,
      metrics: metrics,
      timestamp: new Date().toISOString(),
      session_state: sessionState
    };
    avatar.simulateUnityUpdate(unityPayload);

    res.json({
      success: true,
      difficulty: newDifficulty,
      message: 'Métricas actualizadas correctamente'
    });

  } catch (error) {
    console.error('Error en /api/metrics:', error);
    res.status(500).json({ 
      error: 'Error interno del servidor',
      message: error.message 
    });
  }
});

/**
 * Endpoint GET /api/state
 * Devuelve el estado actual de la sesión
 */
app.get('/api/state', (req, res) => {
  try {
    const state = avatar.getSessionState();
    res.json({
      success: true,
      state: state
    });
  } catch (error) {
    console.error('Error en /api/state:', error);
    res.status(500).json({ 
      error: 'Error interno del servidor',
      message: error.message 
    });
  }
});

/**
 * Endpoint POST /api/reset
 * Reinicia el estado de la sesión
 */
app.post('/api/reset', (req, res) => {
  try {
    avatar.resetSessionState();
    res.json({
      success: true,
      message: 'Sesión reiniciada correctamente'
    });
  } catch (error) {
    console.error('Error en /api/reset:', error);
    res.status(500).json({ 
      error: 'Error interno del servidor',
      message: error.message 
    });
  }
});

// ============================================
// INICIAR SERVIDOR
// ============================================
app.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`Avatar Terapéutico NURA - Servidor activo`);
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
  console.log(`========================================\n`);
});
