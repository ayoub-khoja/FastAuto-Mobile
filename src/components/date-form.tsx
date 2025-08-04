import React from 'react';
import { View, Text } from 'react-native';

// Function to format the date
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  
  const months = [
    "janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"
  ];

  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
};

const ReviewDate = ({ date }: { date: string }) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text style={{ fontSize: 14, color: '#A8A8A8' }}>{formatDate(date)}</Text>
    </View>
  );
};

export default ReviewDate;
