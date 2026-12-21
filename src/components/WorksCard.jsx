const WorksCard = ({ imgsrc, title, text, stack, view, linkText = 'View code' }) => (
  <li className="work-item">
    <img src={imgsrc} alt="" loading="lazy" />
    <div>
      <h3>{title}</h3>
      <p>{text}</p>
      {stack && <p className="work-stack">Built with {stack}.</p>}
    </div>
    <a href={view} className="text-link" aria-label={`${linkText}: ${title}`}>{linkText}</a>
  </li>
)

export default WorksCard
