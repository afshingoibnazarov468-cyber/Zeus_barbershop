/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AcademySection } from './components/AcademySection';
import { AtmosphereGallery } from './components/AtmosphereGallery';
import { BarberSection } from './components/BarberSection';
import { BookingSection } from './components/BookingSection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MyBookingsDrawer } from './components/MyBookingsDrawer';
import { NishmanSection } from './components/NishmanSection';
import { SelectionBar } from './components/SelectionBar';
import { ServiceCatalog } from './components/ServiceCatalog';
import { SignatureShowcase } from './components/SignatureShowcase';
import { SERVICES } from './data/shopData';
import type { BookingRecord } from './types/booking';
import { getUpcomingDays, loadBookings, saveBookings } from './utils/storage';

export default function App() {
  const initialTomorrow = useMemo(() => {
    const days = getUpcomingDays(2);
    return days[1]?.iso ?? days[0].iso;
  }, []);

  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [selectedBarberId, setSelectedBarberId] = useState<string>('faridun');
  const [selectedDateISO, setSelectedDateISO] = useState<string>(initialTomorrow);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    loadBookings(),
  );
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);
  const [isBookingInView, setIsBookingInView] = useState(false);

  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  useEffect(() => {
    const el = document.getElementById('booking');
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsBookingInView(entry.isIntersecting);
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === 'confirmed').length,
    [bookings],
  );

  const selectedSummary = useMemo(() => {
    const items = SERVICES.filter((s) => selectedServiceIds.includes(s.id));
    return {
      count: items.length,
      totalPriceMin: items.reduce((sum, s) => sum + s.priceMin, 0),
      totalPriceMax: items.reduce((sum, s) => sum + s.priceMax, 0),
      totalDurationMin: items.reduce((sum, s) => sum + s.durationMin, 0),
    };
  }, [selectedServiceIds]);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  };

  const handleQuickBook = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId],
    );
    scrollToBooking();
  };

  const handleSelectBarberAndBook = (barberId: string) => {
    setSelectedBarberId(barberId);
    scrollToBooking();
  };

  const handlePickSlot = (barberId: string, time: string) => {
    setSelectedBarberId(barberId);
    setSelectedDateISO(initialTomorrow);
    setSelectedTime(time);
    setSelectedServiceIds((prev) => (prev.length > 0 ? prev : ['mens-cut']));
    scrollToBooking();
  };

  const handleConfirmBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b)),
    );
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F5F3EE]">
      <Header
        activeBookingsCount={activeBookingsCount}
        onOpenMyBookings={() => setMyBookingsOpen(true)}
        onJumpToBooking={scrollToBooking}
      />

      <main>
        <Hero
          onStartBooking={scrollToBooking}
          onQuickSlot={handlePickSlot}
        />

        <SignatureShowcase
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onQuickBook={handleQuickBook}
        />

        <ServiceCatalog
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onQuickBook={handleQuickBook}
        />

        <BarberSection
          selectedBarberId={selectedBarberId}
          onSelectBarberAndBook={handleSelectBarberAndBook}
          onPickSlot={handlePickSlot}
        />

        <NishmanSection onQuickBook={handleQuickBook} />

        <AcademySection />

        <AtmosphereGallery />

        <BookingSection
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          selectedBarberId={selectedBarberId}
          onSelectBarber={setSelectedBarberId}
          selectedDateISO={selectedDateISO}
          onSelectDateISO={setSelectedDateISO}
          selectedTime={selectedTime}
          onSelectTime={setSelectedTime}
          existingBookings={bookings}
          onConfirmBooking={handleConfirmBooking}
          onOpenMyBookings={() => setMyBookingsOpen(true)}
        />

        <ContactsSection />
      </main>

      <Footer onOpenMyBookings={() => setMyBookingsOpen(true)} />

      <SelectionBar
        count={selectedSummary.count}
        totalPriceMin={selectedSummary.totalPriceMin}
        totalPriceMax={selectedSummary.totalPriceMax}
        totalDurationMin={selectedSummary.totalDurationMin}
        visible={!isBookingInView && !myBookingsOpen}
        onContinue={scrollToBooking}
      />

      <MyBookingsDrawer
        isOpen={myBookingsOpen}
        onClose={() => setMyBookingsOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        onJumpToBooking={scrollToBooking}
      />
    </div>
  );
}
