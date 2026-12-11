# Workshop: Tarjeta de Presentación con React

Proyecto desarrollado con **React** y **Vite** para practicar la creación de componentes funcionales, el uso de JSX, el paso de `props` y el manejo de estado con `useState`.

## Evolución del proyecto

1. **Solución base del taller**: Implementación inicial del componente estático `Tarjeta` (`src/Tarjeta.jsx`) integrado en `src/App.jsx` mostrando nombre, profesión y mensaje de presentación.
2. **Extensión interactiva y componentes personalizados**:
   - `Avatar`: genera iniciales automáticamente a partir del nombre e indica disponibilidad.
   - `SkillBadgeList`: renderiza habilidades dinámicas con `.map()` en JSX.
   - `ContactActions`: incluye contador de recomendaciones, copia de correo al portapapeles y vista frontal/trasera de la tarjeta.
   - `CardCustomizer`: editor en vivo para probar distintos perfiles, temas de color, habilidades y modo oscuro.

## Ejecutar en local

```bash
npm install
npm run dev
```

## Scripts disponibles

- `npm run dev` — inicia el servidor de desarrollo de Vite
- `npm run build` — genera el bundle de producción en `dist/`
- `npm run lint` — ejecuta `oxlint` sobre el código fuente
