export const site = {
  name: "ATELIER NOIR",
  tagline: "Spaces That Tell Your Story.",
  domain: "https://ateliernoir.com",
  description:
    "International interior design and architecture studio in Milan and London crafting timeless private residences, cultural spaces, and boutique hospitality destinations.",
  phone: "+39 02 8942 7104",
  email: "studio@ateliernoir.com",
  address: {
    street: "Via Solferino 18, Brera",
    city: "Milano",
    region: "MI",
    postalCode: "20121",
    country: "IT",
  },
  londonAddress: {
    street: "24 Mount Street, Mayfair",
    city: "London",
    postalCode: "W1K 2TH",
    country: "UK",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Services", href: "/services/" },
    { label: "Projects", href: "/projects/" },
    { label: "Journal", href: "/journal/" },
    { label: "Contact", href: "/contact/" },
  ],
  disciplines: [
    { label: "Residential Interiors", href: "/service-details/" },
    { label: "Commercial Interiors", href: "/service-details/" },
    { label: "Architectural Design", href: "/service-details/" },
    { label: "Bespoke Styling", href: "/service-details/" },
  ],
} as const;
