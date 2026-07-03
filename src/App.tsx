import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Award, 
  Sparkles, 
  Phone, 
  Mail, 
  Linkedin, 
  MapPin, 
  ArrowRight, 
  ChevronRight, 
  Download, 
  Printer, 
  Share2, 
  Send, 
  CheckCircle, 
  Menu, 
  X, 
  ExternalLink, 
  FileText, 
  Check, 
  Zap, 
  BookOpen,
  MousePointerClick,
  Copy,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Import our custom data and components
import { 
  EDUCATION_DATA, 
  EXPERIENCE_DATA, 
  PROJECT_DATA, 
  SKILL_CATEGORIES, 
  ACTIVITIES_DATA, 
  STRENGTHS_DATA, 
  GOAL_DATA 
} from './data';
import InteractiveFeed from './components/InteractiveFeed';
import AISandbox from './components/AISandbox';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedText, setCopiedText] = useState<'email' | 'phone' | null>(null);
  
  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    role: 'intern', // intern, freelance, discussion
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Printable Resume View State
  const [resumeMode, setResumeMode] = useState(false);

  // Active section spying
  const [activeSection, setActiveSection] = useState('tong-quan');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['tong-quan', 'hoc-van', 'kinh-nghiem', 'phong-lab', 'du-an', 'ky-nang', 'hoat-dong', 'lien-he'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!contactForm.name.trim()) errors.name = 'Vui lòng nhập họ tên của bạn';
    if (!contactForm.email.trim()) {
      errors.email = 'Vui lòng nhập email';
    } else if (!/\S+@\S+\.\S+/.test(contactForm.email)) {
      errors.email = 'Email không đúng định dạng';
    }
    if (!contactForm.message.trim()) errors.message = 'Vui lòng nhập nội dung tin nhắn';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setFormSubmitted(true);
    // Simulate API call saving
    setTimeout(() => {
      // Keep state true to show success modal/view
    }, 1000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={`min-h-screen selection:bg-ink selection:text-white antialiased font-sans ${resumeMode ? 'bg-white text-black' : 'bg-paper text-ink'}`}>
      
      {/* 1. TOP HEADER NAVIGATION */}
      <header className="sticky top-0 z-50 bg-[#fdfdfc]/95 backdrop-blur-md border-b border-[#e5e5e2] print:hidden transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <a href="#tong-quan" className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight group">
            <span className="w-2 h-2 rounded-full bg-ink group-hover:scale-110 transition-transform" />
            <span className="text-ink">NHNL / CREATIVE</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: 'tong-quan', label: 'Tổng quan' },
              { id: 'kinh-nghiem', label: 'Kinh nghiệm' },
              { id: 'phong-lab', label: 'Phòng Lab Content' },
              { id: 'ky-nang', label: 'Kỹ năng' },
              { id: 'hoat-dong', label: 'Hoạt động' },
            ].map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium tracking-tight transition-all relative ${
                  activeSection === section.id 
                    ? 'text-ink' 
                    : 'text-[#888888] hover:text-ink'
                }`}
              >
                {section.label}
                {activeSection === section.id && (
                  <motion.span 
                    layoutId="activeNavIndicator" 
                    className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-ink"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Action buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setResumeMode(!resumeMode)}
              className="px-3.5 py-1.5 rounded-md border border-[#e5e5e2] text-xs font-mono font-medium flex items-center gap-1.5 hover:bg-paper-alt transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#666666]" />
              <span>{resumeMode ? 'Xem dạng Web' : 'Bản sơ yếu lý lịch'}</span>
            </button>
            <a
              href="#lien-he"
              className="px-4 py-2 rounded-md bg-[#1a1a1a] text-[#fdfdfc] hover:bg-[#333333] text-xs font-mono font-medium tracking-tight transition-colors duration-200"
            >
              Liên Hệ Gửi Thư →
            </a>
          </div>

          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-md border border-[#e5e5e2] hover:bg-paper-alt"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden fixed top-[60px] left-0 w-full bg-[#fdfdfc] border-b border-[#e5e5e2] z-40 p-4 shadow-sm print:hidden"
          >
            <nav className="flex flex-col gap-2">
              <a 
                href="#tong-quan" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-md font-mono text-xs font-medium text-[#666666] hover:text-ink hover:bg-paper-alt"
              >
                Tổng quan
              </a>
              <a 
                href="#kinh-nghiem" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-md font-mono text-xs font-medium text-[#666666] hover:text-ink hover:bg-paper-alt"
              >
                Kinh nghiệm & Dự án
              </a>
              <a 
                href="#phong-lab" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-md font-mono text-xs font-medium text-[#666666] hover:text-ink hover:bg-paper-alt"
              >
                Trải nghiệm Content & AI Lab
              </a>
              <a 
                href="#ky-nang" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-md font-mono text-xs font-medium text-[#666666] hover:text-ink hover:bg-paper-alt"
              >
                Kỹ năng chuyên môn
              </a>
              <a 
                href="#hoat-dong" 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-md font-mono text-xs font-medium text-[#666666] hover:text-ink hover:bg-paper-alt"
              >
                Hoạt động sinh viên
              </a>
              <div className="h-px bg-[#e5e5e2] my-1" />
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setResumeMode(!resumeMode);
                    setMobileMenuOpen(false);
                  }}
                  className="flex-1 px-3 py-2 rounded-md border border-[#e5e5e2] text-xs font-mono font-medium text-center hover:bg-paper-alt"
                >
                  {resumeMode ? 'Web Mode' : 'Resume Mode'}
                </button>
                <a
                  href="#lien-he"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 px-3 py-2 rounded-md bg-[#1a1a1a] text-[#fdfdfc] text-xs font-mono font-medium text-center hover:bg-[#333333]"
                >
                  Liên hệ
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. PRINT / RESUME MODE OVERLAY BANNER */}
      {resumeMode && (
        <div className="bg-mustard/20 border-b border-mustard/30 py-3 px-4 print:hidden text-center text-xs font-mono font-bold text-amber-900 flex justify-center items-center gap-3">
          <span>📄 Bạn đang xem Bản sơ yếu lý lịch chuẩn mực, tối ưu hóa để In ấn hoặc Lưu trữ PDF.</span>
          <button 
            onClick={handlePrint}
            className="bg-amber-800 text-white px-2.5 py-1 rounded hover:bg-amber-900 flex items-center gap-1 transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>In / Xuất PDF</span>
          </button>
          <button 
            onClick={() => setResumeMode(false)}
            className="underline hover:text-amber-950 font-normal ml-2"
          >
            Quay lại web
          </button>
        </div>
      )}

      {/* 3. MAIN CONTAINER */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        
        {/* RESUME SINGLE PAGE PRINT VIEW */}
        {resumeMode ? (
          <div className="bg-white text-black p-8 sm:p-12 border border-ink/10 rounded-2xl shadow-sm max-w-4xl mx-auto font-sans print:border-none print:p-0">
            {/* Header */}
            <div className="border-b-2 border-ink pb-6 flex flex-col sm:flex-row justify-between items-start gap-4">
              <div>
                <h1 className="text-3xl font-extrabold font-heading tracking-tight">NGUYỄN HỮU NHẬT LONG</h1>
                <p className="text-coral-deep font-mono text-sm font-bold tracking-wider uppercase mt-1">
                  Content Marketing Intern
                </p>
                <p className="text-ink-soft text-xs mt-2 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> Phenikaa University · Ngành Kinh doanh Quốc tế
                </p>
              </div>
              <div className="text-right sm:text-right font-mono text-xs text-ink-soft space-y-1">
                <p className="flex items-center justify-end gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-coral" />
                  <span>hphuonglis02@gmail.com</span>
                </p>
                <p className="flex items-center justify-end gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-teal" />
                  <span>033 999 9999</span>
                </p>
                <p className="flex items-center justify-end gap-1.5">
                  <Linkedin className="w-3.5 h-3.5 text-blue-600" />
                  <span>linkedin.com/in/nhatlong-creative</span>
                </p>
              </div>
            </div>

            {/* Resume Body */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-8">
              {/* Left Column (8 cols) */}
              <div className="md:col-span-8 space-y-8">
                
                {/* Executive Summary */}
                <section>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-coral border-b border-ink/10 pb-1 mb-3">
                    Mục tiêu nghề nghiệp
                  </h3>
                  <p className="text-xs leading-relaxed text-ink-soft">
                    {GOAL_DATA.quote}
                  </p>
                </section>

                {/* Experience */}
                <section>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-coral border-b border-ink/10 pb-1 mb-4">
                    Kinh nghiệm thực tập & hoạt động
                  </h3>
                  <div className="space-y-6">
                    {EXPERIENCE_DATA.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-baseline">
                          <h4 className="font-bold text-sm text-ink">{exp.role}</h4>
                          <span className="text-[10.5px] font-mono text-ink-faint">{exp.period}</span>
                        </div>
                        <p className="text-xs font-bold text-ink-soft mb-2">{exp.org}</p>
                        <ul className="list-disc list-inside space-y-1">
                          {exp.bullets.map((bullet, i) => (
                            <li key={i} className="text-xs text-ink-soft leading-relaxed pl-1 list-none relative before:content-['•'] before:text-coral before:absolute before:-left-1 pl-4">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Core projects */}
                <section>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-coral border-b border-ink/10 pb-1 mb-3">
                    Dự án tiêu biểu
                  </h3>
                  <div>
                    <h4 className="font-bold text-sm text-ink">{PROJECT_DATA.title}</h4>
                    <p className="text-xs text-ink-soft leading-relaxed mt-1 mb-2">
                      {PROJECT_DATA.description}
                    </p>
                    <ul className="list-disc list-inside space-y-1">
                      {PROJECT_DATA.bullets.map((b, i) => (
                        <li key={i} className="text-xs text-ink-soft leading-relaxed list-none relative before:content-['•'] before:text-mustard before:absolute before:-left-1 pl-4">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>

              {/* Right Column (4 cols) */}
              <div className="md:col-span-4 space-y-8">
                {/* Education */}
                <section>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-coral border-b border-ink/10 pb-1 mb-3">
                    Học vấn
                  </h3>
                  <div>
                    <h4 className="font-bold text-xs text-ink">{EDUCATION_DATA.school}</h4>
                    <p className="text-[11px] text-ink-soft mt-1">{EDUCATION_DATA.major}</p>
                    <span className="inline-block mt-2 text-[9px] font-mono font-bold bg-teal/10 text-teal px-2 py-0.5 rounded">
                      {EDUCATION_DATA.status}
                    </span>
                  </div>
                </section>

                {/* Skills */}
                <section>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-coral border-b border-ink/10 pb-1 mb-3">
                    Kỹ năng cốt lõi
                  </h3>
                  <div className="space-y-4">
                    {SKILL_CATEGORIES.map((cat) => (
                      <div key={cat.title}>
                        <h5 className="text-[10px] font-mono font-bold text-ink-faint uppercase mb-1.5">
                          {cat.title}
                        </h5>
                        <div className="flex flex-wrap gap-1">
                          {cat.skills.map((s) => (
                            <span key={s.name} className="text-[10px] border border-ink/10 bg-paper px-2 py-0.5 rounded">
                              {s.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Key Strengths */}
                <section>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-coral border-b border-ink/10 pb-1 mb-3">
                    Điểm mạnh
                  </h3>
                  <ul className="space-y-1.5">
                    {STRENGTHS_DATA.map((str, i) => (
                      <li key={i} className="text-[11px] text-ink-soft leading-snug pl-3 relative before:content-['✓'] before:text-teal before:absolute before:left-0 before:font-bold">
                        {str}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Student Activities */}
                <section>
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-coral border-b border-ink/10 pb-1 mb-3">
                    Hoạt động
                  </h3>
                  <ul className="space-y-2">
                    {ACTIVITIES_DATA.map((act) => (
                      <li key={act.id} className="text-[11px] text-ink-soft leading-snug">
                        <b>{act.text}</b> <span className="block text-[10px] text-ink-faint mt-0.5">{act.details}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            {/* Print Footer */}
            <div className="mt-12 pt-6 border-t border-ink/10 text-center text-[10px] font-mono text-ink-faint hidden print:block">
              Sơ yếu lý lịch được tạo từ Portfolio của Nguyễn Hữu Nhật Long · 2026
            </div>
          </div>
        ) : (
          /* STANDARD WEB VIEW - HIGHLY IMMERSIVE */
          <div className="space-y-16 sm:space-y-24">
            
            {/* SECTION 1: HERO CONTAINER */}
            <section id="tong-quan" className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center pt-2 sm:pt-6">
              {/* Left Column: Introductions */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-paper-alt border border-[#e5e5e2] text-ink">
                  <Sparkles className="w-3.5 h-3.5 text-[#888888]" />
                  <span className="font-mono text-[10.5px] font-medium tracking-wider uppercase">
                    Sẵn sàng gia nhập đội ngũ Marketing Intern
                  </span>
                </div>

                <div className="space-y-3">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-[#888888] uppercase block">
                    Kể câu chuyện thương hiệu qua nội dung thông minh
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light font-heading tracking-tight leading-tight text-ink">
                    Nguyễn Hữu <br />
                    <span className="font-serif italic font-normal border-b-[2px] border-ink pb-1 inline-block">
                      Nhật Long
                    </span>
                  </h1>
                </div>

                <p className="text-[#666666] text-sm sm:text-base leading-relaxed max-w-lg font-light">
                  Mình là một người viết sáng tạo, một người kể chuyện bằng hình ảnh và video ngắn. Hiện tại, mình đang học ngành <strong className="font-medium text-ink">Kinh doanh Quốc tế tại Phenikaa University</strong>. Mình thích đưa tư duy chiến lược của Kinh doanh bổ trợ vào từng bài viết content để tạo dựng tương tác hiệu quả nhất.
                </p>

                {/* Call-to-actions */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="#kinh-nghiem"
                    className="px-5 py-3 rounded-md bg-[#1a1a1a] text-white hover:bg-[#333333] text-xs font-mono font-medium tracking-tight transition-colors duration-200 flex items-center gap-1.5"
                  >
                    <span>Xem kinh nghiệm</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#phong-lab"
                    className="px-5 py-3 rounded-md border border-[#e5e5e2] bg-card text-ink hover:bg-paper-alt transition-colors duration-200 text-xs font-mono font-medium tracking-tight flex items-center gap-1.5"
                  >
                    <span>Dùng thử Prompt Sandbox</span>
                    <Zap className="w-3.5 h-3.5 text-[#888888]" />
                  </a>
                </div>

                {/* Real-time Copy contacts box */}
                <div className="pt-6 border-t border-[#e5e5e2] grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
                  <div className="bg-card p-3 rounded-md border border-[#e5e5e2] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-md bg-paper-alt text-ink flex items-center justify-center">
                        <Mail className="w-4 h-4 text-[#666666]" />
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-[#888888] uppercase block">Hộp thư cá nhân</span>
                        <span className="text-xs font-mono font-semibold text-ink">hphuonglis02@gmail.com</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleCopy('hphuonglis02@gmail.com', 'email')}
                      className="p-1.5 rounded hover:bg-paper-alt text-[#666666] hover:text-ink relative"
                      title="Sao chép"
                    >
                      {copiedText === 'email' ? <Check className="w-3.5 h-3.5 text-ink" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedText === 'email' && (
                        <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-ink text-paper text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap font-mono">
                          Đã chép!
                        </span>
                      )}
                    </button>
                  </div>

                  <div className="bg-card p-3 rounded-md border border-[#e5e5e2] flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-md bg-paper-alt text-ink flex items-center justify-center">
                        <Phone className="w-4 h-4 text-[#666666]" />
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-[#888888] uppercase block">Số điện thoại</span>
                        <span className="text-xs font-mono font-semibold text-ink">033 999 9999</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleCopy('033 999 9999', 'phone')}
                      className="p-1.5 rounded hover:bg-paper-alt text-[#666666] hover:text-ink relative"
                      title="Sao chép"
                    >
                      {copiedText === 'phone' ? <Check className="w-3.5 h-3.5 text-ink" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedText === 'phone' && (
                        <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-ink text-paper text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap font-mono">
                          Đã chép!
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Persona Panel */}
              <div className="lg:col-span-5">
                <div className="relative">
                  {/* Persona Card */}
                  <div className="bg-card border border-[#e5e5e2] rounded-lg overflow-hidden shadow-sm transition-all duration-300">
                    <div className="bg-paper-alt px-5 py-3.5 border-b border-[#e5e5e2] flex items-center justify-between">
                      <div className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#e5e5e2]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#e5e5e2]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#e5e5e2]" />
                      </div>
                      <span className="font-mono text-[9px] font-medium text-[#888888] tracking-wider uppercase">
                        nhnl.profile_v2.json
                      </span>
                    </div>

                    <div className="p-6 space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-[#1a1a1a] border border-[#e5e5e2] flex items-center justify-center text-white font-serif italic text-lg font-light">
                          L
                        </div>
                        <div>
                          <h3 className="font-serif font-medium text-base text-ink tracking-tight">Nguyễn Hữu Nhật Long</h3>
                          <p className="text-xs font-mono text-[#666666] font-light">Content Creator / Marketing Intern</p>
                          <p className="text-[10px] text-[#888888] mt-0.5">📍 Phenikaa University, Hà Nội</p>
                        </div>
                      </div>

                      <div className="bg-paper border border-[#e5e5e2] rounded-md p-4 text-xs text-[#666666] space-y-1.5 leading-relaxed font-light">
                        <span className="font-medium text-ink block uppercase text-[9px] font-mono tracking-wider">
                          ⚡ Tôn chỉ sáng tạo:
                        </span>
                        "Không viết chỉ để lấp chỗ trống. Viết để mở cửa tâm trí, đánh thức sự tò mò và tạo dựng giá trị chuyển đổi thực sự cho doanh nghiệp."
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-center pt-2">
                        <div className="bg-paper-alt border border-[#e5e5e2] p-2.5 rounded-md">
                          <b className="block font-serif font-normal text-lg text-ink">30+</b>
                          <span className="text-[9px] font-mono text-[#888888] uppercase font-light tracking-wide">Bài viết</span>
                        </div>
                        <div className="bg-paper-alt border border-[#e5e5e2] p-2.5 rounded-md">
                          <b className="block font-serif font-normal text-lg text-ink">20+</b>
                          <span className="text-[9px] font-mono text-[#888888] uppercase font-light tracking-wide">Ấn phẩm</span>
                        </div>
                        <div className="bg-paper-alt border border-[#e5e5e2] p-2.5 rounded-md">
                          <b className="block font-serif font-normal text-lg text-ink">5-7</b>
                          <span className="text-[9px] font-mono text-[#888888] uppercase font-light tracking-wide">Sự kiện</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 2: EDUCATION SUMMARY */}
            <section id="hoc-van" className="pt-4 border-t border-[#e5e5e2]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 space-y-2">
                  <span className="font-mono text-[11px] font-medium text-[#888888] uppercase block">Nền tảng trí tuệ</span>
                  <h2 className="text-2xl sm:text-3xl font-light font-heading tracking-tight text-ink">Học vấn & Bối cảnh</h2>
                  <p className="text-[#666666] text-xs leading-relaxed font-light">
                    Sự giao thoa giữa tư duy kinh tế của ngành Kinh doanh Quốc tế tại trường Đại học Phenikaa mang lại lợi thế chiến lược cho quá trình phát triển nội dung số.
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <div className="bg-card border border-[#e5e5e2] rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start gap-6 relative overflow-hidden shadow-sm">
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-[#888888]" />
                        <span className="font-mono text-[10px] font-medium text-[#888888] tracking-wider uppercase">
                          Trường Đại học Phenikaa (Phenikaa University)
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="font-serif font-medium text-lg sm:text-xl text-ink">Ngành: Kinh doanh Quốc tế</h3>
                        <p className="text-xs text-[#666666] leading-relaxed max-w-xl font-light">
                          Chương trình đào tạo giúp Long tiếp cận sâu sắc với các môn học Hành vi người tiêu dùng, Nghiên cứu thị trường và Thương mại điện tử. Đây là bàn đạp vàng giúp thấu cảm Insight khách hàng cực kỳ sắc bén trước khi bắt tay viết bài.
                        </p>
                      </div>

                      <div className="pt-2 flex flex-wrap gap-2">
                        <span className="text-[10px] font-mono text-[#666666] bg-paper-alt px-2.5 py-1 rounded border border-[#e5e5e2]">
                          #Hành_Vi_Người_Tiêu_Dùng
                        </span>
                        <span className="text-[10px] font-mono text-[#666666] bg-paper-alt px-2.5 py-1 rounded border border-[#e5e5e2]">
                          #Thương_Mại_Điện_Tử
                        </span>
                      </div>
                    </div>

                    <span className="bg-paper-alt text-[#666666] text-[10px] font-mono font-medium tracking-wider px-3 py-1 rounded border border-[#e5e5e2] self-start shrink-0">
                      ĐANG THEO HỌC
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 3: TIMELINE EXPERIENCE */}
            <section id="kinh-nghiem" className="pt-4 border-t border-[#e5e5e2]">
              <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-8 sm:mb-12">
                <div className="space-y-1">
                  <span className="font-mono text-[11px] font-medium text-[#888888] uppercase block">Dấu chân hành trình</span>
                  <h2 className="text-2xl sm:text-3xl font-light font-heading tracking-tight text-ink">Kinh nghiệm thực tiễn</h2>
                </div>
                <p className="text-[#666666] text-xs max-w-sm md:text-right leading-relaxed font-light">
                  Trải qua các hoạt động phát triển nội dung thực tế, từ tổ chức sự kiện giáo dục THPT đến chiến dịch video ngắn của mô hình dịch vụ giải trí.
                </p>
              </div>

              {/* Experience list mapping */}
              <div className="space-y-8">
                {EXPERIENCE_DATA.map((exp, idx) => (
                  <div 
                    key={exp.id}
                    className="group bg-card border border-[#e5e5e2] rounded-lg overflow-hidden shadow-sm transition-all duration-300 hover:border-ink"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                      {/* Left Block - Profile Icon, Role, Organization */}
                      <div className="lg:col-span-4 p-6 bg-paper-alt border-b lg:border-b-0 lg:border-r border-[#e5e5e2] flex flex-col justify-between">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-md bg-[#1a1a1a] text-[#fdfdfc] font-serif italic text-sm flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
                              {exp.avatar}
                            </div>
                            <div>
                              <h3 className="font-serif font-medium text-sm text-ink leading-tight">
                                {exp.role}
                              </h3>
                              <p className="text-xs text-[#666666] mt-0.5 font-light">{exp.org}</p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between lg:justify-start lg:gap-4">
                          <span className="text-[10px] font-mono text-[#888888] uppercase font-medium tracking-wider">
                            Dòng thời gian:
                          </span>
                          <span className="text-[10.5px] font-mono font-medium border border-[#e5e5e2] bg-card px-2.5 py-1 rounded-md text-ink">
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      {/* Right Block - Accomplishment Bullets & Tags */}
                      <div className="lg:col-span-8 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
                        <ul className="space-y-3.5">
                          {exp.bullets.map((bullet, i) => (
                            <li 
                              key={i} 
                              className="text-xs sm:text-sm text-[#666666] leading-relaxed pl-5 relative before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-ink before:absolute before:left-0.5 before:top-2 font-light"
                            >
                              {bullet}
                            </li>
                          ))}
                        </ul>

                        <div className="pt-4 border-t border-[#e5e5e2] flex flex-wrap gap-1.5">
                          {exp.tags.map((tag) => (
                            <span 
                              key={tag}
                              className="text-[10px] font-mono bg-paper-alt text-[#666666] px-2.5 py-1 rounded border border-[#e5e5e2]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 4: INTERACTIVE PLAYGROUNDS (Phòng Lab) */}
            <section id="phong-lab" className="pt-4 border-t border-[#e5e5e2]">
              <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14 space-y-2">
                <span className="font-mono text-[11px] font-medium text-[#888888] uppercase tracking-wider block">
                  Trực quan sinh động
                </span>
                <h2 className="text-2xl sm:text-3xl font-light font-heading tracking-tight text-ink mb-2">
                  Phòng Thí Nghiệm Sáng Tạo
                </h2>
                <p className="text-[#666666] text-xs sm:text-sm leading-relaxed font-light">
                  Để kiểm nghiệm năng lực viết lách và tư duy đồ họa, bạn hãy trực tiếp trải nghiệm hai mô hình tương tác độc nhất dưới đây nhé!
                </p>
              </div>

              <div className="space-y-12">
                {/* 1. Feed / Canva previewer */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#888888]" />
                    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#666666]">
                      Mô hình #1: Feed Trưng Bày Ấn Phẩm Hoạt Động
                    </span>
                  </div>
                  <InteractiveFeed />
                </div>

                {/* 2. AI sandbox prompt sandbox */}
                <div className="space-y-3 pt-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#888888]" />
                    <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#666666]">
                      Mô hình #2: AI Prompt Engineering Lab
                    </span>
                  </div>
                  <AISandbox />
                </div>
              </div>
            </section>

            {/* SECTION 5: PINNED HIGH ACTIVITY PROJECT */}
            <section id="du-an" className="pt-4 border-t border-[#e5e5e2]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <span className="font-mono text-[11px] font-medium text-[#888888] uppercase block mb-1">Thực chiến đột phá</span>
                  <h2 className="text-2xl sm:text-3xl font-light font-heading tracking-tight text-ink leading-tight">
                    Dự án tiêu biểu truyền thông
                  </h2>
                  <p className="text-[#666666] text-xs leading-relaxed font-light">
                    Dự án quản lý kế hoạch nội dung, viết bài và tổ chức chiến dịch tiếp cận truyền thông học đường là nơi Nhật Long thực hiện từ A đến Z các vai trò: Lên kịch bản, thiết kế và tối ưu xuất bản.
                  </p>
                  
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#666666] font-medium border border-[#e5e5e2] bg-paper-alt px-2.5 py-1 rounded-md">
                      <CheckCircle className="w-3.5 h-3.5 text-[#888888]" /> Đã hoàn thành trong thực tế
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-card text-ink border border-[#e5e5e2] rounded-lg p-6 sm:p-8 relative overflow-hidden shadow-sm transition-all duration-300 hover:border-ink">
                    <div className="flex justify-between items-center mb-6">
                      <span className="font-mono text-[9px] font-medium text-[#666666] uppercase tracking-wider border border-[#e5e5e2] bg-paper-alt px-3 py-1 rounded-md">
                        ★ Đã ghim nổi bật
                      </span>
                      <span className="text-[#888888] font-mono text-xs">2023 - 2024</span>
                    </div>

                    <h3 className="font-serif font-medium text-lg sm:text-xl text-ink mb-3">
                      {PROJECT_DATA.title}
                    </h3>
                    <p className="text-xs text-[#666666] leading-relaxed mb-6 font-light">
                      {PROJECT_DATA.description}
                    </p>

                    <ul className="space-y-2.5 mb-8">
                      {PROJECT_DATA.bullets.map((b, i) => (
                        <li key={i} className="text-xs text-[#666666] pl-5 relative before:content-['•'] before:text-[#888888] before:absolute before:left-0 before:font-bold font-light">
                          {b}
                        </li>
                      ))}
                    </ul>

                    {/* Stats counters */}
                    <div className="grid grid-cols-3 gap-4 border-t border-[#e5e5e2] pt-6">
                      {PROJECT_DATA.stats.map((st, i) => (
                        <div key={i} className="text-center sm:text-left">
                          <span className="block font-serif font-normal text-2xl text-ink">{st.value}</span>
                          <span className="font-mono text-[9px] text-[#888888] uppercase tracking-wider">{st.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 6: DETAILED SKILLS RADAR BAR */}
            <section id="ky-nang" className="pt-4 border-t border-[#e5e5e2]">
              <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-8 sm:mb-12">
                <div className="space-y-1">
                  <span className="font-mono text-[11px] font-medium text-[#888888] uppercase block">Năng lượng chuyên môn</span>
                  <h2 className="text-2xl sm:text-3xl font-light font-heading tracking-tight text-ink">Bản đồ Kỹ năng</h2>
                </div>
                <p className="text-[#666666] text-xs max-w-sm md:text-right leading-relaxed font-light">
                  Nhóm năng lực cụ thể phân chia theo Marketing chiến lược, phần mềm thiết kế sáng tạo, và hệ kỹ năng mềm liên kết tập thể.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                {SKILL_CATEGORIES.map((cat, idx) => {
                  return (
                    <div 
                      key={cat.title} 
                      className="bg-card border border-[#e5e5e2] rounded-lg p-5 sm:p-6 space-y-5 flex flex-col justify-between shadow-sm hover:border-ink transition-colors duration-300"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-[#e5e5e2] pb-2.5">
                          <h3 className="font-mono font-medium text-xs text-ink uppercase tracking-wider">
                            {cat.title}
                          </h3>
                          <span className="w-2 h-2 rounded-full bg-ink" />
                        </div>

                        <div className="space-y-4">
                          {cat.skills.map((skill) => (
                            <div key={skill.name} className="space-y-1.5">
                              <div className="flex justify-between items-baseline text-xs">
                                <span className="font-sans font-medium text-ink">{skill.name}</span>
                                <span className="font-mono text-[10px] text-[#888888] font-medium">{skill.level}%</span>
                              </div>
                              {/* Animated Skill progress bar */}
                              <div className="h-1.5 w-full bg-paper-alt border border-[#e5e5e2] rounded-full overflow-hidden">
                                <div 
                                  className="h-full rounded-full transition-all duration-500 bg-ink" 
                                  style={{ width: `${skill.level}%` }}
                                />
                              </div>
                              {skill.desc && (
                                <p className="text-[10px] text-[#888888] leading-normal mt-0.5 font-light">
                                  {skill.desc}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#e5e5e2] text-[10px] font-mono text-[#888888] font-light">
                        {idx === 0 && '💡 Ứng dụng: Lên lịch phát triển nội dung số.'}
                        {idx === 1 && '🎨 Công cụ: Thiết kế đồ họa và sản xuất clip ngắn.'}
                        {idx === 2 && '🤝 Thái độ: Chủ động, hợp tác, không ngại khó.'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* SECTION 7: STRENGTHS & ACTIVITIES */}
            <section id="hoat-dong" className="pt-4 border-t border-[#e5e5e2] grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
              
              {/* Left Column (Activities) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="font-mono text-[11px] font-medium text-[#888888] uppercase block mb-1">Môi trường thử lửa</span>
                  <h2 className="text-2xl sm:text-3xl font-light font-heading tracking-tight text-ink">Hoạt động tập thể</h2>
                </div>
 
                <div className="divide-y divide-[#e5e5e2]">
                  {ACTIVITIES_DATA.map((act, i) => (
                    <div key={act.id} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4 group">
                      <span className="font-mono text-xs font-medium text-ink bg-paper-alt border border-[#e5e5e2] w-8 h-8 rounded-md flex items-center justify-center shrink-0">
                        0{i + 1}
                      </span>
                      <div className="space-y-1">
                        <h4 className="font-sans font-medium text-sm text-ink group-hover:text-ink transition-colors">
                          {act.text}
                        </h4>
                        {act.details && (
                          <p className="text-xs text-[#666666] leading-relaxed font-light">
                            {act.details}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
 
              {/* Right Column (Strengths) */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="font-mono text-[11px] font-medium text-[#888888] uppercase block mb-1">Giá trị cốt lõi</span>
                  <h2 className="text-2xl sm:text-3xl font-light font-heading tracking-tight text-ink">Điểm mạnh tự tin</h2>
                </div>
 
                <div className="grid grid-cols-1 gap-3">
                  {STRENGTHS_DATA.map((str, i) => (
                    <div 
                      key={i} 
                      className="bg-card border border-[#e5e5e2] rounded-lg p-4 flex items-start gap-3 hover:border-ink transition-colors duration-300 shadow-sm"
                    >
                      <CheckCircle className="w-4 h-4 text-[#888888] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-[#666666] leading-relaxed font-light">
                        {str}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
 
            {/* SECTION 8: OBJECTIVE STATEMENT */}
            <section className="pt-4 border-t border-[#e5e5e2]">
              <div className="bg-card border border-[#e5e5e2] rounded-lg p-6 sm:p-10 relative overflow-hidden shadow-sm">
                <div className="absolute top-2 left-4 text-7xl font-serif text-[#e5e5e2] pointer-events-none select-none">
                  “
                </div>
                
                <div className="relative z-10 max-w-3xl mx-auto text-center space-y-5">
                  <span className="font-mono text-[11px] font-medium text-[#888888] uppercase tracking-wider block">
                    Bản sắc & Khát khao cống hiến
                  </span>
                  <p className="text-base sm:text-lg text-ink font-serif italic leading-relaxed font-light">
                    "{GOAL_DATA.quote}"
                  </p>
                  
                  <div className="pt-4 border-t border-[#e5e5e2] flex flex-col items-center justify-center gap-2">
                    <span className="font-mono text-[9px] text-[#888888] uppercase font-medium">
                      Các vị trí hướng tới:
                    </span>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {GOAL_DATA.targetRoles.map((role) => (
                        <span key={role} className="text-[10px] font-mono font-medium bg-paper-alt text-[#666666] px-2.5 py-1 rounded border border-[#e5e5e2]">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
 
            {/* SECTION 9: POLISHED CONTACT FORM */}
            <section id="lien-he" className="pt-4 border-t border-[#e5e5e2]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left block Info */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-1">
                    <span className="font-mono text-[11px] font-medium text-[#888888] uppercase block">Gửi lời chào</span>
                    <h2 className="text-2xl sm:text-3xl font-light font-heading tracking-tight text-ink">Kết nối & Hợp tác</h2>
                    <p className="text-[#666666] text-xs leading-relaxed font-light mt-2">
                      Bạn đang tìm kiếm một thực tập sinh Content Marketing tràn đầy năng lượng sáng tạo, không ngại va chạm thực tế và say mê số liệu? Hãy gửi lời nhắn tới Nhật Long ngay hôm nay!
                    </p>
                  </div>
 
                  <div className="bg-card border border-[#e5e5e2] rounded-lg p-5 space-y-4 shadow-sm">
                    <h3 className="font-mono text-xs font-medium text-[#1a1a1a] uppercase tracking-wider border-b border-[#e5e5e2] pb-2">
                      Thông tin liên hệ trực tiếp
                    </h3>
                    
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-[#888888]" />
                        <div>
                          <span className="text-[9px] text-[#888888] uppercase block">Gửi Email trực tiếp</span>
                          <a href="mailto:hphuonglis02@gmail.com" className="font-medium text-ink hover:underline">
                            hphuonglis02@gmail.com
                          </a>
                        </div>
                      </div>
 
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-[#888888]" />
                        <div>
                          <span className="text-[9px] text-[#888888] uppercase block">Gọi điện / Zalo</span>
                          <a href="tel:0339999999" className="font-medium text-ink hover:underline">
                            033 999 9999
                          </a>
                        </div>
                      </div>
 
                      <div className="flex items-center gap-2.5">
                        <Linkedin className="w-4 h-4 text-[#888888]" />
                        <div>
                          <span className="text-[9px] text-[#888888] uppercase block">Mạng xã hội công việc</span>
                          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="font-medium text-ink hover:underline flex items-center gap-0.5">
                            <span>linkedin.com/in/nhatlong-creative</span>
                            <ArrowUpRight className="w-3 h-3 text-[#888888]" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
 
                {/* Right block: Polished Form with validation and feedback */}
                <div className="lg:col-span-7 bg-card border border-[#e5e5e2] rounded-lg p-6 sm:p-8 shadow-sm">
                  {formSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8 space-y-4"
                    >
                      <div className="w-14 h-14 bg-paper-alt text-ink rounded-full flex items-center justify-center mx-auto border border-[#e5e5e2]">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-serif font-medium text-lg text-ink">Gửi thông điệp thành công!</h3>
                        <p className="text-xs text-[#666666] max-w-md mx-auto leading-relaxed font-light">
                          Cảm ơn bạn đã quan tâm gửi thư liên hệ hợp tác đến Nhật Long. Email phản hồi chính thức sẽ được gửi tới bạn trong vòng 24 giờ tới nhé!
                        </p>
                      </div>
                      <div className="pt-2">
                        <button
                          onClick={() => {
                            setFormSubmitted(false);
                            setContactForm({ name: '', email: '', role: 'intern', message: '' });
                          }}
                          className="px-4 py-2 rounded-md bg-[#1a1a1a] text-[#fdfdfc] hover:bg-[#333333] text-xs font-mono font-medium transition-colors duration-200"
                        >
                          Gửi tin nhắn mới
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name input */}
                        <div className="space-y-1.5">
                          <label className="text-[10.5px] font-mono font-medium text-[#666666] uppercase block">
                            Họ tên của bạn *
                          </label>
                          <input
                            type="text"
                            value={contactForm.name}
                            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                            placeholder="Nhập tên..."
                            className={`w-full px-3.5 py-2 rounded-md border text-xs bg-paper-alt focus:outline-none focus:border-ink transition-colors ${
                              formErrors.name ? 'border-red-500 bg-red-50/10' : 'border-[#e5e5e2]'
                            }`}
                          />
                          {formErrors.name && (
                            <span className="text-[10px] text-red-500 font-mono block">{formErrors.name}</span>
                          )}
                        </div>
 
                        {/* Email input */}
                        <div className="space-y-1.5">
                          <label className="text-[10.5px] font-mono font-medium text-[#666666] uppercase block">
                            Địa chỉ Email *
                          </label>
                          <input
                            type="email"
                            value={contactForm.email}
                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                            placeholder="ten@viethuong.com"
                            className={`w-full px-3.5 py-2 rounded-md border text-xs bg-paper-alt focus:outline-none focus:border-ink transition-colors ${
                              formErrors.email ? 'border-red-500 bg-red-50/10' : 'border-[#e5e5e2]'
                            }`}
                          />
                          {formErrors.email && (
                            <span className="text-[10px] text-red-500 font-mono block">{formErrors.email}</span>
                          )}
                        </div>
                      </div>
 
                      {/* Purpose selector */}
                      <div className="space-y-1.5">
                        <label className="text-[10.5px] font-mono font-medium text-[#666666] uppercase block">
                          Mục đích kết nối
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { value: 'intern', label: 'Tuyển dụng Intern' },
                            { value: 'freelance', label: 'Dự án Freelance' },
                            { value: 'discussion', label: 'Chia sẻ chuyên môn' }
                          ].map((roleOpt) => (
                            <button
                              type="button"
                              key={roleOpt.value}
                              onClick={() => setContactForm({ ...contactForm, role: roleOpt.value })}
                              className={`p-2 rounded-md border text-xs font-medium font-sans text-center transition-colors duration-200 ${
                                contactForm.role === roleOpt.value
                                  ? 'bg-[#1a1a1a] border-[#1a1a1a] text-[#fdfdfc] shadow-sm'
                                  : 'bg-paper-alt border-[#e5e5e2] text-[#666666] hover:bg-[#e5e5e2]/40'
                              }`}
                            >
                               {roleOpt.label}
                            </button>
                          ))}
                        </div>
                      </div>
 
                      {/* Message area */}
                      <div className="space-y-1.5">
                        <label className="text-[10.5px] font-mono font-medium text-[#666666] uppercase block">
                          Nội dung tin nhắn / Đề xuất công việc *
                        </label>
                        <textarea
                          rows={4}
                          value={contactForm.message}
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                          placeholder="Xin chào Nhật Long, mình thấy Portfolio của bạn rất ấn tượng..."
                          className={`w-full px-3.5 py-2.5 rounded-md border text-xs bg-paper-alt focus:outline-none focus:border-ink transition-colors ${
                            formErrors.message ? 'border-red-500 bg-red-50/10' : 'border-[#e5e5e2]'
                          }`}
                        />
                        {formErrors.message && (
                          <span className="text-[10px] text-red-500 font-mono block">{formErrors.message}</span>
                        )}
                      </div>
 
                      {/* Submit action */}
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-md bg-[#1a1a1a] text-[#fdfdfc] hover:bg-[#333333] text-xs font-mono font-medium tracking-tight transition-colors duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Gửi thư liên hệ trực tuyến</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
 
      {/* 4. FOOTER */}
      <footer className="border-t border-[#e5e5e2] bg-paper-alt py-10 mt-16 print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="font-serif font-medium text-sm text-ink uppercase tracking-wider">
              Nguyễn Hữu Nhật Long
            </h4>
            <p className="text-xs text-[#888888] font-mono font-light">
              © 2026 · Content Marketing Intern Portfolio
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 font-mono text-xs text-[#666666] font-light">
            <a href="#tong-quan" className="hover:text-ink transition-colors">Tổng quan</a>
            <span>·</span>
            <a href="#kinh-nghiem" className="hover:text-ink transition-colors">Kinh nghiệm</a>
            <span>·</span>
            <a href="#phong-lab" className="hover:text-ink transition-colors">Phòng Lab</a>
            <span>·</span>
            <a href="#ky-nang" className="hover:text-ink transition-colors">Kỹ năng</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
