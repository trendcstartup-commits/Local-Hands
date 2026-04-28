import { motion } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, ShieldCheck, MessageSquare, Star, ArrowLeft, Phone } from 'lucide-react';
import { useTranslation } from '../lib/useTranslation';

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, lang } = useTranslation();

  const worker = {
    id,
    name: 'Rajesh Kumar',
    title: lang === 'kn' ? 'ಮಾಸ್ಟರ್ ಎಲೆಕ್ಟ್ರೀಷಿಯನ್' : 'Master Electrician',
    price: 350,
    location: lang === 'kn' ? 'ಅಂಧೇರಿ ವೆಸ್ಟ್, ಮುಂಬೈ' : 'Andheri West, Mumbai',
    rating: 4.8,
    reviews: 142,
    verified: true,
    experience: lang === 'kn' ? '12 ವರ್ಷಗಳು' : '12 years',
    about: lang === 'kn' ? 'ವಸತಿ ಮತ್ತು ವಾಣಿಜ್ಯ ವೈರಿಂಗ್, ಉಪಕರಣಗಳ ದುರಸ್ತಿ ಮತ್ತು ಸ್ಮಾರ್ಟ್ ಹೋಮ್ ಸ್ಥಾಪನೆಗಳಲ್ಲಿ ವ್ಯಾಪಕ ಅನುಭವ ಹೊಂದಿರುವ ನುರಿತ ಎಲೆಕ್ಟ್ರೀಷಿಯನ್. ಸುರಕ್ಷಿತ ಪರಿಹಾರಗಳನ್ನು ಒದಗಿಸಲು ಬದ್ಧರಾಗಿದ್ದಾರೆ.' : 'Highly skilled electrician with extensive experience in residential and commercial wiring, appliance repair, and smart home installations. Committed to providing safe solutions.',
    services: [
      lang === 'kn' ? 'ವೈರಿಂಗ್ ಮತ್ತು ರಿಪೇರಿ' : 'Wiring & Repairs',
      lang === 'kn' ? 'ಉಪಕರಣಗಳ ಸ್ಥಾಪನೆ' : 'Appliance Installation',
      lang === 'kn' ? 'ಲೈಟಿಂಗ್ ಸೆಟಪ್' : 'Lighting Setup'
    ],
    reviewsList: [
      { id: 1, user: lang === 'kn' ? 'ಅರುಣ್ ಎಂ.' : 'Arun M.', comment: lang === 'kn' ? 'ಅತ್ಯುತ್ತಮ ಕೆಲಸ, ಬಹಳ ವೃತ್ತಿಪರ ಮತ್ತು ಸಮಯಪ್ರಜ್ಞೆ ಹೊಂದಿದೆ.' : 'Excellent work, very professional and punctual.', rating: 5, date: lang === 'kn' ? '2 ದಿನಗಳ ಹಿಂದೆ' : '2 days ago' },
    ],
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh'
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-24"
    >
      {/* Top Header */}
      <div className="h-[64px] px-4 flex items-center bg-white sticky top-0 z-50 border-b border-divider">
        <button onClick={() => navigate(-1)} className="touch-target">
          <ArrowLeft size={20} />
        </button>
        <span className="flex-1 text-center font-serif text-[18px]">{t('professional_profile')}</span>
        <div className="w-[44px]" />
      </div>

      <div className="relative">
        <div className="h-40 bg-primary-charcoal w-full relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent"></div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-gold/10 rounded-full -mr-24 -mt-24 blur-3xl"></div>
        </div>
        
        <div className="px-4 -mt-16 relative z-10 flex flex-col items-center">
          <div className="w-32 h-32 rounded-[32px] border-4 border-white bg-white overflow-hidden shadow-xl mb-4 group transition-transform hover:scale-105 duration-500">
            <img src={worker.image} className="w-full h-full object-cover" alt={worker.name} />
          </div>
          
          <div className="text-center mb-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-2 mb-1"
            >
              <h2 className="text-[28px] font-serif tracking-tight">{worker.name}</h2>
              {worker.verified && (
                <div className="w-5 h-5 bg-gold/10 text-gold rounded-full flex items-center justify-center">
                  <ShieldCheck size={12} strokeWidth={2} />
                </div>
              )}
            </motion.div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-grey italic">{worker.title}</p>
          </div>
          
          <div className="grid grid-cols-3 gap-3 w-full">
            {[
              { label: t('rating'), val: worker.rating, icon: Star },
              { label: t('experience'), val: worker.experience, icon: ShieldCheck },
              { label: lang === 'kn' ? 'ವಿಮರ್ಶೆಗಳು' : 'Reviews', val: worker.reviews, icon: MessageSquare }
            ].map((stat, idx) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
                className="luxury-card p-4 flex flex-col items-center text-center group"
              >
                <stat.icon size={12} className="text-gold/40 mb-2 group-hover:text-gold transition-colors" />
                <span className="font-bold text-[14px] text-primary-charcoal mb-0.5">{stat.val}</span>
                <span className="text-[9px] text-neutral-grey uppercase tracking-[0.1em]">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 space-y-12 mt-12 mb-12">
        {/* About Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-gold/30"></div>
            <h3 className="text-[20px] font-serif italic text-gold leading-none">{t('about_pro')}</h3>
          </div>
          <p className="text-[14px] text-neutral-grey leading-[1.8] font-light">{worker.about}</p>
        </section>

        {/* Services Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-gold/30"></div>
            <h3 className="text-[20px] font-serif italic text-gold leading-none">{lang === 'kn' ? 'ವಿಶೇಷತೆಗಳು' : 'Specializations'}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {worker.services.map(s => (
              <span key={s} className="px-4 py-1.5 bg-white border border-divider rounded-[12px] text-[11px] font-bold uppercase tracking-widest text-primary-charcoal hover:border-gold/30 transition-colors">
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* Pricing Info */}
        <section className="bg-primary-charcoal p-8 rounded-[24px] text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -mr-16 -mt-16"></div>
          <h4 className="text-gold text-[12px] uppercase tracking-[0.25em] mb-2">{t('service_fee')}</h4>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-[32px] font-serif italic font-bold">₹{worker.price}</span>
            <span className="text-white/40 uppercase tracking-widest text-[10px]">{t('per_consultation')}</span>
          </div>
          <p className="text-[12px] text-white/60 font-light leading-relaxed">
            {t('pricing_info')}
          </p>
        </section>

        {/* Review Section */}
        <section className="space-y-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-[1px] bg-gold/30"></div>
              <h3 className="text-[20px] font-serif italic text-gold leading-none">{t('client_reviews')}</h3>
            </div>
          </div>
          <div className="luxury-card p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="font-bold text-[14px] tracking-tight">{worker.reviewsList[0].user}</span>
                <span className="text-[10px] text-neutral-grey uppercase tracking-widest">{worker.reviewsList[0].date}</span>
              </div>
              <div className="flex gap-0.5 bg-gold/5 p-2 rounded-[8px]">
                 {[...Array(5)].map((_, i) => <Star key={i} size={10} className="text-gold fill-gold" />)}
              </div>
            </div>
            <p className="text-[14px] text-neutral-grey leading-relaxed italic">"{worker.reviewsList[0].comment}"</p>
          </div>
        </section>
      </div>

      {/* Sticky Bottom Actions */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-full max-w-[360px] px-4 flex gap-3 z-[100] pb-2">
        <button className="flex-1 btn-secondary flex gap-3 h-[60px] bg-white/80 backdrop-blur-xl">
          <Phone size={18} strokeWidth={1.5} /> {t('call')}
        </button>
        <button className="flex-1 btn-primary flex gap-3 h-[60px] shadow-2xl shadow-primary-charcoal/20">
          {t('authorize')} <MessageSquare size={18} strokeWidth={1.5} />
        </button>
      </div>
    </motion.div>
  );
}
