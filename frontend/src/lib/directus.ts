import { createDirectus, rest, authentication } from '@directus/sdk';

const directusUrl = import.meta.env.VITE_DIRECTUS_URL || 'http://localhost:8055';

const client = createDirectus(directusUrl)
  .with(authentication('json'))
  .with(rest());

export default client;
export { directusUrl };
