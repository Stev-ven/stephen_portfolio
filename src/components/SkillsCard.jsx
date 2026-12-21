import './SkillsCardStyles.css'

const SkillsCard = () => (
  <section className="wrap skills" aria-label="Skills">
    <div className="skills-half">
      <h2>Frontend</h2>
      <p>React.js, Next.js, Phoenix LiveView, JavaScript, Tailwind CSS, Bootstrap, HTML and CSS</p>
    </div>
    <div className="skills-half skills-back">
      <h2>Backend</h2>
      <p>Elixir (Phoenix), Python (FastAPI), PHP (Laravel) and MySQL</p>
    </div>
  </section>
)

export default SkillsCard
