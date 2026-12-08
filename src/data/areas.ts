export type Area = { slug: string; name: string; region: string; lat: number; lng: number; note: string; km: number; mode: 'in-person' | 'remote' }

// In-person sessions happen at DeMelo Fitness, 275 Colborne Street, London.
const LONDON = { lat: 42.9849, lng: -81.2453 }
export const IN_PERSON_KM = 45 // TODO: confirm how far Sam is happy to have in-person clients travel. London, Komoka and Arva are confirmed.

function km(lat: number, lng: number) {
  const R = 6371
  const rad = (d: number) => (d * Math.PI) / 180
  const dLat = rad(lat - LONDON.lat)
  const dLng = rad(lng - LONDON.lng)
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(LONDON.lat)) * Math.cos(rad(lat)) * Math.sin(dLng / 2) ** 2
  return Math.round(R * 2 * Math.asin(Math.sqrt(a)))
}

type Raw = [slug: string, name: string, region: string, lat: number, lng: number, note: string]
const RAW: Raw[] = [
  ['london', 'London', 'Middlesex County', 42.9849, -81.2453, 'Home base. In-person training happens at DeMelo Fitness on Colborne Street, downtown.'],
  ['komoka', 'Komoka', 'Middlesex Centre', 42.9519, -81.4172, 'A growing Middlesex Centre community just west of London.'],
  ['arva', 'Arva', 'Middlesex Centre', 43.0814, -81.3306, 'A small village north of London along the Thames.'],
  ['byron', 'Byron', 'London', 42.9547, -81.3226, 'A west London neighbourhood on the edge of the Springbank hills.'],
  ['lambeth', 'Lambeth', 'London', 42.9115, -81.3123, 'A south-west London community of newer neighbourhoods.'],
  ['masonville', 'Masonville', 'London', 43.0204, -81.2894, 'A north London neighbourhood beside Western University.'],
  ['ilderton', 'Ilderton', 'Middlesex Centre', 43.0306, -81.4408, 'A Middlesex Centre village north-west of London.'],
  ['delaware', 'Delaware', 'Middlesex Centre', 42.8886, -81.4119, 'A small community south-west of London, near Komoka.'],
  ['mount-brydges', 'Mount Brydges', 'Strathroy-Caradoc', 42.8895, -81.4778, 'A Strathroy-Caradoc village west of London.'],
  ['strathroy', 'Strathroy', 'Strathroy-Caradoc', 42.9565, -81.6188, 'The largest community in Strathroy-Caradoc, west of London.'],
  ['dorchester', 'Dorchester', 'Thames Centre', 42.9886, -81.0464, 'A Thames Centre community east of London.'],
  ['thorndale', 'Thorndale', 'Thames Centre', 43.0376, -81.0219, 'A small Thames Centre village north-east of London.'],
  ['lucan', 'Lucan', 'Lucan Biddulph', 43.1801, -81.3994, 'A small town north of London.'],
  ['st-thomas', 'St. Thomas', 'Elgin County', 42.7777, -81.1822, 'The Railway City, south of London in Elgin County.'],
  ['ingersoll', 'Ingersoll', 'Oxford County', 43.0378, -80.8836, 'A town east of London in Oxford County.'],
  ['woodstock', 'Woodstock', 'Oxford County', 43.1315, -80.7467, 'The largest city in Oxford County, east of London.'],
  ['exeter', 'Exeter', 'South Huron', 43.3514, -81.4817, 'A South Huron town north of London.'],
  ['grand-bend', 'Grand Bend', 'Lambton Shores', 43.3128, -81.7517, 'A Lake Huron beach town north-west of London.'],
  ['sarnia', 'Sarnia', 'Lambton County', 42.9745, -82.4066, 'A Lake Huron port city, reached by remote coaching.'],
  ['kitchener-waterloo', 'Kitchener-Waterloo', 'Waterloo Region', 43.4516, -80.4925, 'A busy tech and university region, reached by remote coaching.'],
  ['hamilton', 'Hamilton', 'Hamilton', 43.2557, -79.8711, 'Home to one of Sam’s existing online clients.'],
  ['windsor', 'Windsor', 'Essex County', 42.3149, -83.0364, 'A border city, reached by remote coaching.'],
  ['toronto', 'Toronto', 'Greater Toronto Area', 43.6532, -79.3832, 'Canada’s largest city, reached by remote coaching.'],
]

export const AREAS: Area[] = RAW.map(([slug, name, region, lat, lng, note]) => {
  const d = km(lat, lng)
  return { slug, name, region, lat, lng, note, km: d, mode: d <= IN_PERSON_KM ? 'in-person' : 'remote' }
})
export const areaBySlug = (s: string) => AREAS.find((a) => a.slug === s)
export const nearby = (a: Area, n = 4) => AREAS.filter((x) => x.slug !== a.slug).sort((p, q) => Math.hypot(p.lat - a.lat, p.lng - a.lng) - Math.hypot(q.lat - a.lat, q.lng - a.lng)).slice(0, n)
