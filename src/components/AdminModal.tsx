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

const ADMIN_PIN = (import.meta.env.VITE_ADMIN_PIN as string | undefined)?.trim() || '09876poiuy';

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
    if (pin.trim() === ADMIN_PIN) {
      setIsAuthenticated(true);
      setPin('');
    } else {
      alert('رمز الدخول غير صحيح.');
    }
  };

  const handleCloseModal = () => {
    setIsAuthenticated(false);
    setPin('');
    onClose();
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
            onClick={handleCloseModal}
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
                <p className="text-xs text-slate-400">أدخل رمز المرور للوصول إلى لوحة الحجوزات</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="password"
                  maxLength={24}
                  autoComplete="current-password"
                  placeholder="أدخل رمز المرور"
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
                  onClick={() => {
                    setIsAuthenticated(false);
                    setPin('');
                  }}
                  className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-xl transition-colors"
                >
                  قفل اللوحة
                </button>
              </div>

              {bookings.length === 0 ? (
                <div className="text-center py-12 text-slate-400 space-y-2">
                  <Calendar className="w-10 h-10 mx-auto opacity-40" />
                  <p className="text-sm font-bold">لا توجد حجوزات مسجلة حتى الآن</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking) => {
                    const statusBadge =
                      booking.status === 'confirmed'
                        ? { label: 'مؤكد', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', icon: <CheckCircle className="w-4 h-4" /> }
                        : booking.status === 'cancelled'
                        ? { label: 'ملغي', cls: 'bg-rose-500/15 text-rose-400 border-rose-500/30', icon: <XCircle className="w-4 h-4" /> }
                        : { label: 'قيد الانتظار', cls: 'bg-amber-500/15 text-amber-400 border-amber-500/30', icon: <Clock className="w-4 h-4" /> };

                    return (
                      <div
                        key={booking.id}
                        className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4"
                      >
                        <div className="flex flex-wrap justify-between items-start gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-black text-white text-base">{booking.passengerName}</span>
                              {booking.bookingCode && (
                                <span className="text-xs font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded-lg">
                                  {booking.bookingCode}
                                </span>
                              )}
                            </div>
                            {booking.createdAt && (
                              <div className="text-xs text-slate-500 mt-1">{booking.createdAt}</div>
                            )}
                          </div>

                          <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${statusBadge.cls}`}>
                            {statusBadge.icon}
                            {statusBadge.label}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/70 p-3.5 rounded-xl border border-slate-800/80 text-xs">
                          <div className="flex items-center gap-2 text-slate-300">
                            <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                            <span>الهاتف: <strong className="text-white">{booking.phone}</strong></span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-300">
                            <Users className="w-4 h-4 text-amber-400 shrink-0" />
                            <span>الركاب: <strong className="text-white">{booking.passengers}</strong></span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-300">
                            <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                            <span>التاريخ: <strong className="text-white">{booking.travelDate}</strong></span>
                          </div>
                        </div>

                        {(booking.route || booking.pickupLocation || booking.notes) && (
                          <div className="text-xs text-slate-400 space-y-1">
                            {booking.route && <div>المسار: <span className="text-slate-200">{booking.route}</span></div>}
                            {booking.pickupLocation && <div>نقطة الانطلاق: <span className="text-slate-200">{booking.pickupLocation}</span></div>}
                            {booking.notes && <div>ملاحظات: <span className="text-slate-200">{booking.notes}</span></div>}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => onUpdateStatus(booking.id, 'confirmed')}
                              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 transition-colors"
                            >
                              تأكيد الحجز
                            </button>
                            <button
                              onClick={() => onUpdateStatus(booking.id, 'pending')}
                              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 transition-colors"
                            >
                              قيد الانتظار
                            </button>
                            <button
                              onClick={() => onUpdateStatus(booking.id, 'cancelled')}
                              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 transition-colors"
                            >
                              إلغاء
                            </button>
                          </div>

                          <button
                            onClick={() => onDeleteBooking(booking.id)}
                            className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-colors"
                            title="حذف الحجز"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
