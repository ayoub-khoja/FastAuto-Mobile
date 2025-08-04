import { useState } from 'react';

const getDaysInMonth = (month: number, year: number) =>
  new Date(year, month, 0).getDate();

const getFirstDayOfMonth = (month: number, year: number) =>
  new Date(year, month - 1, 1).getDay();

export const useCalendarState = (onSelectDate: (date: string) => void) => {
  const [selectedDate, setSelectedDate] = useState({
    day: '23',
    month: 3,
    year: 2025,
  });

  const daysOfWeek = ['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'];
  const months = [
    'Jan',
    'Fév',
    'Mar',
    'Avr',
    'Mai',
    'Juin',
    'Jui',
    'Aoû',
    'Sep',
    'Oct',
    'Nov',
    'Déc',
  ];

  const handleDayClick = (day: string) => {
    const fullDate = `${selectedDate.year}-${String(selectedDate.month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate((prev) => ({ ...prev, day }));
    onSelectDate(fullDate);
  };

  const handleMonthChange = (direction: 'prev' | 'next') => {
    setSelectedDate((prev) => {
      let { month, year } = prev;
      if (direction === 'prev') {
        month = month === 1 ? 12 : month - 1;
        year = month === 12 ? year - 1 : year;
      } else {
        month = month === 12 ? 1 : month + 1;
        year = month === 1 ? year + 1 : year;
      }
      return { ...prev, month, year };
    });
  };

  return {
    selectedDate,
    handleDayClick,
    handleMonthChange,
    daysOfWeek,
    months,
    daysInCurrentMonth: getDaysInMonth(selectedDate.month, selectedDate.year),
    firstDayOfCurrentMonth: getFirstDayOfMonth(
      selectedDate.month,
      selectedDate.year
    ),
  };
};
