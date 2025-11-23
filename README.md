# Avatar Terapéutico NURA

Sistema de avatar terapéutico para neurorehabilitación en entornos NeuroSync-NEUDRASIL.

## Descripción

NURA es un acompañante terapéutico virtual diseñado para sesiones de neurorehabilitación. El sistema ajusta dinámicamente la dificultad de las sesiones según el desempeño del usuario y mantiene un registro detallado de todas las interacciones.

## Estructura del Proyecto

```
/project-root
  /src
    avatar_neurotx.js    # Lógica principal del avatar
    server.js            # Servidor Express con endpoints REST
  /public
    index.html           # Interfaz web del chat
    styles.css           # Estilos de la interfaz
    chat.js              # Lógica del frontend (voz y texto)
  /logs
    session_YYYY-MM-DD.json  # Archivos de log generados automáticamente
  /docs
    informe_tecnico_avatar.md  # Documento técnico del proyecto
  package.json
  README.md
```

## Instalación

1. Asegúrate de tener Node.js instalado (versión 14 o superior).

2. Instala las dependencias:
```bash
npm install
```

## Uso

1. Inicia el servidor:
```bash
npm start
```

2. Abre tu navegador y accede a:
```
http://localhost:3000
```

3. Interactúa con NURA mediante:
   - **Texto**: Escribe tu mensaje y presiona "Enviar" o la tecla Enter
   - **Voz**: Haz clic en el botón "🎤 Hablar" para activar el reconocimiento de voz

4. El avatar responderá tanto por texto como por voz (síntesis de voz).

## Archivos Importantes

- **`src/avatar_neurotx.js`**: Contiene toda la lógica del avatar terapéutico:
  - Generación de respuestas
  - Ajuste de dificultad
  - Gestión de logs
  - Simulación de envío a Unity

- **`src/server.js`**: Servidor backend con endpoints:
  - `POST /api/message`: Procesa mensajes del usuario
  - `POST /api/metrics`: Actualiza métricas desde sistemas externos
  - `GET /api/state`: Consulta el estado actual de la sesión
  - `POST /api/reset`: Reinicia el estado de la sesión

- **`public/index.html`**: Interfaz de usuario del chat

- **`public/chat.js`**: Lógica del frontend que maneja:
  - Comunicación con el backend
  - Reconocimiento de voz (SpeechRecognition)
  - Síntesis de voz (SpeechSynthesis)
  - Generación de métricas simuladas

## Logs

Los logs se guardan automáticamente en la carpeta `/logs` con el formato `session_YYYY-MM-DD.json`. Cada archivo contiene un array de objetos con la siguiente estructura:

```json
{
  "timestamp": "2025-11-23T16:10:00Z",
  "user_input": "texto del usuario",
  "avatar_response": "texto de NURA",
  "metrics": {
    "task_success_rate": 0.8,
    "reaction_time_ms": 900
  },
  "difficulty": 2,
  "response_type": "success"
}
```

## Métricas Simuladas

Actualmente, el sistema genera métricas simuladas en el frontend (`chat.js`). En producción, estas métricas deberían provenir de un entorno de simulación real como Unity o NeuroSync-NEUDRASIL.

**Nota**: Las métricas simuladas se generan en la función `generateSimulatedMetrics()` en `public/chat.js`. Este es el lugar donde se deben reemplazar por datos reales de un sistema externo.

## Requisitos del Navegador

- Navegador moderno con soporte para:
  - SpeechSynthesis (síntesis de voz) - Ampliamente soportado
  - SpeechRecognition (reconocimiento de voz) - Requiere navegador compatible (Chrome, Edge)

## Documentación Técnica

Consulta el archivo `/docs/informe_tecnico_avatar.md` para información detallada sobre:
- Arquitectura del sistema
- Lógica de interacción y ajuste de dificultad
- Gestión de logs
- Integración futura con Unity

## Dependencias

- **express**: Framework web para Node.js
- Node.js 14+ (sin frameworks adicionales en el frontend)

## Notas de Desarrollo

- El servidor escucha en el puerto 3000 por defecto
- Los logs se crean automáticamente en la carpeta `/logs`
- El sistema está preparado para integración futura con Unity mediante WebSocket o MQTT
- Las métricas actuales son simuladas y deben reemplazarse por datos reales en producción

## Licencia

ISC
