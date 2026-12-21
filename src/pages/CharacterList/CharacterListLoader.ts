import { replace, type LoaderFunctionArgs } from 'react-router';
import { getCharacterList } from '../../api';

export function characterListLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = url.searchParams.get('page');

  if (!page || Number(page) < 1 || Number.isNaN(Number(page))) {
    url.searchParams.set('page', '1');
    return replace(`${url.pathname}?${url.searchParams.toString()}`);
  }

  return getCharacterList(url.searchParams, request.signal);
}
