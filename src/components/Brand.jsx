import { Link } from 'react-router-dom'

function Brand({ onClick }) {
  return (
    <Link to="/" className="brand" onClick={onClick}>
      LUMEN <span>{'//'}</span> 80
    </Link>
  )
}

export default Brand
