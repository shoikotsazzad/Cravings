import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'placeholder',
  dataset:   import.meta.env.VITE_SANITY_DATASET   || 'production',
  apiVersion: '2024-01-01',
  useCdn: true, // fast reads; set false if you need real-time updates
});
