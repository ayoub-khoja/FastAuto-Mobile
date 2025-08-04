export type ServiceType = 'urgent' | 'normal';

export type Service = {
  id: number;
  mainServiceName: string;
  icon: string;
};

export type ServiceTranslation = {
  key: string;
  value: string;
};

export type ServiceCardProps = {
  service: Service;
  type: ServiceType;
  cardWidth: number;
};

export type ServiceIconProps = {
  uri: string;
};
