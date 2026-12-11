import { useState } from 'react';

/**
 * Interactive action bar with endorsement counter, email copy button, and card flip toggle.
 */
function ContactActions({ correo, isFlipped, onToggleFlip, accentColor }) {
  const [likes, setLikes] = useState(0);
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    if (!correo) return;
    try {
      await navigator.clipboard.writeText(correo);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="card-actions">
      <button
        type="button"
        className="action-btn action-btn--secondary"
        onClick={() => setLikes((prev) => prev + 1)}
      >
        <span aria-hidden="true">★</span> Recomendar ({likes})
      </button>

      {correo && (
        <button
          type="button"
          className="action-btn action-btn--secondary"
          onClick={handleCopyEmail}
        >
          {copied ? '¡Correo copiado!' : 'Copiar correo'}
        </button>
      )}

      <button
        type="button"
        className="action-btn action-btn--primary"
        style={{ backgroundColor: accentColor }}
        onClick={onToggleFlip}
      >
        {isFlipped ? 'Ver frente' : 'Ver contacto'}
      </button>
    </div>
  );
}

export default ContactActions;
