import type { LoaderFunctionArgs } from 'react-router';
import { getCharacterById } from '../../api';

export function characterDetailsLoader({ params, request }: LoaderFunctionArgs) {
  if (!params.id) {
    throw new Response('ID not found', { status: 400 });
  }

  return getCharacterById(params.id, request.signal);
}
