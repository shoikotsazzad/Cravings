// Individual dishes / drinks on the menu
export const menuItem = {
  name: 'menuItem',
  title: 'Menu Item',
  type: 'document',
  fields: [
    { name: 'name',        title: 'Item Name',       type: 'string' },
    { name: 'description', title: 'Description',     type: 'text', rows: 2 },
    {
      name: 'price',
      title: 'Price',
      type: 'string',
      description: 'e.g. "৳150" or "৳450 / ৳550 / ৳650" for multi-size items',
    },
    {
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'menuCategory' }],
    },
    {
      name: 'sub',
      title: 'Sub-Section',
      type: 'string',
      description: 'e.g. "Hot Coffee", "Cold Coffee", "Pasta (Oven Baked)"',
    },
    {
      name: 'available',
      title: 'Available / Visible',
      type: 'boolean',
      initialValue: true,
      description: 'Uncheck to hide this item without deleting it',
    },
    { name: 'order', title: 'Display Order', type: 'number' },
  ],
  orderings: [
    { title: 'Display Order', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'name', subtitle: 'price', media: 'image' },
  },
};
