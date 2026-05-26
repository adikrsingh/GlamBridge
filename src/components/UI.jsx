import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const AnimatedButton = ({ to = '#', children, className = '' }) => (
  <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
    <Link to={to} className={`inline-flex items-center rounded-full border border-champagne/60 bg-champagne/10 px-6 py-3 text-sm uppercase tracking-[0.2em] transition hover:bg-champagne/20 ${className}`}>{children}</Link>
  </motion.div>
);

export const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-8">
    <p className="text-xs uppercase tracking-[0.35em] text-smoke">{subtitle}</p>
    <h2 className="editorial-title text-4xl md:text-6xl">{title}</h2>
  </div>
);

export const FashionCard = ({ item, type = 'model' }) => (
  <motion.div whileHover={{ y: -8 }} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5">
    <img src={item.image} alt={item.name || item.title} className="h-80 w-full object-cover transition duration-700 group-hover:scale-105" />
    <div className="p-5">
      <h3 className="font-serifDisplay text-3xl">{item.name || item.title}</h3>
      <p className="mt-2 text-sm text-smoke">{type === 'model' ? item.bio : item.about || item.brand}</p>
    </div>
  </motion.div>
);
