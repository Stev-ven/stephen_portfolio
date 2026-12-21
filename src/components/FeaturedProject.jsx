import './FeaturedProjectStyles.css'
import WorkCardData from './WorkCardData'

const project = WorkCardData.find((item) => item.featured)

const FeaturedProject = ({ showStack = false }) => (
  <section className="featured">
    <div className="wrap featured-image">
      <img src={project.imgsrc} alt={project.alt} width="1600" height="707" />
    </div>
    <div className="wrap featured-details">
      <h2>{project.title}</h2>
      <div>
        <p>{project.text}</p>
        {showStack && project.stack && <p className="featured-stack">Built with {project.stack}.</p>}
        <a href={project.view} className="text-link">{project.linkText}</a>
      </div>
    </div>
  </section>
)

export default FeaturedProject
