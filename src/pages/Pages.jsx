import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Link, useParams } from 'react-router-dom';
import { brands, campaigns, categories, models } from '../data/mockData';
import { AnimatedButton, FashionCard, SectionTitle } from '../components/UI';

export const LandingPage = () => (
  <main>
    <section className="relative min-h-screen overflow-hidden bg-grain pt-24">
      <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1800&auto=format&fit=crop" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="section-shell relative flex min-h-[88vh] flex-col justify-center">
        <p className="text-sm uppercase tracking-[0.45em] text-smoke">Luxury fashion network</p>
        <h1 className="editorial-title max-w-4xl text-6xl md:text-8xl">Find your next campaign in cinematic style.</h1>
        <div className="mt-8 flex gap-4"><AnimatedButton to="/models">Discover Models</AnimatedButton><AnimatedButton to="/brands">Find Brands</AnimatedButton></div>
      </div>
    </section>
    <section className="section-shell py-16"><SectionTitle title="Featured Faces" subtitle="Curated Talent" /><Swiper spaceBetween={20} slidesPerView={1.2} breakpoints={{768:{slidesPerView:2.2},1024:{slidesPerView:3}}}>{models.map(m=><SwiperSlide key={m.id}><FashionCard item={m} /></SwiperSlide>)}</Swiper></section>
    <section className="section-shell py-16"><SectionTitle title="Find Your Next Campaign" subtitle="Trending Opportunities" /><div className="grid gap-6 md:grid-cols-2">{campaigns.map(c=><FashionCard key={c.id} item={c} type="brand" />)}</div></section>
  </main>
);

export const ExploreModels = () => <CollectionPage title="Explore Models" items={models} type="model" />;
export const ExploreBrands = () => <CollectionPage title="Explore Brands" items={brands} type="brand" />;

const CollectionPage = ({ title, items, type }) => (<main className="section-shell pt-28"><SectionTitle title={title} subtitle="Luxury Directory" /><div className="mb-8 flex flex-wrap gap-2">{categories.map(c=><span key={c} className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.2em]">{c}</span>)}</div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map(i=><Link key={i.id} to={`/${type==='model'?'model':'brand'}/${i.id}`}><FashionCard item={i} type={type} /></Link>)}</div></main>);

export const ModelProfile = () => { const { id } = useParams(); const m = models.find(x=>x.id===id) || models[0]; return <ProfilePage item={m} type="model"/>; };
export const BrandProfile = () => { const { id } = useParams(); const b = brands.find(x=>x.id===id) || brands[0]; return <ProfilePage item={b} type="brand"/>; };

const ProfilePage = ({ item, type }) => <main className="pt-20"><section className="relative h-[60vh]"><img src={item.image} className="h-full w-full object-cover opacity-50"/><div className="section-shell absolute bottom-10"><h1 className="editorial-title text-6xl">{item.name}</h1><p className="max-w-xl text-smoke mt-3">{item.bio || item.about}</p><AnimatedButton className="mt-4">{type==='model'?'Hire Now':'View Campaigns'}</AnimatedButton></div></section><section className="section-shell py-12 grid gap-6 md:grid-cols-3">{[1,2,3,4,5,6].map(i=><motion.img whileHover={{scale:1.03}} key={i} src={item.image} className="h-56 w-full rounded-2xl object-cover"/>)}</section></main>;

export const AuthPage = ({ setRole }) => <main className="section-shell pt-32"><SectionTitle title="Choose Your Perspective" subtitle="No Backend Demo Auth" /><div className="grid gap-6 md:grid-cols-2">{['model','brand'].map(r=><Link key={r} to={`/continue/${r}`} onClick={()=>setRole(r)} className="glass-panel block p-10 text-left"><h3 className="font-serifDisplay text-4xl">Continue as {r === 'model' ? 'Model' : 'Brand'}</h3><p className="mt-3 text-sm text-smoke">Role stored in localStorage for demo flow.</p></Link>)}</div></main>;

export const DashboardModel = () => <Dashboard title="Model Dashboard" cards={['Portfolio Gallery','Profile Completion','Recent Inquiries','Trending Campaigns']} />;
export const DashboardBrand = () => <Dashboard title="Brand Dashboard" cards={['Active Campaigns','Recommended Models','Recent Applications','Saved Talent']} />;

const Dashboard = ({ title, cards }) => <main className="section-shell pt-28"><SectionTitle title={title} subtitle="Editorial Control Room" /><div className="grid gap-6 md:grid-cols-4">{cards.map(c=><div key={c} className="glass-panel p-6"><h4 className="font-serifDisplay text-2xl">{c}</h4><p className="mt-2 text-sm text-smoke">Premium UI module with skeleton-ready state.</p></div>)}</div></main>;
