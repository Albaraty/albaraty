import React from 'react';
import { ShieldCheck, MapPin, Clock, Users, ArrowLeft, PhoneCall, MessageCircle } from 'lucide-react';
import vehicleImg from '../assets/images/toyota_hiace_high_roof_1796755228859.jpg';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white overflow-hidden py-16 lg:py-24">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left / Text Column */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-2 rounded-full text-sm font-bold shadow-sm">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>«رحلتك معنا... راحة وأمان»</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              سفرك من <span className="text-amber-400">تعز إلى عدن</span> بكل راحة وأمان
            </h1>

            {/* Description */}
            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
              خدمة نقل بري يومية متميزة على متن أحدث سيارات <strong className="text-white">تويوتا هايس هاي روف (بلكة)</strong> تتسع لـ 14 راكباً. انطلاق من <span className="text-amber-300">جولة بيرباشا (تعز)</span> وصولاً إلى <span className="text-amber-300">جولة السفينة (عدن)</span>.
            </p>

            {/* Feature Highlights Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">موعد الانطلاق</div>
                  <div className="font-bold text-sm text-white">يومياً 6-7 صباحاً</div>
                </div>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">السعة والمقاعد</div>
                  <div className="font-bold text-sm text-white">14 راكباً (بلكة)</div>
                </div>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl flex items-center gap-3 col-span-2 sm:col-span-1">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">خط السير</div>
                  <div className="font-bold text-sm text-white">تعز ⇦ عدن</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={onOpenBooking}
                className="flex items-center gap-3 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 px-8 py-4 rounded-2xl font-black text-base shadow-xl shadow-amber-500/30 transition-all transform hover:-translate-y-1"
              >
                <span>احجز رحلتك الآن</span>
                <ArrowLeft className="w-5 h-5" />
              </button>

              <a
                href="#contact"
                className="flex items-center gap-3 bg-slate-800/90 hover:bg-slate-800 text-white border border-slate-700 px-8 py-4 rounded-2xl font-bold text-base transition-all shadow-lg"
              >
                <PhoneCall className="w-5 h-5 text-amber-400" />
                <span>تواصل معنا</span>
              </a>
            </div>

          </div>

          {/* Right / Vehicle Image Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Outer decorative frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-amber-500 to-blue-600 rounded-3xl blur-md opacity-35"></div>
              
              <div className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute top-4 right-4 z-10 bg-slate-950/80 backdrop-blur-md text-amber-400 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>تويوتا هايس هاي روف (بلكة)</span>
                </div>
                
                <img
                  src={vehicleImg}
                  alt="سيارة تويوتا هايس هاي روف عيسى البرطي للسفريات"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />

                <div className="p-5 bg-gradient-to-t from-slate-950 via-slate-900 to-slate-900/90 border-t border-slate-800">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <div className="font-bold text-white">رحلة يومية مضمونة</div>
                      <div className="text-slate-400 text-xs">تعز (بيرباشا) إلى عدن (السفينة)</div>
                    </div>
                    <a
                      href="https://wa.me/967778996874"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 px-3 py-1.5 rounded-xl font-bold text-xs border border-emerald-500/30 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>استفسر سريعاً</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
