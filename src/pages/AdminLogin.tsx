import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, ArrowLeft, ArrowRight } from 'lucide-react';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const admins = [
    { u: 'Ajaykumar', p: 'Ajay1403' },
    { u: 'Sunil', p: 'Sunil1608' },
    { u: 'Pankaj', p: 'Pankaj14' }
  ];

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const isAdmin = admins.find(a => a.u === username && a.p === password);
    
    if (isAdmin) {
      localStorage.setItem('onboarded', 'true');
      localStorage.setItem('userType', 'admin');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid administrative credentials');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 py-12 flex flex-col items-center h-full min-h-screen bg-primary-charcoal text-white"
    >
      <div className="w-full flex justify-start mb-16">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 active:scale-90 transition-all">
          <ArrowLeft size={20} strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative mb-12 group">
        <div className="absolute inset-0 bg-gold/20 rounded-full blur-3xl group-hover:bg-gold/40 transition-all"></div>
        <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[24px] flex items-center justify-center text-gold relative z-10 shadow-2xl">
          <ShieldCheck size={36} strokeWidth={1.5} />
        </div>
      </div>

      <h1 className="mb-3 text-[32px] text-center text-white font-serif tracking-tight">Access Control</h1>
      <p className="text-white/40 mb-16 text-center text-[14px] px-8 font-light leading-relaxed">
        Platform Administrative Gateway.<br/>
        Identity verification required.
      </p>

      <form onSubmit={handleLogin} className="w-full space-y-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gold uppercase tracking-[0.3em] ml-1">Admin Username</label>
            <div className="relative">
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full h-[60px] bg-white/5 border border-white/10 rounded-[20px] px-5 text-[15px] outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-light"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gold uppercase tracking-[0.3em] ml-1">Security Token</label>
            <div className="relative">
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-[60px] bg-white/5 border border-white/10 rounded-[20px] px-5 text-[15px] outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-light"
              />
              <Lock size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {error && (
          <motion.p 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-rose-400 text-[12px] font-bold text-center italic"
          >
            {error}
          </motion.p>
        )}

        <div className="pt-4">
          <button type="submit" className="w-full h-[60px] bg-gold text-primary-charcoal rounded-[20px] font-bold text-[13px] uppercase tracking-[0.25em] flex items-center justify-center gap-3 transition-all hover:bg-white active:scale-[0.98] shadow-2xl shadow-gold/20">
             Grant Access <ArrowRight size={18} strokeWidth={2} />
          </button>
        </div>

        <p className="text-[11px] text-white/30 text-center font-light leading-relaxed px-10 pt-8 border-t border-white/5">
          Unauthorized access attempts are electronically logged and referred to the compliance department.
        </p>
      </form>
    </motion.div>
  );
}
