/**
 * Badge component for tags/labels
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'teal'|'green'|'dark'|'light'} [props.color]
 * @param {string} [props.className]
 */

const colors = {
  teal: 'bg-[#1B6CA8]/10 text-[#1B6CA8] border border-[#1B6CA8]/20',
  green: 'bg-[#4CAF50]/10 text-[#388E3C] border border-[#4CAF50]/20',
  dark: 'bg-[#0D1B2A] text-white',
  light: 'bg-[#F4F9FF] text-[#0D1B2A] border border-slate-200',
}

export default function Badge({ children, color = 'teal', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-600 tracking-wide ${colors[color]} ${className}`}>
      {children}
    </span>
  )
}
