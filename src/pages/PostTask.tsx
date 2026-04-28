import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { useTranslation } from '../lib/useTranslation';

export default function PostTask() {
  const navigate = useNavigate();
  const { t, lang } = useTranslation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    location: '',
    about: ''
  });

  const categories = [
    { label: t('electrician_skill'), value: 'Electrician' },
    { label: t('plumber_skill'), value: 'Plumber' },
    { label: t('driver_skill'), value: 'Driver' },
    { label: t('tutor_skill'), value: 'Tutor' },
    { label: t('house_help_skill'), value: 'Helper' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-6"
    >
      <header className="mb-6">
        <h1 className="text-[28px] font-serif mb-1">{t('show_work')}</h1>
        <p className="text-neutral-grey text-[14px]">
          {step === 1 ? t('describe_your_work') : t('work_portfolio')}
        </p>
      </header>

      {step < 3 && (
        <div className="mb-8 flex items-center justify-between bg-white p-3 rounded-[16px] border border-divider">
          <div>
            <h2 className="text-[14px] font-bold text-primary-charcoal uppercase tracking-widest">{step === 1 ? t('service_basics') : t('setup_rates')}</h2>
            <p className="text-[10px] font-bold text-neutral-grey uppercase tracking-[0.2em]">{lang === 'kn' ? `ಹಂತ ${step} / 2` : `Step ${step} of 2`}</p>
          </div>
          {step === 2 && (
            <button onClick={() => setStep(1)} className="touch-target text-gold">
              <ArrowLeft size={20} />
            </button>
          )}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('full_name')}</label>
            <input 
              type="text" 
              placeholder={lang === 'kn' ? "ಉದಾಹರಣೆ: ರಾಜೇಶ್ ಕುಮಾರ್ (ಎಲೆಕ್ಟ್ರಿಷಿಯನ್)" : "e.g. Rajesh Kumar (Electrician)"}
              className="w-full h-[56px] border-b border-divider bg-transparent text-[16px] font-serif focus:border-gold outline-none transition-all placeholder:text-neutral-grey/30 px-1"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('specialty')}</label>
             <div className="grid grid-cols-2 gap-2">
               {categories.map(cat => (
                 <button
                  key={cat.value}
                  onClick={() => setFormData({ ...formData, category: cat.value })}
                  className={`h-[44px] text-[11px] font-bold uppercase tracking-widest border transition-all rounded-[8px] ${
                    formData.category === cat.value 
                      ? 'bg-primary-charcoal text-white border-primary-charcoal' 
                      : 'bg-white border-divider text-neutral-grey'
                  }`}
                 >
                   {cat.label}
                 </button>
               ))}
             </div>
          </div>

          <div className="pt-4">
            <button 
              disabled={!formData.title || !formData.category}
              onClick={() => setStep(2)}
              className="w-full btn-primary bg-primary-charcoal flex items-center justify-center gap-2"
            >
              {t('next_step')} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('base_fee')}</label>
              <input 
                type="number" 
                placeholder="350"
                className="w-full h-[56px] border-b border-divider bg-transparent text-[24px] font-serif focus:border-gold outline-none transition-all placeholder:text-neutral-grey/30 px-1"
                value={formData.price}
                onChange={e => setFormData({ ...formData, price: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('primary_area')}</label>
              <input 
                type="text" 
                placeholder={lang === 'kn' ? "ಸ್ಥಳ" : "Area"}
                className="w-full h-[56px] border-b border-divider bg-transparent text-[16px] focus:border-gold outline-none transition-all placeholder:text-neutral-grey/30 px-1"
                value={formData.location}
                onChange={e => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('professional_bio')}</label>
            <textarea 
              rows={4}
              placeholder={t('intro_placeholder')}
              className="w-full bg-white border border-divider p-4 text-[14px] leading-relaxed focus:border-gold outline-none rounded-[12px] resize-none"
              value={formData.about}
              onChange={e => setFormData({ ...formData, about: e.target.value })}
            />
          </div>

          <div className="p-6 border-2 border-dashed border-divider rounded-[12px] flex flex-col items-center justify-center gap-2 text-neutral-grey active:bg-slate-50 transition-colors">
            <ImageIcon size={24} strokeWidth={1.5} />
            <span className="text-[10px] font-bold uppercase tracking-widest">{t('upload_photo')}</span>
          </div>

          <div className="pt-4">
            <button 
              disabled={!formData.price || !formData.location}
              onClick={() => setStep(3)}
              className="w-full btn-primary bg-gold text-primary-charcoal"
            >
              {t('publish_listing')}
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-6 border border-gold/20">
            <Check size={40} strokeWidth={1} />
          </div>
          <h2 className="text-[24px] mb-2 font-serif text-primary-charcoal">{t('under_review')}</h2>
          <p className="text-[14px] text-neutral-grey px-8 italic mb-8">
            {t('verification_pending')}
          </p>
          <button 
            onClick={() => navigate('/')}
            className="btn-primary bg-primary-charcoal px-8"
          >
            {t('back_to_home')}
          </button>
        </div>
      )}
    </motion.div>
  );
}
