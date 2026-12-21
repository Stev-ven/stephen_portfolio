import { Link } from 'react-router-dom'
import Heroimg2 from '../components/Heroimg2'

const NotFound = () => (
  <>
    <Heroimg2 heading="Page not found" text="There is nothing at this address." />
    <div className="wrap section">
      <Link to="/" className="btn">Go to the home page</Link>
    </div>
  </>
)

export default NotFound
