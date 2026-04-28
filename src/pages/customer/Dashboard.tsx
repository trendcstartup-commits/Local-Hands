import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getProfileByPhone } from '../../services/supabaseService';
import { useTranslation } from '../../lib/useTranslation';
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
  PlusCircle,
  Clock,
  CheckCircle2,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

export default function CustomerDashboard() {
  const [profile, setProfile] = useState<any>(null);
  const { t, lang } = useTranslation();
  const navigate = useNavigate();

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

  const activeBookings = [
    { id: 'b1', worker: 'Rajesh Kumar', service: 'Electrical Repair', status: 'In Progress', time: 'Today, 2:00 PM', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-8 bg-white dark:bg-[#0A0B0D] min-h-screen"
    >
      {/* Header Area */}
      <header className="h-[80px] px-4 flex items-center justify-between border-b border-divider bg-white dark:bg-[#0A0B0D]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-gold/20 overflow-hidden shadow-md bg-primary-charcoal">
            <img 
              src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.name || 'Customer'}`} 
              alt="User" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-neutral-grey tracking-wider leading-none mb-1">
              {t('your_location')}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-[13px] font-bold text-primary-charcoal dark:text-white">{profile?.village || t('location_unknown')}</span>
              <MapPin size={10} className="text-gold" />
            </div>
          </div>
        </div>
        <button 
          onClick={() => navigate('/customer/notifications')}
          className="touch-target text-primary-charcoal dark:text-white relative active:scale-90 transition-transform"
        >
          <Bell size={24} strokeWidth={1.5} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-gold rounded-full"></span>
        </button>
      </header>

      {/* Welcome Section */}
      <section className="px-4 py-8">
        <h1 className="text-[28px] font-serif mb-1 dark:text-white">
          {lang === 'kn' ? `ನಮಸ್ಕಾರ, ${profile?.name?.split(' ')[0] || 'ಗೆಳೆಯರೇ'}` : `Hello, ${profile?.name?.split(' ')[0] || 'Friend'}`}
        </h1>
        <p className="text-neutral-grey text-[14px] font-light italic">
          {lang === 'kn' ? 'ಇಂದು ನಿಮಗೆ ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?' : 'How can we help you today?'}
        </p>
      </section>

      {/* Active Bookings - Dashboard Feature */}
      {activeBookings.length > 0 && (
        <section className="px-4 mb-8">
          <div className="flex justify-between items-center mb-4 px-1">
            <h3 className="text-[16px] font-bold uppercase tracking-widest text-neutral-grey">{t('active_bookings')}</h3>
            <span className="text-[10px] bg-gold/10 text-gold px-2 py-1 rounded-full font-bold">1 {t('ongoing')}</span>
          </div>
          <div className="space-y-3">
            {activeBookings.map(booking => (
              <div key={booking.id} className="luxury-card p-4 flex items-center gap-4 border-gold/20 bg-gold/5">
                <img src={booking.image} className="w-12 h-12 rounded-full border border-gold/20" alt={booking.worker} />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="text-[15px] font-bold dark:text-white">{booking.worker}</h4>
                    <span className="text-[10px] text-gold font-bold uppercase tracking-wider">{booking.status}</span>
                  </div>
                  <p className="text-[12px] text-neutral-grey">{booking.service}</p>
                  <div className="flex items-center gap-1 mt-1 text-[11px] text-neutral-grey">
                    <Clock size={10} />
                    {booking.time}
                  </div>
                </div>
                <ChevronRight size={18} className="text-gold" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search Bar */}
      <section className="px-4 mb-10">
        <div className="relative group">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-neutral-grey group-focus-within:text-gold transition-colors">
            <Search size={18} strokeWidth={1.5} />
          </div>
          <input 
            type="text" 
            placeholder={t('search_placeholder')} 
            className="w-full h-[60px] bg-slate-50 dark:bg-[#16191E] rounded-[24px] pl-14 pr-4 text-[15px] outline-none border-2 border-transparent focus:border-gold/20 focus:bg-white dark:focus:bg-[#1C1F26] transition-all shadow-sm dark:text-white"
          />
        </div>
      </section>

      {/* Categories Grid */}
      <section className="px-4 mb-10">
        <div className="flex justify-between items-end mb-6">
          <h3 className="text-[18px] font-serif">{t('categories')}</h3>
          <button onClick={() => navigate('/tasks')} className="text-[11px] font-bold text-gold uppercase tracking-widest">{t('see_all')}</button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[
            { name: t('electric'), icon: Zap },
            { name: t('plumber'), icon: Wrench },
            { name: t('driver'), icon: Car },
            { name: t('cleaning'), icon: Sparkles },
          ].map((cat) => (
            <Link key={cat.name} to="/tasks" className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 bg-slate-50 dark:bg-[#16191E] rounded-[20px] flex items-center justify-center text-primary-charcoal dark:text-white active:scale-95 transition-all border border-divider">
                <cat.icon size={22} strokeWidth={1.2} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-grey text-center truncate w-full">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Nearby/Recommended Workers */}
      <section className="px-4">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-[18px] font-serif">{lang === 'kn' ? 'ನಿಮ್ಮ ಹತ್ತಿರದ ತಜ್ಞರು' : 'Experts Near You'}</h3>
          <ArrowRight size={18} className="text-gold" />
        </div>
        <div className="space-y-3">
          {[
            { id: '1', name: lang === 'kn' ? 'ರಾಜೇಶ್ ಕುಮಾರ್' : 'Rajesh Kumar', title: t('electrician_skill'), price: 350, rating: 4.8, distance: '1.2 km', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh' },
            { id: '2', name: lang === 'kn' ? 'ಅಮಿತ್ ಪಟೇಲ್' : 'Amit Patel', title: t('plumber_skill'), price: 400, rating: 4.7, distance: '2.5 km', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit' },
          ].map((worker) => (
            <Link 
              key={worker.id}
              to={`/tasks/${worker.id}`}
              className="luxury-card p-4 flex items-center gap-4 hover:border-gold/20 transition-all group"
            >
              <img src={worker.image} className="w-12 h-12 rounded-full border border-divider group-hover:border-gold/30 transition-all" alt={worker.name} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 mb-0.5">
                  <h4 className="text-[16px] truncate leading-none dark:text-white font-bold">{worker.name}</h4>
                  <ShieldCheck size={12} className="text-gold" />
                </div>
                <p className="text-[13px] text-neutral-grey truncate">{worker.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-0.5">
                    <Star size={10} className="text-gold fill-gold" />
                    <span className="text-[12px] font-bold dark:text-white">{worker.rating}</span>
                  </div>
                  <span className="text-[11px] text-neutral-grey italic">{worker.distance}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[15px] font-serif font-bold text-gold">₹{worker.price}</div>
                <span className="text-[9px] text-neutral-grey uppercase font-bold tracking-tighter">{t('fixed')}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
