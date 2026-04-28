import { motion, AnimatePresence } from 'motion/react';
import { MapPin, TrendingUp, Briefcase, IndianRupee, Clock, CheckCircle2, ChevronRight, Bell, PlusCircle, X, Phone, MessageSquare, Send, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getProfileByPhone } from '../../services/supabaseService';
import { useTranslation } from '../../lib/useTranslation';

export default function WorkerDashboard() {
  const [profile, setProfile] = useState<any>(null);
  const { t, lang } = useTranslation();
  const [viewingClient, setViewingClient] = useState<any>(null);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [message, setMessage] = useState('');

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

  const stats = [
    { label: t('jobs_today'), value: '04', icon: Briefcase, color: 'text-blue-500' },
    { label: t('earnings'), value: lang === 'kn' ? '₹೨,೪೫೦' : '₹2,450', icon: IndianRupee, color: 'text-emerald-500' },
  ];

  const newRequests = [
    { 
      id: '1', 
      customer: lang === 'kn' ? 'ಸಂಜಯ್ ಗುಪ್ತಾ' : 'Sanjay Gupta', 
      service: lang === 'kn' ? 'ಫ್ಯಾನ್ ರಿಪೇರಿ' : 'Fan Repair', 
      distance: lang === 'kn' ? '೧.೨ ಕಿ.ಮೀ' : '1.2 km', 
      time: lang === 'kn' ? '೧೦ ನಿಮಿಷಗಳ ಹಿಂದೆ' : '10m ago', 
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjay',
      phone: '+91 98989 89898',
      location: 'Andheri West'
    },
    { 
      id: '2', 
      customer: lang === 'kn' ? 'ಮೀರಾ ನಾಯರ್' : 'Meera Nair', 
      service: lang === 'kn' ? 'ಹೊಸ ಸಂಪರ್ಕ' : 'New Connection', 
      distance: lang === 'kn' ? '೩.೫ ಕಿ.ಮೀ' : '3.5 km', 
      time: lang === 'kn' ? '೨೫ ನಿಮಿಷಗಳ ಹಿಂದೆ' : '25m ago', 
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meera',
      phone: '+91 91919 19191',
      location: 'Bandra East'
    },
  ];

  const [showNotifications, setShowNotifications] = useState(false);
  const [viewingNotification, setViewingNotification] = useState<any>(null);

  const notifications = [
    {
      id: 'n1',
      title: lang === 'kn' ? 'ಹೊಸ ಕೆಲಸದ ವಿನಂತಿ' : 'New Job Request',
      message: lang === 'kn' ? 'ರಾಹುಲ್ ಅವರಿಂದ ಪ್ಲಂಬಿಂಗ್ ಕೆಲಸಕ್ಕೆ ವಿನಂತಿ ಬಂದಿದೆ' : 'Rahul requested a plumbing job',
      time: '2m ago',
      client: {
        name: 'Rahul Kumar',
        phone: '+91 88888 77777',
        place: 'Jayanagar, Bangalore',
        work: 'Kitchen Sink Leakage',
        image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul'
      }
    },
    {
      id: 'n2',
      title: lang === 'kn' ? 'ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿದೆ' : 'Payment Received',
      message: lang === 'kn' ? 'ಸುಪ್ರಿಯಾ ಅವರಿಂದ ₹800 ಪಾವತಿಯಾಗಿದೆ' : 'Received ₹800 from Supriya',
      time: '1h ago',
      client: {
        name: 'Supriya Singh',
        phone: '+91 77777 66666',
        place: 'Indiranagar, Bangalore',
        work: 'Fan Installation',
        image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Supriya'
      }
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-6 min-h-screen relative"
    >
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="mb-0.5">{lang === 'kn' ? `ಸುಸ್ವಾಗತ, ${profile?.name || 'ಪ್ರೊ'}` : `Welcome, ${profile?.name || 'Pro'}`}</h2>
          <p className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest">{lang === 'kn' ? 'ನೀವು ಪ್ರಸ್ತುತ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ' : 'You are currently Online'}</p>
        </div>
        <button 
          onClick={() => setShowNotifications(true)}
          className="touch-target relative"
        >
          <Bell size={24} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-gold rounded-full border-2 border-white"></span>
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="luxury-card p-4 space-y-2">
              <div className="flex justify-between items-start">
                <div className={`p-2 rounded-lg bg-slate-50 ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>
              <div>
                <div className="text-[20px] font-serif font-bold text-primary-charcoal">{stat.value}</div>
                <div className="text-[10px] font-bold text-neutral-grey uppercase tracking-widest">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action CTA */}
      <section className="mb-8">
        <Link 
          to="/post"
          className="w-full h-[80px] bg-primary-charcoal rounded-[24px] p-5 flex items-center justify-between group overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 group-hover:scale-110 transition-transform"></div>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 bg-gold/20 rounded-[16px] flex items-center justify-center text-gold">
              <PlusCircle size={24} />
            </div>
            <div>
              <div className="text-white text-[16px] font-bold">{t('show_work')}</div>
              <div className="text-neutral-grey text-[12px] uppercase tracking-widest">{t('work_portfolio')}</div>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white relative z-10">
            <ChevronRight size={20} />
          </div>
        </Link>
      </section>

      {/* New Job Requests */}
      <section className="mb-8">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-[18px]">{lang === 'kn' ? 'ಕೆಲಸದ ವಿನಂತಿಗಳು' : 'Job Requests'}</h3>
          <Link to="/worker/jobs" className="text-[12px] font-bold text-gold uppercase tracking-widest">{t('see_all')}</Link>
        </div>
        <div className="space-y-3">
          {newRequests.map((req) => (
            <div 
              key={req.id} 
              onClick={() => setViewingClient(req)}
              className="luxury-card p-4 flex items-center justify-between group active:scale-[0.98] transition-transform cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/20 shadow-md">
                  <img src={req.image} alt={req.customer} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-[16px] mb-0.5">{req.service}</h4>
                  <p className="text-[13px] text-neutral-grey">{req.customer} • {req.distance}</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-neutral-grey" />
            </div>
          ))}
        </div>
      </section>

      {/* Active Jobs Preview */}
      <section>
        <h3 className="text-[18px] mb-4">{t('on_going_work')}</h3>
        <div className="luxury-card p-6 border-l-4 border-l-gold relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2">
             <span className="gold-badge">{t('in_progress')}</span>
          </div>
          <div className="space-y-4">
            <div>
              <h4 className="text-[18px]">{lang === 'kn' ? 'ಮನೆಯ ಮರು ವೈರಿಂಗ್' : 'House Rewiring'}</h4>
              <p className="text-[13px] text-neutral-grey">A-402, Royal Palms, Goregaon West</p>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-divider">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[12px] font-bold">AK</div>
                <span className="text-[14px]">{lang === 'kn' ? 'ಅನಿಲ್ ಕಪೂರ್' : 'Anil Kapoor'}</span>
              </div>
              <button className="text-[12px] font-bold text-gold uppercase tracking-widest">{t('track_status')}</button>
            </div>
          </div>
        </div>
      </section>

      {/* Client Profile Modal */}
      {viewingClient && (
        <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-10 sm:items-center sm:p-0">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setViewingClient(null)}
            className="fixed inset-0 bg-primary-charcoal/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            className="relative w-full max-w-lg bg-white rounded-[32px] overflow-hidden shadow-2xl p-8 pt-10"
          >
            <button 
              onClick={() => setViewingClient(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-divider flex items-center justify-center text-neutral-grey"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gold/10 mb-4 shadow-xl">
                <img src={viewingClient.image} alt={viewingClient.customer} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-[28px] font-serif mb-1">{viewingClient.customer}</h3>
              <div className="flex items-center gap-2 text-neutral-grey text-[13px] uppercase tracking-widest font-bold">
                <MapPin size={14} className="text-gold" />
                {viewingClient.location}
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-5 bg-[#F7F7F7] rounded-[24px] flex items-center justify-between group">
                <div>
                  <div className="text-[10px] uppercase font-bold text-neutral-grey tracking-[0.2em] mb-1">{t('client_phone')}</div>
                  <div className="text-[18px] font-serif font-bold text-primary-charcoal tracking-tight">{viewingClient.phone}</div>
                </div>
                <a 
                  href={`tel:${viewingClient.phone}`}
                  className="w-12 h-12 bg-white rounded-[16px] flex items-center justify-center text-gold shadow-sm hover:scale-105 transition-transform"
                >
                  <Phone size={24} />
                </a>
              </div>

               <div className="flex gap-4">
                <button 
                  onClick={() => {
                    setViewingClient(null);
                  }}
                  className="flex-1 h-[64px] border border-divider text-rose-500 rounded-[24px] font-bold text-[13px] uppercase tracking-widest flex flex-col items-center justify-center gap-1 hover:bg-rose-50 transition-all"
                >
                  <X size={20} />
                  <span>{t('reject_job')}</span>
                </button>
                <button 
                  onClick={() => {
                    setViewingClient(null);
                  }}
                  className="flex-1 h-[64px] bg-primary-charcoal text-white rounded-[24px] font-bold text-[13px] uppercase tracking-widest flex flex-col items-center justify-center gap-1 shadow-xl hover:bg-black transition-all"
                >
                  <CheckCircle2 size={20} />
                  <span>{t('accept_job')}</span>
                </button>
                <button 
                  onClick={() => {
                    setActiveChat(viewingClient);
                    setViewingClient(null);
                  }}
                  className="flex-1 h-[64px] bg-gold text-primary-charcoal rounded-[24px] font-bold text-[13px] uppercase tracking-widest flex flex-col items-center justify-center gap-1 shadow-xl hover:bg-gold/80 transition-all"
                >
                  <MessageSquare size={20} />
                  <span>{t('chat')}</span>
                </button>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <div className="w-12 h-1 bg-divider rounded-full"></div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Mock Chat Modal */}
      <AnimatePresence>
        {activeChat && (
          <div className="fixed inset-0 z-[60] flex flex-col bg-white">
            <header className="h-[70px] border-b border-divider flex items-center px-4 gap-3 bg-white">
              <button 
                onClick={() => setActiveChat(null)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-primary-charcoal"
              >
                <ArrowLeft size={24} />
              </button>
              <div className="w-10 h-10 rounded-full overflow-hidden border border-divider">
                <img src={activeChat.image} className="w-full h-full object-cover" alt={activeChat.customer} />
              </div>
              <div className="flex-1">
                <div className="text-[15px] font-bold">{activeChat.customer || activeChat.name}</div>
                <div className="text-[11px] text-emerald-500 font-bold uppercase tracking-widest">Online</div>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              <div className="max-w-[80%] bg-white p-3 rounded-[16px] rounded-tl-none shadow-sm text-[14px]">
                {lang === 'kn' ? 'ನಮಸ್ಕಾರ, ನೀವು ಯಾವಾಗ ಬರಬಹುದು?' : 'Hello, when can you come?'}
              </div>
              <div className="text-center">
                <span className="text-[10px] text-neutral-grey uppercase tracking-widest">{t('today')}</span>
              </div>
            </div>

            <footer className="p-4 bg-white border-t border-divider">
              <div className="relative">
                <input 
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full h-[50px] bg-slate-50 rounded-full pl-6 pr-14 outline-none focus:bg-slate-100 transition-all"
                />
                <button className="absolute right-1 top-1 w-10 h-10 bg-primary-charcoal text-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform">
                  <Send size={18} />
                </button>
              </div>
            </footer>
          </div>
        )}
      </AnimatePresence>

      <NotificationsModal 
        isOpen={showNotifications} 
        onClose={() => setShowNotifications(false)} 
        notifications={notifications}
        onShowInfo={(client) => {
          setViewingNotification(client);
          setShowNotifications(false);
        }}
        t={t}
      />

      <ClientInfoModal 
        client={viewingNotification}
        onClose={() => setViewingNotification(null)}
        t={t}
      />
    </motion.div>
  );
}

function NotificationsModal({ isOpen, onClose, notifications, onShowInfo, t }: { isOpen: boolean, onClose: () => void, notifications: any[], onShowInfo: (client: any) => void, t: any }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="fixed inset-0 bg-primary-charcoal/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-md bg-white rounded-[32px] overflow-hidden shadow-2xl p-6"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-[20px] font-serif">{t('notifications')}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full border border-divider flex items-center justify-center text-neutral-grey">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {notifications.map((n) => (
            <div key={n.id} className="p-4 border border-divider rounded-[20px] space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-[15px]">{n.title}</div>
                  <div className="text-[13px] text-neutral-grey">{n.message}</div>
                </div>
                <div className="text-[10px] text-neutral-grey uppercase tracking-widest">{n.time}</div>
              </div>
              <div className="flex gap-2">
                <a 
                  href={`tel:${n.client.phone}`}
                  className="flex-1 h-10 bg-slate-50 rounded-xl flex items-center justify-center gap-2 text-[12px] font-bold uppercase tracking-widest text-primary-charcoal hover:bg-slate-100 transition-colors"
                >
                  <Phone size={14} />
                  {t('call')}
                </a>
                <button 
                  onClick={() => onShowInfo(n.client)}
                  className="flex-1 h-10 bg-gold/10 rounded-xl flex items-center justify-center gap-2 text-[12px] font-bold uppercase tracking-widest text-gold hover:bg-gold/20 transition-colors"
                >
                  <Briefcase size={14} />
                  {t('information')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function ClientInfoModal({ client, onClose, t }: { client: any, onClose: () => void, t: any }) {
  if (!client) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="fixed inset-0 bg-primary-charcoal/60 backdrop-blur-md"
      />
      <motion.div 
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        className="relative w-full max-w-sm bg-white rounded-[32px] overflow-hidden shadow-2xl p-8"
      >
        <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 rounded-full border border-divider flex items-center justify-center text-neutral-grey">
          <X size={20} />
        </button>

        <div className="flex flex-col items-center text-center mb-8 pt-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gold/10 mb-4 shadow-lg">
            <img src={client.image} alt={client.name} className="w-full h-full object-cover" />
          </div>
          <h3 className="text-[24px] font-serif mb-1">{client.name}</h3>
          <div className="text-[12px] text-neutral-grey font-bold uppercase tracking-[0.2em]">{client.work}</div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
            <div className="w-10 h-10 rounded-xl bg-white border border-divider flex items-center justify-center text-gold">
              <Phone size={18} />
            </div>
            <div>
              <div className="text-[10px] text-neutral-grey uppercase tracking-widest font-bold">{t('phone_number')}</div>
              <div className="text-[15px] font-bold">{client.phone}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
            <div className="w-10 h-10 rounded-xl bg-white border border-divider flex items-center justify-center text-gold">
              <MapPin size={18} />
            </div>
            <div>
              <div className="text-[10px] text-neutral-grey uppercase tracking-widest font-bold">{t('place')}</div>
              <div className="text-[15px] font-bold">{client.place}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
            <div className="w-10 h-10 rounded-xl bg-white border border-divider flex items-center justify-center text-gold">
              <Briefcase size={18} />
            </div>
            <div>
              <div className="text-[10px] text-neutral-grey uppercase tracking-widest font-bold">{t('work_detail')}</div>
              <div className="text-[15px] font-bold">{client.work}</div>
            </div>
          </div>
        </div>

        <a 
          href={`tel:${client.phone}`}
          className="w-full h-[56px] mt-8 bg-primary-charcoal text-white rounded-[16px] font-bold uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all"
        >
          <Phone size={20} />
          {t('call_client')}
        </a>
      </motion.div>
    </div>
  );
}
