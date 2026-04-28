import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveProfile } from '../services/supabaseService';
import { useTranslation } from '../lib/useTranslation';
import { 
  ArrowRight, 
  ArrowLeft, 
  Zap,
  Hand,
  Hammer,
  Wrench,
  User, 
  Briefcase, 
  MapPin, 
  Camera, 
  Check, 
  Star,
  Plus,
  ShieldCheck
} from 'lucide-react';

type UserType = 'worker' | 'customer' | null;

export default function Onboarding() {
  const navigate = useNavigate();
  const { t, lang: currentLang, changeLanguage } = useTranslation();
  const [step, setStep] = useState(0); // Start at step 0 for language
  const [language, setLanguage] = useState<'en' | 'kn' | null>(null);
  const [userType, setUserType] = useState<UserType>(null);
  const [aadharNumber, setAadharNumber] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  
  // New state for slides
  const [slideIndex, setSlideIndex] = useState(0);

  const workerSlides = [
    { 
      title: currentLang === 'kn' ? "ಗುರುತಿನ ನಂಬಿಕೆ" : "Identity Trust", 
      desc: currentLang === 'kn' ? "ಸುರಕ್ಷಿತ ಸಮುದಾಯವನ್ನು ನಿರ್ಮಿಸಲು ವೃತ್ತಿಪರ ಪರಿಶೀಲನೆಗಾಗಿ ನಾವು ಆಧಾರ್ ದಾಖಲೆಗಳನ್ನು ಬಳಸುತ್ತೇವೆ." : "We use Aadhaar records for secure professional verification to build a safe community." 
    },
    { 
      title: currentLang === 'kn' ? "ಪ್ರೀಮಿಯಂ ಗಳಿಕೆ" : "Premium Earnings", 
      desc: currentLang === 'kn' ? "ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಹೆಚ್ಚಿನ ಸಂಭಾವನೆ ನೀಡುವ ದೈನಂದಿನ ಕೆಲಸಗಳು ಮತ್ತು ದೀರ್ಘಕಾಲದ ಸೇವೆಗಳ ವಿನಂತಿಗಳನ್ನು ಪ್ರವೇಶಿಸಿ." : "Access high-paying daily tasks and long-term service requests in your area." 
    },
    { 
      title: currentLang === 'kn' ? "ನೇರ ವಸಾಹತುಗಳು" : "Direct Settlements", 
      desc: currentLang === 'kn' ? "ನಮ್ಮ ಪರಿಶೀಲಿಸಿದ ಸುರಕ್ಷಿತ ಸಂಪರ್ಕ ವ್ಯವಸ್ಥೆಯೊಂದಿಗೆ ನೇರವಾಗಿ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ಪಾವತಿ ಪಡೆಯಿರಿ." : "Get paid directly and securely with our verified safe-connect system." 
    }
  ];

  const customerSlides = [
    { 
      title: currentLang === 'kn' ? "ಗಣ್ಯ ಮನೆ ಪರ" : "Elite Home Pros", 
      desc: currentLang === 'kn' ? "ನಿಮ್ಮ ಅಂತಿಮ ಮನಸ್ಸಿನ ಶಾಂತಿಗಾಗಿ ಪ್ರತಿಯೊಬ್ಬ ವೃತ್ತಿಪರರನ್ನು ಆಧಾರ್ ಮೂಲಕ ಗುರುತಿಸಲಾಗುತ್ತದೆ." : "Every professional is identity-verified via Aadhaar for your ultimate peace of mind." 
    },
    { 
      title: currentLang === 'kn' ? "ಐಷಾರಾಮಿ ಸೌಕರ್ಯ" : "Luxury Convenience", 
      desc: currentLang === 'kn' ? "ಪ್ಲಂಬಿಂಗ್, ಎಲೆಕ್ಟ್ರಿಕಲ್ ಕೆಲಸ ಅಥವಾ ಡ್ರೈವಿಂಗ್ ಅಗತ್ಯಗಳಿಗಾಗಿ ನಿಮಿಷಗಳಲ್ಲಿ ಸಹಾಯವನ್ನು ಹುಡುಕಿ." : "Find help within minutes for plumbing, electrical work, or driving needs." 
    },
    { 
      title: currentLang === 'kn' ? "ಸುರಕ್ಷಿತ ಎಸ್ಕ್ರೊ" : "Secure Escrow", 
      desc: currentLang === 'kn' ? "ನೇರ ಪಾವತಿಗಳೊಂದಿಗೆ ಪಾರದರ್ಶಕ ದರಗಳು. ಅತ್ಯುತ್ತಮ ಸೇವೆ ಗ್ಯಾರಂಟಿ." : "Transparent rates with direct payments. Service excellence guaranteed." 
    }
  ];

  // Worker Data
  const [workerDetails, setWorkerDetails] = useState({
    name: '',
    district: '',
    taluk: '',
    village: '',
    location: '',
    skills: [] as string[],
    customSkill: '',
    experience: '5',
    bio: ''
  });
  const [isCustomWork, setIsCustomWork] = useState(false);

  // Customer Data
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    district: '',
    taluk: '',
    village: '',
    location: ''
  });

  const skillsList = ['Electrician', 'Plumber', 'Driver', 'Tutor', 'Carpenter', 'House Help', 'Gardener', 'Painter'];

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const toggleSkill = (skill: string) => {
    setWorkerDetails(prev => ({
      ...prev,
      skills: prev.skills.includes(skill) 
        ? prev.skills.filter(s => s !== skill) 
        : [...prev.skills, skill]
    }));
  };

  return (
    <div className="min-h-screen bg-luxury-bg pb-20">
      <AnimatePresence mode="wait">
        {/* STEP 0: LANGUAGE SELECTION */}
        {step === 0 && (
          <motion.div 
            key="step0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="px-6 py-12 flex flex-col items-center h-full min-h-screen"
          >
            <div className="w-20 h-20 bg-gold/10 rounded-[28px] flex items-center justify-center text-gold mb-10 shadow-2xl shadow-gold/20">
              <Hand size={32} />
            </div>

            <h1 className="mb-3 text-[32px] text-center">{t('language')}</h1>
            <p className="text-neutral-grey mb-12 text-center text-[15px] font-light">{t('choose_language')}</p>

            <div className="w-full space-y-4">
              {[
                { id: 'kn', name: 'ಕನ್ನಡ', label: 'Kannada' },
                { id: 'en', name: 'English', label: 'English' }
              ].map((langOption) => (
                <button 
                  key={langOption.id}
                  onClick={() => {
                    setLanguage(langOption.id as 'en' | 'kn');
                    changeLanguage(langOption.id as 'en' | 'kn');
                  }}
                  className={`w-full p-6 luxury-card border-2 transition-all flex items-center justify-between ${
                    language === langOption.id ? 'border-gold bg-gold/5' : 'border-divider'
                  }`}
                >
                  <div className="text-left">
                    <div className="text-[20px] font-bold text-primary-charcoal mb-0.5">{langOption.name}</div>
                    <div className="text-[12px] text-neutral-grey uppercase tracking-widest">{langOption.label}</div>
                  </div>
                  {language === langOption.id && (
                    <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center">
                      <Check size={14} className="text-white" strokeWidth={3} />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-auto pt-10 w-full">
              {language && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                  <button onClick={nextStep} className="btn-primary w-full gap-3 group">
                    {t('continue')} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* STEP 1: ACCOUNT TYPE SELECTION */}
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="px-6 py-12 flex flex-col items-center h-full min-h-screen"
          >
            <div className="w-full flex justify-start mb-8">
              <button 
                onClick={prevStep} 
                className="w-10 h-10 rounded-full border border-divider flex items-center justify-center text-primary-charcoal active:scale-90 transition-transform"
              >
                <ArrowLeft size={20} strokeWidth={1.5} />
              </button>
            </div>
            
            <div className="relative mb-10 group">
              <div className="absolute inset-0 bg-gold/20 rounded-full blur-2xl group-hover:bg-gold/30 transition-all"></div>
              <div className="w-28 h-28 rounded-[40px] border-2 border-gold/30 bg-primary-charcoal flex items-center justify-center p-6 relative overflow-hidden shadow-2xl">
                <img src="/logo.svg" alt="Logo" className="w-full h-full object-contain" />
              </div>
            </div>

            <h1 className="mb-3 text-[32px] text-center">{t('select_role')}</h1>
            <p className="text-neutral-grey mb-12 text-center text-[15px] font-light italic">Choose your platform experience.</p>

            <div className="w-full space-y-5">
              {[
                { type: 'worker', title: t('i_am_worker'), desc: t('worker_desc'), icon: Briefcase },
                { type: 'customer', title: t('i_am_customer'), desc: t('customer_desc'), icon: User }
              ].map((item) => (
                <button 
                  key={item.title}
                  onClick={() => setUserType(item.type as UserType)}
                  className={`w-full text-left p-6 luxury-card border-2 transition-all relative overflow-hidden ${
                    userType === item.type 
                      ? 'border-gold bg-gold/5 shadow-[0_8px_30px_rgba(200,169,106,0.1)]' 
                      : 'border-divider hover:border-gold/30'
                  }`}
                >
                  <div className="flex items-start justify-between relative z-10">
                    <div className="space-y-1">
                      <div className={`w-12 h-12 rounded-[16px] flex items-center justify-center mb-4 transition-colors ${
                        userType === item.type ? 'bg-gold text-white' : 'bg-primary-charcoal/5 text-primary-charcoal'
                      }`}>
                        <item.icon size={22} strokeWidth={1.5} />
                      </div>
                      <h4 className="text-[18px] mb-0.5">{item.title}</h4>
                      <p className="text-neutral-grey text-[13px] font-light">{item.desc}</p>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center ${
                      userType === item.type ? 'border-gold bg-gold' : 'border-divider'
                    }`}>
                      {userType === item.type && <Check size={12} className="text-white" strokeWidth={3} />}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-12">
              <button 
                onClick={() => navigate('/admin-login')}
                className="text-[11px] font-bold text-neutral-grey/40 uppercase tracking-[0.3em] hover:text-gold transition-colors block text-center"
              >
                — Administrative Login —
              </button>
            </div>

            <div className="mt-auto pt-10 w-full">
              {userType && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <button onClick={nextStep} className="btn-primary w-full gap-3 group">
                    Continue <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {/* STEP 2: APP INFORMATION SLIDES */}
        {step === 2 && (
          <motion.div 
            key="step2-info"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="px-4 py-12 flex flex-col h-full items-center text-center"
          >
            <div className="w-full flex justify-start mb-12">
              <button onClick={prevStep} className="touch-target -ml-2"><ArrowLeft size={24} /></button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-gold/10 rounded-[24px] flex items-center justify-center text-gold mb-8 rotate-3">
                {userType === 'worker' ? <Briefcase size={32} /> : <User size={32} />}
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={slideIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <h2 className="text-3xl font-serif text-primary-charcoal">
                    {(userType === 'worker' ? workerSlides : customerSlides)[slideIndex].title}
                  </h2>
                  <p className="text-neutral-grey px-4 leading-relaxed font-light text-lg">
                    {(userType === 'worker' ? workerSlides : customerSlides)[slideIndex].desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="w-full space-y-6 mt-12">
              <div className="flex justify-center gap-2">
                {[0, 1, 2].map(i => (
                  <div 
                    key={i} 
                    className={`h-1 rounded-full transition-all duration-300 ${slideIndex === i ? 'w-8 bg-gold' : 'w-2 bg-divider'}`}
                  />
                ))}
              </div>
              
              <button 
                onClick={() => {
                  if (slideIndex < 2) setSlideIndex(slideIndex + 1);
                  else nextStep();
                }} 
                className="btn-primary w-full"
              >
                {slideIndex < 2 ? (currentLang === 'kn' ? 'ಮುಂದೆ' : 'Next') : (userType === 'worker' ? (currentLang === 'kn' ? 'ಪರಿಶೀಲನೆ ಪ್ರಾರಂಭಿಸಿ' : 'Start Verification') : (currentLang === 'kn' ? 'ಮುಂದುವರಿಸಲು ಲಾಗಿನ್ ಮಾಡಿ' : 'Login to Continue'))}
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3W: AADHAAR ENTRY (WORKER ONLY) */}
        {step === 3 && userType === 'worker' && (
          <motion.div 
            key="step3w-aadhar"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="px-6 py-12 flex flex-col min-h-screen"
          >
            <button onClick={prevStep} className="w-10 h-10 rounded-full border border-divider flex items-center justify-center text-primary-charcoal mb-12">
              <ArrowLeft size={18} />
            </button>

            <div className="mb-12">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gold mb-2">{t('verify_identity')}</p>
              <h1 className="text-[32px] font-serif mb-3">{t('aadhar_number')}</h1>
              <p className="text-neutral-grey text-[15px] font-light">{t('verify_desc')}</p>
            </div>

            <div className="space-y-12">
              <div className="flex items-center border-b-2 border-divider h-16 focus-within:border-gold transition-colors">
                <input 
                  type="tel" 
                  placeholder="0000 0000 0000"
                  maxLength={12}
                  className="w-full bg-transparent border-none outline-none text-[26px] font-serif tracking-[0.2em] placeholder:text-divider"
                  value={aadharNumber}
                  onChange={e => setAadharNumber(e.target.value.replace(/\D/g, ''))}
                  autoFocus
                />
              </div>

              <div className="bg-primary-charcoal/5 p-6 rounded-[24px] border border-divider">
                <div className="flex gap-4">
                  <ShieldCheck size={20} className="text-gold shrink-0 mt-1" />
                  <p className="text-[13px] text-neutral-grey leading-relaxed">
                    By providing your Aadhaar, you consent to identity verification via secure DigiLocker or UIDAI gateways in the next step.
                  </p>
                </div>
              </div>

              <button 
                onClick={nextStep} 
                disabled={aadharNumber.length !== 12}
                className="btn-primary w-full disabled:opacity-20"
              >
                Proceed to Mobile Verification
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3C / 4W: PHONE LOGIN */}
        {((step === 3 && userType === 'customer') || (step === 4 && userType === 'worker')) && (
          <motion.div 
            key="step-phone"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="px-4 py-12"
          >
            <button onClick={prevStep} className="touch-target -ml-2 mb-8"><ArrowLeft size={24} /></button>
            <h1 className="mb-2">{t('mobile_login')}</h1>
            <p className="text-neutral-grey mb-12">{t('mobile_login_desc')}</p>

            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('phone_number')}</label>
                <div className="flex items-center border-b border-divider h-[56px] focus-within:border-gold transition-colors">
                  <span className="text-[18px] font-serif pr-3 text-neutral-grey">+91</span>
                  <input 
                    type="tel" 
                    placeholder="98765 43210"
                    autoFocus
                    className="flex-1 bg-transparent border-none outline-none text-[20px] font-serif placeholder:text-neutral-grey/30"
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                  />
                </div>
              </div>

              <button 
                disabled={phoneNumber.length < 10}
                onClick={() => {
                  if (userType === 'customer') {
                    setStep(5); // Skip OTP (4) and go to Setup (5)
                  } else {
                    setStep(6); // Skip OTP (5) and go to Name (6)
                  }
                }} 
                className="btn-primary w-full gap-2 disabled:opacity-30"
              >
                {t('continue')}
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 6W: WORKER ONBOARDING - NAME */}
        {step === 6 && userType === 'worker' && (
          <motion.div 
            key="step7w"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-12"
          >
            <div className="flex justify-between items-center mb-8">
               <button onClick={() => setStep(4)} className="touch-target -ml-2"><ArrowLeft size={24} /></button>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gold">Step 1 of 4</p>
            </div>
            <h1 className="mb-2">{t('full_name')}</h1>
            <p className="text-neutral-grey mb-12">{t('enter_name')}.</p>

            <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('full_name')}</label>
                <input 
                  type="text" 
                  placeholder={t('enter_name')}
                  className="w-full h-[56px] border-b border-divider bg-transparent text-[18px] font-serif focus:border-gold outline-none transition-all placeholder:text-neutral-grey/30 px-1"
                  value={workerDetails.name}
                  onChange={e => setWorkerDetails({...workerDetails, name: e.target.value})}
                />
              </div>

              <button 
                disabled={!workerDetails.name}
                onClick={nextStep} 
                className="btn-primary w-full mt-8"
              >
                {t('continue')}
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 7W: WORKER ONBOARDING - LOCATION */}
        {step === 7 && userType === 'worker' && (
          <motion.div 
            key="step8w-loc"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-12"
          >
            <div className="flex justify-between items-center mb-8">
               <button onClick={prevStep} className="touch-target -ml-2"><ArrowLeft size={24} /></button>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gold">Step 2 of 4</p>
            </div>
            <h1 className="mb-2">{t('village')}</h1>
            <p className="text-neutral-grey mb-12">{t('choose_language')}</p>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('district')}</label>
                <div className="flex items-center gap-3 border-b border-divider h-[56px] px-1 focus-within:border-gold transition-colors">
                  <MapPin size={18} className="text-gold" />
                  <input 
                    type="text" 
                    placeholder={t('enter_district')}
                    className="flex-1 bg-transparent border-none outline-none mt-1 text-[16px] font-light"
                    value={workerDetails.district}
                    onChange={e => setWorkerDetails({...workerDetails, district: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('taluk')}</label>
                <div className="flex items-center gap-3 border-b border-divider h-[56px] px-1 focus-within:border-gold transition-colors">
                  <MapPin size={18} className="text-gold" />
                  <input 
                    type="text" 
                    placeholder={t('enter_taluk')}
                    className="flex-1 bg-transparent border-none outline-none mt-1 text-[16px] font-light"
                    value={workerDetails.taluk}
                    onChange={e => setWorkerDetails({...workerDetails, taluk: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('village')}</label>
                <div className="flex items-center gap-3 border-b border-divider h-[56px] px-1 focus-within:border-gold transition-colors">
                  <MapPin size={18} className="text-gold" />
                  <input 
                    type="text" 
                    placeholder={t('enter_village')}
                    className="flex-1 bg-transparent border-none outline-none mt-1 text-[16px] font-light"
                    value={workerDetails.village}
                    onChange={e => setWorkerDetails({...workerDetails, village: e.target.value})}
                  />
                </div>
              </div>

              <button 
                disabled={!workerDetails.district || !workerDetails.taluk || !workerDetails.village}
                onClick={() => {
                  const fullLoc = `${workerDetails.village}, ${workerDetails.taluk}, ${workerDetails.district}`;
                  setWorkerDetails(prev => ({ ...prev, location: fullLoc }));
                  nextStep();
                }} 
                className="btn-primary w-full mt-4"
              >
                {t('continue')}
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 8W: WORKER ONBOARDING - SKILLS */}
        {step === 8 && userType === 'worker' && (
          <motion.div 
            key="step9w-skills"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-12"
          >
            <div className="flex justify-between items-center mb-8">
              <button onClick={prevStep} className="touch-target -ml-2"><ArrowLeft size={24} /></button>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gold">Step 3 of 4</p>
            </div>
            <h1 className="mb-2">{t('which_work')}</h1>
            <p className="text-neutral-grey mb-12">{t('which_work_desc')}</p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                { label: t('electrician_skill'), val: 'Electrician' },
                { label: t('plumber_skill'), val: 'Plumber' },
                { label: t('driver_skill'), val: 'Driver' },
                { label: t('tutor_skill'), val: 'Tutor' },
                { label: t('carpenter_skill'), val: 'Carpenter' },
                { label: t('house_help_skill'), val: 'House Help' },
                { label: t('gardener_skill'), val: 'Gardener' },
                { label: t('painter_skill'), val: 'Painter' }
              ].map(skill => (
                <button
                  key={skill.val}
                  onClick={() => toggleSkill(skill.val)}
                  className={`h-[48px] rounded-[12px] border transition-all text-[12px] font-bold uppercase tracking-widest flex items-center justify-center ${
                    workerDetails.skills.includes(skill.val)
                      ? 'bg-primary-charcoal text-white border-primary-charcoal'
                      : 'bg-white text-neutral-grey border-divider'
                  }`}
                >
                  {skill.label}
                </button>
              ))}
              <button
                onClick={() => setIsCustomWork(!isCustomWork)}
                className={`h-[48px] rounded-[12px] border transition-all text-[12px] font-bold uppercase tracking-widest flex items-center justify-center ${
                  isCustomWork
                    ? 'bg-gold text-primary-charcoal border-gold'
                    : 'bg-white text-neutral-grey border-divider italic'
                }`}
              >
                {isCustomWork ? t('cancel_custom') : t('different_work')}
              </button>
            </div>

            {isCustomWork && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12 space-y-2"
              >
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1">{t('type_work_role')}</label>
                <div className="border-b-2 border-gold h-[48px] flex items-center">
                  <input 
                    type="text"
                    placeholder={t('work_role_placeholder')}
                    className="w-full bg-transparent border-none outline-none text-[16px] placeholder:text-neutral-grey/40"
                    value={workerDetails.customSkill}
                    onChange={(e) => setWorkerDetails({...workerDetails, customSkill: e.target.value})}
                    autoFocus
                  />
                </div>
              </motion.div>
            )}

            <button 
              disabled={workerDetails.skills.length === 0 && (!isCustomWork || !workerDetails.customSkill)}
              onClick={nextStep} 
              className="btn-primary w-full"
            >
              {t('continue')}
            </button>
          </motion.div>
        )}

        {/* STEP 9W: WORKER ONBOARDING - EXPERIENCE */}
        {step === 9 && userType === 'worker' && (
          <motion.div 
            key="step10w-exp"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-12"
          >
            <div className="flex justify-between items-center mb-8">
              <button onClick={prevStep} className="touch-target -ml-2"><ArrowLeft size={24} /></button>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gold">Step 4 of 4</p>
            </div>
            <h1 className="mb-2">{t('experience')}</h1>
            <p className="text-neutral-grey mb-12">{t('years_of_practice')}</p>

            <div className="space-y-12">
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('years_of_practice')}</label>
                   <span className="text-[20px] font-serif text-gold leading-none">{workerDetails.experience} {t('years')}</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="20"
                  step="1"
                  className="w-full accent-gold h-2 bg-divider rounded-lg appearance-none cursor-pointer"
                  value={workerDetails.experience}
                  onChange={e => setWorkerDetails({...workerDetails, experience: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('introduction')}</label>
                <textarea 
                  rows={3}
                  placeholder={t('intro_placeholder')}
                  className="w-full bg-white border border-divider p-4 rounded-[12px] text-[14px] outline-none focus:border-gold transition-colors resize-none font-light"
                  value={workerDetails.bio}
                  onChange={e => setWorkerDetails({...workerDetails, bio: e.target.value})}
                />
              </div>

              <button onClick={nextStep} className="btn-primary w-full shadow-2xl shadow-primary-charcoal/20">
                {t('final_step')}
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 10W: WORKER SUCCESS */}
        {step === 10 && userType === 'worker' && (
          <motion.div 
            key="step11w-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-12 h-screen flex flex-col items-center justify-center text-center"
          >
            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-8 border border-emerald-100 shadow-xl shadow-emerald-500/10">
               <Check size={32} strokeWidth={3} />
            </div>
            <h1 className="mb-4 text-[32px] font-serif">{t('verified_active')}</h1>
            <p className="text-neutral-grey italic mb-12 max-w-xs leading-relaxed">
              {t('verified_active_desc')}
            </p>
            
            <button 
              onClick={async () => {
                const profileData = {
                  user_type: 'worker' as const,
                  phone_number: phoneNumber,
                  name: workerDetails.name,
                  aadhar_number: aadharNumber,
                  district: workerDetails.district,
                  taluk: workerDetails.taluk,
                  village: workerDetails.village,
                  location: workerDetails.location,
                  skills: workerDetails.skills,
                  custom_skill: workerDetails.customSkill,
                  experience: workerDetails.experience,
                  bio: workerDetails.bio
                };
                
                await saveProfile(profileData);
                
                localStorage.setItem('onboarded', 'true');
                localStorage.setItem('userType', 'worker');
                localStorage.setItem('phoneNumber', phoneNumber);
                localStorage.setItem('language', language || 'en');
                navigate('/worker/dashboard');
              }} 
              className="btn-primary w-full shadow-2xl shadow-primary-charcoal/20"
            >
               {t('enter_dashboard')}
            </button>
          </motion.div>
        )}

        {/* CUSTOMER ONBOARDING PATH */}
        {step === 5 && userType === 'customer' && (
          <motion.div 
            key="step5c"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="px-4 py-12"
          >
            <div className="flex justify-between items-center mb-8">
               <button onClick={() => setStep(3)} className="touch-target -ml-2"><ArrowLeft size={24} /></button>
            </div>
            <h1 className="mb-2">{t('setup')}</h1>
            <p className="text-neutral-grey mb-12">{t('complete_profile')}</p>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('full_name')}</label>
                <input 
                  type="text" 
                  placeholder={t('enter_name')}
                  className="w-full h-[56px] border-b border-divider bg-transparent text-[18px] font-serif focus:border-gold outline-none transition-all placeholder:text-neutral-grey/30 px-1"
                  value={customerDetails.name}
                  onChange={e => setCustomerDetails({...customerDetails, name: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('district')}</label>
                <div className="flex items-center gap-3 border-b border-divider h-[56px] px-1 focus-within:border-gold transition-colors">
                  <MapPin size={18} className="text-gold" />
                  <input 
                    type="text" 
                    placeholder={t('enter_district')}
                    className="flex-1 bg-transparent border-none outline-none mt-1 text-[16px] font-light"
                    value={customerDetails.district}
                    onChange={e => setCustomerDetails({...customerDetails, district: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('taluk')}</label>
                <div className="flex items-center gap-3 border-b border-divider h-[56px] px-1 focus-within:border-gold transition-colors">
                  <MapPin size={18} className="text-gold" />
                  <input 
                    type="text" 
                    placeholder={t('enter_taluk')}
                    className="flex-1 bg-transparent border-none outline-none mt-1 text-[16px] font-light"
                    value={customerDetails.taluk}
                    onChange={e => setCustomerDetails({...customerDetails, taluk: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-neutral-grey pl-1 block">{t('village')}</label>
                <div className="flex items-center gap-3 border-b border-divider h-[56px] px-1 focus-within:border-gold transition-colors">
                  <MapPin size={18} className="text-gold" />
                  <input 
                    type="text" 
                    placeholder={t('enter_village')}
                    className="flex-1 bg-transparent border-none outline-none mt-1 text-[16px] font-light"
                    value={customerDetails.village}
                    onChange={e => setCustomerDetails({...customerDetails, village: e.target.value})}
                  />
                </div>
              </div>

              <button 
                disabled={!customerDetails.name || !customerDetails.district || !customerDetails.taluk || !customerDetails.village}
                onClick={() => {
                  const fullLoc = `${customerDetails.village}, ${customerDetails.taluk}, ${customerDetails.district}`;
                  setCustomerDetails(prev => ({ ...prev, location: fullLoc }));
                  nextStep();
                }} 
                className="btn-primary w-full mt-4"
              >
                {t('complete_profile')}
              </button>
            </div>
          </motion.div>
        )}

        {step === 6 && userType === 'customer' && (
          <motion.div 
            key="step6c"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-4 py-12 h-screen flex flex-col items-center justify-center text-center"
          >
            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-8 border border-emerald-100">
               <Check size={32} />
            </div>
            <h1 className="mb-4">{t('ready_to_start')}</h1>
            <p className="text-neutral-grey italic mb-12 max-w-xs">{t('ready_to_start_desc')}</p>
            
            <button 
              onClick={async () => {
                const profileData = {
                  user_type: 'customer' as const,
                  phone_number: phoneNumber,
                  name: customerDetails.name,
                  location: customerDetails.location,
                  district: customerDetails.district,
                  taluk: customerDetails.taluk,
                  village: customerDetails.village
                };
                
                await saveProfile(profileData);

                localStorage.setItem('onboarded', 'true');
                localStorage.setItem('userType', 'customer');
                localStorage.setItem('phoneNumber', phoneNumber);
                localStorage.setItem('language', language || 'en');
                navigate('/customer/dashboard');
              }} 
              className="btn-primary w-full"
            >
               {t('explore_services')}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
