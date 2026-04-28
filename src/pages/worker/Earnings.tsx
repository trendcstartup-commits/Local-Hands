import { motion } from 'motion/react';
import { IndianRupee, TrendingUp, Calendar, ArrowUpRight } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { useTranslation } from '../../lib/useTranslation';

export default function WorkerEarnings() {
  const { t, lang } = useTranslation();
  const data = [
    { name: lang === 'kn' ? 'ಸೋಮ' : 'Mon', amt: 400 },
    { name: lang === 'kn' ? 'ಮಂಗಳ' : 'Tue', amt: 1200 },
    { name: lang === 'kn' ? 'ಬುಧ' : 'Wed', amt: 800 },
    { name: lang === 'kn' ? 'ಗುರು' : 'Thu', amt: 1600 },
    { name: lang === 'kn' ? 'ಶುಕ್ರ' : 'Fri', amt: 2450 },
  ];

  const transactions = [
    { id: '1', title: lang === 'kn' ? '#೪೦೨೩ ರ ಪಾವತಿ' : 'Payment for #4023', amt: lang === 'kn' ? '+₹೮೦೦' : '+₹800', date: lang === 'kn' ? 'ಅಕ್ಟೋಬರ್ ೨೪, ೨೦೨೪' : 'Oct 24, 2024' },
    { id: '2', title: lang === 'kn' ? '#೪೦೨೧ ರ ಪಾವತಿ' : 'Payment for #4021', amt: lang === 'kn' ? '+₹೧,೨೦೦' : '+₹1,200', date: lang === 'kn' ? 'ಅಕ್ಟೋಬರ್ ೨೩, ೨೦೨೪' : 'Oct 23, 2024' },
    { id: '3', title: lang === 'kn' ? 'ಸಾಪ್ತಾಹಿಕ ಬೋನಸ್' : 'Weekly Bonus', amt: lang === 'kn' ? '+₹೪೫೦' : '+₹450', date: lang === 'kn' ? 'ಅಕ್ಟೋಬರ್ ೨೨, ೨೦೨೪' : 'Oct 22, 2024' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-6"
    >
      <header className="mb-8">
        <h2 className="mb-1">{t('earnings')}</h2>
        <p className="text-[12px] font-bold text-neutral-grey uppercase tracking-widest">{t('financial_overview')}</p>
      </header>

      {/* Balance Card */}
      <div className="bg-primary-charcoal rounded-[24px] p-8 text-white mb-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-neutral-grey">{t('total_earnings_tracking')}</span>
        <div className="text-[40px] font-serif font-bold text-gold mt-2 mb-6">{lang === 'kn' ? '₹೧೪,೨೪೦' : '₹14,240'}</div>
        <div className="space-y-4">
          <p className="text-[11px] text-neutral-grey italic leading-relaxed border-l-2 border-gold/30 pl-4">
            {t('earnings_info')}
          </p>
          <button className="w-full h-[44px] bg-white/10 border border-white/20 rounded-[12px] font-bold text-[13px] flex items-center justify-center gap-2 hover:bg-white/20 transition-colors">
            {t('view_analytics')}
          </button>
        </div>
      </div>

      {/* Graph Section */}
      <section className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-[18px]">{t('weekly_stats')}</h3>
          <div className="flex items-center gap-1.5 text-emerald-500 text-[12px] font-bold">
            <TrendingUp size={14} /> +12%
          </div>
        </div>
        <div className="luxury-card p-4 h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <Line type="monotone" dataKey="amt" stroke="#C8A96A" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Transactions */}
      <section>
        <h3 className="text-[18px] mb-4">{t('recent_income')}</h3>
        <div className="space-y-3">
          {transactions.map((t_item) => (
            <div key={t_item.id} className="luxury-card p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center">
                  <ArrowUpRight size={18} />
                </div>
                <div>
                   <div className="text-[14px] font-bold">{t_item.title}</div>
                   <div className="text-[11px] text-neutral-grey font-medium uppercase tracking-widest">{t_item.date}</div>
                </div>
              </div>
              <div className="text-[15px] font-bold text-primary-charcoal">{t_item.amt}</div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
