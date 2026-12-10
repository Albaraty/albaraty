import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

export const MapSection: React.FC = () => {
  // تضمين مجاني لخرائط جوجل لنقطة الانطلاق والوصول بدون الحاجة لمفتاح API
  const mapEmbedUrl =
    'https://www.google.com/maps?q=Bir+Basha+Roundabout+Taiz+Yemen+to+Al+Safina+Roundabout+Aden+Yemen&output=embed';

  return (
    <section id="map" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-1.5 rounded-full text-sm font-bold">
            <Navigation className="w-4 h-4 text-amber-400" />
            <span>خريطة المسار ومواقع التوقف</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            موقعنا ومسار رحلتنا على الخريطة
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            تعرف على نقطة الانطلاق في تعز ونقطة الوصول في عدن، واستعرض مسار الرحلة بكل سهولة.
          </p>
        </div>

        {/* Map and Route Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Map Embed Column */}
          <div className="lg:col-span-8 bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative h-[450px] sm:h-[520px]">
            <iframe
              title="خريطة رحلة عيسى البرطي بين تعز وعدن"
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </div>

          {/* Route Locations Info Column */}
          <div className="lg:col-span-4 space-y-6">

            {/* Departure Card */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-amber-400 font-bold block">نقطة الانطلاق</span>
                    <h3 className="text-lg font-black text-white">تعز – جولة بيرباشا</h3>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                نقطة التجمع الرئيسية لانطلاق رحلاتنا اليومية صباحاً باتجاه العاصمة المؤقتة عدن.
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Bir+Basha+Roundabout+Taiz+Yemen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 bg-amber-500/10 px-4 py-2 rounded-xl border border-amber-500/20 w-full justify-center transition-colors"
              >
                <span>افتح الموقع في خرائط Google</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Arrival Card */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-blue-400 font-bold block">نقطة الوصول</span>
                    <h3 className="text-lg font-black text-white">عدن – جولة السفينة</h3>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                محطة وصول الركاب في عدن، موقع حيوي يسهل الوصول منه إلى مختلف مديريات العاصمة.
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Al+Safina+Roundabout+Aden+Yemen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300 bg-blue-600/10 px-4 py-2 rounded-xl border border-blue-500/20 w-full justify-center transition-colors"
              >
                <span>افتح الموقع في خرائط Google</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Directions Action */}
            <a
              href="https://www.google.com/maps/dir/Bir+Basha,+Taiz,+Yemen/Al+Safina+Roundabout,+Aden,+Yemen"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 p-4 rounded-2xl font-black text-sm shadow-lg transition-all"
            >
              <Navigation className="w-4 h-4" />
              <span>عرض مسار الرحلة الكامل في الخرائط</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};
