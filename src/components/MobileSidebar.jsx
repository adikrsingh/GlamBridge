import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/models', label: 'Models' },
  { to: '/brands', label: 'Brands' },
  { to: '/dashboard', label: 'Dashboard' },
];

export const MobileSidebar = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="fixed bottom-5 right-5 z-[60] rounded-full border border-champagne/70 bg-black/70 p-3 text-ivory shadow-luxe md:hidden"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[65] bg-black/60 md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="fixed right-0 top-0 z-[70] h-full w-72 border-l border-white/10 bg-obsidian/95 p-6 backdrop-blur-xl md:hidden"
            >
              <div className="mb-10 flex items-center justify-between">
                <p className="font-serifDisplay text-2xl">GlamBridge</p>
                <button onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
              </div>
              <div className="space-y-4">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm uppercase tracking-[0.18em]"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
