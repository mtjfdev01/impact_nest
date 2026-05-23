/**
 * ImagePlaceholder — on-brand styled image placeholder
 * @param {Object} props
 * @param {string} [props.label]
 * @param {React.ReactNode} [props.icon]
 * @param {string} [props.className]
 * @param {'hero'|'card'|'team'} [props.variant]
 * @param {string} [props.aspectRatio]
 */
import { ImageIcon } from 'lucide-react'

const variants = {
  hero: 'bg-gradient-to-br from-[#1B6CA8]/20 via-[#1B6CA8]/10 to-[#4CAF50]/15',
  card: 'bg-gradient-to-br from-[#F4F9FF] to-[#1B6CA8]/10',
  team: 'bg-gradient-to-br from-[#1B6CA8]/15 to-[#4CAF50]/15',
}

export default function ImagePlaceholder({ label = 'Image Coming Soon', icon, className = '', variant = 'card', aspectRatio = 'aspect-video' }) {
  return (
    <div className={`${aspectRatio} ${variants[variant]} rounded-2xl flex flex-col items-center justify-center gap-3 border border-[#1B6CA8]/15 ${className}`}>
      <div className="w-12 h-12 rounded-xl bg-[#1B6CA8]/15 flex items-center justify-center text-[#1B6CA8]/60">
        {icon || <ImageIcon size={22} />}
      </div>
      <p className="text-sm text-[#1B6CA8]/60 font-display font-500">{label}</p>
    </div>
  )
}
