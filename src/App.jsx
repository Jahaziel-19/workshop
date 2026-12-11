import { useState } from 'react';
import Tarjeta from './Tarjeta';
import CardCustomizer from './components/CardCustomizer';
import { PROFILE_PRESETS } from './data/presets';
import './App.css';

function toFormState(preset) {
  return {
    nombre: preset.nombre,
    profesion: preset.profesion,
    mensaje: preset.mensaje,
    ubicacion: preset.ubicacion,
    correo: preset.correo,
    github: preset.github,
    habilidadesTexto: preset.habilidades.join(', '),
    disponible: preset.disponible,
    tema: preset.tema,
  };
}

function parseSkills(text) {
  return text
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function App() {
  const [cardData, setCardData] = useState(() => toFormState(PROFILE_PRESETS[0]));
  const [oscuro, setOscuro] = useState(false);

  function handleFieldChange(field, value) {
    setCardData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSelectPreset(preset) {
    setCardData(toFormState(preset));
  }

  function handleReset() {
    setCardData(toFormState(PROFILE_PRESETS[0]));
    setOscuro(false);
  }

  const habilidades = parseSkills(cardData.habilidadesTexto);

  return (
    <main className="app-shell">
      <header className="app-header">
        <span className="eyebrow">Workshop · Intro a React & JSX</span>
        <h1>Tarjeta de Presentación</h1>
        <p className="app-subtitle">
          Componentes funcionales reutilizables, props dinámicas y experimentación en vivo.
        </p>
      </header>

      <section className="playground" aria-label="Área interactiva">
        <div className="preview-stage">
          <Tarjeta
            nombre={cardData.nombre}
            profesion={cardData.profesion}
            mensaje={cardData.mensaje}
            ubicacion={cardData.ubicacion}
            correo={cardData.correo}
            github={cardData.github}
            habilidades={habilidades}
            disponible={cardData.disponible}
            tema={cardData.tema}
            oscuro={oscuro}
          />
        </div>

        <CardCustomizer
          cardData={cardData}
          onFieldChange={handleFieldChange}
          onSelectPreset={handleSelectPreset}
          oscuro={oscuro}
          onToggleOscuro={setOscuro}
          onReset={handleReset}
        />
      </section>

      <section className="gallery-section" aria-label="Ejemplos de reutilización">
        <div className="gallery-header">
          <h2>Componentes reutilizables en acción</h2>
          <p>
            Mismo componente <code>&lt;Tarjeta /&gt;</code> renderizado con distintas props y en modo
            estático por defecto.
          </p>
        </div>

        <div className="gallery-grid">
          <Tarjeta />
          {PROFILE_PRESETS.slice(1).map((preset) => (
            <Tarjeta
              key={preset.id}
              nombre={preset.nombre}
              profesion={preset.profesion}
              mensaje={preset.mensaje}
              ubicacion={preset.ubicacion}
              correo={preset.correo}
              github={preset.github}
              habilidades={preset.habilidades}
              disponible={preset.disponible}
              tema={preset.tema}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
