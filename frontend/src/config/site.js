export const site = {
  teamName: 'Nama Tim',
  course: 'UI Lanjut',
  campus: 'Telkom University',
}

// `exact: true` berarti link hanya aktif bila path persis sama.
// Tanpa `exact`, link juga aktif untuk sub-path (mis. /projects/3).
export const navLinks = [
  { label: 'Home', to: '/', exact: true },
  { label: 'About Team', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]
