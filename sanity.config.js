import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemas } from './src/sanity/schemas/index';

export default defineConfig({
  name:     'cravings',
  title:    'Cravings CMS',
  basePath: '/studio',

  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'placeholder',
  dataset:   import.meta.env.VITE_SANITY_DATASET   || 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // Singleton: Site Settings (no list, just one document)
            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
              ),
            S.divider(),
            S.documentTypeListItem('menuCategory').title('Menu Categories'),
            S.documentTypeListItem('menuItem').title('Menu Items'),
            S.divider(),
            S.documentTypeListItem('happening').title('Happenings & Events'),
          ]),
    }),
  ],

  schema: { types: schemas },
});
