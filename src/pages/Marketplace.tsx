import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Search, MapPin, Star, ShieldCheck, Phone, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../lib/useTranslation';
import { getAllProfiles, UserProfile } from '../services/supabaseService';

export default function Marketplace() {
  const { t, lang } = useTranslation();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [workers, setWorkers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchWorkers = async () => {
      const allProfiles = await getAllProfiles();
      const workerProfiles = allProfiles.filter(p => p.user_type === 'worker');
      setWorkers(workerProfiles);
      setLoading(false);
    };
    fetchWorkers();
  }, []);

  const categories = [
    { label: lang === 'kn' ? 'ಎಲ್ಲಾ' : 'All', value: 'All' },
    { label: lang === 'kn' ? 'ಎಲೆಕ್ಟ್ರಿಷಿಯನ್' : 'Electrician', value: 'Electrician' },
    { label: lang === 'kn' ? 'ಪ್ಲಂಬರ್' : 'Plumber', value: 'Plumber' },
    { label: lang === 'kn' ? 'ಚಾಲಕ' : 'Driver', value: 'Driver' },
    { label: lang === 'kn' ? 'ಶಿಕ್ಷಕ' : 'Tutor', value: 'Tutor' },
    { label: lang === 'kn' ? 'ಬಡಗಿ' : 'Carpenter', value: 'Carpenter' },
    { label: lang === 'kn' ? 'ಮನೆ ಕೆಲಸ' : 'House Help', value: 'House Help' },
    { label: lang === 'kn' ? 'ತೋಟಗಾರ' : 'Gardener', value: 'Gardener' },
    { label: lang === 'kn' ? 'ಪೇಂಟರ್' : 'Painter', value: 'Painter' }
  ];

  const filteredWorkers = workers.filter(worker => {
    const s = searchQuery.toLowerCase().trim();
    const cat = activeCategory.toLowerCase();
    
    // Skill mapping for bidirectional translation searching
    const skillPairs: [string, string][] = [
      ['electrician', 'ಎಲೆಕ್ಟ್ರಿಷಿಯನ್'],
      ['plumber', 'ಪ್ಲಂಬರ್'],
      ['driver', 'ಚಾಲಕ'],
      ['tutor', 'ಶಿಕ್ಷಕ'],
      ['carpenter', 'ಬಡಗಿ'],
      ['house help', 'ಮನೆ ಕೆಲಸ'],
      ['gardener', 'ತೋಟಗಾರ'],
      ['painter', 'ಪೇಂಟರ್']
    ];

    let workerSkills: string[] = [];
    if (Array.isArray(worker.skills)) {
      workerSkills = worker.skills.map(sk => sk.toLowerCase());
    } else if (typeof worker.skills === 'string') {
      workerSkills = (worker.skills as string).split(',').map(s => s.trim().toLowerCase());
    }
    const customSkill = worker.custom_skill?.toLowerCase() || '';

    // If search is active, we check if search matches. 
    // Usually search should be broader, but if a category is selected, we filter by that category too.
    // However, if the search term matches a OTHER category, it should probably show? 
    // Let's stick to standard: Filter by Category AND Search.
    
    // Category Match
    const matchesCategory = activeCategory === 'All' || 
      workerSkills.some(skill => {
        if (skill.includes(cat)) return true;
        // Check if the current skill's translation matches the category
        const pair = skillPairs.find(p => p[0] === skill || p[1] === skill);
        if (pair && (pair[0].includes(cat) || pair[1].includes(cat))) return true;
        return false;
      }) ||
      customSkill.includes(cat);
    
    if (!matchesCategory) return false;

    // Search Match logic
    if (s === '') return true;

    const nameMatch = worker.name?.toLowerCase().includes(s) ?? false;
    
    const skillsMatch = workerSkills.some(skill => {
      // Direct match
      if (skill.includes(s)) return true;
      
      // Find the pair for this skill to check translation
      const pair = skillPairs.find(p => p[0] === skill || p[1] === skill);
      if (pair) {
        return pair[0].includes(s) || pair[1].includes(s);
      }
      return false;
    });

    const customSkillMatch = customSkill.includes(s);
    const placeMatch = (
      worker.village?.toLowerCase().includes(s) || 
      worker.district?.toLowerCase().includes(s) ||
      worker.taluk?.toLowerCase().includes(s) ||
      worker.location?.toLowerCase().includes(s)
    ) ?? false;

    return nameMatch || skillsMatch || customSkillMatch || placeMatch;
  });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-6"
    >
      <header className="mb-6">
        <h2 className="mb-1">{lang === 'kn' ? 'ಲಭ್ಯವಿರುವ ವೃತ್ತಿಪರರು' : 'Available Pros'}</h2>
        <p className="text-[13px] text-neutral-grey font-medium uppercase tracking-widest">{lang === 'kn' ? 'ಸರಿಯಾದ ಆಯ್ಕೆಯನ್ನು ಹುಡುಕುವುದು' : 'Finding the right fit'}</p>
      </header>
      
      <div className="h-[48px] bg-white border border-divider rounded-[24px] flex items-center px-4 shadow-sm mb-6">
        <Search size={18} className="text-neutral-grey/50" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={lang === 'kn' ? "ಹೆಸರು ಅಥವಾ ಪರಿಣತಿಯ ಮೂಲಕ ಹುಡುಕಿ..." : "Filter by name, skill or place..."} 
          className="flex-1 bg-transparent border-none outline-none text-[14px] px-3 placeholder:text-neutral-grey/40"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 -mx-4 px-4 whitespace-nowrap scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`px-4 py-2 border text-[11px] uppercase font-bold tracking-widest transition-all rounded-full ${
              activeCategory === cat.value 
                ? 'bg-primary-charcoal text-white border-primary-charcoal' 
                : 'bg-white text-neutral-grey border-divider active:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="space-y-4 mt-4">
        {loading ? (
          [1, 2, 3].map(i => (
            <div key={i} className="h-[120px] bg-white border border-divider rounded-[24px] animate-pulse" />
          ))
        ) : filteredWorkers.length > 0 ? (
          filteredWorkers.map(worker => (
            <div 
              key={worker.id}
              className="bg-white border border-divider rounded-[24px] overflow-hidden shadow-sm active:scale-[0.99] transition-transform"
            >
              <div className="p-4 flex items-center gap-4 border-b border-divider/50">
                <div className="relative">
                  {worker.avatar_url ? (
                    <img 
                      src={worker.avatar_url} 
                      className="w-[56px] h-[56px] rounded-full border border-divider bg-slate-50 object-cover" 
                      alt={worker.name} 
                    />
                  ) : worker.name ? (
                    <img 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${worker.name}`} 
                      className="w-[56px] h-[56px] rounded-full border border-divider bg-slate-50" 
                      alt={worker.name} 
                    />
                  ) : (
                    <div className="w-[56px] h-[56px] rounded-full border border-divider bg-slate-50 flex items-center justify-center">
                      <User className="text-neutral-grey" size={24} />
                    </div>
                  )}
                  <ShieldCheck size={16} className="absolute bottom-0 right-0 text-emerald-500 bg-white rounded-full p-[1px]" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[17px] font-bold truncate leading-tight">{worker.name}</h4>
                    <div className="text-[14px] font-serif font-black text-gold">₹{worker.base_fee || '300'}</div>
                  </div>
                  <p className="text-[12px] text-neutral-grey font-bold uppercase tracking-wider mb-1">
                    {(worker.skills || []).join(', ') || worker.custom_skill || 'Professional'}
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 overflow-hidden">
                      <MapPin size={12} className="text-neutral-grey flex-shrink-0" />
                      <span className="text-[12px] text-neutral-grey truncate">
                        {worker.village ? `${worker.village}, ` : ''}{worker.district || 'Nearby'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 bg-slate-50/50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Phone size={14} className="text-emerald-600" fill="currentColor" />
                  </div>
                  <span className="text-[13px] font-bold text-primary-charcoal">{worker.phone_number}</span>
                </div>
                
                <div className="flex gap-2">
                   <a 
                    href={`tel:${worker.phone_number}`}
                    className="h-10 px-4 bg-emerald-600 text-white text-[11px] font-black uppercase tracking-widest rounded-xl flex items-center gap-2 shadow-sm active:scale-95 transition-transform"
                   >
                     <Phone size={14} fill="currentColor" />
                     {t('call_now')}
                   </a>
                   <button 
                    onClick={() => navigate(`/tasks`)}
                    className="h-10 px-4 bg-white border border-divider text-primary-charcoal text-[11px] font-bold uppercase tracking-widest rounded-xl active:bg-slate-100 transition-colors"
                   >
                     {lang === 'kn' ? 'ಬುಕ್ ಮಾಡಿ' : 'Book'}
                   </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="py-20 text-center">
            <p className="text-neutral-grey italic">{lang === 'kn' ? 'ಯಾವುದೇ ವೃತ್ತಿಪರರು ಕಂಡುಬಂದಿಲ್ಲ' : 'No professionals found matching your criteria'}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

