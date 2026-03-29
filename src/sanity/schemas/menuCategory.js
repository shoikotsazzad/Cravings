// Each tab on the menu page (Coffee, Drinks, Food, Dessert…)
export const menuCategory = {
  name: 'menuCategory',
  title: 'Menu Category',
  type: 'document',
  fields: [
    { name: 'label', title: 'Category Label', type: 'string' },
    {
      name: 'slug',
      title: 'Slug (URL key)',
      type: 'slug',
      options: { source: 'label' },
      description: 'Auto-generated from label. e.g. "coffee"',
    },
    { name: 'order', title: 'Display Order', type: 'number' },
  ],
  orderings: [
    { title: 'Display Order', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'label', subtitle: 'order' },
    prepare: ({ title, subtitle }) => ({ title, subtitle: `Order: ${subtitle}` }),
  },
};
