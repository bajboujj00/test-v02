import React, { useState } from 'react';
import { 
  Search, Home, Scale, BookOpen, Layers, 
  PlayCircle, FileCheck, HelpCircle, Bot, 
  GraduationCap, FileText, Award, Menu, 
  Settings, User, Bell, LayoutTemplate, 
  MousePointer2, Share2, Play, Download, 
  Headphones, ChevronDown, ChevronLeft,
  Crown, Landmark, CheckSquare, Briefcase, 
  Map, Globe, Handshake, Gavel, FileSearch, Library, X,
  Building, Calculator, Shield, ArrowLeft, ArrowRight
} from 'lucide-react';

const CATEGORIES_DATA = [
  { id: 'royal_speeches', title: 'الخطب الملكية والدستور', sub: ['الدستور', 'الخطب الملكية'], icon: Crown, color: 'amber' },
  { id: 'admin_law', title: 'القانون الإداري / التنظيم الإداري', sub: ['النشاط الإداري'], icon: Landmark, color: 'blue' },
  { id: 'organic_laws', title: 'القوانين التنظيمية للجماعات الترابية', sub: [
      'القانون التنظيمي رقم 111.14 المتعلق بالجهات (7 يوليو 2015)',
      'القانون التنظيمي رقم 112.14 المتعلق بالعمالات والأقاليم (7 يوليو 2015)',
      'القانون التنظيمي رقم 113.14 المتعلق بالجماعات (7 يوليو 2015)',
      'القانون التنظيمي لانتخابات أعضاء الجماعات الترابية'
    ], icon: BookOpen, color: 'emerald' },
  { id: 'elec_59_11', title: 'قوانين الانتخابات', sub: ['القانون التنظيمي رقم 59.11 المتعلق بانتخاب أعضاء مجالس الجماعات الترابية (21 نوفمبر 2011)'], icon: CheckSquare, color: 'purple' },
  { id: 'hr', title: 'تدبير الموارد البشرية', sub: [], icon: User, color: 'amber' },
  { id: 'public_procurement', title: 'الصفقات العمومية', sub: [
      'النصوص التنظيمية للصفقات العمومية',
      'آراء اللجنة الوطنية للطلبيات العمومية',
      'الاجتهادات القضائية المتعلقة بالصفقات العمومية',
      'تقارير المجلس الاعلى للحسابات حول الصفقات العمومية',
      'الصفقات العمومية، قراءات في الصحافة',
      'دراسات وابحاث حول الصفقات العمومية'
    ], icon: Briefcase, color: 'blue' },
  { id: 'finance', title: 'مالية الجماعات الترابية والمحاسبة العمومية', sub: [], icon: Calculator, color: 'emerald' },
  { id: 'properties', title: 'ممتلكات الجماعات الترابية', sub: [], icon: Building, color: 'purple' },
  { id: 'urban_planning', title: 'التعمير وإعداد التراب', sub: [], icon: Map, color: 'amber' },
  { id: 'dev_programs', title: 'البرامج الترابية للتنمية', sub: [], icon: Globe, color: 'blue' },
  { id: 'partnerships', title: 'اتفاقيات التعاون والشراكة', sub: [], icon: Handshake, color: 'emerald' },
  { id: 'disputes', title: 'منازعات الجماعات الترابية والمسؤولية الادارية', sub: [], icon: Gavel, color: 'purple' },
  { id: 'audit_reports', title: 'تقارير المجلس الاعلى للحسابات والمجالس الجهوية', sub: [], icon: FileSearch, color: 'amber' },
  { id: 'studies', title: 'دراسات ومقالات حول الجماعات الترابية', sub: [], icon: Library, color: 'blue' },
];

export default function App() {
  const [activeMenu, setActiveMenu] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const navigateHome = () => {
    setSelectedCategoryId(null);
    setActiveMenu('home');
  };

  const navigateToCategory = (id: string) => {
    setSelectedCategoryId(id);
    setActiveMenu('category_view');
  };
  
  const scrollToSections = () => {
    navigateHome();
    setTimeout(() => {
      document.getElementById('main-sections')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleToggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50 text-right font-sans" dir="rtl">
      <div className="flex flex-1 overflow-hidden">
        
        {/* Main Workspace Background */}
        <main className="flex-1 bg-[#e9ebee] flex items-center justify-center p-0 md:p-6 lg:p-8 overflow-auto">
          
          {/* THE ACTUAL SLIDE / WEBSITE MOCKUP */}
          <div className="relative w-full h-full max-w-[1300px] md:h-[820px] bg-[#fafafa] md:rounded-xl shadow-2xl overflow-hidden flex ring-1 ring-black/5">
            
            {/* Sidebar Menu (Toggleable) */}
            <div className={`bg-[#0a192f] text-gray-300 flex flex-col pt-6 z-20 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-64' : 'w-0'}`}>
              
              <div className="px-6 mb-8 text-center flex flex-col items-center">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-amber-500/20">
                  <Scale className="w-7 h-7 text-[#0a192f]" />
                </div>
                <h1 className="text-white font-bold text-base leading-relaxed whitespace-nowrap opacity-100 transition-opacity duration-300">
                  منصة حكامة الجماعات
                </h1>
                <p className="text-amber-400 text-[10px] mt-1 font-bold whitespace-nowrap">الإدارة الذكية للتراب</p>
              </div>

              <nav className="flex-1 px-3 pb-6 flex flex-col gap-1 overflow-y-auto custom-scrollbar">
                <MenuSection title="القائمة الرئيسية">
                  <MenuItem 
                    icon={Home} 
                    label="الرئيسية" 
                    active={activeMenu === 'home' && !selectedCategoryId} 
                    onClick={navigateHome} 
                  />
                  <MenuItem 
                    icon={Layers} 
                    label="الأقسام الرئيسية" 
                    active={activeMenu === 'category_view' || selectedCategoryId !== null} 
                    onClick={scrollToSections} 
                  />
                  <MenuItem icon={PlayCircle} label="مكتبة الفيديوهات" />
                  <MenuItem icon={GraduationCap} label="دورات تكوينية" />
                  <MenuItem icon={FileText} label="الموارد والمستندات" />
                  <MenuItem icon={FileCheck} label="اختبارات QCM" />
                  <MenuItem icon={HelpCircle} label="أسئلة شائعة" />
                </MenuSection>
              </nav>

              <div className="p-4 border-t border-white/5 mt-auto bg-black/20 flex items-center gap-3 shrink-0">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center border-2 border-amber-500 shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-white text-sm font-semibold truncate">محمد العلوي</p>
                  <p className="text-xs text-gray-400 truncate">رئيس جماعة</p>
                </div>
                <Settings className="w-4 h-4 text-gray-400 hover:text-white cursor-pointer shrink-0" />
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col bg-[#f8f9fa] relative overflow-hidden h-full">
              
              {/* Simple Top Navigation with Sidebar Toggle */}
              <div className="h-16 bg-white/95 backdrop-blur-md border-b border-gray-200 px-6 flex items-center justify-between z-10 shrink-0 shadow-sm">
                <div className="flex items-center gap-4">
                  <button onClick={handleToggleSidebar} className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-[#0a192f] transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
                    <Menu className="w-6 h-6" />
                  </button>
                  {/* Breadcrumb / Status */}
                  <div className="hidden md:flex items-center gap-2 text-xs font-bold text-gray-500">
                    <span className="cursor-pointer hover:text-emerald-600 transition-colors" onClick={navigateHome}>المنصة الرقمية</span>
                    {selectedCategoryId && (
                      <>
                        <ChevronLeft className="w-3 h-3" />
                        <span className="text-emerald-600">{CATEGORIES_DATA.find(c => c.id === selectedCategoryId)?.title}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button className="w-9 h-9 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50 transition relative">
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-amber-500 rounded-full border border-white"></span>
                  </button>
                </div>
              </div>

              {/* Dynamic View Rendering */}
              <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#f8f9fa] scroll-smooth">
                {activeMenu === 'home' && <DashboardHomeView navigateToCategory={navigateToCategory} />}
                {activeMenu === 'category_view' && selectedCategoryId && <CategoryMasterView categoryId={selectedCategoryId} onBack={navigateHome} />}
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}


/* -----------------------------------------
   VIEW: DASHBOARD / HOME (الرئيسية)
----------------------------------------- */
function DashboardHomeView({ navigateToCategory }: { navigateToCategory: (id: string) => void }) {
  return (
    <div className="w-full flex flex-col pb-16">
      
      {/* Hero Section with Massive Main Title & Search */}
      <div className="bg-[#0a192f] pt-16 pb-16 px-8 relative overflow-hidden flex flex-col items-center justify-center border-b-[6px] border-amber-500 shadow-md shrink-0">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-400 via-[#0a192f] to-[#0a192f]"></div>
        
        <div className="relative z-10 w-full max-w-3xl flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center mb-6 ring-1 ring-emerald-500/50">
              <Scale className="w-8 h-8" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight tracking-tight shadow-sm font-sans drop-shadow-md">
              قاعدة بيانات حكامة الجماعات الترابية
            </h1>
            
            <p className="text-blue-200 text-lg md:text-xl font-medium mb-10 max-w-2xl leading-relaxed">
              البوابة الشاملة للمنتخب والإطار الإداري المرجعي. تصفح القوانين، النصوص التنظيمية، والدلائل العلمية بشكل تفاعلي وذكي.
            </p>

            {/* Main Search Bar (Moved from TopHeader to Hero) */}
            <div className="w-full max-w-2xl relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-amber-500 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="ابحث عن قانون تنظيمي، دورية، أو دليل إرشادي..." 
                  className="w-full pr-14 pl-6 py-4 rounded-full bg-white border-none focus:ring-4 focus:ring-emerald-500/30 outline-none text-gray-800 transition shadow-xl font-medium text-base h-[60px]"
                />
                <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-[#0a192f] w-6 h-6 opacity-70" />
                <button className="absolute left-2 top-1/2 -translate-y-1/2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6 py-2 h-[44px] font-bold text-sm transition-colors shadow-sm">
                  بحث
                </button>
              </div>
            </div>
        </div>
      </div>

      <div className="max-w-[1100px] w-full mx-auto px-6 md:px-10 mt-10 relative z-20">
        
        {/* MAIN CATEGORIES GRID */}
        <div id="main-sections" className="mb-16">
          <SectionHeader title="الأقسام الرئيسية" icon={Layers} color="amber" noMargin={false} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-start">
            {CATEGORIES_DATA.map((cat, index) => (
              <InteractiveCategoryCard 
                key={cat.id} 
                data={cat} 
                onClick={() => navigateToCategory(cat.id)}
              />
            ))}
          </div>
        </div>

        {/* INTERACTIVE RESOURCES GRID (Kept as requested) */}
        <div>
          <SectionHeader title="الخدمات والموارد التفاعلية" icon={Bot} color="blue" noMargin={false} />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DashboardCard 
              title="الفيديوهات التعليمية المدعمة"
              description="شروحات بصرية وصوتية مفصلة مولدة بالذكاء الاصطناعي لتبسيط المفاهيم المعقدة."
              icon={Bot}
              color="blue"
              highlight={
                <div className="mt-4 flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white ring-4 ring-blue-100 flex-shrink-0 relative overflow-hidden">
                       <Bot className="w-6 h-6 z-10" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-blue-900">مساعدك الذكي</p>
                      <p className="text-xs text-blue-700">شرح "الصفقات العمومية"</p>
                    </div>
                  </div>
                  <button className="text-blue-600 bg-white p-2 rounded-full shadow-sm hover:bg-blue-600 hover:text-white transition shrink-0">
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                </div>
              }
            />

            <DashboardCard 
              title="الدورات التكوينية المستمرة"
              description="مسارات تكوين مصنفة تغطي كافة مجالات التدبير الإداري والمالي للجماعات."
              icon={GraduationCap}
              color="emerald"
              highlight={
                <div className="mt-6 flex flex-col justify-end">
                  <div className="flex justify-between items-end text-xs font-bold mb-2">
                    <span className="text-gray-500">دورة: مالية الجماعات الترابية</span>
                    <span className="text-emerald-500">75%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
              }
            />

            <DashboardCard 
              title="الوثائق والمستندات القانونية"
              description="مكتبة شاملة ومصنفة تضم كافة المراسيم القوانين التنظيمية، والدوريات الجاهزة للتحميل."
              icon={FileText}
              color="amber"
              highlight={
                <div className="mt-4 flex flex-wrap gap-2">
                   <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-md font-bold border border-amber-200 hover:bg-amber-200 transition-colors cursor-pointer">المرجع التنظيمي 113.14</span>
                   <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-md font-bold border border-amber-200 hover:bg-amber-200 transition-colors cursor-pointer">دورية الداخلية</span>
                </div>
              }
            />

            <DashboardCard 
              title="اجتياز الاختبارات وإصدار الشهادات"
              description="نظام محاكاة تفاعلي لتقييم المكتسبات مع إصدار تلقائي لشهادات النجاح المعتمدة."
              icon={Award}
              color="purple"
              highlight={
                <div className="mt-4 flex items-center justify-between bg-purple-50 p-3 rounded-lg border border-purple-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-purple-600 border border-purple-100 shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-purple-900">شهادة التدبير المالي</p>
                      <p className="text-[11px] text-purple-700">جاهزة للتحميل الآن</p>
                    </div>
                  </div>
                  <button className="text-white bg-purple-600 px-4 py-2 rounded-lg shadow-sm hover:bg-purple-700 font-bold text-[12px] transition shrink-0 focus:ring-2 focus:ring-purple-400">
                    تنزيل
                  </button>
                </div>
              }
            />
          </div>
        </div>

      </div>
    </div>
  );
}


/* -----------------------------------------
   VIEW: CATEGORY MASTER 
----------------------------------------- */
function CategoryMasterView({ categoryId, onBack }: { categoryId: string, onBack: () => void }) {
  const category = CATEGORIES_DATA.find(c => c.id === categoryId);
  if (!category) return null;
  const Icon = category.icon;

  const colorMap: any = {
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
    blue: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' }
  };
  const theme = colorMap[category.color] || colorMap.blue;

  return (
    <div className="flex-1 p-6 md:p-10 mx-auto max-w-[1100px] animate-in fade-in zoom-in-[0.98] duration-300">
      
      {/* Back Button */}
      <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-[#0a192f] font-bold text-sm mb-6 transition-colors w-fit px-2 py-1 rounded-lg hover:bg-gray-100">
        <ArrowRight className="w-5 h-5" />
        الرجوع للأقسام الرئيسية
      </button>

      {/* Category Header */}
      <div className={`bg-white rounded-2xl p-8 mb-10 shadow-sm border ${theme.border} relative overflow-hidden flex flex-col justify-between`}>
          <div className={`absolute left-0 top-0 w-64 h-64 ${theme.bg} rounded-br-full opacity-60 pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-all`}></div>
          <div className="flex items-start justify-between gap-8 z-10 relative">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${theme.bg} ${theme.text}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#0a192f] leading-tight tracking-tight">
                  {category.title}
                </h2>
              </div>
              <p className="text-gray-500 leading-relaxed text-sm max-w-2xl font-medium">
                تصفح جميع المراجع، القوانين، والوثائق المتعلقة بـ "{category.title}". هذه الواجهة منظمة لتوفير أسرع وصول للمعلومة الدقيقة.
              </p>
            </div>
          </div>
      </div>

      {/* Dynamic Subcategories Display */}
      {category.sub.length > 0 && (
        <div className="mb-12">
          <SectionHeader title="المحاور والأقسام الفرعية" icon={Layers} color="blue" noMargin={false} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {category.sub.map((subItem, i) => (
               <div key={i} className="bg-white border border-gray-200 p-5 rounded-xl hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1 hover:border-emerald-200 flex items-start gap-3">
                 <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0 group-hover:bg-emerald-50 transition-colors">
                    <FileText className="w-4 h-4 text-gray-400 group-hover:text-emerald-600 transition-colors" />
                 </div>
                 <h4 className="text-[14px] font-extrabold text-[#0a192f] leading-snug group-hover:text-emerald-700 transition-colors">{subItem}</h4>
               </div>
            ))}
          </div>
        </div>
      )}

      {/* Placeholders for additional Content blocks specific to the category */}
      <div>
         <SectionHeader title="الموارد التكميلية والمرفقات" icon={Briefcase} color="amber" noMargin={false} />
         <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
             <ListResourceItem title={`دليل إرشادي حول ${category.title}`} date="إصدار 2024" type="دليل إرشادي" fileType="PDF" />
             <ListResourceItem title="مراسلة لوزارة الداخلية ذات صلة" date="تحديث مستمر" type="دورية" fileType="Word" />
             <ListResourceItem title="عرض تقديمي ملخص للقسم" date="قابل للتحرير" type="نموذج عملي" fileType="PPT" isLast={true} />
         </div>
      </div>

    </div>
  );
}


/* -----------------------------------------
   COMPONENTS
----------------------------------------- */

// Beautiful category card with elegant hover expansion for subcategories
function InteractiveCategoryCard({ data, onClick }: { data: any, onClick: () => void }) {
  const Icon = data.icon;
  
  const colorMap: any = {
    amber: 'bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100 group-hover:bg-purple-100',
  };
  const theme = colorMap[data.color] || colorMap.blue;

  return (
    <div onClick={onClick} className="bg-white border border-gray-200 rounded-xl px-5 pt-5 pb-5 hover:shadow-xl hover:shadow-gray-200/60 cursor-pointer transition-all duration-300 group flex flex-col relative h-full">
        
        {/* Core Card Identity */}
        <div className="flex items-center gap-4 relative z-10">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${theme}`}>
            <Icon className="w-6 h-6" />
          </div>
          <h4 className="font-extrabold text-[#0a192f] text-[15px] leading-snug group-hover:text-emerald-700 transition-colors">{data.title}</h4>
        </div>
        
        {/* Hover Subcategories Reveal Engine */}
        {data.sub && data.sub.length > 0 && (
          <div className="max-h-0 opacity-0 group-hover:max-h-[500px] group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-500 ease-in-out relative z-10 overflow-hidden">
             
             <div className="mt-5 w-full h-px bg-gray-100 mb-3"></div>
             <ul className="flex flex-col gap-2.5 pb-2">
                {data.sub.map((item: string, idx: number) => (
                  <li key={idx} className="text-[12px] text-gray-500 font-bold flex items-start gap-2 hover:text-[#0a192f] transition-colors leading-relaxed">
                    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full mt-1.5 shrink-0 transition-colors group-hover/li:bg-emerald-500"></div>
                    <span className="flex-1">{item}</span>
                  </li>
                ))}
             </ul>
             
          </div>
        )}

        {/* Action hint text */}
         <div className="mt-auto pt-4 text-left text-[11px] font-bold text-gray-300 group-hover:text-emerald-500 transition-colors opacity-0 group-hover:opacity-100">
           تصفح القسم ←
         </div>
    </div>
  );
}

function MenuSection({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <h3 className="px-4 text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-wider">{title}</h3>
      <div className="flex flex-col gap-1">
        {children}
      </div>
    </div>
  );
}

function MenuItem({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-all duration-200 text-right relative font-sans ${
        active 
          ? 'bg-gradient-to-r from-emerald-600/20 to-emerald-600/5 text-emerald-400' 
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
      style={{ width: 'calc(100% - 16px)' }}
    >
      {active && <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-emerald-500 rounded-l-full shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>}
      <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-emerald-400' : 'text-gray-400'}`} />
      <span className={`text-[13px] font-bold truncate ${active ? 'text-white' : ''}`}>{label}</span>
    </button>
  );
}

function SectionHeader({ title, icon: Icon, color, noMargin = false }: { title: string, icon: any, color: 'emerald'|'blue'|'amber'|'purple', noMargin?: boolean }) {
  const colorMap = {
    emerald: 'text-emerald-600 bg-emerald-100 border-emerald-200',
    blue: 'text-blue-600 bg-blue-100 border-blue-200',
    amber: 'text-amber-600 bg-amber-100 border-amber-200',
    purple: 'text-purple-600 bg-purple-100 border-purple-200',
  };
  const iconStyle = colorMap[color];
  
  return (
    <div className={`flex items-center gap-3 ${noMargin ? '' : 'mb-6 md:mb-8'}`}>
      <div className={`p-2.5 rounded-xl shrink-0 border shadow-sm ${iconStyle}`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="text-xl md:text-2xl font-extrabold text-[#0a192f] tracking-tight">{title}</h3>
    </div>
  );
}

function DashboardCard({ title, description, icon: Icon, color, highlight }: any) {
  const colorMap: any = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', hover: 'hover:border-blue-300' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', hover: 'hover:border-emerald-300' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-500', hover: 'hover:border-amber-300' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', hover: 'hover:border-purple-300' }
  };
  const theme = colorMap[color];

  return (
    <div className={`bg-white border border-gray-200 rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-lg ${theme.hover} group cursor-pointer flex flex-col h-full hover:-translate-y-1`}>
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl shrink-0 flex items-center justify-center ${theme.bg} ${theme.text} transition-transform group-hover:scale-110`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 mt-1">
          <h3 className="text-[17px] font-extrabold text-[#0a192f] mb-1.5 leading-tight">{title}</h3>
          <p className="text-gray-500 text-[13px] leading-relaxed font-medium">{description}</p>
        </div>
      </div>
      <div className="mt-auto pt-2 border-t border-gray-100">
        {highlight}
      </div>
    </div>
  );
}

function ListResourceItem({ title, date, type, fileType = "PDF", isLast = false }: any) {
  const isWord = fileType.toLowerCase() === 'word';
  const isPPT = fileType.toLowerCase() === 'ppt';
  
  const iconColorClass = isWord ? 'bg-blue-50 text-blue-600' : isPPT ? 'bg-orange-50 text-orange-500' : 'bg-red-50 text-red-500';
  const badgeClass = isWord ? 'bg-blue-100 text-blue-800' : isPPT ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800';

  return (
    <div className={`flex items-center justify-between p-5 bg-white hover:bg-gray-50 transition cursor-pointer group ${!isLast ? 'border-b border-gray-100' : ''}`}>
      <div className="flex items-start gap-4">
        <div className={`mt-0.5 flex items-center justify-center w-10 h-10 rounded-lg shrink-0 ${iconColorClass}`}>
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-[#0a192f] text-[14px] group-hover:text-emerald-700 transition-colors leading-relaxed">{title}</h4>
          <div className="flex gap-2 items-center text-[11px] text-gray-500 mt-2 font-bold">
            <span className={`px-2 py-0.5 rounded ${badgeClass}`}>
              {fileType}
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span>{type}</span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span>{date}</span>
          </div>
        </div>
      </div>
      <button className="text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 p-2.5 rounded-full transition shrink-0 opacity-50 group-hover:opacity-100 shadow-sm border border-transparent group-hover:border-emerald-100">
        <Download className="w-4 h-4" />
      </button>
    </div>
  );
}

