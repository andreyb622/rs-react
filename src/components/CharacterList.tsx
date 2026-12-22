import { Link, useParams, useSearchParams } from 'react-router';
import type { Character } from '../types';

interface CharacterListProps {
  characters: Character[];
}

export default function CharacterList({ characters }: CharacterListProps) {
  const [searchParams] = useSearchParams();
  const { id } = useParams();

  return (
    <ul className="character-list">
      {characters.map((character) => {
        const isSelected = String(character.id) === id;

        return (
          <li key={character.id}>
            <Link
              to={`/characters/${character.id}?${searchParams.toString()}`}
              style={{ fontWeight: isSelected ? 'bold' : 'normal' }}
            >
              <img src={character.image} alt={character.name} />
              <span>{character.name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
