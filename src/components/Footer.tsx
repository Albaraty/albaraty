import React from 'react';
import { MapPin, Phone, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg">
                عب
              </div>
              <div>
                <span className="font-bold text-lg tracking-tight text-white block">
                  عيسى البرطي
                </span>
                <span className="text-xs text-amber-400 font-medium">
                  للسفريات والمواصلات
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              «رحلتك معنا... راحة وأمان». نقدم أفضل خدمات نقل الركاب البري يومياً بين تعز وعدن بسيارات تويوتا هايس حديثة.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-amber-400 font-bold text-sm">روابط سريعة</h4>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              <li><a href="#home" className="hover:text-amber-400 transition-colors">الرئيسية</a></li>
              <li><a href="#trips" className="hover:text-amber-400 transition-colors">رحلاتنا اليومية</a></li>
              <li><a href="#map" className="hover:text-amber-400 transition-colors">خريطة المسار والمواقع</a></li>
              <li><a href="#vehicle" className="hover:text-amber-400 transition-colors">مركباتنا (بلكة 14 راكب)</a></li>
              <li><a href="#booking" className="hover:text-amber-400 transition-colors">حجز مقعد</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">اتصل بنا</a></li>
            </ul>
          </div>

          {/* Col 3: Route Info */}
          <div className="space-y-4">
            <h4 className="text-amber-400 font-bold text-sm">تفاصيل الرحلة</h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>الانطلاق: تعز – جولة بيرباشا</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>الوصول: عدن – جولة السفينة</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>الموعد: يومياً بين 6:00 و7:00 صباحاً</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contacts */}
          <div className="space-y-4">
            <h4 className="text-amber-400 font-bold text-sm">أرقام التواصل</h4>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400" />
                <span dir="ltr">778 996 874</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400" />
                <span dir="ltr">739 136 163</span>
              </div>
            </div>
            <div className="pt-2">
              <a
                href="#map"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
              >
                <span>عرض مواقعنا على خرائط جوجل</span>
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} عيسى البرطي للسفريات والمواصلات. جميع الحقوق محفوظة.</p>
          <p className="flex items-center gap-1 text-slate-400">
            <span>«رحلتك معنا... راحة وأمان»</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
