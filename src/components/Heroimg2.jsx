import './Heroimg2Styles.css'

const Heroimg2 = ({ heading, text, centered = false }) => (
  <div className={centered ? 'page-heading page-heading-centered' : 'page-heading'}>
    <div className="wrap">
      <h1>{heading}</h1>
      <p>{text}</p>
    </div>
  </div>
)

export default Heroimg2
