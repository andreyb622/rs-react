import { useState } from 'react';
import { Form, useNavigate, useSearchParams } from 'react-router';

function SearchFormInner({ initialQuery }: { initialQuery: string }) {
  const navigate = useNavigate();
  const [value, setValue] = useState(initialQuery);

  const isEmpty = value.trim() === '';

  const handleResetSearch = () => {
    setValue('');
    navigate('/characters');
  };

  return (
    <Form action="/characters" className="form">
      <input
        type="text"
        className="input"
        name="name"
        placeholder="Search..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button className="btn" type="submit" disabled={isEmpty}>
        Search
      </button>

      {initialQuery && (
        <button className="btn" type="button" onClick={handleResetSearch}>
          Reset
        </button>
      )}
    </Form>
  );
}

export default function SearchForm() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('name') || '';

  return <SearchFormInner key={searchQuery} initialQuery={searchQuery} />;
}
