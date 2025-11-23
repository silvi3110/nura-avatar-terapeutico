/**
 * Lógica de interacción del frontend para el Avatar Terapéutico NURA
 * Maneja chat por texto, reconocimiento de voz y síntesis de voz
 */

// ============================================
// VARIABLES GLOBALES
// ============================================
let currentDifficulty = 1;
let recognition = null;
let isListening = false;

// Referencias a elementos del DOM
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');
const voiceButton = document.getElementById('voice-button');
const difficultyLevel = document.getElementById('difficulty-level');
const voiceStatus = document.getElementById('voice-status');

// ============================================
// INICIALIZACIÓN DE RECONOCIMIENTO DE VOZ
// ============================================
function initializeSpeechRecognition() {
    // Verificar soporte de reconocimiento de voz
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        voiceButton.disabled = true;
        voiceButton.title = 'Reconocimiento de voz no disponible en este navegador';
        console.warn('El navegador no soporta reconocimiento de voz');
        return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = 'es-ES'; // Idioma español
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        isListening = true;
        voiceButton.style.background = '#dc3545';
        voiceButton.textContent = '🛑 Detener';
        voiceStatus.textContent = '🎤 Escuchando... Habla ahora';
        voiceStatus.classList.add('active');
        userInput.placeholder = 'Habla en el micrófono...';
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.trim();
        
        if (transcript.length > 0) {
            userInput.value = transcript;
            voiceStatus.textContent = `✓ Reconocido: "${transcript}"`;
            voiceStatus.classList.add('active');
            voiceButton.style.background = '';
            voiceButton.textContent = '🎤 Hablar';
            userInput.placeholder = 'Escribe tu mensaje aquí...';
            
            // Enviar automáticamente después de reconocer
            setTimeout(() => {
                if (userInput.value.trim().length > 0) {
                    sendMessage();
                }
                recognition.stop();
                // Limpiar el estado después de enviar
                setTimeout(() => {
                    voiceStatus.textContent = '';
                    voiceStatus.classList.remove('active');
                }, 1500);
            }, 400);
        } else {
            voiceStatus.textContent = 'No se detectó voz. Intenta de nuevo.';
            recognition.stop();
        }
    };

    recognition.onerror = (event) => {
        console.error('Error en reconocimiento de voz:', event.error);
        isListening = false;
        voiceButton.style.background = '';
        voiceButton.textContent = '🎤 Hablar';
        userInput.placeholder = 'Escribe tu mensaje aquí...';
        
        // Mensajes de error más amigables
        if (event.error === 'no-speech') {
            voiceStatus.textContent = 'No se detectó voz. Intenta de nuevo hablando más claro.';
        } else if (event.error === 'audio-capture') {
            voiceStatus.textContent = 'No se pudo acceder al micrófono. Verifica los permisos.';
        } else if (event.error === 'not-allowed') {
            voiceStatus.textContent = 'Permiso de micrófono denegado. Permite el acceso en la configuración del navegador.';
        } else {
            voiceStatus.textContent = `Error: ${event.error}. Intenta de nuevo.`;
        }
        
        voiceStatus.classList.add('active');
        setTimeout(() => {
            voiceStatus.textContent = '';
            voiceStatus.classList.remove('active');
        }, 3000);
    };

    recognition.onend = () => {
        isListening = false;
        voiceButton.style.background = '';
        voiceButton.textContent = '🎤 Hablar';
        userInput.placeholder = 'Escribe tu mensaje aquí...';
        // Mantener el estado de reconocido por un momento antes de limpiarlo
        setTimeout(() => {
            if (!voiceStatus.textContent.includes('Reconocido') && !isListening) {
                voiceStatus.textContent = '';
                voiceStatus.classList.remove('active');
            }
        }, 2000);
    };
}

// Inicializar reconocimiento de voz al cargar la página
initializeSpeechRecognition();

// ============================================
// FUNCIONES DE VOZ (SPEECH SYNTHESIS)
// ============================================

/**
 * Reproduce un texto usando síntesis de voz del navegador
 * @param {string} text - Texto a reproducir
 */
function speak(text) {
    // Verificar disponibilidad de SpeechSynthesis
    if (!window.speechSynthesis) {
        console.warn('SpeechSynthesis no está disponible en este navegador');
        return;
    }

    // Detener cualquier síntesis anterior
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES'; // Idioma español
    utterance.rate = 0.9; // Velocidad ligeramente más lenta para claridad
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Intentar seleccionar una voz en español si está disponible
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(voice => 
        voice.lang.startsWith('es') || voice.lang.includes('Spanish')
    );
    
    if (spanishVoice) {
        utterance.voice = spanishVoice;
    }

    utterance.onerror = (event) => {
        console.error('Error en síntesis de voz:', event.error);
    };

    window.speechSynthesis.speak(utterance);
}

// Cargar voces cuando estén disponibles (necesario en algunos navegadores)
if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => {
        // Las voces ya están cargadas
    };
}

// ============================================
// GENERACIÓN DE MÉTRICAS SIMULADAS
// ============================================

/**
 * Genera métricas simuladas para enviar al backend
 * NOTA: En producción, estas métricas vendrían de un entorno de simulación real
 * como Unity (NeuroSync-NEUDRASIL). Este es un placeholder temporal.
 * 
 * @returns {Object} Objeto con task_success_rate y reaction_time_ms simulados
 */
function generateSimulatedMetrics() {
    // Simulación simple: alternar entre diferentes niveles de desempeño
    // En producción, esto sería reemplazado por datos reales de Unity
    
    const random = Math.random();
    let task_success_rate;
    let reaction_time_ms;

    // 40% de probabilidad de éxito alto, 40% medio, 20% bajo
    if (random < 0.4) {
        // Buen desempeño
        task_success_rate = 0.7 + (Math.random() * 0.25); // Entre 0.7 y 0.95
        reaction_time_ms = 600 + (Math.random() * 200); // Entre 600 y 800
    } else if (random < 0.8) {
        // Desempeño medio
        task_success_rate = 0.5 + (Math.random() * 0.2); // Entre 0.5 y 0.7
        reaction_time_ms = 900 + (Math.random() * 300); // Entre 900 y 1200
    } else {
        // Bajo desempeño
        task_success_rate = 0.4 + (Math.random() * 0.1); // Entre 0.4 y 0.5
        reaction_time_ms = 1200 + (Math.random() * 300); // Entre 1200 y 1500
    }

    return {
        task_success_rate: parseFloat(task_success_rate.toFixed(2)),
        reaction_time_ms: Math.round(reaction_time_ms)
    };
}

// ============================================
// FUNCIONES DE INTERFAZ
// ============================================

/**
 * Agrega un mensaje a la interfaz de chat
 * @param {string} text - Texto del mensaje
 * @param {string} sender - 'user' o 'avatar'
 */
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;

    if (sender === 'avatar') {
        const nameDiv = document.createElement('div');
        nameDiv.className = 'message-avatar-name';
        nameDiv.textContent = 'NURA:';
        messageDiv.appendChild(nameDiv);
    }

    const textDiv = document.createElement('div');
    textDiv.textContent = text;
    messageDiv.appendChild(textDiv);

    chatMessages.appendChild(messageDiv);
    
    // Hacer scroll hacia abajo para mostrar el último mensaje
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Actualiza el indicador de dificultad
 * @param {number} difficulty - Nuevo nivel de dificultad
 */
function updateDifficultyIndicator(difficulty) {
    currentDifficulty = difficulty;
    difficultyLevel.textContent = difficulty;
    
    // Cambiar color según el nivel (opcional)
    if (difficulty === 1) {
        difficultyLevel.style.color = '#28a745'; // Verde
    } else if (difficulty === 2) {
        difficultyLevel.style.color = '#ffc107'; // Amarillo
    } else {
        difficultyLevel.style.color = '#dc3545'; // Rojo
    }
}

// ============================================
// COMUNICACIÓN CON EL BACKEND
// ============================================

/**
 * Envía un mensaje al backend y procesa la respuesta
 */
async function sendMessage() {
    const message = userInput.value.trim();
    
    if (!message) {
        return; // No enviar mensajes vacíos
    }

    // Mostrar mensaje del usuario inmediatamente
    addMessage(message, 'user');
    userInput.value = ''; // Limpiar input

    // Generar métricas simuladas
    // COMENTARIO: Aquí se reemplazarían por datos reales de Unity
    const metrics = generateSimulatedMetrics();

    try {
        // Enviar petición al backend
        const response = await fetch('/api/message', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                user_input: message,
                metrics: metrics
            })
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();

        // Mostrar respuesta del avatar
        addMessage(data.avatar_response, 'avatar');

        // Actualizar dificultad
        if (data.difficulty) {
            updateDifficultyIndicator(data.difficulty);
        }

        // Reproducir respuesta por voz
        speak(data.avatar_response);

    } catch (error) {
        console.error('Error al enviar mensaje:', error);
        addMessage('Lo siento, hubo un error al procesar tu mensaje. Por favor, intenta de nuevo.', 'avatar');
    }
}

// ============================================
// EVENT LISTENERS
// ============================================

// Enviar mensaje al hacer clic en el botón
sendButton.addEventListener('click', sendMessage);

// Enviar mensaje al presionar Enter (evitar envío si está vacío)
userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault(); // Prevenir nueva línea
        const message = userInput.value.trim();
        if (message.length > 0) {
            sendMessage();
        }
    }
});

// También mantener keypress como respaldo
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        const message = userInput.value.trim();
        if (message.length > 0) {
            e.preventDefault();
            sendMessage();
        }
    }
});

// Activar reconocimiento de voz
voiceButton.addEventListener('click', () => {
    if (!recognition) {
        voiceStatus.textContent = 'Reconocimiento de voz no disponible en este navegador';
        voiceStatus.style.color = '#dc3545';
        setTimeout(() => {
            voiceStatus.textContent = '';
            voiceStatus.style.color = '';
        }, 3000);
        return;
    }

    if (isListening) {
        // Si está escuchando, detener
        recognition.stop();
        voiceStatus.textContent = 'Reconocimiento detenido';
        setTimeout(() => {
            voiceStatus.textContent = '';
            voiceStatus.classList.remove('active');
        }, 1500);
    } else {
        // Limpiar input anterior si existe
        userInput.value = '';
        // Iniciar reconocimiento
        try {
            recognition.start();
            voiceButton.style.background = '#dc3545';
            voiceButton.textContent = '🛑 Detener';
        } catch (error) {
            console.error('Error al iniciar reconocimiento:', error);
            voiceStatus.textContent = 'Error al iniciar el micrófono. Intenta de nuevo.';
            setTimeout(() => {
                voiceStatus.textContent = '';
            }, 2000);
        }
    }
});

// ============================================
// INICIALIZACIÓN
// ============================================

// Mensaje de bienvenida al cargar la página
window.addEventListener('DOMContentLoaded', () => {
    // Pequeño delay para asegurar que todo esté cargado
    setTimeout(() => {
        addMessage('¡Hola! Soy NURA, tu acompañante terapéutico virtual. Estoy aquí para apoyarte en esta sesión de neurorehabilitación. ¿Cómo puedo ayudarte hoy?', 'avatar');
        speak('¡Hola! Soy NURA, tu acompañante terapéutico virtual. Estoy aquí para apoyarte en esta sesión de neurorehabilitación. ¿Cómo puedo ayudarte hoy?');
    }, 500);
});
