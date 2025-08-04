import { useEffect, useRef } from 'react';
import {
  type FlatList,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

const ITEM_HEIGHT = 60;

export function useCarYears(
  selectedYear: string,
  setSelectedYear: (year: string) => void
) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => `${currentYear + 1 - i}`);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const index = years.findIndex((y) => y === selectedYear);
    if (index !== -1) {
      flatListRef.current?.scrollToIndex({ index, animated: false });
    }
  }, [selectedYear]);

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const index = Math.round(offsetY / ITEM_HEIGHT);
    const year = years[index];
    if (year !== selectedYear) {
      setSelectedYear(year);
    }
  };

  const scrollToIndex = (index: number) => {
    flatListRef.current?.scrollToIndex({ index, animated: true });
  };

  const handleSelect = (year: string, index: number) => {
    setSelectedYear(year);
    scrollToIndex(index);
  };

  return {
    years,
    flatListRef,
    handleScrollEnd,
    handleSelect,
  };
}
