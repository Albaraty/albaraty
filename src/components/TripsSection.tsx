import React from 'react';
import { MapPin, Clock, Users, Car, CheckCircle, ArrowRight, Shield } from 'lucide-react';

interface TripsSectionProps {
  onOpenBooking: () => void;
}

export const TripsSection: React.FC<TripsSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="trips" className="py-20 bg-slate-100 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-900/10 border border-blue-900/25 text-blue-900 px-4 py-1.5 rounded-full text-sm font-bold">
            <Shield className="w-4 h-4 text-amber-600" />
            <span>جدول ومواعيد الرحلات</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            رحلاتنا اليومية المنتظمة
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            نحرص على توفير أفضل خدمات النقل البري بين تعز وعدن بأعلى معايير الراحة والأمان.
          </p>
        </div>

        {/* Main Trip Card */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
          
          {/* Card Top Banner */}
          <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-2xl shadow-lg">
                عب
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-amber-400 font-bold block mb-1">خط السير المعتمد</span>
                <h3 className="text-xl sm:text-2xl font-black flex items-center gap-2">
                  <span>تعز</span>
                  <ArrowRight className="w-5 h-5 text-amber-400 rotate-180" />
                  <span>عدن</span>
                </h3>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-white/10 text-center sm:text-right">
              <div className="text-xs text-amber-300 font-medium">موعد الانطلاق اليومي</div>
              <div className="text-lg font-black text-white">6:00 - 7:00 صباحاً</div>
            </div>
          </div>

          {/* Card Details Grid */}
          <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Departure Point */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>نقطة الانطلاق (تعز)</span>
              </div>
              <div className="text-lg font-black text-slate-900">جولة بيرباشا</div>
              <p className="text-xs text-slate-500">التجمع والانطلاق اليومي في الصباح الباكر.</p>
            </div>

            {/* Arrival Point */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                <MapPin className="w-4 h-4 text-amber-600" />
                <span>نقطة الوصول (عدن)</span>
              </div>
              <div className="text-lg font-black text-slate-900">جولة السفينة</div>
              <p className="text-xs text-slate-500">الوصول الآمن والمريح إلى قلب العاصمة المؤقتة عدن.</p>
            </div>

            {/* Vehicle Type */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                <Car className="w-4 h-4 text-amber-600" />
                <span>نوع المركبة</span>
              </div>
              <div className="text-lg font-black text-slate-900">باصات هايس بلكة خليجي</div>
              <p className="text-xs text-slate-500">النوع المتعارف عليه محلياً «بلكة» مكيف ومرتب.</p>
            </div>

            {/* Capacity & Time */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                <Users className="w-4 h-4 text-amber-600" />
                <span>السعة الاستيعابية</span>
              </div>
              <div className="text-lg font-black text-slate-900">14 راكباً فقط</div>
              <p className="text-xs text-slate-500">مقاعد مريحة ومساحة واسعة للأمتعة.</p>
            </div>

          </div>

          {/* Highlights & CTA footer */}
          <div className="bg-slate-50 px-6 sm:px-10 py-5 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>حجز مسبق سهل وسريع</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>سائقون محترفون وذوو خبرة</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>التزام بالمواعيد</span>
              </div>
            </div>

            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 px-8 py-3.5 rounded-xl font-black text-sm shadow-md transition-all"
            >
              احجز مقعدك الآن
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
