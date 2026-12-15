import { getCollection } from 'astro:content';

export type Lang = 'pt' | 'en';
export const langs: Lang[] = ['pt', 'en'];
export const MAX_PROJECTS = 5;

type T = { pt: string; en?: string | undefined };

/** Texto no idioma pedido; sem tradução cai para PT e marca o idioma real. */
export function loc(field: T, lang: Lang) {
  const text = field[lang] ?? field.pt;
  return { text, lang: field[lang] ? lang : ('pt' as Lang) };
}

export async function getProjects() {
  const all = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  if (all.length > MAX_PROJECTS)
    throw new Error(`Limite de ${MAX_PROJECTS} projetos excedido: encontrados ${all.length}.`);
  return all;
}

/** Projetos com página própria (o card de infra não tem). */
export const withPage = <P extends { data: { kind: string } }>(ps: P[]) =>
  ps.filter((p) => p.data.kind !== 'infra');

export async function getCourses() {
  return (await getCollection('courses')).sort(
    (a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.year - a.data.year,
  );
}

export async function getBooks() {
  return (await getCollection('books')).sort((a, b) => a.data.order - b.data.order);
}
