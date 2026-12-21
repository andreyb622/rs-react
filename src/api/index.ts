import type { Character, CharacterLocation, CharactersResponse } from '../types';

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isCharacterLocation(value: unknown): value is CharacterLocation {
  return isObject(value) && typeof value.name === 'string' && typeof value.url === 'string';
}

function isCharacter(value: unknown): value is Character {
  return (
    isObject(value) &&
    typeof value.id === 'number' &&
    typeof value.name === 'string' &&
    typeof value.status === 'string' &&
    typeof value.species === 'string' &&
    typeof value.type === 'string' &&
    typeof value.gender === 'string' &&
    isCharacterLocation(value.origin) &&
    isCharacterLocation(value.location) &&
    typeof value.image === 'string' &&
    isStringArray(value.episode) &&
    typeof value.url === 'string' &&
    typeof value.created === 'string'
  );
}

function isCharactersResponse(value: unknown): value is CharactersResponse {
  if (!isObject(value) || !isObject(value.info) || !Array.isArray(value.results)) {
    return false;
  }

  const hasValidInfo =
    typeof value.info.count === 'number' &&
    typeof value.info.pages === 'number' &&
    (typeof value.info.next === 'string' || value.info.next === null) &&
    (typeof value.info.prev === 'string' || value.info.prev === null);

  return hasValidInfo && value.results.every(isCharacter);
}

async function getJson(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal: signal });

  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data: unknown = await response.json();
  return data;
}

export async function getCharacterList(
  searchParams: URLSearchParams,
  signal: AbortSignal,
): Promise<CharactersResponse> {
  const baseUrl = 'https://rickandmortyapi.com/api/character';
  const query = searchParams.toString();
  const url = `${baseUrl}?${query}`;
  const data = await getJson(url, signal);

  if (!isCharactersResponse(data)) {
    throw new Error('Incorrect response format from the server');
  }

  return data;
}

export async function getCharacterById(id: string, signal: AbortSignal): Promise<Character> {
  const baseUrl = 'https://rickandmortyapi.com/api/character';
  const url = `${baseUrl}/${id}`;
  const data = await getJson(url, signal);

  if (!isCharacter(data)) {
    throw new Error('Incorrect character data');
  }

  return data;
}
