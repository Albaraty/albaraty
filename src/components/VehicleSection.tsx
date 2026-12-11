import React, { useState } from 'react';
import { ShieldCheck, Users, Wind, Compass, RotateCw } from 'lucide-react';
import busSideOne from '../assets/images/bus-side-1.jpg';
import busSideTwo from '../assets/images/bus-side-2.jpg';

export const VehicleSection: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleScreenFace = () => {
    setIsFlipped((prev) => !prev);
  };

  return (
    <section id="vehicle" className="py-20 bg-white text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* شاشة عرض الباص ذات الوجهين (صورة واحدة فقط في كل وجه) */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-950"
              style={{ perspective: '1200px' }}
            >
              <div
                onClick={toggleScreenFace}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleScreenFace();
                  }
                }}
                aria-label="تبديل وجه شاشة صورة الباص"
                className="relative w-full h-[360px] sm:h-[430px] cursor-pointer transition-transform duration-700"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* الوجه الأول */}
                <div
                  className="absolute inset-0 w-full h-full"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <img
                    src={busSideOne}
                    alt="باص عيسى البرطي للسفريات - الوجه الأول"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-slate-950/80 text-amber-400 text-xs font-black px-3 py-1.5 rounded-full border border-amber-400/30">
                    الوجه 1 / 2
                  </div>
                </div>

                {/* الوجه الثاني */}
                <div
                  className="absolute inset-0 w-full h-full"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <img
                    src={busSideTwo}
                    alt="باص عيسى البرطي للسفريات - الوجه الثاني"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-slate-950/80 text-amber-400 text-xs font-black px-3 py-1.5 rounded-full border border-amber-400/30">
                    الوجه 2 / 2
                  </div>
                </div>
              </div>
            </div>

            {/* زر تقليب الشاشة بين الوجهين بدون ازدحام */}
            <div className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-3">
              <div className="flex items-center gap-2 pr-2">
                <span
                  className={`h-2.5 rounded-full transition-all ${
                    !isFlipped ? 'w-6 bg-amber-500' : 'w-2.5 bg-slate-300'
                  }`}
                />
                <span
                  className={`h-2.5 rounded-full transition-all ${
                    isFlipped ? 'w-6 bg-amber-500' : 'w-2.5 bg-slate-300'
                  }`}
                />
                <span className="text-xs font-bold text-slate-600 mr-1">
                  {isFlipped ? 'يعرض الآن: الوجه الثاني' : 'يعرض الآن: الوجه الأول'}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleScreenFace}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-amber-400 text-xs sm:text-sm font-black px-4 py-2.5 rounded-xl transition-colors"
              >
                <RotateCw className="w-4 h-4" />
                <span>اقلب الشاشة</span>
              </button>
            </div>
          </div>

          {/* تفاصيل المركبة والراحة */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-700 px-4 py-1.5 rounded-full text-sm font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>مركبة مجهزة للخط الطويل</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
              راحة وأمان في كل كيلومتر بين تعز وعدن
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              نعتمد في رحلاتنا على مركبة تويوتا هايس سقف عالي (بلكة 14 راكب) بحالة فنية ممتازة وصيانة دورية منتظمة، لتمنحك رحلة مستقرة وآمنة على خط تعز وعدن.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
                  <Users className="w-4 h-4 text-amber-600" />
                  <span>سعة مناسبة ومريحة</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  مقاعد مريحة وتنظيم واضح للركاب وحقائب السفر.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
                  <Wind className="w-4 h-4 text-amber-600" />
                  <span>ملاءمة لأجواء الطريق</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  تهوية جيدة ورحلات مصممة لتناسب مختلف أوقات اليوم.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
                  <Compass className="w-4 h-4 text-amber-600" />
                  <span>خبرة بالطريق</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  إلمام كامل بنقاط التوقف والمسارات بين تعز وعدن.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  <span>التزام بالمواعيد</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  تأكيد واضح لموعد التحرك ونقطة التجمع قبل الرحلة.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
