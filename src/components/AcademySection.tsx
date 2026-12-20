import { useState } from 'react';
import { ArrowUpRight, Check, Copy, GraduationCap } from 'lucide-react';
import { ACADEMY_PROGRAMS, SHOP_INFO } from '../data/shopData';
import {
  buildWhatsAppUrl,
  formatTajikPhone,
  isValidTajikPhone,
} from '../utils/storage';

export function AcademySection() {
  const [selectedCourseId, setSelectedCourseId] = useState(
    ACADEMY_PROGRAMS[0].id,
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedCourse =
    ACADEMY_PROGRAMS.find((p) => p.id === selectedCourseId) ??
    ACADEMY_PROGRAMS[0];

  const shareText = `Здравствуйте! Хочу узнать подробности об обучении в ZEUS Barbershop.\nКурс: ${selectedCourse.title} (${selectedCourse.level})\nИмя: ${name.trim()}\nТелефон: ${formatTajikPhone(phone)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Укажите ваше имя');
      return;
    }
    if (!isValidTajikPhone(phone)) {
      setError('Введите телефон в формате +992 XX XXX XX XX');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore silently
    }
  };

  return (
    <section
      id="academy"
      className="py-16 md:py-24 border-b border-white/[0.08] bg-[#0D0D10]"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F0DF26]">
              Обучение в ZEUS
            </p>
            <h2 className="mt-2 font-display font-bold uppercase text-[#F5F3EE] text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.02]">
              Стань барбером под руководством практиков
            </h2>
            <p className="mt-3 text-base text-[#A6A39C] leading-[1.6]">
              Проводим обучение в действующем барбершопе: максимум практики на
              живых моделях, разбор инструмента, техники фейда, ухода и реального
              сервиса.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-sm text-[#A6A39C] shrink-0">
            <GraduationCap className="w-5 h-5 text-[#F0DF26]" aria-hidden="true" />
            <span>Индивидуально и в мини-группах</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Course tracks */}
          <div className="lg:col-span-7 space-y-4">
            {ACADEMY_PROGRAMS.map((course) => {
              const active = course.id === selectedCourseId;
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => {
                    setSelectedCourseId(course.id);
                    setSubmitted(false);
                  }}
                  className={`w-full text-left p-6 rounded-sm border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#17171D] border-[#F0DF26]'
                      : 'bg-[#121216] border-white/[0.08] hover:border-white/25'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-xl font-bold text-[#F0DF26] tabular-nums">
                        {course.index}
                      </span>
                      <h3 className="font-display text-2xl font-bold uppercase text-[#F5F3EE]">
                        {course.title}
                      </h3>
                    </div>
                    <span className="text-xs text-[#A6A39C]">
                      {course.level} · {course.duration}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-[#A6A39C] leading-relaxed">
                    {course.description}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#F5F3EE]/85">
                    {course.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2">
                        <span className="text-[#F0DF26] mt-0.5">·</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          {/* Consultation Request Card */}
          <div className="lg:col-span-5 bg-[#121216] border border-white/[0.1] rounded-sm p-6 sm:p-7">
            <h3 className="font-display text-2xl font-bold uppercase text-[#F5F3EE]">
              Узнать программу и стоимость
            </h3>
            <p className="mt-2 text-sm text-[#A6A39C]">
              Выбранное направление:{' '}
              <span className="text-[#F0DF26] font-semibold">
                {selectedCourse.title}
              </span>
            </p>

            {submitted ? (
              <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-sm bg-[#F0DF26] text-[#0A0A0C] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <p className="text-sm text-[#F5F3EE] leading-relaxed">
                    Заявка на консультацию готова! Отправьте её в WhatsApp на{' '}
                    <span className="tabular-nums font-semibold">
                      {SHOP_INFO.phoneDisplay}
                    </span>{' '}
                    или скопируйте для Instagram Direct.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={buildWhatsAppUrl(SHOP_INFO.whatsappDigits, shareText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors"
                  >
                    <span>Написать в WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#F5F3EE] border border-white/15 hover:border-[#F0DF26] rounded-sm transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#F0DF26]" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Для Direct</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-[#A6A39C] hover:text-[#F5F3EE] transition-colors cursor-pointer"
                >
                  Выбрать другой курс
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="academy-name"
                    className="block text-xs text-[#A6A39C] mb-2"
                  >
                    Ваше имя
                  </label>
                  <input
                    id="academy-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError('');
                    }}
                    placeholder="Например, Тимур"
                    className="w-full px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6A39C]/50 bg-[#0A0A0C] border border-white/[0.12] rounded-sm focus:border-[#F0DF26] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="academy-phone"
                    className="block text-xs text-[#A6A39C] mb-2"
                  >
                    Телефон
                  </label>
                  <input
                    id="academy-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(formatTajikPhone(e.target.value));
                      setError('');
                    }}
                    placeholder={SHOP_INFO.phoneDisplay}
                    className="w-full px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A6A39C]/50 bg-[#0A0A0C] border border-white/[0.12] rounded-sm focus:border-[#F0DF26] focus:outline-none transition-colors tabular-nums"
                  />
                </div>

                {error && <p className="text-xs text-red-400">{error}</p>}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-bold text-[#0A0A0C] bg-[#F0DF26] hover:bg-[#F7EB59] rounded-sm transition-colors cursor-pointer"
                >
                  Записаться на консультацию
                </button>

                <p className="text-xs text-[#A6A39C] leading-relaxed">
                  Набор открыт круглый год. Дату старта и точную стоимость
                  обучения сообщаем по телефону{' '}
                  <a
                    href={`tel:${SHOP_INFO.phoneHref}`}
                    className="text-[#F5F3EE] hover:text-[#F0DF26] tabular-nums"
                  >
                    {SHOP_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
