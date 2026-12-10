import React from 'react';
import { Phone, MessageSquare, MapPin, Clock, ShieldCheck } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-slate-100 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-900/10 border border-blue-900/25 text-blue-900 px-4 py-1.5 rounded-full text-sm font-bold">
            <Phone className="w-4 h-4 text-amber-600" />
            <span>تواصل معنا في أي وقت</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            خدمة العملاء والحجوزات
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            نحن هنا لخدمتكم والإجابة على استفساراتكم حول مواعيد الرحلات والحجوزات اليومية.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Phone Number 1 */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="bg-amber-500/10 text-amber-700 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/20">
                  الرقم الأساسي
                </span>
                <div className="w-12 h-12 rounded-2xl bg-blue-950 text-amber-400 flex items-center justify-center font-bold shadow-lg">
                  <Phone className="w-6 h-6" />
                </div>
              </div>

              <div>
                <h3 className="text-xs text-slate-500 font-bold mb-1">الهاتف الأول</h3>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-wider">
                  778 996 874
                </div>
              </div>

              <p className="text-xs text-slate-500">
                متاح للمكالمات الهاتفية ومراسلات واتساب على مدار الساعة.
              </p>
            </div>

            <div className="flex gap-3 pt-4 border-t border-slate-100">
              <a
                href="tel:+967778996874"
                className="flex-1 flex items-center justify-center gap-2 bg-blue-950 hover:bg-blue-900 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>اتصال</span>
              </a>

              <a
                href="https://wa.me/967778996874?text=مرحباً، أسترغب في الاستفسار عن رحلات تعز إلى عدن"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>واتساب</span>
              </a>
            </div>
          </div>

          {/* Phone Number 2 */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="bg-blue-500/10 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-500/20">
                  الرقم الثاني
                </span>
                <div className="w-12 h-12 rounded-2xl bg-blue-950 text-amber-400 flex items-center justify-center font-bold shadow-lg">
                  <Phone className="w-6 h-6" />
                </div>
              </div>

              <div>
                <h3 className="text-xs text-slate-500 font-bold mb-1">الهاتف الثاني</h3>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-wider">
                  739 136 163
                </div>
              </div>

              <p className="text-xs text-slate-500">
                متاح للمكالمات الهاتفية ومراسلات واتساب للحجوزات السريعة.
              </p>
            </div>

            <div className="flex gap-3 pt-4 border-t border-slate-100">
              <a
                href="tel:+967739136163"
                className="flex-1 flex items-center justify-center gap-2 bg-blue-950 hover:bg-blue-900 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>اتصال</span>
              </a>

              <a
                href="https://wa.me/967739136163?text=مرحباً، أسترغب في الاستفسار عن رحلات تعز إلى عدن"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>واتساب</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
