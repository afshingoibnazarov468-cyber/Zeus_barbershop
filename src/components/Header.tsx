import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

interface HeaderProps {
  activeBookingsCount: number;
  onOpenMyBookings: () => void;
  onJumpToBooking: () => void;
}

export function Header({
  activeBookingsCount,
  onOpenMyBookings,
  onJumpToBooking,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0C]/92 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10 h-16 md:h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Official circular logo + brand wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
        >
          <img
            src={SHOP_INFO.logo}
            alt="Логотип ZEUS Barbershop"
            className="w-10 h-10 md:w-11 md:h-11 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-2xl md:text-[27px] font-bold tracking-[0.06em] text-[#F5F3EE] uppercase">
            {SHOP_INFO.brandShort}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A6A39C]"
        >
          <a
            href="#services"
            className="whitespace-nowrap shrink-0 hover:text-[#F5F3EE] transition-colors"
          >
            Прайс
          </a>
          <a
            href="#barbers"
            className="whitespace-nowrap shrink-0 hover:text-[#F5F3EE] transition-colors"
          >
            Мастера
          </a>
          <a
            href="#academy"
            className="whitespace-nowrap shrink-0 hover:text-[#F5F3EE] transition-colors"
          >
            Обучение
          </a>
          <a
            href="#contacts"
            className="whitespace-nowrap shrink-0 hover:text-[#F5F3EE] transition-colors"
          >
            Контакты
          </a>
          <button
            type="button"
            onClick={onOpenMyBookings}
            className="whitespace-nowrap shrink-0 hover:text-[#F5F3EE] transition-colors cursor-pointer"
          >
            {activeBookingsCount > 0
              ? `Мои записи (${activeBookingsCount})`
              : 'Мои записи'}
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToBooking}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Записаться
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5F3EE] hover:text-[#F0DF26] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#121216]">
          <nav
            aria-label="Мобильная навигация"
            className="px-5 py-4 flex flex-col gap-1"
          >
            <a
              href="#services"
              onClick={handleNavClick}
              className="py-3 text-base font-medium text-[#F5F3EE] border-b border-white/[0.06]"
            >
              Прайс (19 услуг)
            </a>
            <a
              href="#barbers"
              onClick={handleNavClick}
              className="py-3 text-base font-medium text-[#F5F3EE] border-b border-white/[0.06]"
            >
              Мастера
            </a>
            <a
              href="#nishman"
              onClick={handleNavClick}
              className="py-3 text-base font-medium text-[#F5F3EE] border-b border-white/[0.06]"
            >
              Косметика Nishman
            </a>
            <a
              href="#academy"
              onClick={handleNavClick}
              className="py-3 text-base font-medium text-[#F5F3EE] border-b border-white/[0.06]"
            >
              Обучение
            </a>
            <a
              href="#contacts"
              onClick={handleNavClick}
              className="py-3 text-base font-medium text-[#F5F3EE] border-b border-white/[0.06]"
            >
              Контакты
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenMyBookings();
              }}
              className="py-3 text-left text-base font-medium text-[#F5F3EE] border-b border-white/[0.06] cursor-pointer"
            >
              {activeBookingsCount > 0
                ? `Мои записи (${activeBookingsCount})`
                : 'Мои записи'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToBooking();
              }}
              className="mt-3 w-full py-3.5 text-center text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors cursor-pointer"
            >
              Записаться онлайн
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
