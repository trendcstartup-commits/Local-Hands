import { 
  Users, 
  Filter, 
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Settings,
  Camera,
  LogOut,
  Save,
  User
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect, ReactNode } from 'react';
import { getAllProfiles, UserProfile } from '../../services/supabaseService';
import { motion, AnimatePresence } from 'motion/react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProfile, setShowProfile] = useState(false);
  const [adminPhoto, setAdminPhoto] = useState(localStorage.getItem('adminPhoto') || '');
  const [adminName, setAdminName] = useState(localStorage.getItem('adminName') || 'System Admin');

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await getAllProfiles();
      setUsers(data);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const stats = [
    { label: 'Total Pros', value: users.filter(u => u.user_type === 'worker').length.toString(), trend: '+8.2%', isUp: true, path: '/admin/users' },
    { label: 'Total Clients', value: users.filter(u => u.user_type === 'customer').length.toString(), trend: '+14.1%', isUp: true, path: '/admin/users' },
    { label: 'Connections', value: 'Live', trend: 'Active', isUp: true, path: '/admin/connections' },
  ];


  const chartData = [
    { name: 'Mon', pros: 400, clients: 600 },
    { name: 'Tue', pros: 450, clients: 720 },
    { name: 'Wed', pros: 520, clients: 680 },
    { name: 'Thu', pros: 600, clients: 850 },
    { name: 'Fri', pros: 750, clients: 950 },
    { name: 'Sat', pros: 880, clients: 1100 },
    { name: 'Sun', pros: 950, clients: 1250 },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-8 pb-24"
    >
      <header className="mb-8">
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-[24px]">Platform Control</h2>
          <button 
            onClick={() => setShowProfile(true)}
            className="w-10 h-10 rounded-full border border-divider flex items-center justify-center text-primary-charcoal bg-white shadow-sm overflow-hidden active:scale-90 transition-transform"
          >
             {adminPhoto ? (
               <img src={adminPhoto} className="w-full h-full object-cover" alt="Admin" />
             ) : (
               <ShieldCheck size={20} className="text-gold" />
             )}
          </button>
        </div>
        <p className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest">Global Overview • India Operations</p>
      </header>

      {/* Admin Profile Modal */}
      <AnimatePresence>
        {showProfile && (
          <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProfile(false)}
              className="absolute inset-0 bg-primary-charcoal/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="relative w-full max-w-[360px] bg-white rounded-t-[32px] sm:rounded-[32px] p-6 shadow-2xl overflow-hidden"
            >
              <div className="w-12 h-1 bg-divider rounded-full mx-auto mb-6 sm:hidden" />
              <div className="text-center mb-8">
                <div className="relative inline-block mb-4">
                   <div className="w-24 h-24 rounded-full border-2 border-gold p-1 bg-white overflow-hidden shadow-xl shadow-gold/10">
                     <img 
                      src={adminPhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${adminName}`} 
                      className="w-full h-full rounded-full object-cover" 
                      alt="Admin" 
                     />
                   </div>
                   <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-gold text-white rounded-full border-4 border-white flex items-center justify-center">
                      <Camera size={16} />
                   </div>
                </div>
                <h3 className="text-[20px] font-serif">{adminName}</h3>
                <p className="text-[10px] font-bold text-neutral-grey uppercase tracking-widest">System Architecture Admin</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-neutral-grey uppercase tracking-widest px-1">Display Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey" size={18} />
                    <input 
                      type="text" 
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      className="w-full h-[54px] bg-[#F8F9FA] rounded-[16px] pl-12 pr-4 text-[14px] border border-transparent focus:border-gold outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-neutral-grey uppercase tracking-widest px-1">Profile Photo</label>
                  <div className="flex items-center gap-4 p-4 bg-[#F8F9FA] rounded-[16px] border border-transparent focus-within:border-gold transition-all">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border border-divider bg-white flex-shrink-0">
                      <img 
                        src={adminPhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${adminName}`} 
                        className="w-full h-full object-cover" 
                        alt="Preview" 
                      />
                    </div>
                    <div className="flex-1">
                      <input 
                        type="file" 
                        accept="image/*"
                        id="admin-avatar-upload"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setAdminPhoto(reader.result as string);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      <label 
                        htmlFor="admin-avatar-upload"
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-divider rounded-xl text-[10px] font-bold text-primary-charcoal uppercase tracking-widest cursor-pointer active:scale-95 transition-transform shadow-sm"
                      >
                        <Camera size={12} />
                        Gallery
                      </label>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-neutral-grey uppercase tracking-widest px-1">Avatar URL (Optional)</label>
                  <div className="relative">
                    <Settings className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-grey" size={18} />
                    <input 
                      type="text" 
                      value={adminPhoto}
                      onChange={(e) => setAdminPhoto(e.target.value)}
                      className="w-full h-[54px] bg-[#F8F9FA] rounded-[16px] pl-12 pr-4 text-[14px] border border-transparent focus:border-gold outline-none"
                      placeholder="https://images.com/admin.jpg"
                    />
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <button 
                    onClick={() => {
                      localStorage.setItem('adminPhoto', adminPhoto);
                      localStorage.setItem('adminName', adminName);
                      window.dispatchEvent(new Event('profileUpdated'));
                      setShowProfile(false);
                    }}
                    className="flex-1 h-[54px] bg-primary-charcoal text-white rounded-[16px] font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <Save size={18} /> Save
                  </button>
                  <button 
                    onClick={() => {
                      localStorage.removeItem('onboarded');
                      localStorage.removeItem('userType');
                      navigate('/onboarding');
                    }}
                    className="w-[54px] h-[54px] bg-rose-50 text-rose-500 rounded-[16px] flex items-center justify-center"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {loading ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-divider p-4 rounded-[20px] shadow-sm animate-pulse h-24">
              <div className="h-2 w-12 bg-slate-100 rounded mb-2" />
              <div className="h-6 w-16 bg-slate-200 rounded mb-2" />
              <div className="h-2 w-10 bg-slate-100 rounded" />
            </div>
          ))
        ) : (
          stats.map((stat) => (
            <div 
              key={stat.label} 
              onClick={() => stat.path && navigate(stat.path)}
              className={`bg-white border border-divider p-4 rounded-[20px] shadow-sm active:scale-95 transition-all ${stat.path ? 'cursor-pointer' : ''}`}
            >
              <div className="text-[10px] font-bold text-neutral-grey uppercase tracking-widest mb-1">{stat.label}</div>
              <div className="text-[18px] font-serif font-bold text-primary-charcoal mb-2">{stat.value}</div>
              <div className={`flex items-center gap-1 text-[10px] font-black ${stat.isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                {stat.isUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                {stat.trend}
              </div>
            </div>
          ))
        )}
      </div>


      {/* Main Chart */}
      <section className="mb-8">
        <div className="luxury-card p-6 border-b-4 border-b-gold">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-[16px] mb-0.5">User Evolution</h3>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-gold"></div>
                  <span className="text-[10px] font-bold text-neutral-grey uppercase tracking-wider">Pros</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-primary-charcoal"></div>
                  <span className="text-[10px] font-bold text-neutral-grey uppercase tracking-wider">Clients</span>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full h-[180px]">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={chartData}>
                 <defs>
                   <linearGradient id="colorPros" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#C8A96A" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#C8A96A" stopOpacity={0}/>
                   </linearGradient>
                   <linearGradient id="colorClients" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#2D2E32" stopOpacity={0.2}/>
                     <stop offset="95%" stopColor="#2D2E32" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <Tooltip 
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                 />
                 <Area type="monotone" dataKey="pros" stroke="#C8A96A" fillOpacity={1} fill="url(#colorPros)" strokeWidth={3} />
                 <Area type="monotone" dataKey="clients" stroke="#2D2E32" fillOpacity={1} fill="url(#colorClients)" strokeWidth={3} />
               </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* User Management */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-[18px]">User Queue</h3>
          <button 
            onClick={() => navigate('/admin/users')}
            className="text-[11px] font-bold text-gold uppercase tracking-[0.2em]"
          >
            View Database
          </button>
        </div>

        <div className="space-y-3">
          {loading ? (
            <div className="p-10 flex flex-col items-center gap-3">
              <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin"></div>
              <span className="text-[10px] text-neutral-grey font-bold uppercase tracking-widest">Fetching Ledger...</span>
            </div>
          ) : users.slice(0, 5).map((user) => (
            <div key={user.phone_number} className="bg-white border border-divider p-4 rounded-[16px] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-50 border border-divider rounded-[12px] overflow-hidden flex items-center justify-center relative">
                  {user.avatar_url ? (
                    <img src={user.avatar_url} className="w-full h-full object-cover" alt={user.name} />
                  ) : (
                    <Users size={20} className="text-primary-charcoal" />
                  )}
                </div>
                <div>
                   <div className="text-[14px] font-bold">{user.name}</div>
                   <div className="flex items-center gap-2">
                     <span className="text-[11px] font-bold text-neutral-grey uppercase tracking-widest">{user.user_type}</span>
                     <div className="w-1 h-1 bg-divider rounded-full"></div>
                     <span className="text-[11px] text-neutral-grey italic truncate max-w-[120px]">{user.village || 'Location unknown'}</span>
                   </div>
                </div>
              </div>
              <button 
                onClick={() => navigate('/admin/users')}
                className="text-divider hover:text-primary-charcoal transition-colors"
              >
                <MoreVertical size={20} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <div className="mt-12 p-6 bg-primary-charcoal rounded-[24px] text-white">
        <h4 className="text-[16px] text-gold mb-1">Administrative Actions</h4>
        <p className="text-[12px] opacity-60 mb-6 font-light">Global platform overrides and configurations.</p>
        <div className="grid grid-cols-2 gap-3">
          <button className="h-[44px] bg-white/10 rounded-[12px] text-[12px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
            Broadcast
          </button>
          <button className="h-[44px] bg-white/10 rounded-[12px] text-[12px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
            Audit Logs
          </button>
        </div>
      </div>
    </motion.div>
  );
}
