import React from 'react';
import { Car, ShieldCheck, Users, Sparkles, CheckCircle2 } from 'lucide-react';
import vehicleImg from '../assets/images/toyota_hiace_high_roof_1796755228859.jpg';

export const VehicleSection: React.FC = () => {
  return (
    <section id="vehicle" className="py-20 bg-white text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-700 px-4 py-1.5 rounded-full text-sm font-bold">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>أسطول النقل المتميز</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            مركباتنا: تويوتا هايس هاي روف (بلكة)
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            نعتمد في رحلاتنا على أحدث سيارات تويوتا هايس ذات السقف المرتفع لتوفير أقصى درجات الراحة والأمان للركاب.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Column */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 group">
              <img
                src={vehicleImg}
                alt="تويوتا هايس هاي روف عيسى البرطي للسفريات"
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 sm:p-8">
                <div className="text-white">
                  <span className="bg-amber-500 text-slate-950 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                    طراز حديث
                  </span>
                  <h3 className="text-2xl font-black">تويوتا هايس هاي روف – 14 راكباً</h3>
                  <p className="text-sm text-slate-300 mt-1">نظافة فائقة، تكييف مركزي، ومقاعد مريحة طوال الطريق.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Specs Column */}
          <div className="lg:col-span-5 space-y-6">
            
            <h3 className="text-2xl font-black text-slate-900">
              لماذا سياراتنا هي الخيار الأمثل لرحلتك؟
            </h3>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              تم تجهيز سيارات تويوتا هايس (البلكة) بعناية فائقة لتلائم السفر بين المحافظات، مع مراعاة كافة وسائل الأمان والراحة للركاب والأمتعة.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 mt-0.5">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">سعة 14 راكباً منظمة</h4>
                  <p className="text-xs text-slate-500 mt-1">مقاعد فسيحة ومريحة تضمن لك رحلة هادئة وخالية من الإرهاق.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 mt-0.5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">صيانة دورية ومعايير أمان عالية</h4>
                  <p className="text-xs text-slate-500 mt-1">فحص فني مستمر للسيارات لضمان السلامة التامة على خط السير.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 mt-0.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">نظافة تامة وتكييف قوي</h4>
                  <p className="text-xs text-slate-500 mt-1">تعقيم وتنظيف دوري للسيارة مع تكييف مركزي ممتاز.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 bg-blue-950 hover:bg-blue-900 text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-lg transition-all"
              >
                <span>احجز مقعدك في هذه الرحلة</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
