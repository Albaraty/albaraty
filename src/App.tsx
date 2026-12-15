import React, { useState, useEffect } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TripsSection } from './components/TripsSection';
import { MapSection } from './components/MapSection';
import { VehicleSection } from './components/VehicleSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminModal } from './components/AdminModal';
import { Booking } from './types';

export default function App() {
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('eisa_albarati_bookings');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 'BK-1001',
        passengerName: 'عبدالله احمد صالح',
        phone: '778996874',
        passengersCount: 2,
        travelDate: '2026-12-10',
        departure: 'تعز - جولة بيرباشا',
        arrival: 'عدن - جولة السفينة',
        notes: 'حجز مبدئي لراكبين مع أمتعة',
        status: 'pending',
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('eisa_albarati_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.error(e);
    }
  }, [bookings]);

  const handleAddBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleUpdateStatus = (id: string, status: 'pending' | 'confirmed' | 'cancelled') => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  };

  const handleDeleteBooking = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الحجز؟')) {
      setBookings((prev) => prev.filter((b) => b.id !== id));
    }
  };

  const scrollToBooking = () => {
    const section = document.getElementById('booking');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* Navigation */}
      <Navbar
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenBooking={scrollToBooking}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero onOpenBooking={scrollToBooking} />
        <TripsSection onOpenBooking={scrollToBooking} />
        <MapSection />
        <VehicleSection />
        <BookingSection onAddBooking={handleAddBooking} />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Admin Modal */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        bookings={bookings}
        onUpdateStatus={handleUpdateStatus}
        onDeleteBooking={handleDeleteBooking}
      />

      {/* Vercel Speed Insights */}
      <SpeedInsights />

    </div>
  );
}
