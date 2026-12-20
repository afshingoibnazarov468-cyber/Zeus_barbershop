import { SHOP_INFO } from '../data/shopData';

interface FooterProps {
  onOpenMyBookings: () => void;
}

export function Footer({ onOpenMyBookings }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070708]">
      <div className="max-w-[1320px] mx-auto px-5 md:px-10 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/[0.06]">
          <div className="flex items-center gap-4">
            <img
              src={SHOP_INFO.logo}
              alt="Логотип ZEUS Barbershop"
              className="w-12 h-12 rounded-full shrink-0"
            />
            <div>
              <a
                href="#top"
                className="font-display text-2xl font-bold uppercase tracking-[0.05em] text-[#F5F3EE]"
              >
                {SHOP_INFO.brand}
              </a>
              <p className="mt-1 text-xs sm:text-sm text-[#A6A39C]">
                {SHOP_INFO.addressFull} · {SHOP_INFO.landmark} · {SHOP_INFO.hours}
              </p>
            </div>
          </div>

          <nav
            aria-label="Навигация в подвале"
            className="flex flex-wrap items-center gap-6 text-sm text-[#A6A39C]"
          >
            <a href="#services" className="hover:text-[#F5F3EE] transition-colors">
              Прайс (19)
            </a>
            <a href="#barbers" className="hover:text-[#F5F3EE] transition-colors">
              Мастера
            </a>
            <a href="#nishman" className="hover:text-[#F5F3EE] transition-colors">
              Nishman
            </a>
            <a href="#academy" className="hover:text-[#F5F3EE] transition-colors">
              Обучение
            </a>
            <button
              type="button"
              onClick={onOpenMyBookings}
              className="hover:text-[#F5F3EE] transition-colors cursor-pointer"
            >
              Мои записи
            </button>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A6A39C]">
          <p>
            © {new Date().getFullYear()} ZEUS Barbershop ({SHOP_INFO.estd}), Душанбе.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`tel:${SHOP_INFO.phoneHref}`}
              className="hover:text-[#F0DF26] transition-colors tabular-nums font-medium text-[#F5F3EE]"
            >
              {SHOP_INFO.phoneDisplay}
            </a>
            <a
              href={SHOP_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F0DF26] transition-colors"
            >
              {SHOP_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
