import type { BookingRecord } from '../types/booking';

const STORAGE_KEY = 'zeus_barbershop_dushanbe_bookings_v2';

export function loadBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveBookings(bookings: BookingRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota or privacy-mode errors safely
  }
}

export function generateBookingCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `ZEUS-${digits}`;
}

export function formatSomoniRange(min: number, max: number): string {
  const fmt = (n: number) => new Intl.NumberFormat('ru-RU').format(n);
  if (min === max) return `${fmt(min)} с.`;
  return `${fmt(min)} – ${fmt(max)} с.`;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} мин`;
  const hrs = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem === 0 ? `${hrs} ч` : `${hrs} ч ${rem} мин`;
}

export function normalizePhoneDigits(value: string): string {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('992')) {
    digits = digits.slice(3);
  }
  return digits.slice(0, 9);
}

export function formatTajikPhone(raw: string): string {
  const digits = normalizePhoneDigits(raw);
  if (!digits) return '';
  const parts: string[] = ['+992'];
  if (digits.length > 0) parts.push(' ' + digits.slice(0, 2));
  if (digits.length > 2) parts.push(' ' + digits.slice(2, 5));
  if (digits.length > 5) parts.push(' ' + digits.slice(5, 7));
  if (digits.length > 7) parts.push(' ' + digits.slice(7, 9));
  return parts.join('');
}

export function isValidTajikPhone(value: string): boolean {
  const digits = normalizePhoneDigits(value);
  return digits.length === 9;
}

const WEEKDAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const MONTHS = [
  'янв',
  'фев',
  'мар',
  'апр',
  'мая',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
];

export interface DayOption {
  iso: string;
  weekday: string;
  dayNum: string;
  month: string;
  fullLabel: string;
  isToday: boolean;
  isTomorrow: boolean;
}

export function getUpcomingDays(count = 14): DayOption[] {
  const result: DayOption[] = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const iso = `${yyyy}-${mm}-${dd}`;
    const weekday = i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : WEEKDAYS[d.getDay()];
    const dayNum = String(d.getDate());
    const month = MONTHS[d.getMonth()];
    result.push({
      iso,
      weekday,
      dayNum,
      month,
      fullLabel: `${dayNum} ${month} (${WEEKDAYS[d.getDay()]})`,
      isToday: i === 0,
      isTomorrow: i === 1,
    });
  }
  return result;
}

export function buildBookingShareText(booking: BookingRecord): string {
  const lines = [
    `Запись ${booking.id} — ZEUS Barbershop (Душанбе)`,
    `Услуги: ${booking.serviceTitles.join(', ')}`,
    `Мастер: ${booking.barberName}`,
    `Дата и время: ${booking.dateLabel} в ${booking.time}`,
    `Стоимость: ${formatSomoniRange(booking.totalPriceMin, booking.totalPriceMax)} (${formatDuration(booking.totalDurationMin)})`,
    `Имя: ${booking.clientName}`,
    `Телефон: ${booking.clientPhone}`,
  ];
  if (booking.comment.trim()) {
    lines.push(`Комментарий: ${booking.comment.trim()}`);
  }
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneRaw: string, text: string): string {
  const cleanPhone = phoneRaw.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
