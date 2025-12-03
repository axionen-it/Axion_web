import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { CONTENT } from './constants';
import { Icons } from './components/Icons';
const logoWhiteUrl = new URL('./dist/Logo_White.svg', import.meta.url).href;
const logoBlackUrl = new URL('./dist/Logo_Black.svg', import.meta.url).href;

// --- Sub Components ---

const Logo = ({ variant = 'white' }: { variant?: 'white' | 'black' }) => {
  const [imgOk, setImgOk] = useState(true);
  const src = variant === 'black' ? logoBlackUrl : logoWhiteUrl;
  if (!imgOk) {
    return (
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 flex items-center justify-center">
          <div className={`absolute inset-0 ${variant === 'black' ? 'bg-axion-dark' : 'bg-axion-blue'} rounded-lg transform -skew-x-6`}></div>
          <span className="relative text-white font-bold text-2xl font-sans z-10">A</span>
        </div>
        <div className="flex flex-col leading-none">
          <span className={`text-sm font-bold ${variant === 'black' ? 'text-axion-dark' : 'text-white'} font-arabic text-right tracking-wide`}>أكسيون</span>
          <span className={`text-lg font-bold ${variant === 'black' ? 'text-axion-dark' : 'text-white'} tracking-widest font-sans -mt-1`}>AXION</span>
        </div>
      </div>
    );
  }
  return (
    <img src={src} onError={() => setImgOk(false)} alt="Axion Logo" className="h-8 md:h-10 w-auto" />
  );
};

const Header = ({ solid = false }: { solid?: boolean }) => {
  const { language, toggleLanguage } = useLanguage();
  const t = CONTENT[language].nav;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const navLinks = [
    { label: t.home, href: '#home' },
    { label: t.about, href: '#about' },
    { label: t.services, href: '#services' },
    { label: t.contact, href: '#contact' },
  ];

  const isSolid = solid || scrolled;
  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${isSolid ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm' : 'bg-transparent backdrop-blur-0 border-b border-transparent shadow-none'}`}>
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/#home" className="hover:opacity-90 transition-opacity">
          <Logo variant={isSolid ? 'black' : 'white'} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.label}
              to={link.href.replace('#', '/#')}
              className={`${isSolid ? 'text-gray-700 hover:text-axion-blue' : 'text-white/90 hover:text-white'} font-medium transition-colors text-sm uppercase tracking-wider`}
            >
              {link.label}
            </Link>
          ))}
          <button 
            onClick={toggleLanguage}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${isSolid ? 'border border-gray-200 text-black hover:border-axion-blue hover:text-axion-blue bg-white/60' : 'border border-white/30 text-white bg-white/10 hover:bg-white/20'}`}
          >
            <Icons.Globe className="w-4 h-4" />
            <span className="text-xs font-bold">{language === 'en' ? 'العربية' : 'English'}</span>
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className={`md:hidden ${isSolid ? 'text-gray-800' : 'text-white'}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <Icons.Close /> : <Icons.Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
          <div className="fixed right-0 top-0 h-full w-[85vw] max-w-sm">
            <div className="mobile-menu-panel bg-black h-20 px-4 flex items-center justify-between">
              <Link to="/#home" className="hover:opacity-90 transition-opacity">
                <Logo variant="white" />
              </Link>
              <button
                onClick={() => setIsMenuOpen(false)}
                className={`${isSolid ? 'text-gray-800 bg-white border border-gray-300' : 'text-white bg-white/10 border border-white/30'} rounded-full p-2`}
              >
                <Icons.Close />
              </button>
            </div>
            <div className="px-0 h-[calc(100vh-5rem)]">
              <div className="mobile-menu-panel h-full bg-black text-white shadow-xl py-4 px-6 flex flex-col gap-3 overflow-y-auto">
                {navLinks.map((link) => (
                  <Link 
                    key={link.label}
                    to={link.href.replace('#', '/#')}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-white/90 font-medium py-3 rounded-lg hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
                <button 
                  onClick={() => { toggleLanguage(); setIsMenuOpen(false); }}
                  className="flex items-center gap-2 py-3 rounded-lg text-white font-bold"
                >
                  <Icons.Globe className="w-4 h-4" />
                  <span>{language === 'en' ? 'Switch to Arabic' : 'Switch to English'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const Hero = () => {
  const { language, dir } = useLanguage();
  const t = CONTENT[language].hero;

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: 'url(/hero-poster.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          crossOrigin="anonymous"
          className="w-full h-full object-cover opacity-1"
        >
          <source src="/hero.webm" type="video/webm" />
          <source src="/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-axion-blue/30 to-axion-dark/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-tr from-axion-blue/25 via-transparent to-axion-gold/25 mix-blend-overlay" />
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(800px 400px at 80% 20%, rgba(197,160,89,0.15), transparent 60%)'
        }} />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1 mb-6 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full text-sm font-semibold tracking-wide">
             EST. 2024
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6 drop-shadow-lg">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-2xl mx-auto drop-shadow-md">
            {t.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#services"
              className="inline-flex items-center justify-center gap-3 bg-axion-blue text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 border border-transparent"
            >
              {t.cta}
              {dir === 'rtl' ? <Icons.ChevronLeft /> : <Icons.ChevronRight />}
            </a>
            <a 
              href="#contact"
              className="inline-flex items-center justify-center gap-3 bg-transparent text-white border border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-axion-blue transition-all"
            >
              {language === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const { language } = useLanguage();
  const t = CONTENT[language].about;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-video md:aspect-square bg-gray-200 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="Modern Building" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decoration */}
            {/*<div className="absolute -bottom-6 -right-6 w-32 h-32 bg-axion-blue/10 rounded-lg -z-10" /> */}
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-axion-gold/20 rounded-full -z-10" />
          </div>
          
          <div>
            <h2 className="text-axion-blue font-bold tracking-widest uppercase mb-2 text-sm">{t.title}</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-axion-dark mb-6">{t.subtitle}</h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              {t.description}
            </p>
            
            <div className="space-y-6">
              <div className="border-l-4 border-axion-gold pl-6 rtl:border-l-0 rtl:border-r-4 rtl:pl-0 rtl:pr-6 bg-gray-50 p-4 rounded-r-lg rtl:rounded-r-none rtl:rounded-l-lg">
                <h4 className="font-bold text-lg mb-2 text-axion-dark">Vision 2030</h4>
                <p className="text-gray-600">{t.vision}</p>
              </div>
              <div className="border-l-4 border-axion-blue pl-6 rtl:border-l-0 rtl:border-r-4 rtl:pl-0 rtl:pr-6 bg-gray-50 p-4 rounded-r-lg rtl:rounded-r-none rtl:rounded-l-lg">
                <h4 className="font-bold text-lg mb-2 text-axion-dark">Mission</h4>
                <p className="text-gray-600">{t.mission}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const { language } = useLanguage();
  const t = CONTENT[language].services;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'building': return <Icons.Building className="w-8 h-8" />;
      case 'cpu': return <Icons.Cpu className="w-8 h-8" />;
      case 'briefcase': return <Icons.Briefcase className="w-8 h-8" />;
      case 'settings': return <Icons.Settings className="w-8 h-8" />;
      default: return <Icons.Building className="w-8 h-8" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-axion-blue font-bold tracking-widest uppercase mb-2 text-sm">{t.title}</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-axion-dark">{t.subtitle}</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.items.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-transparent hover:border-axion-blue group hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center text-axion-blue mb-6 group-hover:bg-axion-blue group-hover:text-white transition-colors duration-300">
                {getIcon(item.icon)}
              </div>
              <h4 className="text-xl font-bold text-axion-dark mb-4">{item.title}</h4>
              <p className="text-gray-500 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PrivacyPolicy = () => {
  const { language } = useLanguage();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);
  return (
    <section id="privacy" className="pt-28 md:pt-32 pb-20 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <h2 className="text-axion-blue font-bold tracking-widest uppercase mb-3 text-sm">
          {language === 'en' ? 'Privacy Policy' : 'سياسة الخصوصية'}
        </h2>
        <h3 className="text-3xl font-bold mb-6">
          {language === 'en' ? 'Your privacy matters' : 'خصوصيتك مهمة لنا'}
        </h3>
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            {language === 'en'
              ? 'We collect only the information necessary to respond to your inquiries and deliver our services. We do not sell your data.'
              : 'نجمع المعلومات الضرورية فقط للرد على استفساراتك وتقديم خدماتنا. لا نقوم ببيع بياناتك.'}
          </p>
          <p>
            {language === 'en'
              ? 'Information you provide via the contact form (name, email, message) is used to follow up on your request.'
              : 'يتم استخدام المعلومات التي تقدمها عبر نموذج الاتصال (الاسم، البريد الإلكتروني، الرسالة) للمتابعة بشأن طلبك.'}
          </p>
          <p>
            {language === 'en'
              ? 'We implement reasonable administrative and technical safeguards to protect your data.'
              : 'نطبق تدابير إدارية وتقنية معقولة لحماية بياناتك.'}
          </p>
          <p>
            {language === 'en'
              ? 'For any privacy-related questions, contact us at info@axion.sa.'
              : 'لأي أسئلة تتعلق بالخصوصية، يرجى التواصل معنا عبر info@axion.sa.'}
          </p>
        </div>
      </div>
    </section>
  );
};

const TermsOfService = () => {
  const { language } = useLanguage();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, []);
  return (
    <section id="terms" className="pt-28 md:pt-32 pb-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <h2 className="text-axion-blue font-bold tracking-widest uppercase mb-3 text-sm">
          {language === 'en' ? 'Terms of Service' : 'شروط الخدمة'}
        </h2>
        <h3 className="text-3xl font-bold mb-6">
          {language === 'en' ? 'Using our website' : 'استخدام موقعنا'}
        </h3>
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            {language === 'en'
              ? 'By using this website, you agree to act in accordance with applicable laws in the Kingdom of Saudi Arabia.'
              : 'باستخدامك لهذا الموقع، فإنك توافق على الالتزام بالقوانين المعمول بها في المملكة العربية السعودية.'}
          </p>
          <p>
            {language === 'en'
              ? 'Content is provided for informational purposes and may be updated without prior notice.'
              : 'يتم توفير المحتوى للأغراض المعلوماتية وقد يتم تحديثه دون إشعار مسبق.'}
          </p>
          <p>
            {language === 'en'
              ? 'Unauthorized use, reproduction, or distribution of content is prohibited.'
              : 'يحظر الاستخدام أو النسخ أو التوزيع غير المصرح به للمحتوى.'}
          </p>
          <p>
            {language === 'en'
              ? 'For service agreements and project work, contractual terms agreed with Axion prevail.'
              : 'بالنسبة لاتفاقيات الخدمات وأعمال المشاريع، تسري الشروط التعاقدية المتفق عليها مع أكسيون.'}
          </p>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { language } = useLanguage();
  const t = CONTENT[language].contact;
  const [notRobot, setNotRobot] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { ok: boolean; msg: string }>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notRobot || loading) return;
    setLoading(true);
    setResult(null);
    try {
      const companyEmail = CONTENT[language].contact.email;
      const subject = 'web_contact';
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailto = `mailto:${encodeURIComponent(companyEmail)}?subject=${encodeURIComponent(subject)}&cc=${encodeURIComponent(email)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      setResult({ ok: true, msg: language === 'ar' ? 'تم فتح نافذة البريد' : 'Email composer opened' });
    } catch (err) {
      setResult({ ok: false, msg: language === 'ar' ? 'تعذر الاتصال بالخدمة' : 'Could not reach the service' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-axion-blue text-white relative overflow-hidden">
       {/* Background Map Effect */}
       <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
       <div className="absolute bottom-0 right-0 w-96 h-96 bg-axion-light-blue/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-axion-gold font-bold tracking-widest uppercase mb-2 text-sm">{t.title}</h2>
            <h3 className="text-4xl font-bold mb-8">{t.subtitle}</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-lg">
                  <Icons.MapPin className="w-6 h-6 text-axion-gold" />
                </div>
                <div>
                  <h5 className="font-bold text-lg mb-1">{language === 'en' ? 'Our Location' : 'موقعنا'}</h5>
                  <p className="text-gray-200">{t.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-lg">
                  <Icons.Phone className="w-6 h-6 text-axion-gold" />
                </div>
                <div>
                  <h5 className="font-bold text-lg mb-1">{language === 'en' ? 'Call Us' : 'اتصل بنا'}</h5>
                  <p className="text-gray-200 dir-ltr">{t.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-lg">
                  <Icons.Mail className="w-6 h-6 text-axion-gold" />
                </div>
                <div>
                  <h5 className="font-bold text-lg mb-1">{language === 'en' ? 'Email Us' : 'راسلنا'}</h5>
                  <p className="text-gray-200">{t.email}</p>
                </div>
              </div>
            </div>
          </div>

          <form className="bg-white p-8 rounded-2xl shadow-xl text-gray-800" onSubmit={handleSubmit}>
            <h4 className="text-2xl font-bold text-axion-dark mb-6">{language === 'en' ? 'Send us a message' : 'أرسل لنا رسالة'}</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-600">{t.form.name}</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-axion-blue focus:ring-1 focus:ring-axion-blue transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-600">{t.form.email}</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-axion-blue focus:ring-1 focus:ring-axion-blue transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-600">{t.form.message}</label>
                <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-axion-blue focus:ring-1 focus:ring-axion-blue transition-colors"></textarea>
              </div>
              <div className="flex items-center gap-3">
                <input
                  id="notRobot"
                  type="checkbox"
                  className="w-4 h-4 accent-axion-blue"
                  checked={notRobot}
                  onChange={(e) => setNotRobot(e.target.checked)}
                />
                <label htmlFor="notRobot" className="text-sm text-gray-700">{language === 'ar' ? 'أنا لست روبوت' : "I'm not a robot"}</label>
              </div>
              <button disabled={!notRobot || loading || !name || !email || !message} className={`w-full bg-axion-blue text-white font-bold py-4 rounded-lg transition-colors shadow-lg ${(!notRobot || loading) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-800'}`}>
                {loading ? (language === 'ar' ? 'جارٍ الإرسال...' : 'Sending...') : t.form.submit}
              </button>
              {result && (
                <p className={`text-sm ${result.ok ? 'text-green-600' : 'text-red-600'} mt-2`}>{result.msg}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const { language } = useLanguage();
  const t = CONTENT[language].footer;

  return (
    <footer className="bg-axion-dark text-gray-400 py-12 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8 border-b border-gray-800 pb-8">
          <div className="col-span-1 md:col-span-2">
            <Logo variant="white" />
            <p className="mt-4 text-sm max-w-sm">
              {language === 'en' 
                ? 'Building the future with advanced technology and sustainable infrastructure solutions in Saudi Arabia.' 
                : 'نبني المستقبل بحلول تقنية وبنية تحتية مستدامة في المملكة العربية السعودية.'}
            </p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-4">{language === 'en' ? 'Legal' : 'قانوني'}</h5>
          <ul className="space-y-2 text-sm">
              <li><Link to="/privacy" className="hover:text-axion-light-blue">{t.privacy}</Link></li>
              <li><Link to="/terms" className="hover:text-axion-light-blue">{t.terms}</Link></li>
              <li>
                <a href="https://qr.saudibusiness.gov.sa/viewcr?nCrNumber=5z4t5kG8/vlx9K+xSNVE9Q==" target="_blank" rel="noopener noreferrer" className="hover:text-axion-light-blue flex items-center gap-1">
                   {language === 'en' ? 'C.R. Details' : 'السجل التجاري'}
                   <Icons.Globe className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm">
            {t.rights}
          </div>
        </div>
      </div>
    </footer>
  );
};

const MainContent = () => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <LanguageProvider>
      <Routes>
        <Route path="/" element={<MainContent />} />
        <Route path="/privacy" element={<><Header solid /><PrivacyPolicy /><Footer /></>} />
        <Route path="/terms" element={<><Header solid /><TermsOfService /><Footer /></>} />
      </Routes>
    </LanguageProvider>
  );
};

export default App;
