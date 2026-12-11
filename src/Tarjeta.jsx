import { useState } from 'react';
import Avatar from './components/Avatar';
import SkillBadgeList from './components/SkillBadgeList';
import ContactActions from './components/ContactActions';
import { CARD_THEMES } from './data/presets';

/**
 * Interactive presentation card displaying static or prop-driven profile information,
 * composed of reusable functional subcomponents and a front/back flip view.
 */
function Tarjeta({
  nombre = 'Ana Pérez',
  profesion = 'Desarrolladora Web',
  mensaje = '¡Bienvenido a mi tarjeta de presentación!',
  ubicacion = 'Ciudad de México, MX',
  correo = 'ana.perez@ejemplo.dev',
  github = 'github.com/anaperez-dev',
  habilidades = ['React', 'JavaScript', 'CSS'],
  disponible = true,
  tema = 'indigo',
  oscuro = false,
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const themeTokens = CARD_THEMES[tema] || CARD_THEMES.indigo;

  return (
    <article
      className={`tarjeta ${oscuro ? 'tarjeta--dark' : 'tarjeta--light'}`}
      aria-label={`Tarjeta de presentación de ${nombre}`}
    >
      <div className="tarjeta-banner" style={{ background: themeTokens.gradient }}>
        <span className="tarjeta-badge">
          {disponible ? 'Disponible' : 'Ocupada'}
        </span>
      </div>

      <div className="tarjeta-body">
        <Avatar
          nombre={nombre}
          disponible={disponible}
          gradient={themeTokens.gradient}
        />

        {!isFlipped ? (
          <div className="tarjeta-panel">
            <h2 className="tarjeta-nombre">{nombre || 'Sin nombre'}</h2>
            <h4 className="tarjeta-profesion" style={{ color: themeTokens.accent }}>
              {profesion || 'Profesión por definir'}
            </h4>
            {ubicacion && <p className="tarjeta-ubicacion">{ubicacion}</p>}
            <p className="tarjeta-mensaje">{mensaje}</p>

            <SkillBadgeList
              habilidades={habilidades}
              accentColor={themeTokens.accent}
              accentSoft={themeTokens.accentSoft}
            />
          </div>
        ) : (
          <div className="tarjeta-panel tarjeta-panel--back">
            <h3 className="tarjeta-back-title">Información de Contacto</h3>
            <dl className="contact-details">
              <div className="contact-row">
                <dt>Nombre</dt>
                <dd>{nombre || 'Sin nombre'}</dd>
              </div>
              <div className="contact-row">
                <dt>Correo</dt>
                <dd>{correo || 'No especificado'}</dd>
              </div>
              <div className="contact-row">
                <dt>GitHub</dt>
                <dd>{github || 'No especificado'}</dd>
              </div>
              <div className="contact-row">
                <dt>Ubicación</dt>
                <dd>{ubicacion || 'Remoto'}</dd>
              </div>
            </dl>
          </div>
        )}

        <ContactActions
          correo={correo}
          isFlipped={isFlipped}
          onToggleFlip={() => setIsFlipped((prev) => !prev)}
          accentColor={themeTokens.accent}
        />
      </div>
    </article>
  );
}

export default Tarjeta;
