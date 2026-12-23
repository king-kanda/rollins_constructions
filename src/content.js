// Everything the company needs to edit lives in this file.

export const site = {
  name: 'Rollins Construction',
  description: 'Rollins Construction builds houses, apartments, offices, schools and roads in Kenya.',
  // TODO Rollins: the live address, e.g. 'https://www.example.co.ke'. The canonical link,
  // the share image and the sitemap need it.
  url: 'https://rollinsconstructions.vercel.app',
}

// '0718 132 793' becomes 'tel:+254718132793', so the link also works from abroad.
export const telLink = (phone) => `tel:${phone.replace(/\D/g, '').replace(/^0/, '+254')}`

export const contact = {
  // TODO Rollins: fill these in. Anything left as null is hidden from visitors,
  // The enquiry form sends on WhatsApp once whatsapp is set, and by email until then.
  phone: '0718 132 793',
  whatsapp: null, // digits only, e.g. '254712345678'. Until it is set, the form sends by email.
  email: 'rollinsconstruction7@gmail.com',
  office: null,
  nca: null, // NCA registration number and category
}

// Finished work. The "Recent projects" section appears once this has entries.
// { name, type, place, year, status, photo: '/projects/file.jpg' }
export const projects = []

export const services = [
  { id: 'design', name: 'Design and approvals', text: 'Architectural and structural drawings, bills of quantities, county approval and NCA project registration.' },
  { id: 'build', name: 'New buildings', text: 'Foundations, columns, slabs and walls for houses, apartments and commercial blocks.' },
  { id: 'roof', name: 'Roofing', text: 'New roofs, re-roofing and leak repairs, in tile, sheet or concrete.' },
  { id: 'interior', name: 'Interiors and fit-out', text: 'Kitchens, wardrobes, ceilings, tiling, partitions and painting.' },
  { id: 'mep', name: 'Plumbing and electrical', text: 'Water supply, drainage, tanks, wiring and lighting.' },
  { id: 'extend', name: 'Renovations and extensions', text: 'Extra rooms, added floors and full remodels.' },
  { id: 'external', name: 'Walls, gates and paving', text: 'Boundary walls, gates, cabro paving and landscaping.' },
  { id: 'civil', name: 'Roads and civil works', text: 'Access roads, culverts, storm drains and earthworks.' },
]

export const street = [
  { id: 'house', name: 'Houses', text: 'Bungalows, maisonettes and townhouses on your own plot.' },
  { id: 'flats', name: 'Apartments', text: 'Rental and for-sale blocks, with shops, parking and water storage.' },
  { id: 'office', name: 'Offices and shops', text: 'Commercial buildings and interior fit-outs.' },
  { id: 'school', name: 'Schools and institutions', text: 'Classrooms, halls, clinics and churches.' },
  { id: 'road', name: 'Roads and estates', text: 'Estate roads, drainage, gatehouses and boundary walls.' },
]

// Guide figures only: KES per square metre. TODO Rollins: replace with your own rates.
export const rates = {
  basic: { name: 'Basic', low: 35000, high: 48000, text: 'Plain plaster, cement or ceramic floors, standard fittings.' },
  mid: { name: 'Mid-range', low: 48000, high: 68000, text: 'Tiled floors, fitted kitchen and wardrobes, gypsum ceilings.' },
  high: { name: 'High-end', low: 68000, high: 95000, text: 'Stone cladding, large glazing, imported fittings, landscaping.' },
}

export const buildTypes = {
  home: { name: 'House', maxFloors: 3, area: [60, 600], start: 220, floors: 2 },
  flats: { name: 'Apartments', maxFloors: 5, area: [300, 3000], start: 1200, floors: 4 },
  office: { name: 'Commercial', maxFloors: 5, area: [200, 3000], start: 900, floors: 3 },
}

// Share of the construction period: [start, length]
export const stages = [
  { name: 'Site setup and foundations', span: [0, 0.2], text: 'Setting out, excavation, footings and ground slab' },
  { name: 'Frame and walls', span: [0.16, 0.36], text: 'Columns, beams, suspended slabs and walling' },
  { name: 'Roof', span: [0.48, 0.16], text: 'Trusses, covering, gutters and waterproofing' },
  { name: 'Plumbing and electrical', span: [0.42, 0.3], text: 'Pipes and conduits before plaster, fittings after' },
  { name: 'Plaster, floors and finishes', span: [0.58, 0.34], text: 'Plaster, tiling, ceilings, joinery and paint' },
  { name: 'External works and handover', span: [0.84, 0.16], text: 'Paving, drainage, snagging and final inspection' },
]

export const checks = [
  { name: 'NCA registration', text: 'Check the certificate, the category and the expiry date.' },
  { name: 'A bill of quantities', text: 'It lists and prices every material, so you can compare quotes.' },
  { name: 'Stage payments', text: 'The contract should have you pay after each stage is finished and inspected.' },
  { name: 'Site insurance', text: 'It should cover the workers, the building and the neighbouring property.' },
]
