import { motion } from 'framer-motion';
import { Camera, Heart, Star, UploadCloud } from 'lucide-react';
import { brands, campaigns, models } from '../data/mockData';
import { AnimatedButton, SectionTitle } from '../components/UI';

const panelAnim = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

export const ContinueAsModelPage = () => (
  <main className="section-shell pt-28 pb-14">
    <SectionTitle title="Model Workspace" subtitle="Continue as Model" />
    <section className="grid gap-5 lg:grid-cols-3">
      <motion.div {...panelAnim} className="glass-panel p-6 lg:col-span-2">
        <h3 className="font-serifDisplay text-4xl">Portfolio Upload</h3>
        <p className="mt-2 text-sm text-smoke">Drop multiple campaign shots and craft an editorial-first profile.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex h-40 items-center justify-center rounded-2xl border border-dashed border-champagne/50 bg-white/5">
              <UploadCloud className="text-champagne" />
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div {...panelAnim} className="glass-panel p-6">
        <h4 className="font-serifDisplay text-3xl">Profile Stats</h4>
        <div className="mt-4 space-y-3 text-sm">
          <p>Followers: <span className="text-champagne">1.2M</span></p>
          <p>Experience: <span className="text-champagne">8 Years</span></p>
          <p>Campaigns: <span className="text-champagne">48</span></p>
        </div>
      </motion.div>
    </section>

    <section className="mt-8 grid gap-5 md:grid-cols-2">
      <motion.div {...panelAnim} className="glass-panel p-6">
        <h4 className="flex items-center gap-2 font-serifDisplay text-3xl"><Camera size={20} /> Recent Inquiries</h4>
        <ul className="mt-4 space-y-3 text-sm text-smoke">{brands.slice(0, 3).map((b) => <li key={b.id}>{b.name} · New campaign invite</li>)}</ul>
      </motion.div>
      <motion.div {...panelAnim} className="glass-panel p-6">
        <h4 className="flex items-center gap-2 font-serifDisplay text-3xl"><Star size={20} /> Trending Campaigns</h4>
        <ul className="mt-4 space-y-3 text-sm text-smoke">{campaigns.map((c) => <li key={c.id}>{c.title} · {c.budget}</li>)}</ul>
      </motion.div>
    </section>
  </main>
);

export const ContinueAsBrandPage = () => (
  <main className="section-shell pt-28 pb-14">
    <SectionTitle title="Brand Studio" subtitle="Continue as Brand" />
    <section className="grid gap-5 lg:grid-cols-3">
      <motion.div {...panelAnim} className="glass-panel p-6 lg:col-span-2">
        <h3 className="font-serifDisplay text-4xl">Active Campaign Control</h3>
        <p className="mt-2 text-sm text-smoke">Curate open casting campaigns and discover exceptional talent quickly.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {campaigns.map((c) => (
            <div key={c.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="font-serifDisplay text-2xl">{c.title}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-smoke">{c.trend} · {c.budget}</p>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div {...panelAnim} className="glass-panel p-6">
        <h4 className="font-serifDisplay text-3xl">Quick Filters</h4>
        <div className="mt-4 space-y-2 text-sm text-smoke">
          <p>Category</p><p>Location</p><p>Followers</p><p>Experience</p><p>Trending</p>
        </div>
      </motion.div>
    </section>

    <section className="mt-8 grid gap-5 md:grid-cols-2">
      <motion.div {...panelAnim} className="glass-panel p-6">
        <h4 className="flex items-center gap-2 font-serifDisplay text-3xl"><Heart size={20} /> Saved Talent</h4>
        <ul className="mt-4 space-y-3 text-sm text-smoke">{models.map((m) => <li key={m.id}>{m.name} · {m.category}</li>)}</ul>
      </motion.div>
      <motion.div {...panelAnim} className="glass-panel p-6">
        <h4 className="font-serifDisplay text-3xl">Contact Models</h4>
        <p className="mt-3 text-sm text-smoke">UI-only contact actions for portfolio demo presentation.</p>
        <AnimatedButton className="mt-5">Start Outreach</AnimatedButton>
      </motion.div>
    </section>
  </main>
);
