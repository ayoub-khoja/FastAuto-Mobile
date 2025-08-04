export interface Municipality {
  id: number;
  name: string;
  latitude?: number;
  longitude?: number;
}

export interface City {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  municipalities: Municipality[];
}
