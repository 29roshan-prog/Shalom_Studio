/** Every image ships as /images/<name>-800.webp and /images/<name>-1600.webp */
export const src = (name, w = 1600) => `/images/${name}-${w}.webp`
export const srcSet = (name) => `/images/${name}-800.webp 800w, /images/${name}-1600.webp 1600w`
// A few images only exist at 800px (texture crops and smaller photos)
export const SMALL_ONLY = new Set([
  'material-wood', 'material-marble',
  'wp-bedroom-landscape-headboard',
  'wp-bedroom-pale-trees',
  'wp-living-sliding-panels',
  'wp-living-window-seat',
  'wp-living-classical-ruins',
  'wp-bath-leaf-shower',
  'wp-cafe-patterned-ceiling',
  'wp-cafe-green-hills',
  'wp-commercial-curved-passage',
  'wp-commercial-lobby-table',
  'wp-exterior-floral',
  'wp-panel-mountains',
  'wp-ceiling-golden-vault',
])
/** Largest file available for an image */
export const largest = (name) => src(name, SMALL_ONLY.has(name) ? 800 : 1600)
