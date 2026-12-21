import { Form, useNavigate, useSearchParams } from 'react-router';

export default function SearchForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('name') || '';

  const handleResetSearch = () => {
    navigate('/characters');
  };

  return (
    <Form action="/characters" className="form">
      <input
        key={searchQuery}
        type="text"
        className="input"
        name="name"
        placeholder="Search..."
        defaultValue={searchQuery}
      />
      <button className="btn" type="submit">
        Search
      </button>

      {searchQuery && (
        <button className="btn" type="button" onClick={handleResetSearch}>
          Reset
        </button>
      )}
    </Form>
  );
}
