import { Link } from 'react-router-dom'
import { Mail, MessageCircle, Twitter, Linkedin, Globe } from 'lucide-react'

const footerLinks = {
  Services: [
    { label: 'NGO Websites', path: '/services' },
    { label: 'Donor Management System', path: '/services' },
    { label: 'Free Demo', path: '/contact' },
  ],
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Team', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#0D1B2A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M14 3L24 9V19L14 25L4 19V9L14 3Z" fill="#1B6CA8" fillOpacity="0.3" stroke="#1B6CA8" strokeWidth="1.5"/>
                <path d="M14 8L19 11V17L14 20L9 17V11L14 8Z" fill="#4CAF50" fillOpacity="0.4" stroke="#4CAF50" strokeWidth="1.5"/>
                <circle cx="14" cy="14" r="2.5" fill="#4CAF50"/>
              </svg>
              <span className="font-display font-800 text-xl">
                Impact<span className="text-[#1B6CA8]">Nest</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm text-sm mb-6">
              Digital Tools Built for Impact. We help NGOs and nonprofits build their digital presence and manage donors more effectively.
            </p>
            <div className="flex gap-3">
              <a href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-[#4CAF50]/20 hover:text-[#4CAF50] flex items-center justify-center transition-colors">
                <MessageCircle size={16} />
              </a>
              <a href="mailto:hello@impactnest.io"
                className="w-9 h-9 rounded-lg bg-white/8 hover:bg-[#1B6CA8]/20 hover:text-[#1B6CA8] flex items-center justify-center transition-colors">
                <Mail size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/8 hover:bg-[#1B6CA8]/20 hover:text-[#1B6CA8] flex items-center justify-center transition-colors">
                <Linkedin size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-white/8 hover:bg-[#1B6CA8]/20 hover:text-[#1B6CA8] flex items-center justify-center transition-colors">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-display font-700 text-sm text-white mb-4 tracking-wide">{section}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="text-slate-400 hover:text-white text-sm transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">© {new Date().getFullYear()} ImpactNest. All rights reserved.</p>
          <p className="text-slate-500 text-xs flex items-center gap-1.5">
            <Globe size={12} /> Built with purpose, for purpose.
          </p>
        </div>
      </div>
    </footer>
  )
}
