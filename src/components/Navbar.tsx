import { navLinks } from "../data/portfolio";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-warm-sand bg-parchment/80 backdrop-blur-md">
      <div className="max-w-[1100px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Initials/Logo */}
        <a href="#" className="font-serif font-medium text-lg text-brand tracking-tight">
          MA<span className="text-near-black">.</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a 
                href={link.href}
                className="font-sans text-[12px] font-medium uppercase tracking-[1.2px] text-stone hover:text-brand transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}