function getInitials(nombre) {
  const parts = nombre.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Displays a monogram avatar derived from the person's name and an availability indicator.
 */
function Avatar({ nombre, disponible, gradient }) {
  const initials = getInitials(nombre);

  return (
    <div className="avatar-wrapper">
      <div className="avatar-circle" style={{ background: gradient }} aria-hidden="true">
        {initials}
      </div>
      <span
        className={`status-dot ${disponible ? 'status-dot--online' : 'status-dot--busy'}`}
        title={disponible ? 'Disponible para colaborar' : 'Actualmente ocupada'}
      />
    </div>
  );
}

export default Avatar;
