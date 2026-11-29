// Bunker style: cold, artificial, clinical, tense
import { makeKit } from '../lib/kit3d.js'
const P = { sky: '#050510', ground: '#1a1a2e', main: '#ff3333', accent: '#ffcc00', skin: '#e8c8a0', dark: '#0a0a1a', light: '#ffffff', extra: '#00ffff' }
export default { kind: '3d', palette: P, kit: (THREE) => makeKit(THREE, P, { flat: false, detail: 2, roughness: 0.5 }) }