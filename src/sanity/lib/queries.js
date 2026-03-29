// GROQ queries — each maps to a Sanity document type

export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings"][0] {
    restaurantName, tagline, est,
    address, country, phone, email,
    facebook, instagram, hoursShort,
    rating, reviewCount,
    hoursDetail[] { days, time }
  }
`;

export const MENU_CATEGORIES_QUERY = `
  *[_type == "menuCategory"] | order(order asc) {
    label,
    "id": slug.current
  }
`;

export const MENU_ITEMS_QUERY = `
  *[_type == "menuItem" && available != false] | order(order asc) {
    "id": _id,
    name,
    "desc": description,
    price,
    sub,
    "category": category->slug.current
  }
`;

export const HAPPENINGS_QUERY = `
  *[_type == "happening"] | order(order asc) {
    "id": _id,
    title, tag, date, time,
    "desc": description
  }
`;
