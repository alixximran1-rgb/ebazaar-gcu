import React from 'react';
import {
  Armchair,
  Briefcase,
  Car,
  Coffee,
  Dumbbell,
  Home,
  Laptop,
  LayoutGrid,
  Shirt,
  Smartphone,
} from 'lucide-react';
import type { CategoryMeta } from '../data/marketplaceData';

export function CategoryIcon({
  name,
  className = 'w-6 h-6',
}: {
  name: CategoryMeta['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'Smartphone':
      return <Smartphone className={className} strokeWidth={1.75} />;
    case 'Laptop':
      return <Laptop className={className} strokeWidth={1.75} />;
    case 'Shirt':
      return <Shirt className={className} strokeWidth={1.75} />;
    case 'Home':
      return <Home className={className} strokeWidth={1.75} />;
    case 'Car':
      return <Car className={className} strokeWidth={1.75} />;
    case 'Briefcase':
      return <Briefcase className={className} strokeWidth={1.75} />;
    case 'Dumbbell':
      return <Dumbbell className={className} strokeWidth={1.75} />;
    case 'Armchair':
      return <Armchair className={className} strokeWidth={1.75} />;
    case 'Coffee':
      return <Coffee className={className} strokeWidth={1.75} />;
    case 'LayoutGrid':
    default:
      return <LayoutGrid className={className} strokeWidth={1.75} />;
  }
}
