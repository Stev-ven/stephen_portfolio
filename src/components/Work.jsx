import './WorksCardStyles.css'
import WorksCard from './WorksCard'
import WorkCardData from './WorkCardData'

const projects = WorkCardData.filter((item) => !item.featured)

const Work = () => (
  <section className="wrap work">
    <h2>More projects</h2>
    <ul className="work-list">
      {projects.map((project) => (
        <WorksCard key={project.view} {...project} />
      ))}
    </ul>
  </section>
)

export default Work
