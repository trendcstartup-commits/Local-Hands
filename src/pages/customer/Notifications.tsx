import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, User, Clock, BellOff, Phone, Zap, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useTranslation } from '../../lib/useTranslation';
import { getJobRequestsForCustomer, getProfileByPhone, JobRequest, UserProfile } from '../../services/supabaseService';

export default function CustomerNotifications() {
  const navigate = useNavigate();
  const { t, lang } = useTranslation();
  const [notifications, setNotifications] = useState<(JobRequest & { worker?: UserProfile })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      const phone = localStorage.getItem('phoneNumber');
      if (phone) {
        const jobs = await getJobRequestsForCustomer(phone);
        if (jobs) {
          const jobsWithProfiles = await Promise.all(
            jobs.map(async (job) => {
              const worker = await getProfileByPhone(job.worker_phone);
              return { ...job, worker };
            })
          );
          setNotifications(jobsWithProfiles);
        }
      }
      setLoading(false);
    };
    fetchNotifications();
  }, []);

  const getStatusText = (status: string) => {
    switch (status) {
      case 'accepted': return lang === 'kn' ? 'ವಿನಂತಿಯನ್ನು ಒಪ್ಪಿಕೊಂಡಿದ್ದಾರೆ' : 'Accepted your request';
      case 'rejected': return lang === 'kn' ? 'ವಿನಂತಿಯನ್ನು ತಿರಸ್ಕರಿಸಿದ್ದಾರೆ' : 'Declined your request';
      case 'completed': return lang === 'kn' ? 'ಕೆಲಸ ಪೂರ್ಣಗೊಳಿಸಿದ್ದಾರೆ' : 'Completed the job';
      default: return lang === 'kn' ? 'ವಿನಂತಿ ಕಾಯುತ್ತಿದೆ' : 'Request pending';
    }
  };

  const getTimeAgo = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) return lang === 'kn' ? `${diffDays} ದಿನಗಳ ಹಿಂದೆ` : `${diffDays}d ago`;
    if (diffHours > 0) return lang === 'kn' ? `${diffHours} ಗಂಟೆ ಹಿಂದೆ` : `${diffHours}h ago`;
    return lang === 'kn' ? `${diffMins} ನಿಮಿಷಗಳ ಹಿಂದೆ` : `${diffMins}m ago`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white min-h-screen px-4 py-8"
    >
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full border border-divider flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-[20px]">{t('notifications')}</h1>
      </header>

      <div className="space-y-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
             <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
             <p className="text-[12px] text-neutral-grey font-bold uppercase tracking-widest">{t('searching')}</p>
          </div>
        ) : notifications.length > 0 ? (
          notifications.map((n) => (
            <div key={n.id} className={`luxury-card p-4 flex gap-4 ${n.status === 'accepted' ? 'bg-emerald-50/30 border-emerald-100' : 'bg-slate-50/50'}`}>
              <div className="relative">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-divider shadow-sm bg-white flex items-center justify-center">
                  {n.worker?.avatar_url ? (
                    <img 
                      src={n.worker.avatar_url} 
                      alt={n.worker.name} 
                      className="w-full h-full object-cover" 
                    />
                  ) : n.worker?.name ? (
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${n.worker.name}`} 
                      alt={n.worker.name} 
                      className="w-full h-full object-cover" 
                    />
                  ) : (
                    <User size={24} className="text-neutral-grey" />
                  )}
                </div>
                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center ${
                  n.status === 'accepted' ? 'bg-emerald-500 text-white' : 
                  n.status === 'rejected' ? 'bg-rose-500 text-white' : 
                  'bg-gold text-white'
                }`}>
                  {n.status === 'accepted' ? <CheckCircle2 size={10} /> : 
                   n.status === 'rejected' ? <XCircle size={10} /> : 
                   <Clock size={10} />}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-[14px] font-bold text-primary-charcoal">{n.worker?.name || 'Professional'}</h4>
                  <span className="text-[10px] text-neutral-grey font-medium flex items-center gap-1">
                    <Clock size={10} />
                    {getTimeAgo(n.created_at)}
                  </span>
                </div>
                <p className="text-[13px] text-neutral-grey leading-tight mb-3">
                  <span className={`${n.status === 'accepted' ? 'text-emerald-600' : n.status === 'rejected' ? 'text-rose-600' : 'text-gold'} font-bold`}>
                    {getStatusText(n.status)}
                  </span> {lang === 'kn' ? 'ನಿಮ್ಮ' : 'your'} <span className="font-bold text-primary-charcoal">{n.service_type}</span>.
                </p>
                <div className="flex gap-2">
                  {n.status === 'accepted' && (
                    <a 
                      href={`tel:${n.worker_phone}`}
                      className="text-[11px] font-bold text-white uppercase tracking-widest px-4 py-1.5 bg-emerald-600 rounded-full flex items-center gap-2 shadow-sm active:scale-95 transition-transform"
                    >
                      <Phone size={12} fill="currentColor" />
                      {t('call_now')}
                    </a>
                  )}
                  <button 
                    onClick={() => navigate(`/tasks`)}
                    className="text-[11px] font-bold text-neutral-grey uppercase tracking-widest px-3 py-1.5 border border-divider rounded-full bg-white active:bg-slate-50 transition-colors"
                  >
                    {t('details')}
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-neutral-grey/5 rounded-full flex items-center justify-center text-neutral-grey mb-4">
              <BellOff size={24} />
            </div>
            <p className="text-neutral-grey italic">{t('no_notifications')}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
