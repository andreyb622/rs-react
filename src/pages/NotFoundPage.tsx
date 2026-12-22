import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="page-wrapper">
      <div>Oops! The page could not be found or loaded.</div>
      <Link to={`/characters`} className="btn">
        Go to home
      </Link>
    </div>
  );
}
