import { CARD_THEMES, PROFILE_PRESETS } from '../data/presets';

/**
 * Control panel to experiment with preset profiles, custom text fields,
 * skill tags, accent themes, and light/dark card styles.
 */
function CardCustomizer({
  cardData,
  onFieldChange,
  onSelectPreset,
  oscuro,
  onToggleOscuro,
  onReset,
}) {
  return (
    <aside className="customizer" aria-label="Personalizador de tarjeta">
      <div className="customizer-header">
        <div>
          <h2 className="customizer-title">Experimenta con la tarjeta</h2>
          <p className="customizer-subtitle">
            Cambia las props en vivo o prueba distintos perfiles de ejemplo.
          </p>
        </div>
        <button type="button" className="reset-btn" onClick={onReset}>
          Restablecer
        </button>
      </div>

      <div className="customizer-section">
        <span className="section-label">Perfiles de ejemplo</span>
        <div className="preset-grid">
          {PROFILE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`preset-btn ${cardData.nombre === preset.nombre ? 'preset-btn--active' : ''}`}
              onClick={() => onSelectPreset(preset)}
            >
              {preset.nombre}
            </button>
          ))}
        </div>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Nombre</span>
          <input
            type="text"
            value={cardData.nombre}
            onChange={(e) => onFieldChange('nombre', e.target.value)}
            placeholder="Ej. Ana Pérez"
          />
        </label>

        <label className="field">
          <span>Profesión</span>
          <input
            type="text"
            value={cardData.profesion}
            onChange={(e) => onFieldChange('profesion', e.target.value)}
            placeholder="Ej. Desarrolladora Web"
          />
        </label>

        <label className="field">
          <span>Ubicación</span>
          <input
            type="text"
            value={cardData.ubicacion}
            onChange={(e) => onFieldChange('ubicacion', e.target.value)}
            placeholder="Ej. Ciudad de México, MX"
          />
        </label>

        <label className="field">
          <span>Correo</span>
          <input
            type="email"
            value={cardData.correo}
            onChange={(e) => onFieldChange('correo', e.target.value)}
            placeholder="nombre@ejemplo.dev"
          />
        </label>

        <label className="field field--full">
          <span>Mensaje de presentación</span>
          <textarea
            rows={2}
            value={cardData.mensaje}
            onChange={(e) => onFieldChange('mensaje', e.target.value)}
            placeholder="Escribe un breve mensaje..."
          />
        </label>

        <label className="field field--full">
          <span>Habilidades (separadas por coma)</span>
          <input
            type="text"
            value={cardData.habilidadesTexto}
            onChange={(e) => onFieldChange('habilidadesTexto', e.target.value)}
            placeholder="React, JavaScript, CSS"
          />
        </label>
      </div>

      <div className="customizer-footer">
        <div className="theme-picker">
          <span className="section-label">Tema</span>
          <div className="theme-dots">
            {Object.entries(CARD_THEMES).map(([key, theme]) => (
              <button
                key={key}
                type="button"
                className={`theme-dot ${cardData.tema === key ? 'theme-dot--active' : ''}`}
                style={{ background: theme.gradient }}
                onClick={() => onFieldChange('tema', key)}
                title={theme.label}
                aria-label={`Tema ${theme.label}`}
              />
            ))}
          </div>
        </div>

        <div className="toggle-group">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={cardData.disponible}
              onChange={(e) => onFieldChange('disponible', e.target.checked)}
            />
            <span>Disponible</span>
          </label>

          <label className="toggle-label">
            <input
              type="checkbox"
              checked={oscuro}
              onChange={(e) => onToggleOscuro(e.target.checked)}
            />
            <span>Modo oscuro</span>
          </label>
        </div>
      </div>
    </aside>
  );
}

export default CardCustomizer;
