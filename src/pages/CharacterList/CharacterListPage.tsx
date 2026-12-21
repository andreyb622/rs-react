import { Outlet, useLoaderData, useNavigation, useParams, useSearchParams } from 'react-router';
import CharacterList from '../../components/CharacterList';
import Pagination from '../../components/Pagination';
import SearchForm from '../../components/SearchForm';
import type { characterListLoader } from './CharacterListLoader';

export default function CharacterListPage() {
  const { info, results } = useLoaderData<typeof characterListLoader>();
  const [searchParams] = useSearchParams();
  const { id } = useParams();
  const navigation = useNavigation();
  const searchQuery = searchParams.get('name') || '';
  const isAsideOpen = Boolean(id);
  const isLoading = navigation.state === 'loading';

  const isLoadingDetails =
    isLoading &&
    navigation.location?.pathname !== `/characters` &&
    navigation.location?.pathname !== `/characters/${id}`;

  return (
    <section>
      <div className="page-content ">
        <h1>Rick and Morty Characters</h1>

        <SearchForm />

        {results.length === 0 ? (
          <p>Персонажи по запросу «{searchQuery}» не найдены.</p>
        ) : (
          <>
            <CharacterList characters={results} />
            <Pagination info={info} />
          </>
        )}
      </div>

      <aside className={`aside ${isAsideOpen ? 'open' : ''}`}>
        {isLoadingDetails ? <div>loading...</div> : <Outlet />}
      </aside>
    </section>
  );
}
