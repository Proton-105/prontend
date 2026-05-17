import { ReactNode } from 'react';
import styles from './Card.module.scss';

interface CardProps {
  children: ReactNode;
  className?: string;
  withMetallic?: boolean;
}

export const Card = ({ children, className, withMetallic = true }: CardProps) => {
  return (
    <div className={`${styles.card} ${withMetallic ? styles.metallic : ''} ${className || ''}`}>
      {children}
    </div>
  );
};