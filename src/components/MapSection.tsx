import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink, ArrowLeftRight } from 'lucide-react';

type TripDirection = 'taiz-to-aden' | 'aden-to-taiz';

interface StopInfo {
  title: string;
  description: string;
  query: string;
  searchUrl: string;
}

const TAIZ_STOP: StopInfo = {
  title: 'تعز – جولة بيرباشا',
  description: 'نقطة التجمع الرئيسية في تعز لانطلاق واستقبال رحلاتنا اليومية بين تعز وعدن.',
  query: 'Bir Basha Roundabout, Taiz, Yemen',
  searchUrl: 'https://www.google.com/maps/search/?api=1&query=Bir+Basha+Roundabout+Taiz+Yemen',
};

const ADEN_STOP: StopInfo = {
  title: 'عدن – جولة السفينة',
  description: 'محطة الانطلاق والوصول في عدن، موقع حيوي يسهل الوصول منه إلى مختلف مديريات العاصمة.',
  query: 'Al Safina Roundabout, Aden, Yemen',
  searchUrl: 'https://www.google.com/maps/search/?api=1&query=Al+Safina+Roundabout+Aden+Yemen',
};

export const MapSection: React.FC = () => {
  const [direction, setDirection] = useState<TripDirection>('taiz-to-aden');

  const isTaizToAden = direction === 'taiz-to-aden';
  const departure = isTaizToAden ? TAIZ_STOP : ADEN_STOP;
  const arrival = isTaizToAden ? ADEN_STOP : TAIZ_STOP;

  const encodedOrigin = encodeURIComponent(departure.query);
  const encodedDestination = encodeURIComponent(arrival.query);

  // تضمين مجاني لمسار الرحلة حسب الاتجاه المختار بدون الحاجة لمفتاح API
  const mapEmbedUrl = `https://maps.google.com/maps?saddr=${encodedOrigin}&daddr=${encodedDestination}&hl=ar&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodedOrigin}&destination=${encodedDestination}&travelmode=driving`;

  return (
    <section id="map" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-1.5 rounded-full text-sm font-bold">
            <Navigation className="w-4 h-4 text-amber-400" />
            <span>خريطة المسار ومواقع التوقف</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            موقعنا ومسار رحلتنا على الخريطة
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            اختر اتجاه الرحلة لاستعراض نقطة الانطلاق ونقطة الوصول ومسار الطريق مباشرة.
          </p>
        </div>

        {/* Direction Switcher */}
        <div className="max-w-md mx-auto mb-10 bg-slate-950 border border-slate-800 p-1.5 rounded-2xl grid grid-cols-2 gap-1.5 shadow-xl">
          <button
            type="button"
            onClick={() => setDirection('taiz-to-aden')}
            className={`py-3 px-4 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 ${
              isTaizToAden
                ? 'bg-amber-500 text-slate-950 shadow-lg'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <span>تعز ← عدن</span>
          </button>
          <button
            type="button"
            onClick={() => setDirection('aden-to-taiz')}
            className={`py-3 px-4 rounded-xl text-sm font-black transition-all flex items-center justify-center gap-2 ${
              !isTaizToAden
                ? 'bg-amber-500 text-slate-950 shadow-lg'
                : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            <span>عدن ← تعز</span>
          </button>
        </div>

        {/* Map and Route Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Map Embed Column */}
          <div className="lg:col-span-8 bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative h-[450px] sm:h-[520px]">
            <iframe
              key={direction}
              title={`خريطة رحلة عيسى البرطي: ${isTaizToAden ? 'تعز إلى عدن' : 'عدن إلى تعز'}`}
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
                    <h3 className="text-lg font-black text-white">{departure.title}</h3>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {departure.description}
              </p>
              <a
                href={departure.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 bg-amber-500/10 px-4 py-2 rounded-xl border border-amber-500/20 w-full justify-center transition-colors"
              >
                <span>افتح الموقع في خرائط Google</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Swap Button */}
            <button
              type="button"
              onClick={() => setDirection(isTaizToAden ? 'aden-to-taiz' : 'taiz-to-aden')}
              className="w-full py-2.5 px-4 rounded-xl border border-slate-700 bg-slate-800/70 hover:bg-slate-800 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <ArrowLeftRight className="w-4 h-4 text-amber-400" />
              <span>عكس اتجاه الرحلة</span>
            </button>

            {/* Arrival Card */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-blue-400 font-bold block">نقطة الوصول</span>
                    <h3 className="text-lg font-black text-white">{arrival.title}</h3>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {arrival.description}
              </p>
              <a
                href={arrival.searchUrl}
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
              href={directionsUrl}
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
