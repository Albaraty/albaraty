import React, { useState } from 'react';
import { Phone, MessageSquare, Menu, X, ShieldCheck, MapPin } from 'lucide-react';

interface NavbarProps {
  onOpenAdmin: () => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin, onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-amber-500/30 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20 text-slate-950 font-black text-xl">
              عب
            </div>
            <div>
              <a href="#" className="font-bold text-lg sm:text-xl tracking-tight text-white hover:text-amber-400 transition-colors">
                عيسى البرطي
              </a>
              <p className="text-xs text-amber-400 font-medium tracking-wide">
                للسفريات والمواصلات
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <a href="#home" className="hover:text-amber-400 transition-colors">الرئيسية</a>
            <a href="#trips" className="hover:text-amber-400 transition-colors">رحلاتنا</a>
            <a href="#map" className="hover:text-amber-400 transition-colors">خريطة المسار</a>
            <a href="#vehicle" className="hover:text-amber-400 transition-colors">مركباتنا</a>
            <a href="#booking" className="hover:text-amber-400 transition-colors">حجز رحلة</a>
            <a href="#contact" className="hover:text-amber-400 transition-colors">اتصل بنا</a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/967778996874?text=مرحباً، أسترغب في الاستفسار عن رحلات تعز إلى عدن"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-4 h-4" />
              <span>واتساب</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 px-5 py-2.5 rounded-xl font-black text-sm shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5"
            >
              <span>احجز الآن</span>
            </button>

            <button
              onClick={onOpenAdmin}
              title="لوحة الإدارة"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 transition-colors"
            >
              <ShieldCheck className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="bg-amber-500 text-slate-950 px-3 py-1.5 rounded-lg font-bold text-xs"
            >
              احجز الآن
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-slate-800 font-medium"
          >
            الرئيسية
          </a>
          <a
            href="#trips"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-slate-800 font-medium"
          >
            رحلاتنا اليومية
          </a>
          <a
            href="#map"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-slate-800 font-medium"
          >
            خريطة المسار
          </a>
          <a
            href="#vehicle"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-slate-800 font-medium"
          >
            مركباتنا
          </a>
          <a
            href="#booking"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-slate-800 font-medium"
          >
            حجز رحلة
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 px-3 rounded-lg hover:bg-slate-800 font-medium"
          >
            اتصل بنا
          </a>
          
          <div className="pt-2 flex flex-col gap-2">
            <a
              href="https://wa.me/967778996874?text=مرحباً، أسترغب في الاستفسار عن رحلات تعز إلى عدن"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-emerald-600 text-white py-2.5 rounded-xl font-bold text-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>مراسلة واتساب</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="flex items-center justify-center gap-2 bg-slate-800 text-amber-400 py-2.5 rounded-xl font-bold text-sm border border-slate-700"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>لوحة الإدارة</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
