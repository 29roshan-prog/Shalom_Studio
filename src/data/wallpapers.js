/**
 * WALLPAPERS & WALL MURALS — photos for /wallpapers and its seven pages.
 * Every photo is listed once and appears once on the website: `cover` is shown
 * on the main Wallpapers page, `photos` on the page for that room type.
 *
 * To remove a photo, delete its line. To add one, put <name>-800.webp and
 * <name>-1600.webp in /public/images and add a line with its width and height
 * (if it is 800px wide or less, also add the name to SMALL_ONLY in src/lib/img.js).
 */
export const photoNote = 'Photos are shown as design inspiration.'

export const wallpapers = [
  {
    slug: 'bedrooms',
    title: 'Bedrooms',
    text: 'Murals and textured wallpapers that turn the wall behind the bed into the calm centre of the room.',
    cover: { name: 'wp-bedroom-blue-botanical', caption: 'Blue botanical panel framed behind the bed', w: 1600, h: 1066 },
    photos: [
      { name: 'wp-bedroom-ginkgo', caption: 'Oversized ginkgo leaves in charcoal and gold', w: 1500, h: 998 },
      { name: 'wp-bedroom-landscape-headboard', caption: 'Painted landscape headboard panel', w: 800, h: 1200 },
      { name: 'wp-bedroom-blue-line', caption: 'Hand-drawn blue branches on white', w: 900, h: 1350 },
      { name: 'wp-bedroom-red-arch', caption: 'Lit arch with a gold tree on deep red', w: 1280, h: 1600 },
      { name: 'wp-bedroom-dark-garden', caption: 'Dark garden mural with birds and branches', w: 1142, h: 1600 },
      { name: 'wp-bedroom-pale-trees', caption: 'Pale silhouettes of trees and birds', w: 735, h: 1101 },
    ],
  },
  {
    slug: 'living-dining',
    title: 'Living & Dining',
    text: 'Feature walls, sliding panels and small accents for the rooms where everyone gathers.',
    cover: { name: 'wp-living-jungle-lounge', caption: 'Sepia jungle mural in a lounge', w: 1600, h: 1066 },
    photos: [
      { name: 'wp-dining-birds', caption: 'Birds and foliage in grey and blush', w: 1600, h: 1065 },
      { name: 'wp-dining-slatted-screen', caption: 'Ink-style trees behind a slatted timber screen', w: 1200, h: 1600 },
      { name: 'wp-dining-jungle-wall', caption: 'Jungle mural along a dining wall', w: 1125, h: 1500 },
      { name: 'wp-living-classical-ruins', caption: 'Etched classical ruins beside open shelving', w: 710, h: 948 },
      { name: 'wp-living-window-seat', caption: 'Swallows and branches around a window seat', w: 736, h: 1104 },
      { name: 'wp-living-sliding-panels', caption: 'Tree mural on sliding shelf panels', w: 750, h: 937 },
      { name: 'wp-dining-abstract', caption: 'Weathered abstract wall with line-drawn flowers', w: 1600, h: 1066 },
      { name: 'wp-living-chest-of-drawers', caption: 'Wallpapered drawer fronts on a small chest', w: 1200, h: 1600 },
    ],
  },
  {
    slug: 'bathrooms',
    title: 'Bathrooms',
    text: 'Bold prints for powder rooms, vanities and bathing areas.',
    cover: { name: 'wp-bath-open-suite', caption: 'Shell and flower mural in an open bathing area', w: 1600, h: 1087 },
    photos: [
      { name: 'wp-bath-pine-vanity', caption: 'Pine tree mural between twin vanities', w: 1066, h: 1600 },
      { name: 'wp-bath-butterfly-ceiling', caption: 'Butterfly-print ceiling with gold screens', w: 1068, h: 1600 },
      { name: 'wp-bath-tropical-basin', caption: 'Tropical leaves on a distressed background', w: 1280, h: 1600 },
      { name: 'wp-bath-terracotta', caption: 'Graphic botanical mural above the bath', w: 844, h: 1125 },
      { name: 'wp-bath-leaf-shower', caption: 'Backlit leaf panel in a shower', w: 750, h: 1076 },
    ],
  },
  {
    slug: 'cafes-restaurants',
    title: 'Cafés & Restaurants',
    text: 'Large murals that give a dining space its own character.',
    cover: { name: 'wp-cafe-garden-restaurant', caption: 'Painted garden mural around arched windows', w: 1600, h: 900 },
    photos: [
      { name: 'wp-cafe-lit-arches', caption: 'Misty trees set inside three lit arches', w: 1500, h: 1000 },
      { name: 'wp-cafe-green-hills', caption: 'White line drawing of hills on green', w: 736, h: 1308 },
      { name: 'wp-cafe-palms', caption: 'Palm mural with woven pendant lights', w: 1200, h: 1200 },
      { name: 'wp-cafe-patterned-ceiling', caption: 'Illuminated patterned ceiling over a long table', w: 690, h: 1034 },
      { name: 'wp-cafe-cranes', caption: 'Cranes and geometric patterns above the booths', w: 1200, h: 901 },
      { name: 'wp-cafe-night-garden', caption: 'Night garden panel over banquette seating', w: 1020, h: 768 },
      { name: 'wp-cafe-illustrated-wall', caption: 'Playful illustrated wall in a casual bar', w: 1600, h: 1121 },
    ],
  },
  {
    slug: 'commercial-spaces',
    title: 'Lobbies, Stores & Corridors',
    text: 'Wall finishes that lead people through a space and stay in their memory.',
    cover: { name: 'wp-commercial-mountain-corridor', caption: 'Painted mountains wrapping a corridor', w: 1000, h: 1000 },
    photos: [
      { name: 'wp-commercial-floral-lounge', caption: 'Teal and floral panels framing a lounge', w: 1216, h: 1600 },
      { name: 'wp-commercial-store', caption: 'Lettered ceiling and wall art in a store', w: 1200, h: 1600 },
      { name: 'wp-commercial-curved-passage', caption: 'Curved passage with a glowing cloudscape', w: 800, h: 1067 },
      { name: 'wp-commercial-lobby-table', caption: 'Printed lampshade interior over a lobby table', w: 618, h: 792 },
    ],
  },
  {
    slug: 'staircases-exteriors',
    title: 'Staircases & Exteriors',
    text: 'Tall walls and façades with room for one large picture.',
    cover: { name: 'wp-stairs-blue-landscape', caption: 'Blue landscape mural around a curved staircase', w: 1080, h: 1322 },
    photos: [
      { name: 'wp-stairs-tree-panel', caption: 'Tall framed tree panel beside the stairs', w: 941, h: 1254 },
      { name: 'wp-stairs-installation', caption: 'A double-height mural being installed', w: 1080, h: 1384 },
      { name: 'wp-exterior-floral', caption: 'Floral mural on the front of a house', w: 736, h: 1308 },
    ],
  },
  {
    slug: 'ceilings-panels',
    title: 'Ceilings & Backlit Panels',
    text: 'Printed ceilings, glowing panels and the textures you see up close.',
    cover: { name: 'wp-panel-mountains', caption: 'Backlit mountain panels in a dining room', w: 735, h: 551 },
    photos: [
      { name: 'wp-panel-dried-flowers', caption: 'Dried flowers in a glowing amber panel', w: 1228, h: 1536 },
      { name: 'wp-ceiling-golden-vault', caption: 'Golden textured vault with hidden lighting', w: 736, h: 1308 },
      { name: 'wp-ceiling-jungle', caption: 'Jungle-print ceiling above fluted wood', w: 900, h: 1200 },
      { name: 'wp-detail-texture', caption: 'Close-up of a printed mural and its texture', w: 1125, h: 1500 },
    ],
  },
]

export const getWallpaper = (slug) => wallpapers.find((w) => w.slug === slug)
