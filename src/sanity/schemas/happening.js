// Events, specials, and promotions shown in the Happenings section
export const happening = {
  name: 'happening',
  title: 'Happenings & Events',
  type: 'document',
  fields: [
    { name: 'title',       title: 'Event Title',       type: 'string' },
    { name: 'tag',         title: 'Tag / Badge',       type: 'string',
      description: 'e.g. "Live Music", "Food & Drink", "Workshop"' },
    { name: 'date',        title: 'Date / Frequency',  type: 'string',
      description: 'e.g. "Every Friday" or "Sat & Sun"' },
    { name: 'time',        title: 'Time',              type: 'string',
      description: 'e.g. "7:00 PM – 10:00 PM"' },
    { name: 'description', title: 'Description',       type: 'text', rows: 3 },
    { name: 'order',       title: 'Display Order',     type: 'number' },
  ],
  orderings: [
    { title: 'Display Order', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'date' },
  },
};
