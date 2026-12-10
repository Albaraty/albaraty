import React, { useState } from 'react';
import { X, ShieldCheck, Calendar, Users, Phone, Trash2, CheckCircle, Clock, XCircle, Lock } from 'lucide-react';
import { Booking } from '../types';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onUpdateStatus: (id: string, status: 'pending' | 'confirmed' | 'cancelled') => void;
  onDeleteBooking: (id: string) => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  bookings,
  onUpdateStatus,
  onDeleteBooking
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234' || pin === '0000' || pin === '2026') {
      setIsAuthenticated(true);
    } else {
      alert('رمز الدخول غير صحيح. (جرب 1234)');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl text-white">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">لوحة إدارة الحجوزات</h3>
              <p className="text-xs text-slate-400">عيسى البرطي للسفريات والمواصلات</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {!isAuthenticated ? (
            <div className="max-w-md mx-auto py-12 text-center space-y-6">
              <div className="w-16 h-16 bg-amber-500/10 text-amber-400 rounded-2xl flex items-center justify-center mx-auto border border-amber-500/30">
                <Lock className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-black text-white">تسجيل دخول المدير</h4>
                <p className="text-xs text-slate-400">أدخل رمز المرور للوصول إلى لوحة الحجوزات (الرمز الافتراضي: 1234)</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="password"
                  maxLength={6}
                  placeholder="أدخل رمز المرور (1234)"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3 text-center text-xl tracking-widest text-white focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 py-3 rounded-2xl font-bold text-sm transition-colors"
                >
                  دخول اللوحة
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <div>
                  <div className="text-xs text-slate-400">إجمالي الحجوزات المسجلة</div>
                  <div className="text-xl font-black text-amber-400">{bookings.length} حجوزات</div>
                </div>
                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-xl transition-colors"
                >
                  قفل اللوحة
                </button>
              </div>

              {bookings.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <div className="w-12 h-12 bg-slate-800 text-slate-500 rounded-full flex items-center justify-center mx-auto">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <p className="text-slate-400 text-sm">لا توجد حجوزات مسجلة حتى الآن.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-900/40 text-amber-400 flex items-center justify-center font-bold">
                            {booking.passengerName.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-base">{booking.passengerName}</h4>
                            <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                              <span>{booking.id}</span>
                              <span>•</span>
                              <span>{new Date(booking.createdAt).toLocaleDateString('ar-YE')}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                              booking.status === 'confirmed'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                : booking.status === 'cancelled'
                                ? 'bg-red-500/10 text-red-400 border border-red-500/30'
                                : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                            }`}
                          >
                            {booking.status === 'confirmed' && <CheckCircle className="w-3.5 h-3.5" />}
                            {booking.status === 'pending' && <Clock className="w-3.5 h-3.5" />}
                            {booking.status === 'cancelled' && <XCircle className="w-3.5 h-3.5" />}
                            <span>
                              {booking.status === 'confirmed'
                                ? 'مؤكد'
                                : booking.status === 'cancelled'
                                ? 'ملغي'
                                : 'قيد الانتظار'}
                            </span>
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-900 p-3.5 rounded-xl text-xs">
                        <div>
                          <span className="text-slate-400 block">رقم الهاتف</span>
                          <a href={`tel:${booking.phone}`} className="font-bold text-amber-400 hover:underline" dir="ltr">
                            {booking.phone}
                          </a>
                        </div>
                        <div>
                          <span className="text-slate-400 block">عدد الركاب</span>
                          <span className="font-bold text-white">{booking.passengersCount} ركاب</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">تاريخ الرحلة</span>
                          <span className="font-bold text-white">{booking.travelDate}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 block">خط السير</span>
                          <span className="font-bold text-white">تعز ⇦ عدن</span>
                        </div>
                      </div>

                      {booking.notes && (
                        <div className="text-xs text-slate-300 bg-slate-900/50 p-3 rounded-lg">
                          <span className="text-amber-400 font-bold block mb-0.5">ملاحظات:</span>
                          {booking.notes}
                        </div>
                      )}

                      <div className="flex flex-wrap justify-between items-center pt-2 border-t border-slate-800 gap-2">
                        <div className="flex gap-2">
                          <button
                            onClick={() => onUpdateStatus(booking.id, 'confirmed')}
                            className="bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 px-3 py-1.5 rounded-lg text-xs font-bold border border-emerald-500/35 transition-colors"
                          >
                            تأكيد الحجز
                          </button>
                          <button
                            onClick={() => onUpdateStatus(booking.id, 'pending')}
                            className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 px-3 py-1.5 rounded-lg text-xs font-bold border border-amber-500/35 transition-colors"
                          >
                            قيد الانتظار
                          </button>
                          <button
                            onClick={() => onUpdateStatus(booking.id, 'cancelled')}
                            className="bg-red-500/20 hover:bg-red-500/30 text-red-400 px-3 py-1.5 rounded-lg text-xs font-bold border border-red-500/35 transition-colors"
                          >
                            إلغاء
                          </button>
                        </div>

                        <button
                          onClick={() => onDeleteBooking(booking.id)}
                          className="text-slate-400 hover:text-red-400 p-1.5 rounded-lg transition-colors"
                          title="حذف الحجز"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
