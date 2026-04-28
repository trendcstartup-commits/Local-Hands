import { motion, AnimatePresence } from 'motion/react';
import { User, ShieldCheck, Star, MapPin, Briefcase, Settings, LogOut, ChevronRight, Award, ArrowLeft, Save, Moon, Sun, FileText, CreditCard, Phone, Smartphone, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect, ReactNode } from 'react';
import { getProfileByPhone, updateProfile } from '../../services/supabaseService';
import { useTranslation } from '../../lib/useTranslation';

type View = 'main' | 'business' | 'work_area' | 'verification' | 'settings';

export default function WorkerProfile() {
  const navigate = useNavigate();
  const { t, lang } = useTranslation();
  const [profile, setProfile] = useState<any>(null);
  const [currentView, setCurrentView] = useState<View>('main');
  const [isSaving, setIsSaving] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });

  // Form states
  const [formData, setFormData] = useState({
    skills: '',
    rates: '',
    district: '',
    taluk: '',
    village: '',
    aadhar: '',
    phone: '',
    pan_voter: '',
    avatar_url: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const phone = localStorage.getItem('phoneNumber');
      if (phone) {
        const data = await getProfileByPhone(phone);
        if (data) {
          setProfile(data);
          setFormData({
            skills: data.skills?.join(', ') || data.custom_skill || '',
            rates: data.base_fee || '',
            district: data.district || '',
            taluk: data.taluk || '',
            village: data.village || '',
            aadhar: data.aadhar_number || '',
            phone: data.phone_number || phone || '',
            pan_voter: data.pan_voter_id || '',
            avatar_url: data.avatar_url || ''
          });
        }
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    const phone = localStorage.getItem('phoneNumber');
    if (phone) {
      const updates = {
        custom_skill: formData.skills,
        base_fee: formData.rates,
        district: formData.district,
        taluk: formData.taluk,
        village: formData.village,
        aadhar_number: formData.aadhar,
        phone_number: formData.phone,
        pan_voter_id: formData.pan_voter,
        avatar_url: formData.avatar_url
      };
      const success = await updateProfile(phone, updates);
      if (success) {
        setProfile({ ...profile, ...updates });
        // Notify other components (like Navbar)
        window.dispatchEvent(new Event('profileUpdated'));
        setTimeout(() => {
          setIsSaving(false);
          setCurrentView('main');
        }, 800);
      } else {
        setIsSaving(false);
        alert(lang === 'kn' ? 'ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ನಂತರ ಪ್ರಯತ್ನಿಸಿ.' : 'Failed to update profile. Please try again.');
      }
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    // In a real app we'd apply classes to document.documentElement
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const menuItems = [
    { id: 'business', label: t('business_profile'), icon: User, desc: t('edit_skills_rates') },
    { id: 'work_area', label: t('work_area'), icon: MapPin, desc: t('edit_work_area') },
    { id: 'verification', label: t('verification'), icon: ShieldCheck, desc: t('identity_docs') },
    { id: 'settings', label: t('account_settings'), icon: Settings, desc: t('app_preferences') },
  ];

  const renderMainView = () => (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <header className="flex flex-col items-center text-center mb-10">
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-full border-2 border-gold p-1 shadow-2xl shadow-gold/10 overflow-hidden bg-white">
            <img 
              src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.name || 'Pro'}`} 
              className="w-full h-full rounded-full object-cover" 
              alt="Profile" 
            />
          </div>
          <button 
            onClick={() => setCurrentView('business')}
            className="absolute -bottom-1 -right-1 w-8 h-8 bg-gold text-white rounded-full border-4 border-white flex items-center justify-center active:scale-90 transition-transform"
          >
            <Award size={16} />
          </button>
        </div>
        <h2 className="text-[24px] mb-1">{profile?.name || (lang === 'kn' ? 'ವೃತ್ತಿಪರ' : 'Professional')}</h2>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest">
            {profile?.skills?.[0] || profile?.custom_skill || (lang === 'kn' ? 'ವೃತ್ತಿಪರ' : 'Professional')}
          </span>
          <div className="w-1 h-1 bg-divider rounded-full"></div>
          <div className="flex items-center gap-1">
            <Star size={12} className="text-gold fill-gold" />
            <span className="text-[12px] font-bold">4.8</span>
          </div>
        </div>
        <div className="gold-badge">{t('top_pro')}</div>
      </header>

      <div className="grid grid-cols-3 gap-2 mb-10">
        <div className="bg-white border border-divider p-4 rounded-[16px] text-center">
           <div className="text-[18px] font-serif font-bold text-primary-charcoal">142</div>
           <div className="text-[10px] text-neutral-grey font-bold uppercase tracking-tighter">{lang === 'kn' ? 'ಕೆಲಸಗಳು' : 'Jobs'}</div>
        </div>
        <div className="bg-white border border-divider p-4 rounded-[16px] text-center">
           <div className="text-[18px] font-serif font-bold text-primary-charcoal">{profile?.experience || '5'}</div>
           <div className="text-[10px] text-neutral-grey font-bold uppercase tracking-tighter">{lang === 'kn' ? 'ಅನುಭವ' : 'Exp.'}</div>
        </div>
        <div className="bg-white border border-divider p-4 rounded-[16px] text-center">
           <div className="text-[18px] font-serif font-bold text-primary-charcoal">4.8</div>
           <div className="text-[10px] text-neutral-grey font-bold uppercase tracking-tighter">{t('rating')}</div>
        </div>
      </div>

      <section className="space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button 
              key={item.id} 
              onClick={() => setCurrentView(item.id as View)}
              className="w-full luxury-card p-4 flex items-center justify-between active:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-[12px] flex items-center justify-center text-primary-charcoal">
                  <Icon size={20} />
                </div>
                <div className="text-left">
                  <div className="text-[15px] font-bold leading-tight">{item.label}</div>
                  <div className="text-[12px] text-neutral-grey font-light">{item.desc}</div>
                </div>
              </div>
              <ChevronRight size={20} className="text-neutral-grey/50" />
            </button>
          );
        })}

        <button 
          onClick={handleLogout}
          className="w-full h-[56px] mt-6 border border-divider text-rose-500 font-bold text-[14px] uppercase tracking-widest rounded-[16px] flex items-center justify-center gap-2 hover:bg-rose-50 transition-colors"
        >
          <LogOut size={18} /> {t('logout')}
        </button>
      </section>
    </motion.div>
  );

  const renderSubView = (title: string, content: ReactNode) => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="min-h-[80vh]"
    >
      <header className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => setCurrentView('main')}
          className="w-10 h-10 rounded-full border border-divider flex items-center justify-center text-primary-charcoal active:scale-95 transition-transform"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-[20px] font-serif">{title}</h2>
      </header>

      <div className="space-y-6">
        {content}
      </div>

      <div className="mt-12">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="w-full h-[60px] bg-primary-charcoal text-white rounded-[20px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all disabled:opacity-50"
        >
          {isSaving ? <span className="animate-pulse">{t('saving')}</span> : <><Save size={20} /> {t('save_changes')}</>}
        </button>
      </div>
    </motion.div>
  );

  const businessContent = (
    <>
      <div className="space-y-2">
        <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{lang === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಫೋಟೋ' : 'Profile Photo'}</label>
        <div className="flex items-center gap-4 p-4 bg-[#F8F9FA] rounded-[16px] border border-transparent focus-within:border-gold transition-all">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-divider bg-white flex-shrink-0">
            <img 
              src={formData.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name || 'Pro'}`} 
              className="w-full h-full object-cover" 
              alt="Preview" 
            />
          </div>
          <div className="flex-1">
            <input 
              type="file" 
              accept="image/*"
              id="worker-avatar-upload"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setFormData({ ...formData, avatar_url: reader.result as string });
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
            <label 
              htmlFor="worker-avatar-upload"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-divider rounded-xl text-[12px] font-bold text-primary-charcoal uppercase tracking-widest cursor-pointer active:scale-95 transition-transform shadow-sm"
            >
              <Camera size={14} />
              {lang === 'kn' ? 'ಗ್ಯಾಲರಿಯಿಂದ ಆಯ್ಕೆಮಾಡಿ' : 'Select from Gallery'}
            </label>
            <p className="text-[10px] text-neutral-grey mt-1">{lang === 'kn' ? 'ಗರಿಷ್ಠ 2MB ಜೆಪಿಜಿ ಅಥವಾ ಪಿಎನ್‌ಜಿ' : 'Max 2MB JPG or PNG'}</p>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{lang === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಫೋಟೋ ಲಿಂಕ್ (ಐಚ್ಛಿಕ)' : 'Profile Photo URL (Optional)'}</label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey" size={20} />
          <input 
            type="text" 
            value={formData.avatar_url}
            onChange={(e) => setFormData({ ...formData, avatar_url: e.target.value })}
            className="w-full h-[56px] bg-[#F8F9FA] rounded-[16px] pl-12 pr-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all"
            placeholder="https://example.com/photo.jpg"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('skills_name')}</label>
        <div className="relative">
          <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey" size={20} />
          <input 
            type="text" 
            value={formData.skills}
            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            className="w-full h-[56px] bg-[#F8F9FA] rounded-[16px] pl-12 pr-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all"
            placeholder={t('enter_specialty')}
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('rates')} (₹)</label>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey font-serif font-bold">₹</div>
          <input 
            type="number" 
            value={formData.rates}
            onChange={(e) => setFormData({ ...formData, rates: e.target.value })}
            className="w-full h-[56px] bg-[#F8F9FA] rounded-[16px] pl-10 pr-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all"
            placeholder="500"
          />
        </div>
      </div>
    </>
  );

  const workAreaContent = (
    <>
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('district')}</label>
          <input 
            type="text" 
            value={formData.district}
            onChange={(e) => setFormData({ ...formData, district: e.target.value })}
            className="w-full h-[56px] bg-[#F8F9FA] rounded-[16px] px-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all"
            placeholder={t('enter_district')}
          />
        </div>
        <div className="space-y-2">
          <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('taluk')}</label>
          <input 
            type="text" 
            value={formData.taluk}
            onChange={(e) => setFormData({ ...formData, taluk: e.target.value })}
            className="w-full h-[56px] bg-[#F8F9FA] rounded-[16px] px-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all"
            placeholder={t('enter_taluk')}
          />
        </div>
        <div className="space-y-2">
          <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('village')}</label>
          <input 
            type="text" 
            value={formData.village}
            onChange={(e) => setFormData({ ...formData, village: e.target.value })}
            className="w-full h-[56px] bg-[#F8F9FA] rounded-[16px] px-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all"
            placeholder={t('enter_village')}
          />
        </div>
      </div>
    </>
  );

  const verificationContent = (
    <>
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('aadhar_number')}</label>
          <div className="relative">
            <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey" size={20} />
            <input 
              type="text" 
              maxLength={12}
              value={formData.aadhar}
              onChange={(e) => setFormData({ ...formData, aadhar: e.target.value })}
              className="w-full h-[56px] bg-[#F8F9FA] rounded-[16px] pl-12 pr-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all"
              placeholder="1234 5678 9012"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('phone_number')}</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey" size={20} />
            <input 
              type="text" 
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full h-[56px] bg-[#F8F9FA] rounded-[16px] pl-12 pr-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all"
              placeholder="+91 98765 43210"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('pan_card')} / {t('voter_id')}</label>
          <div className="relative">
            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey" size={20} />
            <input 
              type="text" 
              value={formData.pan_voter}
              onChange={(e) => setFormData({ ...formData, pan_voter: e.target.value })}
              className="w-full h-[56px] bg-[#F8F9FA] rounded-[16px] pl-12 pr-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all"
              placeholder="ABCDE1234F"
            />
          </div>
        </div>
      </div>
    </>
  );

  const settingsContent = (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('theme')}</label>
        <div className="flex gap-3">
          <button 
            onClick={() => { if(theme !== 'light') toggleTheme(); }}
            className={`flex-1 h-[80px] rounded-[20px] border flex flex-col items-center justify-center gap-2 transition-all ${theme === 'light' ? 'bg-primary-charcoal text-white border-primary-charcoal shadow-lg' : 'bg-white border-divider text-neutral-grey'}`}
          >
            <Sun size={24} />
            <span className="text-[12px] font-bold">{t('light_mode')}</span>
          </button>
          <button 
            onClick={() => { if(theme !== 'dark') toggleTheme(); }}
            className={`flex-1 h-[80px] rounded-[20px] border flex flex-col items-center justify-center gap-2 transition-all ${theme === 'dark' ? 'bg-gold text-primary-charcoal border-gold shadow-lg' : 'bg-white border-divider text-neutral-grey'}`}
          >
            <Moon size={24} />
            <span className="text-[12px] font-bold">{t('dark_mode')}</span>
          </button>
        </div>
      </div>
    </div>
  );

  const handleLogout = () => {
    localStorage.removeItem('onboarded');
    localStorage.removeItem('userType');
    localStorage.removeItem('phoneNumber');
    navigate('/onboarding');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-8 pb-24"
    >
      <AnimatePresence mode="wait">
        {currentView === 'main' && renderMainView()}
        {currentView === 'business' && renderSubView(t('business_profile'), businessContent)}
        {currentView === 'work_area' && renderSubView(t('work_area'), workAreaContent)}
        {currentView === 'verification' && renderSubView(t('verification'), verificationContent)}
        {currentView === 'settings' && renderSubView(t('account_settings'), settingsContent)}
      </AnimatePresence>
    </motion.div>
  );
}

