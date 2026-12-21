import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="page-wrapper">
      <div>Opp something go wrong...</div>
      <Link to={`/characters`} className="btn">
        Go to home
      </Link>
    </div>
  );
}
