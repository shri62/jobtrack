// shown for any url that does not exist
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="center">
    <h1>Page not found</h1>
    <Link to="/">Go to dashboard</Link>
  </div>
);

export default NotFound;
