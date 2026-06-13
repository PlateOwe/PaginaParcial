# Documento de investigación — Plataforma educativa

## Resumen

Proyecto: Plataforma educativa local que permite al usuario (aleatorio) estudiar temas, registrar calificaciones y mostrar una nota global al finalizar. Arquitectura: MVC, Backend en Node + TypeScript, almacenamiento local tipo NoSQL (archivo JSON), Frontend estático responsive.

## Objetivos

- Implementar API REST con Node + TypeScript siguiendo MVC y POO.
- Crear frontend responsive que consuma la API y permita al usuario estudiar y registrar calificaciones.
- Almacenar las calificaciones de un `usuario random` sin manejo de sesiones ni tokens.
- Mostrar una nota global calculada a partir de las calificaciones almacenadas.

## Decisiones técnicas

- Backend: Node + TypeScript + Express. Se aplicó POO en modelos y servicio de persistencia.
- Almacenamiento: archivo JSON manejado por un servicio (`DbService`) — solución NoSQL ligera para entorno local y sencillo de ejecutar sin servidor DB.
- Frontend: HTML/CSS/Vanilla JS (estático) para reducir complejidad y cumplir la exigencia de consumir la API.

## Modelo de datos

- User: `id`, `name`, `createdAt` (usuario random único persistido en `db.json`).
- Topic: `id`, `title`, `content`, `maxScore`.
- Attempt: `id`, `userId`, `topicId`, `score`, `maxScore`, `timestamp`.

## API propuesta y endpoints implementados

- `GET /api/topics` — lista de temas.
- `GET /api/topics/:id` — detalle de tema.
- `GET /api/users/random` — obtiene o crea un usuario random.
- `POST /api/attempts` — registra una calificación. Body: `{ topicId, score, userId? }`.
- `GET /api/users/:id/grades` — historial de intentos del usuario.
- `GET /api/users/:id/grade-global` — nota global calculada.

## Cálculo de nota global

Se calcula como: (suma de puntajes obtenidos) / (suma de puntajes máximos) * 100.
Se devuelve con dos decimales.

## UX y paleta

- Paleta pensada para calma y claridad:
  - Fondo: `#F5F7FA`
  - Primario: `#2F6F8F` (azul suave)
  - Secundario: `#5DA57E` (verde calmado)
  - Acento: `#F2B880` (naranja suave)
- Interfaz mínima, con foco en tareas pedagógicas: selección de tema, lectura, ingreso de resultado y feedback inmediato de la nota global.

## Cómo ejecutar (local)

1. Abrir terminal en la carpeta `backend`.
2. Ejecutar:

```powershell
cd backend
npm install
npm run dev
```

3. Abrir `http://localhost:4000` en el navegador.

## Cumplimiento de la rúbrica

- Documento de investigación: este archivo (20%).
- Proyecto visual responsive: diseño y CSS adaptativo (20%).
- Interfaces pedagógicas: flujo de estudio y feedback (20%).
- Manejo de almacenamiento de notas: `db.json` y endpoints CRUD (20%).
- Desarrollo del tema: contenidos de ejemplo en `topics` (20%).

---
Documento creado como soporte para la entrega local del proyecto.
