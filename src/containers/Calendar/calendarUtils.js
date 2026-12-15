
export const formatCalendarData = (data) => {
  if (!data || data.length === 0) return [];

  const formatted = data.map(item => ({
    gregorianDate: item.date.gregorian.date,

    day: parseInt(item.date.gregorian.day, 10),

    weekday: item.date.gregorian.weekday.en,

    hijriDate: parseInt(item.date.hijri.day, 10),

    hijriMonth: item.date.hijri.month.en,

    hijriMonthNumber: parseInt(
      item.date.hijri.month.number,
      10
    ),

    hijriYear: item.date.hijri.year,
  }));

  // Monday = 0, Tuesday = 1, ..., Sunday = 6
  const weekMap = {
    Monday: 0,
    Tuesday: 1,
    Wednesday: 2,
    Thursday: 3,
    Friday: 4,
    Saturday: 5,
    Sunday: 6,
  };

  const firstWeekday = formatted[0]?.weekday;

  const emptySlots = weekMap[firstWeekday] ?? 0;

  const padded = Array.from(
    { length: emptySlots },
    (_, i) => ({
      empty: true,
      id: `empty-${i}`,
    })
  );

  return [...padded, ...formatted];
};


// Aladhan Gregorian dates use DD-MM-YYYY.
export const parseGregorianDate = (dateStr) => {
  if (!dateStr) return null;

  const parts = dateStr.split('-').map(Number);

  if (parts.length !== 3 || parts.some(n => !n)) {
    return null;
  }

  const [day, month, year] = parts;

  const date = new Date(year, month - 1, day);

  // Reject invalid dates instead of silently normalizing them.
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
};


// Check whether a calendar date is today.
export const isToday = (dateStr) => {
  const target = parseGregorianDate(dateStr);

  if (!target) return false;

  const today = new Date();

  return (
    target.getDate() === today.getDate() &&
    target.getMonth() === today.getMonth() &&
    target.getFullYear() === today.getFullYear()
  );
};


// Check Friday.
export const isFriday = (weekday) =>
  weekday?.toLowerCase() === 'friday';


// Islamic event detection.
export const getIslamicEvent = (hijriDay, hijriMonth) => {
  if (!hijriDay || !hijriMonth) return null;

  if (hijriMonth === 9) {
    return 'Ramadan';
  }

  if (hijriDay === 1 && hijriMonth === 10) {
    return 'Eid ul Fitr';
  }

  if (hijriDay === 10 && hijriMonth === 12) {
    return 'Eid ul Adha';
  }

  return null;
};


// Gregorian month name.
export const getGregorianMonthName = (monthNumber) => {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  return months[monthNumber - 1] || '';
};
