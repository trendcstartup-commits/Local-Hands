import { motion } from 'motion/react';
import { 
  Users, 
  ArrowLeft, 
  Search, 
  Filter, 
  Phone, 
  MapPin, 
  Briefcase,
  ChevronRight,
  ShieldCheck,
  UserCheck,
  User
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllProfiles, UserProfile } from '../../services/supabaseService';

export default function UserList() {
  const navigate = useNavigate();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'worker' | 'customer'>('all');
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getAllProfiles();
      setUsers(data);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone_number.includes(searchQuery);
    const matchesFilter = filter === 'all' || user.user_type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[#F8F8F8] pb-24"
    >
      {/* Header */}
      <header className="bg-white px-4 py-6 border-b border-divider flex items-center gap-4 sticky top-0 z-10">
        <button 
          onClick={() => navigate('/admin/dashboard')}
          className="w-10 h-10 rounded-full border border-divider flex items-center justify-center text-primary-charcoal active:scale-95 transition-transform"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-[20px] font-serif">Platform Database</h2>
          <p className="text-[10px] font-bold text-neutral-grey uppercase tracking-widest">
            {users.length} Total Registered Users
          </p>
        </div>
      </header>

      {/* Filters & Search */}
      <div className="p-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[52px] bg-white border border-divider rounded-[16px] pl-12 pr-4 text-[14px] outline-none focus:border-gold/30 transition-all"
          />
        </div>

        <div className="flex gap-2">
          {(['all', 'worker', 'customer'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`flex-1 h-10 rounded-xl text-[11px] font-bold uppercase tracking-widest border transition-all ${
                filter === t 
                ? 'bg-primary-charcoal text-white border-primary-charcoal shadow-md' 
                : 'bg-white text-neutral-grey border-divider'
              }`}
            >
              {t === 'all' ? 'Everyone' : t === 'worker' ? 'Pros' : 'Clients'}
            </button>
          ))}
        </div>
      </div>

      {/* User Card List */}
      <div className="px-4 space-y-3">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[12px] text-neutral-grey font-bold uppercase tracking-widest">Accessing Ledger...</p>
          </div>
        ) : filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div 
              key={user.phone_number}
              onClick={() => setSelectedUser(user)}
              className="bg-white border border-divider p-4 rounded-[20px] flex items-center justify-between active:scale-[0.98] transition-transform shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-[14px] overflow-hidden flex items-center justify-center relative ${user.user_type === 'worker' ? 'bg-gold/10 text-gold' : 'bg-slate-100 text-primary-charcoal'}`}>
                  {user.avatar_url ? (
                    <img src={user.avatar_url} className="w-full h-full object-cover" alt={user.name} />
                  ) : user.user_type === 'worker' ? (
                    <ShieldCheck size={24} strokeWidth={1.5} />
                  ) : (
                    <User size={24} strokeWidth={1.5} />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-bold">{user.name}</span>
                    {user.user_type === 'worker' && <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>}
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-[10px] font-bold text-neutral-grey uppercase tracking-widest">{user.user_type}</span>
                    <div className="w-1 h-1 bg-divider rounded-full"></div>
                    <span className="text-[11px] text-neutral-grey italic">{user.village || 'Location unknown'}</span>
                  </div>
                </div>
              </div>
              <ChevronRight size={18} className="text-divider" />
            </div>
          ))
        ) : (
          <div className="text-center py-20 text-neutral-grey italic">{searchQuery ? 'No users matching your search' : 'No users registered yet'}</div>
        )}
      </div>

      {/* User Detail Modal (Dashboard style) */}
      {selectedUser && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedUser(null)}
            className="fixed inset-0 bg-primary-charcoal/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative w-full max-w-sm bg-white rounded-[32px] overflow-hidden shadow-2xl p-8"
          >
            <div className="flex flex-col items-center text-center mb-8">
               <div className={`w-20 h-20 rounded-full overflow-hidden flex items-center justify-center mb-4 ${selectedUser.user_type === 'worker' ? 'bg-gold/10 text-gold' : 'bg-slate-100 text-primary-charcoal'}`}>
                  {selectedUser.avatar_url ? (
                    <img src={selectedUser.avatar_url} className="w-full h-full object-cover" alt={selectedUser.name} />
                  ) : selectedUser.user_type === 'worker' ? (
                    <ShieldCheck size={40} />
                  ) : (
                    <UserCheck size={40} />
                  )}
               </div>
               <h3 className="text-[24px] font-serif mb-1">{selectedUser.name}</h3>
               <span className="text-[11px] font-bold text-gold uppercase tracking-[0.3em]">{selectedUser.user_type === 'worker' ? 'Professional Partner' : 'Platform Client'}</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-divider/50">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-gold shadow-sm">
                  <Phone size={18} />
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-neutral-grey font-bold uppercase tracking-wider">Mobile Contact</div>
                  <div className="text-[14px] font-bold">{selectedUser.phone_number}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-divider/50">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-gold shadow-sm">
                  <MapPin size={18} />
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-neutral-grey font-bold uppercase tracking-wider">Demographics</div>
                  <div className="text-[14px] font-bold">{selectedUser.village || 'N/A'}, {selectedUser.taluk || 'N/A'}</div>
                </div>
              </div>

              {selectedUser.user_type === 'worker' && (
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-divider/50">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-gold shadow-sm">
                    <Briefcase size={18} />
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] text-neutral-grey font-bold uppercase tracking-wider">Primary Skillset</div>
                    <div className="text-[14px] font-bold">{selectedUser.skills?.join(', ') || selectedUser.custom_skill || 'Not specified'}</div>
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => setSelectedUser(null)}
              className="w-full h-14 mt-8 bg-primary-charcoal text-white rounded-2xl font-bold uppercase tracking-widest text-[13px] shadow-xl active:scale-95 transition-all"
            >
              Close Ledger
            </button>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
