export const rooms = ['Living Room', 'Bedroom', 'Dining', 'Office', 'Decor'] as const;
export type Room = (typeof rooms)[number];
export const types = ['Chairs', 'Tables', 'Sofas', 'Storage', 'Beds', 'Lighting', 'Vases'] as const;
export type Kind = (typeof types)[number];
type ProductData = {
  id: string;
  name: string;
  price: number;

  rooms: Room[];
  kind: Kind;
  finish: string;
  material: string;
  size: string;
  description: string;
  fresh?: boolean;
};
const living = 'Living Room',
  bedroom = 'Bedroom',
  dining = 'Dining',
  office = 'Office',
  decor = 'Decor';
const products = [
  {
    id: 'wren',
    name: 'Wren Accent Chair',
    price: 329,
    rooms: [living, bedroom, office],
    kind: 'Chairs',
    finish: 'Olive green',
    material: 'Woven fabric, walnut',
    size: '32 × 31 × 30 in',
    description:
      'A curved back wraps around a deep, cushioned seat. The textured olive weave and tapered walnut legs make Wren a natural fit beside a reading lamp.',
  },
  {
    id: 'nova',
    name: 'Nova Coffee Table',
    price: 189,
    rooms: [living],
    kind: 'Tables',
    finish: 'Honey oak',
    material: 'Solid oak',
    size: '36 × 36 × 16 in',
    description:
      'A round oak top meets three chunky legs. The softened rim is comfortable to lean against, with room for coffee, books and a vase of fresh branches.',
  },
  {
    id: 'harper',
    name: 'Harper Sofa',
    price: 899,
    rooms: [living],
    kind: 'Sofas',
    finish: 'Oatmeal',
    material: 'Linen blend, solid oak',
    size: '80 × 35 × 32 in',
    description:
      'Two generous seat cushions, wide arms and a gently sloped back leave plenty of space to curl up. The linen blend has a soft, lightly flecked finish.',
    fresh: true,
  },
  {
    id: 'luna',
    name: 'Luna Lounge Chair',
    price: 299,
    rooms: [living, bedroom],
    kind: 'Chairs',
    finish: 'Ivory',
    material: 'Bouclé, oak',
    size: '31 × 32 × 30 in',
    description:
      'An enveloping barrel back and a generous seat cushion, upholstered in soft, looped bouclé. A little lift from four oak feet keeps the silhouette light.',
  },
  {
    id: 'aria',
    name: 'Aria TV Unit',
    price: 499,
    rooms: [living, office],
    kind: 'Storage',
    finish: 'Walnut',
    material: 'Walnut veneer, steel',
    size: '68 × 16 × 22 in',
    description:
      'Fine vertical fluting conceals roomy shelves and openings for cables. Slim steel legs leave the floor beneath easy to reach.',
  },
  {
    id: 'riva',
    name: 'Riva Coffee Table',
    price: 219,
    rooms: [living],
    kind: 'Tables',
    finish: 'Sand',
    material: 'Natural travertine',
    size: '34 × 34 × 15 in',
    description:
      'A pedestal base supports a smooth round top with a softly rounded edge. Mineral markings and tiny natural pits make each stone pattern unique.',
  },
  {
    id: 'siena',
    name: 'Siena Swivel Chair',
    price: 369,
    rooms: [living, bedroom, office],
    kind: 'Chairs',
    finish: 'Terracotta',
    material: 'Velvet, steel',
    size: '33 × 32 × 30 in',
    description:
      'Rich rust velvet follows a continuous curve from arm to back. A hidden swivel base turns easily from the window to the conversation.',
    fresh: true,
  },
  {
    id: 'arc',
    name: 'Arc Floor Lamp',
    price: 149,
    rooms: [living, bedroom, office, decor],
    kind: 'Lighting',
    finish: 'Polished chrome',
    material: 'Steel, enamel',
    size: '38 × 14 × 70 in',
    description:
      'A sweeping chrome arm brings a pool of warm light over a sofa or favorite chair. The weighted round foot tucks neatly beside a table.',
  },
  {
    id: 'otto',
    name: 'Otto Bookcase',
    price: 429,
    rooms: [office, living],
    kind: 'Storage',
    finish: 'Walnut',
    material: 'Walnut veneer',
    size: '38 × 14 × 72 in',
    description:
      'Five open shelves frame books, plants and collected ceramics. The warm wood grain runs along simple uprights with softly rounded edges.',
  },
  {
    id: 'mira',
    name: 'Mira Queen Bed',
    price: 949,
    rooms: [bedroom],
    kind: 'Beds',
    finish: 'Natural linen',
    material: 'Linen, solid oak',
    size: '65 × 86 × 44 in',
    description:
      'A cushioned headboard makes slow mornings more comfortable. The low solid oak frame includes a slatted base for a standard queen mattress.',
    fresh: true,
  },
  {
    id: 'nora',
    name: 'Nora Nightstand',
    price: 179,
    rooms: [bedroom],
    kind: 'Storage',
    finish: 'Honey oak',
    material: 'Oak veneer',
    size: '21 × 17 × 23 in',
    description:
      'Two drawers with recessed pulls keep bedside essentials within easy reach. Rounded oak corners soften the outline beside the bed.',
  },
  {
    id: 'ellis',
    name: 'Ellis Writing Desk',
    price: 389,
    rooms: [office, bedroom],
    kind: 'Tables',
    finish: 'Walnut',
    material: 'Walnut veneer, beech',
    size: '50 × 24 × 30 in',
    description:
      'A pared-back writing desk with a shallow drawer for stationery and chargers. Slender angled legs allow plenty of space for your chair.',
  },
  {
    id: 'arlo',
    name: 'Arlo Dining Table',
    price: 649,
    rooms: [dining],
    kind: 'Tables',
    finish: 'Honey oak',
    material: 'Solid oak, oak veneer',
    size: '48 × 48 × 30 in',
    description:
      'A fluted pedestal leaves space for four chairs around the circular oak top. The grain is sealed with a soft matte finish.',
    fresh: true,
  },
  {
    id: 'cove',
    name: 'Cove Dining Chair',
    price: 169,
    rooms: [dining, office],
    kind: 'Chairs',
    finish: 'Natural oak',
    material: 'Solid oak, paper cord',
    size: '22 × 21 × 30 in',
    description:
      'An open wishbone back and a handwoven cord seat keep this dining chair light. The curved top rail doubles as a pair of armrests.',
  },
  {
    id: 'ember',
    name: 'Ember Table Lamp',
    price: 89,
    rooms: [decor, bedroom, living, office],
    kind: 'Lighting',
    finish: 'Burnt clay',
    material: 'Ceramic, pleated linen',
    size: '14 × 14 × 19 in',
    description:
      'A tactile terracotta base anchors a pleated linen shade. Set it on a bedside table for a soft, diffused evening glow.',
    fresh: true,
  },
  {
    id: 'vale',
    name: 'Vale Desk Chair',
    price: 269,
    rooms: [office],
    kind: 'Chairs',
    finish: 'Olive green',
    material: 'Woven fabric, chrome',
    size: '26 × 26 × 34 in',
    description:
      'A softly upholstered seat with an adjustable height and a five-wheel swivel base. The curved back offers support during long afternoons at the desk.',
  },
  {
    id: 'reed',
    name: 'Reed Sideboard',
    price: 569,
    rooms: [dining, living],
    kind: 'Storage',
    finish: 'Natural oak',
    material: 'Oak veneer, woven cane',
    size: '60 × 18 × 30 in',
    description:
      'Three cane-front doors open onto deep shelves for plates, serving dishes and linens. A broad top gives you room to set up for dinner.',
  },
  {
    id: 'faye',
    name: 'Faye Ceramic Vase',
    price: 59,
    rooms: [decor, living, bedroom, dining],
    kind: 'Vases',
    finish: 'Warm ivory',
    material: 'Glazed stoneware',
    size: '9 × 8 × 13 in',
    description:
      'An off-center neck holds a single branch at an easy angle. Small speckles in the satin glaze give the sculpted stoneware a warm finish.',
    fresh: true,
  },
] as const satisfies ProductData[];
export type Id = (typeof products)[number]['id'];
export type Product = ProductData & { id: Id };
export const catalog: Product[] = products.map((p) => ({ ...p, rooms: [...p.rooms] }));
export const byId = Object.fromEntries(catalog.map((p) => [p.id, p])) as Record<Id, Product>;
export const collections: Record<string, Id[]> = {
  'Our Picks': ['wren', 'nova', 'harper', 'luna', 'aria', 'riva', 'cove', 'mira', 'ellis', 'ember'],
  'New Arrivals': catalog.filter((p) => p.fresh).map((p) => p.id),
  'Living Room': [
    'harper',
    'luna',
    'aria',
    'riva',
    'wren',
    'nova',
    'siena',
    'arc',
    'otto',
    'ember',
    'reed',
    'faye',
  ],
  Bedroom: ['mira', 'nora', 'ember', 'luna', 'wren', 'ellis', 'arc', 'siena', 'faye'],
  Office: ['ellis', 'vale', 'otto', 'arc', 'siena', 'ember', 'aria', 'cove', 'wren'],
};
export const sorts = [
  'Featured',
  'Newest',
  'Name A–Z',
  'Price low to high',
  'Price high to low',
] as const;
export const prices = ['Any price', 'Under $200', '$200 – $399', '$400 – $699', '$700 and up'] as const;
export type Filters = {
  kind?: Kind;
  room?: Room;
  price: (typeof prices)[number];
  oak: boolean;
  fresh: boolean;
  sort: (typeof sorts)[number];
};
export const defaults: Filters = { price: prices[0], oak: false, fresh: false, sort: sorts[0] };
export function collection(title: string): Product[] {
  if (Object.hasOwn(collections, title)) return collections[title].map((id) => byId[id]);
  if (rooms.some((r) => r === title)) return catalog.filter((p) => p.rooms.some((r) => r === title));
  if (types.some((t) => t === title)) return catalog.filter((p) => p.kind === title);
  return catalog;
}
export function results(list: Product[], filters: Filters, query = '') {
  const { sort, price, kind, room, oak, fresh } = filters;
  const bounds = [
    [0, Infinity],
    [0, 200],
    [200, 400],
    [400, 700],
    [700, Infinity],
  ][prices.indexOf(price)];
  const words = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .map((w) => w.replace(/s$/, ''));
  return list
    .filter((p) => {
      const haystack = [
        p.name,
        p.material,
        p.finish,
        p.kind,
        ...p.rooms,
        p.kind === 'Sofas' ? 'couch' : '',
        p.kind === 'Storage' ? 'cabinet' : '',
      ]
        .join(' ')
        .toLowerCase();
      return (
        (!kind || kind === p.kind) &&
        (!room || p.rooms.includes(room)) &&
        (!oak || p.material.toLowerCase().includes('oak')) &&
        (!fresh || p.fresh) &&
        p.price >= bounds[0] &&
        p.price < bounds[1] &&
        words.every((w) => haystack.includes(w))
      );
    })
    .sort((a, b) => {
      switch (sort) {
        case 'Newest':
          return Number(!!b.fresh) - Number(!!a.fresh);
        case 'Name A–Z':
          return a.name.localeCompare(b.name);
        case 'Price low to high':
          return a.price - b.price;
        case 'Price high to low':
          return b.price - a.price;
        default:
          return 0;
      }
    });
}
