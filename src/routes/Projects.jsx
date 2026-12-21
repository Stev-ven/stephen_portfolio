import Heroimg2 from '../components/Heroimg2'
import FeaturedProject from '../components/FeaturedProject'
import Work from '../components/Work'

const Projects = () => (
  <>
    <Heroimg2 heading="Projects" text="Systems and apps I’ve built." />
    <FeaturedProject showStack />
    <Work />
  </>
)

export default Projects
