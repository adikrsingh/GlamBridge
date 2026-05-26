import { Instagram, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar = () => (
  <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
    <nav className="section-shell flex h-16 items-center justify-between">
      <Link to="/" className="font-serifDisplay text-2xl tracking-wider">GlamBridge</Link>
      <div className="hidden gap-6 md:flex text-sm uppercase tracking-[0.18em]">
        <Link to="/models">Explore Models</Link><Link to="/brands">Explore Brands</Link><Link to="/auth">Login</Link>
      </div>
      <Link to="/auth" className="rounded-full border border-champagne/60 px-4 py-2 text-xs uppercase tracking-[0.2em]">Join Now</Link>
    </nav>
  </header>
);

export const Footer = () => (
  <footer className="mt-20 border-t border-white/10 py-10 text-center text-sm text-smoke">
    <Sparkles className="mx-auto mb-3" size={18} />
    <p>“Fashion is architecture: it is a matter of proportions.”</p>
    <div className="mt-4 flex justify-center gap-4"><Instagram size={16} /> <span>Instagram · Pinterest · Behance</span></div>
  </footer>
);
