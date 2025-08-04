declare module 'react-native-maps-super-cluster' {
  import { type ViewStyle } from 'react-native';
  import { type LatLng, type Region } from 'react-native-maps';

  export type Cluster = {
    id: string | number;
    coordinate: LatLng;
    pointCount: number;
    onPress: () => void;
  };

  type Props<T> = {
    data: T[];
    renderMarker: (item: T) => JSX.Element;
    renderCluster: (cluster: Cluster) => JSX.Element;
    getCoordinates: (item: T) => LatLng;
    initialRegion?: Region;
    radius?: number;
    style?: ViewStyle;
  };

  export default function SuperCluster<T>(props: Props<T>): JSX.Element;
}
