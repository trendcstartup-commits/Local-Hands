import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getProfileByPhone } from '../services/supabaseService';
import { useTranslation } from '../lib/useTranslation';
import { 
  Search, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Bell, 
  Zap, 
  Wrench, 
  Car, 
  Sparkles, 
  GraduationCap, 
  Tv, 
  Hammer, 
  PlusCircle 
} from 'lucide-react';

export default function Home() {
  const [profile, setProfile] = useState<any>(null);
  const { t, lang } = useTranslation();

  useEffect(() => {
    const fetchProfile = async () => {
      const phone = localStorage.getItem('phoneNumber');
      if (phone) {
        const data = await getProfileByPhone(phone);
        if (data) setProfile(data);
      }
    };
    fetchProfile();
  }, []);

  const categories = [
    { name: 'Electricians', icon: '⚡' },
    { name: 'Plumbers', icon: '💧' },
    { name: 'Drivers', icon: '🚗' },
    { name: 'Tutors', icon: '📚' },
    { name: 'House help', icon: '🧹' },
    { name: 'Gardeners', icon: '🌳' },
  ];

  const workers = [
    { id: '1', name: lang === 'kn' ? 'ರಾಜೇಶ್ ಕುಮಾರ್' : 'Rajesh Kumar', title: t('electrician_skill'), price: 350, rating: 4.8, distance: '1.2 km', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh' },
    { id: '2', name: lang === 'kn' ? 'ಅಮಿತ್ ಪಟೇಲ್' : 'Amit Patel', title: t('plumber_skill'), price: 400, rating: 4.7, distance: '2.5 km', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-8"
    >
      {/* Header Area */}
      <header className="h-[80px] px-4 flex items-center justify-between border-b border-divider bg-white">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              localStorage.removeItem('onboarded');
              window.location.reload();
            }} 
            className="w-10 h-10 rounded-full border border-gold/20 overflow-hidden shadow-md bg-primary-charcoal"
          >
            <img src="/logo.svg" alt="Logo" className="w-full h-full object-cover" />
          </button>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-neutral-grey tracking-wider leading-none mb-1">
              {t('your_location')}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-[13px] font-bold text-primary-charcoal">{profile?.village || t('location_unknown')}</span>
              <MapPin size={10} className="text-gold" />
            </div>
          </div>
        </div>
        <button className="touch-target text-primary-charcoal">
          <Bell size={20} strokeWidth={1.5} />
        </button>
      </header>

      {/* Featured Hero Section */}
      <section className="px-4 py-10 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[34px] leading-[1.05] mb-6 font-serif"
          >
            {t('refined_service')}<br/><span className="text-gold italic">{t('doorstep')}</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative group"
          >
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-neutral-grey group-focus-within:text-gold transition-colors">
              <Search size={18} strokeWidth={1.5} />
            </div>
            <input 
              type="text" 
              placeholder={t('search_placeholder')} 
              className="w-full h-[60px] bg-[#F7F7F7] rounded-[20px] pl-14 pr-4 text-[15px] outline-none border-2 border-transparent focus:border-gold/20 focus:bg-white transition-all shadow-sm font-sans"
            />
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="px-4 py-10 mb-2">
        <div className="flex justify-between items-end mb-8">
          <div className="space-y-1">
            <h3 className="text-[20px]">{t('popular_services')}</h3>
            <div className="w-10 h-[2px] bg-gold"></div>
          </div>
          <button className="text-[11px] font-bold text-gold uppercase tracking-[0.2em] border-b border-gold/30 pb-0.5">{t('see_all')}</button>
        </div>
        <div className="grid grid-cols-4 gap-x-3 gap-y-8">
          {[
            { name: t('electric'), icon: Zap },
            { name: t('plumber'), icon: Wrench },
            { name: t('driver'), icon: Car },
            { name: t('cleaning'), icon: Sparkles },
            { name: t('lessons'), icon: GraduationCap },
            { name: t('repairs'), icon: Tv },
            { name: t('build'), icon: Hammer },
            { name: t('others'), icon: PlusCircle },
          ].map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + (idx * 0.05) }}
            >
              <Link to="/tasks" className="flex flex-col items-center gap-3 group">
                <div className="w-16 h-16 bg-white border border-divider rounded-[22px] flex items-center justify-center text-primary-charcoal group-active:scale-95 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.02)] group-hover:border-gold/40 group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
                  <cat.icon size={24} strokeWidth={1.2} className="group-hover:text-gold transition-colors" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-grey text-center truncate w-full">{cat.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Top Rated Workers */}
      <section className="px-4 py-10 mb-2 overflow-hidden bg-primary-charcoal/2">
        <div className="flex justify-between items-end mb-8 px-1">
          <div className="space-y-1">
            <h3 className="text-[20px]">{t('elite_pro')}</h3>
            <div className="w-10 h-[2px] bg-gold"></div>
          </div>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-6 -mx-4 px-4 snap-x no-scrollbar">
          {[
            { name: lang === 'kn' ? 'ರಾಜೇಶ್ ಕೆ.' : 'Rajesh K.', skill: lang === 'kn' ? 'ಮಾಸ್ಟರ್ ಎಲೆಕ್ಟ್ರೀಷಿಯನ್' : 'Master Electrician', rating: 4.9, image: 'Rajesh', price: 350 },
            { name: lang === 'kn' ? 'ಸುನಿಲ್ ವಿ.' : 'Sunil V.', skill: lang === 'kn' ? 'ಹಿರಿಯ ಪ್ಲಂಬರ್' : 'Senior Plumber', rating: 4.8, image: 'Sunil', price: 450 },
            { name: lang === 'kn' ? 'ಅನಿತಾ ಎಂ.' : 'Anita M.', skill: lang === 'kn' ? 'ಪರಿಣಿತ ಕ್ಲೀನರ್' : 'Expert Cleaner', rating: 5.0, image: 'Anita', price: 600 },
          ].map((worker, idx) => (
            <motion.div 
              key={worker.name} 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + (idx * 0.1) }}
              className="flex-none w-[200px] luxury-card p-5 snap-start relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gold/5 rounded-full -mr-10 -mt-10 group-hover:bg-gold/10 transition-colors"></div>
              <div className="w-14 h-14 rounded-[16px] border border-divider mb-4 overflow-hidden shadow-sm">
                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${worker.image}`} className="w-full h-full object-cover" alt="Pro" />
              </div>
              <div className="text-[15px] font-bold text-primary-charcoal mb-0.5">{worker.name}</div>
              <div className="text-[11px] text-neutral-grey mb-4 font-medium uppercase tracking-wider">{worker.skill}</div>
              
              <div className="flex items-center justify-between pt-4 border-t border-divider">
                <div className="flex items-center gap-1.5">
                  <Star size={10} className="text-gold fill-gold" />
                  <span className="text-[12px] font-black text-primary-charcoal">{worker.rating}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[13px] font-serif font-bold text-gold">₹{worker.price}</span>
                  <span className="text-[8px] uppercase tracking-widest text-neutral-grey leading-none">{t('starting')}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Worker List Preview */}
      <section className="px-4 mt-8">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-[18px]">{t('nearby_experts')}</h3>
          <Link to="/tasks" className="text-[12px] font-bold text-gold uppercase tracking-widest">{t('see_all')}</Link>
        </div>
        <div className="space-y-3">
          {workers.map((worker) => (
            <Link 
              key={worker.id}
              to={`/tasks/${worker.id}`}
              className="luxury-card h-[96px] p-4 flex items-center gap-4 active:bg-slate-50 transition-colors"
            >
              <img src={worker.image} className="w-12 h-12 rounded-full border border-divider" alt={worker.name} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 mb-0.5">
                  <h4 className="text-[16px] truncate leading-none">{worker.name}</h4>
                  <ShieldCheck size={12} className="text-gold" />
                </div>
                <p className="text-[13px] text-neutral-grey truncate">{lang === 'kn' ? (worker.title === 'Electrician' ? 'ಎಲೆಕ್ಟ್ರೀಷಿಯನ್' : 'ಪ್ಲಂಬರ್') : worker.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-0.5">
                    <Star size={10} className="text-gold fill-gold" />
                    <span className="text-[12px] font-bold">{worker.rating}</span>
                  </div>
                  <span className="text-[12px] text-neutral-grey leading-none">{lang === 'kn' ? worker.distance.replace('km', 'ಕಿಲೋಮೀಟರ್') : worker.distance}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[14px] font-serif font-bold text-gold">₹{worker.price}</div>
                <span className="text-[10px] text-neutral-grey uppercase font-bold tracking-tighter">{lang === 'kn' ? 'ನಿಗದಿತ' : 'Fixed'}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
