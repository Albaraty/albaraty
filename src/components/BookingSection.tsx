import React, { useState } from 'react';
import { MessageSquare, Calendar, Users, MapPin, Phone, User, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { Booking } from '../types';
import { supabase } from '../lib/supabase';

interface BookingSectionProps {
  onAddBooking: (booking: Booking) => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ onAddBooking }) => {
  const [passengerName, setPassengerName] = useState('');
  const [phone, setPhone] = useState('');
  const [passengersCount, setPassengersCount] = useState(1);
  const [travelDate, setTravelDate] = useState('');
  const [direction, setDirection] = useState('تعز إلى عدن');
  const departure = direction === 'تعز إلى عدن' ? 'تعز - جولة بيرباشا' : 'عدن - جولة السفينة';
  const arrival = direction === 'تعز إلى عدن' ? 'عدن - جولة السفينة' : 'تعز - جولة بيرباشا';
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!passengerName.trim() || !phone.trim() || !travelDate) {
      alert('يرجى ملء الحقول الإجبارية (اسم المسافر، رقم الهاتف، وتاريخ الرحلة).');
      return;
    }

    const newBooking: Booking = {
      id: 'BK-' + Date.now().toString().slice(-6),
      passengerName: passengerName.trim(),
      phone: phone.trim(),
      passengersCount: Number(passengersCount),
      travelDate,
      departure,
      arrival,
      notes: notes.trim(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    const whatsappWindow = window.open('about:blank', '_blank');

    const { error } = await supabase.from('bookings').insert({
      booking_code: newBooking.id,
      passenger_name: newBooking.passengerName,
      phone: newBooking.phone,
      passengers: newBooking.passengersCount,
      trip_date: newBooking.travelDate,
      from_location: newBooking.departure,
      to_location: newBooking.arrival,
      status: newBooking.status,
      notes: newBooking.notes,
    });

    if (error) {
      whatsappWindow?.close();
      console.error('Supabase booking insert failed:', error);
      alert('تعذر حفظ الحجز في قاعدة البيانات. يرجى المحاولة مرة أخرى.');
      return;
    }

    onAddBooking(newBooking);

    // Construct WhatsApp message
    const companyPhone = '967778996874';
    const message = `*طلب حجز رحلة جديد - عيسى البرطي للسفريات*
--------------------------------
👤 *اسم المسافر:* ${passengerName}
📱 *رقم الهاتف:* ${phone}
👥 *عدد الركاب:* ${passengersCount}
📅 *تاريخ الرحلة:* ${travelDate}
📍 *من:* ${departure}
🏁 *إلى:* ${arrival}
${notes ? `📝 *ملاحظات:* ${notes}` : ''}
--------------------------------
يرجى تأكيد الحجز. شكراً لكم.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${companyPhone}?text=${encodedMessage}`;

    setSubmitted(true);

    // Open WhatsApp in the current tab after the booking is saved
    whatsappWindow?.close();
    window.location.href = whatsappUrl;
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-950 text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-1.5 rounded-full text-sm font-bold">
            <MessageSquare className="w-4 h-4 text-amber-400" />
            <span>احجز رحلتك بكل سهولة</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            نموذج حجز مقعد (تعز ⇦ عدن)
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            املأ بيانات الحجز أدناه وسيتم تجهيز رسالة واتساب تلقائياً لإرسالها إلى إدارة الشركة. يرجى ملاحظة أن الحجز يخضع لتأكيد الشركة.
          </p>
        </div>

        {submitted ? (
          <div className="bg-slate-900 border border-emerald-500/30 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl">
            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-white">تم تجهيز طلب حجزك بنجاح!</h3>
            <p className="text-slate-300 max-w-md mx-auto text-sm">
              تم فتح تطبيق واتساب لإرسال تفاصيل الحجز إلى إدارة عيسى البرطي للسفريات. سنتواصل معك قريباً لتأكيد الحجز.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setPassengerName('');
                setPhone('');
                setNotes('');
              }}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-8 py-3 rounded-xl font-bold text-sm transition-colors"
            >
              حجز رحلة أخرى
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2 space-y-2">
                <label className="block text-xs font-bold text-amber-400">اتجاه الرحلة</label>
                <select
                  value={direction}
                  onChange={(e) => setDirection(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="تعز إلى عدن">تعز إلى عدن</option>
                  <option value="عدن إلى تعز">عدن إلى تعز</option>
                </select>
              </div>

              
              {/* Passenger Name */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-amber-400">
                  اسم المسافر الثلاثي <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="مثال: محمد أحمد علي"
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-2xl pr-10 pl-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-amber-400">
                  رقم الهاتف (واتساب) <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    required
                    placeholder="77XXXXXXXX أو 73XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-2xl pr-10 pl-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Passengers Count */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-amber-400">
                  عدد الركاب <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                    <Users className="w-4 h-4" />
                  </div>
                  <select
                    value={passengersCount}
                    onChange={(e) => setPassengersCount(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-2xl pr-10 pl-4 py-3.5 text-sm text-white focus:outline-none focus:border-amber-400"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'راكب' : 'ركاب'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Travel Date */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-amber-400">
                  تاريخ الرحلة <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <input
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-2xl pr-10 pl-4 py-3.5 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Departure Point */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-amber-400">نقطة الانطلاق</label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    disabled
                    value={departure}
                    className="w-full bg-slate-950/60 border border-slate-800 rounded-2xl pr-10 pl-4 py-3.5 text-sm text-slate-300 cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Arrival Point */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-amber-400">نقطة الوصول</label>
                <div className="relative">
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    disabled
                    value={arrival}
                    className="w-full bg-slate-950/60 border border-slate-800 rounded-2xl pr-10 pl-4 py-3.5 text-sm text-slate-300 cursor-not-allowed"
                  />
                </div>
              </div>

            </div>

            {/* Notes */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-amber-400">ملاحظات إضافية (اختياري)</label>
              <div className="relative">
                <div className="absolute top-3.5 right-3.5 text-slate-400">
                  <FileText className="w-4 h-4" />
                </div>
                <textarea
                  rows={3}
                  placeholder="أي تفاصيل خاصة بالأمتعة أو مواعيد محددة..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-2xl pr-10 pl-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                ></textarea>
              </div>
            </div>

            {/* Notice */}
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3 text-amber-300 text-xs">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-amber-400" />
              <div>
                <span className="font-bold">تنبيه هام:</span> إرسال طلب الحجز يفتح تطبيق واتساب مباشرة للتواصل مع الشركة. لا يعد الحجز مؤكداً إلا بعد تأكيد إدارة عيسى البرطي للسفريات عبر الاتصال أو الواتساب.
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white py-4 rounded-2xl font-black text-base shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-5 h-5" />
              <span>إرسال طلب الحجز عبر واتساب</span>
            </button>

          </form>
        )}

      </div>
    </section>
  );
};
