import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

import { DatePerso } from '@/components/ui/icons/date-perso';

type CardSelectionProps = {
  onSelect: (day: string, month: number, year: number) => void;
};

const getDaysInMonth = (month: number, year: number) => {
  return new Date(year, month, 0).getDate();
};

const getFirstDayOfMonth = (month: number, year: number) => {
  return new Date(year, month - 1, 1).getDay();
};

const CardSelection: React.FC<CardSelectionProps> = ({ onSelect }) => {
  const [selectedDate, setSelectedDate] = useState({
    day: '1',
    month: 4,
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
    const updated = { ...selectedDate, day };
    setSelectedDate(updated);
    onSelect(day, updated.month, updated.year); // Appelle la fonction depuis le parent
  };

  const handleMonthChange = (direction: string) => {
    setSelectedDate((prev) => {
      let newMonth = prev.month;
      let newYear = prev.year;

      if (direction === 'prev') {
        if (newMonth === 1) {
          newMonth = 12;
          newYear -= 1;
        } else {
          newMonth -= 1;
        }
      } else if (direction === 'next') {
        if (newMonth === 12) {
          newMonth = 1;
          newYear += 1;
        } else {
          newMonth += 1;
        }
      }

      return { ...prev, month: newMonth, year: newYear };
    });
  };

  const daysInCurrentMonth = getDaysInMonth(
    selectedDate.month,
    selectedDate.year
  );
  const firstDayOfCurrentMonth = getFirstDayOfMonth(
    selectedDate.month,
    selectedDate.year
  );

  return (
    <View className="rounded-lg bg-white p-4 shadow-lg">
      <View className="mb-2 flex-row items-center">
        <DatePerso />
        <Text className="ml-2 text-xl font-bold">Date personnalisée</Text>
      </View>

      <Text className="mb-4 text-sm text-gray-500">
        Choisissez une date spécifique dans le calendrier
      </Text>

      <View className="mb-4 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={() => handleMonthChange('prev')}
          className="rounded-full border border-gray-300 p-2"
        >
          <Text className="text-lg text-gray-600">{'<'}</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold">{`${months[selectedDate.month - 1]} ${selectedDate.year}`}</Text>
        <TouchableOpacity
          onPress={() => handleMonthChange('next')}
          className="rounded-full border border-gray-300 p-2"
        >
          <Text className="text-lg text-gray-600">{'>'}</Text>
        </TouchableOpacity>
      </View>

      <View className="mb-2 flex-row justify-between">
        {daysOfWeek.map((day, index) => (
          <Text key={index} className="w-1/7 text-center text-sm text-gray-600">
            {day}
          </Text>
        ))}
      </View>

      <ScrollView>
        <View className="flex-row flex-wrap">
          {Array(firstDayOfCurrentMonth)
            .fill(null)
            .map((_, index) => (
              <View key={index} className="w-1/7 p-4" />
            ))}

          {Array.from(
            { length: daysInCurrentMonth },
            (_, index) => index + 1
          ).map((day) => (
            <TouchableOpacity
              key={day}
              onPress={() => handleDayClick(day.toString())}
              className={`w-1/7 items-center justify-center p-4 ${
                selectedDate.day === day.toString()
                  ? 'rounded-full bg-yellow-400'
                  : ''
              }`}
            >
              <Text
                className={`text-center ${selectedDate.day === day.toString() ? 'font-bold text-white' : 'text-gray-600'}`}
              >
                {day}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default CardSelection;
