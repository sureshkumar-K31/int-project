export interface Service {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  keywords: string[];
  portal: Portal;
  instructions?: string[];
  verified: boolean;
}

export interface Portal {
  name: string;
  fullName: string;
  description: string;
  url: string;
  features: string[];
}

export interface MajorPortal {
  id: string;
  name: string;
  fullName: string;
  shortDesc: string;
  description: string;
  url: string;
  category: ServiceCategory;
  badge: string;
  features: string[];
  icon: string;
}

export type ServiceCategory =
  | 'academic'
  | 'fees'
  | 'learning'
  | 'university-services'
  | 'student-services';

export interface CategoryInfo {
  id: ServiceCategory;
  label: string;
  description: string;
  icon: string;
}

export interface FeedbackEntry {
  serviceId: string;
  helpful: boolean;
  suggestion?: string;
  timestamp: number;
}
