import { Link, useLocation } from 'react-router-dom';
import { Home, Search, PlusCircle, User, Briefcase, IndianRupee, Bell, Settings, LayoutGrid, Users, Activity, Link2 } from 'lucide-react';
import { useTranslation } from '../lib/useTranslation';
import { useState, useEffect } from 'react';
import { getProfileByPhone } from '../services/supabaseService';

export default function Navbar() {
  const location = useLocation();
  const { t, lang } = useTranslation();
  const userType = localStorage.getItem('userType') || 'customer';
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);

  useEffect(() => {
    const fetchPhoto = async () => {
      if (userType === 'admin') {
        const photo = localStorage.getItem('adminPhoto');
        setProfilePhoto(photo);
      } else {
        const phone = localStorage.getItem('phoneNumber');
        if (phone) {
          const profile = await getProfileByPhone(phone);
          if (profile?.avatar_url) {
            setProfilePhoto(profile.avatar_url);
          }
        }
      }
    };
    fetchPhoto();

    // Listen for custom event to refresh photo
    const handleProfileUpdate = () => {
      fetchPhoto();
    };

    window.addEventListener('profileUpdated', handleProfileUpdate);
    return () => window.removeEventListener('profileUpdated', handleProfileUpdate);
  }, [userType, location.pathname]);

  const customerNav = [
    { name: t('home'), path: '/', icon: Home },
    { name: t('marketplace'), path: '/tasks', icon: Search },
    { name: t('profile'), path: '/profile', icon: User },
  ];

  const workerNav = [
    { name: t('home'), path: '/worker/dashboard', icon: Home },
    { name: t('show_work'), path: '/post', icon: PlusCircle },
    { name: lang === 'kn' ? 'ಉದ್ಯೋಗಗಳು' : 'Jobs', path: '/worker/jobs', icon: Briefcase },
    { name: lang === 'kn' ? 'ಗಳಿಕೆ' : 'Earnings', path: '/worker/earnings', icon: IndianRupee },
    { name: t('profile'), path: '/worker/profile', icon: User },
  ];

  const adminNav = [
    { name: lang === 'kn' ? 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Dashboard', path: '/admin/dashboard', icon: LayoutGrid },
    { name: lang === 'kn' ? 'ಬಳಕೆದಾರರು' : 'Users', path: '/admin/users', icon: Users },
    { name: lang === 'kn' ? 'ಸಂಪರ್ಕಗಳು' : 'Connections', path: '/admin/connections', icon: Link2 },
    { name: t('profile'), path: '/worker/profile', icon: Settings },
  ];

  const navItems = userType === 'worker' ? workerNav : userType === 'admin' ? adminNav : customerNav;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[360px] h-16 bg-white border-t border-[#EAEAEA] flex justify-around items-center px-4 z-[100] shadow-2xl">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        const isProfile = item.name === t('profile') || item.name === (lang === 'kn' ? 'ಪ್ರೊಫೈಲ್' : 'Profile');
        
        return (
          <Link
            key={item.name}
            to={item.path}
            className="flex flex-col items-center justify-center gap-1 touch-target w-full"
          >
            {isProfile && profilePhoto ? (
              <div className={`w-6 h-6 rounded-full overflow-hidden border ${isActive ? 'border-gold' : 'border-divider'}`}>
                <img src={profilePhoto} className="w-full h-full object-cover" alt="Profile" />
              </div>
            ) : (
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 2}
                className={isActive ? 'text-gold' : 'text-neutral-grey'}
              />
            )}
            <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-gold' : 'text-neutral-grey/60'}`}>
              {item.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
