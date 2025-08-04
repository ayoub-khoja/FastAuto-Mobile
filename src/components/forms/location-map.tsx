import React from 'react';
import { View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

interface LocationMapProps {
  region: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
  markerCoords: { latitude: number; longitude: number } | null;
  onMapPress: (event: any) => void;
  onGetCurrentLocation: () => void;
  onMarkerDragEnd?: (event: any) => void;
}

export const LocationMap = ({
  region,
  markerCoords,
  onMapPress,
  onMarkerDragEnd,
}: LocationMapProps) => {
  return (
    <View
      style={{ flex: 1, borderRadius: 16, overflow: 'hidden' }}
      testID="location-map-container"
    >
      <MapView
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          backgroundColor: '#e0e0e0',
        }}
        region={region}
        onPress={onMapPress}
        showsUserLocation={true}
        showsMyLocationButton={false}
        zoomEnabled={true}
        scrollEnabled={true}
        pitchEnabled={true}
        rotateEnabled={true}
        mapType="standard"
        onMapReady={() => {}}
        onRegionChange={() => {}}
      >
        {markerCoords && (
          <Marker
            coordinate={markerCoords}
            title="Votre localisation"
            pinColor="red"
            draggable={true}
            onDragEnd={onMarkerDragEnd}
          />
        )}
      </MapView>
    </View>
  );
};

LocationMap.displayName = 'LocationMap';
