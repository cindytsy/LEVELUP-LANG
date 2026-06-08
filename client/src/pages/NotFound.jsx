import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="empty-state page-section">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="primary-button" to="/">Back to home</Link>
    </section>
  );
}

export default NotFound;
