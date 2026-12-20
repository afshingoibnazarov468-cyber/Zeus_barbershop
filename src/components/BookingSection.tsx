import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Phone,
  RotateCcw,
  Star,
  Users,
} from 'lucide-react';
import { BARBERS, SERVICES, SHOP_INFO, TIME_SLOTS } from '../data/shopData';
import type { BookingRecord } from '../types/booking';
import {
  buildBookingShareText,
  buildWhatsAppUrl,
  formatDuration,
  formatSomoniRange,
  formatTajikPhone,
  generateBookingCode,
  getUpcomingDays,
  isValidTajikPhone,
} from '../utils/storage';

interface BookingSectionProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  selectedBarberId: string;
  onSelectBarber: (barberId: string) => void;
  selectedDateISO: string;
  onSelectDateISO: (dateISO: string) => void;
  selectedTime: string;
  onSelectTime: (time: string) => void;
  existingBookings: BookingRecord[];
  onConfirmBooking: (booking: BookingRecord) => void;
  onOpenMyBookings: () => void;
}

export function BookingSection({
  selectedServiceIds,
  onToggleService,
  selectedBarberId,
  onSelectBarber,
  selectedDateISO,
  onSelectDateISO,
  selectedTime,
  onSelectTime,
  existingBookings,
  onConfirmBooking,
  onOpenMyBookings,
}: BookingSectionProps) {
  const days = useMemo(() => getUpcomingDays(14), []);
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [errors, setErrors] = useState<{
    services?: string;
    time?: string;
    name?: string;
    phone?: string;
  }>({});
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(
    null,
  );
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (selectedTime && confirmedBooking && selectedTime !== confirmedBooking.time) {
      setConfirmedBooking(null);
    }
  }, [selectedTime, confirmedBooking]);

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds],
  );

  const selectedBarber =
    BARBERS.find((b) => b.id === selectedBarberId) ?? BARBERS[0];

  const selectedDay =
    days.find((d) => d.iso === selectedDateISO) ?? days[1] ?? days[0];

  const totalPriceMin = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.priceMin, 0),
    [selectedServices],
  );

  const totalPriceMax = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.priceMax, 0),
    [selectedServices],
  );

  const totalDuration = useMemo(
    () => selectedServices.reduce((sum, s) => sum + s.durationMin, 0),
    [selectedServices],
  );

  const availableSlots = useMemo(() => {
    const taken = new Set<string>();
    const now = new Date();
    const isToday = selectedDateISO === days[0].iso;

    for (const slot of TIME_SLOTS) {
      if (isToday) {
        const [h, m] = slot.split(':').map(Number);
        const slotDate = new Date();
        slotDate.setHours(h, m, 0, 0);
        if (slotDate.getTime() <= now.getTime() + 30 * 60 * 1000) {
          taken.add(slot);
        }
      }
    }

    for (const b of existingBookings) {
      if (b.status !== 'confirmed') continue;
      if (b.dateISO !== selectedDateISO) continue;
      if (
        selectedBarberId !== 'any-master' &&
        b.barberId !== 'any-master' &&
        b.barberId !== selectedBarberId
      ) {
        continue;
      }
      taken.add(b.time);
    }

    return taken;
  }, [days, existingBookings, selectedBarberId, selectedDateISO]);

  const recommendedSlots = useMemo(() => {
    if (!selectedDay.isTomorrow) return [];
    return selectedBarber.nextSlots.filter((s) => !availableSlots.has(s));
  }, [availableSlots, selectedBarber, selectedDay.isTomorrow]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (selectedServices.length === 0) {
      nextErrors.services = 'Выберите хотя бы одну услугу из списка';
    }
    if (!selectedTime || availableSlots.has(selectedTime)) {
      nextErrors.time = 'Выберите удобное свободное время';
    }
    if (clientName.trim().length < 2) {
      nextErrors.name = 'Укажите ваше имя';
    }
    if (!isValidTajikPhone(clientPhone)) {
      nextErrors.phone = `Введите номер в формате ${SHOP_INFO.phoneDisplay}`;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const booking: BookingRecord = {
      id: generateBookingCode(),
      createdAt: new Date().toISOString(),
      serviceIds: selectedServices.map((s) => s.id),
      serviceTitles: selectedServices.map((s) => s.title),
      totalPriceMin,
      totalPriceMax,
      totalDurationMin: totalDuration,
      barberId: selectedBarber.id,
      barberName: `${selectedBarber.name} (${selectedBarber.role})`,
      dateISO: selectedDay.iso,
      dateLabel: selectedDay.fullLabel,
      time: selectedTime,
      clientName: clientName.trim(),
      clientPhone: formatTajikPhone(clientPhone),
      comment: comment.trim(),
      status: 'confirmed',
    };

    onConfirmBooking(booking);
    setConfirmedBooking(booking);
    setCopiedSummary(false);
  };

  const handleCopySummary = async () => {
    if (!confirmedBooking) return;
    try {
      await navigator.clipboard.writeText(buildBookingShareText(confirmedBooking));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Ignore silently
    }
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    onSelectTime('');
    setComment('');
    setCopiedSummary(false);
  };

  return (
    <section
      id="booking"
      className="py-16 md:py-24 border-b border-white/[0.08] bg-[#0A0A0C]"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0DF26]">
              Онлайн-запись
            </p>
            <h2 className="mt-2 font-display font-bold uppercase text-[#F5F3EE] text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.02]">
              Забронируйте удобное время
            </h2>
            <p className="mt-3 text-base text-[#A6A39C] leading-[1.6]">
              Выберите услуги, мастера и точное время — заявка сохраняется на
              устройстве, а также в один клик отправляется в WhatsApp или
              копируется для Instagram Direct {SHOP_INFO.instagramHandle}.
            </p>
          </div>

          <a
            href={`tel:${SHOP_INFO.phoneHref}`}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#F5F3EE] border border-white/15 hover:border-[#F0DF26] hover:text-[#F0DF26] rounded-sm transition-colors self-start md:self-end whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#F0DF26]" />
            <span>{SHOP_INFO.phoneDisplay}</span>
          </a>
        </div>

        {confirmedBooking ? (
          <div className="bg-[#121216] border border-[#F0DF26]/40 rounded-sm p-6 sm:p-10 max-w-3xl">
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#F0DF26]">
                  Заявка сохранена
                </p>
                <h3 className="mt-2 font-display text-4xl font-bold text-[#F5F3EE] tabular-nums">
                  {confirmedBooking.id}
                </h3>
                <p className="mt-2 text-sm text-[#A6A39C]">
                  Ждём вас в ZEUS Barbershop: {SHOP_INFO.addressFull} (
                  {SHOP_INFO.landmark}).
                </p>
              </div>
              <div className="w-12 h-12 rounded-sm bg-[#F0DF26] text-[#0A0A0C] flex items-center justify-center shrink-0">
                <Check className="w-6 h-6" strokeWidth={2.5} />
              </div>
            </div>

            <dl className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-sm border-b border-white/[0.08]">
              <div>
                <dt className="text-[#A6A39C]">Услуги</dt>
                <dd className="mt-1 text-[#F5F3EE] font-medium">
                  {confirmedBooking.serviceTitles.join(', ')}
                </dd>
              </div>
              <div>
                <dt className="text-[#A6A39C]">Мастер</dt>
                <dd className="mt-1 text-[#F5F3EE] font-medium">
                  {confirmedBooking.barberName}
                </dd>
              </div>
              <div>
                <dt className="text-[#A6A39C]">Дата и время</dt>
                <dd className="mt-1 text-[#F5F3EE] font-medium tabular-nums">
                  {confirmedBooking.dateLabel}, {confirmedBooking.time}
                </dd>
              </div>
              <div>
                <dt className="text-[#A6A39C]">Стоимость и время</dt>
                <dd className="mt-1 text-[#F0DF26] font-semibold tabular-nums">
                  {formatSomoniRange(
                    confirmedBooking.totalPriceMin,
                    confirmedBooking.totalPriceMax,
                  )}{' '}
                  · {formatDuration(confirmedBooking.totalDurationMin)}
                </dd>
              </div>
              <div>
                <dt className="text-[#A6A39C]">Гость</dt>
                <dd className="mt-1 text-[#F5F3EE] font-medium">
                  {confirmedBooking.clientName}
                </dd>
              </div>
              <div>
                <dt className="text-[#A6A39C]">Телефон</dt>
                <dd className="mt-1 text-[#F5F3EE] font-medium tabular-nums">
                  {confirmedBooking.clientPhone}
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  SHOP_INFO.whatsappDigits,
                  buildBookingShareText(confirmedBooking),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Отправить в WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#F5F3EE] border border-white/15 hover:border-[#F0DF26] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-4 h-4 text-[#F0DF26]" />
                    <span>Скопировано для Direct</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Копировать для Instagram</span>
                  </>
                )}
              </button>

              <a
                href={`tel:${SHOP_INFO.phoneHref}`}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#A6A39C] hover:text-[#F5F3EE] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{SHOP_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-sm">
              <button
                type="button"
                onClick={onOpenMyBookings}
                className="text-[#F0DF26] font-semibold hover:underline cursor-pointer"
              >
                Открыть «Мои записи»
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-[#A6A39C] hover:text-[#F5F3EE] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Оформить ещё одну запись</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
          >
            {/* Left steps */}
            <div className="lg:col-span-8 space-y-10">
              {/* Step 1: Services */}
              <div className="pb-8 border-b border-white/[0.08]">
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <h3 className="font-display text-2xl uppercase font-bold text-[#F5F3EE]">
                    01. Выберите услуги
                  </h3>
                  <span className="text-xs text-[#A6A39C] tabular-nums">
                    Выбрано: {selectedServices.length} из {SERVICES.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {SERVICES.map((service) => {
                    const checked = selectedServiceIds.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          onToggleService(service.id);
                          setErrors((prev) => ({ ...prev, services: undefined }));
                        }}
                        className={`p-3.5 text-left rounded-sm border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                          checked
                            ? 'bg-[#19191F] border-[#F0DF26]'
                            : 'bg-[#121216] border-white/[0.08] hover:border-white/25'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#F5F3EE] leading-snug">
                            {service.title}
                          </p>
                          <p className="mt-1 text-xs text-[#A6A39C] tabular-nums">
                            {formatDuration(service.durationMin)}
                            <span className="mx-1.5 text-white/20">·</span>
                            <span className="text-[#F5F3EE]/90 font-medium">
                              {formatSomoniRange(service.priceMin, service.priceMax)}
                            </span>
                          </p>
                        </div>
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 ${
                            checked
                              ? 'bg-[#F0DF26] border-[#F0DF26] text-[#0A0A0C]'
                              : 'border-white/25'
                          }`}
                          aria-hidden="true"
                        >
                          {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.services && (
                  <p className="mt-2.5 text-xs text-red-400">{errors.services}</p>
                )}
              </div>

              {/* Step 2: Barber */}
              <div className="pb-8 border-b border-white/[0.08]">
                <h3 className="font-display text-2xl uppercase font-bold text-[#F5F3EE] mb-5">
                  02. Выберите специалиста
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BARBERS.map((barber) => {
                    const active = barber.id === selectedBarberId;
                    return (
                      <button
                        key={barber.id}
                        type="button"
                        onClick={() => {
                          onSelectBarber(barber.id);
                          onSelectTime('');
                        }}
                        className={`p-3.5 text-left rounded-sm border transition-colors flex items-center gap-3.5 cursor-pointer ${
                          active
                            ? 'bg-[#19191F] border-[#F0DF26]'
                            : 'bg-[#121216] border-white/[0.08] hover:border-white/25'
                        }`}
                      >
                        {barber.avatar ? (
                          <img
                            src={barber.avatar}
                            alt={barber.name}
                            className="w-12 h-12 rounded-full shrink-0 border border-white/15 object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full shrink-0 bg-[#19191F] border border-white/15 flex items-center justify-center text-[#F0DF26]">
                            <Users className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-[#F5F3EE]">
                              {barber.name}
                            </p>
                            {barber.rating && (
                              <span className="inline-flex items-center gap-0.5 text-xs text-[#F0DF26] tabular-nums">
                                <Star className="w-3 h-3 fill-[#F0DF26]" />
                                {barber.rating.toFixed(1)}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#A6A39C] mt-0.5 truncate">
                            {barber.role} · {barber.experienceTag}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Date & Time */}
              <div className="pb-8 border-b border-white/[0.08]">
                <h3 className="font-display text-2xl uppercase font-bold text-[#F5F3EE] mb-5">
                  03. Дата и время
                </h3>

                <div
                  className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2"
                  role="radiogroup"
                  aria-label="Выберите дату"
                >
                  {days.map((day) => {
                    const active = day.iso === selectedDateISO;
                    return (
                      <button
                        key={day.iso}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          onSelectDateISO(day.iso);
                          onSelectTime('');
                        }}
                        className={`min-w-[84px] px-3 py-2.5 rounded-sm border text-center transition-colors shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#F0DF26] border-[#F0DF26] text-[#0A0A0C]'
                            : 'bg-[#121216] border-white/[0.08] text-[#F5F3EE] hover:border-white/25'
                        }`}
                      >
                        <span
                          className={`block text-[11px] font-semibold ${
                            active ? 'text-[#0A0A0C]/75' : 'text-[#A6A39C]'
                          }`}
                        >
                          {day.weekday}
                        </span>
                        <span className="mt-0.5 block text-base font-bold tabular-nums">
                          {day.dayNum} {day.month}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {recommendedSlots.length > 0 && (
                  <div className="mt-4 p-3.5 bg-[#121216] border border-[#F0DF26]/30 rounded-sm">
                    <p className="text-xs text-[#F0DF26] font-semibold mb-2.5">
                      Ближайшие свободные окна у мастера ({selectedBarber.name},{' '}
                      {selectedDay.fullLabel}):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {recommendedSlots.map((slot) => {
                        const isActive = selectedTime === slot;
                        return (
                          <button
                            key={`rec-${slot}`}
                            type="button"
                            onClick={() => {
                              onSelectTime(slot);
                              setErrors((prev) => ({ ...prev, time: undefined }));
                            }}
                            className={`px-3.5 py-2 text-sm font-bold rounded-sm border tabular-nums transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#F0DF26] border-[#F0DF26] text-[#0A0A0C]'
                                : 'bg-[#0A0A0C] border-white/15 text-[#F5F3EE] hover:border-[#F0DF26]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <p className="mt-5 mb-2.5 text-xs text-[#A6A39C]">
                  Все доступные интервалы (10:00 — 21:00):
                </p>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isTaken = availableSlots.has(slot);
                    const isActive = selectedTime === slot && !isTaken;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isTaken}
                        onClick={() => {
                          onSelectTime(slot);
                          setErrors((prev) => ({ ...prev, time: undefined }));
                        }}
                        className={`py-2.5 text-xs sm:text-sm font-semibold rounded-sm border tabular-nums transition-colors ${
                          isTaken
                            ? 'border-white/[0.04] bg-[#121216]/30 text-[#A6A39C]/35 cursor-not-allowed line-through'
                            : isActive
                              ? 'bg-[#F0DF26] border-[#F0DF26] text-[#0A0A0C] cursor-pointer'
                              : 'bg-[#121216] border-white/[0.08] text-[#F5F3EE] hover:border-[#F0DF26]/70 cursor-pointer'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                {errors.time && (
                  <p className="mt-2.5 text-xs text-red-400">{errors.time}</p>
                )}
              </div>

              {/* Step 4: Contacts */}
              <div>
                <h3 className="font-display text-2xl uppercase font-bold text-[#F5F3EE] mb-5">
                  04. Ваши контакты
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs text-[#A6A39C] mb-2"
                    >
                      Ваше имя
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      autoComplete="name"
                      value={clientName}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Например, Фаррух"
                      className="w-full px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6A39C]/50 bg-[#121216] border border-white/[0.12] rounded-sm focus:border-[#F0DF26] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs text-[#A6A39C] mb-2"
                    >
                      Телефон (Таджикистан)
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      autoComplete="tel"
                      value={clientPhone}
                      onChange={(e) => {
                        setClientPhone(formatTajikPhone(e.target.value));
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder={SHOP_INFO.phoneDisplay}
                      className="w-full px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6A39C]/50 bg-[#121216] border border-white/[0.12] rounded-sm focus:border-[#F0DF26] focus:outline-none transition-colors tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="booking-comment"
                    className="block text-xs text-[#A6A39C] mb-2"
                  >
                    Пожелание к визиту (необязательно)
                  </label>
                  <textarea
                    id="booking-comment"
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Например: фейд пониже, окантовка бороды и маска Nishman"
                    className="w-full px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6A39C]/50 bg-[#121216] border border-white/[0.12] rounded-sm focus:border-[#F0DF26] focus:outline-none transition-colors resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Right sticky summary card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#121216] border border-white/[0.1] rounded-sm p-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                <h3 className="font-display text-2xl font-bold uppercase text-[#F5F3EE]">
                  Ваш визит
                </h3>
                <img
                  src={SHOP_INFO.logo}
                  alt="ZEUS"
                  className="w-9 h-9 rounded-full shrink-0"
                />
              </div>

              <div className="mt-5 space-y-4 text-sm pb-5 border-b border-white/[0.08]">
                <div>
                  <p className="text-xs text-[#A6A39C]">Выбранные услуги</p>
                  {selectedServices.length > 0 ? (
                    <ul className="mt-2 space-y-2">
                      {selectedServices.map((s) => (
                        <li
                          key={s.id}
                          className="flex items-start justify-between gap-3"
                        >
                          <span className="text-[#F5F3EE] leading-snug">
                            {s.title}
                          </span>
                          <span className="text-[#A6A39C] tabular-nums whitespace-nowrap shrink-0">
                            {formatSomoniRange(s.priceMin, s.priceMax)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1.5 text-[#A6A39C]/70">
                      Пока ничего не выбрано
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {selectedBarber.avatar ? (
                    <img
                      src={selectedBarber.avatar}
                      alt={selectedBarber.name}
                      className="w-9 h-9 rounded-full border border-white/15"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-[#19191F] flex items-center justify-center text-[#F0DF26]">
                      <Users className="w-4 h-4" />
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-[#A6A39C]">Мастер</p>
                    <p className="text-[#F5F3EE] font-semibold">
                      {selectedBarber.name} · {selectedBarber.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-2 text-[#F5F3EE]">
                    <Calendar
                      className="w-4 h-4 text-[#F0DF26]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">{selectedDay.fullLabel}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#F5F3EE]">
                    <Clock className="w-4 h-4 text-[#F0DF26]" aria-hidden="true" />
                    <span className="tabular-nums font-semibold">
                      {selectedTime || '—:—'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="py-5 flex items-baseline justify-between gap-4 border-b border-white/[0.08]">
                <div>
                  <p className="text-xs text-[#A6A39C]">Итого</p>
                  <p className="text-xs text-[#A6A39C]/80 mt-0.5 tabular-nums">
                    {totalDuration > 0 ? `≈ ${formatDuration(totalDuration)}` : '—'}
                  </p>
                </div>
                <p className="font-display text-3xl font-bold text-[#F0DF26] tabular-nums">
                  {selectedServices.length > 0
                    ? formatSomoniRange(totalPriceMin, totalPriceMax)
                    : '0 с.'}
                </p>
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-3.5 px-6 text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors cursor-pointer"
              >
                Подтвердить запись
              </button>

              <p className="mt-3 text-xs text-[#A6A39C] leading-relaxed">
                Оплата после визита в барбершопе. Готовую заявку можно сразу
                отправить в WhatsApp ({SHOP_INFO.phoneDisplay}) или скопировать
                для Instagram Direct.
              </p>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
