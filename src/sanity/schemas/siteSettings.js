// Singleton document — one global record for restaurant info
export const siteSettings = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  // Only allow update/publish (no create/delete — it's a singleton)
  __experimental_actions: ['update', 'publish'],
  fields: [
    { name: 'restaurantName', title: 'Restaurant Name',  type: 'string' },
    { name: 'tagline',        title: 'Tagline',           type: 'string' },
    { name: 'est',            title: 'Established Year',  type: 'string' },
    { name: 'address',        title: 'Address',           type: 'string' },
    { name: 'country',        title: 'Country',           type: 'string' },
    { name: 'phone',          title: 'Phone Number',      type: 'string' },
    { name: 'email',          title: 'Email Address',     type: 'string' },
    { name: 'facebook',       title: 'Facebook URL',      type: 'url'    },
    { name: 'instagram',      title: 'Instagram URL',     type: 'url'    },
    { name: 'hoursShort',     title: 'Short Hours Label', type: 'string',
      description: 'e.g. "Open until 10:45 PM"' },
    { name: 'rating',         title: 'Google Rating',     type: 'number' },
    { name: 'reviewCount',    title: 'Review Count',      type: 'number' },
    {
      name: 'hoursDetail',
      title: 'Opening Hours',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'days', title: 'Days',      type: 'string' },
          { name: 'time', title: 'Open–Close', type: 'string' },
        ],
      }],
    },
  ],
};
