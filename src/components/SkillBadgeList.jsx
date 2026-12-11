/**
 * Renders a list of skill badges or a subtle fallback when none are provided.
 */
function SkillBadgeList({ habilidades = [], accentColor, accentSoft }) {
  if (!habilidades.length) {
    return <p className="skills-empty">Sin habilidades registradas</p>;
  }

  return (
    <ul className="skills-list" aria-label="Habilidades">
      {habilidades.map((skill, index) => (
        <li
          key={`${skill}-${index}`}
          className="skill-badge"
          style={{
            color: accentColor,
            backgroundColor: accentSoft,
          }}
        >
          {skill}
        </li>
      ))}
    </ul>
  );
}

export default SkillBadgeList;
