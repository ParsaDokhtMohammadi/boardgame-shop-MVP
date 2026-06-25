/**
 * Generate a self-contained SVG data-URI placeholder for a game cover.
 * Keeps the demo fully offline (no external image hosts).
 */
const PALETTE = [
  { bg: '#eaa520', fg: '#14110e' },
  { bg: '#cf3024', fg: '#fdfaf3' },
  { bg: '#2b2620', fg: '#f5b833' },
  { bg: '#f5b833', fg: '#8c1610' },
  { bg: '#b21e16', fg: '#f9f1df' },
]

function hash(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i)
  return Math.abs(h)
}

export function gameCover(seed: string, label: string): string {
  const { bg, fg } = PALETTE[hash(seed) % PALETTE.length]
  const initials = label
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <rect width="600" height="600" fill="${bg}"/>
    <circle cx="300" cy="300" r="180" fill="${fg}" opacity="0.08"/>
    <rect x="120" y="120" width="360" height="360" rx="36" fill="none" stroke="${fg}" stroke-width="10" opacity="0.25"/>
    <text x="50%" y="50%" dy="0.35em" text-anchor="middle" font-family="Arial, sans-serif" font-size="190" font-weight="700" fill="${fg}">${initials}</text>
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
