import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Settings, LogOut, ChevronRight, Bell, ArrowLeft, Sun, Moon, Camera, User, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect, ReactNode } from 'react';
import { getProfileByPhone, updateProfile } from '../../services/supabaseService';
import { useTranslation } from '../../lib/useTranslation';

type View = 'main' | 'settings' | 'edit_profile';

export default function CustomerProfile() {
  const navigate = useNavigate();
  const { t, lang } = useTranslation();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [currentView, setCurrentView] = useState<View>('main');
  const [formData, setFormData] = useState({
    name: '',
    avatar_url: ''
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const phone = localStorage.getItem('phoneNumber');
      if (phone) {
        const data = await getProfileByPhone(phone);
        if (data) {
          setProfile(data);
          setFormData({
            name: data.name || '',
            avatar_url: data.avatar_url || ''
          });
        }
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);
  
  const handleLogout = () => {
    localStorage.removeItem('onboarded');
    localStorage.removeItem('userType');
    localStorage.removeItem('phoneNumber');
    navigate('/onboarding');
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    const phone = localStorage.getItem('phoneNumber');
    if (phone) {
      const updates = {
        name: formData.name,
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

  const menuItems = [
    { id: 'notifications', icon: Bell, label: t('notifications'), value: lang === 'kn' ? '2 ಹೊಸದು' : '2 new', path: '/notifications' },
    { id: 'addresses', icon: MapPin, label: t('manage_addresses'), value: profile?.village || (lang === 'kn' ? 'ವಿವರಗಳಿಲ್ಲ' : 'Not set'), path: '/manage-addresses' },
    { id: 'settings', icon: Settings, label: t('account_settings') },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full bg-white dark:bg-[#0A0B0D]">
        <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const renderMainView = () => (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="px-4 py-8"
    >
      {/* Header */}
      <header className="flex flex-col items-center text-center mb-10">
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-full border-2 border-gold p-1 shadow-2xl shadow-gold/10 overflow-hidden bg-white">
            <img 
              src={profile?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.name || 'Customer'}`} 
              className="w-full h-full rounded-full object-cover" 
              alt="Profile" 
            />
          </div>
          <button 
            onClick={() => setCurrentView('edit_profile')}
            className="absolute -bottom-1 -right-1 w-8 h-8 bg-gold text-white rounded-full border-4 border-white flex items-center justify-center active:scale-95 shadow-lg"
          >
            <Camera size={16} />
          </button>
        </div>
        <h2 className="text-[24px] mb-1 font-serif">{profile?.name || 'Customer'}</h2>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest">{profile?.phone_number}</span>
        </div>
        <div className="bg-gold/5 px-4 py-1.5 rounded-full border border-gold/10">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gold">{t('verified_client')}</span>
        </div>
      </header>

      {/* Info Cards */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="bg-primary-charcoal border border-primary-charcoal p-4 rounded-[16px] text-center">
           <div className="text-[18px] font-serif font-bold text-gold">05</div>
           <div className="text-[10px] text-neutral-grey font-bold uppercase tracking-tighter">{t('tasks_posted')}</div>
        </div>
        <div className="luxury-card p-4 rounded-[16px] text-center">
           <div className="text-[18px] font-serif font-bold text-primary-charcoal dark:text-white">4.9</div>
           <div className="text-[10px] text-neutral-grey font-bold uppercase tracking-tighter">{t('rating')}</div>
        </div>
      </div>

      {/* Menu */}
      <div className="space-y-2 mb-12">
        {menuItems.map((item, idx) => (
          <button 
            key={idx} 
            onClick={() => {
              if (item.path) {
                navigate(item.path);
              } else if (item.id === 'settings') {
                setCurrentView('settings');
              }
            }}
            className="luxury-card w-full p-4 flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-[12px] bg-neutral-grey/5 flex items-center justify-center text-neutral-grey group-hover:bg-gold/10 group-hover:text-gold transition-colors">
                <item.icon size={20} />
              </div>
              <div className="text-left">
                <div className="text-[14px] font-bold text-primary-charcoal dark:text-white">{item.label}</div>
                {item.value && <div className="text-[11px] text-neutral-grey">{item.value}</div>}
              </div>
            </div>
            <ChevronRight size={18} className="text-divider group-hover:text-gold" />
          </button>
        ))}
      </div>

      {/* Logout */}
      <button 
        onClick={handleLogout}
        className="w-full h-[56px] rounded-[16px] border border-red-100 dark:border-rose-900/30 flex items-center justify-center gap-2 text-red-500 font-bold text-[14px] hover:bg-red-50 dark:hover:bg-rose-950/20 transition-colors"
      >
        <LogOut size={18} />
        {t('logout')}
      </button>

      <div className="mt-12 text-center">
        <p className="text-[10px] text-neutral-grey/40 uppercase font-black tracking-widest">Local Hands v1.0.4</p>
      </div>
    </motion.div>
  );

  const renderSubView = (title: string, content: ReactNode) => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="px-4 py-8 min-h-[80vh]"
    >
      <header className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => setCurrentView('main')}
          className="w-10 h-10 rounded-full border border-divider flex items-center justify-center text-primary-charcoal dark:text-white active:scale-95 transition-transform"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-[20px] font-serif">{title}</h2>
      </header>

      <div className="space-y-6">
        {content}
      </div>
    </motion.div>
  );

  const settingsContent = (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('theme')}</label>
        <div className="flex gap-3">
          <button 
            onClick={() => { if(theme !== 'light') toggleTheme(); }}
            className={`flex-1 h-[80px] rounded-[20px] border flex flex-col items-center justify-center gap-2 transition-all ${theme === 'light' ? 'bg-primary-charcoal text-white border-primary-charcoal shadow-lg' : 'bg-white dark:bg-[#16191E] border-divider text-neutral-grey'}`}
          >
            <Sun size={24} />
            <span className="text-[12px] font-bold">{t('light_mode')}</span>
          </button>
          <button 
            onClick={() => { if(theme !== 'dark') toggleTheme(); }}
            className={`flex-1 h-[80px] rounded-[20px] border flex flex-col items-center justify-center gap-2 transition-all ${theme === 'dark' ? 'bg-gold text-primary-charcoal border-gold shadow-lg' : 'bg-white dark:bg-[#16191E] border-divider text-neutral-grey'}`}
          >
            <Moon size={24} />
            <span className="text-[12px] font-bold">{t('dark_mode')}</span>
          </button>
        </div>
      </div>
    </div>
  );

  const editProfileContent = (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{t('name')}</label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey" size={20} />
          <input 
            type="text" 
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full h-[56px] bg-[#F8F9FA] dark:bg-[#16191E] rounded-[16px] pl-12 pr-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all dark:text-white"
            placeholder="John Doe"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{lang === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಫೋಟೋ' : 'Profile Photo'}</label>
        <div className="flex items-center gap-4 p-4 bg-[#F8F9FA] dark:bg-[#16191E] rounded-[16px] border border-transparent focus-within:border-gold transition-all">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-divider bg-white flex-shrink-0">
            <img 
              src={formData.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name || 'Customer'}`} 
              className="w-full h-full object-cover" 
              alt="Preview" 
            />
          </div>
          <div className="flex-1">
            <input 
              type="file" 
              accept="image/*"
              id="customer-avatar-upload"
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
              htmlFor="customer-avatar-upload"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#0A0B0D] border border-divider rounded-xl text-[12px] font-bold text-primary-charcoal dark:text-white uppercase tracking-widest cursor-pointer active:scale-95 transition-transform shadow-sm"
            >
              <Camera size={14} />
              {lang === 'kn' ? 'ಗ್ಯಾಲರಿಯಿಂದ ಆಯ್ಕೆಮಾಡಿ' : 'Select from Gallery'}
            </label>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest px-1">{lang === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಫೋಟೋ ಲಿಂಕ್ (ಐಚ್ಛಿಕ)' : 'Profile Photo URL (Optional)'}</label>
        <div className="relative">
          <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey" size={20} />
          <input 
            type="text" 
            value={formData.avatar_url}
            onChange={(e) => setFormData({ ...formData, avatar_url: e.target.value })}
            className="w-full h-[56px] bg-[#F8F9FA] dark:bg-[#16191E] rounded-[16px] pl-12 pr-4 text-[15px] border border-transparent focus:border-gold outline-none transition-all dark:text-white"
            placeholder="https://example.com/photo.jpg"
          />
        </div>
      </div>
      <button 
        onClick={handleSaveProfile}
        disabled={isSaving}
        className="w-full h-[60px] mt-8 bg-primary-charcoal dark:bg-gold text-white dark:text-primary-charcoal rounded-[20px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all disabled:opacity-50"
      >
        {isSaving ? <span className="animate-pulse">{t('saving')}</span> : <><Save size={20} /> {t('save_changes')}</>}
      </button>
    </div>
  );

  return (
    <div className="bg-white dark:bg-[#0A0B0D] min-h-screen">
      <AnimatePresence mode="wait">
        {currentView === 'main' && renderMainView()}
        {currentView === 'settings' && renderSubView(t('account_settings'), settingsContent)}
        {currentView === 'edit_profile' && renderSubView(lang === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ' : 'Edit Profile', editProfileContent)}
      </AnimatePresence>
    </div>
  );
}
