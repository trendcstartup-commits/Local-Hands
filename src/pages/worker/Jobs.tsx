import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { MapPin, Clock, Check, X, Phone, MessageSquare, ChevronRight, ArrowLeft, Send } from 'lucide-react';
import { useTranslation } from '../../lib/useTranslation';

export default function WorkerJobs() {
  const { t, lang } = useTranslation();
  const [activeTab, setActiveTab] = useState<'requests' | 'active' | 'completed'>('requests');
  const [viewingClient, setViewingClient] = useState<any>(null);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [message, setMessage] = useState('');

  const [pendingRequests, setPendingRequests] = useState([
    { 
      id: '1', 
      customer: lang === 'kn' ? 'ರಾಹುಲ್ ಖನ್ನಾ' : 'Rahul Khanna', 
      service: lang === 'kn' ? 'ಎಸಿ ಅಳವಡಿಕೆ' : 'AC Installation', 
      location: 'Juhu Tara Rd', 
      price: lang === 'kn' ? '₹೧೨೦೦' : '₹1200', 
      time: lang === 'kn' ? '೧೪:೦೦ ಇಂದು' : '14:00 Today', 
      distance: lang === 'kn' ? '೨.೫ ಕಿ.ಮೀ' : '2.5 km', 
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
      phone: '+91 98765 43210'
    },
    { 
      id: '2', 
      customer: lang === 'kn' ? 'ಪ್ರಿಯಾ ವರ್ಮಾ' : 'Priya Verma', 
      service: lang === 'kn' ? 'ಸಾಕೆಟ್ ರಿಪೇರಿ' : 'Socket Repair', 
      location: 'Lokhandwala', 
      price: lang === 'kn' ? '₹೪೫೦' : '₹450', 
      time: lang === 'kn' ? 'ತಕ್ಷಣ' : 'ASAP', 
      distance: lang === 'kn' ? '೦.೮ ಕಿ.ಮೀ' : '0.8 km', 
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      phone: '+91 87654 32109'
    },
  ]);

  const [activeJobs, setActiveJobs] = useState<any[]>([]);

  const handleAccept = (id: string) => {
    const job = pendingRequests.find(r => r.id === id);
    if (job) {
      setPendingRequests(prev => prev.filter(r => r.id !== id));
      setActiveJobs(prev => [...prev, job]);
      setActiveTab('active');
    }
  };

  const handleReject = (id: string) => {
    setPendingRequests(prev => prev.filter(r => r.id !== id));
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-6 min-h-screen"
    >
      <header className="mb-8">
        <h2 className="mb-1">{t('my_work')}</h2>
        <p className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest">{t('manage_schedule')}</p>
      </header>

      {/* Tabs */}
      <div className="flex border-b border-divider mb-6">
        {[
          { id: 'requests', label: t('requests') },
          { id: 'active', label: t('active') },
          { id: 'completed', label: t('completed') }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-3 text-[11px] font-bold uppercase tracking-widest transition-all relative ${
              activeTab === tab.id ? 'text-primary-charcoal' : 'text-neutral-grey'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div layoutId="jobTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
            )}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {activeTab === 'requests' && pendingRequests.map((req) => (
          <div key={req.id} className="luxury-card p-5 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-[18px] mb-1">{req.service}</h4>
                <div className="flex items-center gap-1.5 text-neutral-grey">
                  <MapPin size={12} className="text-gold" />
                  <span className="text-[13px]">{req.location} • {req.distance}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[18px] font-serif font-bold text-gold">{req.price}</div>
                <div className="text-[10px] font-bold text-neutral-grey uppercase tracking-widest">{t('incentive')}</div>
              </div>
            </div>

            <div 
              className="flex items-center gap-4 py-4 border-y border-divider cursor-pointer active:opacity-60 transition-opacity"
              onClick={() => setViewingClient(req)}
            >
               <div className="w-10 h-10 rounded-full overflow-hidden border border-divider">
                 <img src={req.image} alt={req.customer} className="w-full h-full object-cover" />
               </div>
               <div className="flex-1">
                 <div className="text-[14px] font-bold flex items-center justify-between">
                   {req.customer}
                   <ChevronRight size={14} className="text-neutral-grey" />
                 </div>
                 <div className="text-[12px] text-neutral-grey flex items-center gap-1">
                   <Clock size={12} /> {req.time}
                 </div>
               </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => handleReject(req.id)}
                className="flex-1 h-[44px] border border-divider rounded-[12px] text-rose-500 font-bold text-[13px] hover:bg-rose-50 transition-colors flex items-center justify-center gap-2"
              >
                <X size={18} /> {t('reject_job')}
              </button>
              <button 
                onClick={() => handleAccept(req.id)}
                className="flex-1 h-[44px] bg-primary-charcoal text-white rounded-[12px] font-bold text-[13px] hover:bg-black transition-colors flex items-center justify-center gap-2"
              >
                <Check size={18} /> {t('accept_job')}
              </button>
            </div>
          </div>
        ))}

        {activeTab === 'active' && activeJobs.length > 0 && activeJobs.map((req) => (
          <div key={req.id} className="luxury-card p-5 space-y-6">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest mb-2">
                <CheckCircle2 size={12} /> {lang === 'kn' ? 'ಸಕ್ರಿಯ' : 'Active'}
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-[18px] mb-1">{req.service}</h4>
                <div className="flex items-center gap-1.5 text-neutral-grey">
                  <MapPin size={12} className="text-gold" />
                  <span className="text-[13px]">{req.location}</span>
                </div>
              </div>
              <div className="text-[18px] font-serif font-bold text-gold">{req.price}</div>
            </div>
            <div className="flex items-center gap-4 py-4 border-t border-divider">
               <div className="w-10 h-10 rounded-full overflow-hidden border border-divider">
                 <img src={req.image} alt={req.customer} className="w-full h-full object-cover" />
               </div>
               <div className="flex-1">
                 <div className="text-[14px] font-bold">{req.customer}</div>
                 <div className="text-[12px] text-neutral-grey tracking-tight">{req.phone}</div>
               </div>
               <div className="flex items-center gap-2">
                 <button 
                   onClick={() => setActiveChat(req)}
                   className="w-10 h-10 rounded-full bg-primary-charcoal text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                 >
                   <MessageSquare size={18} />
                 </button>
                 <a href={`tel:${req.phone}`} className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                   <Phone size={18} />
                 </a>
               </div>
            </div>
          </div>
        ))}

        {activeTab === 'requests' && pendingRequests.length === 0 && (
          <div className="text-center py-20">
            <Clock size={40} className="mx-auto text-divider mb-4" />
            <p className="text-neutral-grey italic font-light">{lang === 'kn' ? 'ಯಾವುದೇ ಹೊಸ ವಿನಂತಿಗಳಿಲ್ಲ' : 'No new requests'}</p>
          </div>
        )}

        {activeTab === 'active' && activeJobs.length === 0 && (
          <div className="text-center py-20">
            <Briefcase size={40} className="mx-auto text-divider mb-4" />
            <p className="text-neutral-grey italic font-light">{t('no_jobs')}</p>
          </div>
        )}

        {activeTab === 'completed' && (
          <div className="text-center py-20">
            <CheckCircle2 size={40} className="mx-auto text-divider mb-4" />
            <p className="text-neutral-grey italic font-light">{t('job_history_empty')}</p>
          </div>
        )}
      </div>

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
                    handleReject(viewingClient.id);
                    setViewingClient(null);
                  }}
                  className="flex-1 h-[64px] border border-divider text-rose-500 rounded-[24px] font-bold text-[13px] uppercase tracking-widest flex flex-col items-center justify-center gap-1 hover:bg-rose-50 transition-all"
                >
                  <X size={20} />
                  <span>{t('reject_job')}</span>
                </button>
                <button 
                  onClick={() => {
                    handleAccept(viewingClient.id);
                    setViewingClient(null);
                  }}
                  className="flex-1 h-[64px] bg-primary-charcoal text-white rounded-[24px] font-bold text-[13px] uppercase tracking-widest flex flex-col items-center justify-center gap-1 shadow-xl hover:bg-black transition-all"
                >
                  <Check size={20} />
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
                <div className="text-[15px] font-bold">{activeChat.customer}</div>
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
    </motion.div>
  );
}

function Briefcase({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function CheckCircle2({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
