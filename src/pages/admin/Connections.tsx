import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Link as LinkIcon, 
  User, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Phone,
  Zap,
  MoreVertical,
  Calendar
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllJobRequests, getAllProfiles, UserProfile, JobRequest } from '../../services/supabaseService';

export default function AdminConnections() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState<JobRequest[]>([]);
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [jobsData, profilesData] = await Promise.all([
        getAllJobRequests(),
        getAllProfiles()
      ]);
      setRequests(jobsData);
      setProfiles(profilesData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const getProfile = (phone: string) => {
    return profiles.find(p => p.phone_number === phone);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'text-emerald-500 bg-emerald-50';
      case 'rejected': return 'text-rose-500 bg-rose-50';
      case 'completed': return 'text-blue-500 bg-blue-50';
      default: return 'text-amber-500 bg-amber-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return <CheckCircle2 size={14} />;
      case 'rejected': return <XCircle size={14} />;
      case 'completed': return <Zap size={14} />;
      default: return <Clock size={14} />;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#F8F8F8] pb-24"
    >
      {/* Header Area */}
      <header className="bg-white px-4 py-6 border-b border-divider flex items-center gap-4 sticky top-0 z-10">
        <button 
          onClick={() => navigate('/admin/dashboard')}
          className="w-10 h-10 rounded-full border border-divider flex items-center justify-center text-primary-charcoal active:scale-95 transition-transform"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-[20px] font-serif">Work Ledger</h2>
          <p className="text-[10px] font-bold text-neutral-grey uppercase tracking-widest">
            {requests.length} Connections Established
          </p>
        </div>
      </header>

      {/* Connection List */}
      <div className="p-4 space-y-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[12px] text-neutral-grey font-bold uppercase tracking-widest">Auditing Connections...</p>
          </div>
        ) : requests.length > 0 ? (
          requests.map((job) => {
            const client = getProfile(job.client_phone);
            const worker = getProfile(job.worker_phone);

            return (
              <div key={job.id} className="bg-white border border-divider rounded-[24px] overflow-hidden shadow-sm">
                <div className="p-4 border-b border-divider/50 bg-slate-50/50 flex justify-between items-center">
                   <div className="flex items-center gap-2">
                     <Calendar size={14} className="text-neutral-grey" />
                     <span className="text-[11px] font-bold text-neutral-grey">
                       {new Date(job.created_at || '').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                     </span>
                   </div>
                   <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 ${getStatusColor(job.status)}`}>
                     {getStatusIcon(job.status)}
                     {job.status}
                   </div>
                </div>

                <div className="p-5 flex items-center justify-between relative">
                  {/* Client Info */}
                  <div className="flex-1 text-center">
                    <div className="w-12 h-12 bg-slate-100 rounded-full mx-auto flex items-center justify-center mb-2">
                      <User size={24} className="text-primary-charcoal" />
                    </div>
                    <div className="text-[14px] font-bold truncate px-2">{client?.name || 'Unknown Client'}</div>
                    <div className="text-[10px] text-neutral-grey font-medium">Client</div>
                  </div>

                  {/* Connection Bridge */}
                  <div className="flex-none px-4 flex flex-col items-center gap-1">
                    <div className="w-10 h-1 bg-divider rounded-full relative overflow-hidden">
                      <div className="absolute inset-0 bg-gold animate-shimmer" style={{ backgroundSize: '200% 100%', backgroundImage: 'linear-gradient(to right, transparent, #C8A96A, transparent)' }} />
                    </div>
                    <div className="text-[11px] font-bold text-gold uppercase tracking-tighter whitespace-nowrap">
                       {job.service_type}
                    </div>
                  </div>

                  {/* Worker Info */}
                  <div className="flex-1 text-center">
                    <div className="w-12 h-12 bg-gold/10 rounded-full mx-auto flex items-center justify-center mb-2">
                      <ShieldCheck size={24} className="text-gold" />
                    </div>
                    <div className="text-[14px] font-bold truncate px-2">{worker?.name || 'Unknown Pro'}</div>
                    <div className="text-[10px] text-neutral-grey font-medium">Professional</div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-0 flex gap-2">
                   <a 
                    href={`tel:${job.client_phone}`}
                    className="flex-1 h-10 border border-divider rounded-xl flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-widest text-primary-charcoal active:bg-slate-50"
                   >
                     <Phone size={14} />
                     Client
                   </a>
                   <a 
                    href={`tel:${job.worker_phone}`}
                    className="flex-1 h-10 border border-divider rounded-xl flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-widest text-primary-charcoal active:bg-slate-50"
                   >
                     <Phone size={14} />
                     Pro
                   </a>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-neutral-grey italic opacity-60">
            <LinkIcon size={40} strokeWidth={1} />
            <p>No active connections found</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
