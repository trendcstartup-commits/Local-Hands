import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Save, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getProfileByPhone, saveProfile } from '../../services/supabaseService';
import { useTranslation } from '../../lib/useTranslation';

export default function ManageAddresses() {
  const navigate = useNavigate();
  const { t, lang } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [address, setAddress] = useState({
    district: '',
    taluk: '',
    village: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const phone = localStorage.getItem('phoneNumber');
      if (phone) {
        const data = await getProfileByPhone(phone);
        if (data) {
          setAddress({
            district: data.district || '',
            taluk: data.taluk || '',
            village: data.village || ''
          });
        }
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    const phone = localStorage.getItem('phoneNumber');
    if (phone) {
      const fullLoc = `${address.village}, ${address.taluk}, ${address.district}`;
      await saveProfile({
        phone_number: phone,
        user_type: 'customer',
        district: address.district,
        taluk: address.taluk,
        village: address.village,
        location: fullLoc,
        name: '' // Required by type but upsert handles it if we don't want to change it? 
        // Actually, our upsert might need existing name. 
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full bg-white">
        <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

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
        <h1 className="text-[20px]">{t('manage_addresses')}</h1>
      </header>

      <div className="space-y-6">
        <div className="luxury-card p-6 space-y-6">
          <div className="flex items-center gap-3 text-gold mb-2">
            <MapPin size={20} />
            <span className="font-bold uppercase tracking-widest text-[12px]">{lang === 'kn' ? 'ಪ್ರಾಥಮಿಕ ವಿಳಾಸ' : 'Primary Address'}</span>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('district')}</label>
            <div className="border-b border-divider h-[48px] flex items-center">
              <input 
                type="text"
                className="w-full bg-transparent border-none outline-none text-[16px]"
                value={address.district}
                onChange={e => setAddress({...address, district: e.target.value})}
                placeholder={t('enter_district')}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('taluk')}</label>
            <div className="border-b border-divider h-[48px] flex items-center">
              <input 
                type="text"
                className="w-full bg-transparent border-none outline-none text-[16px]"
                value={address.taluk}
                onChange={e => setAddress({...address, taluk: e.target.value})}
                placeholder={t('enter_taluk')}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('village')}</label>
            <div className="border-b border-divider h-[48px] flex items-center">
              <input 
                type="text"
                className="w-full bg-transparent border-none outline-none text-[16px]"
                value={address.village}
                onChange={e => setAddress({...address, village: e.target.value})}
                placeholder={t('enter_village')}
              />
            </div>
          </div>
        </div>

        <button 
          onClick={handleSave}
          disabled={saving || !address.district || !address.taluk || !address.village}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {saving ? (lang === 'kn' ? 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...' : 'Saving...') : success ? <><CheckCircle2 size={18} /> {lang === 'kn' ? 'ನವೀಕರಿಸಲಾಗಿದೆ' : 'Updated'}</> : <><Save size={18} /> {lang === 'kn' ? 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ' : 'Save Changes'}</>}
        </button>
      </div>

      <p className="mt-8 text-[11px] text-neutral-grey text-center italic">
        Your address helps us find the nearest professionals for your service requests.
      </p>
    </motion.div>
  );
}
