# Entrega — Plataforma educativa (local)

Este repositorio contiene una implementación local de la actividad: backend en Node + TypeScript (MVC + POO) y frontend estático responsive que consume la API.

## Estructura

- `backend/` — servidor Express en TypeScript y frontend estático en `backend/public`.
- `docs/research.md` — documento de investigación y decisiones técnicas.

## Ejecutar localmente

1. Abrir terminal en la carpeta del proyecto.
2. Ir a `backend` e instalar dependencias:

```powershell
cd backend
npm install
npm run dev
```

3. Abrir `http://localhost:4000` en el navegador para ver la interfaz.

## Notas

- No se usan tokens ni sesiones. Se crea un `usuario random` persistente en `backend/data/db.json`.
- Todos los estilos y recursos son originales y simples para fines pedagógicos.
