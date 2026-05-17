import { IconType } from 'react-icons';
import * as MdIcons from 'react-icons/md';
import styles from './Icon.module.scss';

export type IconName = keyof typeof MdIcons;

interface IconProps {
  name: IconName;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  color?: string;
  className?: string;
}

export const Icon = ({ name, size = 'md', color, className }: IconProps) => {
  const IconComponent = MdIcons[name] as IconType;
  if (!IconComponent) return null;

  const sizeMap = {
    xs: 16,
    sm: 18,
    md: 20,
    lg: 24,
    xl: 32,
  };

  const iconSize = typeof size === 'string' ? sizeMap[size] : size;

  return (
    <span 
      className={`${styles.icon} ${className || ''}`}
      style={{ fontSize: iconSize, color }}
    >
      <IconComponent />
    </span>
  );
};