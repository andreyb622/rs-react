import { Link, useLoaderData, useSearchParams } from 'react-router';
import type { characterDetailsLoader } from './CharacterDetailsLoader';

export default function CharacterDetailsPanel() {
  const character = useLoaderData<typeof characterDetailsLoader>();
  const [searchParams] = useSearchParams();

  return (
    <div>
      <div className="details-header">
        <h2>{character.name}</h2>
        <Link to={`/characters?${searchParams.toString()}`}>✕</Link>
      </div>
      <img src={character.image} alt={character.name} />

      <ul className="details-list">
        <li>Status: {character.status}</li>
        <li>Species: {character.species}</li>
        {character.type && <li>Subview: {character.type}</li>}
        <li>Gender: {character.gender}</li>
        <li>Origin: {character.origin.name}</li>
        <li>Location: {character.location.name}</li>
        <li>Episode length: {character.episode.length}</li>
      </ul>
    </div>
  );
}
