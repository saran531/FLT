import { Link } from 'react-router-dom'
import PagePlaceholder from '../components/layout/PagePlaceholder'

function NotFound() {
  return (
    <PagePlaceholder title="404 Not Found" section="Error Page">
      <Link to="/" className="btn-primary-orange">
        Back to Home
      </Link>
    </PagePlaceholder>
  )
}

export default NotFound

