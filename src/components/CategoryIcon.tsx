import React from 'react';
import {
  Utensils,
  ShoppingBag,
  Car,
  Landmark,
  Home,
  Building,
  Tv,
  Briefcase,
  PiggyBank,
  ShoppingBasket,
  HeartPulse,
  CircleDot,
  ArrowDownLeft,
  ArrowUpRight,
  PlaneTakeoff,
  ShieldCheck,
  Coffee,
  Receipt,
  Gift,
} from 'lucide-react';
import { CategoryId } from '../types';

interface CategoryIconProps {
  category: CategoryId | string;
  className?: string;
  size?: number;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  category,
  className = 'w-5 h-5',
  size = 20,
}) => {
  switch (category) {
    case 'food':
      return <Coffee className={className} size={size} />;
    case 'groceries':
      return <ShoppingBag className={className} size={size} />;
    case 'transport':
      return <Car className={className} size={size} />;
    case 'salary':
      return <Landmark className={className} size={size} />;
    case 'rent':
      return <Home className={className} size={size} />;
    case 'housing':
      return <Building className={className} size={size} />;
    case 'entertainment':
      return <Tv className={className} size={size} />;
    case 'business':
      return <Briefcase className={className} size={size} />;
    case 'savings':
      return <PiggyBank className={className} size={size} />;
    case 'shopping':
      return <ShoppingBasket className={className} size={size} />;
    case 'health':
      return <HeartPulse className={className} size={size} />;
    case 'travel':
      return <PlaneTakeoff className={className} size={size} />;
    case 'security':
      return <ShieldCheck className={className} size={size} />;
    case 'gift':
      return <Gift className={className} size={size} />;
    default:
      return <CircleDot className={className} size={size} />;
  }
};
