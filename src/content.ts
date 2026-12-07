// ALL editable business content lives here. Items marked TODO need real information.
export const img = (n: string) => `${import.meta.env.BASE_URL}img/${n}.webp`
export const company = {
  name: 'Nova Surfaces (Pvt) Ltd', brand: 'Stonext Solid Surfaces',
  phone: '+94 76 866 8114', phoneHref: 'tel:+94768668114',
  whatsapp: '94768668114', // TODO: confirm this is the WhatsApp number
  email: 'info@your-domain.lk', // TODO: replace with real business email
  emailIsPlaceholder: true,
  address: 'No 37/1/1, Padukka 10500, Sri Lanka',
  mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.456163205443!2d80.11703596685715!3d6.835783595723273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3ad69e14b7aa7%3A0x4159afe0383b770a!2sNOVA%20Surfaces%20Pvt%20Ltd!5e0!3m2!1sen!2slk!4v1755923197629!5m2!1sen!2slk',
  years: '15+', markets: 'Sri Lanka & the Middle East',
  facebook: 'https://www.facebook.com/novasurfaces.lk', viber: 'viber://chat?number=%2B94768668114',
}
export const nav = [
  { to: '/products', label: 'Products' }, { to: '/applications', label: 'Applications' },
  { to: '/projects', label: 'Projects' }, { to: '/about', label: 'About' }, { to: '/contact', label: 'Contact' },
]
// Source: novasurfaces.lk (live site). Stated facts only.
export const features = [
  ['Hygienic', 'Non-porous, so there is nowhere for fungus or bacteria to grow.'],
  ['Seamless', 'Joints are bonded and machined flat; sinks and basins can be fixed to the top with no gaps.'],
  ['Flame-retardant', 'Based on alumina trihydrate (ATH), which releases water when heated and does not give off toxic smoke.'],
  ['Repairable', 'If damaged, the surface can be repaired to look as it did before, without replacing the material.'],
  ['Custom colours & forms', 'Made in sheets, or cast into bath tubs, sinks and basins, in custom colours, textures and designs.'],
  ['Warranty up to 10 years', 'Offered with professional installation. TODO: confirm exact warranty terms.'],
]
export const stats = [['15+', 'years in Sri Lanka & the Middle East'], ['50+', 'experienced carpenters'], ['CNC', 'cutting for accuracy'], ['10 yrs', 'warranty available (up to)']]
export const specs = [['Sheet length', '360 cm'], ['Sheet width', '75 cm'], ['Thicknesses', '12 mm, 10 mm, 8 mm']] // TODO: confirm these sheet dimensions
export const productRange = ['Kitchen worktops', 'Vanity countertops', 'Wall cladding', 'Table tops', 'Lift floors', 'Bath tubs', 'Reception counters', 'Decorative furniture', 'Sinks & wash basins', 'Display stands & kiosks']
export const sectors = [
  ['Kitchens & bathrooms', 'Worktops with integrated sinks, vanities, bath tubs, shower trays.'],
  ['Hospitality & catering', 'Bars, tables, food counters, reception desks, office interiors.'],
  ['Shop fitting', 'Product displays, counters, decorative wall cladding.'],
  ['Airports', 'Check-in counters, reception desks, kiosks, gondolas, shop decoration.'],
  ['Public buildings', 'Museum displays, facades, meeting tables, washroom vanities.'],
  ['Hospitals', 'Laboratory counters, decontamination sinks, operating-theatre walls.'],
]
export const capabilities = [
  ['Research & development', 'An in-house R&D team works on material quality, strength and flexibility, and can reproduce a requested colour or texture.'],
  ['Production team', 'More than 50 experienced carpenters and 5 supervisors, so urgent work can be handled quickly.'],
  ['Quality', 'Raw material imported from the USA, Hungary and Germany; Italian machinery; CNC machines for accurate cutting.'],
  ['Technology', 'Acrylic solid surface made mainly from ATH and modified acrylic resin.'],
]
export const applications = [
  { slug: 'kitchens', title: 'Kitchens', image: 'app-kitchen', text: 'Durable, hygienic worktops with discreet joints.' },
  { slug: 'bathrooms', title: 'Bathrooms', image: 'app-bathroom', text: 'Seamless, stain-resistant vanities and surrounds.' },
  { slug: 'hospitality', title: 'Hospitality', image: 'app-hospitality', text: 'Bars, reception desks and counters for hotels and restaurants.' },
  { slug: 'healthcare', title: 'Healthcare', image: 'app-healthcare', text: 'Hygienic surfaces for hospitals and clinics.' },
  { slug: 'retail', title: 'Retail displays', image: 'app-retail', text: 'Custom counters and display units built to last.' },
]
// Colour names/codes are PLACEHOLDERS. TODO: replace with real Stonext colour names and codes.
export const materials = [
  ['tex5', 'Veined white'], ['tex2', 'Pure white'], ['tex14', 'Soft stone'], ['tex15', 'Speckled grey'],
  ['tex18', 'Concrete grey'], ['tex25', 'Sand speckle'], ['tex27', 'Warm beige'], ['tex11', 'Travertine'],
  ['tex22', 'Natural tone'], ['tex16', 'Pastel mint'], ['tex28', 'Mint & coral'], ['tex10', 'White black-vein'],
].map(([image, name], i) => ({ image, name: `${name} (placeholder)`, code: `SN-${String(i + 1).padStart(2, '0')}` }))
// Project captions describe only what is visible. TODO: add real names, clients, locations, years.
export const projects = [
  [1, 'Kitchen installation', 'Kitchen'], [4, 'Curved service counter', 'Hospitality'], [5, 'Gondolas, Flemingo Duty Free, Bandaranaike International Airport', 'Retail'],
  [6, 'Dining hall counters', 'Hospitality'], [7, 'Kitchen worktop', 'Kitchen'], [8, 'Illuminated bar counter', 'Hospitality'],
  [9, 'Long reception counter', 'Commercial'], [10, 'Washroom basins', 'Bathroom'], [11, 'Vanity top', 'Bathroom'],
  [12, 'Boardroom table', 'Furniture'], [13, 'Sculpted basin', 'Bathroom'], [14, 'Conference table', 'Furniture'], [15, 'Table with inlay', 'Furniture'],
].map(([n, title, category]) => ({ id: n as number, image: `project${n}`, title: title as string, category: category as string }))
// TODO: confirm each client agrees to be listed, then add logos as public/img/clients/<name>.webp and set `logo`.
// Names come from the old site's project posts and client-logo file names.
export const clients: { name: string; logo?: string }[] = [
  { name: 'Flemingo Duty Free' }, { name: 'Ovel View Residencies' }, { name: 'Ninewells' }, { name: 'Civimech' }, { name: 'Koala' }, { name: 'Foresight' },
]
