import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary font-black text-xl">E</span>
              </div>
              <span className="font-bold text-2xl">Edvora</span>
            </div>
            <p className="text-white/65 text-sm leading-relaxed max-w-sm">
              Where Education Meets Innovation. A comprehensive digital ecosystem empowering
              students, teachers, and parents to thrive in the modern world.
            </p>
            <div className="flex gap-3 mt-6">
              {['📘', '🐦', '📸', '▶️'].map((icon, i) => (
                <button key={i}
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors text-sm">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5">
              {[['/', 'Home'], ['/about', 'About Us'], ['/academics', 'Academics'],
                ['/admissions', 'Admissions'], ['/gallery', 'Gallery'], ['/contact', 'Contact']].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-white/65 text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-accent mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3 text-sm text-white/65">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span>123 Education Street, Knowledge City, 500001</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <span>info@edvora.edu.in</span>
              </li>
              <li className="flex items-center gap-2">
                <span>🕐</span>
                <span>Mon–Sat: 8 AM – 5 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-white/40">
          <span>© {new Date().getFullYear()} Edvora. All rights reserved.</span>
          <span>Built with ❤️ for better education</span>
        </div>
      </div>
    </footer>
  );
}
