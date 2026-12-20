import { ArrowRight, Star, Users } from 'lucide-react';
import { BARBERS } from '../data/shopData';

interface BarberSectionProps {
  selectedBarberId: string;
  onSelectBarberAndBook: (barberId: string) => void;
  onPickSlot: (barberId: string, time: string) => void;
}

export function BarberSection({
  selectedBarberId,
  onSelectBarberAndBook,
  onPickSlot,
}: BarberSectionProps) {
  return (
    <section
      id="barbers"
      className="py-16 md:py-24 border-b border-white/[0.08] bg-[#0D0D10]"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0DF26]">
              Команда ZEUS Barbershop
            </p>
            <h2 className="mt-2 font-display font-bold uppercase text-[#F5F3EE] text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.02]">
              Выберите своего мастера
            </h2>
            <p className="mt-3 text-base text-[#A6A39C] leading-[1.6]">
              Нажмите на свободное время прямо на карточке мастера — мы сразу
              перенесём его и дату в форму подтверждения записи.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {BARBERS.map((barber) => {
            const isSelected = selectedBarberId === barber.id;
            return (
              <div
                key={barber.id}
                className={`flex flex-col justify-between p-6 rounded-sm border transition-colors ${
                  isSelected
                    ? 'bg-[#18181E] border-[#F0DF26]'
                    : 'bg-[#121216] border-white/[0.08] hover:border-white/25'
                }`}
              >
                <div>
                  {/* Portrait & Header */}
                  <div className="flex items-center gap-4">
                    {barber.avatar ? (
                      <img
                        src={barber.avatar}
                        alt={`${barber.name} — ${barber.role}`}
                        className="w-16 h-16 rounded-full shrink-0 border-2 border-[#F0DF26]/40 object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full shrink-0 bg-[#19191F] border-2 border-white/15 flex items-center justify-center text-[#F0DF26]">
                        <Users className="w-7 h-7" />
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-bold uppercase text-[#F5F3EE] leading-tight truncate">
                        {barber.name}
                      </h3>
                      <p className="text-xs font-medium text-[#F0DF26] mt-0.5">
                        {barber.role}
                      </p>
                      {barber.rating && (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#F5F3EE] tabular-nums">
                          <Star
                            className="w-3.5 h-3.5 text-[#F0DF26] fill-[#F0DF26]"
                            aria-hidden="true"
                          />
                          <span className="font-semibold">
                            {barber.rating.toFixed(1)}
                          </span>
                          <span className="text-[#A6A39C]">
                            ({barber.reviewsCount} отзыв)
                          </span>
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-[#A6A39C]">{barber.specialty}</p>
                  <p className="mt-2.5 text-sm text-[#A6A39C] leading-relaxed">
                    {barber.description}
                  </p>

                  {/* Nearest available slots */}
                  <div className="mt-5 pt-4 border-t border-white/[0.06]">
                    <p className="text-xs text-[#A6A39C] mb-2.5">
                      Ближайшее время ({barber.nextDayLabel}):
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {barber.nextSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => onPickSlot(barber.id, slot)}
                          className="px-2.5 py-1.5 text-xs font-semibold tabular-nums rounded-sm bg-[#0A0A0C] text-[#F5F3EE] border border-white/[0.1] hover:bg-[#F0DF26] hover:text-[#0A0A0C] hover:border-[#F0DF26] transition-colors cursor-pointer"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectBarberAndBook(barber.id)}
                  className={`mt-6 w-full inline-flex items-center justify-between px-4 py-2.5 text-sm font-bold rounded-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F0DF26] text-[#0A0A0C]'
                      : 'border border-white/15 text-[#F5F3EE] hover:border-[#F0DF26] hover:text-[#F0DF26]'
                  }`}
                >
                  <span>{isSelected ? 'Выбран в записи' : 'Записаться'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
